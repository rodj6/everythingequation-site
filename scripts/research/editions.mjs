import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {chapterHtml} from './source-text.mjs'
import yaml from 'js-yaml'
const read=file=>fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')
export function versionFields(entry,edition){
 const supersededBy=entry.supersededBy
 const status=supersededBy||entry.category==='superseded'?'superseded':entry.category==='historical'?'historical':'current'
 return {status,supersededBy,workId:edition.workId||edition.conceptDoi||edition.id,registryId:entry.id,category:entry.category}
}
export function editions(selected){
 const root='content/research-editions', list=JSON.parse(read(root+'/catalog.json'))
 const numbering=JSON.parse(read('research-audit/pdf-numbers.json'))
 const papers=yaml.load(read('content/papers.yaml')).papers
 const approved=papers.filter(p=>p.id.startsWith('paper:edition:')&&p.visibility==='public')
 if(approved.length!==list.length)throw Error('Publication catalogue and approved registry differ')
 return list.filter(p=>!selected||selected.has(p.id)).map(p=>{
  const entry=approved.find(a=>a.slug===p.id&&a.doi===p.doi)
  if(!entry||!/^[a-z0-9-]+$/.test(p.id))throw Error('Missing public publication '+p.id)
  const dir=root+'/'+p.id
  const compiled=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex')
  if(compiled('public'+p.pdf)!==p.sha256)throw Error('PDF changed '+p.id)
  const ref=p.tex?JSON.parse(read('research-audit/sources/'+p.id+'/crossrefs.json')):null
  if(ref&&compiled('public'+p.tex)!==ref.texSha256)throw Error('TeX changed '+p.id)
  const url='/research/'+p.id
  const chapters=JSON.parse(read(dir+'/chapters.json'))
  const printed=numbering[p.id],matched=new Set()
  const sections=chapters.map(({slug,title,firstPage,lastPage})=>{
   const html=read(dir+'/'+slug+'.html')
   if(/<(?:script|iframe|object)\b|on(?:load|error)=|javascript:/i.test(html))throw Error('Unsafe manuscript HTML '+p.id)
   const s=chapterHtml(html)
   if(!s.text.trim())throw Error('Empty section '+p.id+'/'+slug)
   for(const a of s.anchors)if(ref?.labels[a.id])a.page=ref.labels[a.id][1]
   if(!ref){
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
      s.displays.push({...a,text:display,number:numbers[0],numbers})
    }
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
   if(ref){
    s.blocks=[]
    for(const m of html.matchAll(/<section class="edition-(result|proof)" id="([^"]+)">([\s\S]*?)<\/section>/g)){
     const {text,anchors}=chapterHtml(m[0])
     const page=(p.id==='covariance-bounds'&&m[2]==='corollary-6.4'?10:null)??anchors.map(a=>ref.labels[a.id]?.[1]).find(Boolean)
     s.blocks.push({id:m[2],text,page,offset:s.anchors.find(a=>a.id===m[2]).offset})
    }
   }
   return {id:slug,title,url:url+'/'+slug,page:firstPage,lastPage,...s}
  })
  for(const key of Object.keys(printed||{}))if(!matched.has(key))throw Error('Stale numbered display '+p.id+' '+key)
  const programme=['sequence-fields','measured-subspaces','fixed-prime'].includes(p.id)?'/arithmetic':undefined
  return {id:p.id,domain:p.domain,title:p.title,author:p.author,license:p.license,date:p.date,doi:p.doi,conceptDoi:p.conceptDoi,pdfUrl:p.pdf,texUrl:p.tex,sha256:p.sha256,version:p.version||p.doi,kind:'paper',...versionFields(entry,p),url,sections,extraction:ref?'author-tex':'pdf-transcript',
    ...(programme?{programme,credit:p.credit,recordUrl:p.recordUrl,keywords:p.keywords}:{}),
  }
 })
}
