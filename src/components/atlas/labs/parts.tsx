"use client";

/** The small controls every exhibit shares. Native elements, at least 44 pixels tall, usable from the keyboard. */
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { GlassBus } from "@/atlas/optics/bus";
import type { Lab, LabId, LabLook, LabState } from "@/atlas/labs";

/** What the page hands to an open exhibit. */
export interface LabProps<I extends LabId = LabId> {
  state: LabState<I>;
  valid: boolean;
  onChange: (state: LabState<I>) => void;
  /** Change to another exhibit without leaving a step in the history. */
  onLab: (lab: Lab) => void;
  look: LabLook;
  onLook: (look: Partial<LabLook>) => void;
  onEntry: (id: string) => void;
  onClose: () => void;
  /** "Resume stop 4", "Back to the instrument", … */
  closeLabel: string;
  onShare: () => void;
  shared: boolean;
  reducedMotion: boolean;
  bus: GlassBus;
  slots: { glass: HTMLElement; bay: HTMLElement; panel: HTMLElement };
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

export function Choice<T extends string | number>({ label, value, options, onChange, hideLabel, columns }: {
  label: string; value: T | null; options: ReadonlyArray<{ value: T; label: ReactNode; hint?: string; disabled?: boolean }>; onChange: (value: T) => void; hideLabel?: boolean; columns?: number;
}) {
  const name = useId();
  return (
    <fieldset className="lab-choice">
      <legend className={hideLabel ? "sr-only" : undefined}>{label}</legend>
      <div style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, display: "grid" } : undefined}>
        {options.map((option) => (
          <label key={String(option.value)} title={option.hint} data-on={value === option.value ? "true" : "false"}>
            <input type="radio" name={name} checked={value === option.value} disabled={option.disabled} onChange={() => onChange(option.value)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Dial({ label, words, value, min, max, step, onChange }: { label: string; words: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  const id = useId();
  return (
    <div className="lab-range">
      <label htmlFor={id}><span className="atlas-aperture-name">{label}</span><span className="atlas-aperture-words">{words}</span></label>
      <div className="atlas-aperture">
        <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={words} style={{ ["--fill" as string]: `${((value - min) / (max - min)) * 100}%` }} onChange={(event) => onChange(Number(event.target.value))} />
      </div>
    </div>
  );
}

export function EntryLink({ id, onEntry, children }: { id: string; onEntry: (id: string) => void; children: ReactNode }) {
  return (
    <a href={`/atlas?focus=${id}`} className="atlas-link" onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      onEntry(id);
    }}>{children}</a>
  );
}

/** The frame of every exhibit's reading panel. */
export function LabPanel({ props, place, title, lead, tabs, tab, onTab, children, foot }: {
  props: Pick<LabProps, "onClose" | "closeLabel" | "onShare" | "shared" | "headingRef" | "valid">; place: string; title: string; lead?: ReactNode;
  tabs?: ReadonlyArray<{ id: string; label: string }>; tab?: string; onTab?: (id: string) => void; children: ReactNode; foot?: ReactNode;
}) {
  const base = useId();
  const list = useRef<HTMLDivElement>(null);
  return (
    <div className="atlas-view lab-panel">
      <div className="lab-panel-head">
        <button type="button" className="atlas-back" onClick={props.onClose}><span aria-hidden="true">← </span>{props.closeLabel}</button>
        <button type="button" className="atlas-back" onClick={props.onShare}>{props.shared ? "Link copied" : "Copy this example"}</button>
      </div>
      {props.valid ? null : <p className="lab-notice" role="status">This link is missing a valid setting. Here is the starting example{place === "On the plate" ? " at 13" : ""}.</p>}
      <p className="section-label">{place}</p>
      <h2 ref={props.headingRef} tabIndex={-1} className="atlas-view-title">{title}</h2>
      {lead ? <div className="atlas-view-lead">{lead}</div> : null}
      {tabs && onTab ? (
        <div ref={list} role="tablist" aria-label="Parts of this example" className="lab-tabs" onKeyDown={(event) => {
          const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          event.preventDefault();
          const next = (tabs.findIndex((item) => item.id === tab) + step + tabs.length) % tabs.length;
          onTab(tabs[next].id);
          list.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
        }}>
          {tabs.map((item) => (
            <button key={item.id} type="button" role="tab" id={`${base}-${item.id}`} aria-selected={item.id === tab} aria-controls={`${base}-panel`} tabIndex={item.id === tab ? 0 : -1} onClick={() => onTab(item.id)}>{item.label}</button>
          ))}
        </div>
      ) : null}
      <div role={tabs ? "tabpanel" : undefined} id={tabs ? `${base}-panel` : undefined} aria-labelledby={tabs ? `${base}-${tab}` : undefined} className="lab-body">{children}</div>
      {foot}
    </div>
  );
}

/** A clock for examples that run: whole steps at an even pace, stopped when the page is hidden. */
export function useTicker(running: boolean, interval: number, onTick: () => void): void {
  const tick = useRef(onTick);
  useEffect(() => { tick.current = onTick; });
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => { if (!document.hidden) tick.current(); }, interval);
    return () => window.clearInterval(timer);
  }, [running, interval]);
}

/** A number that eases to its target; it jumps there when motion is reduced. */
export function useEased(target: number, reducedMotion: boolean, seconds = 0.35): number {
  const [value, setValue] = useState(target);
  const at = useRef(target);
  const settle = useCallback((next: number) => { at.current = next; setValue(next); }, []);
  useEffect(() => {
    if (reducedMotion) { settle(target); return; }
    const from = at.current;
    if (from === target) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / (seconds * 1000));
      settle(from + (target - from) * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, reducedMotion, seconds, settle]);
  return reducedMotion ? target : value;
}
