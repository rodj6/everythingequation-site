// Projection of the current graph. This is never an input to discovery.
import assert from 'node:assert/strict'
const root='/arithmetic/observatory'
const recordLink=id=>'/discovery?paper='+id.split(':')[0]+'&record='+encodeURIComponent(id)+'#index'

export function relationParts(summaries,groups){
  const local=new Map(summaries.map(r=>[r.id,r]))
  for(const row of summaries)row.relations=[]
  for(const [i,group] of groups.entries()){
    for(const id of new Set(group.flatMap(edge=>[...edge.sources,edge.target]))){
      local.get(id)?.relations.push(i)
    }
  }
}

// Use the guide and scene order of the exhibit. A page without a discrete
// mathematical record keeps its chapter fragment and qualification.
export function illustrations(guides,views,works,records){
  const keys=new Set()
  const items=guides.map(({slug,name,question,scope,sources})=>{
    assert.ok(/^[a-z0-9-]+$/.test(slug)&&!keys.has(slug)&&question&&scope,'Invalid instrument '+slug)
    keys.add(slug)
    const url=root+'/'+slug
    const passages=sources.map(({label,href,page,record})=>{
      const base={label,url:href,page}
      const [,paper,chapter,anchor]=/^\/research\/([\w-]+)\/([\w-]+)#(.+)$/.exec(href)||[]
      if(!paper){
        assert.ok(!record&&/^\/observatory\/[\w-]+\.pdf#page=\d+$/.test(href),'Unknown illustration source '+href)
        return {...base,kind:'supplement'}
      }
      const work=works.get(paper)
      const unit=work?.sections.find(s=>s.id===chapter)
      assert.ok(work?.status==='current'&&unit&&Number.isInteger(page)&&page>0,'Review illustration chapter '+href)
      const pdf=work.pdfUrl+'#page='+page
      if(!record){
        assert.ok(unit.anchors.some(x=>x.id===anchor),'Missing illustration anchor '+href)
        return {...base,kind:'passage only',paper,pdf}
      }
      const r=records.get(record)
      assert.ok(r&&r.paper===paper&&r.section===chapter&&r.url===href&&r.page===page,'Stale instrument citation '+href)
      return {...base,kind:'indexed',paper,pdf,record}
    })
    assert.ok(passages.some(p=>p.paper),'Missing research source for '+slug)
    return {id:'observatory:'+slug,name,url,question,scope,examples:[],passages}
  })
  for(const [key,view] of Object.entries(views)){
    const item=items[view.state.scene]
    assert.ok(item&&/^\d\d_/.test(key),'Invalid saved view '+key)
    item.examples.push(item.url+'?plate='+key.slice(0,2))
  }
  return items
}

// Exact words after removing a heading number and collapsing whitespace.
// This is a locator for parallel passages. Local definitions may differ.
function parallels(records){
  const groups=new Map(), peers=new Map()
  for(const r of records.values()){
    if(r.publicationStatus!=='current'||!['lemma','theorem','corollary','proposition','claim'].includes(r.kind))continue
    const body=r.text.replace(/^[#*\s]*(?:Main )?(?:Proposition|Theorem|Corollary|Lemma|Claim) [A-Z0-9.]+\s*/,'').replace(/\s+/g,' ')
    if(body.length<120)continue
    if(!groups.has(body))groups.set(body,[])
    groups.get(body).push(r)
  }
  for(const group of groups.values())if(group.length>1){
    for(const r of group)peers.set(r.id,group.filter(x=>x.paper!==r.paper).sort((a,b)=>a.id<b.id?-1:1))
  }
  return peers
}

export function publishTrails({works,records,edges,candidates,locations,guides,views,output}){
  const instruments=illustrations(guides,views,works,records)
  const peers=parallels(records)
  const proofs=Object.groupBy(edges.filter(e=>e.type==='proof-of'),e=>e.target)
  const short=r=>({id:r.id,url:r.url,version:r.version,record:locations.get(r.id).record})
  const locate=id=>{
    const r=records.get(id), work=works.get(r.paper)
    const {text,relations}=locations.get(id)
    return {...short(r),paper:r.paper,kind:r.kind,title:r.title,origin:r.origin,status:r.status,
      review:r.review,section:r.section,domain:r.domain,transcriptionWarning:r.transcriptionWarning,
      edition:work.doi||work.identifier||work.version,pdf:work.pdfUrl,workIndex:'/research-data/work/'+r.paper+'.json',
      text,relations,explore:recordLink(id),
      ...(r.parent&&{parent:short(records.get(r.parent))}),
      proofLocators:(proofs[id]||[]).map(e=>({...short(records.get(e.sources[0])),status:e.status,reason:e.reason})),
      sameWording:(peers.get(id)||[]).map(short)}
  }
  const questions=candidates.map(discovery=>{
    const {id,sources,target,title,domains,type,status,method,origin}=discovery
    const endpoints=[...sources,target].map(locate)
    const direct=new Set([...sources,target])
    const related=new Set(endpoints.flatMap(e=>e.sameWording.map(x=>x.id)))
    const examples=instruments.flatMap(item=>item.passages.filter(p=>p.record&&(direct.has(p.record)||related.has(p.record)))
      .map(p=>({instrument:item.id,url:item.url,examples:item.examples,scope:item.scope,cited:p.record,
        match:direct.has(p.record)?'exact record':'same wording only'})))
    const explore='/discovery#'+id
    const path=output('trail/'+id+'.json',{discovery,endpoints,illustrations:examples,explore,
      scope:'Read the cited texts and verify all conditions. Proof links are locators. Shared wording and finite illustrations supply no premises.'})
    return {id,title,sources,target,domains,type,status,method,origin,path,explore,
      instruments:[...new Set(examples.map(e=>e.instrument))]}
  })
  for(const item of instruments){
    for(const p of item.passages)if(p.record)p.endpoint=locate(p.record)
    item.questions=questions.filter(q=>q.instruments.includes(item.id)).map(q=>q.path)
  }
  const examples=output('illustrations.json',{scope:'Interactive illustrations only. Follow the original citations for hypotheses and proofs.',instruments})
  return output('trails.json',{scope:'Active questions in queue order. Each path gives the proposal, limits, next test, chapter and individual evidence parts. Only the cited manuscript speaks for its authors.',
    works:'/research-data/papers.jsonl',illustrations:examples,observatory:root+'/manifest.json',questions})
}
