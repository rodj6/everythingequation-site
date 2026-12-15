import fs from 'node:fs'
import {extract,digest} from './records.mjs'
import {editions} from './editions.mjs'
import {sources} from './sources.mjs'
const dir='content/research-editions/'
const file=dir+'annotation-sources.json'
const pins=JSON.parse(fs.readFileSync(file,'utf8'))
const notes=JSON.parse(fs.readFileSync(dir+'annotations.json','utf8'))
const [mode,id,token,reason]=process.argv.slice(2)
const needed=new Set((id?[id]:Object.keys(notes)).map(key=>key.split(':')[0]))
const works=editions(needed)
if([...needed].some(key=>!works.find(p=>p.id===key)))works.push(...sources())
const rows=new Map(works.filter(p=>needed.has(p.id)).flatMap(p=>extract(p,notes)).map(r=>[r.id,r]))
let stale=0
for(const [key,note] of Object.entries(notes)){
 if(id&&id!==key)continue
 const r=rows.get(key)
 if(!r)throw Error('No source for '+key)
 const current={url:r.url,version:r.version,digest:digest(r.text)}
 const before=pins[key],review=digest([key,note,current])
 const changed=!before||Object.keys(current).some(k=>current[k]!==before[k])
 if(changed||mode==='--show')console.log(key,changed?'changed':'current',review)
 if(mode==='--show'&&id)console.log(current,r.text,note)
 if(!changed)continue
 if(mode!=='--accept'){stale++;continue}
 if(!id||!reason?.trim()||token!==review)throw Error('Pass --accept ID REVIEW_TOKEN "reason" after reviewing --show ID')
 pins[key]={...current,reason,reviewedAt:new Date().toISOString(),previous:before}
 fs.writeFileSync(file,JSON.stringify(pins,null,2)+'\n')
}
if(id&&!notes[id])throw Error('Unknown annotation')
if(stale)process.exitCode=1
