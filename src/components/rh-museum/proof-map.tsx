"use client";
/**
 * Room 9: the proof map.
 * Every labelled statement of the manuscript and every library input, laid
 * out by part and section, with the dependency edges read from the paper's
 * own \ref structure (scripts/convert-rh-museum.mjs). The data is loaded only
 * when the map comes into view.
 */
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { drawLamp, strokeLight, useCanvas, useNearViewport, type Frame } from "./canvas";

interface MapNode {
  id: string; kind: string; number: string; title: string; chapter: string; anchor: string; part: string; section: string;
  page?: number | null; depth: number | null; uses: number; usedBy: number; published?: boolean;
  /** Classical or New, for a library input. */
  status?: string;
  /** The manuscript's own "In words" sentence, when the statement has one. */
  words?: string;
  source?: { file: string; line: number } | null;
}
interface MapEdge { from: string; to: string; kind: "proof" | "statement" | "discharge" | "outline"; page?: number; where?: string }
interface Graph { roots: string[]; nodes: MapNode[]; edges: MapEdge[]; source?: string; landmarks?: Record<string, string>; parts?: Array<{ id: string; title: string }>; paperUrl?: string }
/** Which paper is drawn: the written account (Room 9) or OpenAI's paper (Gallery 13). */
type MapSource = "written-account" | "openai";
interface Placed extends MapNode { x: number; y: number; order: number }

const WRITTEN_PARTS = ["Part I", "Part II", "Part III", "Part IV", "Appendices"];
const PART_NOTE: Record<string, string> = { "Part I": "the spine and the endgame", "Part II": "pillar A", "Part III": "pillar B", "Part IV": "pillar C", Appendices: "literature and library inputs" };
const LANDMARKS: Record<string, string> = { "cor:rh": "RH", "thm:grh": "GRH", "thm:star": "(⋆)", "thm:A": "A", "thm:B": "B", "thm:C": "C", "thm:onesided": "one-sided" };
const WRITTEN_CELL = 19;

const readerHref = (node: MapNode) => `/riemann-hypothesis/reader/${node.chapter}#${node.anchor}`;
const nodeName = (node: MapNode, source: MapSource = "written-account") => (node.kind === "Library input" ? (source === "openai" ? `Reference [${node.number}]` : `Library input (${node.number})`) : `${node.kind} ${node.number}`);
const sectionOrder = (section: string) => (/^\d+$/.test(section) ? Number(section) : 100 + section.charCodeAt(0));

function layout(graph: Graph, width: number, source: MapSource) {
  const PARTS = source === "openai" ? (graph.parts ?? []).map((part) => part.id) : WRITTEN_PARTS;
  // a paper with fewer statements gets more room for each
  const CELL = source === "openai" ? (width < 520 ? 24 : 32) : WRITTEN_CELL;
  const placed = new Map<string, Placed>();
  const bands: Array<{ part: string; y: number; height: number }> = [];
  const blocks: Array<{ label: string; x: number; y: number }> = [];
  const margin = 14, gapX = source === "openai" ? (width < 520 ? 22 : 44) : 22;
  let y = 8, order = 0;
  for (const part of PARTS) {
    const sections = [...new Set(graph.nodes.filter((node) => node.part === part).map((node) => node.section))].sort((a, b) => sectionOrder(a) - sectionOrder(b));
    const bandTop = y;
    y += 26;
    let x = margin, rowHeight = 0;
    for (const section of sections) {
      const nodes = graph.nodes.filter((node) => node.part === part && node.section === section);
      const groups = section === "B" && source === "written-account" ? [nodes.filter((node) => node.kind !== "Library input"), nodes.filter((node) => node.kind === "Library input")] : [nodes];
      groups.forEach((group, groupIndex) => {
        if (!group.length) return;
        const available = width - 2 * margin;
        const columns = Math.max(3, Math.min(Math.floor(available / CELL), group.length > 60 ? Math.floor(available / CELL) : Math.ceil(Math.sqrt(group.length * 2.6))));
        const blockWidth = Math.min(columns, group.length) * CELL;
        const rows = Math.ceil(group.length / columns);
        if (x + blockWidth > width - margin && x > margin) { x = margin; y += rowHeight + 16; rowHeight = 0; }
        blocks.push({ label: source === "openai" ? (section === "OpenAI" ? "OpenAI manuscripts" : section === "Literature" ? "Literature" : /^\d+$/.test(section) ? `§${section}` : `App. ${section}`) : section === "B" ? (groupIndex === 0 ? "App. B" : "Library inputs (B1.1) to (B46.6)") : /^\d+$/.test(section) ? `§${section}` : `App. ${section}`, x, y });
        group.forEach((node, index) => {
          placed.set(node.id, { ...node, x: x + (index % columns) * CELL + CELL / 2, y: y + 16 + Math.floor(index / columns) * CELL + CELL / 2, order: order++ });
        });
        rowHeight = Math.max(rowHeight, 16 + rows * CELL);
        x += blockWidth + gapX;
      });
    }
    y += rowHeight + 14;
    bands.push({ part, y: bandTop, height: y - bandTop });
    y += 6;
  }
  return { placed, bands, blocks, height: y + 4 };
}

