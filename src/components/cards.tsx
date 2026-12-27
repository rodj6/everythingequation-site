/**
 * CARD COMPONENTS: paper, problem, and article cards used across index pages.
 * Server-rendered; all text is crawlable HTML.
 */
import type { CSSProperties } from "react";
import Link from "next/link";
import type { LoadedPaper, LoadedProblem } from "@/lib/registry";
import { articleUrl, type ArticleMeta } from "@/lib/articles";
import { shadeOf } from "@/shadow/worlds";
import Face, { thumb } from "@/components/face";

/** A card carries the shadow of the page it opens. */
const shade = (href: string) => ({ "--shade": `url("${thumb(href, 520)}")` }) as CSSProperties;

const categoryBadge: Record<string, { label: string; cls: string }> = {
  canonical: {
    label: "Canonical",
    cls: "border-[hsl(var(--accent)/0.4)] bg-[hsl(var(--accent)/0.08)] text-glow",
  },
  branch: {
    label: "Branch",
    cls: "border-[hsl(var(--violet)/0.4)] bg-[hsl(var(--violet)/0.08)] text-vio",
  },
  independent: {
    label: "Independent mathematics",
    cls: "border-edge-strong bg-raised text-mute",
  },
  superseded: {
    label: "Superseded",
    cls: "border-[hsl(var(--amber)/0.4)] bg-[hsl(var(--amber)/0.07)] text-amberc",
  },
  historical: {
    label: "Historical",
    cls: "border-edge-strong bg-raised text-mute",
  },
};

export function Badge({ kind }: { kind: string }) {
  const b = categoryBadge[kind] ?? categoryBadge.historical;
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-wider ${b.cls}`}
    >
      {b.label}
    </span>
  );
}

export function PaperCard({ paper }: { paper: LoadedPaper }) {
  const paperClass =
    paper.category === "canonical"
      ? paper.number === 7
        ? "paper-index-card paper-index-witness"
        : "paper-index-card"
      : "";
  return (
    <article data-shade={shadeOf(paper.displayTitle, paper.webUrl)} style={shade(`/papers/${paper.slug}`)} className={`face-card card-surface card-surface-hover relative flex h-full flex-col overflow-hidden p-5 ${paperClass}`}>
      <div className="flex items-center gap-2">
        {paper.number ? (
          <span className="font-mono text-sm font-bold text-glow">
            {String(paper.number).padStart(2, "0")}
          </span>
        ) : null}
        <Badge kind={paper.category} />
        {paper.version ? (
          <span className="min-w-0 font-mono text-[0.68rem] text-faint">{paper.version}</span>
        ) : null}
      </div>
      <h3 className="mt-3 text-[1.02rem] font-semibold leading-snug text-fg">
        <Link href={`/papers/${paper.slug}`} className="after:absolute after:inset-0">
          {paper.displayTitle}
        </Link>
      </h3>
      {paper.role ? (
        <p className="mt-2 text-sm leading-relaxed text-mute">{paper.role}</p>
      ) : null}
      <div className="mt-auto pt-4 text-xs text-faint">
        {paper.doi ? (
          <span className="font-mono">DOI: {paper.doi}</span>
        ) : paper.category === "canonical" ? (
          <span>DOI pending Zenodo upload</span>
        ) : null}
      </div>
      <span className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-glow">
        Read result →
      </span>
    </article>
  );
}

export function ProblemCard({ problem }: { problem: LoadedProblem }) {
  return (
    <article className="card-surface card-surface-hover problem-index-card relative flex h-full flex-col overflow-hidden p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-block rounded-full border border-[hsl(var(--amber)/0.35)] bg-[hsl(var(--amber)/0.07)] px-2.5 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-wider text-amberc">
          {problem.maturity === "constitutive-results" ? "Constitutive results" : "Open problem"}
        </span>
        {problem.domain ? (
          <span className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">
            {problem.domain}
          </span>
        ) : null}
      </div>
      <h3 className="mt-3 text-[1.02rem] font-semibold leading-snug text-fg">
        <Link href={`/problems/${problem.slug}`} className="after:absolute after:inset-0">
          {problem.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-mute">{problem.target}</p>
      <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-amberc">
        {problem.maturity === "constitutive-results" ? "Results & research status →" : "Investigate target →"}
      </span>
      <Face href={`/problems/${problem.slug}`} size={520} className={problem.maturity === "constitutive-results" ? "phase phase-full" : "phase"} />
    </article>
  );
}

export function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <article data-shade={shadeOf(article.tags.join(" "), article.title)} style={shade(articleUrl(article))} className="face-card card-surface card-surface-hover relative flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center gap-2 text-[0.68rem]">
        {article.date ? (
          <time dateTime={article.date} className="font-mono uppercase tracking-wider text-faint">
            {article.date}
          </time>
        ) : null}
        {article.tags.slice(0, 3).map((t) => (
          <span
            key={t}
            className="rounded-full border border-edge px-2 py-0.5 font-mono uppercase tracking-wider text-mute"
          >
            {t}
          </span>
        ))}
      </div>
      <h3 className="mt-3 text-[1.02rem] font-semibold leading-snug text-fg">
        <Link href={articleUrl(article)} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h3>
      {article.description ? (
        <p className="mt-2 text-sm leading-relaxed text-mute">{article.description}</p>
      ) : null}
    </article>
  );
}
