import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {extract,digest,links} from './records.mjs'
const digestBytes=buf=>createHash('sha256').update(buf).digest('hex')
import {editions} from './editions.mjs'
import {sources} from './sources.mjs'
import {discover,taxonomy} from './discovery.mjs'
import {publishTrails,relationParts} from './trails.mjs'
import {guides} from '../../src/app/arithmetic/observatory/guide.ts'
import {applyDecisions} from './decisions.mjs'
import {readingIndex} from './reading-index.mjs'
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const json=f=>JSON.parse(read(f))
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const cache='tmp/research-cache/',audit='research-audit/',base='public/research-data/',prefix='/research-data/'
const lists={library:'libraries',hypothesis:'hypotheses',proof:'proofs',technique:'techniques',corollary:'corollaries'}
const scientific=new Set(['theorem','lemma','proposition','corollary','claim'])
const groups=(arr,fn)=>Object.entries(Object.groupBy(arr,fn)).sort(([a],[b])=>a<b?-1:a>b?1:0)
const js=v=>JSON.stringify(v)+'\n'
function write(f,s){
 fs.mkdirSync(path.dirname(f),{recursive:true})
 if(!fs.existsSync(f)||read(f)!==s)fs.writeFileSync(f,s)
}
function ensure(v,why){if(!v)throw Error(why)}
const unique=(a,msg)=>ensure(new Set(a).size===a.length,'Duplicate '+msg)
export function validate(papers,records,edges){
 unique(papers.map(p=>p.id),'publication')
 const papersById=new Map(papers.map(p=>[p.id,p]))
 const index=new Map(records.map(r=>[r.id,r]))
 ensure(index.size===records.length,'Duplicate record')
 unique(edges.map(r=>r.id),'relationship')
 for(const p of papers){
  ensure(/^[a-z0-9-]+$/.test(p.id)&&['current','historical','superseded'].includes(p.status),'Invalid publication '+p.id)
  ensure(p.title&&p.url&&p.sections.length&&p.sections.every(s=>s.text?.trim()&&s.url),'Missing source '+p.id)
  if(p.version!=null)ensure(typeof p.version==='string'&&p.version.trim(),'Invalid publication version '+p.id)
  if(p.supersededBy)ensure(p.status==='superseded'&&papersById.has(p.supersededBy)&&p.id!==p.supersededBy,'Invalid supersession '+p.id)
  unique(p.sections.map(s=>s.id),'chapter '+p.id)
  for(const s of p.sections)ensure(!/(?:[a-z]:\\Users\\|\/home\/[^/ ]+\/|BEGIN (?:RSA |EC )?PRIVATE KEY|START_HERE_AI\.md|AGENTS\.md|\.env\.local)/i.test(s.text),'Private material in '+p.id)
 }
 for(const r of records){
  ensure(papersById.has(r.paper)&&r.text&&r.title&&r.url&&r.kind&&r.id.startsWith(r.paper+':'),'Invalid mathematical record '+r.id)
  ensure(r.structures.every(t=>Object.hasOwn(taxonomy,t)),'Unregistered structure '+r.id)
  if(r.parent)ensure(index.has(r.parent),'Orphaned annotation '+r.id)
  if(r.cites)ensure(index.get(r.cites.id)?.identifier===r.cites.localIdentifier,'Unresolved bibliography '+r.id)
 }
 for(const e of edges){
  ensure(e.id&&e.type&&e.sources?.length&&e.target&&e.reason&&e.status&&e.evidence?.length,'Missing evidence '+e.id)
  ensure(['source-reference','provenance','proposed','established','independently-verified','conjectural','rejected','disproved'].includes(e.status),'Unknown evidence status '+e.id)
  if(e.id.startsWith('discovery-'))ensure(e.status==='proposed'||(['rejected','disproved','conjectural'].includes(e.status)&&e.history.at(-1)?.status===e.status),'Automatic proposal cannot be promoted '+e.id)
  ensure(!e.sources.includes(e.target),'Circular relationship '+e.id)
  for(const id of [...e.sources,e.target]){
   const r=index.get(id)
   ensure(r,'Missing relationship endpoint '+id)
   const source=e.evidence.find(x=>x.id===id)
   ensure(source?.digest===digest(r.text)&&source.url===r.url&&(source.version??null)===(r.version??null),'Stale evidence '+e.id+' '+id)
  }
 }
}
function partitions(rows,limit=280000){
 const groups=[];let current=[],bytes=0
 for(const item of rows){
  const size=Buffer.byteLength(js(item))
  if(bytes+size>limit&&current.length){groups.push(current);current=[];bytes=0}
  current.push(item);bytes+=size
 }
 if(current.length)groups.push(current)
 return groups
}
function nativeLinks(papers,records){
 const out=[]
 for(const p of papers.filter(p=>p.dependencies?.length)){
  const byUrl=new Map(records.filter(r=>r.paper===p.id&&r.scope==='reader-block'&&r.kind!=='proof').map(r=>[r.url,r]))
  const locations=new Map(p.sections.map(s=>[s.id,s.url]))
  for(const e of p.dependencies){
   const a=byUrl.get(locations.get(e.sourceChapter)+'#'+e.sourceAnchor),b=byUrl.get(locations.get(e.targetChapter)+'#'+e.targetAnchor)
   ensure(a&&b&&a!==b,'Native reference does not resolve '+JSON.stringify(e))
   out.push({id:'native-'+digest([a.id,b.id,e.kind]).slice(0,18),sources:[a.id],target:b.id,type:'cites-in-'+e.kind,status:'source-reference',reason:'The edition records this reference in its '+e.kind+' graph.',history:[],evidence:[a,b].map(r=>({id:r.id,url:r.url,version:r.version,digest:digest(r.text)}))})
  }
 }
 return out
}
function generate(mode){
 const definitions=fs.existsSync('content/research-editions/annotations.json')?json('content/research-editions/annotations.json'):{}
 const papers=[...editions(),...sources()]
 const warning='PDF transcription. Verify fractions, indices, accents and layout in the typeset source before using this passage.'
 const pdfOrigins=new Set(['pdf-transcript','pdf-text','vector-transcript','pdf-math-transcription'])
 for(const paper of papers){
  if(pdfOrigins.has(paper.extraction))paper.transcriptionWarning=warning
  for(const s of paper.sections)if(pdfOrigins.has(s.extraction||paper.extraction))s.transcriptionWarning=warning
 }
 const signature=digest(['records','discovery','sources','editions','source-text','decisions','build','comparisons','trails','transcript-evidence','argument-guide','reading-index','edition-links','edition-passages','reference-locations'].map(name=>read('scripts/research/'+name+'.mjs'))
   .concat(['bibliography','argument-locations','experiments','reference-locations'].map(name=>read('content/research-editions/'+name+'.json'))))
 let hits=0
 const records=[],coverage=[],fingerprints={},seen=new Set()
 for(const p of papers){
  const annotation=Object.fromEntries(Object.entries(definitions).filter(([k])=>k.startsWith(p.id+':')))
  const fingerprint=digest([p,annotation])
  fingerprints[p.id]=fingerprint
  const file=cache+digest([signature,fingerprint])+'.json'
  let rows
  if(fs.existsSync(file)&&mode!=='verify'){rows=json(file);hits++}
  else {rows=extract(p,annotation);write(file,js(rows))}
  const warned=new Set(p.sections.filter(s=>s.transcriptionWarning).map(s=>s.id))
  for(const r of rows){
   if(warned.has(r.section))r.transcriptionWarning=warning
   records.push(r)
   if(r.annotation)seen.add(r.id)
  }
  const counts=Object.fromEntries(groups(rows,r=>r.kind).map(([k,v])=>[k,v.length]))
  coverage.push({id:p.id,title:p.title,url:p.url,status:p.status,kind:p.kind,version:p.version,doi:p.doi,source:p.extraction,checksum:fingerprint,sections:p.sections.length,characters:p.sections.reduce((n,s)=>n+s.text.length,0),records:rows.length,counts,structures:[...new Set(rows.flatMap(r=>r.structures))],review:'Pending mathematical review',independentReview:'Pending',coverage:rows.length?'Extracted passages, boundaries and completeness require review':'Text indexed, no structured matches. Inspect manually.'})
 }
 for(const id of Object.keys(definitions))ensure(seen.has(id),'Annotation target missing '+id)
 console.log('Indexed',papers.length,'sources,',records.length,'records, reused',hits,'extractions.')
 const worksById=new Map(papers.map(p=>[p.id,p]))
 const decisions=json('content/research-editions/decisions.json')
 const {active:candidates,retired}=applyDecisions(discover(records,{strict:true}),decisions)
 const edges=[...links(records),...nativeLinks(papers,records),...candidates,...retired]
 const approvedFile='content/research-editions/relationships.json'
 if(fs.existsSync(approvedFile))edges.push(...json(approvedFile))
 validate(papers,records,edges)
 const recordMap=new Map(records.map(r=>[r.id,r]))
 const migrations=json('content/research-editions/record-aliases.json')
 unique(migrations.map(m=>m.previous),'retired record')
 const byWork={}
 for(const {previous,current,originalUrl,reason} of migrations){
   const live=recordMap.get(current)
   ensure(!recordMap.has(previous)&&live&&previous.startsWith(live.paper+':')&&reason&&
     // A duplicate in an archived PDF can point to the identical #page=N
     // URL as the retained source. Other moves must stay inside this work.
      (originalUrl===live.url||originalUrl.startsWith(worksById.get(live.paper).url+'/')||
       (originalUrl===worksById.get(live.paper).url&&live.url.startsWith(originalUrl+'#'))),'Invalid legacy locator '+previous)
   const aliases=byWork[live.paper]??={}
   aliases[previous]=current
 }
 for(const e of [...candidates,...retired]){
   for(const pin of e.evidence)if(pin.pdfSha256){
     const paper=worksById.get(pin.paper)
     ensure(pin.pdf===paper.pdfUrl&&pin.pdfSha256===(paper.pdfSha256||paper.sha256)
       &&digestBytes(fs.readFileSync('public'+pin.pdf))===pin.pdfSha256,'Review comparison PDF '+pin.id)
   }
 }
 const pinsFile='content/research-editions/annotation-sources.json'
 const pins=json(pinsFile)
 for(const id of Object.keys(definitions)){
   const record=recordMap.get(id)
   ensure(pins[id]?.digest===digest(record.text)&&pins[id]?.url===record.url&&pins[id]?.version===record.version,'Stale annotation. Review the passage and its source pin for '+id)
 }
 const relevant=new Map()
 for(const e of edges){
  for(const id of new Set([...e.sources,e.target].map(id=>recordMap.get(id).paper))){
   if(!relevant.has(id))relevant.set(id,[])
   relevant.get(id).push(e)
  }
 }
 // Keep the currently published export intact if validation or the lock fails.
 const files={},counts={},pending=new Map(),obsolete=[]
 const prior=fs.existsSync(base+'manifest.json')?json(base+'manifest.json'):null
 function output(name,value){
  const content=typeof value==='string'?value:js(value)
  ensure(/^[\w.\/-]+$/.test(name)&&!name.includes('..'),'Bad output path '+name)
  files[name]={bytes:Buffer.byteLength(content),sha256:digest(content)}
  const unchanged=fs.existsSync(base+name)&&fs.readFileSync(base+name,'utf8')===content
  if(mode==='validate'||mode==='verify')ensure(unchanged,'Outdated research resource '+name)
  else if(!unchanged)pending.set(name,Buffer.from(content))
  return prefix+name
 }
 function dataset(name,rows){
   counts[name]=rows.length
   const stream=rows.map(js).join('')
   output(name+'.jsonl',stream)
 }
 const locations=new Map(),works=[],chapters=[],facets={},byPaper=Object.groupBy(records,r=>r.paper)
 for(const p of papers){
  const {sections,dependencies,mathMacros,...meta}=p
  const all=byPaper[p.id]||[],local=relevant.get(p.id)||[]
  const parts=[],textParts=[]
  const sectionRows=sections.map(({blocks,anchors,labelLocations,evidence,grids,...s})=>({...s,paper:p.id,version:p.version,doi:p.doi}))
  for(const [i,chunk] of partitions(sectionRows).entries()){
   const path=output('text/'+p.id+'/'+i+'.json',chunk)
   textParts.push({path,sections:chunk.map(c=>c.id)})
   chapters.push(...chunk)
  }
  const summaries=[]
  for(const [i,chunk] of partitions(all).entries()){
   const path=output('records/'+p.id+'/'+i+'.json',chunk)
   parts.push(path)
   for(const row of chunk){
    const {id,kind,title,section,structures,status,url,page,pageSource}=row
    summaries.push({id,kind,title,section,structures,status,url,page,pageSource,part:i})
    for(const tag of structures){
      const index=facets[tag]??={}
      const entry=index[p.id]??={}
      entry[kind]=(entry[kind]||0)+1
    }
   }
  }
  const groups=partitions(local)
  relationParts(summaries,groups)
  const relations=groups.map((chunk,i)=>output('links/'+p.id+'/'+i+'.json',chunk))
  const textIndex=new Map(textParts.flatMap(t=>t.sections.map(s=>[s,t.path])))
  for(const r of summaries)locations.set(r.id,{record:parts[r.part],text:textIndex.get(r.section),relations:r.relations.map(i=>relations[i])})
  const info={...meta,recordCount:all.length,checksum:fingerprints[p.id],chapterCount:sections.length,linkCount:local.length,candidates:local.filter(r=>r.id.startsWith('discovery-')&&r.status==='proposed').length,structures:[...new Set(all.flatMap(r=>r.structures))],kinds:[...new Set(all.map(r=>r.kind))],index:prefix+'work/'+p.id+'.json'}
  const reading=readingIndex(p,all,local)
  if(reading)info.readingIndex=output('reading/'+p.id+'.json',reading)
  works.push(info)
  // Macro names can have different meanings in different works. Ship
  // definitions with the selected work, outside the global catalogue.
  output('work/'+p.id+'.json',{...info,parts,textParts,relations,mathMacros,aliases:byWork[p.id],records:summaries,chapters:sectionRows.map(({title,url,id,page})=>({title,url,id,page}))})
  const cov=coverage.find(c=>c.id===p.id)
  const evidenceFile=p.extraction==='pdf-math-transcription'?audit+p.id+'/pdf-comparison.json':p.extraction==='pdf-transcript'?audit+p.id+'/source-map.json':audit+'editorial-audit-'+p.id+'.json'
  if(fs.existsSync(evidenceFile)){
    const auditData=json(evidenceFile)
    ensure((auditData.pdfSHA256||auditData.sha256)===p.sha256&&!auditData.issues?.length&&auditData.chapters.length===sections.length,'Stale or incomplete reading audit '+p.id)
    const isGzAudit=auditData.storageMode==='gz'
    for(const [i,chapter] of sections.entries()){
      const evidence=auditData.chapters[i],stem='content/research-editions/'+p.id+'/'+chapter.id
      ensure(evidence.url===chapter.url,'Review changed chapter URL '+chapter.url)
      if(isGzAudit){
        const gzBytes=fs.readFileSync(stem+'.html.gz')
        if(evidence.htmlGzSHA256)ensure(digestBytes(gzBytes)===evidence.htmlGzSHA256,'Review changed chapter gz HTML '+chapter.url)
        if(evidence.htmlSHA256)ensure(digest(zlib.gunzipSync(gzBytes).toString('utf8'))===evidence.htmlSHA256,'Review changed chapter HTML '+chapter.url)
        if(evidence.txtGzSHA256){
          const txtGzBytes=fs.readFileSync('content/research-editions/'+p.id+'/text/'+chapter.id+'.txt.gz')
          ensure(digestBytes(txtGzBytes)===evidence.txtGzSHA256,'Review changed chapter gz text '+chapter.url)
        }
      }else{
        ensure(digest(read(stem+'.html'))===(evidence.htmlSHA256||evidence.sha256),'Review changed chapter HTML '+chapter.url)
        if(evidence.markdownSHA256)ensure(digest(read(stem+'.md'))===evidence.markdownSHA256,'Review changed chapter text '+chapter.url)
      }
    }
    cov.independentReview=(p.extraction==='pdf-math-transcription'?'Website PDF transcription and chapter digest comparison. No independent mathematical review. ':p.extraction==='pdf-transcript'?'PDF page, glyph, transcript and anchor comparison. Positional notation remains provisional. ':'Author TeX and rendered source comparison. ')+'See '+evidenceFile+'. Mathematical validity outside this check.'
  }
  cov.sourceAvailability=p.coverageNote?'Partial indexed public text':'Indexed public text'
  if(p.coverageNote){
    cov.coverageNote=p.coverageNote
    cov.compiledChapters=p.compiledChapterCount
    cov.totalChapters=p.totalChapterCount
  }
  cov.publicationDate=p.publicationDate||(p.dateKind==='web-edition'?null:p.date)||null
  if(p.dateKind==='web-edition')cov.webEditionDate=p.date
  cov.provenanceWarning=p.pdfComparison?.startsWith('Site edition')?p.pdfComparison:undefined
  Object.assign(cov,{recordIndex:info.index,relations:local.length,candidates:info.candidates,comparison:p.status==='current'?'Considered for matching':'Archive, excluded from active matching'})
 }
 dataset('papers',works)
 dataset('migrations',migrations.map(m=>({id:m.previous,...m,url:recordMap.get(m.current).url})))
 dataset('corpus',chapters)
 dataset('structures',Object.entries(taxonomy).map(([id,description])=>({id,description,index:output('structure/'+id+'.json',facets[id]||{})})))
 for(const [kind,rows] of groups(records,r=>r.kind))dataset(lists[kind]||kind+'s',rows)
 dataset('results',records.filter(r=>scientific.has(r.kind)))
 dataset('connections',edges.filter(e=>!e.id.startsWith('discovery-')||e.status!=='proposed'))
 dataset('discoveries',candidates)
 dataset('translations',candidates.filter(c=>c.translation))
 dataset('source-readout',records.filter(r=>r.annotation?.shadow).concat(candidates.filter(c=>c.shadow)))
 output('discoveries.json',candidates)
 output('catalog.json',{works,taxonomy,counts})
 const trails=publishTrails({works:worksById,records:recordMap,edges,candidates,locations,guides,
   views:json('src/app/arithmetic/observatory/views.json'),output})
 const lock={schema:1,signature,fingerprints,annotations:digest(definitions),decisions:digest(decisions),graph:digest(edges),files:digest(files)}
 const gate=audit+'research-lock.json'
 const old=fs.existsSync(gate)?json(gate):null
 if(mode!=='update')ensure(same(old,lock),'Research inputs changed. Review sources, then run npm run research:update and npm run research:verify.')
 const latestPublication=works.filter(p=>p.dateKind!=='web-edition').map(p=>p.date).filter(Boolean).sort().at(-1)
 const latestWebEdition=works.filter(p=>p.dateKind==='web-edition').map(p=>p.date).filter(Boolean).sort().at(-1)
 const manifest={format:'EverythingEquation research graph',schema:1,revision:digest(lock),latestPublication,latestWebEdition,guide:'/llms-full.txt',trails,illustrations:prefix+'illustrations.json',scope:'Machine extraction, not formal verification. Consult the cited edition. Exclude proposed links from established premises.',counts,files}
 const final=js(manifest)
 // Only retire previously generated resources with the original checksum.
 // An unexpected file under the export directory always requires inspection.
 if(fs.existsSync(base))for(const file of fs.readdirSync(base,{recursive:true,withFileTypes:true})){
   if(file.isDirectory())continue
   const absolute=path.resolve(file.parentPath,file.name)
   const name=path.relative(path.resolve(base),absolute).replaceAll('\\','/')
   ensure(file.isFile()&&!name.startsWith('..'),'Unsafe export '+name)
   if(name==='manifest.json'||Object.hasOwn(files,name))continue
   ensure(mode==='update'&&prior?.files[name]?.sha256===digest(read(absolute)),'Untracked or stale export '+name)
   obsolete.push(absolute)
 }
 if(['verify','validate'].includes(mode)){
   ensure(read(base+'manifest.json')===final,'Stale manifest')
   ensure(read(audit+'coverage.json')===js(coverage),'Stale coverage')
 }else{
   for(const [file,bytes] of pending){
     fs.mkdirSync(path.dirname(base+file),{recursive:true})
     fs.writeFileSync(base+file,bytes)
   }
   for(const file of obsolete)fs.unlinkSync(file)
   if(old&&!same(old,lock))write(audit+'revisions/'+digest(old)+'.json',js(old))
   write(audit+'coverage.json',js(coverage))
   write(base+'manifest.json',final)
   write(gate,js(lock))
 }
 console.log(counts, Object.keys(files).length,'files, revision',manifest.revision)
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)generate(process.argv[2]||'verify')
