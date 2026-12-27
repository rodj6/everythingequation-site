import fs from 'node:fs'
import zlib from 'node:zlib'
import {chapterHtml} from './source-text.mjs'
import {readingGuide} from './argument-guide.mjs'

/** Exact figure, reading table and bibliography boundaries. A following anchor
 * may be inside the same table, or several paragraphs after the caption. */
export function evidenceIn(section, stem) {
  const wanted=section.anchors.filter(a=>/^(figure|table|ref)-/.test(a.id)||a.id==='cover')
  if(!wanted.length)return []
  const raw=fs.existsSync(stem+'.html')?fs.readFileSync(stem+'.html','utf8'):zlib.gunzipSync(fs.readFileSync(stem+'.html.gz')).toString('utf8')
  const rows=[]
  for(const m of raw.matchAll(/<(figure|div|p)(?: class="(?:ed-table|ed-table-wrap)")? id="((?:figure|table|ref)-[\w.-]+|cover)"[^>]*>[\s\S]*?<\/\1>/g)){
    const anchor=m[2],loc=wanted.find(a=>a.id===anchor)
    const kind=anchor.startsWith('ref-')?'reference':anchor.startsWith('table-')?'table':'figure'
    const body=chapterHtml(m[0]).text.trim()
    if(!loc?.page||!body||!section.text.slice(loc.offset).trimStart().startsWith(body))throw Error('Recheck source evidence '+section.url+'#'+anchor)
    const offset=loc.offset+section.text.slice(loc.offset).length-section.text.slice(loc.offset).trimStart().length
    const src=m[0].match(/<img [^>]*src="([^"]+)"/)?.[1]
    if(kind==='figure'&&!src)throw Error('Missing drawing '+section.url+'#'+anchor)
    rows.push({anchor,kind,page:loc.page,offset,end:offset+body.length,...(src?{src}:{})})
  }
  // Recovered captions retain the former table-pNNN fragment in
  // a span inside the same figure. It must not create a second table.
  for(const a of wanted)if(!rows.some(row=>row.anchor===a.id)&&!raw.includes('<span id="'+a.id+'"'))throw Error('Missing evidence '+section.url+'#'+a.id)
  return rows
}

// A closing square can end an argument running across multiple subheadings,
// including other proofs. The outer claim in each case is identified here.
const sectional={
  '4.10':['theorem:4.60','theorem:4.59'],
  '18.22':['theorem:18.28'],
  '29.1':['theorem:29.3'],'29.2':['proposition:29.4'],'29.3':['proposition:29.5'],
  '29.4':['lemma:29.6'],'29.5':['theorem:29.8'],'29.6':['theorem:29.9'],
  '29.11':['proposition:29.16'],'29.12':['theorem:29.17'],'29.13':['theorem:29.18'],
  '29.14':['theorem:29.19'],'29.16':['lemma:29.20'],'29.17':['theorem:29.21'],
  '29.18':['theorem:29.22'],'29.20':['theorem:29.23'],'29.23':['proposition:29.28'],
  '29.25':['theorem:29.29'],'29.27':['theorem:29.30'],'29.28':['theorem:29.31'],
  '29.29':['lemma:29.32'],'29.31':['theorem:29.34'],'29.32':['theorem:29.35'],
  '29.33':['theorem:29.36'],'29.34':['theorem:29.37'],'29.37':['theorem:29.38'],
  '29.41':['theorem:29.46'],'29.45':['theorem:29.51'],'29.50':['theorem:29.57'],
  '29.68':['theorem:29.68'],'29.78':['theorem:29.70'],
  '41.4':['theorem:41.8'],'41.5':['theorem:41.11'],'41.8':['theorem:41.18'],
}

