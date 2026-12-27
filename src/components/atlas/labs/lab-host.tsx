"use client";

/** Chooses the component for an open exhibit. Loaded only when a visitor opens one. */
import { useEffect } from "react";
import type { Lab } from "@/atlas/labs";
import CellLab from "./cell-lab";
import { EquationLab, LawLab } from "./law-lab";
import type { LabProps } from "./parts";
import RoutesLab from "./routes-lab";
import SourceLab from "./source-lab";
import TurnLab from "./turn-lab";

export default function LabHost({ lab, onReady, ...rest }: Omit<LabProps, "state" | "valid" | "onChange"> & { lab: Lab; onReady: () => void }) {
  useEffect(() => { onReady(); }, [lab.id, onReady]);
  const { onLab } = rest;
  switch (lab.id) {
    case "turn": return <TurnLab {...rest} state={lab.state} valid={lab.valid} onChange={(state) => onLab({ id: "turn", state, valid: true })} />;
    case "cell": return <CellLab {...rest} state={lab.state} valid={lab.valid} onChange={(state) => onLab({ id: "cell", state, valid: true })} />;
    case "routes": return <RoutesLab {...rest} state={lab.state} valid={lab.valid} onChange={(state) => onLab({ id: "routes", state, valid: true })} />;
    case "law": return <LawLab {...rest} state={lab.state} valid={lab.valid} onChange={(state) => onLab({ id: "law", state, valid: true })} />;
    case "equation": return <EquationLab {...rest} state={lab.state} valid={lab.valid} onChange={(state) => onLab({ id: "equation", state, valid: true })} />;
    case "source": return <SourceLab {...rest} state={lab.state} valid={lab.valid} onChange={(state) => onLab({ id: "source", state, valid: true })} />;
  }
}
