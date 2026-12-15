import fs from 'node:fs'
import {sources} from './sources.mjs'
import {editions} from './editions.mjs'
const [mode,filter='']=process.argv.slice(2)
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const rows=mode==='inventory'?[...editions(),...sources()].map(p=>({id:p.id,domain:p.domain,sections:p.sections.length,status:p.status,doi:p.doi})):
 mode==='coverage'?read('research-audit/coverage.json').map(({id,sections,records,candidates,coverage})=>({id,sections,records,candidates,coverage})):
 read('public/research-data/discoveries.json').map(({id,title,reason,sources,target})=>({id,title,reason,sources,target}))
for(const row of rows)if(JSON.stringify(row).toLowerCase().includes(filter.toLowerCase()))console.log(JSON.stringify(row))