export default function ProofMap({ source = "written-account" }: { source?: MapSource }) {
  const openai = source === "openai";
  const { ref: hostRef, near } = useNearViewport<HTMLDivElement>("500px");
  const [graph, setGraph] = useState<Graph | null>(null);
  const [selected, setSelected] = useState<string>(openai ? "r:main" : "thm:grh");
  const [deep, setDeep] = useState(false);
  const [query, setQuery] = useState("");
  const [width, setWidth] = useState(0);
  const hover = useRef<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    if (!near || graph) return;
    let alive = true;
    (openai ? import("@/generated/rh-museum/openai-graph.json") : import("@/generated/rh-museum/proof-graph.json")).then((module) => { if (alive) setGraph(module.default as unknown as Graph); });
    return () => { alive = false; };
  }, [near, graph, openai]);
  const landmarks = (openai ? graph?.landmarks : LANDMARKS) ?? {};
  const partNote = (part: string) => (openai ? graph?.parts?.find((item) => item.id === part)?.title ?? "" : PART_NOTE[part]);
  const rootName = openai ? "the main theorem" : "the final corollary";
  const name = (item: MapNode) => nodeName(item, source);

  const model = useMemo(() => {
    if (!graph || !width) return null;
    const uses = new Map<string, string[]>(), usedBy = new Map<string, string[]>();
    for (const edge of graph.edges) {
      if (edge.kind === "statement") continue;
      (uses.get(edge.from) ?? uses.set(edge.from, []).get(edge.from)!).push(edge.to);
      (usedBy.get(edge.to) ?? usedBy.set(edge.to, []).get(edge.to)!).push(edge.from);
    }
    const outline = new Map(graph.edges.filter((edge) => edge.kind === "outline").map((edge) => [`${edge.from}>${edge.to}`, edge]));
    return { ...layout(graph, width, source), uses, usedBy, outline, byId: new Map(graph.nodes.map((node) => [node.id, node])) };
  }, [graph, width, source]);

  const closure = useMemo(() => {
    if (!model || !deep) return null;
    const seen = new Set<string>([selected]);
    let frontier = [selected];
    while (frontier.length) {
      const next: string[] = [];
      for (const id of frontier) for (const dependency of model.uses.get(id) ?? []) if (!seen.has(dependency)) { seen.add(dependency); next.push(dependency); }
      frontier = next;
    }
    seen.delete(selected);
    return seen;
  }, [model, deep, selected]);

  const draw = (frame: Frame) => {
    const { ctx, width: w, palette } = frame;
    if (w !== width) { setWidth(w); return; }
    if (!model) return;
    const { placed, bands, blocks, uses, usedBy } = model;
    const sel = placed.get(selected);
    const selUses = new Set(uses.get(selected) ?? []), selUsedBy = new Set(usedBy.get(selected) ?? []);
    bands.forEach((band, index) => {
      // each part is a shelf: lit along its upper edge, falling into shade
      const shelf = ctx.createLinearGradient(0, band.y, 0, band.y + band.height);
      shelf.addColorStop(0, palette.alpha("stone", index % 2 ? 0.1 : 0.13)); shelf.addColorStop(0.5, palette.alpha("stone", 0.045)); shelf.addColorStop(1, palette.alpha("stone", 0.015));
      ctx.fillStyle = shelf; ctx.fillRect(0, band.y, w, band.height);
      ctx.fillStyle = palette.alpha("amber", 0.34); ctx.fillRect(0, band.y, w, 1);
      ctx.fillStyle = palette.amber; ctx.font = `11px ${palette.mono}`; ctx.textBaseline = "top"; ctx.textAlign = "left";
      ctx.fillText(`${band.part.toUpperCase()} · ${partNote(band.part).toUpperCase()}`.slice(0, Math.max(24, Math.floor((w - 28) / 7.2))), 14, band.y + 8);
    });
    ctx.fillStyle = palette.stoneDim; ctx.font = `11px ${palette.sans}`;
    for (const block of blocks) ctx.fillText(block.label, block.x, block.y);

    const curve = (a: Placed, b: Placed, colour: string, lineWidth: number) => {
      ctx.strokeStyle = colour; ctx.lineWidth = lineWidth;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, bend = Math.min(60, Math.abs(a.y - b.y) * 0.25 + Math.abs(a.x - b.x) * 0.08);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx + bend, my, b.x, b.y); ctx.stroke();
    };
    const lit = (a: Placed, b: Placed, colour: "cyan" | "amber") => {
      const bend = Math.min(60, Math.abs(a.y - b.y) * 0.25 + Math.abs(a.x - b.x) * 0.08), path = new Path2D();
      path.moveTo(a.x, a.y); path.quadraticCurveTo((a.x + b.x) / 2 + bend, (a.y + b.y) / 2, b.x, b.y);
      strokeLight(ctx, path, (alpha) => palette.alpha(colour, alpha * 0.8), 1.4, 0.8);
    };
    // the route from the final corollary, always faintly visible
    for (const [from, list] of uses) {
      const a = placed.get(from);
      if (!a || a.depth === null || a.depth > 2) continue;
      for (const to of list) { const b = placed.get(to); if (b && b.depth !== null && b.depth <= 3) curve(a, b, palette.alpha("stone", 0.16), 1); }
    }
    if (closure && sel) for (const id of closure) for (const to of uses.get(id) ?? []) { const a = placed.get(id), b = placed.get(to); if (a && b) curve(a, b, palette.alpha("cyan", 0.1), 1); }
    if (sel) {
      for (const id of selUses) { const b = placed.get(id); if (b) lit(sel, b, "cyan"); }
      for (const id of selUsedBy) { const a = placed.get(id); if (a) lit(a, sel, "amber"); }
    }
    for (const node of placed.values()) {
      const isSel = node.id === selected, isUse = selUses.has(node.id), isUsedBy = selUsedBy.has(node.id), inClosure = closure?.has(node.id);
      const library = node.kind === "Library input";
      const radius = isSel ? 7 : Math.min(6.2, (library ? 2.6 : 3.1) + Math.sqrt(node.usedBy) * 0.7);
      const fill = isSel ? palette.paper : isUse || inClosure ? palette.cyan : isUsedBy ? palette.amber : library ? palette.alpha("cyan", 0.38) : node.depth !== null && node.depth <= 2 ? palette.amberPale : palette.alpha("stone", node.kind === "Definition" ? 0.42 : 0.7);
      if (isSel || isUse || isUsedBy) drawLamp(ctx, node.x, node.y, 2, (alpha) => palette.alpha(isUsedBy ? "amber" : "cyan", alpha), isSel ? 15 : 8);
      ctx.fillStyle = fill;
      if (node.kind === "Theorem" || node.kind === "Corollary") ctx.fillRect(node.x - radius, node.y - radius, radius * 2, radius * 2);
      else if (node.kind === "Definition" || node.kind === "Remark") { ctx.strokeStyle = fill; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(node.x, node.y, radius - 0.5, 0, 7); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(node.x, node.y, radius, 0, 7); ctx.fill(); }
      if (isSel || node.id === hover.current) { ctx.strokeStyle = isSel ? palette.cyan : palette.paper; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(node.x, node.y, radius + 4, 0, 7); ctx.stroke(); }
    }
    // names of the landmarks and of the selection
    ctx.font = `600 12px ${palette.sans}`; ctx.textBaseline = "middle";
    // name tags step down a row when the one before is in the way
    const tags: Array<[number, number, number, number]> = [];
    const tag = (node: Placed, text: string, colour: string) => {
      const tw = ctx.measureText(text).width + 10;
      const left = node.x + 10 + tw > w - 4;
      const x = left ? node.x - 10 - tw : node.x + 10;
      let y = node.y - 10;
      for (const dy of [0, 21, -21, 42]) { y = node.y - 10 + dy; const top = y; if (!tags.some(([ax, ay, aw, ah]) => x < ax + aw + 2 && x + tw + 2 > ax && top < ay + ah && top + 20 > ay)) break; }
      tags.push([x, y, tw, 20]);
      ctx.fillStyle = palette.alpha("night", 0.9); ctx.fillRect(x, y, tw, 20);
      ctx.fillStyle = colour; ctx.textAlign = "left"; ctx.fillText(text, x + 5, y + 10.5);
    };
    if (sel) tag(sel, name(sel), palette.paper);
    for (const [id, text] of Object.entries(landmarks)) { const node = placed.get(id); if (node && id !== selected) tag(node, text, palette.amberPale); }
    const hov = hover.current ? placed.get(hover.current) : null;
    if (hov && hov.id !== selected) tag(hov, name(hov), palette.cyanPale);
  };
  const { ref, redraw } = useCanvas(draw);
  useEffect(() => { redraw(); });

  const nearest = (clientX: number, clientY: number, target: HTMLCanvasElement) => {
    if (!model) return null;
    const box = target.getBoundingClientRect();
    const x = clientX - box.left, y = clientY - box.top;
    let best: Placed | null = null, bestDistance = 14 * 14;
    for (const node of model.placed.values()) { const d = (node.x - x) ** 2 + (node.y - y) ** 2; if (d < bestDistance) { best = node; bestDistance = d; } }
    return best;
  };
  const onKey = (event: KeyboardEvent<HTMLCanvasElement>) => {
    if (!model) return;
    const current = model.placed.get(selected);
    if (!current) return;
    const delta: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = delta[event.key];
    if (!d) return;
    event.preventDefault();
    let best: Placed | null = null, bestScore = Infinity;
    for (const node of model.placed.values()) {
      if (node.id === selected) continue;
      const dx = node.x - current.x, dy = node.y - current.y;
      const along = dx * d[0] + dy * d[1], across = Math.abs(dx * d[1]) + Math.abs(dy * d[0]);
      if (along <= 0.5) continue;
      const score = along + across * 3;
      if (score < bestScore) { best = node; bestScore = score; }
    }
    if (best) setSelected(best.id);
  };

  const node = model?.byId.get(selected);
  const list = (ids: string[] | undefined) => (ids ?? []).map((id) => model!.byId.get(id)!).filter(Boolean).sort((a, b) => sectionOrder(a.section) - sectionOrder(b.section) || a.number.localeCompare(b.number, undefined, { numeric: true }));
  const matches = useMemo(() => {
    if (!graph || query.trim().length < 2) return [];
    const q = query.trim().toLowerCase();
    return graph.nodes.filter((item) => `${item.kind} ${item.number} ${item.title} ${item.id}`.toLowerCase().includes(q)).slice(0, 12);
  }, [graph, query]);
  const closureStats = closure && model ? (() => {
    const nodes = [...closure].map((id) => model.byId.get(id)!).filter(Boolean);
    return { statements: nodes.filter((item) => item.kind !== "Library input").length, library: nodes.filter((item) => item.kind === "Library input").length, published: nodes.filter((item) => item.published).length };
  })() : null;

  return (
    <div className="rhm-stage" ref={hostRef}>
      <div className="rhm-stage-head">
        <div className="rhm-legend" aria-hidden="true">
          <span><i style={{ borderColor: "hsl(var(--rhm-paper))", borderTopWidth: "6px", width: "6px" }} />theorem</span>
          <span><i style={{ borderColor: "hsl(var(--rhm-stone))", borderTopWidth: "6px", width: "6px", borderRadius: "50%" }} />proposition or lemma</span>
          <span><i style={{ borderColor: "hsl(var(--rhm-stone))", borderWidth: "1.5px", width: "9px", height: "9px", borderStyle: "solid", borderRadius: "50%" }} />definition</span>
          <span><i style={{ borderColor: "hsl(var(--rhm-cyan) / 0.6)", borderTopWidth: "5px", width: "5px", borderRadius: "50%" }} />{openai ? "reference cited from outside the paper" : "input from the literature"}</span>
          <span className="is-approx"><i />what the selection uses</span>
          <span className="is-exact"><i />what uses the selection</span>
        </div>
        <div className="rhm-control" style={{ minWidth: "min(100%, 16rem)" }}>
          <label htmlFor="map-search">Find a statement</label>
          <input id="map-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && matches.length) { setSelected(matches[0].id); setQuery(""); } }} placeholder={openai ? "5.5, Mask theorem, prime excess, ATG ..." : "Theorem A, 7.15, seesaw, B2.1 ..."} autoComplete="off" style={{ minHeight: "2.5rem", padding: "0.4rem 0.7rem", background: "hsl(var(--rhm-night))", color: "hsl(var(--rhm-paper))", border: "1px solid hsl(var(--rhm-edge))", borderRadius: "4px", fontFamily: "var(--font-sans)", fontSize: "0.9375rem", width: "100%" }} />
        </div>
      </div>
      {matches.length > 0 && (
        <ul style={{ listStyle: "none", margin: 0, padding: "0.5rem 1rem", display: "flex", flexWrap: "wrap", gap: "0.4rem", borderBottom: "1px solid hsl(var(--rhm-edge-soft))" }} aria-label="Search results">
          {matches.map((item) => <li key={item.id}><button type="button" className="rhm-btn rhm-btn-small" onClick={() => { setSelected(item.id); setQuery(""); }}>{name(item)}{item.title ? `: ${item.title.slice(0, 44)}` : ""}</button></li>)}
        </ul>
      )}
      {node && <p className="rhm-readout" style={{ padding: "0.5rem 1rem", borderBottom: "1px solid hsl(var(--rhm-edge-soft))", margin: 0 }}>Selected: <b>{name(node)}</b>{node.title ? ` · ${node.title}` : ""} · uses {node.uses} · used by {node.usedBy} · <a href="#map-selected">details below the map</a></p>}
      <div className="rhm-stage-canvas" style={{ height: model ? `${model.height}px` : "28rem" }}>
        <canvas ref={ref} tabIndex={0} role="application" aria-label={node ? `Proof map. Selected: ${name(node)}${node.title ? `, ${node.title}` : ""}. Its proof uses ${node.uses} statements and it is used by ${node.usedBy}. Arrow keys move to a neighbouring statement. The same information is listed in the panel and the index below.` : "Proof map, loading."}
          style={{ cursor: "pointer", touchAction: "pan-y" }}
          onKeyDown={onKey}
          onClick={(event) => { const hit = nearest(event.clientX, event.clientY, event.currentTarget); if (hit) setSelected(hit.id); }}
          onPointerMove={(event) => { const hit = nearest(event.clientX, event.clientY, event.currentTarget); const id = hit ? hit.id : null; if (id !== hover.current) { hover.current = id; setHovered(id); } }}
          onPointerLeave={() => { hover.current = null; setHovered(null); }} />
      </div>
      <div className="rhm-stage-bar" aria-live="polite" id="map-selected" style={{ scrollMarginTop: "6rem" }}>
        {!node ? <p className="rhm-caption">The map is drawn when it comes into view.</p> : (
          <div style={{ display: "grid", gap: "1rem" }}>
            <div>
              <p className="rhm-label rhm-label-cyan">Selected{hovered && hovered !== selected && model?.byId.get(hovered) ? ` · pointing at ${name(model.byId.get(hovered)!)}` : ""}</p>
              <h3 style={{ fontSize: "1.35rem", margin: "0.3rem 0 0.2rem" }}>{name(node)}{node.title ? <span style={{ color: "hsl(var(--rhm-stone))" }}>{`. ${node.title}`}</span> : null}</h3>
              <p className="rhm-caption" style={{ marginTop: 0 }}>
                {node.part}{node.page && !(openai && node.kind === "Library input") ? `, ${openai ? "page" : "manuscript page"} ${node.page}` : ""}. {node.depth === null ? `No chain of labelled references leads from it to ${rootName}.` : node.depth === 0 ? (openai ? "The main theorem." : "The final statement.") : `${node.depth} ${node.depth === 1 ? "step" : "steps"} from ${rootName}.`}{node.kind === "Library input" ? (openai ? (node.status === "OpenAI" ? " Another manuscript by OpenAI." : " From the literature.") : `${node.status ? ` Marked ${node.status} in the register.` : ""}${node.published ? " Discharged by a published result." : " Proved in the paper's appendices from the cited literature."}`) : ""}{node.source ? ` Source: ${node.source.file}, line ${node.source.line}.` : ""}
              </p>
              {node.words ? <p className="rhm-inwords" style={{ maxWidth: "52rem" }}><em>In the paper&rsquo;s words.</em> {node.words}</p> : null}
              <div className="rhm-control-buttons" style={{ marginTop: "0.6rem" }}>
                {openai
                  ? <a className="rhm-btn rhm-btn-small rhm-btn-primary" href={graph?.paperUrl} rel="noopener noreferrer">{node.kind === "Library input" ? "Open the paper: the reference list is on its last two pages" : `Open the paper${node.page ? `: it is on page ${node.page}` : ""}`}</a>
                  : <Link className="rhm-btn rhm-btn-small rhm-btn-primary" href={readerHref(node)} prefetch={false}>Read it in the paper</Link>}
                <button type="button" className="rhm-btn rhm-btn-small" aria-pressed={deep} onClick={() => setDeep(!deep)}>Trace everything beneath it</button>
                {Object.entries(landmarks).slice(0, 7).map(([id, text]) => <button key={id} type="button" className="rhm-btn rhm-btn-small rhm-btn-ghost" aria-pressed={selected === id} onClick={() => setSelected(id)}>{text}</button>)}
              </div>
              {closureStats && <p className="rhm-caption">Followed all the way down, {name(node)} rests on {closureStats.statements} statements of the paper and {closureStats.library} {openai ? "references cited from outside it, as far as labelled citations show" : `library inputs, ${closureStats.published} of which cite a published theorem directly`}.</p>}
            </div>
            {openai && [...model!.outline.keys()].some((key) => key.startsWith(`${selected}>`) || key.endsWith(`>${selected}`)) ? <p className="rhm-caption" style={{ margin: 0 }}>† A line taken from the paper&rsquo;s own outline, where no single proof environment says what is used. The table under the map gives the page.</p> : null}
            <div className="rhm-grid rhm-grid-2">
              {([["Its proof uses", list(model!.uses.get(selected)), "no other labelled statement."], ["It is used in the proof of", list(model!.usedBy.get(selected)), "no other labelled statement."]] as Array<[string, MapNode[], string]>).map(([title, items, empty]) => (
                <div key={title}>
                  <p className="rhm-label">{title} · {items.length}</p>
                  {items.length === 0 ? <p className="rhm-caption">{title === "Its proof uses" ? "Its proof cites" : "It is cited in the proof of"} {empty}</p> : (
                    <ul className="rhm-chapter-statements" style={{ marginTop: "0.5rem" }}>
                      {items.map((item) => <li key={item.id}><button type="button" className="rhm-btn rhm-btn-small rhm-btn-ghost" title={item.title} onClick={() => setSelected(item.id)}>{item.kind === "Library input" ? (openai ? `[${item.number}]` : `Input (${item.number})`) : `${item.kind} ${item.number}`}{model!.outline.has(`${title === "Its proof uses" ? selected : item.id}>${title === "Its proof uses" ? item.id : selected}`) ? " †" : ""}</button></li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
