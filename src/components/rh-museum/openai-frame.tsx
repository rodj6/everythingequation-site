import Link from "next/link";
import type { ReactNode } from "react";
import { openAiGallery, openAiLeanUrl, openAiName, openAiPointer, openAiStatement } from "@/config/rh-museum-openai";
import { rhMuseum } from "@/config/rh-museum";
import { exhibitUrl } from "@/lib/rh-museum/exhibits";

/** The credit line shown at the top of every page of the gallery. */
export function OpenAiCredit({ children }: { children?: ReactNode }) {
  const p = openAiGallery.paper, r = openAiGallery.repository;
  return (
    <aside className="rhm-axiom-credit" aria-label="Credit">
      <p style={{ margin: 0 }}>
        <strong>This gallery presents the work of {openAiGallery.credit}.</strong> The theorem, the proof and the Lean library are theirs: &ldquo;{p.title}&rdquo; ({p.pages} pages, {p.dateLabel}), released on {p.releasedLabel} in the public repository <a href={r.url} rel="noopener noreferrer">{r.name}</a>, whose notes say its manuscripts were produced by {p.producedBy}. The method is OpenAI&rsquo;s own. It is not the method of Levent Alpöge and Claude, it is not a result of {rhMuseum.paper.author}&rsquo;s written account, and nothing in Rooms 1 to 11 depends on it.
      </p>
      {children ? <p style={{ margin: 0 }}>{children}</p> : null}
    </aside>
  );
}

/** The three pages of the gallery. */
export function OpenAiSubnav({ current }: { current: "tour" | "proof-route" | "lean" }) {
  const items = [
    { id: "tour", href: openAiGallery.routeUrl(), label: "The tour" },
    { id: "proof-route", href: openAiGallery.routeUrl("proof-route"), label: "The proof route and its map" },
    { id: "lean", href: openAiGallery.routeUrl("lean"), label: "The Lean library and what it states" },
  ] as const;
  return (
    <nav className="rhm-entrance-actions" aria-label="Pages of the OpenAI gallery">
      {items.map((item) => <Link key={item.id} className={`rhm-btn${current === item.id ? " rhm-btn-primary" : ""}`} href={item.href} aria-current={current === item.id ? "page" : undefined}>{item.label}</Link>)}
    </nav>
  );
}

/** "p. 36" as a link to OpenAI's paper. The public viewer opens at the first page, so the number is given in words. */
export function PaperPage({ page, children }: { page: number; children?: ReactNode }) {
  return <a href={openAiGallery.paper.url} rel="noopener noreferrer" title={`OpenAI's paper, page ${page} of ${openAiGallery.paper.pages}`}>{children ?? `p. ${page}`}</a>;
}

/** A numbered statement of OpenAI's paper, looked up by its label: "Theorem 5.5", optionally with its name and page. */
export function OaRef({ of, name = false, page = false }: { of: string; name?: boolean; page?: boolean }) {
  const node = openAiStatement(of);
  return (
    <>
      <Link href={`${openAiGallery.routeUrl("proof-route")}#s-${node.number.replace(/\./g, "-")}`} title={`${openAiName(node)}${node.title ? `, ${node.title}` : ""}: OpenAI's paper, page ${node.page}`}>{openAiName(node)}</Link>
      {name && node.title ? ` (${node.title})` : ""}
      {page && node.page ? <>, <PaperPage page={node.page} /></> : null}
    </>
  );
}

/** A Lean declaration of OpenAI's library, linked to its line at the pinned commit. */
export function OaLean({ id }: { id: string }) {
  const pointer = openAiPointer(id);
  return <a className="rhm-lean" href={openAiLeanUrl(pointer.file, pointer.line)} rel="noopener noreferrer" title={`lean/${pointer.file}, line ${pointer.line}, at commit ${openAiGallery.repository.commitShort}`}>{pointer.name}</a>;
}

