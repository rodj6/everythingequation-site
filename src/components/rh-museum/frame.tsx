import Link from "next/link";
import type { ReactNode } from "react";
import { doiStatusSentence, rhMuseum } from "@/config/rh-museum";
import { exhibits, exhibitBySlug, exhibitUrl, museumRoute } from "@/lib/rh-museum/exhibits";
import { inWordsHtml, paperRef, statementHtml, renderTex } from "@/lib/rh-museum/manuscript";

/** The museum's mark: the critical line with three zeros on it. */
export function MuseumMark({ className = "rhm-way-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 21 9 9l4 5 3-6 6 13z" fill="hsl(var(--rhm-granite-3))" stroke="hsl(var(--rhm-stone-dim))" strokeWidth="1" strokeLinejoin="round" />
      <path d="M12 2v20" stroke="hsl(var(--rhm-cyan))" strokeWidth="1.4" />
      <circle cx="12" cy="6" r="1.5" fill="hsl(var(--rhm-cyan))" />
      <circle cx="12" cy="11" r="1.5" fill="hsl(var(--rhm-cyan))" />
      <circle cx="12" cy="17" r="1.5" fill="hsl(var(--rhm-cyan))" />
    </svg>
  );
}

/** The carving on a room's wall. It is lit by src/components/rh-museum/wall.ts; here it only holds the place. Decoration. */
export function Relief({ name, long = false }: { name: string; long?: boolean }) {
  return <div className={long ? "rhm-relief is-long" : "rhm-relief"} data-relief={name} style={{ backgroundImage: `url("/shadow/v1/museum/${name}.webp")` }} aria-hidden="true" />;
}

