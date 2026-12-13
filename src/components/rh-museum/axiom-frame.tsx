import Link from "next/link";
import type { ReactNode } from "react";
import { axiomGallery, leanPointer, leanUrl, preprintPageUrl } from "@/config/rh-museum-axiom";
import { rhMuseum } from "@/config/rh-museum";

/** The credit line shown at the top of every page of the gallery. */
export function AxiomCredit({ children }: { children?: ReactNode }) {
  const p = axiomGallery.preprint;
  return (
    <aside className="rhm-axiom-credit" aria-label="Credit">
      <p style={{ margin: 0 }}>
        <strong>This gallery presents the work of {axiomGallery.credit}.</strong> The theorems, the proof and the Lean development are theirs: &ldquo;{p.shortTitle}&rdquo; ({p.id}, version {p.version}, {p.dateLabel}, {p.license}). It extends the method of Levent Alpöge and Claude from the rational numbers to totally real number fields. It is not a result of {rhMuseum.paper.author}&rsquo;s written account, and nothing in that account depends on it.
      </p>
      {children ? <p style={{ margin: 0 }}>{children}</p> : null}
    </aside>
  );
}

/** The three pages of the gallery. */
export function AxiomSubnav({ current }: { current: "tour" | "proof-route" | "lean" }) {
  const items = [
    { id: "tour", href: axiomGallery.routeUrl(), label: "The tour" },
    { id: "proof-route", href: axiomGallery.routeUrl("proof-route"), label: "The proof route, step by step" },
    { id: "lean", href: axiomGallery.routeUrl("lean"), label: "The Lean certificate and its three axioms" },
  ] as const;
  return (
    <nav className="rhm-entrance-actions" aria-label="Pages of the Axiom Math gallery">
      {items.map((item) => <Link key={item.id} className={`rhm-btn${current === item.id ? " rhm-btn-primary" : ""}`} href={item.href} aria-current={current === item.id ? "page" : undefined}>{item.label}</Link>)}
    </nav>
  );
}

/** "p. 63" as a link into the preprint PDF. */
export function PreprintPage({ page, children }: { page: number; children?: ReactNode }) {
  return <a href={preprintPageUrl(page)} title={`Open the Axiom Math preprint at page ${page}`}>{children ?? `p. ${page}`}</a>;
}

/** A Lean declaration, linked to its line at the pinned commit. */
export function Lean({ id, file, line, name }: { id?: string; file?: string; line?: number; name?: string }) {
  const pointer = id ? leanPointer(id) : { file: file!, line: line!, name: name! };
  return <a className="rhm-lean" href={leanUrl(pointer.file, pointer.line)} rel="noopener noreferrer" title={`${pointer.file}, line ${pointer.line}, at commit ${axiomGallery.lean.commitShort}`}>{pointer.name}</a>;
}

