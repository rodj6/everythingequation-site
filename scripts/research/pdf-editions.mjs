/** Build the web editions of the publications that were transcribed from their PDFs.
 *
 *   node scripts/research/pdf-editions.mjs <id> [--write] [--workers=4]
 *
 * The checked transcription is research-audit/<id>/edition.json.gz. It is made by
 * scripts/research/pdfmath, where every formula is typeset again and compared
 * with the printed glyphs. This script adds no mathematics of its own.
 */
import fs from 'node:fs'
import zlib from 'node:zlib'
import {createHash} from 'node:crypto'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import katex from 'katex'
import {chapterHtml} from './source-text.mjs'
import {manuscript} from './manuscript.mjs'
import {markReadings} from './argument-guide.mjs'

const sha=data=>createHash('sha256').update(data).digest('hex')
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ITALIC=new Set(['Theorem','Lemma','Proposition','Corollary','Conjecture','Claim'])
const ROMAN=['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii','xiii','xiv','xv','xvi','xvii','xviii','xix','xx','xxi','xxii','xxiii','xxiv','xxv','xxvi','xxvii','xxviii','xxix','xxx','xxxi','xxxii','xxxiii','xxxiv']

/** Explicit limit commands are only needed where TeX would place them otherwise. */
export function tidyTex(tex,display){
 const word=display?'\\limits':'\\nolimits'
 if(!tex.includes(word))return tex.trim()
 let out='',depth=0
 const envs=[]
 for(let i=0;i<tex.length;i++){
  if(tex[i]==='\\'){
   const cmd=/^\\(?:[A-Za-z]+\*?|.)/s.exec(tex.slice(i))[0]
   if(cmd==='\\begin'||cmd==='\\end'){
    const name=/^\{([^}]*)\}/.exec(tex.slice(i+cmd.length))[1]
    if(cmd==='\\begin')envs.push(name);else envs.pop()
    out+=cmd+'{'+name+'}';i+=cmd.length+name.length+1;continue
   }
   if(cmd===word&&!depth&&envs.every(e=>/^(aligned|gathered)$/.test(e))){i+=cmd.length-1;continue}
   out+=cmd;i+=cmd.length-1;continue
  }
  if(tex[i]==='{')depth++
  if(tex[i]==='}')depth--
  out+=tex[i]
 }
 return out.trim()
}
const cache=new Map()
function maths(tex,display=false){
 const key=(display?'D':'T')+tex
 let html=cache.get(key)
 if(!html){
  html=katex.renderToString(tex,{displayMode:display,throwOnError:true,trust:false,strict:'error'})
  if(tex.length<40)cache.set(key,html)
 }
 return html
}

/** Drawings are set in printed points. Bring their lettering up to the reading size. */
const wide=points=>Math.round(points*1.65)

/** A file name or address broken between two lines is one word. */
function joined(nodes){
 const out=[]
 for(const n of nodes){
  const last=out.at(-1)
  if(last&&n.f==='tt'&&n.s&&last.f==='tt'&&/[_/]\s?$/.test(last.s)&&String(last.h)===String(n.h))last.s=last.s.trimEnd()+n.s.trimStart()
  else if(last?.s && n.s && ['it','bf','bi'].includes(n.f) && last.f===n.f && !last.h && !n.h && !last.up && !n.up && /\p{L}$/u.test(last.s) && /^\p{L}/u.test(n.s))last.s+=n.s
  else out.push({...n})
 }
 return out
}

