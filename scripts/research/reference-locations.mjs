// A printed citation at the beginning of a line can resemble a declaration.
// Each correction is checked against the adjoining text and its destination
// within that version. Preserve every old ID, even for reclassified excerpts.
import pins from '../../content/research-editions/reference-locations.json' with {type:'json'}

const byPaper=Object.groupBy(pins.mentions,v=>v.id.split(':')[0])
const bySection=Object.groupBy(pins.printed,v=>v.paper+':'+v.section)
const ambiguousLabels=new Set(pins.ambiguous.map(v=>v.id.split(':').slice(0,3).join(':')))

export function addPrintedResults(p,s,add,digest){
  for(const {kind,number,title,start,end,hash} of bySection[p.id+':'+s.id]||[]){
    const text=s.text.slice(start,end)
    if(digest(text)!==hash)throw Error('Check printed statement '+title)
    const row=add(kind,number,title,text,start,{number,scope:'source-passage'})
    if(row.id!==p.id+':'+kind+':'+number)throw Error('Duplicate printed number '+row.id)
  }
}

export function resolveReferences(p,records,digest){
  if(!p.extraction)return
  const group=byPaper[p.id]||[]
  const ambiguous=pins.ambiguous.filter(v=>v.id.startsWith(p.id+':'))
  if(!group.length&&!ambiguous.length)return
  const rows=new Map(records.map(r=>[r.id,r]))
  const sections=new Map(p.sections.map(s=>[s.id,s]))
  function validate(pin){
    const r=rows.get(pin.id)
    if(!r||r.url!==pin.url||digest(r.text)!==pin.hash||r.annotation)
      throw Error('Review printed reference '+pin.id)
    return r
  }
  for(const pin of ambiguous){
    const r=validate(pin)
    r.scope='Two different statements have this printed number in this archive. Use the page and title to distinguish them.'
    r.title+=' · p. '+r.page
  }
  // Validate all hashes before joining. A statement used as the target
  // of one citation may itself contain a reference to a third result.
  for(const pin of group){
    validate(pin)
    const to=rows.get(pin.refersTo)
    if(!to||digest(to.text)!==pin.targetHash)throw Error('Recheck cited result '+pin.refersTo)
    for(const proof of pin.proofs||[])validate(proof)
  }
  const children=Object.groupBy(records.filter(r=>r.parent),r=>r.parent)
  for(const pin of group){
    const r=rows.get(pin.id), to=rows.get(pin.refersTo)
    const label=to.kind[0].toUpperCase()+to.kind.slice(1)+' '+to.number
    const enclosing=rows.get(pin.enclosing)
    if(pin.enclosing&&!enclosing)throw Error('Missing enclosing statement '+pin.enclosing)
    if(pin.joined){
      const joined=sections.get(r.section).text.slice(enclosing.offset,r.offset+r.text.length)
      if(enclosing.section!==r.section||digest(joined)!==pin.joined||
        !joined.startsWith(enclosing.text)||!joined.endsWith(r.text)||enclosing.annotation)
        throw Error('Check interrupted argument '+r.id)
      enclosing.text=joined
      enclosing.scope='passage-check-boundaries'
    }
    for(const proof of pin.proofs||[]){
      const argument=rows.get(proof.id)
      if(p.id+':'+argument.proofTarget!==r.id||enclosing.section!==r.section)
        throw Error('Check proof of '+pin.enclosing)
      argument.proofTarget=pin.enclosing.slice(p.id.length+1)
      argument.proofBasis='The argument follows the enclosing statement. A reference to '+label+' interrupts the statement across a line break.'
    }
    Object.assign(r,{title:(pin.type||'Reference')+' · '+label+' · p. '+r.page,kind:'passage',status:'context',
      scope:'internal-citation',localCitation:to.id})
    delete r.number
    if(enclosing)r.parent=enclosing.id
    // Old automatic clause splits on a citation cannot be used as
    // the hypotheses or conclusion of the result being cited.
    for(const child of children[r.id]||[]){
      if(!enclosing||child.origin!=='clause-extraction')throw Error('Recheck citation context '+child.id)
      Object.assign(child,{kind:'passage',status:'context',parent:enclosing.id,scope:'citation-context',
        title:'Excerpt around '+label+' · p. '+r.page,origin:'clause-excerpt'})
    }
  }
}

// A preserved ID can denote a reference in an overview that occurred
// before the declaration. Resolve the label to the latter. An ambiguous
// number alone must never choose between separate printed statements.
export function targetOf(id,lookup){
  return ambiguousLabels.has(id)?undefined:lookup.get(id)?.localCitation||id
}
