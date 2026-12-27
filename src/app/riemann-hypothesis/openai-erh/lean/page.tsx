import type { Metadata } from "next";
import Link from "next/link";
import { OaLean, OaRef, OpenAiCredit, OpenAiProvenance, OpenAiStatusRow, OpenAiSubnav } from "@/components/rh-museum/openai-frame";
import { Relief, Section, Wayfinding } from "@/components/rh-museum/frame";
import { openAiGallery, openAiLeanUrl, openAiPointer } from "@/config/rh-museum-openai";
import { axiomGallery } from "@/config/rh-museum-axiom";
import { exhibitUrl } from "@/lib/rh-museum/exhibits";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "The OpenAI Lean library",
  description: "What OpenAI's Lean 4 library states about the extended Riemann hypothesis: five formal statements, where they are in the public repository at a pinned commit, the three standard axioms its checker settings permit, and what this museum did and did not check.",
  alternates: { canonical: openAiGallery.routeUrl("lean") },
};

export default function OpenAiLeanPage() {
  const g = openAiGallery, r = g.repository, l = g.lean, check = g.check.lean;
  return (
    <div className="rhm-axiom rhm-openai">
      <Wayfinding current="openai-erh" />
      <header className="rhm-exhibit-head">
        <div className="rhm-wrap">
          <Relief name="openai-erh" long />
          <p className="rhm-label">Gallery 13 · The Lean library</p>
          <h1>Five formal statements, and what the checker is allowed to assume</h1>
          <div style={{ marginTop: "1.4rem" }}><OpenAiStatusRow /></div>
          <p className="rhm-lede">
            {g.credit}&rsquo;s repository holds more than the paper. It holds a Lean 4 library, and a page that says what the library proves: the theorem for every number field, the classical Riemann hypothesis, the Dirichlet case, and the two halves of the corollary. This page reads those statements closely. It did not run them.
          </p>
          <OpenAiCredit />
          <OpenAiSubnav current="lean" />
        </div>
      </header>

      <Section id="release" label="The release" title="What is in the repository">
        <div className="rhm-grid rhm-grid-2">
          <article className="rhm-axiom-card">
            <p className="rhm-label rhm-label-moss">Pinned</p>
            <h3>{r.name}</h3>
            <dl>
              <div><dt>Commit</dt><dd><a className="rhm-lean" href={r.treeUrl} rel="noopener noreferrer">{r.commit}</a> ({r.commitDateLabel})</dd></div>
              <div><dt>Licence</dt><dd><a href={r.licenseUrl} rel="noopener noreferrer">{r.license}</a></dd></div>
              <div><dt>Toolchain</dt><dd>{l.toolchain}, Mathlib at <code>{l.mathlib.slice(0, 12)}</code></dd></div>
              <div><dt>Scope page</dt><dd><a href={r.scopeUrl} rel="noopener noreferrer">lean/docs/384.md</a>, family {g.paper.family}</dd></div>
              <div><dt>Library folder</dt><dd><a className="rhm-lean" href={openAiLeanUrl(l.libraryFolder)} rel="noopener noreferrer">lean/{l.libraryFolder}</a>: {l.libraryFiles.toLocaleString("en-GB")} files, {l.libraryLines.toLocaleString("en-GB")} lines</dd></div>
            </dl>
          </article>
          <article className="rhm-axiom-card">
            <p className="rhm-label rhm-label-moss">How it is meant to be checked</p>
            <h3>A statement file, a solution, a list of permitted axioms</h3>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.92rem", lineHeight: 1.6, color: "hsl(var(--rhm-stone))" }}>Each result has a short <strong>challenge</strong> file that states it with the proof left blank, and a <strong>solution</strong> module in the library that proves a statement of the same name. A separate tool, the Lean comparator, is meant to confirm that the two statements agree and that the proof uses no axiom outside a permitted list.</p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.92rem", lineHeight: 1.6, color: "hsl(var(--rhm-stone))" }}>For both challenge files of this family the permitted list is Lean&rsquo;s three standard axioms and nothing else: {l.permittedAxioms.map((axiom, index) => <span key={axiom}>{index ? ", " : ""}<code>{axiom}</code></span>)}.</p>
          </article>
        </div>
      </Section>

      <Section id="statements" label="The statements" title="What each one says, in words" intro="The exact form of a formal statement matters, so each is described here as it is written, with its qualifications. The links open the statement and the proof at the pinned commit.">
        <div className="rhm-grid rhm-grid-2">
          {l.results.map((result) => {
            const statement = openAiPointer(result.statement), proof = openAiPointer(result.proof);
            return (
              <article key={result.id} className="rhm-axiom-card" id={result.id}>
                <p className="rhm-label rhm-label-moss">In the paper: <OaRef of={result.paper} /></p>
                <h3>{result.result}</h3>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.92rem", lineHeight: 1.6, color: "hsl(var(--rhm-stone))" }}>{result.says}</p>
                <dl>
                  <div><dt>Statement</dt><dd><OaLean id={result.statement} /> <span>({statement.file}:{statement.line})</span></dd></div>
                  <div><dt>Proof</dt><dd><OaLean id={result.proof} /> <span>({proof.file.replace(/^OAI\/NumberTheory\//, "")}:{proof.line})</span></dd></div>
                </dl>
              </article>
            );
          })}
          <article className="rhm-axiom-card">
            <p className="rhm-label rhm-label-moss">Definitions the statements use</p>
            <h3>Three to read first</h3>
            <dl>
              <div><dt>A Dedekind zeta function</dt><dd><OaLean id="erh-zeta" />: a function holomorphic away from <em>s</em> = 1 that agrees with the series where the series converges.</dd></div>
              <div><dt>The hypothesis for one field</dt><dd><OaLean id="erh-def" />: every such function has its strip zeros on the line.</dd></div>
              <div><dt>Regular off the line</dt><dd><OaLean id="off-line" />: analytic and non-zero at every point of the open strip off the line. Used for Hecke and Artin, with <OaLean id="hecke-character" />.</dd></div>
            </dl>
          </article>
        </div>
      </Section>

      <Section id="three" label="Three machine checks, side by side" title="What each Lean artefact in this museum assumes">
        <div style={{ overflowX: "auto" }}>
          <table className="rhm-swap rhm-swap-4">
            <thead><tr><th scope="col" /><th scope="col">Alpöge and Claude <span className="rhm-swap-where">Room 10</span></th><th scope="col">Axiom Math <span className="rhm-swap-where">Gallery 12</span></th><th scope="col">OpenAI <span className="rhm-swap-where">Gallery 13</span></th></tr></thead>
            <tbody>
              <tr><th scope="row">States</th><td>The Riemann hypothesis; the Dirichlet case is in the same library</td><td>Seven theorems on totally real and CM fields</td><td>Five statements: every number field, the classical case, primitive Dirichlet characters, Hecke, Artin</td></tr>
              <tr><th scope="row">Assumed beyond Lean&rsquo;s standard axioms</th><td>The statement and the proof were confirmed by the Lean FRO and the Mathlib Initiative; see the certificate</td><td>Three published theorems, declared as axioms</td><td>Nothing, by the permitted list of its checker settings</td></tr>
              <tr><th scope="row">Independent check</th><td>Certified on 21 November 2026 (<Link href={exhibitUrl("formal-proof")}>Room 10</Link>)</td><td>Pointers checked here; not compiled here (<Link href={axiomGallery.routeUrl("lean")}>details</Link>)</td><td>All five Lean statements passed <a href="https://math.mit.edu/~drew/erh/" rel="noopener noreferrer">Andrew Sutherland&rsquo;s independent checks</a> at the pinned commit.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="checked" label="What was checked here" title="Read, counted, not run">
        <div className="rhm-grid rhm-grid-2">
          <article className="rhm-plaque">
            <p className="rhm-label">Done</p>
            <h3>Against the files at the pinned commit</h3>
            <p>All {check.pointers.length} declarations named on this page are on the lines given ({check.pointers.filter((pointer) => !pointer.ok).length} failed). The two comparator settings name the five theorems above and permit only the three standard axioms. The library folder for this family was counted: {l.libraryFiles.toLocaleString("en-GB")} files and {l.libraryLines.toLocaleString("en-GB")} lines, with no declaration of an axiom and no <code>sorry</code> in code.</p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label" style={{ color: "hsl(var(--rhm-rose))" }}>Not done</p>
            <h3>No compilation, no comparator run</h3>
            <p>The library was not built and the comparator was not run, so this museum does not itself confirm that the proofs check. The folder imports other parts of the same repository, which were not counted or read. The count above is of one folder, not of everything the proof depends on. The statement that Lean proves these results is {g.credit}&rsquo;s, on its <a href={r.scopeUrl} rel="noopener noreferrer">scope page</a>.</p>
          </article>
        </div>
        <OpenAiProvenance />
      </Section>
    </div>
  );
}
