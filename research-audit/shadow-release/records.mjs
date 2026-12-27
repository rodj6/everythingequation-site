/** Review every edition proof link. Run from the site root before export. */
import fs from 'node:fs'
import path from 'node:path'
import {editions} from '../../scripts/research/editions.mjs'
import {extract,links} from '../../scripts/research/records.mjs'
const root=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
const out='research-audit/shadow-release/'
const papers=['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries']
const counts=arr=>Object.fromEntries(Object.entries(Object.groupBy(arr,r=>r.kind||r.type)).map(([k,v])=>[k,v.length]))
const selected=new Set(process.argv[2]?[process.argv[2]]:papers)
for(const p of editions(selected)){
 const {id}=p
 const records=extract(p,JSON.parse(fs.readFileSync('content/research-editions/annotations.json')))
 const edges=links(records)
 const proved=new Set(edges.filter(e=>e.type==='proof-of').map(e=>e.target))
 const targets=new Set(edges.filter(e=>e.type==='proof-of').map(e=>e.sources[0]))
 const proofs=records.filter(r=>r.kind==='proof')
 const unattached=proofs.filter(r=>!targets.has(r.id))
 const unmatched=records.filter(r=>['theorem','proposition','corollary','lemma','claim'].includes(r.kind)&&!proved.has(r.id))
 const using=records.filter(r=>r.kind==='technique')
 const audit={records:counts(records),edges:counts(edges),proved:proved.size,unattached:unattached.length,unmatched:unmatched.length}
 console.log(id,JSON.stringify(audit))
 fs.writeFileSync(path.join(root,id+'.graph.local.json'),JSON.stringify({records,edges,sections:p.sections.map(({id,title,page,lastPage,anchors,text})=>({id,title,page,lastPage,anchors,text}))}))
 const written={...audit,unattached:unattached.map(r=>[r.url,r.page,r.title,r.proofTarget]),unmatched:unmatched.map(r=>[r.url,r.page,r.title]),proofs:proofs.map(r=>[r.url,r.page,r.title,r.proofTarget,r.otherTargets])}
 fs.writeFileSync(out+id+'.proofs.json',JSON.stringify(written,null,1)+'\n')
}
