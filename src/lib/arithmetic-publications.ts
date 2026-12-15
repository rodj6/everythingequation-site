import { site } from "@/config/site";
import catalog from "@content/research-editions/catalog.json";
import abstracts from "@/app/arithmetic/abstracts.json";

export const arithmeticProgramme = {
  "@type": "CreativeWorkSeries",
  "@id": site.url + "/arithmetic#programme",
  name: "The Arithmetic Behind the Shadows",
  url: site.url + "/arithmetic",
};

export const arithmeticPreview = {
  url: site.url + "/arithmetic-preview.png",
  width: 1200,
  height: 630,
  alt: arithmeticProgramme.name,
};

/** The feature, article and citation record all describe the same version. */
export function arithmeticPublication(slug: string) {
  if (!Object.hasOwn(abstracts, slug)) return;
  const p = catalog.find(entry => entry.id === slug);
  if (!p || !("keywords" in p) || !p.keywords || !p.credit) {
    throw new Error("Missing arithmetic publication data for " + slug);
  }
  return {
    "@type": "ScholarlyArticle",
    "@id": site.url + "/papers/" + slug + "#publication",
    name: p.title,
    headline: p.title,
    author: { "@type": "Person", name: p.author },
    creditText: p.credit,
    genre: "Research preprint",
    publisher: { "@type": "Organization", name: "Zenodo" },
    datePublished: p.date,
    description: p.summary,
    abstract: abstracts[slug as keyof typeof abstracts],
    keywords: p.keywords,
    inLanguage: "en",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    isPartOf: arithmeticProgramme,
    identifier: p.doi,
    sameAs: ["https://doi.org/" + p.doi, p.recordUrl],
    url: site.url + "/papers/" + slug,
    image: arithmeticPreview.url,
    pageStart: 1,
    pageEnd: p.pages,
    encoding: [
      { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: site.url + p.pdf },
      { "@type": "MediaObject", encodingFormat: "text/html", contentUrl: site.url + "/research/" + slug },
    ],
  };
}
