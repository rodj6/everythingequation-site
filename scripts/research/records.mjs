import {createHash} from 'node:crypto'
import {classify,problemRecords} from './discovery.mjs'
export const digest=value=>createHash('sha256').update(typeof value==='string'?value:JSON.stringify(value)).digest('hex')
const key=s=>digest(s).slice(0,16)
const clean=s=>s.replace(/^[\s#>*_]+/,'').trim()
const first=s=>clean(s).split('\n')[0].slice(0,160)

const results=new Set(['theorem','lemma','proposition','corollary','claim'])
const arithmeticTex = new Set(['integral-images','common-arithmetic-integers','common-integral-images'])

// The TeX editions put a single newline before .eq-nos and a blank line
// between its rows. A new paragraph starting "(3) ..." is a list, not a
// label. Some appendix displays instead retain a chapter-local KaTeX tag.
function arithmeticNumbers(formula, tail) {
 const rows=tail.match(/^\n(\(\{?[A-Za-z0-9.]+\}?\)(?:\n\n\(\{?[A-Za-z0-9.]+\}?\))*)(?=\n|$)/)?.[1]
 if(rows)return Array.from(rows.matchAll(/\(\{?([^(){}]+)\}?\)/g),m=>m[1])
 return Array.from(formula.matchAll(/\\tag\{([^{}]+)\}/g),m=>m[1])
}

// A proof can follow an unnumbered estimate instead of a theorem. These
// reviewed passage anchors keep those arguments separate from the previous
// numbered statement. Two cases in A161.7 prove parts of the same estimate.
const unnumberedPassages = {
 23:{3:4},24:{2:2},43:{1:31},72:{1:10},73:{1:32,2:54},74:{1:28},
 79:{1:44},82:{1:52},103:{2:6},154:{1:69},158:{1:17},
 159:{1:34},160:{1:5,2:11},161:{1:5,2:11,3:11,4:12},162:{1:18},
}
const stagedArguments = {
 'section-35':['theorem:35.1',1,'Families, fields of definition'],
 'appendix-a5':['theorem:A5.1',1,'Least terms and coordinates'],
 'appendix-a134':['proposition:A134.1',1,'The ordinary comparison'],
 'appendix-a149':['theorem:A149.1',1,'The embedded algebra and the quantifiers'],
 'appendix-a158':['theorem:A158.1',6,'Square factors at every place'],
 'appendix-a162':['theorem:A162.1',5,'The global comparison'],
}
const header=/^[ \t]*(?:[#>*_]+[ \t]*)*\[?(Main[ \t]+Theorem|Theorem|Lemma|Proposition|Corollary|Definition|Assumption|Claim|Conjecture|Example|Counterexample|Obstruction|Open problem|Question|Construction|Remark|Proof)(?:[ \t*]+((?:[A-Z]{0,3}[.-]?)?\d+(?:[.-]\d+)*[a-z]?|[A-Z](?:\.\d+)*))?(?=[\] \t.:()*\n]|$)/gm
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
 if(s.blocks)return s.blocks.map(b=>{
  const kind=b.kind||b.id.split('-')[0]
  const isProseId=/-p\d+$/.test(b.id)
  const number=b.number!==undefined?(b.number||undefined):(isProseId?undefined:b.id.split('-').slice(1).join('-'))
  return {...b,kind,number,stableLocal:isProseId?b.id.slice(kind.length+1):undefined}
 })
 const list=[...s.text.matchAll(header)].filter(m=>{
   if(s.statementOffsets&&m[1]!=='Proof')return s.statementOffsets.some(o=>Math.abs(m.index-o)<=3)
   const tail=s.text.slice(m.index+m[0].length,m.index+m[0].length+48)
   if(m[2]&&/^(?:\((?:\d+|[ivx]+|[a-z])\)|\.\d|[),;]|[ \t]+[a-z])/.test(tail))return false
   if(/^\s*(?:through|via|here|follows|appears|asserts|allows|establishes|uses|below|above)\b/.test(tail))return false
   if(m[1]==='Proof')return /^(?:\s*(?:of|and|with) |[.:\n*]|$)/.test(tail)||arithmetic&&/^ (?:by composition|up to the return)/.test(tail)
   return m[2]?!/^ (?:governs |establishes |describes |states |yields |is |and |in |shows |gives |applies |of |implies |proves |requires |yields |says |also |for |can |provides )/.test(tail):/^[*.:(\n]/.test(tail)||/^[#>_*]/.test(m[0])||/^[ \t]+(?:with|under|for|in) [^.]{1,40}\./.test(tail)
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
  const offset=m.index,kind=m[1].toLowerCase().replace(/^main\s+theorem$/,'theorem').replace('open problem','problem')
  const body=s.text.slice(offset,list[i+1]?.index).split(/\n(?=#{1,5} )|(?<=∎|□)\s*\n/)[0].trim()
  const text=kind==='proof'?body:body.split(/\n\n(?=(?:We |The next |This |To see |In particular, we ))/)[0]
  return {offset,kind,number:m[2],text}
 }).filter(b=>b.text.length>8&&!/^(?:(?:Main\s+)?Theorem|Proposition|Corollary|Lemma|Claim)\s+[A-Z\d.]+\.?$/i.test(b.text))
}
function condition(text){
 const body=clean(text).replace(/\[([^\]]+)\]\(#[^)]+\)/g,'$1').replace(/^(?:(?:Main\s+)?Theorem|Proposition|Corollary|Lemma|Claim)(?:\s+[\w.-]+)?(?: \([^\n]*?\))?[*.: ]*\s*/,'')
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
  const monograph=p.id==='common-arithmetic-integers'
  for(const b of p.dependencies?.length&&!s.blocks?[]:blocks(s,p.id)){
    const {kind,number,text,offset}=b
    const exact=!!s.blocks
    const rawName=first(text).replace(/\[([^\]]+)\]\(#[^)]+\)/g,'$1').replaceAll('**','')
    const secondLine=clean(text).split('\n').slice(1).find(l=>l.trim()&&l.trim()!=='$$')?.trim()||''
    const isBareProseHead=!number&&/^(?:Theorem|Proposition|Lemma|Corollary|Claim|Definition|Remark)(?: [^.\n]{0,40})?\.?$/i.test(rawName)
    const name=isBareProseHead&&secondLine?(rawName.replace(/\.$/,'')+' · '+secondLine).slice(0,160):rawName
    const local=kind==='proof'
      ?s.id+'-'+(number||key(rawName+text.slice(0,90)))
      :(number||b.stableLocal||(isBareProseHead?s.id+'-'+key(rawName+'\n'+text.slice(0,180)):key(name)))
    const r=add(kind,local,name,text,offset,{number,scope:b.scope||(exact?'manuscript-block':'passage-check-boundaries'),...(b.page?{page:b.page}:{})})
    if(b.anchor||loc.some(a=>a.id===b.id))r.url=s.url.split('#')[0]+'#'+(b.anchor||b.id)
    // A wrapped bibliography reference can start a line with a theorem
    // number. Preserve its public locator while excluding it from results.
    if(!exact&&results.has(kind)&&/^(?:Theorem|Proposition|Lemma|Claim|Corollary) [\w.]+\]/.test(text)
        &&/\[\d+,[^\]]{0,120}$/.test(s.text.slice(Math.max(0,offset-130),offset))){
      if(annotations[r.id])throw Error('Review citation previously treated as a result '+r.id)
      Object.assign(r,{kind:'passage',status:'context',scope:'external-citation',
        title:'Citation of '+name.split(']')[0]+' in '+s.title})
      previous=undefined
      continue
    }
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
      const refers=name.match(/^(?:Proof|Completion)\s+(?:of\s+)?(?:the (?:existence assertion|coefficient assertions|proof) of )?(Main\s+Theorem|Theorem|Proposition|Lemma|Corollary) ([A-Z0-9]+(?:\.\d+)*)/)
      const passage=monograph&&unnumberedPassages[s.id.replace(/^appendix-a/,'')]?.[b.id?.replace(/^proof-/,'')]
      if(passage){
       const anchor=loc.find(a=>a.id==='sub-'+passage)
       if(!anchor||anchor.offset>=offset||loc.findLast(a=>/^sub-\d+$/.test(a.id)&&a.offset<offset)!==anchor)throw Error('Recheck proof context '+r.id)
       const local=s.id+'-sub-'+passage
       if(!ids.has(p.id+':passage:'+local)){
        const body=s.text.slice(anchor.offset,offset).trim()
        add('passage',local,first(body.replace(/^#+\s+/,'')),body,anchor.offset,{
         url:s.url+'#'+anchor.id,scope:'Unnumbered source passage introducing this argument. Page indicates the subsection or chapter opening.',
        })
       }
       r.proofTarget='passage:'+local
      }else if(b.proofTarget)r.proofTarget=b.proofTarget
      else if(monograph&&previous&&[
       'example:A2.1','theorem:A106.1','lemma:A177.3',
      ].includes(previous.id.slice(p.id.length+1)))r.proofTarget=previous.id.slice(p.id.length+1)
      else if(refers)r.proofTarget=refers[1].toLowerCase().replace(/^main\s+theorem$/,'theorem')+':'+refers[2]
      else if(previous&&/^Proof(?:[.*:\s]|$)/.test(name)&&!/^Proof of\b/.test(name))r.proofTarget=previous.id.slice(p.id.length+1)
      previous=undefined
      for(const [label,re] of methods){
       const m=text.match(re)
       if(m)add('technique',local+'-'+key(label),label,text.slice(Math.max(0,m.index-150),m.index+220),offset,{parent:r.id,url:r.url,status:'proposed',origin:'method-mention'})
      }
    }
    if(monograph&&kind==='example'&&number==='A2.1')previous=r
  }
  // These six arguments run across subsections. Index the opening as a
  // proposed locator, never as an additional manuscript proof environment.
  if(monograph&&stagedArguments[s.id]){
    const [target,n,expected]=stagedArguments[s.id]
    const anchor=loc.find(a=>a.id==='sub-'+n)
    const heading=anchor&&s.text.slice(anchor.offset).replace(/^#+\s+/,'').split('\n')[0]
    if(!heading?.includes(expected))throw Error('Recheck staged argument '+s.id)
    add('proof','locator-'+s.id,'Argument for '+target.replace(':',' ')+' · '+heading,
      heading,anchor.offset,{url:s.url+'#'+anchor.id,proofTarget:target,
      origin:'editorial-argument-locator',status:'proposed',
      scope:'Opening locator only. Follow the source chapter for the full argument. Page indicates the section or chapter opening.'})
  }
  for(const d of s.displays||[])add('equation',d.id,d.numbers?.length>1?'Equations '+d.numbers.join(', '):d.number?'Equation '+d.number:'Display in '+s.title,d.text,d.offset,{page:d.page,url:s.url+'#'+d.id,number:d.number,numbers:d.numbers,scope:'positional transcript, check typeset original'})
  let printedIndex=0
  if(!s.displays)for(const m of s.text.matchAll(/\$\$([\s\S]*?)\$\$/g)){
    const a=loc.findLast(a=>a.offset<=m.index&&m.index-a.offset<8&&/^(eq[:.-]|equation)/.test(a.id))
    const id=a?.id||s.id+'-'+key(m[1].trim())
    const tail=s.text.slice(m.index+m[0].length)
    const numbers=arithmeticTex.has(p.id)?arithmeticNumbers(m[1],tail):null
    const label=numbers?numbers[0]:tail.match(/^\s*\(([A-Z]?\d*(?:\.\d+)+|\d+)\)/)?.[1]
    const multiple=numbers?.length>1
    const equation=add('equation',id,multiple?'Equations '+numbers.join(', '):label?'Equation '+label:'Display in '+s.title,m[1],m.index,{...(a?{url:s.url+'#'+a.id}:{}),number:label,...(multiple?{numbers}:{})})
    if(s.labelLocations&&numbers?.length){
      // Local tags repeat. Join in chapter order and check the corresponding
      // display even when the public URL uses a named alias.
      const labels=s.labelLocations.slice(printedIndex,printedIndex+numbers.length)
      const display=loc.findLast(x=>x.offset<=m.index&&/^display-\d+$/.test(x.id))
      const page=labels[0]?.page
      if(!Number.isInteger(page)||page<1||numbers.some((n,i)=>
        labels[i]?.label!==n||labels[i].anchor!==display?.id||labels[i].page!==page))
        throw Error('Recheck printed label '+equation.id+' '+JSON.stringify({numbers,labels,display}))
      equation.page=page
      equation.pageSource='printed-label'
      printedIndex+=numbers.length
    }
  }
  if(s.labelLocations&&printedIndex!==s.labelLocations.length)throw Error('Unmatched printed labels '+s.url)
  // Anchor the unnumbered parts of the arithmetic comparison as well.
  // Read directly from the same transcript as the article and its offsets.
  for(const [paper,chapter,key,title,start,anchorId,opts] of [
    ['sequence-fields','appendix-h','descent','H.1 · Sufficiency and the coarsest refinement',/^The universal property of a quotient set/m],
    ['sequence-fields','appendix-h','operations','H.1 · Joint observations and changes of preparation',/^Joint observations and changes of preparation/m],
    ['sequence-fields','appendix-h','spectrum','H.4 · Inversion on the circle',/^The single spectrum in Proposition/m],
    ['fixed-prime','section-8','hadamard','8.1 · Column rescaling and the determinant',/^This is Hadamard/m],
    ['fixed-prime','section-9','rings','9 · Two integral structures',/^Fix an ultrafilter/m],
    ['fixed-prime','section-13','fibre','13 · The reconstruction criterion',/^A question in the source/m],
    ['fixed-prime','section-13','joint','13 · Joint measurement',/^A joint measurement\./m],
    ['fixed-prime','section-13','scale','13 · A change of scale',/^A change of scale\./m],
    ['fixed-prime','section-13','endpoints','13 · Endpoint information',/^Endpoint information\./m],
    ['common-integral-images','section-3','least-completed-selection','3 · Least completed selection and window approximation',/^Set \$E=\\prod_po_p/m,'sec-cat',{page:8,paragraphs:1}],
    ['common-integral-images','section-11','boolean-inverse','11.2 · An order-only inverse and admission test',/^For arbitrary proposed records there is an admission test/m,'sec-boolean',{page:27}],
    ['common-integral-images','section-11','algebra-reconstruction','11.2 · Finite commutative algebra reconstruction',/^As a separate application, let a named finite free commutative/m,'sec-boolean',{page:27,paragraphs:1}],
    ['common-integral-images','section-16','qualitative-rigidity','16 · Qualitative rigidity on two-ring diagrams',/^On the two-ring diagrams of Section 12\.1,/m,'sub-1',{page:48,paragraphs:1}],
    ['common-integral-images','section-19','relative-bmy','19 · Varying-base relative BMY extension',/For varying \$K\\subset F,/,'sub-5',{page:69,paragraphs:1}],
    ['common-integral-images','section-21','marked-period-example','21 · Concrete genus-two marked-period example at 43 and 223',/^The genus-two example \$y\^2\+y=x\^5-3x\^3\+2x\$/m,'sec-scope',{page:74,paragraphs:3}],
    ['common-integral-images','section-21','closed-leg-obstruction','21 · Remaining boundary and Eisenstein closed-leg obstruction',/^At good primes, the integral one-leg comparison of Theorem 21\.2/m,'sub-4',{page:88,paragraphs:1}],
    ['common-integral-images','appendix-a','choice-relative-law','A · Choice-relative invariant algebraic law',/^The soft sum maximizes \$d\\Ent/m,'app-arrays',{page:91,paragraphs:1}],
  ]){
    if(p.id!==paper||s.id!==chapter)continue
    const m=start.exec(s.text)
    if(!m)continue
    const explicitAnchor=anchorId?loc.find(a=>a.id===anchorId):null
    const body=opts?.paragraphs
      ? s.text.slice(m.index).split('\n\n').slice(0,opts.paragraphs).join('\n\n')
      : s.text.slice(m.index).split('\n')[0]
    add('passage',key,title,body,m.index,{scope:'Source paragraph',...(explicitAnchor?{url:s.url.split('#')[0]+'#'+explicitAnchor.id,...((explicitAnchor.page||opts?.page)?{page:opts?.page||explicitAnchor.page}:{})}:{})})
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
 // Independently located, unnumbered passages (Hexagon v1 includes the cover).
 if(p.id==='common-integral-images'&&p.sha256){
  if(p.sha256!=='f91d0d8ad95ff5de533460c29f2e69f7fc492fce4402bcc58557836be1e3263f')
    throw Error('Review the Marks display and stabilized core question in the new PDF')
  for(const r of records){
   if(r.id==='common-integral-images:equation:section-21-c74dfb7ee343fa7b'){
    r.page=87
    r.pageSource='physical PDF comparison'
   }
   if(['problem','ingredient'].includes(r.kind)&&r.id.endsWith(':stabilized-core-ternary')){
    if(!r.url.endsWith('/appendix-f#sub-3'))throw Error('Recheck the stabilized core question')
    r.page=111
    r.pageSource='physical PDF comparison'
   }
  }
 }
 // Standalone excerpts must also distinguish the original construction
 // from the author's reconstruction, even without the catalogue entry.
 for(const row of records)if(row.logic&&p.workId)row.workId=p.workId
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
   if(r.scope!=='external-citation'&&!['proof','theorem','lemma','proposition','corollary'].includes(r.kind))continue
   const seen=new Set()
   for(const m of r.text.matchAll(/\b(?:(Main\s+Theorem)\s+([A-H])|(Theorem|Lemma|Proposition|Definition|Corollary)\s+((?:[A-Z]\.?)?\d+(?:\.\d+)*))\b/g)){
    // A bracketed citation to another paper can use a number that also
    // exists here. Never turn [13, Theorem 4.12] into a local proof edge.
    if(/\[\d+,[^\]\n]*$/.test(r.text.slice(0,m.index)))continue
    const refKind=m[1]?'theorem':m[3].toLowerCase()
    const refNum=m[2]||m[4]
    const target=r.paper+':'+refKind+':'+refNum
    if(seen.has(target)||m.index<10||target===r.paper+':'+r.proofTarget)continue
    seen.add(target)
    edge('references',target,'Possible internal citation. Check whether the numbering belongs to another publication. '+r.text.slice(Math.max(0,m.index-50),m.index+80))
   }
 }
 return edges
}
