"use client";

/**
 * The picture of the instrument: a finished still that appears at once, and
 * the live engine drawn over it when the device can run it.
 *
 * This component owns the engine's lifetime, the pointer, and the labels that
 * float over the parts. It knows nothing about entries or panels: it is told
 * what the instrument should look like (one SceneState) and reports what the
 * visitor points at. Where the glass lies in the picture is published on two
 * buses, so the drawings of the page can lie exactly on it.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { AtlasEngine, InstrumentPart, ReadoutGroup } from "@/atlas/engine/engine";
import type { QualityTier } from "@/atlas/engine/config";
import { partStage } from "@/atlas/model";
import type { PlateBus } from "@/atlas/lenses/plate";
import type { GlassBus } from "@/atlas/optics/bus";
import { pictureUrl, stillFor, type SceneState } from "@/atlas/optics/photos";
import { compactness, eyeOf, photoBox, projectPoint, surface as glassSurface, surfacePoint, windowRect, type Projection } from "@/atlas/optics/views";
import { decidePicture, lowerPicture, type AtlasPicture, type StillReason } from "@/atlas/quality";
import { stageMeta, type AtlasStage } from "@/data/reality-atlas";

const PARTS: InstrumentPart[] = ["source", "law", "aperture", "field", "readout"];

const ENGRAVING_FONTS = {
  sans: '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif',
  serif: '"Source Serif 4", Georgia, serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
};

/** Frame pacing (milliseconds between frames) at which the picture is made cheaper, or richer again. */
const SLOW_FRAME = 30;
const FAST_FRAME = 18;
/** Below about nine frames a second the live picture does more harm than good. */
const UNUSABLE_FRAME = 110;
/** How long the instrument stays where the visitor turned it before it swings back (milliseconds). */
const SWING_BACK = 2600;

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface StageTrace {
  groupId: string | null;
  at: InstrumentPart;
}

export interface AtlasStageProps {
  /** Everything the instrument should look like. */
  scene: SceneState;
  /** The element the visitor is reading about, brought forward a little. */
  focusPart: InstrumentPart | null;
  onApertureChange: (value: number) => void;
  /** A drawing covers the plate (Boundary, History): told where the plate lies. */
  plateBus: PlateBus;
  /** An exhibit's drawings: told where every piece of glass lies. */
  glassBus: GlassBus;
  /** An exhibit is open: the parts are no longer buttons. */
  exhibit: boolean;
  /** Sector whose cluster is emphasised on the screen. */
  highlightGroup: string | null;
  trace: StageTrace | null;
  groups: ReadoutGroup[];
  groupLabels: Record<string, string>;
  /** A picture asked for explicitly (address or visitor); null lets the device decide. */
  requestedPicture: AtlasPicture | null;
  reducedMotion: boolean;
  onStage: (stage: AtlasStage) => void;
  onGroup: (groupId: string) => void;
  /** Reports whether the live engine or the still picture is showing, and why. */
  onPicture: (state: { live: boolean; tier: AtlasPicture; reason: StillReason | null }) => void;
  /** Fraction of the picture's height covered by controls at its foot; the subject is raised to clear them. */
  coveredBelow?: number;
  /** Height in pixels of the controls lying over the top of the picture. */
  clearTop?: number;
  /** Text read out by assistive technology in place of the picture. */
  description: string;
  children?: ReactNode;
}

interface Box { width: number; height: number }

