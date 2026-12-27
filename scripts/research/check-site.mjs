/** Verify generated web editions from a local production build, without JS. */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import {createHash} from 'node:crypto'
import {parse} from 'parse5'
const root='.next/server/app'
const read=file=>fs.readFileSync(file,'utf8')
const htmlPath=url=>root+(url==='/'?'/index':url)+'.html'
const base='http://localhost'
const issues=[],files=new Map(),targets=[],counts={pages:0,anchors:0,links:0,math:0,images:0}
function visit(n,fn){if(n.tagName)fn(n);for(const c of n.childNodes||[])visit(c,fn)}
function inspect(route){
 const file=htmlPath(route)
 if(files.has(file))return files.get(file)
 if(!fs.existsSync(file)){issues.push('No static response '+route);return}
 const html=read(file)
 const ids=new Set()
 visit(parse(html),n=>{
  const a=Object.fromEntries(n.attrs.map(x=>[x.name,x.value]))
  if(a.id){
    if(ids.has(a.id))issues.push('Duplicate id '+route+'#'+a.id)
    ids.add(a.id);counts.anchors++
  }
  if(n.tagName==='a'&&a.href)targets.push([route,a.href])
  if(n.tagName==='img'){
   if(a.alt==null)issues.push('Missing alt '+route)
   counts.images++
   if(a.src?.startsWith('/'))targets.push([route,a.src])
  }
  if(n.tagName==='math')counts.math++
  if(a.class?.includes('katex-error'))issues.push('KaTeX error '+route)
 })
 counts.pages++
 files.set(file,ids)
 return ids
}
// The exhibition is one document sent by a Route Handler. Its own reader resolves #read/<section>.
const exhibition=read('content/exhibitions/absolute-shtuka/index.html'),exhibitionPath='/arithmetic/absolute-shtuka'
const exhibitionSections=JSON.parse(/<script id="record" type="application\/json">([\s\S]*?)<\/script>/.exec(exhibition)[1]).parts.map(p=>'read/'+p.id)
const exhibitionTargets=new Set(['',...exhibitionSections,...Array.from(exhibition.slice(exhibition.indexOf('<body')).matchAll(/<\w+[^>]*? id="([^"]+)"/g),m=>m[1])])
const pubs=JSON.parse(read('content/research-editions/catalog.json'))
const sitemap=read(root+'/sitemap.xml.body')
const llms=read(root+'/llms.txt.body')
const graph=JSON.parse(read(root+'/graph.json.body'))
const feed=read(root+'/feed.xml.body')
const dynamicChapterTargets=new Map()
if(!sitemap.includes('/reflective</loc>')||!llms.includes('/reflective'))issues.push('Unindexed programme /reflective')
for(const p of pubs){
 const route='/research/'+p.id
 if(!llms.includes(route)||!feed.includes(route)||!graph.nodes.some(n=>n.webEdition?.endsWith(route)))issues.push('Publication indexing '+p.id)
 if(createHash('sha256').update(fs.readFileSync('public'+p.pdf)).digest('hex')!==p.sha256)issues.push('PDF mismatch '+p.id)
 inspect('/papers/'+p.id)
 if(p.observatory){
  const {feature,instrument}=p.observatory
  if(!sitemap.includes(feature+'</loc>')||!llms.includes(feature))issues.push('Unindexed Observatory study '+feature)
  inspect(feature)
  inspect('/arithmetic/observatory/'+instrument)
 }
 const chapters=JSON.parse(read('content/research-editions/'+p.id+'/chapters.json'))
 const isGzEdition=chapters.some(c=>typeof c.compiled==='boolean')
 inspect(route)
 if(!sitemap.includes(route+'</loc>'))issues.push('Not in sitemap '+route)
 for(const c of chapters){
  const url=route+'/'+c.slug
  if(isGzEdition){
   const gzPath='content/research-editions/'+p.id+'/'+c.slug+'.html.gz'
   dynamicChapterTargets.set(url,{compiled:c.compiled===true,gzPath})
   if(c.compiled===true&&!sitemap.includes(url+'</loc>'))issues.push('Not in sitemap '+url)
  }else{
   inspect(url)
   if(!sitemap.includes(url+'</loc>'))issues.push('Not in sitemap '+url)
  }
 }
}
for(const url of ['/','/articles','/papers','/source-readout','/source-readout/gravity-and-holography','/quantum-measurement','/research-map','/atlas','/discovery','/arithmetic','/reflective',exhibitionPath+'/mathematics',exhibitionPath+'/mathematics/sources',...new Set(exhibitionSections.map(id=>exhibitionPath+'/mathematics/'+id.slice(5).split('-')[0]))]){
 inspect(url)
 if(url.startsWith(exhibitionPath)&&!sitemap.includes(url+'</loc>'))issues.push('Not in sitemap '+url)
}
if(!sitemap.includes(exhibitionPath+'</loc>')||!llms.includes(exhibitionPath)||!graph.nodes.some(n=>n.id==='absolute-shtuka'))issues.push('Unindexed exhibition')
const catalogue=JSON.parse(read('public/research-data/catalog.json'))
for(const p of catalogue.works){
 const data=JSON.parse(read('public'+p.index))
 for(const r of [p,...data.chapters,...data.records])targets.push([p.index,r.url])
}
const seen=new Set()
for(const [from,href] of targets){
 const u=new URL(href,base+from)
 if(u.origin!==base||seen.has(u.href))continue
 seen.add(u.href)
 const url=decodeURIComponent(u.pathname),hash=decodeURIComponent(u.hash.slice(1))
 counts.links++
 if(fs.existsSync('public'+url)&&fs.statSync('public'+url).isFile())continue
 if(fs.existsSync(root+url+'.body'))continue
 if(url.replace(/\/$/,'')===exhibitionPath){
  if(!exhibitionTargets.has(hash))issues.push('Missing '+u.href+' from '+from)
  continue
 }
 if(dynamicChapterTargets.has(url)){
  const dyn=dynamicChapterTargets.get(url)
  if(hash&&dyn.compiled){
   if(!files.has(dyn.gzPath)){
    const frag=zlib.gunzipSync(fs.readFileSync(dyn.gzPath)).toString('utf8')
    files.set(dyn.gzPath,new Set(Array.from(frag.matchAll(/\sid="([^"]+)"/g),m=>m[1])))
   }
   if(!files.get(dyn.gzPath).has(hash))issues.push('Missing '+u.href+' from '+from)
  }
  continue
 }
 const f=htmlPath(url)
 if(!fs.existsSync(f))issues.push('Missing '+u.href+' from '+from)
 else if(hash){
   if(!files.has(f)){
     const ids=new Set(Array.from(read(f).matchAll(/\sid="([^"]+)"/g),m=>m[1]))
     files.set(f,ids)
   }
   if(!files.get(f).has(hash))issues.push('Missing '+u.href+' from '+from)
 }
}
const report={counts,issues}
fs.writeFileSync('research-audit/production-links.json',JSON.stringify(report,null,2)+'\n')
console.log(counts,issues.length,issues.slice(0,12))
if(issues.length)process.exitCode=1
