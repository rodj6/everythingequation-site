/**
 * Riemann Hypothesis Museum: the Axiom Math gallery.
 *
 * Everything the gallery states about Axiom Math's preprint and Lean release
 * comes from rh-museum.axiom.json. Page numbers are pages of the preprint PDF;
 * Lean pointers are file and line at the pinned commit, and
 * `node scripts/check-rh-museum-axiom.mjs <release-folder>` checks every one of
 * them against a copy of the release.
 */
import data from "./rh-museum.axiom.json";
import check from "@/generated/rh-museum/axiom-check.json";

const route = "/riemann-hypothesis/axiom-math";
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = (iso: string) => { const [year, month, day] = iso.split("-").map(Number); return `${day} ${months[month - 1]} ${year}`; };

export const axiomGallery = {
  route,
  routeUrl: (sub = "") => (sub ? `${route}/${sub}` : route),
  credit: data.credit,
  preprint: {
    ...data.preprint,
    dateLabel: longDate(data.preprint.date),
    checkedLabel: longDate(data.preprint.checkedOn),
    localUrl: data.preprint.hostLocalCopy ? `/publications/rh-museum/${data.preprint.localFile}` : "",
  },
  lean: { ...data.lean, commitDateLabel: longDate(data.lean.commitDate), checkedLabel: longDate(data.lean.checkedOn), treeUrl: `${data.lean.repo}/tree/${data.lean.commit}` },
  theorems: data.theorems,
  axioms: data.axioms,
  pointers: data.leanPointers,
  check,
} as const;

/** A page of the preprint: the local copy when it is hosted, otherwise the public PDF. */
export function preprintPageUrl(page: number) {
  const p = axiomGallery.preprint;
  return `${p.localUrl || p.pdfUrl}#page=${page}`;
}
/** A line of the Lean release at the pinned commit. */
export function leanUrl(file: string, line?: number) {
  return `${axiomGallery.lean.repo}/blob/${axiomGallery.lean.commit}/${file}${line && line > 1 ? `#L${line}` : ""}`;
}
export function leanPointer(id: string) {
  const pointer = axiomGallery.pointers.find((item) => item.id === id);
  if (!pointer) throw new Error(`RH museum: the Axiom gallery has no Lean pointer "${id}".`);
  return pointer;
}
