/** Manuscript locators in Reflective Mathematics, Edition 1.0.
 *
 * These are deliberately enumerated. Never assume that every paragraph after
 * a result is a proof. Some are qualifications or introductions to several
 * subsections. Keep a citation or a reading lead distinct from a Proof block.
 */
const discussion = {
  16:[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,26,28,29,30,32,33,34,37,39],
  18:[5,15,16,20,21,22,23,24,29,30],
  20:[7,8,9],
  22:[8,9,11,19,20,22,23,24,26,27,30,32,34,36,37],
  23:[29,30,31,32],
  24:[1,2,3,5,6,7,8,10,11,12,13],
  25:[4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,30,31,32,33],
  28:[2,4,5,6,7,8,9,10,11,12,13,14,15,16,18,19,20,21,22],
  29:[13,14,24,25,26,33,39,40,41,42,43,45,47,48,49,52,53,54,55,56,58,64,65,66,67],
  30:[2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],
}
const openings=new Set(Object.entries(discussion).flatMap(([ch,list])=>list.map(x=>ch+'.'+x)))
// These headings introduce running proofs. The end is exclusive. A null
// end means the last paragraph of that reading unit, never the next unit.
const proofRanges={
  '16.10':['sub-16.7.2','Convergence, completeness and sharp failures'],
  '16.14':['at-section-130','The interval assertion'],
  '16.20':['at-section-144','The classification on lists of models'],
  '16.23':[null,'Necessity, existence and uniqueness'],
  '16.26':['sub-16.25.2','The circle argument and verification of the maps'],
  '18.23':['at-section-203','One input per random gate'],
  '20.7':['sub-20.3.2','The classification and the rank measurements'],
  '20.9':['sub-20.5.2','Characters, clock and extension'],
  '25.15':['sub-25.10.7','The bound on exceptions'],
  '25.22':[null,'The line-preserver criterion'],
  '25.25':['canonical-orders','The projected orders'],
  '29.14':['sub-29.10.4','The divided square defect'],
  '29.25':['sub-29.21.3','Character and interchange'],
  '29.26':['sub-29.21.5','Selection by short histories'],
  '29.39':['sub-29.37.5','The weighted zero test'],
  '29.49':['sub-29.42.6','The finite checks for unbounded runs'],
}
const proofStarts=new Set(Object.keys(proofRanges))

