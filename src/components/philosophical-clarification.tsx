import clarifications from "@content/consciousness/clarifications.json";
import "./philosophical-clarification.css";

type Statement = "primary" | "companion" | "experience";

/** Where the statement falls into movements. The text itself is never touched: joined again, the parts are the original. */
const breaks: Record<Exclude<Statement, "companion">, RegExp> = {
  primary: /(?=<h3>)|(?=<p>In brief:)/,
  experience: /(?=<p>Consider smelling)|(?=<p>The published A1)/,
};

type Art = { src: string; w: number; h: number; lamps?: boolean };
/** The object that hangs beside each movement (decoration only). */
const art: Record<Exclude<Statement, "companion">, Record<number, Art>> = {
  primary: {
    1: { src: "orb", w: 860, h: 1000 },
    2: { src: "shadows", w: 1600, h: 696, lamps: true },
    3: { src: "prism", w: 1200, h: 800 },
    4: { src: "rings", w: 860, h: 1000 },
    5: { src: "scaffold", w: 860, h: 1162 },
  },
  experience: { 1: { src: "flower", w: 1600, h: 696, lamps: true } },
};

/* eslint-disable @next/next/no-img-element */
function Thing({ src, w, h, lamps }: Art) {
  const picture = (name: string) => <img key={name} src={`/shadow/v2/prog-${name}.webp`} width={w} height={h} alt="" loading="lazy" decoding="async" />;
  return <div className={`pc-art pc-art-${src}`} aria-hidden="true">{lamps ? [picture(`${src}-warm`), picture(`${src}-cool`)] : picture(src)}</div>;
}

/** Current editorial interpretation, kept separate from fixed publication text. */
export default function PhilosophicalClarification({ statement }: { statement: Statement }) {
  const copy = clarifications[statement];
  return (
    <section
      id={copy.id}
      className={`philosophical-clarification philosophical-clarification-${statement}${statement === "companion" ? "" : " pc-spread"}`}
      aria-labelledby={`${copy.id}-heading`}
    >
      <p className="section-label">
        {statement === "experience" ? "The language of the current account" : "The author’s clarified philosophical position"}
        <span className="philosophical-clarification-date">20 October 2026</span>
      </p>
      <h2 id={`${copy.id}-heading`}>{copy.title}</h2>
      {statement === "companion" ? <div dangerouslySetInnerHTML={{ __html: copy.html }} /> : (
        <div className="pc-movements">
          {copy.html.split(breaks[statement]).map((html, index) => {
            const thing = art[statement][index];
            return <div key={index} className={`pc-movement pc-m${index}`}>{thing && <Thing {...thing} />}<div className="pc-text" dangerouslySetInnerHTML={{ __html: html }} /></div>;
          })}
        </div>
      )}
      {statement === "companion" && (
        <a className="philosophical-clarification-link" href="/consciousness#what-shadow-theory-holds-fundamental">
          Read the consciousness statement and its scope →
        </a>
      )}
    </section>
  );
}
