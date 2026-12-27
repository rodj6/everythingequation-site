/** Inspect the next extraction without replacing public data or review snapshots. */
import fs from 'node:fs'
import path from 'node:path'
import {sources} from '../../scripts/research/sources.mjs'
import {editions} from '../../scripts/research/editions.mjs'
import {extract} from '../../scripts/research/records.mjs'
import {discover} from '../../scripts/research/discovery.mjs'
import {applyDecisions} from '../../scripts/research/decisions.mjs'
import {screen} from '../../scripts/research/screen.mjs'
const root=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
fs.mkdirSync(root,{recursive:true})
const write=(k,x)=>fs.writeFileSync(path.join(root,k+'.json'),JSON.stringify(x))
const read=name=>JSON.parse(fs.readFileSync('content/research-editions/'+name+'.json','utf8'))
const papers=[...editions(),...sources()]
const notes=read('annotations')
const all=[]
for(const p of papers){
 const rows=extract(p,notes)
 all.push(...rows)
 write(p.id+'.preview',rows.filter(r=>r.kind!=='section'))
}
write('publications-preview',papers.map(({sections,...p})=>p))
const {active,retired}=applyDecisions(discover(all,{strict:true}),read('decisions'))
const pairs=screen(all,new Map(papers.map(p=>[p.id,p])),[...active,...retired])
write('queue-preview',active)
write('queue-retired',retired)
write('screen-preview',pairs)
console.log({papers:papers.length,records:all.length,active:active.length,retired:retired.length,screened:pairs.length})
