import Link from "next/link";
import { chapterNumberLabel, manuscript, readerChapters, readerChapterUrl } from "@/lib/rh-museum/manuscript";

/** Contents of the reading edition: front matter, parts, sections, and the subsections of the section being read. */
export function ReaderNav({ current }: { current?: string }) {
  const currentChapter = readerChapters.find((chapter) => chapter.slug === current);
  const openSection = currentChapter ? (currentChapter.level === 1 ? currentChapter.key : currentChapter.parent) : null;
  return (
    <nav className="rhm-reader-side" id="reader-contents" aria-label="Contents of the paper">
      <p className="rhm-label">Contents</p>
      <p style={{ margin: "0.5rem 0 0" }}><Link href="/riemann-hypothesis/reader" aria-current={current ? undefined : "page"}>Title page, search and abstract</Link></p>
      {manuscript.parts.map((part) => {
        const sections = readerChapters.filter((chapter) => chapter.level === 1 && chapter.part === part.id);
        if (!sections.length) return null;
        return (
          <div key={part.id}>
            <p className="rhm-label rhm-reader-part">{part.id}</p>
            {sections.map((section) => {
              const children = readerChapters.filter((chapter) => chapter.parent === section.key);
              if (!children.length) return <Link key={section.slug} className="rhm-reader-plain" href={readerChapterUrl(section.slug)} prefetch={false} aria-current={current === section.slug ? "page" : undefined}>{section.title}</Link>;
              return (
                <details key={section.slug} open={openSection === section.key}>
                  <summary><span>{section.number ? (section.appendix ? section.number : `§${section.number}`) : "·"}</span><span>{section.title}</span></summary>
                  <ol>
                    <li><Link href={readerChapterUrl(section.slug)} prefetch={false} aria-current={current === section.slug ? "page" : undefined}>Overview</Link></li>
                    {children.map((chapter) => (
                      <li key={chapter.slug}><Link href={readerChapterUrl(chapter.slug)} prefetch={false} aria-current={current === chapter.slug ? "page" : undefined}>{chapter.number ? `${chapterNumberLabel(chapter).replace("§", "")} ` : ""}{chapter.title}</Link></li>
                    ))}
                  </ol>
                </details>
              );
            })}
          </div>
        );
      })}
      <p style={{ margin: "1rem 0 0" }}><Link href={readerChapterUrl("references")} prefetch={false} aria-current={current === "references" ? "page" : undefined}>References</Link></p>
      <p style={{ margin: "0.4rem 0 0" }}><Link href="/riemann-hypothesis/coverage" prefetch={false}>Source-to-museum index</Link></p>
    </nav>
  );
}
