/** Bibliographic provenance, as distinct from inferred proof inputs.
 * Each record has a route back to its section. Reading order follows the
 * publication, including front and back matter. Index and contents links
 * remain in the complete section's citations, outside the argument graph.
 */
import bibliography from '../../content/research-editions/bibliography.json' with {type:'json'}
const indexPages=new Set(['contents','subject-index','notation-index','principal-results','list-of-figures','list-of-tables'])
const references=Object.groupBy(bibliography,r=>r.reference.split(':')[0])
const cited=Object.groupBy(bibliography,r=>r.work)

// A citation identifies a publication, not an arbitrary theorem in it.
// Each reviewed entry binds the actual printed reference to both the title
// and the catalogue identifier. The two Hexagon links are title matches.
export function resolveBibliography(p,records,digest){
  // A single excerpt supplied to extract() is not a publication. Only a
  // registered adapter can supply source editions and reading order.
  if(!p.extraction)return
  for(const {reference,work,doi,localIdentifier,localTitle,digest:hash} of references[p.id]||[]){
    const entry=records.find(r=>r.id===reference)
    if(entry?.kind!=='reference'||digest(entry.text)!==hash||!entry.text.includes(doi)||entry.cites)
      throw Error('Review bibliography '+reference)
    entry.cites={id:work+':publication:edition',doi,localIdentifier,title:localTitle,exact:doi===localIdentifier}
  }
  const identifier=p.doi||p.identifier||p.registryId||p.id
  if(!identifier||cited[p.id]?.some(b=>b.localIdentifier!==identifier||b.localTitle!==p.title))
    throw Error('Review cited edition '+p.id)
  const first=records.find(r=>r.kind==='section')
  if(!first||!p.url||!p.title)throw Error('Missing publication opening '+p.id)
  const kind=['guide','problem','article'].includes(p.kind)?'collection':'publication'
  records.push({id:p.id+':'+kind+':edition',kind,paper:p.id,title:p.title,
    text:[p.title,identifier,p.version&&'Version '+p.version].filter(Boolean).join('\n'),
    section:p.sections[0].id,offset:0,url:p.url,version:p.version||p.doi||p.date||null,
    status:'context',origin:'edition-metadata',publicationStatus:p.status,review:'unreviewed',
    domain:p.domain,structures:[],identifier,opensWith:first?.id,
    scope:'Catalogue identity. Follow the reading units for the complete public text.'})
}
const primary=/^(?:proof|equation|theorem|definition|lemma|corollary|example|proposition|remark|table|figure|reference|claim)$/
const numeric=/^#(?:proof|eq|theorem|definition|lemma|corollary|example|proposition|remark|table|figure|ref)(?:-|$)/
const opening=(s,offset)=>s.text.slice(offset).trimStart().split(/\n\n/)[0].trim()
const scope='Section opening. Retrieve the full text by section ID in textParts.'
const member=(s,r)=>(!r.parent||['table','figure','equation'].includes(r.kind))&&r.kind!=='section'&&r.origin!=='passage-match'&&
  (r.scope==='manuscript-block'||r.scope==='source-passage'||r.origin==='editorial-argument-locator'||primary.test(r.kind))&&
  s.text.slice(r.offset).trimStart().startsWith(r.text)

export function resolveEditionLinks(paper,records){
  if(!paper.extraction)return
  const transcript=paper.extraction==='pdf-math-transcription'
  const groups=Object.groupBy(records,r=>r.section)
  const sections=new Map()
  let previous
  for(const s of paper.sections){
    const items=groups[s.id]||[]
    const head={id:paper.id+':section:'+s.id,kind:'section',title:s.title,text:opening(s,0),paper:paper.id,
      version:paper.version||paper.doi||paper.date||null,domain:paper.domain,section:s.id,url:s.url,offset:0,page:s.page??null,
      publicationStatus:paper.status,origin:'edition-order',scope,review:'unreviewed',status:'context',structures:[]}
    if(!head.text||!head.title||!head.url||(transcript&&!head.page))throw Error('Missing opening '+s.url)
    if(previous)head.follows=previous.id
    previous=head
    records.push(head)
    // A position in a chapter supplies provenance even when the source
    // adapter does not expose a link map. The two claims stay separate.
    for(const r of items)if(!r.parent)r.sectionRecord=head.id
    if(paper.kind==='article'){
      const refs=items.filter(r=>r.kind==='reference'&&r.url.startsWith(s.url+'#source-'))
      const byTarget=new Map(refs.map(r=>[r.url,r]))
      const pinned=new Map()
      for(const m of s.text.matchAll(/\[(\d+)\]\(#source-\1\)/g)){
        const url=s.url+'#source-'+m[1], target=byTarget.get(url)
        if(!target)throw Error('Missing numbered article citation '+url)
        if(!pinned.has(target.id))pinned.set(target.id,{record:target.id,locators:[]})
        pinned.get(target.id).locators.push({offset:m.index,url})
      }
      if(pinned.size)head.readingLinks=[...pinned.values()]
    }
    if(!transcript)continue
    const byURL=new Map([[s.url,head]])
    // Several derived records can inherit the same URL. Only a manuscript
    // object itself may represent a specific result or display destination.
    const passage=items.filter(r=>member(s,r)).sort((a,b)=>a.text.length-b.text.length)
    for(const r of items){
      if((r.parent&&!['equation','table','figure'].includes(r.kind))||!r.url.includes('#'))continue
      if(!primary.test(r.kind)&&!passage.includes(r))continue
      const fragment=r.url.slice(s.url.length+1)
      if(!s.anchors.some(a=>a.id===fragment))throw Error('Missing source anchor '+r.url)
      const score=(r.kind==='reference'?'ref':r.kind)===(fragment.split('-')[0]==='eq'?'equation':fragment.split('-')[0])?3:
        r.scope==='manuscript-block'?2:r.scope==='source-passage'?1:0
      if((byURL.get(r.url)?.rank??-1)<score)byURL.set(r.url,{row:r,rank:score})
    }
    sections.set(s.url,{s,head,byURL,passage})
  }
  for(const {s,head,passage} of sections.values()){
    for(const c of s.citations||[]){
      const [url,fragment]=c.url.split('#'), target=sections.get(url)
      if(!target||!Number.isInteger(c.offset)||c.offset<0||c.offset>=s.text.length||
         fragment&&!target.s.anchors.some(a=>a.id===fragment))throw Error('Missing citation locator '+s.url+' to '+c.url)
      if(indexPages.has(s.id))continue
      const row=target.byURL.get(c.url)?.row
      if(!row&&fragment&&numeric.test('#'+fragment))throw Error('No record at a numbered citation '+c.url+' from '+s.url)
      const to=row||target.head
      const from=passage.find(r=>r.offset<=c.offset&&c.offset<r.offset+r.text.length)||head
      if(from===to)continue
      const local=(from.readingLinks??=[])
      let entry=local.find(x=>x.record===to.id)
      if(!entry){entry={record:to.id,locators:[]};local.push(entry)}
      // Keep the full URL of a subsection even when its enclosing section
      // is the graph endpoint. No page estimate is asserted for a link.
      entry.locators.push({offset:c.offset,url:c.url})
    }
  }
}
