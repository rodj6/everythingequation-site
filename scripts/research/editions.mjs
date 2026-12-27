import fs from 'node:fs'
import zlib from 'node:zlib'
import {createHash} from 'node:crypto'
import {chapterHtml,tableGrids} from './source-text.mjs'
import {evidenceIn} from './transcript-evidence.mjs'
import {authorMacros} from './tex-commands.mjs'
import {readZipEntries,arithmeticNotation} from './arithmetic-tex-editions.mjs'
import yaml from 'js-yaml'
const read=file=>fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')
// The PDF converter occasionally made a second symbol for an accent,
// script or fraction. Reuse the component viewports at their PDF offsets.
function assembledVector(html,baseHref) {
 if(!html.includes('data-assembled="true"'))return
 const frame=html.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" data-assembled="true"/)
 if(!frame)throw Error('Missing assembly viewport '+baseHref)
 const width=+frame[1],height=+frame[2],file=baseHref.split('#')[0]
 const parts=Array.from(html.matchAll(/<use href="([^"]+)" width="([\d.]+)" height="([\d.]+)" x="(-?[\d.]+)" y="(-?[\d.]+)"\/>/g),
   ([,href,w,h,x,y])=>({href,width:+w,height:+h,x:+x,y:+y}))
 if(html.includes('</defs>')){
   const page=Number(file.match(/p-(\d+)\.svg$/)?.[1])
   const crop=parts.pop()
   if(!crop||crop.href!==file+'#source-page-'+page||parts[0]?.href!==baseHref||
     !(width>0&&height>0&&crop.x<=0&&crop.y<=0&&crop.x+crop.width>=width&&crop.y+crop.height>=height))
     throw Error('Invalid printed page window '+baseHref)
   return {width,height,parts:[crop],components:parts}
 }
 if(parts.length<2||parts[0].href!==baseHref||parts.some(t=>t.href.split('#')[0]!==file||
    !/#p-[\w-]+$/.test(t.href)||!(t.width>0&&t.height>0&&t.x>=0&&t.y>=0&&
      t.x+t.width<=width+.001&&t.y+t.height<=height+.001)))throw Error('Invalid vector assembly '+baseHref)
 return {width,height,parts}
}
function notation(path){
 if(!path)return {}
 const file='public'+path
 if(path.endsWith('.tex'))return authorMacros(read(file).replace(/(?<!\\)%[^\n]*\n/g,''))
 const entries=readZipEntries(file)
 const key=entries.has('main.tex')?'main.tex':[...entries.keys()].find(k=>k.endsWith('/main.tex'))
 if(!key)throw Error('Missing source preamble for '+path)
 return arithmeticNotation(entries,key.slice(0,-8)).katexMacros
}
export function versionFields(entry,edition){
 const supersededBy=entry.supersededBy
 const status=supersededBy||entry.category==='superseded'?'superseded':entry.category==='historical'?'historical':'current'
 return {status,supersededBy,workId:edition.workId||edition.conceptDoi||edition.id,registryId:entry.id,category:entry.category}
}
export function editions(selected){
 const root='content/research-editions', list=JSON.parse(read(root+'/catalog.json'))
 const numbering=JSON.parse(read('research-audit/pdf-numbers.json'))
 const printedPages=JSON.parse(read('research-audit/iv-vi/pdf-comparison.json'))
 const arithmeticIds=new Set(Object.keys(JSON.parse(read('src/app/arithmetic/abstracts.json'))))
 const papers=yaml.load(read('content/papers.yaml')).papers
 const approved=papers.filter(p=>p.id.startsWith('paper:edition:')&&p.visibility==='public')
 if(approved.length!==list.length)throw Error('Publication catalogue and approved registry differ')
 return list.filter(p=>!selected||selected.has(p.id)).map(p=>{
  const entry=approved.find(a=>a.slug===p.id&&(a.doi??null)===(p.doi??null))
  if(!entry||!/^[a-z0-9-]+$/.test(p.id))throw Error('Missing public publication '+p.id)
  const dir=root+'/'+p.id
  const compiled=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex')
  if(compiled('public'+p.pdf)!==p.sha256)throw Error('PDF changed '+p.id)
  const crossrefPath='research-audit/sources/'+p.id+'/crossrefs.json'
  const auxMapPath='research-audit/'+p.id+'/aux-map.json'
  // A manually typeset PDF edition uses the same semantic result blocks
  // as TeX editions, with a separate page ledger and no author TeX claim.
  const transcript=p.extraction==='pdf-math-transcription'
   ?JSON.parse(read('research-audit/'+p.id+'/pdf-comparison.json')):null
  const ref=p.tex
    ?(fs.existsSync(crossrefPath)?JSON.parse(read(crossrefPath)):fs.existsSync(auxMapPath)?JSON.parse(read(auxMapPath)):null)
    :null
  if(p.tex&&!ref)throw Error('Missing source map for TeX edition '+p.id)
  if(ref){
   const expectedTexHash=ref.texSha256||ref.sourceSha256
   if(expectedTexHash&&compiled('public'+p.tex)!==expectedTexHash)throw Error('TeX changed '+p.id)
  }
  const url='/research/'+p.id
  const chapters=JSON.parse(read(dir+'/chapters.json'))
  const isGzEdition=chapters.some(c=>typeof c.compiled==='boolean')
  const activeChapters=isGzEdition?chapters.filter(c=>c.compiled===true):chapters
  const printed=numbering[p.id],matched=new Set()
  const sections=activeChapters.map(({slug,title,firstPage,lastPage,pageStart,pageEnd})=>{
   const startPage=pageStart??firstPage
   const endPage=pageEnd??lastPage
   if(isGzEdition){
    const htmlGzPath=dir+'/'+slug+'.html.gz'
    const txtGzPath=dir+'/text/'+slug+'.txt.gz'
    if(!fs.existsSync(htmlGzPath))throw Error('Missing compiled gz HTML '+p.id+'/'+slug)
    if(!fs.existsSync(txtGzPath))throw Error('Missing compiled gz text '+p.id+'/'+slug)
    const parsed=JSON.parse(zlib.gunzipSync(fs.readFileSync(txtGzPath)).toString('utf8'))
    if(!parsed.text?.trim())throw Error('Empty section '+p.id+'/'+slug)
    return {id:slug,title,url:url+'/'+slug,page:startPage,lastPage:endPage,text:parsed.text,anchors:parsed.anchors||[],blocks:parsed.blocks||[],...(parsed.citations?{citations:parsed.citations}:{})}
   }
   const html=read(dir+'/'+slug+'.html')
   if(/<(?:script|iframe|object)\b|on(?:load|error)=|javascript:/i.test(html))throw Error('Unsafe manuscript HTML '+p.id)
   const s=chapterHtml(html,{locateLinks:!!transcript})
   if(!s.text.trim())throw Error('Empty section '+p.id+'/'+slug)
   for(const a of s.anchors)if(ref?.labels?.[a.id])a.page=ref.labels[a.id][1]+(p.id==='common-integral-images'?1:0)
   if(!ref&&!transcript){
    // Retain the printed expression and the transcription as separate evidence.
    const anchors=new Map(s.anchors.map(a=>[a.id,a]))
    s.displays=[]
    s.statementOffsets=[]
    for(const m of html.matchAll(/<p class="rh-prose" id="([^"]+)"[^>]*><strong>(Theorem|Lemma|Corollary|Proposition|Definition|Remark|Claim|Example|Assumption|Conjecture|Counterexample|Construction)\b/g)){
      const a=anchors.get(m[1])
      if(a)s.statementOffsets.push(a.offset)
    }
    for(const m of html.matchAll(/<figure class="rh-formula" id="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)){
      const a=anchors.get(m[1]),display=chapterHtml(m[0]).text.trim()
      if(!a||!display)throw Error('Missing equation source '+m[1])
      const numbers=printed?(printed[a.id]||[]):[...display.matchAll(/\\tag\{([\dA-Z.]+)\}|\(([\dA-Z.]+)\)\s*$/gm)].map(m=>m[1]||m[2])
      if(numbers.length)matched.add(a.id)
      const vector=m[0].match(/<use href="([^"]+)" width="([\d.]+)" height="([\d.]+)"/)
      if(!vector||!vector[1].startsWith('/publications/research-editions/'+p.id+'/notation/')||
          !/^p-\d+\.svg#p-[\w-]+$/.test(vector[1].split('/').at(-1))||!vector[1].endsWith('#'+a.id)||
          !(+vector[2]>0&&+vector[3]>0))throw Error('Recheck printed vector '+p.id+' '+a.id)
      const assembly=assembledVector(m[0],vector[1])
      const continuation=m[0].match(/data-equation-part="([12])" data-equation-pair="(p-\d+-b-\d+)" data-equation-label="([\dA-Z.]+)"/)
      s.displays.push({...a,text:display,number:numbers[0],numbers,
        ...(m[0].includes('data-continuation="true"')?{continuation:true}:{}),
        ...(continuation?{part:+continuation[1],otherPart:continuation[2],label:continuation[3]}:{}),
        vector:{href:vector[1],width:+vector[2],height:+vector[3],...(assembly?{assembly}:{})}})
    }
    for(const m of html.matchAll(/<span class="rh-inline-math" [^>]*data-joined-reading="(p-[\w-]+)"[^>]*>[\s\S]*?<\/code><\/span><\/span>/g)){
      const a=anchors.get(m[1]),text=chapterHtml(m[0]).text.trim()
      if(!a?.page||!text||!s.text.startsWith(text,a.offset))throw Error('Missing joined notation '+m[1])
      const href='/publications/research-editions/'+p.id+'/notation/p-'+String(a.page).padStart(4,'0')+'.svg#'+a.id
      const assembly=assembledVector(m[0],href)
      if(!assembly)throw Error('Missing joined symbol '+href)
      const {width,height}=(assembly.components||assembly.parts)[0]
      s.displays.push({...a,text,joined:true,numbers:[],vector:{href,width,height,assembly}})
    }
    s.displays.sort((a,b)=>a.offset-b.offset)
   }
   if(!ref&&printed){
    // A source can typeset a labelled line inside a paragraph.
    for(const m of html.matchAll(/<p class="rh-prose" id="([^"]+)"[^>]*>[\s\S]*?<\/p>/g)){
     const id=m[1],numbers=printed[id]
     if(!numbers)continue
     const a=s.anchors.find(a=>a.id===id)
     if(!a)throw Error('Missing in-text equation '+id)
     matched.add(id)
     s.displays.push({...a,text:chapterHtml(m[0]).text.trim(),number:numbers[0],numbers})
    }
    s.displays.sort((a,b)=>a.offset-b.offset)
   }
   if(ref||transcript){
    s.blocks=[]
    for(const m of html.matchAll(/<section class="edition-(result|proof)" id="([^"]+)"(?: data-source-page="(\d+)")?>([\s\S]*?)<\/section>/g)){
     const {text,anchors}=chapterHtml(m[0])
     const attrPage=m[3]?Number(m[3]):null
     const page=(p.id==='covariance-bounds'&&m[2]==='corollary-6.4'?10:null)??attrPage??anchors.map(a=>ref?.labels?.[a.id]?.[1]).find(Boolean)
     s.blocks.push({id:m[2],text,page,offset:s.anchors.find(a=>a.id===m[2]).offset})
    }
   }
   return {id:slug,title,url:url+'/'+slug,page:startPage,lastPage:endPage,...s}
  })
  if(transcript||['integral-images','common-arithmetic-integers','common-integral-images'].includes(p.id)){
   const ledger=transcript??printedPages[p.id]
   if(ledger?.pdfSha256!==p.sha256||ledger.physicalPages!==p.pages)throw Error('Review PDF page ledger '+p.id)
   for(const s of sections){
    const unit=ledger.units[s.id]
    if(!Array.isArray(unit?.labelLocations)||unit.equationLabels!==unit.labelLocations.length)
      throw Error('Incomplete printed labels '+s.url)
    if(unit.labelLocations.some(x=>!Number.isInteger(x.page)||x.page<1||x.page>p.pages))
      throw Error('Invalid physical page '+s.url)
    s.labelLocations=unit.labelLocations
    if(transcript&&p.id!=='two-geometries')s.evidence=evidenceIn(s,dir+'/'+s.id)
    if(transcript&&s.anchors.some(a=>a.id.startsWith('table-'))){
      const file=dir+'/'+s.id+'.html'
      const html=isGzEdition?zlib.gunzipSync(fs.readFileSync(file+'.gz')).toString('utf8'):read(file)
      s.grids=tableGrids(html)
    }
   }
  }
  for(const key of Object.keys(printed||{}))if(!matched.has(key))throw Error('Stale numbered display '+p.id+' '+key)
  const programme=p.observatory?'/arithmetic/observatory':p.series==='reflective'?'/reflective':p.series==='shadow'?'/framework':arithmeticIds.has(p.id)?'/arithmetic':undefined
  const formatAppendixRanges=items=>{
   const nums=items.map(s=>Number(/^A(\d+)$/i.exec(String(s).trim())?.[1])).filter(Number.isFinite).sort((a,b)=>a-b)
   if(!nums.length)return ''
   const ranges=[]
   let start=nums[0],end=nums[0]
   for(let i=1;i<nums.length;i++){
    if(nums[i]===end+1)end=nums[i]
    else{ranges.push(start===end?`A${start}`:`A${start}–A${end}`);start=end=nums[i]}
   }
   ranges.push(start===end?`A${start}`:`A${start}–A${end}`)
   return ranges.length>1?`${ranges.slice(0,-1).join(', ')} and ${ranges.at(-1)}`:ranges[0]
  }
  const formatCoverageNote=()=>{
   const compiledCount=activeChapters.length,totalCount=chapters.length
   const compiledApps=activeChapters.filter(c=>/^appendix-a\d+$/.test(c.slug)).map(c=>c.number||c.slug.replace(/^appendix-/,'').toUpperCase())
   const uncompiledAppsList=chapters.filter(c=>c.compiled!==true&&/^appendix-a\d+$/.test(c.slug)).map(c=>c.number||c.slug.replace(/^appendix-/,'').toUpperCase())
   const uncompiledApps=uncompiledAppsList.length
   const hasFullMainBody=
    activeChapters.some(c=>c.slug==='abstract')&&
    activeChapters.some(c=>c.slug==='contributions')&&
    activeChapters.some(c=>c.slug==='references')&&
    Array.from({length:40},(_,i)=>'section-'+(i+1)).every(slug=>activeChapters.some(c=>c.slug===slug))
   if(p.id==='common-arithmetic-integers'&&hasFullMainBody&&uncompiledApps>0){
    const appNoun=compiledApps.length<=4?'pilot appendices':'appendices'
    const appList=formatAppendixRanges(compiledApps)
    const remList=formatAppendixRanges(uncompiledAppsList)
    return `${compiledCount} of ${totalCount} reader units compiled and indexed: complete main body (§§1–40), abstract, contributions, references, and ${appNoun} ${appList}. The full PDF is available; the other ${uncompiledApps} appendices (${remList}) are not yet indexed.`
   }
   return `${compiledCount} of ${totalCount} reader units compiled and indexed; full ${p.pages.toLocaleString('en-US')}-page PDF available.`
  }
  const partialCoverage=activeChapters.length<chapters.length
    ? {
        totalChapterCount:chapters.length,
        compiledChapterCount:activeChapters.length,
        coverageNote:formatCoverageNote(),
      }
    : {}
  return {
   id:p.id,domain:p.domain,title:p.title,author:p.author,license:p.license,date:p.date,
   ...(p.dateKind?{dateKind:p.dateKind}:{}),
   ...(entry.markdownUrl?{markdownUrl:entry.markdownUrl}:{}),
   doi:p.doi??null,conceptDoi:p.conceptDoi??null,
   ...(p.identifier?{identifier:p.identifier}:{}),
   ...(p.recordUrl?{recordUrl:p.recordUrl}:{}),
   ...(p.publisher?{publisher:p.publisher}:{}),
   ...(p.reproducibilityZip?{reproducibilityZipUrl:p.reproducibilityZip}:{}),
   ...(p.pdfComparison?{pdfComparison:p.pdfComparison}:{}),
   ...(p.depositPdfUrl?{depositPdfUrl:p.depositPdfUrl}:{}),
   pdfUrl:p.pdf,texUrl:p.tex,sha256:p.sha256,
   ...(p.tex?{mathMacros:notation(p.tex)}:{}),
   version:p.version||p.doi||p.identifier||p.date,
   kind:'paper',...versionFields(entry,p),url,sections,
   extraction:p.extraction||(ref?'author-tex':'pdf-transcript'),
   ...partialCoverage,
   ...(programme?{programme,credit:p.credit,keywords:p.keywords}:{}),
   ...(p.observatory?{observatory:p.observatory}:{}),
  }
 })
}
