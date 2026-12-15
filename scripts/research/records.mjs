import {createHash} from 'node:crypto'
import {classify,problemRecords} from './discovery.mjs'
export const digest=value=>createHash('sha256').update(typeof value==='string'?value:JSON.stringify(value)).digest('hex')
const key=s=>digest(s).slice(0,16)
const clean=s=>s.replace(/^[\s#>*_]+/,'').trim()
const first=s=>clean(s).split('\n')[0].slice(0,160)

const results=new Set(['theorem','lemma','proposition','corollary','claim'])
const header=/^[ \t]*(?:[#>*_]+[ \t]*)*\[?(Theorem|Lemma|Proposition|Corollary|Definition|Assumption|Claim|Conjecture|Example|Counterexample|Obstruction|Open problem|Question|Construction|Remark|Proof)(?:[ \t*]+((?:[A-Z]{0,3}[.-]?)?\d+(?:[.-]\d+)*[a-z]?|[A-Z](?:\.\d+)*))?(?=[\] \t.:()*\n]|$)/gm
const methods=[
 ['Hadamard determinant inequality',/Hadamard.{1,3} (?:determinant )?inequality/i],
 ['Bounded affine compactness',/bounded affine compactness/i],
 ['Multiplicative amplification',/signed amplification|tensor.power amplification|amplification lemma/i],
 ['Gaussian tail law',/Gaussian (?:law|tail|steps?)|bivariate (?:Gaussian|normal)/i],
 ['Normalised trace',/normali[sz]ed (?:field )?trace/i],
 ['Supermodularity and flags',/supermodular|upper concave hull/i],
 ['Unimodular reduction',/unimodular (?:change|operation|basis|matrix|completion)/i],
 ['Schur complement',/Schur complement/i],['Cauchy–Schwarz inequality',/Cauchy.{1,4}Schwarz/i],['Chabauty method',/Chabauty/i],['Compactness argument',/by compactness|compactness argument/i],
 ['Polar decomposition',/polar decomposition/i],['Borel summation',/Borel summ/i],['Two-cover descent',/two.cover descent/i],['Gram factorisation',/Gram (?:matrix|factor|representation)/i],['Spectral theorem',/spectral theorem/i],['Induction',/by induction|induction on/i],['Contradiction',/by contradiction|contradicts|a contradiction/i],['Gronwall inequality',/Gronwall/i],['Fourier transform',/Fourier transform/i],['Laplace transform',/Laplace transform/i],['Lagrange multipliers',/Lagrange multiplier/i],['Monotone convergence',/monotone convergence/i],['Dimension count',/dimension count/i],['Cohomology',/cohomolog/i],['Separation argument',/Hahn.Banach|separating hyperplane/i],['Stinespring dilation',/Stinespring/i]
]
function blocks(s,paper){
 const arithmetic=['sequence-fields','measured-subspaces','fixed-prime'].includes(paper)
 if(s.blocks)return s.blocks.map(b=>({...b,kind:b.kind||b.id.split('-')[0],number:b.number||b.id.split('-').slice(1).join('-')}))
 const list=[...s.text.matchAll(header)].filter(m=>{
   if(s.statementOffsets&&m[1]!=='Proof')return s.statementOffsets.some(o=>Math.abs(m.index-o)<=3)
   const tail=s.text.slice(m.index+m[0].length,m.index+m[0].length+48)
   if(m[2]&&/^(?:\((?:\d+|[ivx]+|[a-z])\)|\.\d|[),;]|[ \t]+[a-z])/.test(tail))return false
   if(/^\s*(?:through|via|here|follows|appears|asserts|allows|establishes|uses|below|above)\b/.test(tail))return false
   if(m[1]==='Proof')return /^(?:\s*of |[.:\n*]|$)/.test(tail)||arithmetic&&/^ (?:by composition|up to the return)/.test(tail)
   return m[2]?!/^ (?:governs |establishes |describes |states |yields |is |and |in |shows |gives |applies |of |implies |proves |requires |yields |says |also |for |can |provides )/.test(tail):/^[*.:(\n]/.test(tail)||/^[#>_*]/.test(m[0])
 })
 // Some arguments return after intervening lemmas, or in another chapter.
 if(arithmetic) {
   for(const m of s.text.matchAll(/^Completion of the proof of Theorem [0-9.]+/gm)){
     m[1]='Proof'
     list.push(m)
   }
   list.sort((a,b)=>a.index-b.index)
 }
 return list.map((m,i)=>{
  const offset=m.index,kind=m[1].toLowerCase().replace('open problem','problem')
  const body=s.text.slice(offset,list[i+1]?.index).split(/\n(?=#{1,5} )|(?<=∎|□)\s*\n/)[0].trim()
  const text=kind==='proof'?body:body.split(/\n\n(?=(?:We |The next |This |To see |In particular, we ))/)[0]
  return {offset,kind,number:m[2],text}
 }).filter(b=>b.text.length>8&&!/^(?:Theorem|Proposition|Corollary|Lemma|Claim)\s+[A-Z\d.]+\.?$/i.test(b.text))
}
function condition(text){
 const body=clean(text).replace(/\[([^\]]+)\]\(#[^)]+\)/g,'$1').replace(/^(?:Theorem|Proposition|Corollary|Lemma|Claim)\s+[\w.-]+(?: \([^\n]*?\))?[*.: ]*\s*/,'')
 const split=/^(?:Assume|Suppose|If |Let |Fix |Given |Under |For any )[\s\S]{3,1600}?(?=(?:,\s+|\.\s+)then\b)/i.exec(body)
 return split?[split[0],body.slice(split[0].length).replace(/^.\s+/,'')]:[]
}
export function extract(p,annotations={}){
 if(!['current','historical','superseded'].includes(p.status))throw Error('Unapproved source '+p.id)
 const records=[],ids=new Set(),version=p.version||p.doi||p.date||null
 for(const s of p.sections){
  if(!s.text?.trim())continue
  const loc=s.anchors||[]
  function add(kind,local,title,body,offset=0,extra={}){
   let id=p.id+':'+kind+':'+local
   if(ids.has(id))id+=':'+s.id
   if(ids.has(id))id+=':'+offset
   if(ids.has(id))throw Error('Duplicate '+id)
   ids.add(id)
   const a=loc.find(a=>a.offset===offset)||loc.findLast(a=>a.offset<=offset)
   const text=body.trim()
   const r={id,kind,paper:p.id,version,domain:p.domain,title,section:s.id,url:a?s.url.split('#')[0]+'#'+a.id:s.url,offset,page:a?.page||s.page||null,publicationStatus:p.status,origin:s.extraction||p.extraction||'web-edition',review:'unreviewed',status:'extracted',text,structures:classify(text),...extra}
   records.push(r)
   return r
  }
  if(p.kind==='problem'&&s===p.sections[0]){
   add('problem','target',p.title,s.text,0,{status:p.maturity||'research-target'})
  }
  let previous
  for(const b of p.dependencies?.length&&!s.blocks?[]:blocks(s,p.id)){
    const {kind,number,text,offset}=b
    const exact=!!s.blocks
    const name=first(text).replace(/\[([^\]]+)\]\(#[^)]+\)/g,'$1').replaceAll('**','')
    const local=kind==='proof'?s.id+'-'+(number||key(name+text.slice(0,90))):number||key(name)
    const r=add(kind,local,name,text,offset,{number,scope:b.scope||(exact?'manuscript-block':'passage-check-boundaries'),...(b.page?{page:b.page}:{})})
    if(b.anchor||loc.some(a=>a.id===b.id))r.url=s.url.split('#')[0]+'#'+(b.anchor||b.id)
    const annotation=annotations[r.id]
    if(annotation){
      r.annotation=annotation
      if(annotation.logic)r.logic=annotation.logic
    }
    if(kind==='construction'&&p.id==='measured-subspaces'&&number==='5.9')previous=r
    if(results.has(kind)){
      const [h,c]=condition(text)
      const hypotheses=annotation?.hypotheses||[h].filter(Boolean)
      const conclusion=annotation?.conclusion||c
      const child={parent:r.id,url:r.url,page:r.page,status:'proposed',origin:annotation?'editorial-analysis':'clause-extraction'}
      for(const [i,item] of hypotheses.entries())add('hypothesis',r.id.slice(p.id.length+1)+':'+(i+1),'Condition '+(i+1)+' · '+name,item,offset,child)
      if(conclusion)add('conclusion',r.id.slice(p.id.length+1),'Conclusion · '+name,conclusion,offset,child)
      if(annotation?.problem)add('problem',r.id.slice(p.id.length+1),'Research question · '+name,annotation.problem,offset,child)
      previous=r
    }
    if(kind==='proof'){
      const refers=name.match(/^(?:Proof|Completion)\s+(?:of\s+)?(?:the (?:existence assertion|coefficient assertions|proof) of )?(Theorem|Proposition|Lemma|Corollary) ([A-Z0-9]+(?:\.\d+)*)/)
      if(b.proofTarget)r.proofTarget=b.proofTarget
      else if(refers)r.proofTarget=refers[1].toLowerCase()+':'+refers[2]
      else if(previous&&/^Proof(?:[.*:\s]|$)/.test(name)&&!/^Proof of\b/.test(name))r.proofTarget=previous.id.slice(p.id.length+1)
      previous=undefined
      for(const [label,re] of methods){
       const m=text.match(re)
       if(m)add('technique',local+'-'+key(label),label,text.slice(Math.max(0,m.index-150),m.index+220),offset,{parent:r.id,url:r.url,status:'proposed',origin:'method-mention'})
      }
    }
  }
  for(const d of s.displays||[])add('equation',d.id,d.numbers?.length>1?'Equations '+d.numbers.join(', '):d.number?'Equation '+d.number:'Display in '+s.title,d.text,d.offset,{page:d.page,url:s.url+'#'+d.id,number:d.number,numbers:d.numbers,scope:'positional transcript, check typeset original'})
  if(!s.displays)for(const m of s.text.matchAll(/\$\$([\s\S]*?)\$\$/g)){
    const a=loc.findLast(a=>a.offset<=m.index&&m.index-a.offset<8&&/^(eq[:.-]|equation)/.test(a.id))
    const id=a?.id||s.id+'-'+key(m[1].trim())
    const label=s.text.slice(m.index+m[0].length).match(/^\s*\(([A-Z]?\d*(?:\.\d+)+|\d+)\)/)?.[1]
    add('equation',id,label?'Equation '+label:'Display in '+s.title,m[1],m.index,{...(a?{url:s.url+'#'+a.id}:{}),number:label})
  }
  // Anchor the unnumbered parts of the arithmetic comparison as well.
  // Read directly from the same transcript as the article and its offsets.
  for(const [paper,chapter,key,title,start] of [
    ['sequence-fields','appendix-h','descent','H.1 · Sufficiency and the coarsest refinement',/^The universal property of a quotient set/m],
    ['sequence-fields','appendix-h','operations','H.1 · Joint observations and changes of preparation',/^Joint observations and changes of preparation/m],
    ['sequence-fields','appendix-h','spectrum','H.4 · Inversion on the circle',/^The single spectrum in Proposition/m],
    ['fixed-prime','section-8','hadamard','8.1 · Column rescaling and the determinant',/^This is Hadamard/m],
    ['fixed-prime','section-9','rings','9 · Two integral structures',/^Fix an ultrafilter/m],
    ['fixed-prime','section-13','fibre','13 · The reconstruction criterion',/^A question in the source/m],
    ['fixed-prime','section-13','joint','13 · Joint measurement',/^A joint measurement\./m],
    ['fixed-prime','section-13','scale','13 · A change of scale',/^A change of scale\./m],
    ['fixed-prime','section-13','endpoints','13 · Endpoint information',/^Endpoint information\./m],
  ]){
    if(p.id!==paper||s.id!==chapter)continue
    const m=start.exec(s.text)
    if(!m)continue
    add('passage',key,title,s.text.slice(m.index).split('\n')[0],m.index,{scope:'Source paragraph'})
  }
  // Four sequence-field arguments open without a "Proof" label. Provide a
  // pointer to the complete argument in the edition, not a guessed block.
  if(p.id==='sequence-fields')for(const [section,number,pattern,span] of [
    ['section-10','10.1',/^## 10\.2 Realizing every degree/m,'§§10.2–10.5, pp. 36–38'],
    ['appendix-d','12.5',/^## D Short vectors with prescribed local directions/m,'Appendix D, pp. 67–75'],
    ['appendix-e','13.11',/^We prove Theorem 13\.11\./m,'Appendix E, p. 82'],
    ['appendix-e','13.4',/^We prove Theorem 13\.4\./m,'Appendix E, pp. 83–86'],
  ]){
    if(s.id!==section)continue
    const m=pattern.exec(s.text)
    if(!m)continue
    add('proof','locator-'+number,'Argument for Theorem '+number+' · '+span,
      s.text.slice(m.index).split('\n')[0],m.index,{
        origin:'editorial-argument-locator',status:'proposed',proofTarget:'theorem:'+number,
        scope:'Opening locator only. Follow the cited chapter for the proof in '+span+'.',
      })
  }
  for(const m of s.text.matchAll(/(?:^|\n)([^\n]{25,2500})(?=\n|$)/g)){
    const t=clean(m[1])
    if(/^(?:\d+-)?(?:references|bibliography)$/i.test(s.id)||/^\[\d+\]\s/.test(t))continue
    if(/\b(?:open problem resolved in finite dimension|not the solution of an open problem)\b/i.test(t))continue
    let kind
    if(/^\||^#{1,6} |^Open problems?$/i.test(m[1])||/^(?:Proof|It remains to (?:show|prove))/i.test(t))continue
    if(/\b(?:remains? (?:open|unresolved|unknown|to be (?:proved|shown|determined))|open question|open problem|do not know whether|still unknown|an unresolved|future work|it would be interesting)\b/i.test(t))kind='problem'
    else if(/\b(?:missing (?:step|ingredient|estimate|hypothesis|lemma|bound|inequality|construction)|would (?:follow|suffice) if|it remains to (?:prove|construct|show)|still (?:requires|needed)|would require (?:a|an|the) (?:proof|bound|estimate|construction))\b/i.test(t))kind='ingredient'
    else if(/\b(?:a counterexample|counterexample to|counterexample shows)\b/i.test(t))kind='counterexample'
    else if(/\b(?:an obstruction|impossibility of|no.go theorem|fails because|failure of (?:injectivity|closure|uniqueness|identifiability)|cannot be reconstructed)\b/i.test(t))kind='obstruction'
    else if(/\b(?:we define|we call|is defined (?:as|by|to be)|is called (?:a|an|the))\b/i.test(t))kind='definition'
    // These are intermediate obligations discharged in the same construction.
    if(kind==='ingredient'&&p.id==='measured-subspaces'&&/indicator decompositions|product rule for generated expressions/.test(t))continue
    // A precise source-question locator covers the same sentence below.
    if(kind==='problem'&&p.id==='fixed-prime'&&/strengthened one for arbitrary steps remains open/.test(t))continue
    if(kind)add(kind,s.id+'-'+key(t),first(t),t,m.index+(m[0].startsWith('\n')?1:0),{status:'proposed',origin:'passage-match'})
  }
 }
 if(!records.length&&p.sections.length){
  // A guide may contain useful structural context without asserting a theorem.
  for(const s of p.sections)records.push({id:p.id+':passage:'+s.id,kind:'passage',paper:p.id,version,domain:p.domain,title:s.title,section:s.id,url:s.url,offset:0,publicationStatus:p.status,origin:p.extraction||'web-edition',review:'unreviewed',status:'context',text:s.text,structures:classify(s.text)})
 }
 records.push(...problemRecords(records,p))
 // Standalone excerpts must also distinguish the original construction
 // from the author's reconstruction, even without the catalogue entry.
 if(p.credit)for(const row of records)row.credit=p.credit
 return records
}
export function links(records){
 const edges=[],lookup=new Map(records.map(r=>[r.id,r]))
 if(lookup.size!==records.length)throw Error('Duplicate record id')
 for(const r of records){
   function edge(type,id,reason,status='proposed'){
    if(!lookup.has(id)||id===r.id)return
    edges.push({id:'link-'+key([r.id,type,id]),sources:[r.id],target:id,type,status,reason,history:[],evidence:[r,lookup.get(id)].map(n=>({id:n.id,url:n.url,version:n.version,digest:digest(n.text)}))})
   }
   if(r.parent)edge('extracted-from',r.parent,'The source passage and derived annotation share a locator. Check the complete statement before using the annotation.','provenance')
   if(r.proofTarget)edge('proof-of',r.paper+':'+r.proofTarget,'Proof heading or local statement order. Check the scope against the linked statement.')
   if(!['proof','theorem','lemma','proposition','corollary'].includes(r.kind))continue
   const seen=new Set()
   for(const m of r.text.matchAll(/\b(Theorem|Lemma|Proposition|Definition|Corollary)\s+((?:[A-Z]\.?)?\d+(?:\.\d+)*)\b/g)){
    // A bracketed citation to another paper can use a number that also
    // exists here. Never turn [13, Theorem 4.12] into a local proof edge.
    if(/\[\d+,[^\]\n]*$/.test(r.text.slice(0,m.index)))continue
    const target=r.paper+':'+m[1].toLowerCase()+':'+m[2]
    if(seen.has(target)||m.index<10||target===r.paper+':'+r.proofTarget)continue
    seen.add(target)
    edge('references',target,'Possible internal citation. Check whether the numbering belongs to another publication. '+r.text.slice(Math.max(0,m.index-50),m.index+80))
   }
 }
 return edges
}