const imports={
  '6.6':['reference:20','The heading imports the degree-kernel theorem from reference 20, Theorem 10.1.'],
  '6.14':['reference:61','The heading attributes construction and comparison to reference 61, Theorems 6.25, 7.19 and 8.16.'],
  '6.36':['theorem:6.35','The adjacent one-prime theorem gives the stated depth range. Check the prime-power specialisation.'],
  '7.2':['proposition:6.19','The paragraph immediately following the statement identifies Proposition 6.19.'],
  '11.1':['proposition:8.17','The source directs the reader to the proof of Proposition 8.17.'],
  '11.2':['proposition:8.18','The paragraph following the statement refers to the bounded phase obstruction in Part I.'],
  '11.3':['lemma:8.19','The paragraph following the statement refers to the proof of Lemma 8.19.'],
  '11.4':['proposition:8.20','The same calculation appears in Part I, Proposition 8.20.'],
  '36.5':['theorem:36.2','The closing paragraphs cite the minimum and sensitivity argument of Theorem 36.2.'],
}
const labels={
  'reflective-mathematics':{
    'section-16-21':[['Counting lemma.','counting-lemma']],
    'section-16-36':[['A test at the first limit.','first-limit'],['Scope. This use','first-limit-scope']],
    'section-16-38':[['Theorem.','unary-test'],['What this rules out.','output-bound'],['Diagnostics.','limit-diagnostics']],
    'section-18-2':[['Finite certificates.','finite-certificates']],
    'section-18-3':[['What remains common.','common-projections']],
    'section-18-6':[['Sharp scope.','sharp-scope']],
    'section-18-7':[['Indeed take ','argument-event-program'],['Related results. The averaging','antecedents']],
    'section-18-8':[['Stability and operations.','stability']],
    'section-18-13':[['Proof','argument-switch']],
    'section-18-19':[['Lemma. In a finite sequence','changing-rows']],
    'section-19-13':[['Positive array lemma.','positive-array']],
    'section-22-9':[['Claim. The action of','transitive-action']],
    'section-22-10':[['Practical meaning.','sign-tolerance'],['The following variant tolerates','sparse-variant']],
    'section-22-11':[['Examples of the sampling','sampling-examples']],
    'section-24-1':[['Derivation. Divide an','derive-minimal-height']],
    'section-24-11':[['Proof. The four sign triples','argument-critical-neighbours']],
    'section-25-5':[['Proof. Fix ','argument-carrier-dimension'],['Deletions.','deletions']],
    'section-25-8':[['Conclusions.','conclusions']],
    'section-25-10':[['Detailed costs.','detailed-costs']],
    'section-25-11':[['Proof of the residual group.','argument-residual'],['Failure of additive recovery.','additive-recovery']],
    'section-25-16':[['What is canonical','canonical-orders']],
    'section-25-19':[['Proof. On each unoriented edge','argument-commuting-lifts'],['Thus the product of the signs','argument-25.31']],
    'section-25-20':[['Proof. First take exact order','argument-character-vertices']],
    'section-25-21':[['Proof and minimality within linear operations.','argument-invariant-line']],
    'section-29-10':[['Proof. Use the integral basis','argument-quarter-turn']],
    'section-29-26':[['Proof. A shared vertex','argument-ball']],
    'section-30-2':[['Proof. The mobile subgroup','argument-mobile']],
    'section-30-17':[['Proof. Each letter has an inverse','argument-cycle']],
    'section-31-11':[['Menu theorem.','small-menu']],
  }
}
export function markReadings(id,u){
  const wanted=labels[id]?.[u.slug]||[]
  for(const [body,name] of wanted){
    const blocks=u.blocks.flatMap(b=>b.type==='proof'?b.blocks:[b]).filter(b=>b.type==='p'&&b.nodes.map(n=>n.s||'').join('').startsWith(body))
    if(blocks.length!==1||blocks[0].id)throw Error('Recheck reading label '+u.slug+' '+body)
    blocks[0].id=name
  }
  if(id!=='reflective-mathematics')return
  for(const [i,b] of u.blocks.entries()){
    if(b.type!=='result'||!openings.has(b.number))continue
    if(b.number==='18.5'){
      // The final italic paragraph belongs to the statement. Keep the
      // historical deep link on it. The discussion starts at §18.5.1.
      const tail=b.blocks.at(-1)
      if(tail?.page!==811||!tail.nodes?.[0].s?.startsWith('In particular')||u.blocks[i+1]?.id!=='sub-18.5.1')throw Error('Recheck the qualification in 18.5')
      tail.id='argument-18.5'
    }
    const after=u.blocks[i+1]
    if(!['heading','p'].includes(after?.type))throw Error('Recheck reading order '+b.id)
    if(b.number==='25.31'){
      // The former anchor starts on the next sheet. Preserve that link at
      // the continuation while allowing the true opening on 1304 as well.
      if(after.id!=='argument-commuting-lifts'||u.blocks[i+2]?.id!=='argument-25.31')throw Error('Recheck the proof of 25.31')
    }
    if(b.number==='16.11'){
      const original=u.blocks[i+2]
      if(after.page!==645||!original.nodes[0].s.startsWith('One circle'))throw Error('Recheck the example in 16.11')
      original.id='argument-16.11'
      after.id='discussion-16.11'
    }
    after.id??='argument-'+b.number
  }
}

export function readingFor(number){
  if(imports[number])return {reference:imports[number][0],reason:imports[number][1]}
  if(!openings.has(number))return null
  return {proof:proofStarts.has(number)}
}

