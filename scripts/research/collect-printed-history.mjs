/** Regenerate only the licensed historical manuscripts shipped as PDF-only editions.
 * No network. A revision requires explicit rechecking of the new publication identity.
 */
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const sha=body=>createHash('sha256').update(body).digest('hex');
const axiom=JSON.parse(fs.readFileSync('src/config/rh-museum.axiom.json','utf8')).preprint;
if(!axiom.hostLocalCopy || axiom.license!=='CC BY 4.0') throw Error('Review Axiom Math archive permissions');
fs.mkdirSync('content/research-archive',{recursive:true});
for(const paper of [
  {record:24433884,doi:'10.5281/zenodo.24433884',title:"The Riemann Hypothesis Argument of Levent Alpöge and Anthropic's Claude: A Full Human-Readable Reconstruction from Lean",
   author:'Jeremy Rodgers',version:'1',date:'2026-11-22',pdfUrl:'/publications/riemann-hypothesis/v1/paper.pdf',
   pdfSha256:'bae1f777817c69c9a3ca7eac08543538547315c640a31ff24d13ac02666c3fb3'},
  {record:'axiom-math',author:axiom.author,date:axiom.date,title:axiom.title,
   version:axiom.version,pdfUrl:'/publications/rh-museum/'+axiom.localFile,pdfSha256:axiom.sha256}
]){
  const pdf='public'+paper.pdfUrl;
  if(sha(fs.readFileSync(pdf))!==paper.pdfSha256) throw Error('Unrecognised PDF version for '+paper.record);
  const raw=execFileSync(process.env.PDFTOTEXT || 'pdftotext',['-enc','UTF-8','-eol','unix',pdf,'-'],
    {encoding:'utf8',maxBuffer:50_000_000, windowsHide:true});
  const pages=raw.replace(/\f\s*$/,'').split('\f').map(s=>s.trim().replace(/[\x00-\x08\x0B\x0E-\x1F]/g,''));
  fs.writeFileSync('content/research-archive/'+paper.record+'.json',JSON.stringify({
    ...paper,license:'cc-by-4.0',
    attribution:'Text extracted by pdftotext. Character order and formulae can differ. Check the cited page of the PDF.',
    textSha256:sha(JSON.stringify(pages)),pages
  },null,2)+'\n');
  console.log('Read',paper.record,pages.length,'pages');
}