/** Renders units in order. Page marks are shared by the whole publication. */
// Unnumbered questions and qualifications have no PDF label. Keep stable
// paragraph targets for the reading graph, separate from printed numbers.
const readingTargets={
 'arithmetic-spectral-bridge':{
  'section-12':[['The finite proofs use no completion','first-atom']],
 },
 'heat-ratio-law':{
  'section-12':[
   ['The assignment search can now be avoided','order-summary'],
   ['Theorem 8.2 answers the location question','uniform-displacement'],
   ['For strictly increasing schedules, the order','strict-schedules'],
  ],
 },
 'reflective-mathematics':{
  'section-6-9':[['Does every integral error at','integral-error']],
  'section-13-6':[['A first computation through','order-summary']],
  'section-13-13':[['This extends the earlier sufficient bound','strict-presentations']],
  'section-14-7':[['The constants in these examples','displacement-order']],
 },
 'sounding-the-source':{
  'section-5':[
   ['The proof uses signed products of outcomes','resolution'],
   ['More generally, a finite schedule of full column rank','bath-memory'],
  ],
  'section-6':[['The extraction depends on the actual POVMs','tested-state']],
  'section-10':[['For a prespecified ideal prediction','bus-limit']],
 },
}
class Renderer{
 constructor(doc,marks,captions){Object.assign(this,{doc,marks,captions})}
 href([slug,anchor]){
  if(slug==='page'){
   const at=this.marks[anchor]
   if(!at)throw Error('No page '+anchor)
   return '/research/'+this.doc.id+'/'+at[0]+'#'+at[1]
  }
  return '/research/'+this.doc.id+'/'+slug+(anchor?'#'+anchor:'')
 }
 mark(page){
  if(!page||this.done.has(page))return ''
  const at=this.marks[page]
  if(!at||at[0]!==this.unit.slug)return ''
  this.done.add(page)
  return '<span class="ed-page" id="'+at[1]+'" data-source-page="'+page+'"></span>'
 }
 /** Upright words inside an italic statement carry the emphasis. */
 inline(nodes,{invert=false,bare=false}={}){
  let html='',md=''
  nodes=joined(nodes)
  for(let k=0;k<nodes.length;k++){
   const n=nodes[k]
   if(n.page!==undefined&&n.s===undefined&&n.m===undefined){html+=this.mark(n.page);continue}
   if(n.m!==undefined){
    if(n.alias)html+='<span id="'+escape(n.alias)+'" data-source-page="'+Number(n.k.split(':')[0])+'"></span>'
    const tex=tidyTex(n.m,false)
    if(/^[,.;:]$/.test(tex)){html+=tex;md+=tex;continue}
    this.formulas++
    let body=maths(tex),tail=''
    if(n.h&&!bare)body=this.anchor(n.h,body)
    const next=nodes[k+1]
    if(next?.s!==undefined&&!next.h&&!next.up){
     // The slant of a last letter can leave a printed gap before the stop.
     const at=/^( ?(?=[,.;](?:\s|$)))?([,.;:!?)\]’”]+)/.exec(next.s)
     tail=at?.[2]??''
     if(tail)nodes[k+1]={...next,s:next.s.slice(at[0].length)}
    }
    html+=tail?'<span class="ed-nb">'+body+escape(tail)+'</span>':body
    const annotated='$'+tex+'$'
    md+=(n.h&&!bare?'['+annotated+']('+(Array.isArray(n.h)?this.href(n.h):n.h)+')':annotated)+tail
    continue
   }
   if(!n.s)continue
   const lead=/^\s*/.exec(n.s)[0],end=n.s.trim()?/\s*$/.exec(n.s)[0]:'',text=n.s.slice(lead.length,n.s.length-end.length)
   if(!text){html+=n.s;md+=n.s;continue}
   let font=n.f
   if(invert)font=font==='it'?'rm':font==='rm'&&/\p{Ll}{2,}/u.test(text)&&!n.h?'it':font
   let h=escape(text),m=text
   if(font==='it'){h='<em>'+h+'</em>';m='*'+m+'*'}
   else if(font==='bf'){h='<strong>'+h+'</strong>';m='**'+m+'**'}
   else if(font==='bi'){h='<strong><em>'+h+'</em></strong>';m='***'+m+'***'}
   else if(font==='tt'){h='<code>'+h+'</code>';m='`'+m+'`'}
   else if(font==='sc')h='<span class="ed-sc">'+h+'</span>'
   if(n.up){h='<sup>'+h+'</sup>';m='<sup>'+m+'</sup>'}
   if(n.h&&!bare){h=this.anchor(n.h,h);m='['+m+']('+(Array.isArray(n.h)?this.href(n.h):n.h)+')'}
   if(n.alias)h='<span id="'+escape(n.alias)+'"></span>'+h
   html+=lead+h+end;md+=lead+m+end
  }
  return {html:html.trim(),md:md.trim()}
 }
 anchor(h,body){
  if(Array.isArray(h))return '<a href="'+this.href(h)+'">'+body+'</a>'
  return '<a href="'+escape(h.replace(/^http:\/\/(dx\.)?doi\.org/,'https://doi.org'))+'">'+body+'</a>'
 }
 upright(nodes){
  let it=0,rm=0
  for(const n of nodes)if(n.s){const c=(n.s.match(/\p{L}/gu)||[]).length;if(n.f==='it')it+=c;else if(n.f==='rm')rm+=c}
  return it>rm
 }
 blocks(list,ctx={}){
  const html=[],md=[]
  for(const b of list){const r=this.block(b,ctx);if(!r)continue;html.push(r.html);if(r.md)md.push(r.md)}
  return {html:html.join('\n'),md:md.join('\n\n')}
 }
 block(b,ctx){
  const targets=b.type==='p'&&!b.id&&readingTargets[this.doc.id]?.[this.unit.slug]
  const label=targets&&targets.find(([prefix])=>plain(b.nodes).startsWith(prefix))?.[1]
  const key=b.id||(label&&'reading-'+label)
  const id=key?' id="'+key+'" data-source-page="'+b.page+'"':''
  switch(b.type){
  case 'heading':{
   const t=this.inline(b.nodes,{invert:false}),number=b.number?b.number+' ':''
   const title=t.html.replace(/^<strong>([\s\S]*)<\/strong>$/,(m,x)=>x.includes('<strong>')?m:x).replace(/<\/?strong>/g,'')
   // The guide to the appendices prints the page of each one after its title.
   const at=this.unit.slug==='using-the-technical-appendices'&&/^([\s\S]*\S)\s+(\d{4})$/.exec(title)
   return {html:'<h3'+id+'>'+this.mark(b.page)+number+(at?at[1]+' <small>p. '+at[2]+'</small>':title)+'</h3>',md:'### '+number+t.md.replaceAll('**','')}
  }
  case 'p':{
   if(!b.nodes.length)return null
   const letters=b.nodes.filter(n=>n.s?.trim())
   const minor=letters.length&&letters.every(n=>n.f==='bf')&&!b.nodes.some(n=>n.m!==undefined&&!/^[\d.,–-]+$/.test(n.m))
   // Printed command lines keep their line breaks.
   if(letters.length&&letters.every(n=>n.f==='tt')&&/^python /.test(letters[0].s)){
    const marks=b.nodes.filter(n=>n.page!==undefined&&n.s===undefined).map(n=>this.mark(n.page)).join(''),lines=letters.map(n=>n.s.trim())
    const start=this.mark(b.page)+marks
    return {html:(start?'<p class="ed-end">'+start+'</p>\n':'')+'<pre class="ed-code"'+id+' tabindex="0" role="region" aria-label="Commands"><code>'+escape(lines.join('\n'))+'</code></pre>',md:'```\n'+lines.join('\n')+'\n```'}
   }
   const start=this.mark(b.page)
   const t=this.inline(b.nodes.map(n=>({...n})),{invert:ctx.italic&&this.upright(b.nodes)})
   if(minor)return {html:'<h4 class="ed-para-head"'+id+'>'+start+t.html.replace(/<\/?strong>/g,'')+'</h4>',md:t.md}
   const question=ctx.first&&this.upright(b.nodes)&&!letters.some(n=>n.f!=='it')
   const body=question?t.html.replace(/<\/?em>/g,''):t.html
   const cls=question?' class="ed-lead"':b.centre?' class="ed-centre"':''
   return {html:'<p'+cls+id+'>'+start+body+(b.mark?' <span class="ed-qed" aria-label="End of proof">□</span>':'')+'</p>',md:t.md+(b.mark?' □':'')}
  }
  case 'eq':{
   const tex=tidyTex(b.tex,true),label=b.tag?.replace(/^\(|\)$/g,'')
   this.formulas++
   if(label)this.labels.push({label,page:b.page,anchor:b.eq})
   const ref=b.mapRef?this.href(b.mapRef):null
   return {html:'<div class="edition-formula"'+id+' tabindex="0" role="region" aria-label="'+(label?'Equation '+label:'Displayed expression')+'">'+this.mark(b.page)+(label?'<span id="'+b.eq+'" data-source-page="'+b.page+'"></span>':'')+maths(tex,true)+(label?'<span class="eq-nos">('+escape(label)+')</span>':'')+'</div>'+(ref?'<p class="ed-links"><a href="'+ref+'">Map (7.1)</a></p>':'')+(b.mark?'<p class="ed-end"><span class="ed-qed" aria-label="End of proof">□</span></p>':''),
    md:'$$\n'+tex+(label?'\\tag{'+label+'}':'')+'\n$$'+(ref?'\n\n[Map (7.1)]('+ref+')':'')+(b.mark?'\n\n□':'')}
  }
  case 'result':{
   const title=b.title?.length?this.inline(b.title,{bare:false}):null
   const head=b.kind+' '+b.number+(title?' ('+title.html+')':'')
   const start=this.mark(b.page),body=this.blocks(b.blocks,{italic:ITALIC.has(b.kind)})
   return {html:'<section class="edition-result"'+id+'><h4>'+start+head+'</h4>\n'+body.html+'\n</section>',md:'**'+b.kind+' '+b.number+(title?' ('+title.md+')':'')+'.**\n\n'+body.md}
  }
  case 'proof':{
   const start=this.mark(b.page),head=this.inline(b.head.map(n=>n.f==='it'?{...n,f:'rm'}:n)),body=this.blocks(b.blocks)
   return {html:'<section class="edition-proof"'+id+'><h4>'+start+head.html+'</h4>\n'+body.html+(b.qed?'':'\n<span class="ed-open"></span>')+'\n</section>',md:'*'+head.md+'.*\n\n'+body.md+(b.qed?'\n\n□':'')}
  }
  case 'list':{
   const bullets=b.items.every(i=>/^[•–∗]$/.test(i.label))
   const rows=b.items.map(i=>{const r=this.blocks(i.blocks,ctx);const at=i.id?' id="'+i.id+'" data-source-page="'+i.page+'"':''
    return {html:bullets?'<li'+at+'>'+r.html+'</li>':'<li'+at+'><span class="ed-label">'+escape(i.label)+'</span><div>'+r.html+'</div></li>',md:(bullets?'- ':i.label+' ')+r.md.replaceAll('\n','\n  ')}})
   const tail=b.blocks?.length?this.blocks(b.blocks,ctx):null
   return {html:(bullets?'<ul class="ed-list">':'<ol class="explicit-steps">')+'\n'+rows.map(r=>r.html).join('\n')+(bullets?'\n</ul>':'\n</ol>')+(tail?'\n'+tail.html:''),md:rows.map(r=>r.md).join('\n')+(tail?'\n\n'+tail.md:'')}
  }
  case 'quote':{const r=this.blocks(b.blocks,ctx);return {html:'<blockquote>'+r.html+'</blockquote>',md:r.md.replace(/^/gm,'> ')}}
  case 'table':return this.table(b,id)
  case 'figure':{
   const name=b.number?'Figure '+b.number:null,file=this.captions[b.id]
   if(!file)throw Error('No image for '+b.id)
   const caption=b.caption?.length?this.inline(b.caption):null
   this.figures.push({anchor:b.id,page:b.page,src:file.src,sha256:file.sha256,alt:file.alt})
   return {html:'<figure'+id+'>'+this.mark(b.page)+'<img alt="'+escape(file.alt)+'" src="'+file.src+'" width="'+wide(file.width)+'" height="'+wide(file.height)+'" style="width:'+wide(file.width)+'px" loading="lazy" decoding="async">'+(name||caption?'<figcaption>'+(name?'<strong>'+name+'.</strong> ':'')+(caption?.html??'')+'</figcaption>':'')+'</figure>',
    md:'!['+file.alt+']('+file.src+')'+(name?'\n\n**'+name+'.** '+(caption?.md??''):'')}
  }
  case 'cover':{
   const file=this.captions.cover
   this.figures.push({anchor:'cover',page:1,src:file.src,sha256:file.sha256,alt:file.alt})
   const title='Reflective Mathematics',subtitle='Observation and Reconstruction in Arithmetic, Geometry and Spectral Theory'
   const scope='Parts I–IV. Chapters 1–46. Technical Appendices A–F.'
   return {html:'<figure id="cover" data-source-page="1">'+this.mark(1)+'<img alt="'+escape(file.alt)+'" src="'+file.src+'" width="'+file.width+'" height="'+file.height+'" decoding="async"><figcaption>Jeremy Rodgers. '+title+'. Edition 1.0. '+subtitle+'. <a href="'+this.href(['edition-and-authorship',''])+'">Edition and authorship</a> explains the drawing.</figcaption></figure>\n'+
    '<p class="ed-centre">'+this.mark(2)+title+'</p>\n<p>'+this.mark(3)+'Edition 1.0 · Research monograph</p>\n<h3>'+title+'</h3>\n<p class="ed-lead">'+subtitle+'</p>\n<p>Jeremy Rodgers</p>\n<p>'+scope+'</p>',
    md:'!['+file.alt+']('+file.src+')\n\nJeremy Rodgers. '+title+'. Edition 1.0. '+subtitle+'. [Edition and authorship]('+this.href(['edition-and-authorship',''])+') explains the drawing.\n\n'+title+'\n\nEdition 1.0 · Research monograph\n\n### '+title+'\n\n'+subtitle+'\n\nJeremy Rodgers\n\n'+scope}
  }
  case 'references':{
   const rows=b.entries.map(e=>{const t=this.inline(e.nodes),mark=this.mark(e.page);return {html:'<p id="ref-'+e.number+'" data-source-page="'+e.page+'">'+mark+'['+e.number+'] '+t.html+'</p>',md:'['+e.number+'] '+t.md}})
   return {html:rows.map(r=>r.html).join('\n'),md:rows.map(r=>r.md).join('\n\n')}
  }
  case 'index':{
   let html='',letter='',open=false
   for(const e of b.entries){
    const t=this.inline(e.nodes),plain=e.nodes.map(n=>n.s??'').join('').normalize('NFD').replace(/[^\p{L}]/gu,'')
    if(e.level===1&&plain[0]&&plain[0].toUpperCase()!==letter){letter=plain[0].toUpperCase();html+=(open?'</ul>\n':'')+'<h3 id="letter-'+letter.toLowerCase()+(html.includes('id="letter-'+letter.toLowerCase()+'"')?'-2':'')+'">'+letter+'</h3>\n<ul class="ed-index">\n';open=true}
    html+='<li'+(e.level===2?' class="is-sub"':'')+'>'+this.mark(e.page)+t.html+'</li>\n'
   }
   return {html:html+'</ul>',md:b.entries.map(e=>(e.level===2?'  ':'')+'- '+this.inline(e.nodes).md).join('\n')}
  }
  case 'entries':{
   let html='',open=false
   const put=(row)=>{if(!open){html+='<ul class="ed-toc">\n';open=true}html+=row+'\n'}
   const shut=()=>{if(open){html+='</ul>\n';open=false}}
   for(const e of b.entries){
    const link=e.nodes.find(n=>Array.isArray(n.h))?.h??e.go
    const t=this.inline(e.nodes.map(n=>({...n,h:undefined})),{bare:true}),mark=this.mark(e.page)
    const text=t.html.replace(/<\/?strong>/g,'')
    const body=link?'<a href="'+this.href(link)+'">'+text+'</a>':text
    if(e.kind==='head'||e.head||b.style==='contents'&&e.bold){shut();html+='<h3 class="ed-toc-head">'+mark+body+(e.at?' <small>p. '+e.at+'</small>':'')+'</h3>\n'}
    else put('<li>'+mark+'<span>'+body+'</span>'+(e.at?' <small>p. '+e.at+'</small>':'')+'</li>')
   }
   shut()
   const md=b.entries.map(e=>{
    const link=e.nodes.find(n=>Array.isArray(n.h))?.h??e.go
    const title=this.inline(e.nodes,{bare:true}).md
    return (e.bold?'': '  ')+'- '+(link?'['+title+']('+this.href(link)+')':title)+(e.at?' (p. '+e.at+')':'')
   }).join('\n')
   return {html:html.trim(),md}
  }
  }
  throw Error('Unknown block '+b.type)
 }
 table(b,id){
  const t=b.table
  if(!t)throw Error('Table without rows on page '+b.page)
  const width=b.region?b.region[2]-b.region[0]:400
  const cols=Math.max(...t.rows.map(r=>r.length))
  const cells=t.rows.map((r,y)=>{
   let out='',skip=0
   for(let x=0;x<cols;x++){
    if(skip){skip--;continue}
    if(x===0&&t.rowspans?.some(([start,h])=>y>start&&y<start+h))continue
    const height=x===0?t.rowspans?.find(([start])=>start===y)?.[1]??1:1
    const span=t.spans.find(s=>s[0]===y&&s[1]===x)?.[2]??1
    skip=span-1
    const c=this.inline((r[x]??[]).map(n=>({...n})))
    const head=y<t.head,side=!head&&((x===0&&t.rowhead)||t.sideColumns?.includes(x))
    const tag=c.html&&(head||side)?'th':'td'
    const align=span>1?'c':t.aligns[x]
    const depth=t.depths?.[y]
    const cue=depth?'<span class="sr-only">'+(depth===2?'For each triple. ':'For this candidate. ')+'</span>':''
    out+='<'+tag+(tag==='th'?' scope="'+(head?(span>1?'colgroup':'col'):height>1?'rowgroup':'row')+'"':'')+(span>1?' colspan="'+span+'"':'')+(height>1?' rowspan="'+height+'"':'')+(align&&align!=='l'?' class="is-'+align+'"':'')+'>'+cue+c.html+'</'+tag+'>'
   }
   return '<tr'+(t.depths&&y?' data-loop-depth="'+t.depths[y]+'"':'')+'>'+out+'</tr>'
  })
  const label=b.tag?.replace(/^\(|\)$/g,'')
  if(label)this.labels.push({label,page:b.page,anchor:b.eq})
  const name=t.depths?'Recognition algorithm':b.number?'Table '+b.number:label?'Equation '+label:'Table'
  const groups=[]
  for(let start=t.head;start<cells.length;){
   const size=t.rowspans?.find(([first])=>first===start)?.[1]??(t.rowspans?1:cells.length-start)
   groups.push('<tbody>'+cells.slice(start,start+size).join('')+'</tbody>')
   start+=size
  }
  const inner='<table'+(t.depths?' class="ed-program"':width<300?' class="ed-compact"':'')+'>'+(t.head?'<thead>'+cells.slice(0,t.head).join('')+'</thead>':'')+groups.join('')+'</table>'
  const caption=b.caption?.length?this.inline(b.caption):null
  const wrap=at=>'<div class="ed-table-wrap"'+at+' tabindex="0" role="region" aria-label="'+escape(name)+'">'+(label?'<span id="'+b.eq+'" data-source-page="'+b.page+'"></span>':'')+inner+(label?'<span class="eq-nos">('+escape(label)+')</span>':'')+'</div>'
  const mark=this.mark(b.page)+(b.aliases||[]).map(a=>'<span id="'+escape(a)+'" data-source-page="'+b.page+'"></span>').join('')
  if(t.depths){
   const steps=t.rows.map(([nodes],i)=>(i?'  '.repeat(t.depths[i])+'- ':'')+this.inline(nodes.map(n=>({...n}))).md)
   return {html:(mark?'<p class="ed-end">'+mark+'</p>':'')+wrap(id),md:steps[0]+'\n\n'+steps.slice(1).join('\n')}
  }
  const rows=t.rows.map(r=>'| '+Array.from({length:cols},(_,x)=>this.inline((r[x]??[]).map(n=>({...n}))).md.replaceAll('|','\\|')).join(' | ')+' |')
  rows.splice(Math.max(1,t.head),0,'|'+' --- |'.repeat(cols))
  return {html:b.number||caption?'<figure class="ed-table"'+id+'>'+mark+wrap('')+'<figcaption><strong>'+name+'.</strong> '+(caption?.html??'')+'</figcaption></figure>':(mark?'<p class="ed-end">'+mark+'</p>':'')+wrap(id),
   md:rows.join('\n')+(caption?'\n\n**'+name+'.** '+caption.md:label?'\n\n('+label+')':'')}
 }
 render(unit){
  markReadings(this.doc.id,unit)
  this.unit=unit;this.done=this.done??new Set();this.labels=[];this.figures=[];this.formulas=0
  const html=[],md=[]
  let first=['chapter','appendix'].includes(unit.kind)
  for(const b of unit.blocks){const r=this.block(b,{first});if(!r)continue;first=false;html.push(r.html);if(r.md)md.push(r.md)}
  if(first||['chapter','appendix'].includes(unit.kind)){
   const inside=this.doc.units.filter(u=>u.group===unit.group&&u!==unit)
   if(inside.length)html.push('<nav class="ed-sections" aria-label="Sections"><ol>'+inside.map(u=>'<li><a href="'+this.href([u.slug,''])+'"><span>'+escape(u.number||'·')+'</span>'+escape(plain(u.title))+'</a></li>').join('')+'</ol></nav>')
  }
  const missing=Object.entries(this.marks).filter(([p,a])=>a[0]===unit.slug&&!this.done.has(+p)).map(([p])=>+p)
  const extra=missing.map(p=>this.mark(p)).join('')
  let body=(extra?'<p class="ed-end">'+extra+'</p>\n':'')+html.join('\n')+'\n'
  // Count published expressions once. Tables and contents also render a
  // Markdown pass which must not inflate the verification record.
  return {slug:unit.slug,html:body,md:md.join('\n\n')+'\n',labels:this.labels,figures:this.figures,formulas:body.split('class="katex"').length-1,late:missing}
 }
}

