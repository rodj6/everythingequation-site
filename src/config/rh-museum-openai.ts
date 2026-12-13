/**
 * Riemann Hypothesis Museum: the OpenAI gallery.
 *
 * Everything the gallery states about OpenAI's paper and Lean library comes
 * from rh-museum.openai.json and from the index that
 * `node scripts/build-rh-museum-openai.mjs <folder>` reads out of the paper's
 * own LaTeX source. Statement numbers and pages are never typed into a page:
 * they are looked up by the paper's label. Page numbers are pages of the PDF.
 * The paper itself is not copied into the site; links go to the public
 * repository at the pinned commit.
 */
import data from "./rh-museum.openai.json";
import graph from "@/generated/rh-museum/openai-graph.json";
import check from "@/generated/rh-museum/openai-check.json";

const route = "/riemann-hypothesis/openai-erh";
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = (iso: string) => { const [year, month, day] = iso.split("-").map(Number); return `${day} ${months[month - 1]} ${year}`; };
const blob = `${data.repository.url}/blob/${data.repository.commit}`;

export interface OpenAiStatement { id: string; kind: string; number: string; title: string; part: string; section: string; page: number | null; depth: number | null; uses: number; usedBy: number; labelled?: boolean; pageApprox?: boolean; status?: string }
export interface OpenAiSection { number: string; title: string; part: string; page: number | null; statements: number; refersTo: string[]; cites: string[] }

const nodes = graph.nodes as OpenAiStatement[];
const byId = new Map(nodes.map((node) => [node.id, node]));

export const openAiGallery = {
  route,
  routeUrl: (sub = "") => (sub ? `${route}/${sub}` : route),
  credit: data.credit,
  paper: { ...data.paper, url: `${blob}/${data.paper.path}`, sourceUrl: `${blob}/${data.paper.sourcePath}`, folderUrl: `${blob}/${data.paper.path.replace(/\/paper\.pdf$/, "")}` },
  repository: { ...data.repository, treeUrl: `${data.repository.url}/tree/${data.repository.commit}`, readmeUrl: `${blob}/${data.repository.readme}`, historyUrl: `${blob}/${data.repository.history}`, scopeUrl: `${blob}/${data.repository.scopePage}`, licenseUrl: `${blob}/LICENSE`, commitDateLabel: longDate(data.repository.commitDate) },
  inputs: data.inputs.own,
  route_: data.route,
  outline: data.outline,
  lean: data.lean,
  parts: graph.parts as Array<{ id: string; title: string; page: number | null }>,
  sections: graph.sections as OpenAiSection[],
  statements: nodes.filter((node) => node.kind !== "Library input"),
  references: graph.references as Array<{ key: string; tag: string; text: string; cited: boolean; own: boolean; sections: string[] }>,
  edges: graph.edges as Array<{ from: string; to: string; kind: string; page?: number; where?: string }>,
  check,
} as const;

/** A numbered statement of OpenAI's paper, by its label in the paper's source. */
export function openAiStatement(label: string): OpenAiStatement {
  const node = byId.get(label);
  if (!node) throw new Error(`RH museum: OpenAI's paper has no statement labelled "${label}".`);
  return node;
}
export const openAiName = (node: OpenAiStatement) => `${node.kind} ${node.number}`;
export function openAiSection(number: string): OpenAiSection {
  const section = openAiGallery.sections.find((item) => item.number === number);
  if (!section) throw new Error(`RH museum: OpenAI's paper has no section ${number}.`);
  return section;
}
/** A file of the repository at the pinned commit. */
export function openAiLeanUrl(file: string, line?: number) {
  return `${blob}/lean/${file}${line && line > 1 ? `#L${line}` : ""}`;
}
export function openAiPointer(id: string) {
  const pointer = data.lean.pointers.find((item) => item.id === id);
  if (!pointer) throw new Error(`RH museum: the OpenAI gallery has no Lean pointer "${id}".`);
  return pointer;
}
