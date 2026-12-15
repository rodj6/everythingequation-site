/** Optional independent inventory check. Run after updating existing readers. */
import {sources} from './sources.mjs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import yaml from 'js-yaml';

const read=file=>fs.readFileSync(file,'utf8');
const list=sources(),byDoi=new Map(),ids=new Set(list.map(p=>p.id));
const input=yaml.load(read('content/papers.yaml')).papers;
const registry=input.filter(p=>p.visibility==='public'&&!p.id.startsWith('paper:edition:'));
assert.deepEqual(registry.map(x=>x.id).sort(),list.map(x=>x.registryId).filter(Boolean).sort());
const problems=yaml.load(read('content/problems.yaml')).problems.filter(p=>p.status==='public');
assert.deepEqual(problems.map(x=>'problem-'+x.slug).sort(),list.filter(x=>x.kind==='problem').map(x=>x.id).sort());
const grouping=(rows,key)=>Object.fromEntries(Object.entries(Object.groupBy(rows,x=>x[key])).map(([k,v])=>[k,v.length]));
const report=[];
for(const p of list) {
  if(p.doi) {
    assert(!byDoi.has(p.doi),'Duplicate DOI '+p.doi);
    byDoi.set(p.doi,p.id);
  }
  if(p.supersededBy)assert(ids.has(p.supersededBy));
  const parts=p.sections;
  const blocks=parts.flatMap(s=>s.blocks||[]);
  const formalIds=new Set();
  const anchors=new Set();
  for(const s of parts){
    assert(s.text.trim() && s.url && s.title,p.id+'/'+s.id);
    assert(!/<(?:script|iframe|template)\b|<!--|\{\/\*|[\\/]Users[\\/]\w+[\\/]|[\\/]mnt[\\/]data[\\/]|[\x01\x02]/i.test(s.text),'Review text in '+p.id+'/'+s.id);
    for(const a of s.anchors||[]) {
      assert(a.offset>=0&&a.offset<=s.text.length);
      anchors.add(s.id+'#'+a.id);
    }
    for(const b of s.blocks||[]){
      assert(s.text.slice(b.offset,b.offset+b.text.length)===b.text && b.text.trim(),p.id+' block '+b.id);
      if(b.anchor)assert(anchors.has(s.id+'#'+b.anchor),b.anchor);
      if(b.kind==='proof')continue;
      assert(b.number && !formalIds.has(b.id),p.id+':'+b.id);
      formalIds.add(b.id);
    }
  }
  for(const b of blocks)if(b.proofTarget)assert(formalIds.has(b.proofTarget.replace(':','-')),p.id+' missing proof target '+b.proofTarget);
  for(const edge of p.dependencies||[]){
    assert(anchors.has(edge.sourceChapter+'#'+edge.sourceAnchor));
    assert(anchors.has(edge.targetChapter+'#'+edge.targetAnchor));
  }
  const invalidGlyphs=parts.reduce((n,s)=>n+(s.text.match(/[\u2400-\u241F]/g)||[]).length,0);
  const item={
    id:p.id,registryId:p.registryId,title:p.title,kind:p.kind,url:p.url,status:p.status,doi:p.doi,version:p.version,
    articleIdentity:p.workId||p.id,provenance:p.provenance,source:p.extraction,pdf:p.pdfUrl,
    conceptDoi:p.conceptDoi,parentDoi:p.parentDoi,versionIndex:p.versionIndex,
    depositPdfUrl:p.depositPdfUrl,pdfComparison:p.pdfComparison,
    license:p.license,pdfSha256:p.pdfSha256,sections:parts.length,anchors:anchors.size,
    contiguousCharacters:parts.reduce((n,s)=>n+s.text.length,0),visibleControlCodes:invalidGlyphs,
    readerBlocks:grouping(blocks,'kind'),dependencies:p.dependencies?.length,
    available:[...new Set(parts.map(s=>s.extraction||p.extraction))],
    digest:createHash('sha256').update(JSON.stringify(parts.map(s=>s.text))).digest('hex'),
    issue:p.extraction==='pdf-text'?'Machine text layer. Recheck notation and any page-spanning statements or proofs against the PDF.':
       p.extraction==='vector-transcript'?'Expressions can include unchecked transcription. Check symbols in the original reading view.':
       p.id==='museum-openai-erh'?'Public museum guide only. External preprint is cited, not redistributed.':undefined
  };
  report.push(item);
}
const summary={
  records:report.length,registryEntries:registry.length,publicationVersions:report.filter(p=>['paper','monograph','companion'].includes(p.kind)).length,
  byType:grouping(report,'kind'),byStatus:grouping(report,'status'),bySource:grouping(report,'source'),
  distinctDOIs:byDoi.size,sections:report.reduce((n,p)=>n+p.sections,0),
  distinctZenodoConcepts:new Set(report.map(r=>r.conceptDoi).filter(Boolean)).size,
  sitePdfDiffers:report.filter(p=>p.pdfComparison?.startsWith('Site edition differs')).map(p=>p.id),
  explicitReaderBlocks:grouping(list.flatMap(p=>p.sections.flatMap(s=>s.blocks||[])),'kind'),
  readersWithExplicitBlocks:report.filter(x=>Object.keys(x.readerBlocks).length).length,
  noindexOrNonpublicExclusions:[
    'Legacy pages marked noindex and legacy draft problem notes',
    'Non-public problem registry records, unapproved development and working files',
    'Internal Atlas construction documents. Public Atlas records remain accessible via the existing graph.'
  ],
  observations:[
    'Source processing and address checks only. No inference of mathematical review.',
    'The Yang–Mills deposit includes both the reconstruction and companion with separate PDF locations.',
    'Duplicate archival representations use one deposit identity. Earlier consciousness and Riemann editions use explicit work identifiers.',
    'The RH museum version 14 manuscript is under review. Its own statement, proof and reference labels supply the dependency map.',
    'The Axiom Math public PDF has 73 physical pages according to pdfinfo. Its site configuration says 74. Locators here use physical PDF pages.',
    'Published machine transcripts remain unverified where the source page reader uses vector glyphs. Control characters in these transcriptions appear as Unicode control pictures.'
  ],
};
fs.mkdirSync('research-audit',{recursive:true});
fs.writeFileSync('research-audit/retrospective-inventory.json',JSON.stringify({summary,report},null,2)+'\n');
console.log(summary);
