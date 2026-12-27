import {createHash} from 'node:crypto'
import {classify,problemRecords} from './discovery.mjs'
import {checkedLocation} from './comparisons.mjs'
import {locateProof,addTranscriptSources} from './transcript-evidence.mjs'
import {readingFor} from './argument-guide.mjs'
import {resolveEditionLinks,resolveBibliography} from './edition-links.mjs'
import {editionPassages} from './edition-passages.mjs'
import {addPrintedResults,resolveReferences,targetOf} from './reference-locations.mjs'
import locations from '../../content/research-editions/argument-locations.json' with {type:'json'}
const reviewedLocations=Object.groupBy(Object.entries(locations),([key])=>key.split(':')[0])
export const digest=value=>createHash('sha256').update(typeof value==='string'?value:JSON.stringify(value)).digest('hex')
const key=s=>digest(s).slice(0,16)
const clean=s=>s.replace(/^[\s#>*_]+/,'').trim()
const first=s=>clean(s).split('\n')[0].slice(0,160)
const oddDollar=t=>((t.match(/(?<!\\)\$/g)||[]).length&1)!==0

// Keep the public key of the occurrence, but quote complete paragraphs.
// A line break can fall between the two halves of a formula. Fixed
// character windows can also cut a superscript or a surrogate pair.
function paragraphs(text,left,right){
 let offset=0,end=text.length
 // Some Markdown sources leave a blank line on *both* sides of
 // the display delimiters. Skip the entire display as one span.
 for(const m of text.matchAll(/(?<!\\)\$\$[\s\S]*?(?<!\\)\$\$|\n\n/g)){
   if(m[0]!=='\n\n')continue
   if(m.index+2<=left)offset=m.index+2
   if(m.index>=right){end=m.index;break}
 }
 const raw=text.slice(offset,end)
 return {body:raw.trim(),at:offset+raw.length-raw.trimStart().length}
}
function finishFormula(title,text){
 if(!oddDollar(title))return title
 const k=title.lastIndexOf('$')
 const tail=title.slice(Math.max(0,k-30))
 const j=text.indexOf(tail)
 if(j>=0){
   const extra=text.slice(j+tail.length).match(/^[\s\S]*?(?<!\\)\$/)?.[0]
   if(extra&&title.length+extra.length<=240)return title+extra.replace(/\s*\n\s*/g,' ')
 }
 return title.slice(0,k).trimEnd()+'…'
}

// A single automatic line inside a full definition or open question is a
// second extraction of the same occurrence. Keep the source block. Never
// merge on wording alone. Different sections, premises, works and versions
// can legitimately use the same sentence.
export function consolidateMatches(rows){
 const source=new Map()
 for(const r of rows){
  if(!['problem','definition'].includes(r.kind)||r.origin==='passage-match')continue
  const key=[r.paper,r.section,r.kind].join('\n')
  if(!source.has(key))source.set(key,[])
  source.get(key).push(r)
 }
 const inside=(outer,inner)=>{
  const index=outer.text.indexOf(inner.text)
  // Some old PDF offsets include leading markdown or a line break.
  return index>=0&&Math.abs(outer.offset+index-inner.offset)<=4
 }
 const redirects=new Map()
 for(const r of rows){
  if(r.origin!=='passage-match')continue
  const candidates=source.get([r.paper,r.section,r.kind].join('\n'))
  if(!candidates)continue
  const same=candidates.filter(b=>inside(b,r)||
   (r.kind==='problem'&&['numbered-source-question','source-question'].includes(b.origin)&&inside(r,b)))
  if(same.length===1)redirects.set(r.id,same[0].id)
 }
 if(!redirects.size)return
 for(let i=rows.length-1;i>=0;i--){
  const row=rows[i]
  if(redirects.has(row.id))rows.splice(i,1)
  else if(redirects.has(row.parent))row.parent=redirects.get(row.parent)
 }
}

const results=new Set(['theorem','lemma','proposition','corollary','claim'])
const arithmeticTex = new Set(['two-geometries','integral-images','common-arithmetic-integers','common-integral-images'])
// Editions typeset from a PDF. Their page ledger names the anchor of every
// printed label, so numbering never depends on the text after a display.
const pdfEditions=new Set(['reflective-mathematics','arithmetic-spectral-bridge','heat-ratio-law','sounding-the-source'])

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
 if(split)return [split[0],body.slice(split[0].length).replace(/^.\s+/,'')]
 // A final full stop can be inside the display, before its closing
 // delimiters (e.g. Observable Completion, Lemma 8.40). Keep the whole
 // display with the premises. TeX occupies more characters than print.
 const displayed=/^(?:Assume|Suppose|If |Let |Fix |Given |Under |For any )[\s\S]{3,2200}?[.,]\s*\$\$(?=\s+then\b)/i.exec(body)
 if(!displayed)return []
 // A224.3 gives one result, then treats the exceptional case. Splitting
 // at the second "Then" would turn the first result into a hypothesis.
 if(/^If\b[\s\S]*?\bunless\b[\s\S]*?\.\s+In that case\b/i.test(displayed[0]))return []
 // Keep the formal source locator with the parent proposition.
 const result=body.slice(displayed[0].length).trimStart().split(/\n\s*Source:\s+Formalism\//)[0].trimEnd()
 return [displayed[0],result]
}
// Unnumbered passages of the Signs paper. Boundaries are actual manuscript
// anchors. Keep the printed data in the indexed excerpts, not editorial copies.
const signPassages = {
 'section-1':[
  ['example','reflection','p-1','p-4','One reflection at 210 and 15'],
  ['definition','distances','p-4','sub-1.2','Two invertible length transformations'],
  ['definition','quotient','p-6','theorem-1.1','Residue quotient, local signs, effective coordinates and entrywise powers'],
  ['proof','1.1','proof-1.1','sub-1.3','Theorem 1.1 · deduction from §§5 and 7','theorem:1.1'],
  ['passage','precedents','sub-1.3',null,'The Signs investigation and earlier work'],
 ],
 'section-2':[
  ['definition','grids','p-1','definition-2.1','Congruence grids and the two relative orientations'],
  ['passage','labels','p-4','lemma-2.2','Unlabelled records and normalised indicators'],
  ['definition','active','p-8','proposition-2.3','Adjusted modulus, active prime powers and weights'],
 ],
 'section-3':[
  ['definition','gram','p-5','lemma-3.2','Centred Gram matrix, signature and extra nullity'],
  ['definition','characters','p-9','lemma-3.3','Even sign characters and Fourier coefficients'],
  ['passage','separation','p-14',null,'Squared lengths from the nonconstant modes'],
 ],
 'section-4':[
  ['passage','midpoint','sub-4.1','p-3','Euclidean classification for at most three active coordinates'],
  ['example','midpoints','p-3','sub-4.2','Four-class coordinates and signatures at 210 and 330'],
  ['definition','balance','p-6','theorem-4.1','Balanced, boundary and dominated weights'],
 ],
 'section-5':[
  ['proof','5.1-positive','proof-5.1-start','sub-5.1','Theorem 5.1 · positive index and strategy for the negative index','theorem:5.1'],
 ],
 'section-6':[
  ['counterexample','real-rank','p-1','theorem-6.1','Rank four with unrestricted real weights'],
  ['library-input','six-exponentials','p-4','lemma-6.2','Six exponentials theorem as used in the proof'],
 ],
 'section-7':[
  ['definition','even','p-1','theorem-7.1','Order on forms, even vectors and residue matrices'],
  ['counterexample','circle','p-5','p-6','Failure of positivity for unrestricted maximisation'],
  ['passage','minimum','sub-7.2','p-14','Integral for the smaller overlap with a single shared variable'],
  ['passage','local-positivity','p-14','sub-7.3','Strict positivity of the local matrix and the case n = 1'],
  ['definition','shells','sub-7.3','lemma-7.2','Local shells, the correction at two and the projection factors'],
 ],
 'section-8':[
  ['example','eight-classes','sub-8.1','sub-8.2','The eight classes and both spectra at 2310'],
  ['example','small-powers','p-12',null,'The all-four character near zero and at exponent one'],
 ],
 'section-9':[
  ['passage','orbit-limits','p-6','sub-9.2','Singletons and the distinction between n and m'],
  ['example','hidden-prime','p-11','p-13','Matching two orientations at 22,470 and 22,890'],
  ['passage','supplement','p-13',null,'Reconstruction on an orbit and failure of the constant product on the full quotient'],
 ],
 'appendix-a':['Rational enclosures and orbit enumeration','Four-prime census','Joint moments','Integer-weight inertia checks']
   .map((title,i)=>['example','check-'+(i+1),'sub-A.'+(i+1),i<3?'sub-A.'+(i+2):null,title]),
}

function signRecords(s,add){
 const anchors=new Map(s.anchors.map(a=>[a.id,a]))
 function passage(kind,local,start,end,title,proofTarget){
  const a=anchors.get(start),b=end?anchors.get(end)?.offset:s.text.length
  if(!a?.page||!(b>a.offset))throw Error('Recheck Signs passage '+s.url+'#'+start)
  add(kind,local,title,s.text.slice(a.offset,b),a.offset,{
   url:s.url+'#'+start,page:a.page,scope:'source-passage',...(proofTarget?{proofTarget}:{}),
  })
 }
 for(const args of signPassages[s.id]||[])passage(...args)
 // Preserve tables, alt text, captions and references as retrievable
 // manuscript evidence. Use their actual anchors, including unnumbered tables.
 for(const a of s.anchors){
  const match=/^(figure|table|ref)-(.+)$/.exec(a.id)
  if(!match)continue
  const next=s.anchors.find(t=>t.offset>a.offset)
  const kind=match[1]==='ref'?'reference':match[1]
  const title=kind==='reference'?s.text.slice(a.offset,next?.offset).trim():kind[0].toUpperCase()+kind.slice(1)+' '+match[2].replaceAll('-',' ')
  passage(kind,match[2],a.id,next?.id,title)
 }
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
   // Three of the book's numbered equations are also tabular arrays.
   // Retain both locators and the exact text, including any caption.
   if(s.grids&&(kind==='table'||(kind==='equation'&&text.includes('\t')))){
     const fits=s.grids.filter(g=>text.includes(g.text)).sort((a,b)=>b.text.length-a.text.length)
     const g=fits[0]
     if(!g||fits[1]?.text.length===g.text.length)throw Error('Ambiguous reader table '+id)
     const start=text.indexOf(g.text)
     const before=text.slice(0,start),after=text.slice(start+g.text.length)
     r.grid={groups:g.groups,...(before?{before}:{}),...(after?{after}:{})}
   }
   records.push(r)
   return r
  }
  if(p.kind==='problem'&&s===p.sections[0]){
   add('problem','target',p.title,s.text,0,{status:p.maturity||'research-target'})
  }
  function addAnalysis(r,annotation){
    const {text,offset,title:name}=r
    const [h,c]=condition(text)
    const hypotheses=annotation?.hypotheses||[h].filter(Boolean)
    const conclusion=annotation?.conclusion||c
    const child={parent:r.id,url:r.url,page:r.page,status:'proposed',origin:annotation?'editorial-analysis':'clause-extraction'}
    for(const [i,item] of hypotheses.entries())add('hypothesis',r.id.slice(p.id.length+1)+':'+(i+1),'Condition '+(i+1)+' · '+name,item,offset,child)
    if(conclusion)add('conclusion',r.id.slice(p.id.length+1),'Conclusion · '+name,conclusion,offset,child)
    if(annotation?.problem)add('problem',r.id.slice(p.id.length+1),'Research question · '+name,annotation.problem,offset,child)
    if(annotation&&p.extraction==='pdf-math-transcription'){
      const use=r.id.slice(p.id.length+1)
      // One record for this particular use of a method, preserving the
      // method's role and limitations instead of equating shared names.
      if(annotation.techniques?.length&&annotation.proofOutline)
        add('technique',use,annotation.techniques.join(', ')+' · '+name,annotation.proofOutline,offset,
          {...child,techniques:annotation.techniques,scope:'Editorial outline of the cited argument.'})
      for(const [i,item] of (annotation.limitations||[]).entries())
        add('limitation',use+':'+(i+1),'Limit '+(i+1)+' · '+name,item,offset,child)
    }
  }
  let previous
  const monograph=p.id==='common-arithmetic-integers'
  for(const b of p.dependencies?.length&&!s.blocks?[]:blocks(s,p.id)){
    const {kind,number,text,offset}=b
    const exact=!!s.blocks
    const rawName=first(text).replace(/\[([^\]]+)\]\(#[^)]+\)/g,'$1').replaceAll('**','')
    const secondLine=clean(text).split('\n').slice(1).find(l=>l.trim()&&l.trim()!=='$$')?.trim()||''
    const isBareProseHead=!number&&/^(?:Theorem|Proposition|Lemma|Corollary|Claim|Definition|Remark)(?: [^.\n]{0,40})?\.?$/i.test(rawName)
    const displayLabel=isBareProseHead&&text.match(/^#+[^\n]*\n\s*\$\$\s*(?:(?!\$\$)[\s\S])*?\\tag\{([^{}]+)\}/)?.[1]
    const name=displayLabel?rawName+' · Equation ('+displayLabel+')':
      isBareProseHead&&secondLine?(rawName.replace(/\.$/,'')+' · '+secondLine).slice(0,160):rawName
    // These three earlier proof URLs hash the archived font code for ϖ.
    // Retain the old hash input while the readable excerpt uses Unicode.
    const seed=rawName+text.slice(0,90)
    const local=kind==='proof'
      ?s.id+'-'+(number||key(p.id==='riemann-hypothesis-v1'&&[407,425,451].includes(s.page)?seed.replaceAll('ϖ','$'):seed))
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
      addAnalysis(r,annotation)
      previous=r
    }
    if(kind==='proof'){
      const checked=locations[r.id]
      if(checked?.context){
        // Keep old URLs and record identities for citation stability. A
        // contents entry or a data declaration carries no proof claim.
        Object.assign(r,{kind:'passage',status:'context',scope:'source-passage',title:checked.context})
        previous=undefined
        continue
      }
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
      if(pdfEditions.has(p.id))locateProof(p.id,s,b,r)
      if(checked){
        const {target,title,fromOffset,toOffset,targetDigest,reason}=checked
        if(r.proofTarget&&r.proofTarget!==target)throw Error('Conflicting proof locations '+r.id)
        if(fromOffset!==undefined){
          const body=s.text.slice(fromOffset,toOffset).trim()
          if(!body||digest(body)!==targetDigest)throw Error('Recheck argument opening '+r.id)
          const [type,local]=target.split(':')
          const number=type!=='passage'&&/^[A-Z]?\d[\dA-Z.]*$/.test(local)?local:undefined
          const statement=add(type,local,title,body,fromOffset,{scope:'source-passage',number})
          if(statement.id!==p.id+':'+target)throw Error('Result already indexed '+statement.id)
          if(results.has(type))addAnalysis(statement,annotations[statement.id])
        }
        r.proofTarget=target
        r.proofBasis=reason
      }
      previous=undefined
      for(const [label,re] of methods){
       const m=text.match(re)
       if(m){
        const {body,at}=paragraphs(text,m.index-150,m.index+220)
        const start=s.text.startsWith(text,offset)?offset+at:offset
        add('technique',local+'-'+key(label),label,body,start,{parent:r.id,url:r.url,status:'proposed',origin:'method-mention'})
       }
      }
    }
    if(monograph&&kind==='example'&&number==='A2.1')previous=r
  }
  addPrintedResults(p,s,add,digest)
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
  for(const d of s.displays||[]){
    if(d.part){
      const pair=s.displays.find(t=>t.id===d.otherPart)
      if(!pair||pair.part!==3-d.part||pair.otherPart!==d.id||pair.label!==d.label||
         pair.page!==d.page+(d.part===1?1:-1)||(d.part===2&&!d.numbers.includes(d.label)))
        throw Error('Recheck cross-page formula '+p.id+'#'+d.id)
      add('equation',d.id,'Equation '+d.label+' · part '+d.part+' of 2',d.text,d.offset,{
        page:d.page,url:s.url+'#'+d.id,number:d.number,numbers:d.numbers,vector:d.vector,
        scope:d.part===1?'The formula continues at the top of page '+pair.page+'.':'The formula begins at the foot of page '+pair.page+'.',
        ...(d.part===2?{equationStart:p.id+':equation:'+pair.id}:{})})
      continue
    }
    const label=d.joined?'Inline expression in ':d.continuation?'Continuation in ':'Display in '
    const title=d.numbers?.length>1?'Equations '+d.numbers.join(', '):d.number?'Equation '+d.number:label+s.title
    const scope=d.joined?'An inline expression reassembled from the printed page. Read it in the surrounding sentence.':
      d.continuation?'The end of the preceding sentence or formula. Follow the link for its beginning.':
      d.text.startsWith('$$')?'LaTeX checked against the printed display.':'positional transcript, check typeset original'
    add('equation',d.id,title,d.text,d.offset,{page:d.page,url:s.url+'#'+d.id,number:d.number,numbers:d.numbers,vector:d.vector,scope})
  }
  let printedIndex=0
  // Two adjoining inline formulas have a dollar sign on either side of
  // their boundary. Only a standalone delimiter can open a printed display.
  const displayPattern=pdfEditions.has(p.id)?/^\$\$(\n[\s\S]*?\n)\$\$(?=\n|$)/gm:/\$\$([\s\S]*?)\$\$/g
  if(!s.displays)for(const m of s.text.matchAll(displayPattern)){
    const a=loc.findLast(a=>a.offset<=m.index&&m.index-a.offset<8&&/^(eq[:.-]|equation)/.test(a.id))
    const id=a?.id||s.id+'-'+key(m[1].trim())
    const tail=s.text.slice(m.index+m[0].length)
    const located=pdfEditions.has(p.id)&&a?s.labelLocations.filter(l=>l.anchor===a.id):[]
    const numbers=pdfEditions.has(p.id)?located.map(l=>l.label):arithmeticTex.has(p.id)?arithmeticNumbers(m[1],tail):null
    const label=numbers?numbers[0]:tail.match(/^\s*\(([A-Z]?\d*(?:\.\d+)+|\d+)\)/)?.[1]
    const multiple=numbers?.length>1
    const equation=add('equation',id,multiple?'Equations '+numbers.join(', '):label?'Equation '+label:'Display in '+s.title,m[1],m.index,{...(a?{url:s.url+'#'+a.id}:{}),number:label,...(multiple?{numbers}:{})})
    if(pdfEditions.has(p.id)){
      for(const l of located){
        if(l.page!==a.page||numbers.length===1&&!tail.trimStart().startsWith('('+l.label+')'))throw Error('Recheck printed label '+equation.id)
        printedIndex++
      }
      if(located.length)equation.pageSource='printed-label'
      continue
    }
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
  // The author numbers a few arrays that the web edition sets as tables.
  if(pdfEditions.has(p.id))for(const l of s.labelLocations){
    if(ids.has(p.id+':equation:'+l.anchor))continue
    const at=loc.findIndex(a=>a.id===l.anchor),a=loc[at]
    // The next anchor can follow an entire paragraph or lie inside the
    // next explanation. Bound the array by its actual reader wrapper.
    const range=s.evidence?.find(e=>e.kind==='table'&&a&&e.offset>=a.offset&&
      !s.text.slice(a.offset,e.offset).trim()&&e.page===l.page)
    const body=range&&s.text.slice(range.offset,range.end)
    if(!a||a.page!==l.page||!body?.includes('\t')||!body.endsWith('('+l.label+')'))throw Error('Recheck numbered table '+s.url+'#'+l.anchor)
    add('equation',l.anchor,'Equation '+l.label,body,range.offset,{url:s.url+'#'+l.anchor,number:l.label,page:l.page,pageSource:'printed-label'})
    printedIndex++
  }
  if(s.labelLocations&&printedIndex!==s.labelLocations.length)throw Error('Unmatched printed labels '+s.url)
  if(pdfEditions.has(p.id)){
    editionPassages(p.id,s,add)
    addTranscriptSources(p,s,add)
    const local=records.filter(r=>r.section===s.id)
    // Also support formal results printed without a number, such as the
    // exceptional-durations corollary in the first Bridge paper.
    for(const r of local)if(results.has(r.kind)&&r.scope==='source-passage'&&annotations[r.id]&&!r.annotation){
      r.annotation=annotations[r.id]
      addAnalysis(r,r.annotation)
    }
    const scopes=local.filter(r=>r.scope==='manuscript-block'||r.scope==='source-passage'||r.origin==='editorial-argument-locator')
      .sort((a,b)=>a.text.length-b.text.length)
    for(const item of local.filter(r=>['equation','table','figure'].includes(r.kind))){
      const parent=scopes.find(b=>b!==item&&b.offset<=item.offset&&item.offset<b.offset+b.text.length&&b.text.includes(item.text))
      if(parent)item.parent=parent.id
      if(item.kind!=='equation')continue
      const display=loc.findLast(a=>a.offset<=item.offset&&item.offset-a.offset<8&&/^display(?:-\d+)?$/.test(a.id))
      if(display&&!item.number){
        item.url=s.url+'#'+display.id
        item.page=display.page
        item.pageSource='display-anchor'
      }
    }
  }
  // Anchor the unnumbered parts of the arithmetic comparison as well.
  // Read directly from the same transcript as the article and its offsets.
  if(p.id==='monograph'&&s.id==='the-architecture-and-central-thesis'){
    const start=loc.find(a=>a.id==='13-reflective-mathematical-foundation')
    const end=loc.find(a=>a.id==='14-overview-of-source-closure-realization-and-readout')
    if(!start||!end||end.offset<=start.offset)throw Error('Review monograph §1.3')
    const text=s.text.slice(start.offset,end.offset).trim()
    const offset=s.text.indexOf(text,start.offset)
    const part=add('passage','reflective-foundation','1.3 · Reflective Mathematical Foundation',text,offset,{
     url:s.url+'#'+start.id,scope:'source-passage',
    })
    for(const r of records)if(r.section===s.id&&r.kind==='equation'&&r.offset>=offset&&r.offset<end.offset&&!r.parent)r.parent=part.id
  }
  for(const [paper,chapter,key,title,start,anchorId,opts] of [
    ['integral-images','section-10','framework','10.1 · Source, preparation and the fibre of lifts',/^The author conceived and developed Reflective Mathematics/m,'sub-1',{page:43,paragraphs:2}],
    ['common-arithmetic-integers','section-39','framework','39.1 · The choice of a reconstruction problem',/^Jeremy Rodgers conceived and developed Reflective Mathematics/m,'sub-1',{page:244,paragraphs:2}],
    ['common-integral-images','section-20','framework','20 · Fibre constancy on the joint record',/^Fix a class of sources/m,'sec-rm',{page:69,paragraphs:3}],
    ['common-integral-images','section-21','forgetting','21 · Forgetting the arithmetic witness',/^What does the construction give on forgetting its witness/m,'sec-scope',{page:74,paragraphs:1}],
    ['common-integral-images','appendix-a','residue-evaluations','A · Frobenius transitivity on residue evaluations',/^Choose a local generator of/m,'app-arrays',{page:91,paragraphs:1}],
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
  if(p.id==='two-geometries'){
    signRecords(s,add)
    // Connect displays to their exact enclosing statement, proof or example.
    // Do not infer an input to a proof from the position of an equation.
    const passages=records.filter(r=>r.section===s.id&&['manuscript-block','source-passage'].includes(r.scope))
    for(const r of records.filter(r=>r.section===s.id&&r.kind==='equation')){
     const parent=passages.find(b=>b.offset<=r.offset && r.offset<b.offset+b.text.length && b.text.includes(r.text))
     if(parent)r.parent=parent.id
    }
    continue // explicit excerpts replace the heuristic single-line matches
  }
  // The MDX resource lists are citations, including titles that happen to
  // contain terms such as "impossibility of". Bind their printed numbers,
  // links and literal offsets before looking for unlabelled claims.
  if(p.kind==='article')for(const m of s.text.matchAll(/^<span id="source-(\d+)"[^>\n]*\/>\1\\\.[ \t]+(.+)$/gm)){
    const text=m[2].trim(), offset=m.index+m[0].indexOf(text)
    const entry=add('reference','source-'+m[1],text.split(' [Read source]')[0],text,offset,{
      url:s.url.split('#')[0]+'#source-'+m[1],origin:'source-passage',scope:'source-passage',structures:[],
    })
    const href='/consciousness/monograph/resources-continued-operation-and-agency'
    if(text.includes(']('+href+')'))entry.readingLinks=[{
      record:'shadow-theory-and-consciousness:section:resources-continued-operation-and-agency',
      locators:[{offset:offset+text.indexOf(href),url:href}],
    }]
  }
  for(const m of s.text.matchAll(/(?:^|\n)([^\n]{25,2500})(?=\n|$)/g)){
    const t=clean(m[1])
    if(p.kind==='article'&&/^<span id="source-\d+"/.test(t))continue
    if(/^(?:\d+-)?(?:references|bibliography)$/i.test(s.id)||/^\[\d+\]\s/.test(t))continue
    if(pdfEditions.has(p.id)&&/^(?:contents|list-of-(?:figures|tables)|index)$/.test(s.id))continue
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
    // Reviewed false matches in the monograph: an ambiguity inside Example 41.3, a pointer
    // back to the open question stated just before it in §29.39, and two remarks in Appendix F.
    if(kind==='problem'&&p.id==='reflective-mathematics'&&/The integral world remains unresolved modulo|the open question about the full language on this same alphabet does not prevent|^Which part of an argument can a reader recover by running a program|why an unresolved leaf matters more than/.test(t))continue
    if(kind&&p.id!=='sounding-the-source'){
      const pos=m.index+(m[0].startsWith('\n')?1:0)
      const {body,at}=arithmeticTex.has(p.id)&&oddDollar(t)?
        paragraphs(s.text,pos,pos+m[1].length):{body:t,at:pos}
      add(kind,s.id+'-'+key(t),first(body),body,at,{status:'proposed',origin:'passage-match'})
    }
  }
 }
 if(!records.length&&p.sections.length){
  // A guide may contain useful structural context without asserting a theorem.
  for(const s of p.sections)records.push({id:p.id+':passage:'+s.id,kind:'passage',paper:p.id,version,domain:p.domain,title:s.title,section:s.id,url:s.url,offset:0,publicationStatus:p.status,origin:p.extraction||'web-edition',review:'unreviewed',status:'context',text:s.text,structures:classify(s.text)})
 }
 resolveReferences(p,records,digest)
 records.push(...problemRecords(records,p))
 consolidateMatches(records)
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
 resolveEditionLinks(p,records)
 resolveBibliography(p,records,digest)
 const checkedArguments=reviewedLocations[p.id]
 if(checkedArguments&&p.extraction){
   const index=new Map(records.map(r=>[r.id,r]))
   for(const [id,pin] of checkedArguments){
     const row=index.get(id)
     if(row?.url!==pin.url||digest(row.text)!==pin.digest)throw Error('Recheck argument '+id)
     if(pin.context)continue
     const target=index.get(p.id+':'+pin.target)
     if(!target||digest(target.text)!==pin.targetDigest||(pin.targetURL&&pin.targetURL!==target.url))
       throw Error('Recheck argument destination '+id)
   }
 }
 // A physical page checked for a comparison also applies to the record
 // itself. A number of legacy Markdown indexes only give chapter starts.
 const checked=new Map()
 for(const r of records){
  const page=checkedLocation(p,r,digest)
  if(page){
   r.page=page
   r.pageSource='physical PDF comparison'
   checked.set(r.id,r)
  }
 }
 for(const r of records){
  const parent=checked.get(r.parent)
  if(parent&&parent.url===r.url&&r.status==='proposed'&&!checked.has(r.id)){
   r.page=parent.page
   r.pageSource='physical page of parent'
  }
 }
 // Standalone excerpts must also distinguish the original construction
 // from the author's reconstruction, even without the catalogue entry.
 for(const row of records){
   if(row.logic&&p.workId)row.workId=p.workId
   // Identity generation above retains its original keys. Excerpt
   // boundaries, however, may not cut an astral math letter in half.
   row.title=row.title.replace(/[\uD800-\uDBFF]$/,'')
    row.title=finishFormula(row.title,row.text)
      .replace(/^Proof\.\*(?=\s|$)/,'Proof.')
      .replace(/\[([^\]\n]+)\]\(\/[^)\s]*(\)|$)/g,(_,name,closed)=>name+(closed?'':'…'))
   if(!row.text.isWellFormed()||!row.title.isWellFormed())throw Error('Incomplete Unicode in '+row.id)
 }
 if(p.credit)for(const row of records)row.credit=p.credit
 return records
}
export function links(records){
 const edges=[],lookup=new Map(records.map(r=>[r.id,r]))
 if(lookup.size!==records.length)throw Error('Duplicate record id')
 for(const r of records){
   function edge(type,id,reason,status='proposed',extra={}){
    if(!lookup.has(id)||id===r.id)return
    edges.push({id:'link-'+key([r.id,type,id]),sources:[r.id],target:id,type,status,reason,history:[],...extra,evidence:[r,lookup.get(id)].map(n=>({id:n.id,url:n.url,page:n.page,version:n.version,digest:digest(n.text)}))})
   }
   if(r.opensWith)edge('opens-with',r.opensWith,'First reading unit of this edition.','provenance')
   if(r.cites){
     const {id,doi,localIdentifier,exact}=r.cites
     if(lookup.has(id)&&lookup.get(id).identifier!==localIdentifier)throw Error('Stale citation '+id)
     if(exact)edge('cites-publication',id,'The printed reference and the local publication list the same DOI, '+doi+'. This link identifies the cited work.','source-reference')
     else edge('same-title',id,'The reference prints '+doi+'. The local edition with the same title is '+localIdentifier+'. Version equivalence has not been established.','provenance')
   }
   if(r.sectionRecord)edge('in-section',r.sectionRecord,'The edition locates this passage in the cited reading unit.','provenance')
   if(r.follows)edge('follows',r.follows,'Previous reading unit in the published order.','provenance')
   if(r.equationStart){
     const start=lookup.get(r.equationStart)
     if(start?.kind!=='equation'||start.paper!==r.paper||start.page!==r.page-1)throw Error('Missing opening of '+r.id)
     edge('follows',r.equationStart,'The display closes the bracket opened on the previous page. Read both parts as equation ('+r.number+').','provenance')
   }
   const seen=new Set()
   if(r.localCitation){
     if(!lookup.has(r.localCitation))throw Error('Missing cited statement '+r.id)
     edge('references',r.localCitation,'The source mentions this result at a line break. The target gives the numbered statement.','provenance')
     seen.add(r.localCitation)
   }
   for(const {record,locators} of r.readingLinks||[]){
     if(!lookup.has(record))throw Error('Lost edition link '+record)
     edge('references',record,'An explicit link in the native edition. See the cited section and its recorded offset. A reference alone establishes no logical dependency.','provenance',{locators})
     seen.add(record)
   }
   if(r.parent)edge('extracted-from',r.parent,r.grid&&r.kind==='equation'&&lookup.get(r.parent)?.kind==='table'
     ?'The numbered equation is this table. Each record gives the same array and printed label with its own reading anchor.'
     :'The source passage and derived annotation share a locator. Check the complete statement before using the annotation.','provenance')
   for(const app of r.discusses||[]){
     const id=r.paper+':'+app
     if(!lookup.has(id))throw Error('Missing target of a discussion '+id)
     const reason=r.origin==='source-passage'?'This passage gives a detailed formulation, supporting argument or qualification in the same section. The link identifies its scope.':'Opening of the associated analysis in this section. This locator carries no claim of proof verification.'
     edge('discussion-of',id,reason,'provenance')
   }
   const targets=[r.proofTarget,...(r.otherTargets||[])].filter(Boolean)
   for(const target of targets){
     if(!lookup.has(r.paper+':'+target))throw Error('Proof target missing '+r.id+' -> '+target)
     edge('proof-of',r.paper+':'+target,r.proofBasis||'Proof heading or local statement order. Check the scope against the linked statement.')
   }
   if(r.scope!=='external-citation'&&!['proof','theorem','lemma','proposition','corollary'].includes(r.kind))continue
   if(r.paper==='reflective-mathematics'&&results.has(r.kind)){
     const cited=readingFor(r.number)
     if(cited?.reference){
       const id=r.paper+':'+cited.reference
       if(!lookup.has(id))throw Error('Missing original statement '+id)
       if(!seen.has(id))edge('references',id,cited.reason)
       seen.add(id)
     }
   }
   for(const m of r.text.matchAll(/\b(?:(Main\s+Theorem)\s+([A-H])|(Theorem|Lemma|Proposition|Definition|Corollary)\s+((?:[A-Z]\.?)?\d+(?:\.\d+)*[A-Z]?))\b/g)){
    // An extended argument can itself contain several printed results.
    // A heading introduces its own statement and does not cite it.
    if(/(?:^|\n)#{3,6}\s*$/.test(r.text.slice(0,m.index)))continue
    // §14.3 identifies Maynard [154] before citing that paper's numbered
    // propositions and theorem. The link to 154 is recorded above.
    if(r.paper==='reflective-mathematics'&&r.section==='section-14-3'&&
       /For a uniform improvement use Maynard \[154\],[^\n]*$/.test(r.text.slice(0,m.index)))continue
    // A bracketed citation to another paper can use a number that also
    // exists here. Never turn [13, Theorem 4.12] into a local proof edge.
    if(/\[\d+,[^\]\n]*$/.test(r.text.slice(0,m.index)))continue
    const refKind=m[1]?'theorem':m[3].toLowerCase()
    const refNum=m[2]||m[4]
    const target=targetOf(r.paper+':'+refKind+':'+refNum,lookup)
    if(!target||seen.has(target)||m.index<10||targets.includes(target.slice(r.paper.length+1)))continue
    seen.add(target)
    const phrase=r.text.slice(Math.max(0,m.index-50),m.index+80).replace(/^[\uDC00-\uDFFF]|[\uD800-\uDBFF]$/g,'')
    edge('references',target,'Possible internal citation. Check whether the numbering belongs to another publication. '+phrase)
   }
 }
 return edges
}