/** The strip at the top of every museum page: where you are, and the way to every room. */
export function Wayfinding({ current }: { current?: string }) {
  const here = exhibits.findIndex((exhibit) => exhibit.slug === current);
  return (
    <nav className="rhm-way" aria-label="Museum">
      {/* The building seen end on: one light for each room, lit as far as this one. */}
      <div className="rhm-enfilade" aria-hidden="true">{exhibits.map((exhibit, index) => <i key={exhibit.slug} className={index < here ? "is-passed" : index === here ? "is-here" : undefined} />)}</div>
      <div className="rhm-wrap rhm-way-inner">
        <Link href={museumRoute} className="rhm-way-home" aria-current={current ? undefined : "page"}>
          <MuseumMark />
          <span>{rhMuseum.name}</span>
        </Link>
        <div className="rhm-way-links">
          <Link href={exhibitUrl("zeros-make-the-primes")} aria-current={current === "zeros-make-the-primes" ? "page" : undefined}>Zeros make the primes</Link>
          <Link href={exhibitUrl("why-it-is-true")} aria-current={current === "why-it-is-true" ? "page" : undefined}>Why it is true</Link>
          <Link href={exhibitUrl("reader")} aria-current={current === "reader" ? "page" : undefined}>Reader</Link>
          <Link href={exhibitUrl("axiom-math")} aria-current={current === "axiom-math" ? "page" : undefined}>Axiom Math</Link>
          <Link href={exhibitUrl("openai-erh")} aria-current={current === "openai-erh" ? "page" : undefined}>OpenAI</Link>
          <details className="rhm-rooms">
            <summary>All rooms</summary>
            <ol>
              {exhibits.map((exhibit) => (
                <li key={exhibit.slug}>
                  <Link href={exhibitUrl(exhibit.slug)} aria-current={current === exhibit.slug ? "page" : undefined}>
                    <span>{exhibit.room}</span>
                    <span>{exhibit.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </nav>
  );
}

/** The two facts a sceptical reader checks first, always shown together. */
export function StatusRow({ numeric = false }: { numeric?: boolean }) {
  return (
    <div className="rhm-status-row">
      <Link className="rhm-status rhm-status-certified" href={exhibitUrl("formal-proof")} title={rhMuseum.formal.statusSentence}><i aria-hidden="true" />Lean proof <b>certified</b></Link>
      <Link className="rhm-status rhm-status-review" href={exhibitUrl("reader")} title={rhMuseum.paper.statusSentence}><i aria-hidden="true" />Written account <b>{rhMuseum.paper.statusLabel.toLowerCase()}</b></Link>
      {numeric && <span className="rhm-status rhm-status-numeric"><i aria-hidden="true" />This room <b>numerical illustration</b></span>}
    </div>
  );
}

export function ExhibitHeader({ slug, children, numeric = false, status }: { slug: string; children?: ReactNode; numeric?: boolean; status?: ReactNode }) {
  const exhibit = exhibitBySlug(slug);
  return (
    <header className="rhm-wrap rhm-exhibit-head">
      <Relief name={slug} />
      <p className="rhm-label">{exhibit.wing ? "Gallery" : "Room"} {exhibit.room} · {exhibit.question}</p>
      <h1>{exhibit.title}</h1>
      {children}
      <div style={{ marginTop: "1.4rem" }}>{status ?? <StatusRow numeric={numeric} />}</div>
    </header>
  );
}

export function ExhibitFooter({ slug }: { slug: string }) {
  const index = exhibits.findIndex((exhibit) => exhibit.slug === slug);
  const previous = exhibits[index - 1];
  const next = exhibits[index + 1];
  return (
    <footer className="rhm-exhibit-foot">
      <div className="rhm-wrap">
        <nav className="rhm-pager" aria-label="Neighbouring rooms">
          {previous ? <Link href={exhibitUrl(previous.slug)} rel="prev"><small>{previous.wing ? "Gallery" : "Room"} {previous.room}</small>{previous.title}</Link> : <Link href={museumRoute}><small>Back to</small>The entrance</Link>}
          {next ? <Link href={exhibitUrl(next.slug)} rel="next"><small>{next.wing ? "Gallery" : "Room"} {next.room}</small>{next.title}</Link> : <Link href={museumRoute}><small>Back to</small>The entrance</Link>}
        </nav>
        <Honesty />
      </div>
    </footer>
  );
}

/** The standing note on what is certified, what is under review and what is illustration. */
export function Honesty() {
  const p = rhMuseum.paper;
  return (
    <p className="rhm-honesty">
      <strong>What is established.</strong> {rhMuseum.formal.statusSentence} The proof is due to {rhMuseum.credits.proof}. The joint statement names the Riemann Hypothesis. The case of Dirichlet L-functions is proved in the same Lean library and has been checked independently, but it is not named in the certificate.{" "}
      <strong>What is under review.</strong> The explanations in this museum follow {p.author}&rsquo;s written account, &ldquo;{p.title}&rdquo; ({p.pages} pages{p.version ? `, version ${p.version}` : ""}{p.dateLabel ? `, ${p.dateLabel}` : ""}{p.doi ? <>, DOI <a href={p.doiUrl} rel="noopener noreferrer">{p.doi}</a></> : null}). {p.statusSentence}{" "}
      <strong>What is separate work.</strong> The <Link href={exhibitUrl("axiom-math")}>Axiom Math gallery</Link> presents an extension of the method by {rhMuseum.credits.axiomGallery}. It is their work, it rests on three published theorems that their Lean proof assumes, and it is not part of the written account. The <Link href={exhibitUrl("openai-erh")}>OpenAI gallery</Link> presents OpenAI&rsquo;s 12 December 2026 preprint, which claims a proof for every number field using a different method.{" "}
      <strong>What is illustration.</strong> The graphs and animations are numerical pictures. They are not part of the proof.
    </p>
  );
}

/** A reference to the paper by LaTeX label. The number is resolved from main.aux when the site is built. */
export function Ref({ label, children, plain = false }: { label: string; children?: ReactNode; plain?: boolean }) {
  const reference = paperRef(label);
  const title = reference.name ? `${reference.text}: ${reference.name}` : reference.text;
  if (plain) return <span title={title}>{children ?? reference.text}</span>;
  return <Link href={reference.href} title={title} prefetch={false}>{children ?? reference.text}</Link>;
}

/** Mathematics in exhibit copy, typeset on the server with the paper's own macros. */
export function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = renderTex(children, display);
  return display
    ? <span className="rhm-display" dangerouslySetInnerHTML={{ __html: html }} />
    : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Where a statement sits in version 14: source file and line, and the page of the PDF. */
export function SourceNote({ label }: { label: string }) {
  const reference = paperRef(label);
  const p = rhMuseum.paper;
  return (
    <span className="rhm-source-note">
      {reference.source ? <span title={`Line ${reference.source.line} of ${reference.source.file} in the LaTeX source of version ${p.version}`}>{p.sourceFolder}/{reference.source.file}:{reference.source.line}</span> : null}
      {reference.page ? (p.pdfOffered ? <a href={`${p.pdfUrl}#page=${reference.page}`} title={`Open the PDF of version ${p.version} at page ${reference.page}`}>PDF p. {reference.page}</a> : <span>p. {reference.page}</span>) : null}
    </span>
  );
}

/** The manuscript's own one-sentence reading of a statement, when it gives one. */
export function InWords({ label }: { label: string }) {
  const html = inWordsHtml(label);
  if (!html) return null;
  return <p className="rhm-inwords"><em>In the paper&rsquo;s words.</em> <span dangerouslySetInnerHTML={{ __html: html }} /></p>;
}

/** The precise statement, quoted from the manuscript itself and linked into the reader. */
export function Precise({ label, open = false, note }: { label: string; open?: boolean; note?: ReactNode }) {
  const reference = paperRef(label);
  return (
    <details className="rhm-precise" open={open}>
      <summary>
        <span className="rhm-label rhm-label-cyan">Precise statement</span>
        <span>{reference.text}{reference.name ? `. ${reference.name}` : ""}</span>
        <small>from the written account, version {rhMuseum.paper.version}, {rhMuseum.paper.statusLabel.toLowerCase()}{reference.page ? ` · page ${reference.page}` : ""}</small>
      </summary>
      <div className="rhm-precise-body">
        <div className="rhm-math-text" dangerouslySetInnerHTML={{ __html: statementHtml(label) }} />
        <InWords label={label} />
        <p className="rhm-precise-foot">
          {note ? <>{note} </> : null}
          <Link href={reference.href} prefetch={false}>Read {reference.text} with its proof in the reader</Link>
          <SourceNote label={label} />
        </p>
      </div>
    </details>
  );
}

/** A statement by name: its number and title, the paper's own sentence about it, and the way to its full text and proof. */
export function StatementCard({ label }: { label: string }) {
  const reference = paperRef(label);
  const words = inWordsHtml(label);
  return (
    <div className="rhm-statement-card">
      <p className="rhm-statement-card-head">
        <Link href={reference.href} prefetch={false}><strong>{reference.text}</strong>{reference.name ? <span>{reference.name}</span> : null}</Link>
        <SourceNote label={label} />
      </p>
      {words ? <p className="rhm-statement-card-words"><em>In the paper&rsquo;s words.</em> <span dangerouslySetInnerHTML={{ __html: words }} /></p> : null}
      <p className="rhm-statement-card-foot"><Link href={reference.href} prefetch={false}>Statement, hypotheses and proof in the reader</Link></p>
    </div>
  );
}

/** The DOI of the written account, with what is known about its public record. */
export function DoiNote() {
  const p = rhMuseum.paper;
  if (!p.doi) return null;
  return <p className="rhm-caption"><a href={p.doiUrl} rel="noopener noreferrer">DOI {p.doi}</a>. {doiStatusSentence()}</p>;
}

export function Section({ id, label, title, intro, children }: { id?: string; label?: string; title?: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="rhm-section" id={id}>
      <div className="rhm-wrap">
        {(label || title || intro) && (
          <div className="rhm-section-head">
            {label && <p className="rhm-label">{label}</p>}
            {title && <h2>{title}</h2>}
            {intro && <p>{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