/** Where the gallery's facts were checked, and against what. */
export function OpenAiProvenance() {
  const p = openAiGallery.paper, r = openAiGallery.repository, c = openAiGallery.check, l = openAiGallery.lean;
  return (
    <p className="rhm-honesty">
      <strong>Sources and checks.</strong> Paper: <a href={p.url} rel="noopener noreferrer">{r.name}, {p.edition}</a>, {p.pages} pages. The copy read for this gallery is byte for byte the PDF in that repository at commit <a href={r.treeUrl} rel="noopener noreferrer">{r.commitShort}</a> (SHA-256 <span style={{ fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{p.sha256.slice(0, 16)}…</span>, checked {p.checkedLabel}). The repository is under the {r.license}. The paper is not copied into this site: every link goes to the repository. Statement numbers, names and pages on these pages are read by script from the paper&rsquo;s own LaTeX source: {c.counts.statements} numbered statements, {c.counts.proofs} proofs, {c.counts.sections} sections, {c.anchors.length} anchors and {c.sections.length} route steps checked, {c.problems.length} differences. Lean: {c.lean.pointers.length} pointers checked against the files at that commit, {c.lean.pointers.filter((pointer) => !pointer.ok).length} failed; the library folder holds {l.libraryFiles.toLocaleString("en-GB")} files and {l.libraryLines.toLocaleString("en-GB")} lines, declares no axiom and contains no <code>sorry</code>. The library was not compiled here and the comparator was not run.{" "}
      <strong>Source.</strong> OpenAI released this preprint on 12 December 2026.
    </p>
  );
}

/** The two facts to keep in mind: a preprint, and a Lean library whose checks were not repeated here. */
export function OpenAiStatusRow() {
  return (
    <div className="rhm-status-row">
      <a className="rhm-status rhm-status-review" href={openAiGallery.paper.url} rel="noopener noreferrer" title="A preprint released by OpenAI on 12 December 2026."><i aria-hidden="true" />OpenAI preprint <b>12 December 2026</b></a>
      <Link className="rhm-status rhm-status-moss" href={openAiGallery.routeUrl("lean")} title="OpenAI's repository includes a Lean 4 library and states that it proves the theorem using only Lean's three standard axioms. This museum checked the statements and pointers, and did not compile the library."><i aria-hidden="true" />OpenAI Lean library <b>formal statements</b></Link>
    </div>
  );
}

/**
 * Who has put which zeros on the line: a schematic of statements, not of proofs.
 * Colours are fixed so the figure reads the same in every room.
 */
export function ResultsMap({ caption = true }: { caption?: boolean }) {
  const iris = "hsl(var(--rhm-iris))", irisPale = "hsl(var(--rhm-iris-pale))", moss = "hsl(var(--rhm-moss-fixed))", mossPale = "hsl(var(--rhm-moss-fixed-pale))";
  return (
    <figure className="rhm-figure is-wide rhm-fieldmap">
      <svg viewBox="0 0 600 372" role="img" aria-label="A map of results. The rational numbers sit at the centre: the Riemann hypothesis, proved in Lean by Alpöge and Claude. Around them are the abelian fields, which follow from the Dirichlet case. Two larger regions, totally real fields and CM fields, are the extension by Axiom Math. The outer frame is every number field, with every finite-order Hecke L-function and every Artin L-function: the result released by OpenAI on 12 December 2026, by a different method.">
        <rect x="6" y="6" width="588" height="336" rx="8" fill="hsl(var(--rhm-iris) / 0.07)" stroke={iris} strokeWidth="1.8" />
        <text x="24" y="33" fontSize="14" fill={irisPale}>Every number field</text>
        <text x="24" y="51" fontSize="11.5" fill="hsl(var(--rhm-stone))">zeta functions, all finite-order Hecke L-functions, Artin L-functions</text>
        <text x="576" y="33" fontSize="11.5" textAnchor="end" fill={iris}>OpenAI · 12 December 2026</text>
        <text x="576" y="51" fontSize="11.5" textAnchor="end" fill="hsl(var(--rhm-stone-dim))">a different method · Gallery 13</text>
        <ellipse cx="222" cy="206" rx="186" ry="112" fill="hsl(var(--rhm-moss-fixed) / 0.13)" stroke={moss} strokeWidth="1.6" />
        <ellipse cx="378" cy="206" rx="186" ry="112" fill="hsl(var(--rhm-moss-fixed) / 0.1)" stroke={moss} strokeWidth="1.6" />
        <text x="62" y="166" fontSize="13.5" fill={mossPale}>Totally real fields</text>
        <text x="62" y="184" fontSize="11" fill="hsl(var(--rhm-stone))">zeta, norm characters,</text>
        <text x="62" y="198" fontSize="11" fill="hsl(var(--rhm-stone))">uniform-sign characters</text>
        <text x="538" y="166" fontSize="13.5" textAnchor="end" fill={mossPale}>CM fields</text>
        <text x="538" y="184" fontSize="11" textAnchor="end" fill="hsl(var(--rhm-stone))">zeta and</text>
        <text x="538" y="198" fontSize="11" textAnchor="end" fill="hsl(var(--rhm-stone))">norm characters</text>
        <text x="300" y="334" fontSize="11.5" textAnchor="middle" fill={moss}>Green: Axiom Math · given three published theorems · Gallery 12</text>
        <ellipse cx="300" cy="212" rx="78" ry="64" fill="hsl(var(--rhm-amber) / 0.16)" stroke="hsl(var(--rhm-amber))" strokeWidth="1.6" />
        <text x="300" y="186" fontSize="12.5" textAnchor="middle" fill="hsl(var(--rhm-amber-pale))">Abelian fields</text>
        <text x="300" y="201" fontSize="10.5" textAnchor="middle" fill="hsl(var(--rhm-stone))">Dirichlet L-functions</text>
        <circle cx="300" cy="234" r="17" fill="hsl(var(--rhm-cyan) / 0.25)" stroke="hsl(var(--rhm-cyan))" strokeWidth="1.6" />
        <text x="300" y="239" fontSize="14.5" textAnchor="middle" fill="hsl(var(--rhm-paper))" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>Q</text>
        <text x="300" y="362" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone-dim))">Schematic. Regions show which functions each statement covers. They do not show one proof resting on another.</text>
      </svg>
      {caption ? (
        <figcaption>
          <span style={{ color: "hsl(var(--rhm-cyan-pale))" }}>Cyan</span> and <span style={{ color: "hsl(var(--rhm-amber-pale))" }}>amber</span>: the Riemann hypothesis and the Dirichlet case, proved in Lean by Levent Alpöge and Claude and written out in <Link href={exhibitUrl("why-it-is-true")}>Rooms 7 to 11</Link>. <span style={{ color: mossPale }}>Green</span>: the <Link href={exhibitUrl("axiom-math")}>extension by Axiom Math</Link>. <span style={{ color: irisPale }}>Violet</span>: the <Link href={exhibitUrl("openai-erh")}>result released by OpenAI</Link>, whose statement contains the others and whose proof uses none of them.
        </figcaption>
      ) : null}
    </figure>
  );
}

