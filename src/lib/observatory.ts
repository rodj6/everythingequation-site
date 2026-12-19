import { guides } from "@/app/arithmetic/observatory/guide"
import { site } from "@/config/site"
import catalog from "@content/research-editions/catalog.json"

export const observatoryPath = "/arithmetic/observatory"

// One editorial source for the machine index, chapter links and Discovery.
// Keep the numerical engine and the large research indexes out of this module.
export const instruments = guides.map(guide => ({
  ...guide,
  id: "observatory:" + guide.slug,
  href: observatoryPath + "/" + guide.slug,
  sources: guide.sources.map(source => {
    const [, paper, chapter] = /^\/research\/([^/]+)\/([^?#/]+)/.exec(source.href) ?? []
    if (source.record && (!paper || !source.record.startsWith(paper + ":"))) {
      throw new Error("Check the Observatory source for " + source.record)
    }
    const edition = catalog.find(entry => entry.id === paper)
    if (paper && !edition) throw new Error("Unlisted edition in Observatory guide " + paper)
    const pdf = edition ? edition.pdf + (source.page ? "#page=" + source.page : "") : undefined
    return { ...source, paper, chapter, pdf }
  }),
}))

export function instrumentsForPaper(paper: string, chapter?: string) {
  return instruments.filter(item => item.sources.some(source =>
    source.paper === paper && (!chapter || chapter === source.chapter)))
}

export function observatoryManifest() {
  const absolute = (path: string) => new URL(path, site.url).href
  return {
    id: "arithmetic-observatory",
    type: "interactive-exhibit",
    title: "Arithmetic Observatory",
    url: absolute(observatoryPath),
    programme: absolute("/arithmetic"),
    graph: absolute("/graph.json"),
    illustrations: absolute("/research-data/illustrations.json"),
    questions: absolute("/research-data/trails.json"),
    scope: "Finite examples and illustrations. Follow source links for the original statements, assumptions and proofs. The accompanying notes include additional calculations for the exhibit.",
    tour: absolute("/observatory/Observatory_Tour.mp4"),
    plates: absolute(observatoryPath + "#plates"),
    books: absolute(observatoryPath + "#books"),
    instruments: instruments.map(item => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      title: item.title,
      url: absolute(item.href),
      question: item.question,
      formulaTeX: item.formula,
      notation: item.notation,
      scope: item.scope,
      guide: absolute("/observatory/Field_Guide.pdf#page=" + item.guidePage),
      relatedLab: item.lab && { title: item.lab.label, url: absolute(item.lab.href) },
      sources: item.sources.map(({ label, href, paper, chapter, record, page, pdf }) => {
        return {
          label, url: absolute(href), page, paper, chapter, record,
          ...(pdf ? {
            publication: absolute("/papers/" + paper),
            pdf: absolute(pdf),
            workIndex: absolute("/research-data/work/" + paper + ".json"),
          } : {}),
          ...(record ? {
            discovery: absolute("/discovery?paper=" + paper + "&record=" + encodeURIComponent(record) + "#index"),
          } : {}),
        }
      }),
    })),
  }
}