const bookProofs={
  '4.7#proof-4':['theorem:4.38'],
  '6.8#proof-5':['theorem:6.31','theorem:6.29'],
  '9.9#proof-4':['theorem:9.22'],'9.9#proof-6':['theorem:9.22'],
  '10.2#proof':['theorem:10.4'],'10.5#proof':['theorem:10.4'],
  '10.9#proof-3':['theorem:10.19'],'10.9#proof-4':['theorem:10.19'],
  '16.38#proof':['theorem:unary-test'],'16.38#proof-2':['passage:output-arity'],
  '18.6#proof':['passage:scalar-expectations'],
  '18.7#proof':['passage:binary-grid'],
  '18.19#proof':['passage:circle-rows'],'18.19#proof-2':['lemma:changing-rows'],
  '20.14#proof-2':['passage:stability-score'],'22.10#proof-2':['passage:sparse-variant'],
  '22.12#proof':['passage:incomplete-comparisons'],
  '29.10#proof':['claim:residual-sign'],
  '29.54#proof':['theorem:29.60'],'29.55#proof':['theorem:29.61'],
  '31.5#proof-4':['theorem:31.20','theorem:31.16'],
}
const bridgeProofs={
  '7#proof-4':['corollary:exceptional-durations'],
  '10#proof':['theorem:10.2'],'10#proof-3':['theorem:10.2'],
}
const sectionNumber=s=>s.id.replace(/^section-/,'').replaceAll('-','.')
function argumentsFor(paper,s){
  const n=sectionNumber(s)
  if(paper==='reflective-mathematics')return [n,bookProofs]
  if(paper==='arithmetic-spectral-bridge')return [n,bridgeProofs]
  return [n,{}]
}
export function locateProof(paper,s,block,row){
  const [n,list]=argumentsFor(paper,s)
  const assigned=list[n+'#'+block.id]
  if(!assigned)return
  row.proofTarget=assigned[0]
  if(assigned.length>1)row.otherTargets=assigned.slice(1)
  row.proofBasis='Explicit heading or scoped argument in the cited section. The target records which claim this part addresses.'
}

