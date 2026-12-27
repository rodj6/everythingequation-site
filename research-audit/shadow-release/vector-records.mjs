/** Review only. Export the unannotated text before comparing against locked provenance. */
import {sources} from '../../scripts/research/sources.mjs'
import {extract} from '../../scripts/research/records.mjs'
import path from 'node:path'
import fs from 'node:fs'
const dir=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
fs.mkdirSync(dir,{recursive:true})
for(const p of sources()){
 if(!['quantum-source-technical-companion','reader-methods-companion','detector-interfaces-companion','yang-mills'].includes(p.id))continue
 const rows=extract({...p,id:'unannotated-'+p.id}).map(r=>({...r,id:r.id.slice('unannotated-'.length)}))
 fs.writeFileSync(path.join(dir,p.id+'.vector-review.json'),JSON.stringify(rows))
 fs.writeFileSync(path.join(dir,p.id+'.vector-sections.json'),JSON.stringify(p.sections))
 const checked=process.argv.includes('--check')
 console.log(p.id,rows.length,checked?extract(p).length:'before editorial review')
}
