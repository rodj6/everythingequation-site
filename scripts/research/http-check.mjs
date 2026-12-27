/** Against the local production server only, no client-side JS or redirects. */
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local builds only')
const errors=[],requests=[]
async function inspect(url,status=200,sha256){
 const r=await fetch(base+url,{redirect:'manual'})
 const data=Buffer.from(await r.arrayBuffer())
 const res={url,status:r.status,bytes:data.byteLength,type:r.headers.get('content-type')}
 requests.push(res)
 if(!data.length||r.status!==status)errors.push([url,r.status,status])
 if(sha256&&sha256!==createHash('sha256').update(data).digest('hex'))errors.push([url,'Incorrect digest'])
 return data
}
const json=async url=>JSON.parse(await inspect(url))
const graph=await json('/graph.json')
const manifest=await json(new URL(graph.mathematics.manifest).pathname)
const prefix='/research-data/'
const load=name=>inspect(prefix+name,200,manifest.files[name].sha256)
for(const url of ['/llms.txt','/llms-full.txt','/research-schema.json','/discovery','/atlas','/papers','/articles','/research-map','/sitemap.xml','/feed.xml','/arithmetic','/arithmetic-preview.png','/reflective','/reflective-preview.png'])await inspect(url)
// The exhibition must arrive exactly as it was built, with its text edition and index.
const exhibition=JSON.parse(fs.readFileSync('content/exhibitions/absolute-shtuka/edition.json'))
await inspect('/arithmetic/absolute-shtuka',200,exhibition.sha256)
const exhibits=await json('/arithmetic/absolute-shtuka/manifest.json')
if(exhibits.sha256!==exhibition.sha256||exhibits.references.length!==141||exhibits.records.flatMap(r=>r.sections).length!==153)errors.push(['Absolute Shtuka','Incomplete index'])
for(const url of [exhibits.text,exhibits.sources,...exhibits.records.map(r=>r.url)])await inspect(new URL(url).pathname)
for(const url of ['/AGENTS.md','/START_HERE_AI.md','/research-audit/LEDGER.md','/research-audit/arithmetic-publications.md','/research-audit/reflective/LEDGER.md','/research-audit/reflective-mathematics/pdf-comparison.json','/scripts/research/pdfmath/build.py','/content/research-editions/catalog.json','/content/exhibitions/absolute-shtuka/index.html','/scripts/research/build.mjs','/.env','/.git/config','/tmp/first-build.log'])await inspect(url,404)
for(const p of JSON.parse(fs.readFileSync('content/research-editions/catalog.json'))){
 await inspect('/papers/'+p.id)
 if(p.observatory){
  await inspect(p.observatory.feature)
  await inspect('/arithmetic/observatory/'+p.observatory.instrument)
 }
 await inspect('/research/'+p.id)
 await inspect(p.pdf,200,p.sha256)
 if(p.tex){
  const crossrefPath='research-audit/sources/'+p.id+'/crossrefs.json'
  const auxPath='research-audit/'+p.id+'/aux-map.json'
  const meta=fs.existsSync(crossrefPath)?JSON.parse(fs.readFileSync(crossrefPath)):JSON.parse(fs.readFileSync(auxPath))
  await inspect(p.tex,200,meta.texSha256||meta.sourceSha256)
 }
 if(p.reproducibilityZip)await inspect(p.reproducibilityZip,200)
 const index=JSON.parse(await load('work/'+p.id+'.json'))
 if(!index.parts.length||!index.textParts.length||!index.relations.length)errors.push([p.id,'Missing links'])
 for(const part of [index.parts[0],index.relations[0],index.textParts[0].path])JSON.parse(await load(part.slice(prefix.length)))
 const second=index.chapters[1]
 const rendered=await inspect(second.url)
 if(!rendered.includes('<h1')||!rendered.includes('ed-reader'))errors.push([index.id,'Missing reader',second.url])
 if(second.id==='contents'){
  const links=[...rendered.toString('utf8').matchAll(/<a href="(\/research\/[^"]+)"/g)].map(m=>m[1].split('#')[0])
  if(!rendered.includes('ed-toc')||!index.chapters.filter(c=>/^section-\d+$/.test(c.id)).every(c=>links.includes(c.url)))
    errors.push([index.id,'Incomplete table of contents',second.url])
 }
 const chapter=index.chapters.find(c=>c.id==='section-1')||second
 const maths=chapter===second?rendered:await inspect(chapter.url)
 if(!maths.includes('<h1')||(!maths.includes('<math')&&!maths.includes('rh-prose')))errors.push([index.id,'No native text',chapter.url])
 if(p.extraction==='pdf-math-transcription'){
  const md=p.pdf.replace(/paper\.pdf$/, 'article.md')
  if(md===p.pdf)throw Error('Missing Markdown route '+p.id)
  const sha=createHash('sha256').update(fs.readFileSync('public'+md)).digest('hex')
  await inspect(md,200,sha)
 }
}
for(const file of Object.keys(manifest.files).filter(f=>f.endsWith('.jsonl')||f==='catalog.json'||f==='discoveries.json'))await load(file)
const report={revision:manifest.revision,requests,errors}
fs.writeFileSync('research-audit/http.json',JSON.stringify(report,null,2)+'\n')
console.log(requests.length,'requests',errors.length,'errors',errors.slice(0,15))
if(errors.length)process.exitCode=1