// Source headings that have no theorem number in print. The URL points
// to the heading, while the offset is the first character of the passage.
function passage(s,add,kind,local,title,start,end,opts={}){
  const a=s.anchors.find(x=>x.id===start)
  const stop=opts.until?s.text.indexOf(opts.until,a?.offset):end?s.anchors.find(x=>x.id===end)?.offset:s.text.length
  const offset=opts.from?s.text.indexOf(opts.from,a?.offset):a?.offset
  if(!a?.page||!(offset>=a.offset)||!(stop>offset))throw Error('Recheck passage '+s.url+'#'+start+' '+local)
  const {from,until,...extra}=opts
  return add(kind,local,title,s.text.slice(offset,stop),offset,{
    scope:'source-passage',page:a.page,url:s.url+'#'+start,...extra,
  })
}
// A number of statements in running type refine a numbered overview.
// Keep their hypotheses together, including the set-up in the preceding
// paragraphs. Treat them as passages, so a restatement never counts as a
// second independent theorem. End anchors are exclusive.
const furtherReadings=[
  ['16.21','counting-lemma','counting-lemma',null,'Counting lemma · recover before projecting','Counting lemma.','proposition:16.22'],
  ['16.24','extension-criterion','at-section-157','sub-16.24.2','Extending finite jump measures · criterion and all lifts','Exact extension criterion','theorem:16.25'],
  ['16.30','countable-module','at-section-169','sub-16.30.2','Countable modules · how finite order forces the residue action','A countable-module point','proposition:16.31'],
  ['16.34','least-extension','sub-16.34.2','sub-16.34.3','Projective values · least extension and factorization','Least-extension theorem.','theorem:16.35'],
  ['16.38','output-bound','output-bound','at-section-179','Limits of testing equality at bounded output arity','What this rules out.','passage:output-arity'],
  ['16.39','borel-claim','sub-16.39.4','sub-16.39.5','Borel families · parameter laws, continuity and total variation','Claim. This construction gives','theorem:16.37'],
  ['18.2','finite-certificates','finite-certificates','at-section-193','Positive deficiency and a finite certificate','Finite certificates.','proposition:18.3'],
  ['18.3','common-projections','common-projections','sub-18.3.2','Common output projections and lost correlations','What remains common.','proposition:18.4'],
  ['18.6','sharp-scope','sharp-scope',null,'Unbounded expectations outside the two tests','Sharp scope.','passage:scalar-expectations'],
  ['18.7','antecedents','antecedents',null,'Averaging on the binary grid · antecedents and priority','Related results.','passage:binary-grid'],
  ['18.8','stability','stability','sub-18.8.3','Linear memory · stability, reverse fibres and closure','Stability and operations.','theorem:18.11'],
  ['18.19','mixed-error','at-section-205','sub-18.19.3','Conditional product bound for the mixed circle example','The error interval is for this mixed circle example','passage:circle-rows'],
  ['18.19','projected-circuit','at-section-206','sub-18.19.4','Projected circuit · a variance bound with fewer wires than output rows','Consequence for a projected circuit','lemma:changing-rows'],
  ['19.13','positive-array','positive-array',null,'Positive array lemma · limiting exponent and Poisson jumps','Positive array lemma.','theorem:19.22','Direct deficit. Suppose'],
  ['22.9','transitive-action','transitive-action',null,'Rational components · transitivity on the projective line','Claim. The action of','proposition:22.20'],
  ['22.10','sign-tolerance','sign-tolerance','sparse-variant','Sparse recovery · sign tolerance and the unknown sampling density','Practical meaning.','proposition:22.25'],
  ['22.11','sampling-examples','sampling-examples',null,'Sampling examples, cutoff choice and the scope of the error bound','Examples of the sampling hypothesis.','theorem:22.28'],
  ['25.8','minor-tests','sub-25.8.10','sub-25.8.12','Labelled absolute minors · binary costs and common signs','one common character'],
  ['28.20','failed-population','sub-28.20.1','sub-28.20.2','Field size 27 · complementarity for the two copies','Claim. No $E$-automorphism','proposition:28.22'],
  ['29.12','local-certificate','sub-29.12.1','sub-29.12.2','Prime-power actions · statement with finite certificate','Theorem (with a finite certificate).','theorem:29.17'],
  ['29.14','residue-projection','sub-29.14.3','sub-29.14.4','Projections along lines of distinct residues','Claim. If','theorem:29.19'],
  ['29.30','assembly-test','sub-29.30.6','sub-29.30.7','Decision theorem · integral assembly and equality of the specified records','Decision theorem.'],
  ['29.37','pure-decisions','sub-29.37.1','sub-29.37.2','Decision procedure for pure trace 24 and its limits','Further decision theorem.','theorem:29.38'],
  ['29.71','polynomial-tangent','sub-29.71.2','sub-29.71.3','Producing a polynomial tangent over the 3-adic field','Claim. $P+z(I-P)'],
  ['30.3','signed-inputs','sub-30.3.1','sub-30.3.2','Signed systems · hypotheses and reconstruction without coordinates','Theorem. These tests','proposition:30.4'],
  ['30.9','double-cosets','sub-30.9.1','sub-30.9.2','Unordered composition · the double coset formulation','Theorem. These systems','theorem:30.11'],
  ['30.16','aggregate-test','sub-30.16.1','sub-30.16.2','Aggregate test · exact medium and strict endpoint','Theorem. In this medium','proposition:30.18'],
  ['30.17','cycle-conditions','sub-30.17.1','argument-cycle','Ordered cycles · the complete list of conditions on the finite table','Theorem. The following conditions','theorem:30.19'],
  ['30.17','finite-units','sub-30.17.2','sub-30.17.3','Finite units lemma · cancellation and the commutator subgroup','Lemma. In a domain','theorem:30.19'],
  ['30.20','minimum-span','sub-30.20.3','sub-30.20.4','Local theorem · minimum exterior span and the full column tree','Local theorem.','theorem:30.22'],
  ['30.22','smith-table','sub-30.22.2','sub-30.22.3','Integral boundary pairing · the Smith table and the minor ideals','Integral boundary pairing theorem','theorem:30.24'],
  ['30.22','trace-observation','sub-30.22.7','sub-30.22.8','Exact trace observation with the matching data','Theorem. In E1 take','theorem:30.24'],
  ['30.24','growth-test','sub-30.24.6','sub-30.24.7','Growth test · the exceptional set in the unlabelled prefix metric','Theorem. In the unlabelled','theorem:30.26'],
  ['30.26','generation','sub-30.26.7','sub-30.26.8','Generation from a two-operator extremum','Generation theorem.','proposition:30.28'],
  ['31.1','ball-formulation','proof-5','at-section-373','Agreement theorem inside the standard ball argument','Agreement theorem.','theorem:31.5'],
  ['31.11','small-menu','small-menu','theorem-31.44','Menu theorem · the modified two-step construction','Menu theorem.','theorem:31.43'],
]
export function addTranscriptSources(p,s,add) {
  const num=sectionNumber(s)
  const monograph=p.id==='reflective-mathematics'
  for(const row of s.evidence||[]){
    const {kind,anchor,page,offset,end,src}=row
    const body=s.text.slice(offset,end)
    const label=anchor==='cover'?'cover':anchor.split('-').slice(1).join('-')
    const name=monograph&&anchor==='table-p481'?'Recognition algorithm · §13.2':
      anchor==='cover'?'Cover':kind==='reference'?body.slice(0,154):/^p\d/.test(label)?
      'Table · p. '+page+' · '+s.title:kind[0].toUpperCase()+kind.slice(1)+' '+label
    add(kind,label,name,body,offset,{page,url:s.url+'#'+anchor,scope:'source-passage',...(src?{image:src}:{})})
  }
  function stage(local,start,end,target,what,until){
    passage(s,add,'proof',local,what,start,end,{until,proofTarget:target,status:'proposed',origin:'editorial-argument-locator',scope:'A stage of the argument in the source. Includes the surrounding derivation.'})
  }
  if(p.id==='arithmetic-spectral-bridge'){
    if(num==='7')passage(s,add,'corollary','exceptional-durations','Corollary · Exceptional durations','at-section-76','proof-4',{from:'Corollary (Exceptional durations)'})
    if(num==='2')stage('correspondence-bijections','sub-2.1','sub-2.4','theorem:1.1','Theorem 1.1 · lattices, jumps, filtration and trace')
    if(num==='3')stage('correspondence-semiring','sub-3.1',null,'theorem:1.1','Theorem 1.1 · the semiring assertions','The zero is the empty inclusion.')
  }
  if(!monograph)return
  readingGuide(s,add)
  for(const [section,key,start,end,title,required,target,until] of furtherReadings){
    if(section!==num)continue
    const entry=passage(s,add,'passage',key,title,start,end,{
      until,status:'context',origin:'source-passage',...(target?{discusses:[target]}:{})
    })
    if(!entry.text.includes(required))throw Error('Recheck extended reading '+section+' '+key)
  }
  // A heading in the running argument can introduce a different claim.
  // Use a separate premise for the strengthened theorem in §16.29.2,
  // for the height calculation and for the two auxiliary group arguments.
  if(num==='16.4')stage('free-property','at-section-113','at-section-114','theorem:16.8','Theorem 16.8 · the free extension in the first two descriptions')
  if(num==='16.16')stage('closed-subcategories','at-section-133','at-section-134','proposition:16.18','Proposition 16.18 · classification, generation and inclusion in the joint topology')
  if(num==='16.29'){
    passage(s,add,'passage','recover-group-law','Recovering the group law from a compact space and homeomorphisms','sub-16.29.2','at-section-168',{discusses:['theorem:16.30']})
    stage('recover-group-law','at-section-168',null,'passage:recover-group-law','Rigidity without a supplied group law · arity, symmetry and recovery')
  }
  if(num==='24.1'){
    passage(s,add,'passage','minimal-height','The minimal height and the repetitions of a signed rational point','sub-24.1.2','derive-minimal-height')
    stage('minimal-height','derive-minimal-height','sub-24.1.3','passage:minimal-height','Minimal heights and quaternion content · derivation and multiplicities')
  }
  if(num==='25.11'){
    passage(s,add,'passage','residual-group','Residual automorphisms of the two multiplicative monoids','sub-25.11.4','argument-residual')
    stage('residual-group','argument-residual','additive-recovery','passage:residual-group','Residual group · commutators and sign choices at primes')
  }
  if(num==='25.21'){
    passage(s,add,'passage','invariant-line','The invariant line, the quotient line and the norm on a single product','sub-25.21.6','argument-invariant-line')
    stage('invariant-line','argument-invariant-line','sub-25.21.7','passage:invariant-line','The three factors · minimality within linear operations')
  }
  if(num==='30.12'){
    passage(s,add,'passage','two-return-test','The strict two-return test and its endpoint hypotheses','sub-30.12.1','at-section-362',{discusses:['theorem:30.14']})
    stage('two-return-test','at-section-362','sub-30.12.2','theorem:30.14','Theorem 30.14 · strict threshold and the endpoint example')
    passage(s,add,'passage','scale-law','The relative threshold and the extra condition on the point stabilizer','sub-30.12.2','at-section-364',{discusses:['theorem:30.14']})
    stage('scale-law','at-section-364','sub-30.12.3','theorem:30.14','Theorem 30.14 · the scale-relative law and why it needs the coupling')
  }
  // Subsection titles explicitly identify these arguments. The preceding
  // numbered statement is not always their precise target. For example
  // §25.8.12 concerns minors, not the punctured ball of Theorem 25.12.
  if(num==='16.42')stage('joint-sufficiency','sub-16.42.2','sub-16.42.3','theorem:16.39','Theorem 16.39 · sufficiency and uniqueness')
  if(num==='25.8')stage('minor-reconstruction','sub-25.8.12','sub-25.8.13','passage:minor-tests','Labelled minors · exact reconstruction before the lower bounds')
  if(num==='28.20')stage('finite-support','sub-28.20.2',null,'passage:failed-population','Complementarity · finite support obstruction')
  if(num==='30.3')stage('compact-reduction','sub-30.3.4','sub-30.3.5','passage:signed-inputs','Compact entrance · proof in dependency order')
  if(num==='30.16')stage('integrality','sub-30.16.2','sub-30.16.3','proposition:30.18','Proposition 30.18 · proof by integrality')
  if(num==='30.22')stage('smith-table','sub-30.22.3','sub-30.22.4','passage:smith-table','Integral boundary pairing · proof of the Smith table')
  // Before the closing rules were recovered these examples appeared as
  // snippets inside the preceding proofs. Retain both public identifiers
  // at the actual examples, without attributing them to those proofs.
  if(num==='16.36')passage(s,add,'technique','section-16-36-b308b676a81826ed-a5331d5a94b897a9',
    'Contradiction · Finite roots without a compatible chain','first-limit','first-limit-scope',
    {status:'proposed',origin:'source-example'})
  if(num==='16.38'){
    passage(s,add,'technique','section-16-38-2-a5331d5a94b897a9',
      'Contradiction · Separating stages by output arity','at-section-179','limit-diagnostics',
      {status:'proposed',origin:'source-example'})
    passage(s,add,'theorem','unary-test','Theorem · Exact unary test for arbitrary menus','unary-test','proof',{from:'#### Theorem.'})
    passage(s,add,'passage','output-arity','Partial theories first split at any prescribed output arity','sub-16.38.4','proof-2')
  }
  if(num==='29.43')passage(s,add,'problem','section-29-43-1b41efeb3e63971b',
    'The open cycle question at 27','at-section-361',null,{status:'proposed',origin:'source-question'})
  // In each pair the anonymous Proof is in a later subsection. It cannot
  // stand in for the argument printed immediately after the numbered result.
  if(num==='18.6'){
    passage(s,add,'passage','scalar-expectations','Scalar expectations and the two compactness tests','sub-18.6.5','proof')
    stage('two-tests','sub-18.6.2',null,'theorem:18.6','Theorem 18.6 · precompactness, wiring and record topology','More general instruments. For full answer laws')
  }
  if(num==='18.7'){
    passage(s,add,'passage','binary-grid','Extremizing nodes and the change at five on the binary grid','sub-18.7.4','proof')
    stage('event-program','argument-event-program',null,'proposition:18.7','Proposition 18.7 · feasible signed differences and attainment','When $\\epsilon=0$ and $H$ is minimal')
  }
  if(num==='18.13')stage('switch','argument-switch','at-section-198','proposition:18.20','Proposition 18.20 · the arity needed for a shared switch')
  if(num==='18.19'){
    passage(s,add,'passage','circle-rows','A sharp width and a quantitative obstruction on two circle rows','sub-18.19.2','proof')
    passage(s,add,'lemma','changing-rows','Lemma · Uniform control of changing row tests','changing-rows','proof-2',{from:'Lemma. In a finite sequence'})
    stage('binary-width','sub-18.19.4','sub-18.19.5','theorem:18.25','Theorem 18.25 · proof of the formula')
  }
  if(num==='20.14')passage(s,add,'passage','stability-score','A single linear score and a stability estimate','sub-20.14.1','proof-2')
  if(num==='22.10')passage(s,add,'passage','sparse-variant','Adversarial errors in a vanishing fraction of pairs','sparse-variant','proof-2',{from:'The following variant tolerates'})
  if(num==='22.12'){
    passage(s,add,'passage','incomplete-comparisons','Stability under approximate and incomplete comparisons','sub-22.12.4','proof',{from:'There is also a qualitative stability result'})
    stage('cutoff','at-section-247','sub-22.12.4','theorem:22.29','Theorem 22.29 · separation, incidence and exact cutoff recovery')
  }
  if(num==='29.10'){
    passage(s,add,'claim','residual-sign','Claim · Necessary signs and the integer constraint in the hyperbolic branch','sub-29.10.6','proof')
    stage('quarter-turn','argument-quarter-turn','sub-29.10.6','lemma:29.15','Lemma 29.15 · the bounded quarter-turn test')
  }
  // Additional proof labels occur in running type or as the title of a
  // subsection. The premise includes the actual assumptions and parameters.
  if(num==='24.11'){
    passage(s,add,'passage','critical-neighbours','Sharp recovery from critical neighbours without a lattice','sub-24.11.3','argument-critical-neighbours')
    stage('critical-neighbours','argument-critical-neighbours',null,'passage:critical-neighbours','Critical neighbours · recovery and the observation lower bound','Isolation consequence.')
  }
  if(num==='25.5'){
    passage(s,add,'passage','carrier-dimension','Minimal carrier dimension under the stated selection criteria','sub-25.5.12','argument-carrier-dimension')
    stage('carrier-dimension','argument-carrier-dimension',null,'passage:carrier-dimension','Minimal carrier dimension · pure directions and the rank-four case','### Deletions.')
  }
  if(num==='25.16'){
    passage(s,add,'passage','rank-hypothesis','Equivalent tests after removing the rank hypothesis','sub-25.16.7','sub-25.16.8')
    stage('rank-hypothesis','sub-25.16.8','sub-25.16.9','passage:rank-hypothesis','Finite common symmetry · equivalence of the tests')
  }
  if(num==='25.19')stage('commuting-lifts','argument-commuting-lifts','sub-25.19.6','theorem:25.31','Theorem 25.31 · edge signs and commuting lifts')
  if(num==='25.20'){
    passage(s,add,'passage','character-vertices','The canonical map from characters to vertices','sub-25.20.1','argument-character-vertices')
    stage('character-vertices','argument-character-vertices',null,'passage:character-vertices','Characters to vertices · odd and dyadic cases','Spectral transport.')
  }
  if(num==='29.26'){
    passage(s,add,'theorem','agreement-ball','Agreement theorem · the shared vertices form a ball','sub-29.26.2','argument-ball',{from:'Agreement theorem.'})
    stage('agreement-ball','argument-ball',null,'theorem:agreement-ball','Agreement theorem · common depth and the plane recursion','Exact realizations.')
  }
  if(num==='30.2')stage('mobile','argument-mobile','sub-30.2.3','theorem:30.3','Theorem 30.3 · mobility, the converse and the linearity test')
  if(num==='30.17')stage('ordered-cycle','argument-cycle','sub-30.17.5','theorem:30.19','Theorem 30.19 · cancellation, ordered records and the universal additive carrier')
  const targets=sectional[num]
  if(!targets)return
  const anchor=s.anchors.find(a=>a.id===(num==='18.22'?'sub-proof-1-coherent-localization':'sub-'+num+'.1'))
  const end=s.text.indexOf('□',anchor?.offset)
  if(!anchor?.page||end<=anchor.offset||targets.some(k=>!s.anchors.some(a=>a.id===k.replace(':','-')&&a.offset<anchor.offset)))throw Error('Review extended argument '+num)
  const label=targets.map(k=>k.replace(':',' ')).join(' and ')
  add('proof','sectional-'+num,'Argument for '+label+' · §'+num,s.text.slice(anchor.offset,end+1),anchor.offset,{
    url:s.url+'#'+anchor.id,proofTarget:targets[0],...(targets.length>1?{otherTargets:targets.slice(1)}:{}),
    page:anchor.page,origin:'editorial-argument-locator',status:'proposed',
    scope:'From the first proof subsection through the printed closing square. May include auxiliary results.',
    proofBasis:'The argument following the named statement runs through subsection headings to the closing square. See §'+num+'.',
  })
}
