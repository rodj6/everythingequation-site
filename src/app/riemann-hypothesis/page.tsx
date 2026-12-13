import Link from "next/link";
import LobbyExperience, { type Hotspot } from "@/components/rh-museum/lobby-experience";
import { DoiNote, Honesty, Precise, Ref, Section, StatusRow, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { ResultsMap } from "@/components/rh-museum/openai-frame";
import { axiomGallery } from "@/config/rh-museum-axiom";
import { openAiGallery } from "@/config/rh-museum-openai";
import { rhMuseum } from "@/config/rh-museum";
import { paperRef } from "@/lib/rh-museum/manuscript";
import { exhibits, exhibitUrl } from "@/lib/rh-museum/exhibits";

export const dynamic = "force-static";

const hotspots: Hotspot[] = [
  { x: 0.268, y: 0.66, kicker: "Euler · 1737", label: "What the hypothesis says", href: exhibitUrl("the-hypothesis") },
  { x: 0.432, y: 0.6, kicker: "Riemann · 1859", label: "Zeros make the primes", href: exhibitUrl("zeros-make-the-primes") },
  { x: 0.5223, y: 0.715, kicker: "The critical line", label: "Walk the zeta landscape", href: exhibitUrl("zeta-landscape"), line: true },
  { x: 0.588, y: 0.62, kicker: "Hardy · 1914", label: "From Euler to December 2026", href: exhibitUrl("history") },
  { x: 0.716, y: 0.64, kicker: "Alpöge · 2026", label: "The formal proof", href: exhibitUrl("formal-proof") + "#alpoge" },
  { x: 0.884, y: 0.7, kicker: "Claude · 2026", label: "The formal proof", href: exhibitUrl("formal-proof") + "#claude" },
];

const ridge = [
  { name: "Leonhard Euler", image: "euler", years: "1707 to 1783", line: "In 1737 he showed that a sum over all whole numbers equals a product over all primes. Every later step starts from that identity.", href: exhibitUrl("the-hypothesis"), go: "What the hypothesis says" },
  { name: "Bernhard Riemann", image: "riemann", years: "1826 to 1866", line: "In 1859, in eight pages, he tied the primes to the zeros of the zeta function and remarked that the zeros very likely all lie on one line.", href: exhibitUrl("zeros-make-the-primes"), go: "Zeros make the primes" },
  { name: "G. H. Hardy", image: "hardy", years: "1877 to 1947", line: "In 1914 he proved that infinitely many zeros lie on the line. It was the first proof that any infinite family of them does.", href: exhibitUrl("history"), go: "The history room" },
  { name: "Levent Alpöge", image: "alpoge", years: "Anthropic", line: `On ${rhMuseum.formal.announcedLabel} he announced a proof, found working with Claude, and released it as a Lean library.`, href: exhibitUrl("formal-proof") + "#alpoge", go: "The formal proof" },
  { name: "Claude", image: "claude", years: "Anthropic", line: "The AI system Alpöge worked with. It is carved as a sunburst in the same granite, at the same scale as the portraits.", href: exhibitUrl("formal-proof") + "#claude", go: "The formal proof" },
];

/** The whole proof as one line of doorways: each step opens its station of the tour. */
const tour = exhibitUrl("why-it-is-true");
const shape = [
  { href: `${tour}#reduction`, kicker: "Step 1", label: "Zeros become a count of primes", note: "and the count needs a bound on one side only" },
  { href: `${tour}#instrument`, kicker: "Step 2", label: "An instrument for each scale", note: "rows, columns and a height for every family" },
  { href: `${tour}#pillar-a`, kicker: "Pillar A", label: "Some integral rows are short", note: () => paperRef("thm:A").text },
  { href: `${tour}#pillar-b`, kicker: "Pillar B", label: "There are enough of them", note: () => paperRef("thm:B").text },
  { href: `${tour}#pillar-c`, kicker: "Pillar C", label: "Integral rows cannot all be short", note: () => paperRef("thm:C").text },
  { href: `${tour}#collision`, kicker: "Step 4", label: "The main height cancels", note: () => `${paperRef("thm:star").text}, the star` },
  { href: `${tour}#back`, kicker: "Therefore", label: "No zero to the right of the line", note: () => paperRef("thm:grh").text },
  { href: `${tour}#mirror`, kicker: "The mirror", label: "Every zero is on the line", note: () => paperRef("cor:rh").text },
];

/** The film that introduces the museum. It is played from YouTube; the site hosts no video file. */
const film = {
  playerTitle: "On the Line: a film on the Riemann Hypothesis",
  embedUrl: "https://www.youtube.com/embed/a52lHVhAFv4",
};

export default function RhMuseumLobby() {
  const paper = rhMuseum.paper;
  const rooms = exhibits.filter((exhibit) => !exhibit.wing).length;
  const galleries = exhibits.filter((exhibit) => exhibit.wing).length;
  const inWords = ["no", "one", "two", "three", "four", "five"][galleries] ?? String(galleries);
  return (
    <>
      <Wayfinding />
      <LobbyExperience artwork={rhMuseum.artwork} hotspots={hotspots} fullExhibitHref={exhibitUrl("zeros-make-the-primes")}>
        <p className="rhm-label">{rhMuseum.name}</p>
        <h1>Every zero is <em>on the line.</em></h1>
        <p className="rhm-lede">
          Riemann built a formula that takes a point on a flat map and gives back a number. At some points it gives back exactly 0. Those points are the zeros. He guessed that every zero that matters sits on one straight line.
        </p>
        <p className="rhm-lede" style={{ fontSize: "1.05rem" }}>
          That was 1859. For 167 years nobody could prove it. On {rhMuseum.formal.announcedLabel} Levent Alpöge and Claude released a proof, and a day later it was certified. It ran to seventeen million lines that no person could read. This museum is here to show you why it is true.
        </p>
        <div className="rhm-entrance-actions">
          <Link className="rhm-btn rhm-btn-primary" href={exhibitUrl("why-it-is-true")}>Take the proof tour</Link>
          <a className="rhm-btn" href="#film">Watch the film</a>
          <a className="rhm-btn" href="#play">Light the zeros</a>
          <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("reader")}>Read the written account</Link>
        </div>
        <div style={{ marginTop: "1.5rem" }}><StatusRow /></div>
        <p className="rhm-entrance-facts">
          <span>Written account: version {paper.version}, {paper.pages} pages</span>
          {paper.doi ? <a href={paper.doiUrl} rel="noopener noreferrer">DOI {paper.doi}</a> : null}
          <Link href={exhibitUrl("axiom-math")}>The Axiom Math gallery</Link>
          <Link href={exhibitUrl("openai-erh")}>New: OpenAI&rsquo;s proof for every number field</Link>
        </p>
      </LobbyExperience>

      <Section id="film" label="Watch first" title="On the Line: the film">
        <figure className="rhm-film">
          <div className="rhm-film-frame">
            <iframe
              src={film.embedUrl}
              title={film.playerTitle}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <figcaption>
            <p className="rhm-film-line">A 21-minute film on the Riemann Hypothesis, from Riemann&rsquo;s 1859 paper to the 2026 proof. Made by Jeremy Rodgers and Claude, in Claude Duet.</p>
            <p className="rhm-film-notice">Narration by Jeremy Rodgers. His voice may not be copied, cloned or used to train AI without his written permission. For narration work, <Link href="/about#author-heading">contact him through this site</Link>.</p>
          </figcaption>
        </figure>
      </Section>

      <Section id="shape" label="The shape of the proof" title="Eight doors, one argument" intro="Here is the whole proof on one wall. You do not need the mathematics to see how it hangs together. Each door opens the station of the tour where that step is shown in plain words, in a picture and in the exact statement.">
        <ol className="rhm-route" style={{ marginTop: 0 }}>
          {shape.map((step, index) => (
            <li key={step.href}>
              <Link href={step.href}>
                <span>{index + 1}</span>
                <span><small className="rhm-label" style={{ display: "block" }}>{step.kicker}</small>{step.label}<small style={{ display: "block", color: "hsl(var(--rhm-stone))", fontSize: "0.8rem" }}>{typeof step.note === "function" ? step.note() : step.note}</small></span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="rhm-entrance-actions">
          <Link className="rhm-btn rhm-btn-primary" href={exhibitUrl("why-it-is-true")}>Walk it in ten stations</Link>
          <Link className="rhm-btn" href={exhibitUrl("inside-the-pillars")}>Go inside the pillars</Link>
          <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("proof-map")}>See every dependency</Link>
        </div>
      </Section>

      <Section id="three-things" label="Before you walk in" title="A theorem, a certificate and an explanation" intro="They are three different things, made by different people, and they do not carry the same weight. The museum keeps them apart in every room.">
        <div className="rhm-grid rhm-grid-3">
          <article className="rhm-plaque">
            <p className="rhm-label">The theorem</p>
            <h3>No zero to the right of the line</h3>
            <p>
              Riemann&rsquo;s formula, the zeta function <Tex>{"\\zeta(s)"}</Tex>, is never 0 anywhere to the right of the line. The same is true of a whole family of related formulas, the Dirichlet <Tex>{"L"}</Tex>-functions. By a symmetry Riemann found, that pins every zero that matters to the line itself, where the real part of <Tex>{"s"}</Tex> is <Tex>{"\\tfrac12"}</Tex>.
            </p>
            <p>In the paper these are <Ref label="thm:grh" /> and <Ref label="cor:rh" />.</p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label rhm-label-cyan">The certificate</p>
            <h3>Checked by machine, line by line</h3>
            <p>
              The proof was written in Lean, a language in which a computer checks every logical step. On {rhMuseum.formal.certifiedLabel} the {rhMuseum.credits.certification} confirmed that the statement is the right one and that the proof is valid. The certificate names the Riemann Hypothesis. The Dirichlet case is proved in the same library and has been checked independently.
            </p>
            <p><Link href={exhibitUrl("formal-proof")}>What that certificate does and does not tell you</Link></p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label">The explanation</p>
            <h3>{paper.pages} pages a person can read</h3>
            <p>
              A certificate says the theorem is true. It does not say why. {paper.author}&rsquo;s written account sets the argument out in ordinary mathematics, from the first definition to the last line. This museum follows version {paper.version}. {paper.statusSentence}
            </p>
            <p><Link href={exhibitUrl("reader")}>Open the reader</Link></p>
          </article>
        </div>
        <div style={{ marginTop: "1.25rem", display: "grid", gap: "0.75rem" }}>
          <Precise label="thm:grh" />
          <Precise label="cor:rh" />
        </div>
      </Section>

      <Section id="since" label="Since November" title="The line, further out" intro="The proof in this museum is about the whole numbers. Within three weeks two other teams had carried the same statement to far larger families of number systems. Their work is shown in its own galleries, under its own names.">
        <div className="rhm-two-col" style={{ alignItems: "center" }}>
          <ResultsMap />
          <div style={{ display: "grid", gap: "0.8rem" }}>
            <Link className="rhm-plaque" href={exhibitUrl("axiom-math")} style={{ textDecoration: "none" }}>
              <p className="rhm-label rhm-label-moss">Gallery 12 · {axiomGallery.credit} · {axiomGallery.preprint.dateLabel}</p>
              <h3>The same method, over totally real and CM fields</h3>
              <p>An extension of the determinant comparison of Room 7, given three published theorems that its Lean proof takes as axioms.</p>
            </Link>
            <Link className="rhm-plaque" href={exhibitUrl("openai-erh")} style={{ textDecoration: "none" }}>
              <p className="rhm-label rhm-label-iris">Gallery 13 · {openAiGallery.credit} · {openAiGallery.paper.releasedLabel}</p>
              <h3>A different method, for every number field</h3>
              <p>OpenAI&rsquo;s preprint presents a different approach using Stepanov&rsquo;s method and the geometry of tensors. It states the result for every number field and links to a companion Lean library.</p>
            </Link>
          </div>
        </div>
      </Section>

      <Section id="floor-plan" label="Floor plan" title={`${rooms} rooms and ${inWords} ${galleries === 1 ? "gallery" : "galleries"}`} intro="Start anywhere. Rooms 1 to 6 can be played without the formulas, and the formulas are there if you want them. Room 7 is the heart of the museum, and it is built to be read at three depths. Rooms 8 to 11 are for tracing every detail. The galleries at the end show what came next: an extension of the method by Axiom Math, and OpenAI’s preprint, which takes a different route.">
        <ol className="rhm-floor">
          {exhibits.map((exhibit) => (
            <li key={exhibit.slug} className={[exhibit.heart || exhibit.wing ? "is-wide" : "", exhibit.wing ? "is-wing" : "", exhibit.accent === "iris" ? "is-iris" : ""].filter(Boolean).join(" ") || undefined}>
              <Link href={exhibitUrl(exhibit.slug)} className={`rhm-room${exhibit.heart ? " is-heart" : ""}${exhibit.wing ? " is-wing" : ""}${exhibit.accent === "iris" ? " is-iris" : ""}`}>
                <span className="rhm-room-number"><span className={`rhm-label${exhibit.wing ? (exhibit.accent === "iris" ? " rhm-label-iris" : " rhm-label-moss") : ""}`}>{exhibit.wing ? `Gallery ${exhibit.room} · ${exhibit.credit}` : `Room ${exhibit.room}`}</span></span>
                <span><h3>{exhibit.title}</h3><p>{exhibit.blurb}</p></span>
                <span className="rhm-room-go">{exhibit.question}</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="the-ridge" label="The entrance artwork" title="Five figures in one rock" intro="The Critical Ridge shows four people and one machine carved into the same granite. The cyan line between Riemann and Hardy is the critical line, and the points of light on it are zeros.">
        <div className="rhm-grid rhm-grid-3">
          {ridge.map((figure) => (
            <article key={figure.name} className="rhm-plaque" style={{ display: "grid", gridTemplateColumns: "5.5rem minmax(0, 1fr)", gap: "1rem", alignItems: "start" }}>
              <img src={`/rh-museum/v1/portrait-${figure.image}.webp`} alt="" width={600} height={750} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "3px", border: "1px solid hsl(var(--rhm-edge))" }} />
              <div>
                <p className="rhm-label">{figure.years}</p>
                <h3>{figure.name}</h3>
                <p>{figure.line}</p>
                <p><Link href={figure.href}>{figure.go}</Link></p>
              </div>
            </article>
          ))}
          <article className="rhm-plaque">
            <p className="rhm-label">The long-form archive</p>
            <h3>An earlier reconstruction</h3>
            <p>Before the shorter proof existed, this site published a reconstruction of the original seventeen-million-line Lean, page by page. It remains online as the archive behind the museum.</p>
            <p><Link href={rhMuseum.archive.route}>{rhMuseum.archive.label}</Link></p>
          </article>
        </div>
      </Section>

      <Section id="credits" label="Credit" title="Who did what">
        <div className="rhm-prose">
          <p>
            <strong>The proof</strong> is the work of {rhMuseum.credits.proof}. <strong>The shorter Lean proof</strong> of the same theorems is due to {rhMuseum.credits.shorterProof}. <strong>The certification</strong> was carried out by the {rhMuseum.credits.certification} with the Lean and Mathlib communities. <strong>The written account</strong> this museum follows is by {paper.author} ({[paper.version ? `version ${paper.version}` : "", paper.dateLabel, `${paper.pages} pages`, paper.statusLabel.toLowerCase()].filter(Boolean).join(", ")}). <strong>The extension to totally real and CM fields</strong> shown in Gallery 12 is the work of {axiomGallery.credit}. <strong>The proof for every number field</strong> shown in Gallery 13 is the work of {openAiGallery.credit}: the paper, its method and its Lean library are theirs.
          </p>
        </div>
        <DoiNote />
        <ul className="rhm-sources" style={{ marginTop: "1rem", maxWidth: "46rem" }}>
          {rhMuseum.sources.map((source) => (
            <li key={source.id}><a href={source.url} rel="noopener noreferrer">{source.label}</a></li>
          ))}
        </ul>
        <Honesty />
      </Section>
    </>
  );
}