/** The shape of OpenAI's argument: two bounds for one quantity. */
export function TwoBoundsFigure() {
  const iris = "hsl(var(--rhm-iris))", irisPale = "hsl(var(--rhm-iris-pale))";
  const box = (x: number, y: number, w: number, h: number, stroke: string, fill = "hsl(var(--rhm-night-2))") => <rect x={x} y={y} width={w} height={h} rx="5" fill={fill} stroke={stroke} strokeWidth="1.4" />;
  const arrow = (x1: number, y1: number, x2: number, y2: number, colour: string) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={colour} strokeWidth="1.5" markerEnd="url(#oa-arrow)" />;
  const bound = openAiStatement("r:bound"), construction = openAiStatement("r:construction"), excess = openAiStatement("a:target");
  return (
    <figure className="rhm-figure is-wide rhm-fieldmap rhm-twobounds">
      <svg viewBox="0 0 600 392" role="img" aria-label={`Two columns meet at the bottom. Left: a zero off the line gives an excess of primes (${openAiName(excess)}), which gives the upper bound: the excess per output is at most a quantity tending to zero (${openAiName(bound)}). Right: independent digits give the lower bound: the excess per output is at least a constant times A (${openAiName(construction)}). Both bounds are for the same family of tensors, and A tends to infinity, so they cannot both hold.`}>
        <defs><marker id="oa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="hsl(var(--rhm-stone))" /></marker></defs>
        {box(40, 14, 230, 46, "hsl(var(--rhm-rose))")}
        <text x="155" y="34" fontSize="13" textAnchor="middle" fill="hsl(var(--rhm-rose))">Suppose a zero off the line</text>
        <text x="155" y="51" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">real part strictly between ½ and 1</text>
        {arrow(155, 60, 155, 88, "hsl(var(--rhm-stone))")}
        {box(40, 90, 230, 58, "hsl(var(--rhm-amber))")}
        <text x="155" y="111" fontSize="13" textAnchor="middle" fill="hsl(var(--rhm-amber-pale))">An excess of primes</text>
        <text x="155" y="128" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">in one Frobenius class, at multiplicity m,</text>
        <text x="155" y="141" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">across a whole band of scales · {openAiName(excess)}</text>
        {arrow(155, 148, 155, 180, "hsl(var(--rhm-stone))")}
        {box(40, 182, 230, 74, "hsl(var(--rhm-cyan))")}
        <text x="155" y="203" fontSize="12" textAnchor="middle" fill="hsl(var(--rhm-cyan-pale))">UPPER BOUND · {openAiName(bound)}</text>
        <text x="155" y="226" fontSize="15" textAnchor="middle" fill="hsl(var(--rhm-paper))" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>e(T) ≤ o(1)</text>
        <text x="155" y="245" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">for every admissible family</text>

        {box(330, 90, 230, 58, iris)}
        <text x="445" y="111" fontSize="13" textAnchor="middle" fill={irisPale}>A extra digits, kept independent</text>
        <text x="445" y="128" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">built from the geometry of the bands alone:</text>
        <text x="445" y="141" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">no count of primes is used</text>
        {arrow(445, 148, 445, 180, "hsl(var(--rhm-stone))")}
        {box(330, 182, 230, 74, iris)}
        <text x="445" y="203" fontSize="12" textAnchor="middle" fill={irisPale}>LOWER BOUND · {openAiName(construction)}</text>
        <text x="445" y="226" fontSize="15" textAnchor="middle" fill="hsl(var(--rhm-paper))" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>e(T) ≥ c₀A − o(A)</text>
        <text x="445" y="245" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone))">for one admissible family</text>

        {arrow(155, 256, 262, 300, "hsl(var(--rhm-stone))")}
        {arrow(445, 256, 338, 300, "hsl(var(--rhm-stone))")}
        {box(170, 302, 260, 62, "hsl(var(--rhm-paper))", "hsl(var(--rhm-granite-2))")}
        <text x="300" y="324" fontSize="13" textAnchor="middle" fill="hsl(var(--rhm-paper))">The same tensors, the same H and J</text>
        <text x="300" y="342" fontSize="12" textAnchor="middle" fill="hsl(var(--rhm-stone))">A grows without bound, so both cannot hold.</text>
        <text x="300" y="357" fontSize="12" textAnchor="middle" fill="hsl(var(--rhm-rose))">There is no such zero.</text>
        <text x="300" y="384" fontSize="11" textAnchor="middle" fill="hsl(var(--rhm-stone-dim))">After Figure 2.2 of OpenAI&rsquo;s paper, redrawn.</text>
      </svg>
      <figcaption>The quantity <em>e(T)</em> is the excess per output: how much more the exact values of the outputs add to a measure of a tensor than their residues are allowed to. Only the left column uses the supposed zero.</figcaption>
    </figure>
  );
}