/** The unit and block in which every physical page begins. */
function pageMarks(doc){
 const marks={},printed=p=>p>doc.offset?String(p-doc.offset):doc.book?ROMAN[p-1]:'front'
 const see=(p,slug)=>{if(p&&!marks[p])marks[p]=[slug,'p-'+printed(p)]}
 for(const u of doc.units){
  const visit=v=>{
   if(Array.isArray(v)){v.forEach(visit);return}
   if(!v||typeof v!=='object')return
   if(typeof v.page==='number')see(v.page,u.slug)
   for(const k of ['nodes','blocks','items','entries','title','head','caption'])if(v[k])visit(v[k])
  }
  for(let p=u.first;p<=u.first;p++)see(p,u.slug)
  visit(u.blocks)
  for(let p=u.first;p<=u.last;p++)see(p,u.slug)
 }
 return marks
}
const plain=nodes=>nodes.map(n=>n.s??(n.m??'')).join('').trim()

if(!isMainThread){
 const {id,part,of}=workerData
 const {doc,marks,captions}=load(id)
 const r=new Renderer(doc,marks,captions),out=[]
 doc.units.forEach((u,k)=>{if(k%of===part)try{out.push(r.render(u))}catch(e){out.push({slug:u.slug,error:e.message.slice(0,400)})}})
 for(const u of out)if(u.html){
  const {text,anchors,citations}=chapterHtml(u.html.replace(/<nav[\s\S]*?<\/nav>/g,''),{locateLinks:true})
  u.text=text;u.anchors=anchors;u.citations=citations
  u.blocks=[]
  for(const m of u.html.matchAll(/<section class="edition-(result|proof)" id="([^"]+)"(?: data-source-page="(\d+)")?>([\s\S]*?)<\/section>/g)){
   const t=chapterHtml(m[0]).text,kind=m[2].split('-')[0],number=kind==='proof'?undefined:m[2].slice(kind.length+1)
   u.blocks.push({id:m[2],kind,...(number?{number}:{}),text:t,page:+m[3],offset:anchors.find(a=>a.id===m[2]).offset,anchor:m[2]})
  }
 }
 parentPort.postMessage(out)
}
function load(id){
 const doc=JSON.parse(zlib.gunzipSync(fs.readFileSync('research-audit/'+id+'/edition.json.gz')))
 const file='research-audit/'+id+'/figures.json'
 return {doc,marks:pageMarks(doc),captions:fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{}}
}
async function main(){
 const id=process.argv[2],write=process.argv.includes('--write'),of=+(process.argv.find(a=>a.startsWith('--workers='))?.slice(10)??4)
 const {doc}=load(id)
 const parts=await Promise.all(Array.from({length:of},(_,part)=>new Promise((ok,no)=>{const w=new Worker(new URL(import.meta.url),{workerData:{id,part,of},argv:process.argv.slice(2)});w.on('message',ok);w.on('error',no)})))
 const made=new Map(parts.flat().map(u=>[u.slug,u]))
 const errors=[...made.values()].filter(u=>u.error)
 if(errors.length){console.log(errors.length+' units failed');for(const e of errors.slice(0,40))console.log(e.slug,e.error);process.exitCode=1;return}
 // Every internal link must reach an anchor that exists.
 const targets=new Set()
 for(const u of made.values()){targets.add(u.slug);for(const m of u.html.matchAll(/\sid="([^"]+)"/g)){const t=u.slug+'#'+m[1];if(targets.has(t))throw Error('Duplicate anchor '+t);targets.add(t)}}
 for(const [slug,labels] of Object.entries(readingTargets[id]||{}))
  for(const [,key] of labels)if(!targets.has(slug+'#reading-'+key))throw Error('Check the unnumbered passage '+slug+' '+key)
 let links=0;const broken=new Set()
 for(const u of made.values())for(const m of u.html.matchAll(/href="\/research\/([^"/]+)\/([^"]+)"/g))if(m[1]===id){links++;if(!targets.has(m[2]))broken.add(m[2])}
 if(broken.size){console.log('Broken links',[...broken].slice(0,30));process.exitCode=1;return}
 const root='content/research-editions/'+id,gz=doc.book,files=new Map(),units={},chapters=[]
 for(const u of doc.units){
  const r=made.get(u.slug)
  const c={slug:u.slug,title:plain(u.title),number:u.number||''}
  if(gz)c.partGroup=u.group
  c.firstPage=u.first;c.lastPage=u.last
  units[u.slug]={labelLocations:r.labels,equationLabels:r.labels.length,htmlSha256:sha(r.html),markdownSha256:sha(r.md),formulas:r.formulas,firstPage:u.first,lastPage:u.last,...(r.figures.length?{figures:r.figures}:{})}
  if(gz){
   const h=zlib.gzipSync(r.html,{level:9}),t=zlib.gzipSync(JSON.stringify({version:1,slug:u.slug,text:r.text,anchors:r.anchors,blocks:r.blocks,citations:r.citations}),{level:9})
   Object.assign(c,{pageStart:u.first,pageEnd:u.last,compiled:true,htmlGzBytes:h.length,txtGzBytes:t.length})
   units[u.slug].htmlGzSha256=sha(h);units[u.slug].textGzSha256=sha(t)
   files.set(root+'/'+u.slug+'.html.gz',h);files.set(root+'/text/'+u.slug+'.txt.gz',t)
  }else{files.set(root+'/'+u.slug+'.html',r.html);files.set(root+'/'+u.slug+'.md',r.md)}
  chapters.push(c)
 }
 const pdf='public/publications/research-editions/'+id+(fs.existsSync('public/publications/research-editions/'+id+'/paper.pdf')?'/paper.pdf':'.pdf')
 const pdfSha256=sha(fs.readFileSync(pdf))
 files.set(root+'/chapters.json',JSON.stringify(chapters,null,gz?1:2)+'\n')
 files.set('research-audit/'+id+'/pdf-comparison.json',JSON.stringify({...(gz?{storageMode:'gz'}:{}),pdfSha256,pdfSHA256:pdfSha256,physicalPages:doc.pages,sourceSha256:sha(fs.readFileSync('research-audit/'+id+'/edition.json.gz')),units,
  chapters:chapters.map(({slug})=>({url:'/research/'+id+'/'+slug,htmlSHA256:units[slug].htmlSha256,...(gz?{htmlGzSHA256:units[slug].htmlGzSha256,txtGzSHA256:units[slug].textGzSha256}:{markdownSHA256:units[slug].markdownSha256})}))},null,1)+'\n')
 const record='research-audit/'+id+'/pdf-comparison.json'
 const ledger=JSON.parse(files.get(record))
 manuscript(id,chapters,slug=>made.get(slug).md,files,ledger)
 files.set(record,JSON.stringify(ledger,null,1)+'\n')
 let changed=0
 for(const [path,body] of files){
  const same=fs.existsSync(path)&&sha(fs.readFileSync(path))===sha(body)
  if(same)continue
  changed++
  if(!write&&changed<=10)console.log('Differs:',path)
  if(write){fs.mkdirSync(path.replace(/\/[^/]+$/,''),{recursive:true});fs.writeFileSync(path,body)}
 }
 const all=[...made.values()]
 console.log(id,chapters.length,'units',all.reduce((n,u)=>n+u.formulas,0),'formulas',targets.size,'anchors',links,'internal links',all.reduce((n,u)=>n+u.labels.length,0),'equation labels',all.reduce((n,u)=>n+u.figures.length,0),'figures',all.reduce((n,u)=>n+u.blocks.length,0),'results and proofs',(all.reduce((n,u)=>n+u.html.length,0)/1e6).toFixed(1)+' MB html',changed,write?'files written':'files differ')
 const late=all.flatMap(u=>u.late);if(late.length)console.log('pages marked at the start of their unit',late.length,late.slice(0,20))
 if(changed&&!write)process.exitCode=1
}
if(isMainThread)await main()
