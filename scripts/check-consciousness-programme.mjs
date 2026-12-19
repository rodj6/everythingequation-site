import {readFileSync} from 'node:fs';

const integrations = JSON.parse(readFileSync(new URL('../src/config/paper-integrations.json', import.meta.url), 'utf8'));
const companions = integrations.filter(paper => !paper.programme);

export function checkConsciousnessProgramme(programme, hubHtml, check) {
  const investigations = [
    ...(programme.research?.papers ?? []),
    programme.alignment?.publication,
    programme.development?.publication,
    programme.agency?.publication,
    programme.relationalAwareness?.publication,
  ];
  const notes = (programme.researchNotes ?? []).map(note => note.publication);
  const integrated = (programme.integratedPapers ?? []).map(paper => paper.publication);
  const publications = [programme.publication, ...investigations, ...notes, ...integrated];
  const dois = publications.map(paper => paper?.doi?.trim().toLowerCase());

  check(programme.publicationCount === 14 && publications.length === 14, 'Expected 14 programme publications');
  check(programme.investigationCount === 7 && investigations.length === 7, 'Expected seven programme investigations');
  check(programme.researchNoteCount === 1 && notes.length === 1, 'Expected one companion research note');
  check(companions.length === 5 && integrated.length === 5 &&
    companions.every(({id, doi}) => integrated.some(paper => paper?.id === id && paper.doi === doi)),
    'Expected the five configured integrated papers with matching IDs and DOIs');
  check(dois.every(doi => /^10\.\d{4,9}\/\S+$/.test(doi)) && new Set(dois).size === 14,
    'Expected 14 distinct programme publication DOIs');
  check(programme.research?.editionNote?.includes('fourteen publication records'), 'Research edition note publication count stale');
  check(hubHtml.includes('FOURTEEN PUBLICATIONS'), 'Hub publication count stale');
}
