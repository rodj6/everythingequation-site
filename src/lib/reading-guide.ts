import fs from 'node:fs'
import path from 'node:path'
import { escHtml as escape } from './streamed-edition'

type Location = { id:string; title:string; kind:string; url:string; page:number }
type Role = 'source'|'proof'|'argument'|'context'|'discussion'
type Choice = Location & {role:Role}
type Heading = Pick<Location,'title'|'page'|'url'>
type Entry = Location & {choices:Choice[]; headings?:Heading[]}
type Chapter = {entries:Entry[]; returns:{subject:Location;from:Location;role:Role}[]}
type Guide = {id:string; chapters:Record<string,Chapter>}
const supported=new Set(['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries'])
const books=new Map<string,Guide>()

// The streamed monograph and static pages share identical native links. Only
// this small route index is used here, never any full record or edge shard.
export function readingGuide(id:string,section:string):string {
  if(!supported.has(id))return ''
  let guide=books.get(id)
  if(!guide){
    const file=path.join(process.cwd(),'public','research-data','reading',id+'.json')
    const data:Guide=JSON.parse(fs.readFileSync(file,'utf8'))
    if(data.id!==id)throw Error('Reading index belongs to a different edition')
    guide=data
    books.set(id,guide)
  }
  const chapter=guide.chapters[section]
  if(!chapter)return ''
  const url='/research/'+id+'/'+section
  const subject=(row:Heading)=>row.title.replace(/\$([A-Z])\$/g,'$1').replace(/\.$/,'')
  const to=(row:Heading)=>{
    if(!row.url.startsWith('/research/'+id+'/'))throw Error('Out-of-edition reading target')
    return row.url===url?'#reading-text':row.url.startsWith(url+'#')?row.url.slice(url.length):row.url
  }
  const anchor=(row:Heading,label:string,context?:string)=>
    '<a href="'+escape(to(row))+'"'+(context?' aria-label="'+escape(label+' · '+context)+'"':'')+'>'+escape(label)+'</a>'
  const graph=(row:Location)=>'<a class="ed-record" href="/discovery?paper='+id+'&amp;record='+encodeURIComponent(row.id)+
    '#index" aria-label="Graph · '+escape(subject(row))+'">Graph ↗</a>'
  function description(choice:Choice){
    if(choice.role==='source')return choice.kind==='reference'?'Reference '+choice.id.split(':').at(-1):subject(choice).split(' (')[0]
    return {proof:'Proof',argument:'Argument',discussion:'Discussion',context:'Context'}[choice.role]
  }
  const items=chapter.entries.map(row=>{
    // Several cautions and a corresponding proof can share a printed anchor.
    const byPlace=new Map<string,Choice[]>()
    for(const choice of row.choices){
      const group=byPlace.get(choice.url)??[]
      group.push(choice)
      byPlace.set(choice.url,group)
    }
    const places=[...byPlace.values()]
    const seen:Record<string,number>={}
    const links=places.map(group=>{
      const first=group[0]
      const name=group.map(description).join(' and ')
      const repeat=places.filter(g=>g.map(description).join(' and ')===name).length>1
      seen[name]=(seen[name]??0)+1
      return anchor(first,name+(repeat?' '+seen[name]:'')+' · p. '+first.page,subject(row))
    })
    const paths=row.headings?.length?
      '<details class="ed-stages"><summary>Section headings ('+row.headings.length+')</summary><ol>'+
      row.headings.map(h=>'<li>'+anchor(h,subject(h)+' · p. '+h.page)+'</li>').join('')+
      '</ol></details>':''
    return '<li data-entry="'+escape(row.id)+'">'+anchor(row,subject(row)+' · p. '+row.page)+
      '<div class="ed-proof-links">'+[...links,graph(row)].join('')+'</div>'+paths+'</li>'
  })
  for(const {subject:topic,from,role} of chapter.returns){
    const label=role==='proof'?'Proof here':'Argument here'
    items.push('<li data-return="'+escape(from.id)+'">'+anchor(topic,subject(topic)+' · p. '+topic.page)+
      '<div class="ed-proof-links">'+anchor(from,label+' · p. '+from.page,subject(topic))+graph(topic)+'</div></li>')
  }
  const explanation=chapter.entries.some(r=>r.choices.some(q=>q.role==='discussion'||q.role==='argument'))?
    ' An argument can cover one part of a result. Discussion links include qualifications and examples.':''
  const title=!chapter.returns.length&&chapter.entries.every(r=>r.kind==='definition')?'Definitions':'Statements and proofs'
  return '<details class="ed-arguments" id="ed-argument-index"><summary>'+title+'</summary>'+
    '<nav aria-label="'+title+' in this section"><p>Page numbers refer to the PDF.'+explanation+
    '</p><ol>'+items.join('')+'</ol></nav></details>'
}