// Each of these lead-ins announces the next step or names a convention.
// Include the first subsection so the excerpt also contains the work.
const includeFirst = new Set([
  '16.16','16.19','23.29','23.31','23.32','25.6','25.24','28.11',
  '30.4','30.6','30.7','30.9','30.10','30.12','30.13','30.16','30.21','30.23','30.25'
])
// These labels occur in running type. Other headings have Markdown markers
// in the public text. Never split a paragraph by looking for a full stop.
const runIn={
  147:'Target adds noise outside $J$',
  249:'One shell, even with full raw multiplicities.',
  250:'Two preset individual shell counts.',
  251:'Two adaptive shell counts.',
  253:'A single cumulative count.',
  254:'Only the nine orders.',
  255:'Just deciding whether the source is $A$.',
  266:'A deliberately enlarged defect.',
  281:'Order 8.',282:'Order 12.',283:'Order 24.',
  348:'D11a. Transfer matrices.',
  349:'D11b. Equality in the growth estimate.',
  350:'D11c. Finite rank languages and termination.',
  354:'Two valuations force a short period.',
  355:'Reduction to three matrices.',
  356:'Why finitely many tests exhaust the positive comparisons here.',
  357:'Small exact certificates.'
}
function discussionGuide(s,next,number){
  // These are reading links, carrying no inference about logical dependency.
  // Stop before any subsequent formal statement or separate proof block.
  const start=next.offset
  const stop=s.blocks.find(b=>b.offset>start)?.offset??s.text.length
  const anchors=s.anchors.filter(a=>a.offset>=start&&a.offset<stop)
  const region=s.text.slice(start,stop)
  const headings=[]
  function heading(title,offset,anchor){
    if(!anchor?.page||!s.text.startsWith(title,offset))throw Error('Recheck heading '+number+' '+title)
    headings.push({title,offset,page:anchor.page,url:s.url+'#'+anchor.id})
  }
  for(const m of region.matchAll(/^(#{3,4} )(.+)$/gm)){
    const marker=start+m.index,offset=marker+m[1].length
    // This bold condition leads straight into the rank equality on p. 1774.
    if(number==='30.5'&&m[2].startsWith('Within §30.4.1 before reversal'))continue
    const at=anchors.find(a=>a.offset===marker)??anchors.find(a=>a.offset===offset&&a.id.startsWith('p-'))
    heading(m[2],offset,at)
  }
  for(const a of anchors){
    const id=/^at-section-(\d+)$/.exec(a.id)
    if(id&&runIn[id[1]])heading(runIn[id[1]],a.offset,a)
  }
  headings.sort((a,b)=>a.offset-b.offset)
  const count=region.startsWith('###')||includeFirst.has(number)?1:0
  if(count&&!headings.length)throw Error('Lost first subsection '+number)
  const boundary=headings[count]
  // Both passages also have a longer indexed proof. Locate the initial
  // construction rather than reproducing that proof as a second record.
  const leadEnd={'16.39':'A compatible limiting table of individual answers',
    '25.31':'Rational rotations identify'}[number]
  const end=leadEnd?s.text.indexOf(leadEnd,start):
    boundary?s.text.lastIndexOf('\n',boundary.offset-1)+1:stop
  if(!(start<end&&end<=stop))throw Error('Recheck introductory passage '+number)
  const body=s.text.slice(start,end).trimEnd()
  if(!body.startsWith(region.split('\n\n')[0].trimEnd())||body.length<180||/\n#{3,4} [^\n]+$/.test(body))
    throw Error('Incomplete reading '+number+' '+body.slice(-55))
  return {headings,body}
}
export function readingGuide(s,add){
  for(const b of s.blocks){
    const number=b.number
    if(!openings.has(number))continue
    const next=number==='25.31'?s.anchors.find(a=>a.id==='argument-25.31'):
      s.anchors.find(a=>a.offset>=b.offset+b.text.length)
    if(!next?.page)throw Error('Recheck opening '+s.url+' '+number)
    const proof=proofStarts.has(number)
    // In these openings the first paragraph alone stops before the actual
    // unnumbered theorem or immediately before its displayed hypotheses.
    const detailed={
      '28.20':'sub-28.18.1','28.21':'sub-28.19.1',
      '30.15':'sub-30.13.1','30.17':'sub-30.15.1',
    }[number]
    const [last,part]=proofRanges[number]||[detailed]
    const end=last?s.anchors.find(a=>a.id===last)?.offset:s.text.length
    if(!(end>next.offset))throw Error('Recheck end of argument '+number)
    const region=s.text.slice(next.offset,end).trimEnd()
    const guide=proof?null:discussionGuide(s,next,number)
    const body=proof||detailed?region:guide.body
    if(detailed&&!body.includes('Theorem.'))throw Error('Recheck detailed formulation '+number)
    if(!body||proof&&!/^(?:#### )?Proof\b/.test(body))throw Error('Recheck opening '+s.url+' '+number+' '+body.slice(0,30))
    if(proof&&body.length<180)throw Error('Argument lacks its body '+number)
    const name=b.text.split('\n')[0].replace(/^#### /,'').split(' (')[0]
    const target=b.id.replace('-',':')
    const details={page:next.page,url:s.url+'#'+next.id,status:'proposed',
      origin:proof?'editorial-argument-locator':'editorial-reading-locator',
      scope:proof?part+'. Includes the reasoning and adjacent qualifications in this part of the manuscript.':
        'Reading locator for the discussion following this statement. It can include qualifications, constructions or several stages of reasoning.'}
    if(proof)Object.assign(details,{proofTarget:target,proofBasis:'The proof following '+name+' addresses this part of the result. '+part+'.'})
    else {
      details.discusses=number==='22.22'?[target,'theorem:22.21']:[target]
      if(guide.headings.length)details.headings=guide.headings
    }
    add(proof?'proof':'passage','opening-'+number,proof?name+' · '+part:'Discussion · '+name+' · '+s.title,body,next.offset,details)
  }
}
