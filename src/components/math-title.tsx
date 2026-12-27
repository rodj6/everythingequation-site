/**
 * MATH TITLE: a heading from the monograph's data files, with any $...$ in it
 * set as mathematics. KaTeX runs at build time and keeps its MathML and its
 * annotation, so the formula is read out and can be copied as text.
 */
import { Fragment } from "react";
import katex from "katex";

/** The titles the site's owner has approved for this. Others keep their text exactly as it is in the data. */
const approved = [
  "Source-Signature of $\\Omega_{src}$",
  "Spectral-Curvature Generator $K$",
  "Structure of $\\mathcal{X}_{\\Omega}$",
  "Source Invariant Package $\\mathcal{I}_{\\Omega}$",
  "Deposition/Readout Potential $\\mathcal{D}_{\\Omega}$",
];

export default function MathTitle({ children }: { children: string }) {
  if (!approved.some((title) => children.includes(title))) return <>{children}</>;
  return (
    <>
      {children.split(/\$([^$]+)\$/).map((part, i) =>
        i % 2 ? (
          <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(part, { throwOnError: true }) }} />
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
