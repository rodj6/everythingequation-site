/** A small, server-readable route index. Only source-backed results and
 * named definitions get entries. A proof can belong to several results,
 * or appear in another section. All routes come from checked graph edges.
 */
import {readingFor} from './argument-guide.mjs'

const supported=new Set(['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries'])
const results=new Set(['theorem','lemma','corollary','proposition','claim'])
export function readingIndex(p,rows,edges){
  if(!supported.has(p.id))return null
  const base='/research/'+p.id+'/'
  const byId=new Map(rows.map(r=>[r.id,r]))
  const bySection=new Map(p.sections.map(s=>[s.id,s]))
  const links=new Map(),targets=new Set()
  const chapters=Object.create(null)
  const chapter=s=>chapters[s]??={entries:[],returns:[]}
  function locator(id){
    const r=byId.get(id)
    if(!r||!r.url.startsWith(base+r.section)||!r.page)throw Error('Recheck article route '+id)
    const s=bySection.get(r.section)
    if(!s || (r.url!==s.url&&!s.anchors.some(a=>r.url===s.url+'#'+a.id)) || (r.url===s.url&&r.offset!==0))
      throw Error('Recheck article anchor '+id)
    return {id,kind:r.kind,title:r.title,url:r.url,page:r.page}
  }
  function connect(target,source,role,edge){
    const ref=locator(source),topic=locator(target)
    const options=links.get(target)??[]
    if(options.some(v=>v.id===source&&v.role===role))throw Error('Repeated reading route '+source)
    options.push({...ref,role,edge})
    links.set(target,options)
    if((role==='proof'||role==='argument')&&byId.get(source).section!==byId.get(target).section)
      chapter(byId.get(source).section).returns.push({subject:topic,from:ref,role,edge})
  }
  for(const e of edges){
    if(e.type!=='proof-of'&&e.type!=='discussion-of')continue
    for(const src of e.sources){
      const s=byId.get(src)
      if(!s||!byId.has(e.target))throw Error('Cross-work argument requires review '+e.id)
      const proof=e.type==='proof-of'
      if(proof)targets.add(e.target)
      const role=proof?(s.origin==='editorial-argument-locator'||s.scope==='source-passage'?'argument':'proof'):
        s.origin==='editorial-reading-locator'?'discussion':'context'
      connect(e.target,src,role,e.id)
    }
  }
  if(p.id==='reflective-mathematics'){
    for(const r of rows){
      if(!results.has(r.kind))continue
      const c=readingFor(r.number)
      if(!c?.reference)continue
      const source=p.id+':'+c.reference
      const ref=edges.find(e=>e.type==='references'&&e.sources.includes(r.id)&&e.target===source)
      if(!ref)throw Error('Missing source pointer '+r.id)
      connect(r.id,source,'source',ref.id)
    }
  }
  const sorted=rows.filter(r=>targets.has(r.id)||results.has(r.kind)||
    (r.kind==='definition'&&r.origin!=='passage-match')).sort((a,b)=>a.offset-b.offset)
  for(const r of sorted){
    const choices=(links.get(r.id)||[]).sort((a,b)=>a.page-b.page||byId.get(a.id).offset-byId.get(b.id).offset)
    if(results.has(r.kind)&&!choices.length)throw Error('No reading for '+r.id)
    const headings=choices.flatMap(c=>byId.get(c.id).headings||[])
    for(const h of headings){
      const s=bySection.get(r.section)
      if(!s.text.startsWith(h.title,h.offset)||!s.anchors.some(a=>h.url===s.url+'#'+a.id&&a.page===h.page))
        throw Error('Unresolved reading heading '+h.url)
    }
    chapter(r.section).entries.push({...locator(r.id),choices,...(headings.length?{headings}:{})})
  }
  const ordered=Object.fromEntries(p.sections.filter(s=>chapters[s.id]).map(s=>[s.id,chapters[s.id]]))
  return {id:p.id,version:p.version,chapters:ordered}
}
