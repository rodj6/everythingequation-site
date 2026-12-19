/** Offline checks. Use --catalog-only during conversion or --source before the production build. */
import fs from 'node:fs'
import zlib from 'node:zlib'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {parse,parseFragment} from 'parse5'
import yaml from 'js-yaml'
import katex from 'katex'

const UNMINTED_DOIS=['10.5281/zenodo.25318869']
const source=process.argv.includes('--source'), catalogOnly=process.argv.includes('--catalog-only')
const http=process.argv.includes('--http')
const localOrigin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(localOrigin))throw Error('Local server required')
const read=file=>fs.readFileSync(file,'utf8')
const json=file=>JSON.parse(read(file))
function assertNoUnmintedDois(text,context){
 for(const forbidden of UNMINTED_DOIS)assert.ok(!text.includes(forbidden),context+' contains unminted DOI '+forbidden)
}
assertNoUnmintedDois(read('research-audit/arithmetic-publications.json'),'arithmetic-publications.json')
assertNoUnmintedDois(read('content/research-editions/catalog.json'),'catalog.json')
assertNoUnmintedDois(read('content/papers.yaml'),'papers.yaml')
assertNoUnmintedDois(read('src/app/arithmetic/abstracts.json'),'abstracts.json')
assertNoUnmintedDois(read('public/llms-full.txt'),'llms-full.txt')
const evidence=json('research-audit/arithmetic-publications.json')
const pubs=json('content/research-editions/catalog.json')
const abstracts=json('src/app/arithmetic/abstracts.json')
const registry=yaml.load(read('content/papers.yaml')).papers
const atlas=yaml.load(read('content/atlas/research.yaml')).entries
const report={sourceChecked:evidence.checked,publications:[],pages:0,chapters:0,citationMetadata:0,readerLinks:0,vectorLinks:0,notationFiles:0,figureFiles:0,structuredArticles:0,atlasEquations:0,abstractFormulas:0}
report.dynamicCitations={checked:[],pending:[]}
const base=process.env.NEXT_PUBLIC_SITE_URL||'https://everythingequation.com'
const built='.next/server/app'
const readerAnchors=new Map(),vectorAnchors=new Map(),figureAssets=new Set(),links=[]
const privateMarker=/(?:[a-z]:\\Users\\|(?:^|[\s"'(>])\/home\/[^/ ]+\/|BEGIN (?:RSA |EC )?PRIVATE KEY|START_HERE_AI\.md|AGENTS\.md|\.env\.local|research-audit\/)/i
const attrs=n=>Object.fromEntries(n.attrs.map(a=>[a.name,a.value]))
function walk(n,visit){
 if(n.tagName)visit(n,attrs(n))
 for(const child of n.childNodes||[])walk(child,visit)
}
function safe(url,from) {
 assert.ok(!privateMarker.test(url),from+' private target')
 const u=new URL(url,base+from)
 assert.ok(['https:','http:','mailto:'].includes(u.protocol),from+' unsafe URL '+url)
 return u
}
function reader(route,html){
 const ids=new Set()
 assert.ok(!privateMarker.test(html),route+' contains private material')
 assertNoUnmintedDois(html,route)
 walk(parseFragment(html),(n,a)=>{
  assert.ok(!['script','iframe','object','embed','base','foreignObject','link','form','meta','style'].includes(n.tagName),route+' '+n.tagName)
  assert.ok(!Object.keys(a).some(k=>/^on/i.test(k)),route+' event attribute')
  if(a.id){assert.ok(!ids.has(a.id),route+' duplicate '+a.id);ids.add(a.id)}
  for(const key of ['href','src']){
   if(!a[key])continue
   const u=safe(a[key],route)
   if(n.tagName==='use'){
    assert.ok(u.origin===base&&/^\/publications\/research-editions\/[a-z-]+\/notation\/[a-z0-9.-]+\.svg$/.test(u.pathname),route+' vector '+a[key])
    if(!vectorAnchors.has(u.pathname)){
     const svg=read('public'+u.pathname)
     assert.ok(!privateMarker.test(svg)&&!/<(?:script|foreignObject)\b|\bon[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)/i.test(svg),'Unexpected vector content '+u.pathname)
     const targets=new Set([...svg.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]))
     for(const ref of svg.matchAll(/(?:xlink:)?href=["']#([^"']+)["']/g))assert.ok(targets.has(ref[1]),u.pathname+' '+ref[1])
     vectorAnchors.set(u.pathname,targets)
    }
    assert.ok(vectorAnchors.get(u.pathname).has(u.hash.slice(1)),route+' missing symbol '+a[key])
    report.vectorLinks++
   }else if(n.tagName==='img'&&u.origin===base&&u.pathname.endsWith('.svg')){
    assert.ok(/^\/publications\/research-editions\/[a-z0-9-]+\/figures\/[a-z0-9.-]+\.svg$/.test(u.pathname),route+' figure '+a[key])
    if(!figureAssets.has(u.pathname)){
     const svg=read('public'+u.pathname)
     assert.ok(!privateMarker.test(svg)&&!/<(?:script|foreignObject)\b|\bon[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)/i.test(svg),'Unexpected figure SVG content '+u.pathname)
     figureAssets.add(u.pathname)
    }
    assert.ok(typeof a.alt==='string'&&a.alt.trim().length>0,route+' missing figure alt '+a[key])
    report.readerLinks++
   }else{
    if(u.origin===base)links.push([route,u])
    report.readerLinks++
   }
  }
 })
 readerAnchors.set(route,ids)
 report.chapters++
}
function inspect(route,html=read(built+route+'.html'),dynamic=false){
 assert.ok(!privateMarker.test(html),route+' contains private material')
 assertNoUnmintedDois(html,route)
 const tags={},data=[],hrefs=new Set()
 // The dynamic article can be several MB. Its metadata lives entirely
 // in the head. The full response is scanned above and the programme
 // link in the body is verified separately below.
 const markup=dynamic?html.slice(0,html.indexOf('</head>')+7):html
 if(dynamic){
  assert.ok(markup.endsWith('</head>'),route+' incomplete head')
  assert.ok(/<a\b[^>]*\bhref="\/arithmetic"/.test(html),route+' programme')
  hrefs.add('/arithmetic')
 }
 walk(parse(markup),(n,a)=>{
  if(n.tagName==='meta')tags[a.name||a.property]=a.content
  if(n.tagName==='link'&&a.rel==='canonical')tags.canonical=a.href
  if(n.tagName==='script'&&a.type==='application/ld+json')data.push(JSON.parse(n.childNodes.map(c=>c.value).join('')))
  if(n.tagName==='a'&&a.href)hrefs.add(a.href)
 })
 for(const tag of ['description','og:title','og:description'])assert.ok(tags[tag],route+' '+tag)
 for(const key of ['canonical','og:url'])assert.equal(tags[key],base+route,route+' '+key)
 assert.equal(tags['og:image'],base+'/arithmetic-preview.png',route+' preview')
 report.pages++
 return {tags,data,hrefs}
}
function article(p,obj){
 assert.equal(obj?.['@type'],'ScholarlyArticle',p.id+' publication schema')
 assert.equal(obj['@id'],base+'/papers/'+p.id+'#publication')
 assert.equal(obj.isPartOf['@id'],base+'/arithmetic#programme')
 assert.equal(obj.author.name,p.author)
 assert.equal(obj.creditText,p.credit)
 assert.equal(obj.license,'https://creativecommons.org/licenses/by/4.0/')
 assert.equal(obj.genre,'Research preprint')
 assert.equal(obj.abstract,abstracts[p.id])
 assert.equal(obj.name,p.title)
 const expectedIdentifier=p.doi??p.identifier??p.recordUrl
 assert.equal(obj.identifier,expectedIdentifier)
 const expectedPublisher=p.publisher?.name??(p.recordUrl.includes('hexagon')?'Hexagon':'Zenodo')
 assert.equal(obj.publisher?.name,expectedPublisher)
 if(p.doi){
  assert.ok(obj.sameAs.includes('https://doi.org/'+p.doi),p.id+' sameAs DOI')
 }else{
  assert.ok(!obj.sameAs.some(u=>u.includes('doi.org/')),p.id+' non-DOI must not emit doi.org in sameAs')
 }
 assert.ok(obj.sameAs.includes(p.recordUrl),p.id+' sameAs recordUrl')
 assert.equal(obj.datePublished,p.date)
 assert.ok(obj.encoding.some(x=>x.contentUrl===base+p.pdf))
 report.structuredArticles++
}

const feature=source||catalogOnly?null:inspect('/arithmetic')
if(feature){
 const png=fs.readFileSync('public/arithmetic-preview.png')
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1200,630])
}
assert.equal(evidence.works.length,6)
assert.deepEqual(evidence.works.map(p=>p.id).sort(),Object.keys(abstracts).sort())
for(const expected of evidence.works){
 const {id}=expected
 const p=pubs.find(x=>x.id===id)
 assert.ok(p)
 for(const [key,value] of Object.entries(expected))if(Object.hasOwn(p,key))assert.deepEqual(p[key],value,id+' '+key)
 const buf=fs.readFileSync('public'+p.pdf)
 assert.equal(buf.length,expected.bytes)
 assert.equal(createHash('sha256').update(buf).digest('hex'),expected.sha256)
 if(expected.depositMd5)assert.equal(createHash('md5').update(buf).digest('hex'),expected.depositMd5)
 if(expected.sourceZipSha256){
  assert.equal(p.tex,expected.tex)
  const sbuf=fs.readFileSync('public'+p.tex)
  assert.equal(createHash('sha256').update(sbuf).digest('hex'),expected.sourceZipSha256,id+' sourceZipSha256')
 }
 if(expected.reproducibilityZipSha256){
  assert.equal(p.reproducibilityZip,expected.reproducibilityZip)
  const rbuf=fs.readFileSync('public'+p.reproducibilityZip)
  assert.equal(createHash('sha256').update(rbuf).digest('hex'),expected.reproducibilityZipSha256,id+' reproducibilityZipSha256')
 }
 const paper=registry.find(x=>x.slug===id)
 assert.equal(paper.id,'paper:edition:'+id)
 assert.equal(paper.visibility,'public')
 assert.equal(paper.webUrl,'/research/'+id)
 assert.equal(paper.title,p.title)
 assert.equal(paper.pdfUrl,p.pdf)
 assert.equal(paper.texUrl??null,p.tex??null)
 assert.equal(paper.reproducibilityZipUrl??null,p.reproducibilityZip??null)
 assert.equal(paper.date,p.date)
 assert.equal(paper.doi??null,p.doi??null)
 if(paper.zenodo!=null){
  assert.equal(p.recordUrl,'https://zenodo.org/records/'+paper.zenodo)
 }else{
  assert.equal(p.recordUrl,paper.recordUrl)
 }
 if(p.doi){
  assert.equal(registry.filter(x=>x.doi===p.doi).length,1)
 }
 const node=atlas.find(x=>x.paper===id)
 assert.equal(node.label,p.headline)
 for(const edge of node.relations)assert.ok(atlas.some(x=>x.id===edge.to),edge.to)
 assert.ok(node.read.some(x=>x.href==='/arithmetic'))
 assert.ok(abstracts[id].length>500)
 for(const x of node.equations){katex.renderToString(x.tex,{throwOnError:true});report.atlasEquations++}
 for(const m of abstracts[id].matchAll(/\$([^$]+)\$/g)){katex.renderToString(m[1],{throwOnError:true});report.abstractFormulas++}
 report.publications.push({id,doi:p.doi??null,identifier:p.identifier??p.doi??p.recordUrl,publisher:p.publisher?.name??(p.recordUrl.includes('hexagon')?'Hexagon':'Zenodo'),extraction:p.extraction||(p.tex?'author-tex':'pdf-transcript'),pages:p.pages,sha256:p.sha256})
 if(catalogOnly)continue
 const folder='content/research-editions/'+id+'/'
 const chapters=json(folder+'chapters.json')
 const isGzEdition=chapters.some(c=>typeof c.compiled==='boolean')
 for(const c of chapters){
  const html=isGzEdition
   ? zlib.gunzipSync(fs.readFileSync(folder+c.slug+'.html.gz')).toString('utf8')
   : read(folder+c.slug+'.html')
  reader(paper.webUrl+'/'+c.slug,html)
 }
 for(const l of [...node.read.map(x=>x.href),...p.related.map(x=>x.url)])links.push([id,safe(l,paper.webUrl)])
 if(source)continue
 const workText=read('public/research-data/work/'+id+'.json')
 assertNoUnmintedDois(workText,'work/'+id+'.json')
 const work=JSON.parse(workText)
 for(const key of ['title','author','date','license','sha256','credit','recordUrl','keywords'])assert.deepEqual(work[key],p[key],id+' '+key)
 assert.equal(work.doi??null,p.doi??null,id+' doi')
 assert.equal(work.conceptDoi??null,p.conceptDoi??null,id+' conceptDoi')
 assert.equal(work.programme,'/arithmetic')
 assert.equal(work.chapterCount,chapters.length)
 assert.ok(work.recordCount>0&&work.linkCount>0)
 const records=feature.data.flatMap(d=>d['@graph']||[d]).flatMap(d=>d.hasPart||[]).filter(d=>d['@id']===base+'/papers/'+id+'#publication')
 assert.ok(records.length>0,id+' missing from feature structured data')
 article(p,records[0])
 for(const link of [paper.webUrl,p.pdf,p.tex,p.reproducibilityZip,...(p.doi?['https://doi.org/'+p.doi]:[]),p.recordUrl].filter(Boolean))assert.ok(feature.hrefs.has(link),id+' missing feature link '+link)
 if(isGzEdition)assert.ok(chapters.every(c=>c.compiled===true),id+' dynamic gz chapters must all be compiled')
 for(const route of ['/papers/'+id,paper.webUrl,...chapters.map(c=>paper.webUrl+'/'+c.slug)]){
  const dynamic=isGzEdition&&route.startsWith(paper.webUrl+'/')
  if(dynamic&&!http){
   report.dynamicCitations.pending.push(route)
   continue
  }
  let html
  if(dynamic){
   const response=await fetch(localOrigin+route,{redirect:'error'})
   assert.equal(response.status,200,route)
   html=await response.text()
   assert.ok(html.trimEnd().endsWith('</html>'),route+' truncated response')
   assert.ok(!html.includes('class="rv-placeholder"'),route+' incomplete compilation')
  }
  const {tags,data,hrefs}=inspect(route,html,dynamic)
  const citation={citation_author:p.author,citation_title:p.title,citation_pdf_url:base+p.pdf,citation_publication_date:p.date,...(p.doi?{citation_doi:p.doi}:{})}
  for(const [key,value] of Object.entries(citation))assert.equal(tags[key],value,route+' '+key)
  if(!p.doi)assert.equal(tags.citation_doi,undefined,route+' non-DOI must omit citation_doi')
  for(const item of p.keywords)assert.ok(tags.keywords.includes(item),route+' '+item)
  assert.ok(hrefs.has('/arithmetic'),route+' programme')
  if(route.startsWith(paper.webUrl+'/')){
   const c=data.find(x=>x['@type']==='Chapter')
   assert.equal(c?.isPartOf?.['@id'],base+'/papers/'+id+'#publication')
   if(dynamic){
    const unit=chapters.find(u=>route===paper.webUrl+'/'+u.slug)
    assert.equal(c.url,base+route)
    assert.equal(c.name,unit.title)
    assert.equal(c.pageStart,unit.firstPage)
    assert.equal(c.pageEnd,unit.lastPage)
   }
  }else article(p,data.find(x=>x['@type']==='ScholarlyArticle'))
  report.citationMetadata++
  if(dynamic)report.dynamicCitations.checked.push(route)
 }
}
for(const [route,u] of links){
 if(readerAnchors.has(u.pathname)){
  if(u.hash)assert.ok(readerAnchors.get(u.pathname).has(decodeURIComponent(u.hash.slice(1))),route+' invalid anchor '+u.href)
 }else if(u.pathname.startsWith('/research/'))assert.ok(pubs.some(p=>u.pathname==='/research/'+p.id),route+' missing reader '+u.href)
}
report.notationFiles=vectorAnchors.size
report.figureFiles=figureAssets.size
if(feature)fs.writeFileSync('research-audit/arithmetic-metadata.json',JSON.stringify(report,null,2)+'\n')
console.log({...report,dynamicCitations:{checked:report.dynamicCitations.checked.length,pending:report.dynamicCitations.pending.length}})
