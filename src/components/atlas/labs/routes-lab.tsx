"use client";

/** BEHIND THE IRIS: the aperture drawn apart, and which of its four routes a case can take. */
import { createPortal } from "react-dom";
import { INITIAL_ROUTES, ROUTE_IDS, routeOf, type RouteId, type RoutesState } from "@/atlas/exhibits/routes";
import { openLab } from "@/atlas/labs";
import { GlassPoint, GlassSheet } from "./glass";
import { EntryLink, LabPanel, type LabProps } from "./parts";

const ROUTES: Record<RouteId, { label: string; reveal: string; entry: string; at: [number, number]; why: string }> = {
  full: { label: "Full", reveal: "The structure needed for the field is available. Follow it into the glass cell.", entry: "aperture-routing", at: [0, -0.62], why: "The case supplies the spectral structure the field needs, so the first check already passes." },
  effective: { label: "Effective", reveal: "A response can be described even though some of the detail has been set aside.", entry: "route-effective", at: [0.62, 0], why: "The field's structure is missing, and a controlled response still survives." },
  residue: { label: "Residue", reveal: "We can point to a specific missing piece or a condition that fails.", entry: "route-residue", at: [0, 0.62], why: "Neither a full carrier nor a controlled response is here, and we can name what stands in the way." },
  null: { label: "Null", reveal: "This case supports no carrier here.", entry: "route-null", at: [-0.62, 0], why: "None of the other three exists for this case." },
};
const CONDITIONS = [
  { key: "spectral", label: "The structure the field needs", yes: "supplied", no: "missing" },
  { key: "response", label: "A controlled response", yes: "survives", no: "does not survive" },
  { key: "named", label: "The missing piece", yes: "can be named", no: "cannot be named" },
] as const;

export default function RoutesLab(props: LabProps<"routes">) {
  const { state, onChange, onLab, bus, slots, onEntry } = props;
  const open = routeOf(state);
  const shown = state.look ?? open;
  const set = (next: Partial<RoutesState>) => onChange({ ...state, look: null, ...next });
  /** The checks stop at the first that settles the route. */
  const needed = state.spectral ? 1 : state.response ? 2 : 3;

  const glass = (
    <>
      <GlassSheet bus={bus} on="routes" label={`Four sockets around the case. The ${ROUTES[open].label.toLowerCase()} route is open.`}>
        <circle r={1} className="glass-ground" />
        <circle r={0.93} className="dial-line" />
        {ROUTE_IDS.map((id) => {
          const [x, y] = ROUTES[id].at, on = id === open;
          return (
            <g key={id} className={on ? "route is-open" : "route"}>
              <line x1={x * 0.36} y1={y * 0.36} x2={x * (on ? 0.7 : 0.48)} y2={y * (on ? 0.7 : 0.48)} />
              {on ? <path d="M-0.05 -0.05L0 0L-0.05 0.05" transform={`translate(${x * 0.62} ${y * 0.62}) rotate(${(Math.atan2(y, x) * 180) / Math.PI})`} /> : <line x1={x * 0.48 - y * 0.08} y1={y * 0.48 + x * 0.08} x2={x * 0.48 + y * 0.08} y2={y * 0.48 - x * 0.08} />}
              <circle cx={x} cy={y} r={0.17} />
              {on ? <circle cx={x} cy={y} r={0.13} className="route-light" /> : null}
            </g>
          );
        })}
        <circle r={0.2} className="route-case" />
      </GlassSheet>
      <GlassPoint bus={bus} on="routes" x={0} y={0} className="cell-value"><span>Case</span></GlassPoint>
      {ROUTE_IDS.map((id) => {
        const [x, y] = ROUTES[id].at;
        return (
          <GlassPoint key={id} bus={bus} on="routes" x={x} y={y} className="route-socket">
            <button type="button" data-on={id === open} aria-pressed={id === shown} onClick={() => onChange({ ...state, look: id === open ? null : id })}>{ROUTES[id].label}</button>
          </GlassPoint>
        );
      })}
    </>
  );

  const bay = (
    <div className="bay bay-routes">
      {CONDITIONS.map(({ key, label, yes, no }, index) => (
        <section className="bay-slot" key={key} data-idle={index >= needed ? "true" : undefined}>
          <h3>{index + 1}. {label}</h3>
          <button type="button" role="switch" aria-checked={state[key]} aria-label={`${label}: ${state[key] ? yes : no}`} className="lab-switch" onClick={() => set({ [key]: !state[key] })}>
            <span aria-hidden="true" className="atlas-probe-track"><span /></span><span>{state[key] ? yes : no}</span>
          </button>
        </section>
      ))}
      <section className="bay-slot is-known"><h3>Open route</h3><p className="bay-answer">{ROUTES[open].label}</p></section>
    </div>
  );

  const panel = (
    <LabPanel props={props} place="Tier 0.5 · Aperture" title="What can this case support?"
      foot={<p className="lab-foot"><EntryLink id="aperture-routing" onEntry={onEntry}>How the aperture sorts its cases</EntryLink></p>}>
      <p className="lab-text">Some differences come from the way we describe a thing. Others change what it can do. The aperture sorts out which differences to set aside, which relations to keep and which route is available.</p>
      <div className="lab-result" data-settled="true">
        <p className="lab-result-main">{ROUTES[shown].label}</p>
        <p aria-live="polite">{ROUTES[shown].reveal}</p>
        <p className="lab-count">{shown === open ? ROUTES[open].why : `You are reading about this socket. This case opens the ${ROUTES[open].label.toLowerCase()} route.`}</p>
      </div>
      <p className="lab-caption">A route follows from what the case supplies.</p>
      <div className="atlas-actions">
        {open === "full" ? <button type="button" className="atlas-button is-primary" onClick={() => onLab(openLab("cell"))}>Follow it into the glass cell</button> : <button type="button" className="atlas-button is-primary" onClick={() => onChange(INITIAL_ROUTES)}>Return to the full example</button>}
        <button type="button" className="atlas-button" onClick={() => onEntry(ROUTES[shown].entry)}>Inspect this condition</button>
      </div>
      <h3 className="lab-subhead">The parts, drawn apart</h3>
      <ol className="lab-parts">
        <li><strong>First collar · set aside</strong> Differences that come only from the way we describe the case.</li>
        <li><strong>Second collar · compare</strong> Relations that must survive, whatever the description.</li>
        <li><strong>Third collar · complete</strong> What the case still needs before a route can be chosen.</li>
        <li><strong>The turret · route</strong> Four sockets. The one that opens follows from the case.</li>
      </ol>
      <p className="lab-hint">The iris slider on the bench changes how sharp the picture is. This aperture is about what can be realized. A clearer picture never opens another route.</p>
      <h3 className="lab-subhead">All four routes</h3>
      <table className="lab-table"><tbody>{ROUTE_IDS.map((id) => <tr key={id} data-lit={id === open}><th scope="row">{ROUTES[id].label}</th><td>{ROUTES[id].reveal}</td></tr>)}</tbody></table>
    </LabPanel>
  );
  return <>{createPortal(glass, slots.glass)}{createPortal(bay, slots.bay)}{createPortal(panel, slots.panel)}</>;
}
