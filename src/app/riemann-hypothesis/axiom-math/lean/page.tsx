import type { Metadata } from "next";
import Link from "next/link";
import { AxiomCredit, AxiomProvenance, AxiomStatusRow, AxiomSubnav, Lean, PreprintPage } from "@/components/rh-museum/axiom-frame";
import { Relief, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { axiomGallery, leanUrl } from "@/config/rh-museum-axiom";
import { exhibitUrl } from "@/lib/rh-museum/exhibits";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "The Lean certificate and its three axioms · Axiom Math gallery",
  description: "What Axiom Math's Lean 4 release checks about the extended Riemann hypothesis for totally real and CM fields: the seven theorems, the three published results declared as axioms, where each is declared and how each is specialised.",
  alternates: { canonical: axiomGallery.routeUrl("lean") },
};

export default function AxiomLean() {
  const lean = axiomGallery.lean, check = axiomGallery.check;
  return (
    <div className="rhm-axiom">
      <Wayfinding current="axiom-math" />
      <header className="rhm-wrap rhm-exhibit-head">
        <Relief name="axiom-math" long />
        <p className="rhm-label"><Link href={axiomGallery.routeUrl()}>Gallery 12 · Axiom Math</Link> · The Lean certificate</p>
        <h1>Seven theorems, three axioms, one file to read first</h1>
        <p className="rhm-lede">The deduction of the main theorems from three published results has been checked in Lean 4. This page says where the formal proof is, exactly what it assumes, and what it covers. It follows Appendix A of the preprint (<PreprintPage page={69} />) and the files of the release.</p>
        <AxiomCredit />
        <AxiomSubnav current="lean" />
        <div style={{ marginTop: "1.2rem" }}><AxiomStatusRow /></div>
      </header>

      <Section id="release" label="The release" title="A pinned commit">
        <div className="rhm-version-band">
          <div><b>{lean.commitShort}</b>commit of <a href={lean.treeUrl} rel="noopener noreferrer">AxiomMath/erh-totally-real</a>, {lean.commitDateLabel}</div>
          <div><b>{lean.files.toLocaleString("en-GB")}</b>Lean files, {lean.lines.toLocaleString("en-GB")} lines, recounted from the supplied release</div>
          <div><b>Lean {lean.leanVersion}</b>toolchain {lean.toolchain}; Mathlib pinned at {lean.mathlibRev.slice(0, 10)}</div>
          <div><b>{lean.license}</b>one further dependency: <a href={lean.dependency.url} rel="noopener noreferrer">{lean.dependency.name}</a> at {lean.dependency.rev.slice(0, 10)}, {lean.dependency.what}</div>
        </div>
        <p className="rhm-caption" style={{ marginTop: "1rem" }}>{lean.upstream}</p>
      </Section>

      <Section id="axioms" label="The assumed statements" title="The three axioms" intro={<>They are declared in a single file, <a className="rhm-lean" href={leanUrl("external.lean")} rel="noopener noreferrer">external.lean</a>, which is the only place in the development where an axiom may be declared. Each is a transcription of a printed statement, specialised to the fields in which the proof applies it. A text search of the supplied release confirms it: {check.axiomsDeclared.length} axiom declarations, all in that file, and no other file declares one.</>}>
        <div style={{ display: "grid", gap: "1rem" }}>
          {axiomGallery.axioms.map((axiom) => (
            <article key={axiom.name} className="rhm-axiom-card" id={axiom.name}>
              <p className="rhm-label rhm-label-moss">{axiom.paperStatement} of the preprint, <PreprintPage page={axiom.page} /> · called &ldquo;{axiom.paperLetter}&rdquo; in its introduction</p>
              <h3>{axiom.what}</h3>
              <dl>
                <div><dt>Declaration</dt><dd><a className="rhm-lean" href={leanUrl(axiom.file, axiom.line)} rel="noopener noreferrer"><code>axiom {axiom.lean}</code></a> in {axiom.file}, line {axiom.line}</dd></div>
                <div><dt>Published source</dt><dd>{axiom.source} <a href={axiom.sourceUrl} rel="noopener noreferrer">Open the source</a>.</dd></div>
                <div><dt>How it is specialised</dt><dd>{axiom.specialised}</dd></div>
                <div><dt>Where the proof uses it</dt><dd>{axiom.usedAt}</dd></div>
                <div><dt>The statement assumed</dt><dd><Lean file={axiom.interface.file} line={axiom.interface.line} name={axiom.interface.name} /> ({axiom.interface.file.replace(/^lean\//, "")}:{axiom.interface.line})</dd></div>
                <div><dt>The proved adapter that consumes it</dt><dd><Lean file={axiom.adapter.file} line={axiom.adapter.line} name={axiom.adapter.name} /> ({axiom.adapter.file.replace(/^lean\//, "")}:{axiom.adapter.line})</dd></div>
                <div><dt>Note</dt><dd>{axiom.note}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <div className="rhm-prose" style={{ marginTop: "1.2rem" }}>
          <p><strong>What is proved and not assumed.</strong> The passage from the printed Brumer–Stark statements to the forms used in the proof is itself checked in Lean: the identification of the Stickelberger element with partial zeta values, the passage from the full dual to its primary part at finite depth, the transport of Fitting ideals to the cyclic quotient of a layer and, at the prime 2, the annihilation of the minus class group from the units (<Lean id="odd-classes" />, <Lean id="dksw-input" />, <Lean id="bs-input" />).</p>
          <p><strong>A fourth outside result is imported as a Lean proof, not as an axiom.</strong> The zero-free half-plane <Tex>{"\\re s>31/32"}</Tex> of Cureton and Thorner comes from the dependency {lean.dependency.name}, which is itself a Lean formalisation.</p>
          <p><strong>The erratum does not touch the assumed statement.</strong> Remark 3.3 of the preprint records that the erratum to Yuan and Zhang&rsquo;s paper repairs their Theorem 2.7, which is used in the proof of the averaged formula, and leaves the statement of the formula unchanged. Beside it the preprint uses only Proposition 3.2, the first step of that paper, which does not involve Theorem 2.7 (<PreprintPage page={12} />).</p>
          <p><strong>The preprint&rsquo;s Theorem 3.6 is not assumed.</strong> The text of Proposition 4.9 uses it because the argument is shorter to write. The Lean proof goes through the units of Theorem 3.5 instead (<PreprintPage page={70} />).</p>
        </div>
      </Section>

      <Section id="theorems" label="The theorems checked" title="main.lean" intro={<>The file <a className="rhm-lean" href={leanUrl("main.lean")} rel="noopener noreferrer">main.lean</a> contains seven public theorems with no hypotheses beyond those shown. According to the preprint and the README, each depends on exactly six axioms: Lean&rsquo;s three standard ones (<code>propext</code>, <code>Classical.choice</code>, <code>Quot.sound</code>) and the three above.</>}>
        <div className="rhm-table-scroll">
          <table className="rhm-ledger">
            <thead><tr><th scope="col">Lean theorem</th><th scope="col">Line</th><th scope="col">Conclusion, for <Tex>{"\\re s>\\tfrac12"}</Tex></th><th scope="col">Field</th><th scope="col">In the preprint</th></tr></thead>
            <tbody>
              {axiomGallery.theorems.map((item) => (
                <tr key={item.id}>
                  <th scope="row"><a className="rhm-lean" href={leanUrl(item.file, item.line)} rel="noopener noreferrer"><code>{item.lean}</code></a></th>
                  <td>{item.line}</td>
                  <td><Tex>{item.statement.replace(/\\quad\(\\re s>\\tfrac12\)/, "")}</Tex></td>
                  <td>{item.field}</td>
                  <td>{item.paper}, <PreprintPage page={item.page} />; proof: {item.proved}, <PreprintPage page={item.provedPage} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="rhm-caption" style={{ marginTop: "0.8rem" }}>In Lean the function <Tex>{"L_K(s,\\xi)"}</Tex> is <Lean id="entire-l" />, the entire function with the pole of a principal character removed. It is not the gamma-completed function. The norm character is <Lean id="norm-char" />, and uniform sign is <Lean id="is-uniform-sign" />.</p>
      </Section>

      <Section id="spine" label="Inside the release" title="Where the argument lives" intro="The declarations that carry the route from the three inputs to the seven theorems. Each link opens the line at the pinned commit.">
        <div className="rhm-table-scroll">
          <table className="rhm-ledger">
            <thead><tr><th scope="col">Declaration</th><th scope="col">File and line</th><th scope="col">What it is</th></tr></thead>
            <tbody>
              {axiomGallery.pointers.map((pointer) => (
                <tr key={pointer.id}>
                  <th scope="row"><Lean id={pointer.id} /></th>
                  <td><code>{pointer.file}{pointer.line > 1 ? `:${pointer.line}` : ""}</code></td>
                  <td>{pointer.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="check" label="Check it yourself" title="What a certificate of this kind tells you">
        <div className="rhm-two-col">
          <div className="rhm-prose">
            <p><strong>To reproduce.</strong> With <code>elan</code> installed, run <code>lake build</code> in the release. To see the axioms behind a theorem, add <code>#print axioms LiteratureERH.totallyReal_poleRemovedZeta</code> to a file that imports <code>main</code>. These are the instructions of the release&rsquo;s README.</p>
            <p><strong>What it tells you.</strong> If the three cited theorems hold in the specialised forms written in <code>external.lean</code>, then the seven statements follow. Every step between is checked by the proof assistant.</p>
            <p><strong>What it does not tell you.</strong> The release does not prove the three cited theorems. Whether each axiom is a faithful transcription of its printed source is a matter for a human reader, and the file gives the exact source, theorem number and specialisation beside each one for that purpose. One of the three sources is an arXiv preprint.</p>
          </div>
          <div className="rhm-prose">
            <p><strong>What this museum checked.</strong></p>
            <ul>
              <li>The release supplied to the museum is identical, file for file, to commit {lean.commitShort} of the public repository.</li>
              <li>{check.leanFiles.toLocaleString("en-GB")} Lean files and {check.leanLines.toLocaleString("en-GB")} lines, as the preprint reports.</li>
              <li>The only <code>axiom</code> declarations are {check.axiomsDeclared.map((name, index) => <span key={name}>{index ? ", " : ""}<code>{name}</code></span>)}, all in <code>external.lean</code>.</li>
              <li>No Lean file uses <code>sorry</code> in code. The word appears only inside comments, in {check.filesMentioningSorry} files.</li>
              <li>All {check.pointersChecked} links from this gallery into the release point at the named declaration on the named line.</li>
            </ul>
            <p><strong>What it did not check.</strong> It did not compile the release or run <code>#print axioms</code>. The dependency report quoted above is Axiom Math&rsquo;s.</p>
          </div>
        </div>
        <div className="rhm-entrance-actions">
          <Link className="rhm-btn rhm-btn-primary" href={axiomGallery.routeUrl("proof-route")}>The proof route, step by step</Link>
          <Link className="rhm-btn" href={axiomGallery.routeUrl()}>Back to the tour</Link>
          <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("formal-proof")}>Room 10: the original formal proof</Link>
        </div>
        <AxiomProvenance />
      </Section>
    </div>
  );
}
