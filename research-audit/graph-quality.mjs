// Read-only check of the static export. No imports from the generator.
// Run from the site root with node research-audit/graph-quality.mjs
import {createHash} from 'node:crypto'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'

const root=fileURLToPath(new URL('../',import.meta.url))
const data=join(root,'public','research-data')
const read=file=>readFileSync(join(data,file))
const sha=x=>createHash('sha256').update(x).digest('hex')
const manifest=JSON.parse(read('manifest.json'))
const failures=[]
function check(value,context){if(!value)failures.push(context)}
function unique(rows,field){
  const keys=rows.map(field)
  return new Set(keys).size===keys.length
}
function tally(rows,field){
  const o={}
  for(const r of rows){const k=field(r);o[k]=(o[k]??0)+1}
  return o
}
function lines(name){
  const rows=read(name+'.jsonl').toString('utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
  check(rows.length===manifest.counts[name],'row count '+name)
  check(unique(rows,t=>name==='corpus'?t.paper+':'+t.id:t.id),'duplicate id '+name)
  return rows
}
for(const [file,entry] of Object.entries(manifest.files)){
  if(file.split(/[\\/]/).includes('..')||!/^[a-zA-Z0-9./_-]+$/.test(file))throw Error('Invalid manifest path')
  const bytes=read(file)
  check(bytes.length===entry.bytes&&sha(bytes)===entry.sha256,'checksum '+file)
}
const papers=lines('papers'),pub=new Map(papers.map(x=>[x.id,x]))
const aggregate=['papers','corpus','structures','results','connections','discoveries','translations','source-readout','migrations']
const records=Object.keys(manifest.counts).filter(k=>!aggregate.includes(k)).flatMap(lines)
const byId=new Map(records.map(r=>[r.id,r]))
const migrations=lines('migrations')
for(const {id,previous,current,url,originalUrl,reason} of migrations){
  const row=byId.get(current)
  check(id===previous&&!byId.has(id)&&row?.url===url&&id.startsWith(row?.paper+':')&&reason&&originalUrl,'invalid migration '+id)
}
const corpus=lines('corpus'),sections=new Set(corpus.map(x=>x.paper+':'+x.id))
const pdfOrigins=new Set(['pdf-text','vector-transcript','pdf-transcript','pdf-math-transcription'])
const pdfSections=new Set()
const results=lines('results'),connections=lines('connections'),discoveries=lines('discoveries')
for(const key of ['structures','translations','source-readout'])lines(key)
check(byId.size===records.length,'duplicate record across files')
check(unique(papers.filter(x=>x.doi),x=>x.doi.toLowerCase()),'duplicate primary DOI')
const byPaper=tally(records,r=>r.paper)
for(const p of papers){
  check(byPaper[p.id]===p.recordCount,'record count '+p.id)
  if(pdfOrigins.has(p.extraction))check(p.transcriptionWarning,'PDF warning '+p.id)
  const seen=new Set([p.id])
  let n=p
  while(n.supersededBy){
    const next=pub.get(n.supersededBy)
    if(!next||seen.has(next.id)){failures.push('supersession chain '+p.id);break}
    seen.add(next.id)
    n=next
  }
}
for(const s of corpus){
  const p=pub.get(s.paper)
  check(p&&s.doi===p.doi&&s.version===p.version,'corpus identity '+s.paper+':'+s.id)
  if(pdfOrigins.has(s.extraction||p?.extraction)){
    pdfSections.add(s.paper+':'+s.id)
    check(s.transcriptionWarning,'PDF warning '+s.paper+':'+s.id)
  }
  check(!/\uFFFD|[A-Za-z]:\\Users\\|AGENTS\.md|[\\/]research-audit[\\/]/i.test(s.text),'character or path '+s.paper+':'+s.id)
}
const chapters=new Map()
let checkedAnchors=0
const positions=new Set()
for(const r of records){
  const p=pub.get(r.paper)
  if(r.origin==='pdf-transcript'&&r.kind!=='equation')positions.add([r.paper,r.section,r.offset].join(':'))
  if(pdfSections.has(r.paper+':'+r.section))check(r.transcriptionWarning,'PDF warning '+r.id)
  check(p&&r.publicationStatus===p.status&&r.version===(p.version||p.doi||p.date||null),'publication identity '+r.id)
  check(r.url&&sections.has(r.paper+':'+r.section),'source section '+r.id)
  if(r.parent)check(byId.has(r.parent),'parent '+r.id)
  if(r.proofTarget)check(byId.has(r.paper+':'+r.proofTarget),'proof target '+r.id)
  const m=r.url.match(/^\/research\/([\w-]+)\/([\w-]+)(?:#(.+))?$/)
  if(m){
    const path=join(root,'content','research-editions',m[1],m[2]+'.html')
    if(!chapters.has(path)){
      const html=existsSync(path)?readFileSync(path,'utf8'):gunzipSync(readFileSync(path+'.gz')).toString('utf8')
      chapters.set(path,new Set([...html.matchAll(/\bid\s*=\s*"([^"]+)"/g)].map(x=>x[1])))
    }
    if(m[3]){
      checkedAnchors++
      check(chapters.get(path).has(m[3]),'edition anchor '+r.id)
    }
  }
}
let locatedStatements=0
for(const s of corpus)for(const offset of s.statementOffsets??[]){
  const found=[0,-1,1,-2,2,-3,3].some(d=>positions.has([s.paper,s.id,offset+d].join(':')))
  check(found,'missing PDF statement '+s.paper+':'+s.id+' @ '+offset)
  if(found)locatedStatements++
}
for(const r of results)check(byId.get(r.id)?.text===r.text,'result mirror '+r.id)
const endpoints=e=>[...e.sources,e.target]
const archival=e=>endpoints(e).some(id=>byId.get(id)?.publicationStatus!=='current')
const byEndpoint=new Map()
const allEdges=new Map([...connections,...discoveries].map(e=>[e.id,e]))
const localSections=new Map(corpus.map(s=>[s.paper+':'+s.id,s]))
for(const e of [...connections,...discoveries]){
  check(e.reason&&e.status,'undocumented edge '+e.id)
  for(const id of endpoints(e)){
    const r=byId.get(id),v=e.evidence.find(x=>x.id===id)
    check(r&&v&&v.url===r.url&&v.version===r.version&&v.digest===sha(r.text),'evidence '+e.id+' '+id)
    if(r&&v?.sourceDigest)check(v.sourceDigest===sha(JSON.stringify([r.text,r.title,r.url,r.version,r.status,r.logic,r.annotation])),'source digest '+e.id)
    if(!r)continue
    if(!byEndpoint.has(r.paper))byEndpoint.set(r.paper,new Set())
    byEndpoint.get(r.paper).add(e.id)
  }
}
// Targeted retrieval should return the same evidence as the complete dump,
// including a cross-paper proposal when starting at either endpoint.
function fragment(url){
  const file=url.replace(/^\/research-data\//,'')
  if(!Object.hasOwn(manifest.files,file))throw Error('Unlisted fragment '+url)
  return JSON.parse(read(file))
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
for(const p of papers){
  const work=fragment(p.index)
  check(work.id===p.id&&work.checksum===p.checksum,'work identity '+p.id)
  const aliasMap=Object.fromEntries(migrations.filter(m=>m.id.startsWith(p.id+':')).map(m=>[m.previous,m.current]))
  check(same(aliasMap,work.aliases||{}),'work aliases '+p.id)
  const rs=work.parts.flatMap(fragment)
  check(rs.length===p.recordCount&&unique(rs,r=>r.id)&&rs.every(r=>r.paper===p.id&&same(r,byId.get(r.id))),'record fragments '+p.id)
  const ss=work.textParts.flatMap(t=>fragment(t.path))
  check(ss.length===p.chapterCount&&unique(ss,s=>s.id)&&ss.every(s=>s.paper===p.id&&same(s,localSections.get(p.id+':'+s.id))),'text fragments '+p.id)
  const es=work.relations.flatMap(fragment),expected=byEndpoint.get(p.id)??new Set()
  check(es.length===expected.size&&unique(es,e=>e.id)&&es.every(e=>expected.has(e.id)&&same(e,allEdges.get(e.id))),'link fragments '+p.id)
}
const byLabel=tally(results.filter(r=>r.number),r=>[r.paper,r.kind,r.number].join(':'))
const repeated=new Set(Object.keys(byLabel).filter(k=>byLabel[k]>1))
const sample=rows=>({count:rows.length,examples:rows.slice(0,4).map(r=>r.id)})
const proofRows=records.filter(t=>t.kind==='proof')
const cited=records.filter(r=>r.cites)
for(const entry of cited){
  const {id,doi,exact,localIdentifier,title}=entry.cites
  const to=byId.get(id),meta=pub.get(to?.paper)
  check(to?.kind==='publication'&&meta?.title===title&&to.identifier===localIdentifier&&entry.text.includes(doi)
    &&(exact?doi===meta?.doi:localIdentifier===meta?.identifier&&doi!==meta?.doi),'citation identity '+entry.id)
  check(connections.some(e=>e.target===id&&e.sources.includes(entry.id)&&e.type===(exact?'cites-publication':'same-title')
    &&e.status===(exact?'source-reference':'provenance')),'missing publication edge '+entry.id)
}
const mentions=records.filter(t=>t.origin==='passage-match')
const bibliography=t=>/^(?:\d+-)?(?:references|bibliography)$/i.test(t.section)||/^\[\d+\]\s/.test(t.text)
const settled=t=>/\b(?:not the solution of an open problem|open (?:question|problem)s?\s+(?:(?:is|are|has been|was|were) )?(?:resolved|closed|settled|solved))\b/i.test(t.text)
const report={
  revision:manifest.revision,files:Object.keys(manifest.files).length,
  migratedIds:migrations.length,localReferences:tally(cited,r=>r.cites.exact?'doi':'sameTitle'),
  sources:tally(papers,p=>p.status),primaryDOIs:papers.filter(p=>p.doi).length,
  licenses:papers.filter(p=>p.license).length,sitePDFs:tally(papers.filter(p=>p.pdfComparison),p=>p.pdfComparison),
  corpus:corpus.length,records:records.length,results:results.length,resultScope:tally(results,r=>r.scope),
  pdfWarnings:{sources:papers.filter(p=>p.transcriptionWarning).length,sections:pdfSections.size,records:records.filter(r=>r.transcriptionWarning).length},
  editionChaptersChecked:chapters.size,editionRecordAnchorsChecked:checkedAnchors,locatedStatements,
  connections:tally(connections,e=>e.status),nonCurrentConnections:tally(connections.filter(archival),e=>e.status),
  discoveries:tally(discoveries,e=>e.status),nonCurrentDiscoveries:sample(discoveries.filter(archival)),
  proofRows:proofRows.length,proofTargets:proofRows.filter(r=>r.proofTarget).length,
  newProofsWithoutTarget:sample(proofRows.filter(r=>!r.proofTarget&&['author-tex','pdf-transcript','pdf-math-transcription'].includes(r.origin))),
  headingOnly:sample(results.filter(r=>/^(?:Theorem|Proposition|Corollary|Lemma|Claim)\s+[A-Z\d.]+\.?$/i.test(r.text))),
  partialNumbers:sample(results.filter(r=>r.number&&r.title.toLowerCase().startsWith(r.kind+' '+r.number)&&/^\.\d/.test(r.title.slice(r.kind.length+1+r.number.length)))),
  repeatedLabels:repeated.size,repeatedOrigins:tally([...repeated],id=>byId.get(id)?.origin),
  bibliographyMatches:sample(mentions.filter(bibliography)),
  possibleClosedProblems:sample(mentions.filter(r=>r.kind==='problem'&&settled(r))),
  controlPictures:tally(results.filter(r=>/[\u2400-\u2426]/u.test(r.text)),r=>r.paper),
  suspectedFractionErrors:sample(results.filter(r=>r.origin==='pdf-transcript'&&/\u221a\^\{[^}]*\}_\{/.test(r.text))),
  failures:failures.length,examples:failures.slice(0,8)
}
console.log(JSON.stringify(report,null,2))
if(failures.length)process.exitCode=1