/** The sources of a step: preprint pages and Lean declarations. */
export function StepSources({ pages, lean, section }: { pages: number[]; lean?: string[]; section: string }) {
  return (
    <ul className="rhm-step-src">
      <li>Preprint {section}, {pages.map((page, index) => <span key={page}>{index ? ", " : ""}<PreprintPage page={page} /></span>)}</li>
      {(lean ?? []).map((id) => { const pointer = leanPointer(id); return <li key={id}>Lean: <Lean id={id} /> <span>({pointer.file.replace(/^lean\//, "")}:{pointer.line})</span></li>; })}
    </ul>
  );
}

/** Where the gallery's facts were checked, and against what. */
export function AxiomProvenance() {
  const p = axiomGallery.preprint, l = axiomGallery.lean, c = axiomGallery.check;
  return (
    <p className="rhm-honesty">
      <strong>Sources and checks.</strong> Preprint: <a href={p.url} rel="noopener noreferrer">{p.id}</a>, {p.pages} pages, {p.license}{p.localUrl ? <>; a copy is <a href={p.localUrl}>kept with this museum</a> under that licence</> : null}. The copy used here is byte for byte the public PDF (SHA-256 <span style={{ fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{p.sha256.slice(0, 16)}…</span>, checked {p.checkedLabel}). Lean: <a href={l.treeUrl} rel="noopener noreferrer">AxiomMath/erh-totally-real at commit {l.commitShort}</a> ({l.commitDateLabel}), {l.license}. The release supplied to this museum is identical to that commit, and {c.pointersChecked} links from this gallery into it were checked line by line. This museum did not compile the Lean. Statements about what compiles, and about which axioms each theorem depends on, are Axiom Math&rsquo;s, from Appendix A of the preprint and the README of the release.{" "}
      <strong>Status.</strong> The preprint is a report by its authors. This gallery explains it and does not referee it.
    </p>
  );
}

/** The two facts to keep in mind about the extension: what Lean checks, and that the preprint is its authors' report. */
export function AxiomStatusRow() {
  return (
    <div className="rhm-status-row">
      <Link className="rhm-status rhm-status-moss" href={axiomGallery.routeUrl("lean")} title="The deduction of the main theorems from three published results is checked in Lean 4. The three results are declared as axioms."><i aria-hidden="true" />Lean 4 <b>checked, given three axioms</b></Link>
      <a className="rhm-status rhm-status-review" href={axiomGallery.preprint.url} rel="noopener noreferrer" title="A report by Axiom Math. This museum explains it and does not referee it."><i aria-hidden="true" />Preprint <b>a report by its authors</b></a>
    </div>
  );
}

/** Which number fields the extension reaches: a schematic map. */
export function FieldMap() {
  return (
    <figure className="rhm-figure is-wide rhm-fieldmap">
      <svg viewBox="0 0 560 330" role="img" aria-label="A map of number fields. The rational numbers sit at the centre, inside the abelian fields. Around them are two regions reached by Axiom Math: totally real fields and CM fields. Outside both is the region of all other number fields, which this method does not reach. When the preprint was written the best known result there was the half-plane with real part above 31 over 32. A proof by OpenAI, by a different method, has since been released for that region too.">
        <rect x="8" y="8" width="544" height="314" rx="6" fill="hsl(var(--rhm-night))" stroke="hsl(var(--rhm-rose) / 0.7)" strokeDasharray="6 5" />
        <text x="24" y="34" fontSize="12.5" fill="hsl(var(--rhm-rose))">All other number fields, and characters of mixed sign</text>
        <text x="24" y="52" fontSize="11.5" fill="hsl(var(--rhm-stone-dim))">not reached by this method · since covered by OpenAI&rsquo;s proof, Gallery 13</text>
        <ellipse cx="205" cy="190" rx="178" ry="112" fill="hsl(var(--rhm-moss) / 0.13)" stroke="hsl(var(--rhm-moss))" strokeWidth="1.6" />
        <ellipse cx="360" cy="190" rx="178" ry="112" fill="hsl(var(--rhm-moss) / 0.1)" stroke="hsl(var(--rhm-moss))" strokeWidth="1.6" />
        <text x="62" y="150" fontSize="14" fill="hsl(var(--rhm-moss-pale))">Totally real fields</text>
        <text x="62" y="169" fontSize="11.5" fill="hsl(var(--rhm-stone))">zeta, norm characters,</text>
        <text x="62" y="184" fontSize="11.5" fill="hsl(var(--rhm-stone))">characters of uniform sign</text>
        <text x="498" y="150" fontSize="14" textAnchor="end" fill="hsl(var(--rhm-moss-pale))">CM fields</text>
        <text x="498" y="169" fontSize="11.5" textAnchor="end" fill="hsl(var(--rhm-stone))">zeta and</text>
        <text x="498" y="184" fontSize="11.5" textAnchor="end" fill="hsl(var(--rhm-stone))">norm characters</text>
        <ellipse cx="282" cy="200" rx="74" ry="62" fill="hsl(var(--rhm-amber) / 0.16)" stroke="hsl(var(--rhm-amber))" strokeWidth="1.6" />
        <text x="282" y="178" fontSize="12.5" textAnchor="middle" fill="hsl(var(--rhm-amber-pale))">Abelian fields</text>
        <text x="282" y="194" fontSize="10.5" textAnchor="middle" fill="hsl(var(--rhm-stone))">from the rational case</text>
        <circle cx="282" cy="222" r="16" fill="hsl(var(--rhm-cyan) / 0.25)" stroke="hsl(var(--rhm-cyan))" strokeWidth="1.6" />
        <text x="282" y="227" fontSize="14" textAnchor="middle" fill="hsl(var(--rhm-paper))" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>Q</text>
        <text x="282" y="300" fontSize="11.5" textAnchor="middle" fill="hsl(var(--rhm-stone-dim))">Schematic. An abelian field is totally real or CM. Other fields of either kind are not abelian.</text>
      </svg>
      <figcaption><span style={{ color: "hsl(var(--rhm-cyan-pale))" }}>Cyan</span>: the rational numbers, the subject of Rooms 1 to 11. <span style={{ color: "hsl(var(--rhm-amber-pale))" }}>Amber</span>: abelian fields, which follow from the rational case with no further input. <span style={{ color: "hsl(var(--rhm-moss-pale))" }}>Green</span>: what Axiom Math adds, given three published theorems. Dashed: out of reach of this method. When the preprint was written the best result there was the half-plane with real part above 31/32, due to Cureton and Thorner. <Link href="/riemann-hypothesis/openai-erh">OpenAI&rsquo;s proof</Link>, by a different method, now states the full result there as well.</figcaption>
    </figure>
  );
}