export default function AtlasStage({
  scene, focusPart, onApertureChange, plateBus, glassBus, exhibit, highlightGroup, trace, groups, groupLabels,
  requestedPicture, reducedMotion, onStage, onGroup, onPicture, coveredBelow = 0, clearTop = 0, description, children,
}: AtlasStageProps) {
  const surface = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<AtlasEngine | null>(null);
  const labelRefs = useRef<Partial<Record<InstrumentPart, HTMLButtonElement | null>>>({});
  const tagRef = useRef<HTMLSpanElement>(null);

  const [tier, setTier] = useState<AtlasPicture | null>(null);
  const [reason, setReason] = useState<StillReason | null>(null);
  const [live, setLive] = useState(false);
  const [hoverPart, setHoverPart] = useState<InstrumentPart | null>(null);
  const [hoverGroup, setHoverGroup] = useState<string | null>(null);
  const [overRing, setOverRing] = useState(false);
  const [dragging, setDragging] = useState<"orbit" | "ring" | null>(null);
  /** Size of the picture; unknown until measured. */
  const [box, setBox] = useState<Box | null>(null);

  const cover = useMemo(() => ({ bottom: coveredBelow, top: box && box.height > 0 ? Math.min(0.3, clearTop / box.height) : 0 }), [coveredBelow, clearTop, box]);
  const shownGroup = hoverGroup ?? highlightGroup;
  // The latest props, for callbacks that outlive a render.
  const latest = useRef({ scene, focusPart, highlightGroup, trace, groups, reducedMotion, cover, clearTop, shownGroup, exhibit });
  useIsomorphicLayoutEffect(() => { latest.current = { scene, focusPart, highlightGroup, trace, groups, reducedMotion, cover, clearTop, shownGroup, exhibit }; });

  useIsomorphicLayoutEffect(() => {
    const element = surface.current;
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      if (width > 0 && height > 0) setBox((now) => (now && Math.abs(now.width - width) < 0.5 && Math.abs(now.height - height) < 0.5 ? now : { width, height }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // ── Which picture: the address or the visitor may ask; otherwise the device decides.
  useEffect(() => {
    if (requestedPicture) {
      setTier(requestedPicture);
      setReason(requestedPicture === "still" ? "requested" : null);
      return;
    }
    const decision = decidePicture();
    setTier(decision.picture);
    setReason(decision.reason);
  }, [requestedPicture]);

  useEffect(() => {
    if (tier) onPicture({ live, tier, reason });
  }, [live, tier, reason, onPicture]);

  // ── Labels follow their parts. Written straight to the DOM: this runs every frame.
  const placeLabels = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const anchors = engine.getAnchors();
    for (const anchor of anchors.parts) {
      const element = labelRefs.current[anchor.id as InstrumentPart];
      if (!element) continue;
      // A label keeps clear of the controls along the top; its foot then no longer touches the part, which is fine.
      const y = Math.max(anchor.y, latest.current.clearTop + element.offsetHeight);
      element.style.transform = `translate3d(${anchor.x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      element.dataset.visible = anchor.visible && !latest.current.exhibit && !latest.current.scene.blank ? "true" : "false";
    }
    const tag = tagRef.current;
    if (tag) {
      const { shownGroup: wanted, exhibit: open } = latest.current;
      const anchor = wanted && !open ? anchors.groups.find((item) => item.id === wanted) : null;
      if (anchor && anchor.visible) {
        tag.style.transform = `translate3d(${anchor.x.toFixed(1)}px, ${anchor.y.toFixed(1)}px, 0) translate(-50%, -160%)`;
        tag.dataset.visible = "true";
      } else {
        tag.dataset.visible = "false";
      }
    }
  }, []);

  // ── The engine's lifetime.
  useEffect(() => {
    if (!tier || tier === "still") {
      setLive(false);
      return;
    }
    const canvasElement = canvas.current;
    const surfaceElement = surface.current;
    if (!canvasElement || !surfaceElement) return;

    let cancelled = false;
    let engine: AtlasEngine | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;
    let onScreen = true;
    let framesSeen = 0;
    let goodWindows = 0;

    const fail = (why: StillReason) => {
      if (cancelled) return;
      setReason(why);
      setTier("still");
    };

    const run = () => {
      if (!engine) return;
      if (onScreen && !document.hidden) engine.start();
      else engine.stop();
    };

    const watchPace = () => {
      if (!engine) return;
      framesSeen++;
      // The first second includes compiling shaders; it says nothing about steady speed.
      if (framesSeen < 45) {
        if (framesSeen === 44) engine.takeFrameInterval(0);
        return;
      }
      const interval = engine.takeFrameInterval(30);
      if (interval === null) return;
      if (interval > SLOW_FRAME) {
        goodWindows = 0;
        const scale = engine.getResolutionScale();
        if (scale > 0.62) engine.setResolutionScale(scale * 0.85);
        else if (interval > UNUSABLE_FRAME && lowerPicture(tier) === "still") fail("slow");
        else if (interval > SLOW_FRAME * 1.4 && tier !== "low") setTier(lowerPicture(tier));
      } else if (interval < FAST_FRAME) {
        goodWindows++;
        if (goodWindows >= 4 && engine.getResolutionScale() < 1) {
          engine.setResolutionScale(Math.min(1, engine.getResolutionScale() * 1.12));
          goodWindows = 0;
        }
      }
    };

    const begin = async () => {
      try {
        // The marks engraved on the instrument are drawn with the site's typefaces.
        await Promise.all([
          document.fonts.load('600 32px "IBM Plex Sans"', "ΩT0.5F1"),
          document.fonts.load('500 12px "IBM Plex Mono"', "T0"),
          document.fonts.load('400 32px "Source Serif 4"', "Ω"),
        ]).catch(() => undefined);
        const { AtlasEngine } = await import("@/atlas/engine/engine");
        if (cancelled) return;

        const size = surfaceElement.getBoundingClientRect();
        const ratio = window.devicePixelRatio || 1;
        engine = new AtlasEngine({
          canvas: canvasElement,
          quality: tier as QualityTier,
          fonts: ENGRAVING_FONTS,
          reducedMotion: latest.current.reducedMotion,
          smallPhotographs: size.width * ratio < 1000,
        });
        await engine.init(); if (cancelled) return;         engine.setSize(size.width, size.height, ratio);
        engine.setReadoutGroups(latest.current.groups);
        engine.setCover(latest.current.cover);
        engine.setScene(latest.current.scene, true);
        engine.setFocusPart(latest.current.focusPart);
        engine.setHighlight(latest.current.highlightGroup);
        engine.setTrace(latest.current.trace);
        engineRef.current = engine;

        let first = true;
        engine.onFrame = () => {
          placeLabels();
          watchPace();
          if (engine) {
            const plate = engine.getPlateFrame();
            const { scene: now, exhibit: open } = latest.current;
            plateBus.publish(!open && (now.blank || plate.amount > 0) ? plate : null);
            glassBus.publish({ projection: engine.getProjection(), blank: plate.amount, leaves: engine.getLeaves(), glass: engine.getGlass() });
          }
          if (first) {
            first = false;             if (!cancelled) setLive(true);
          }
        };

        resizeObserver = new ResizeObserver((entries) => {
          const next = entries[0]?.contentRect;
          if (next && next.width > 0 && engine) engine.setSize(next.width, next.height, window.devicePixelRatio || 1);
        });
        resizeObserver.observe(surfaceElement);

        // Draw only while the instrument is on screen and the tab is in front.
        visibilityObserver = new IntersectionObserver((entries) => {
          onScreen = entries[0]?.isIntersecting ?? true;
          run();
        }, { threshold: 0.05 });
        visibilityObserver.observe(surfaceElement);
        document.addEventListener("visibilitychange", run);
        run();
      } catch (error) {
        console.error(error);
        fail("error");
      }
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      fail("lost");
    };
    canvasElement.addEventListener("webglcontextlost", onLost);

    // Start after the page has painted, so the text and the still picture come first.
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle
      ? window.requestIdleCallback(() => void begin(), { timeout: 900 })
      : window.setTimeout(() => void begin(), 120);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      canvasElement.removeEventListener("webglcontextlost", onLost);
      document.removeEventListener("visibilitychange", run);
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      engineRef.current = null;
      engine?.dispose();
      setLive(false);
    };
  }, [tier, placeLabels, plateBus, glassBus]);

  // ── The still picture lies exactly where the live one would be.
  const projection: Projection | null = useMemo(() => {
    if (!box) return null;
    return { eye: eyeOf(scene.view), rect: windowRect(scene.view, box.width / box.height, cover, 1, compactness(box.width)), width: box.width, height: box.height };
  }, [box, cover, scene.view]);
  const placed: CSSProperties | undefined = useMemo(() => (projection ? photoBox(scene.view, projection.rect, projection.width, projection.height) : undefined), [projection, scene.view]);
  const name = stillFor(scene);
  const [still, setStill] = useState<{ name: string; style: CSSProperties | undefined; turn: number; previous: { name: string; style: CSSProperties | undefined } | null }>({ name, style: placed, turn: 0, previous: null });
  if (still.name !== name) setStill({ name, style: placed, turn: still.turn + 1, previous: still.style ? { name: still.name, style: still.style } : null });
  else if (still.style !== placed) setStill({ ...still, style: placed });

  // ── With a still picture the page works out for itself where the glass is.
  useEffect(() => {
    if (live || !projection) return;
    glassBus.publish({ projection, blank: scene.blank ? 1 : 0, leaves: scene.leaves ? 1 : 0, glass: scene.open ? 1 : 0 });
    if (scene.blank && !exhibit) {
      const plate = glassSurface("plate");
      const at = (x: number, y: number) => projectPoint(projection, surfacePoint(plate, x, y));
      const c = at(0, 0), right = at(1, 0), up = at(0, 1);
      plateBus.publish({ cx: c.x, cy: c.y, ax: right.x - c.x, ay: right.y - c.y, bx: up.x - c.x, by: up.y - c.y, amount: 1 });
    } else plateBus.publish(null);
  }, [live, projection, scene, exhibit, glassBus, plateBus]);

  // ── Keep the engine in step with the page.
  useEffect(() => { engineRef.current?.setScene(scene); }, [scene, live]);
  useEffect(() => { engineRef.current?.setFocusPart(focusPart); }, [focusPart, live]);
  useEffect(() => { engineRef.current?.setHighlight(shownGroup); }, [shownGroup, live]);
  useEffect(() => { engineRef.current?.setTrace(trace); }, [trace, live]);
  useEffect(() => { engineRef.current?.setReadoutGroups(groups); }, [groups, live]);
  useEffect(() => { engineRef.current?.setReducedMotion(reducedMotion); }, [reducedMotion, live]);
  useEffect(() => { engineRef.current?.setCover(cover); }, [cover, live]);
  useEffect(() => { placeLabels(); }, [clearTop, exhibit, placeLabels]);

  // ── Pointer: drag to look around, drag the brass ring to work the iris, click to choose.
  const drag = useRef<{ id: number; x: number; y: number; travelled: number; mode: "orbit" | "ring"; angle: number } | null>(null);
  const hoverFrame = useRef(0);
  const swing = useRef(0);
  useEffect(() => () => window.clearTimeout(swing.current), []);

  const local = (event: ReactPointerEvent) => {
    const at = surface.current!.getBoundingClientRect();
    return { x: event.clientX - at.left, y: event.clientY - at.top };
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const engine = engineRef.current;
    if (!engine || (event.pointerType === "mouse" && event.button !== 0)) return;
    // Controls lying over the picture keep their own clicks and drags.
    if ((event.target as HTMLElement).closest("button, a, input, label, select")) return;
    window.clearTimeout(swing.current);
    const point = local(event);
    const hit = exhibit ? null : engine.pick(point.x, point.y);
    const mode = hit?.ring ? "ring" : "orbit";
    drag.current = { id: event.pointerId, x: point.x, y: point.y, travelled: 0, mode, angle: engine.ringAngle(point.x, point.y) };
    if (mode === "ring" || event.pointerType === "mouse") event.currentTarget.setPointerCapture(event.pointerId);
    if (mode === "ring") setDragging("ring");
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const engine = engineRef.current;
    if (!engine) return;
    const point = local(event);
    const state = drag.current;
    if (state && state.id === event.pointerId) {
      const dx = point.x - state.x;
      const dy = point.y - state.y;
      state.travelled += Math.abs(dx) + Math.abs(dy);
      if (state.mode === "ring") {
        const angle = engine.ringAngle(point.x, point.y);
        let delta = angle - state.angle;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;
        state.angle = angle;
        engine.turnRing(delta);
        onApertureChange(engine.getAperture());
      } else if (state.travelled > 6) {
        if (dragging !== "orbit") setDragging("orbit");
        engine.orbitBy(-dx * 0.0045, dy * 0.0035);
      }
      state.x = point.x;
      state.y = point.y;
      return;
    }
    if (event.pointerType !== "mouse" || exhibit) return;
    // Hover: one pick per frame at most.
    cancelAnimationFrame(hoverFrame.current);
    hoverFrame.current = requestAnimationFrame(() => {
      const hit = engineRef.current?.pick(point.x, point.y) ?? null;
      setHoverPart(hit?.part ?? null);
      setHoverGroup(hit?.groupId ?? null);
      setOverRing(Boolean(hit?.ring));
    });
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const engine = engineRef.current;
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    setDragging(null);
    if (state.travelled > 6 && state.mode === "orbit") swing.current = window.setTimeout(() => engineRef.current?.recentre(), SWING_BACK);
    if (cancelled || !engine || state.travelled > 6 || exhibit) return;
    const point = local(event);
    const hit = engine.pick(point.x, point.y);
    if (!hit) return;
    if (hit.groupId) onGroup(hit.groupId);
    else onStage(partStage[hit.part]);
  };

  const onPointerLeave = () => {
    cancelAnimationFrame(hoverFrame.current);
    setHoverPart(null);
    setHoverGroup(null);
    setOverRing(false);
  };

  // Pinch on a trackpad arrives as a wheel event with the control key held. Plain scrolling is left to the page.
  useEffect(() => {
    const element = surface.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey || !engineRef.current) return;
      event.preventDefault();
      engineRef.current.zoomBy(Math.exp(event.deltaY * 0.01));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  const cursor = dragging ? "grabbing" : overRing ? "grab" : hoverPart && !exhibit ? "pointer" : live ? "grab" : "default";
  const entering = still.previous && !reducedMotion ? (still.turn % 2 ? "is-entering-a" : "is-entering-b") : undefined;

  return (
    <div
      ref={surface}
      className="atlas-surface"
      data-live={live ? "true" : "false"}
      data-plate={scene.blank && !exhibit ? "true" : "false"}
      data-exhibit={exhibit ? "true" : "false"}
      style={{ cursor }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => endDrag(event, false)}
      onPointerCancel={(event) => endDrag(event, true)}
      onPointerLeave={onPointerLeave}
    >
      {/* The finished picture: first paint, and the whole picture when 3D is not available. One left behind stays underneath while the next fades in. */}
      <div className="atlas-still" data-placed={placed ? "true" : undefined}>
        {still.previous && !live && !reducedMotion ? <img key={`previous ${still.previous.name}`} src={pictureUrl(still.previous.name)} style={still.previous.style} alt="" aria-hidden="true" draggable={false} /> : null}
        <picture>
          <source media="(max-width: 47.99em)" srcSet={pictureUrl(name, true)} />
          <img
            className={entering}
            src={pictureUrl(name)}
            style={placed}
            alt={live ? "" : description}
            decoding="async"
            fetchPriority="high"
            draggable={false}
            onAnimationEnd={() => setStill((current) => (current.previous ? { ...current, previous: null } : current))}
          />
        </picture>
      </div>

      {tier && tier !== "still" ? <canvas ref={canvas} key={tier} className="atlas-canvas" aria-hidden="true" /> : null}

      {/* Labels over the parts (live picture only). The stage rail is the keyboard route to the same places. */}
      <div className="atlas-labels" aria-hidden="true">
        {PARTS.map((part) => {
          const meta = stageMeta[partStage[part]];
          return (
            <button
              key={part}
              ref={(element) => { labelRefs.current[part] = element; }}
              type="button"
              tabIndex={-1}
              className="atlas-label"
              data-active={focusPart === part ? "true" : "false"}
              data-hover={hoverPart === part ? "true" : "false"}
              data-visible="false"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => onStage(partStage[part])}
            >
              <span className="atlas-label-symbol">{meta.symbol}</span>
              <span className="atlas-label-name">{meta.label}</span>
            </button>
          );
        })}
        <span ref={tagRef} className="atlas-sector-tag" data-visible="false">
          {shownGroup ? groupLabels[shownGroup] ?? "" : ""}
        </span>
      </div>

      {children}
    </div>
  );
}
