/**
 * Offline research matching. The classifier supplies facets, never truth values.
 * Only explicit ground predicates enter the Horn search. Analogy and formula
 * proposals stay in a separate queue and cannot become premises.
 */
import { createHash } from 'node:crypto'

import {comparisons as investigations} from './comparisons.mjs'

const facets = {
  'internal-observation': ['Which distinctions survive the permitted controls, preparations and continuation policies.', /mathematical echolocation|internal (?:observation|identifiability)|continuation tree|admissible polic|common interface|autonomous rival|predictive (?:quotient|classes)|transcript laws?/],
  'coherent-width': ['Coherent levels required within one sector, distinguished from classical flags and total dimension.', /coherent (?:width|levels|dimension)|classical (?:messages|memory).{0,150}(?:width|scores?|basis)|width (?:cap|threshold|at most)|fixed[- ]cent(?:er|re) (?:assumption|hypothesis|model)|two.level receiver/],
  'history-effects': ['Sequential outcome maps, their observable span, and the cost of forgetting an intervention.', /history effects?|(?:l[üu]ders|projective) (?:histories|interventions?|instrument)|unread (?:intervention|measurement)|set of histories|repeated (?:sharp |position )?(?:measurements?|readings?)|composing the reduced maps/],
  'ratio-laws': ['Signed ratios, log differences, sampling conventions and averaged response histograms.', /(?:heat|log)[- ]ratios?|ratio (?:laws?|histograms?|measures?)|ordered (?:distinct|nonself) (?:ratios?|pairs?)|averaged histograms?|homometric/],
  'primary-shells': ['Prime-labelled energy increments, character shells, multiplicities and strict schedules.', /primary shells?|shell (?:multiplicities|polynomials?|counts?)|strict schedules?|(?:energy|energies).{0,100}(?:character|local levels?|increments?|schedules?)|primary (?:levels?|top counts?)/],
  'smith-depths': ['Depth counts for local inclusions, truncated returns, and their dependence on rank and precision.', /smith (?:depth|direction|exponent|profile)|(?:depth|return) (?:polynomial|histogram|multiset|class)|list of depths|truncated (?:depths|returns)|image lengths?|depth counting measure/],
  'sign-orbits': ['Congruence grids, local sign choices with global reversal and maximum or minimum overlaps.', /congruence grids?|local[- ]sign (?:orbits?|choices)|sign orbit|global (?:sign (?:identification|reversal)|negation)|residue (?:classes modulo sign|quotient)|(?:minimum|maximum)[- ]overlap|(?:visible|adjusted|active) prime[- ]power|weighted hamming (?:metric|cube)|overlap record|\\mathcal o_n\(b_?0\)|metrics on \$x_n\$|\\gamma_k.{0,55}(?:w_|positive weights?|g_d)/],
  'character-sums': ['Character expansions of functions on finite groups, including even sign products on a quotient cube.', /walsh[- ](?:fourier|transform|character|expansion|mask|support)|(?:negative|positive|nonconstant|all-four) character|single pair mode|zero pair modes?|\\lambda_\{?1234|quartet .{0,65}\\lambda_t|parity[- ]summary rank|character orthogonality|character (?:decomposition|sums?|formula)|even products of signs|fourier (?:coefficient|support).{0,85}(?:cube|finite group|sign|cyclic)|finite fourier/],
  'distance-geometry': ['Euclidean realisation, centred Gram matrices and inertia of squared distances.', /cent(?:red|ered) gram|euclidean (?:simplex|configuration|embedding|reali[sz]ation|families)|distance matri(?:x|ces)|isometric embedding.{0,60}euclidean|squared (?:intervals?|distances?)|chord (?:length|distance)|inertia of the logarithmic distance|n_[+-]\(g_d\)|rank (?:g_d|of the centred gram)|signatures occur for weights|four-coordinate refinement|four[- ]point obstruction/],
  'sequence-fields': ['Rational sequences, diverging height scales and paired integral structures.', /rational sequence field|negligible denominator|normalized log(?:arithmic)? height|bounded integral derivation|integral nonexpanding|arithmetic separation/],
  'valuation-depth': ['Tracking multiplicity beyond reduction at a prime.', /valuation depth|local (?:index|rescaling|truncation)|residue (?:defect|loss|image)|integer depths?|elementary divisors|prime[- ]power|reduced support|powers of a prime/],
  'tensor-comparison': ['Local approximations, tensor powers and their global product constraints.', /adelic (?:comparison|tensor)|geometric (?:functional|value)|four-cycle obstruction|rational product inequality|fixed-prime criterion|homogeneous flat|tensor approximation|arithmetic flat/],
  'measured-filtrations': ['Real masses, joint step laws and dimensions in measured subspace systems.', /measured (?:rank|subspace|lattice|pair)|gaussian (?:filtration|steps?|law)|binary preliminary model|arithmetic object|generating (?:filtration )?steps?|joint step mass/],
  'degree-polygons': ['Ordered slopes, optimising flags and endpoint terms in degree comparisons.', /arakelov degree|degree polygon|ordinary polygon|ordered (?:slopes?|caps?)|endpoint (?:degre|increment)|limiting polygon|cap measure|harder.narasimhan/],
  'entropy-bounds': ['Optimising weighted entry costs and controlling losses by entropy.', /entropy (?:estimate|term|coefficient|bound|contribution)|row entropy|weighted logarithms? of the entries|sharp (?:simultaneous estimate|measured existence)|simultaneous finite-prime estimate/],
  'integral-images': ['Literal integral images of subspaces, grouped determinantal divisors, Smith profiles and coefficient ideals.', /integral image|pairwise saturated|grouped (?:determinantal )?divisors?|smith profiles?|two[- ]row (?:reconstruction|preparation|experiment)|totally unimodular|coefficient ideals?|simultaneous principalization|rational saturation/],
  'prime-returns': ['Five-coordinate rational isometries reading prime-power image lengths, shortfall limits and denominator diamonds.', /prime return|fixed prime isometry|five[- ]coordinate|so_5|congruence circuit|embedded return|stabilizer ambiguity|one[- ]line inverse|clipped defect|shortfall|denominator diamond|mod[- ]?8 obstruction/],
  'period-comparisons': ['Marked period comparisons, prismatic root descent, integral nodal frames and Tate interpolation on genus-two models.', /marked[- ]period|period comparison|prismatic root[- ]descent|root[- ]descent|nodal (?:comparison|frame|prime)|rigidified (?:extension|frame)|tate interpolation|division[- ]kernel|universal[- ]extension|betti[- ]de rham|polarized jacobian/],
  'active-probes': ['Calibrated operations, translated observations and adaptive interrogation.', /adaptive (?:references|queries)|translated spectra|shifted sign|oriented character|joint probe|additional observation|second reading|two reports|prime supports|operation on the source/],
  identifiability: ['Distinguishing admissible sources from available observations.', /identifiab|indistinguish|observational equival|unique(?:ly)? determin|determin\w* .{0,20}up to|informationally complete/],
  reconstruction: ['Reconstructing a target from specified data.', /reconstruct|inverse problem|retriev|recover(?:s|ed|y|able|ability|ing)?\b|tomograph/],
  'information-loss': ['Distinctions obscured by a reduction or an observation.', /information loss|coarse[- ]grain|indistinguish|non[- ]?inject|homometric|unobservable|invisible mode|lost information|unresolved sector|same .{0,25}(?:readout|record law)/],
  'information-recovery': ['Additional information or operations for recovery.', /recover(?:s|ed|y|able|ability|ing)?\b|sufficient statistic|sufficien\w* (?:completion|observation)|tomograph|decod(?:e|ing)/],
  injectivity: ['One-to-one maps and failures of injectivity.', /injectiv|one[- ]to[- ]one|left inverse|trivial kernel|separates points/],
  surjectivity: ['Covering a codomain or admitting a right inverse.', /surjectiv|right inverse|maps? onto|full row rank/],
  'kernel-obstructions': ['Null spaces and invisible directions of linear maps.', /null[- ]?space|kernel (?:obstruction|of (?:the )?(?:map|matrix|projection|readout|operator))|(?:non[- ]?)?trivial kernel|\\ker\b|annihilator|invisible direction/],
  quotients: ['Quotients, cosets and equivalence classes.', /quotient|coset|equivalence class|fib(?:re|er)[- ]constant/],
  equivalence: ['Equivalence relations, partitions and indistinguishability classes.', /equivalence (?:class|relation)|induced partition|partition into|observational equival|\\sim_[{\\a-z]/],
  symmetry: ['Symmetries, group actions and invariant transformations.', /symmetr(?:y|ies)|group action|invariant under|invariance|isometr(?:y|ies)|gauge orbit/],
  equivariance: ['Maps that respect a group action or transport law.', /equivarian|intertwin|commuting diagram/],
  descent: ['When objects or maps pass to a quotient or smaller base.', /descen(?:t|ds?|ding)|factors? through|projectability|well[- ]defined on (?:the )?quotient/],
  lifting: ['Realisation above a given map or downstairs object.', /\blift(?:ing|ed|s)?\b|dilat(?:ion|ing)|extension of scalars/],
  rigidity: ['Uniqueness or invariance under a class of changes.', /rigid|uniqueness up to|only possible|no nontrivial deformation/],
  deformation: ['Families of changes in an object or structure.', /deform|homotop|infinitesimal variation/],
  'spectral-reconstruction': ['Recovering a spectrum or generator from spectral data.', /inverse spectral|spectral (?:inverse|recovery|reconstruct)|recovery of (?:the )?generator|(?:rates?|spectrum|eigenvalues?).{0,40}(?:recover|determin)|(?:recover|determin).{0,45}(?:rate multiset|spectrum|eigenvalues?|spectral measure)|modal weights/],
  'minimal-observation': ['Least data sufficient for a target.', /minimal (?:sufficient|readout|observation|realization|completion|unresolved)|minimum .{0,25}(?:observ|read|record|probe|measurement)|observation bound|sufficient statistic|order of identification/],
  nonclosure: ['When projected evolution requires extra variables.', /non[- ]?clos|failure of closure|closure (?:condition|criterion|fails)|autonomous closure|memory (?:kernel|term)|projectability/],
  'hidden-dynamics': ['Evolution of hidden or eliminated degrees of freedom.', /hidden (?:state|mode|dimension|variable|dynamics)|latent (?:state|variable)|unresolved[- ](?:state|sector)|memory (?:term|kernel|elimination)|projected dynamics/],
  'markovian-completion': ['Hidden-state realisations of stochastic dynamics.', /markov|bistochastic|stochastic (?:matrix|instrument|realization)|lumpab/],
  optimisation: ['Extrema and optimisation constraints.', /optimi[sz]|minimi[sz]|maximi[sz]|minimax|extremi[sz]|optimal|attaining|infimum|supremum|\\(?:arg)?(?:min|max|inf|sup)\b/],
  'resource-bounds': ['Costs in states, bits, observations or other resources.', /resource (?:cost|bound|requirement|class)|state count|hidden dimension|cost of|least .{0,18}dimension|observation bound|outcome (?:count|requirement)|number of (?:outcomes|samples|bits|states|probes)|probe count|stock bound/],
  'local-to-global': ['Assembling global information from local data.', /local[- ](?:to[- ])?global|gluing|locali[sz]ation at|patching|adelic|hasse principle/],
  duality: ['Dual spaces, cones, pairings and dual formulations.', /dual(?:ity| space| pairing| cone| object| lattice| formulation| basis)|bipolar|annihilator/],
  representation: ['Representations of groups, algebras and operators.', /representation|isotypic|irreducib|unitary character|intertwin/],
  stability: ['Response of solutions or dynamics to changes in input.', /stab(?:il|le)|lyapunov|attract(?:ion|or)|continuous dependence/],
  sensitivity: ['Conditioning and propagation of small errors.', /sensitiv|lipschitz|h[oö]lder|condition number|ill[- ]condition|error amplification|modulus of continuity/],
  perturbation: ['First variations and perturbative control.', /perturb|first variation|lineariz|linearise|small[- ]error/],
  compactness: ['Compactness, subsequence selection and tightness.', /compact(?:ness|ly)?\b|tightness|convergent subsequence|arzel[aà]/],
  regularity: ['Smoothness, differentiability and regularity assumptions.', /regularity|smooth|differentiab|sobolev|holomorphic|real analytic/],
  'arithmetic-invariants': ['Ranks, heights and arithmetic invariants of number fields and varieties.', /mordell|kummer|discriminant|number field|rational points?|class group|galois|p[- ]adic|ramification|hecke|arithmetic (?:invariant|height|rank)/],
  'geometric-invariants': ['Curvature, genus and intrinsic geometric quantities.', /curvature|invariant metric|ricci|geodesic|euler characteristic|genus|cohomolog|chern class/],
  conservation: ['Conserved quantities and balance laws.', /conserv(?:ed|ation)|continuity equation|balance law|stationary (?:distribution|measure|law)|invariant (?:distribution|measure|law)/],
  existence: ['Existence and nonexistence under explicit conditions.', /existence|there (?:is|exist)|admits? (?:a |an |no )|no such/],
  uniqueness: ['Uniqueness relative to an admissible class.', /uniqu(?:e|eness)|at most one|exactly one|single solution/],
  minimality: ['Minimal or irreducible data, resources or structure.', /minimal|minimum|least (?:possible|number|dimension|hidden)|smallest possible|sharp lower bound/],
  approximation: ['Approximations, residuals and error estimates.', /approxim|error (?:bound|estimate)|truncation|asymptotic|converg(?:es?|ence)/],
  realisability: ['Feasibility and realisation by admissible objects.', /reali[sz](?:abil|able|ation|ing)|attainab|feasib|implementab/],
  extension: ['Extension of structures and continuation of solutions.', /extension|continuation|extend(?:s|ed|ing)? (?:to|across|from)/],
  factorisation: ['Factorisations into simpler operations or components.', /factori[sz]|factors? through|product decomposition|\\circ\b/],
  obstructions: ['Obstructions, failed constructions and no-go results.', /obstruction|no[- ]go|impossib|counterexample|fails? (?:for|under|when|to)|cannot (?:be |recover|determine)/],
  'finite-moments': ['Moments, symmetric polynomials and finite reconstruction.', /power sums?|newton.s (?:identit|recursion)|hankel|moment (?:matrix|problem|sequence|construction)|from moments|elementary symmetric|krylov|modal weights/],
  'operator-order': ['Positivity and order of operators and quadratic forms.', /l[oö]wner|semidefinite|positive definite|\\(?:preceq|succeq|prec|succ)\b|[⪯⪰≼≽]|quadratic form/],
  'finite-histories': ['Time-indexed joint laws, words and record schedules.', /joint law|(?:sign|observable|all|visible|record) histor|all[- ]word|trace[- ]law|predictive[- ]fib|intermediate (?:times|observations)|observation bound|laws for a schedule/],
  'spectral-analysis': ['Spectral measures, modal rates and functional calculus.', /spectr(?:al|um|a\b)|eigenvalue|eigenvector|modal weight|functional calculus|decay rate/],
  'quantum-measurement': ['Effects, instruments, channels and readout probabilities.', /\bpovms?\b|quantum (?:channel|operation|instrument|measurement)|l[üu]ders|density (?:matri|operator)|kraus|fisher information/],
  'geometric-quantization': ['Gauge reduction and BRST cohomology in quantum gravity.', /brst|virasoro|null[- ]calibration|contracting homotopy|no[- ]ghost theorem/],
}
export const taxonomy = Object.freeze(Object.fromEntries(Object.entries(facets).map(([k,[description]]) => [k, description])))
const rules = Object.entries(facets).map(([id,[,pattern]]) => [id,pattern])
function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[\u00ad\u200b]/g,'').replace(/[‐‑–—]/g,'-').replace(/\s+/g,' ')
}
export function classify(text) {
  const s = normalize(text)
  return rules.filter(([,re]) => re.test(s)).map(([key]) => key)
}
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex')
const union = values => [...new Set(values)]
const compare = (a,b) => a < b ? -1 : a > b ? 1 : 0
const byID = (a,b) => compare(a.id,b.id)
const resultKinds = new Set(['lemma','theorem','proposition','corollary','result','construction'])
// An open problem can receive help. Only a result can supply a premise.
const eligible = r => ![r.status,r.publicationStatus,r.reviewStatus,r.maturity,r.mathematicalStatus,r.review,r.annotation?.status]
  .filter(x=>!(['problem','question','ingredient','hypothesis'].includes(r.kind)&&/^(open|unresolved)$/i.test(x)))
  .some(x =>
  /^(draft|private|provisional|unresolved|unproved|open|conjecture|retired|rejected|disproved|stale|superseded|withdrawn|historical|legacy|proposed|conjectural|resolved|closed|retracted)$/i.test(x))

// Ground clauses use fully qualified objects, never free variable names.
// The key includes argument order, units and the kind of predicate.
function atom(input) {
  const p = typeof input === 'string' ? {predicate:input} : input
  const args = p?.arguments ?? []
  if (!p || typeof p.predicate !== 'string' || !p.predicate.trim() || !Array.isArray(args)
    || args.some(x => typeof x !== 'string' || !x.trim())
    || (p.polarity !== undefined && typeof p.polarity !== 'boolean')
    || (p.unit !== undefined && typeof p.unit !== 'string')
    || Object.keys(p).some(k => !['predicate','arguments','op','value','unit','polarity'].includes(k))) {
    throw Error('Expected a named ground predicate with string arguments')
  }
  const op = ({'<=':'≤','>=':'≥'})[p.op] ?? p.op
  const numeric = op !== undefined
  if (numeric ? (!['<','≤','=','≥','>'].includes(op) || !Number.isFinite(p.value) || Math.abs(p.value) > Number.MAX_SAFE_INTEGER || p.polarity === false) : p.value !== undefined || p.unit !== undefined) {
    throw Error('Numeric research predicates require an explicit comparison and a finite, safely representable bound')
  }
  const name = p.predicate + (args.length ? '('+args.join(', ')+')' : '')
  const key = JSON.stringify([p.predicate,args,p.unit??'',numeric])
  if (!numeric) return {key,positive:p.polarity !== false,label:(p.polarity===false?'¬':'')+name}
  return {
    key,label:name+' '+op+' '+p.value+(p.unit?' '+p.unit:''),
    lower:['=','≥','>'].includes(op)?p.value:-Infinity, excludeLower:op==='>',
    upper:['=','≤','<'].includes(op)?p.value:Infinity, excludeUpper:op==='<',
  }
}
function relation(a,b) {
  if (a.key!==b.key) return 'unrelated'
  if (a.positive!==undefined) return a.positive===b.positive?'same':'incompatible'
  const below=(x,y)=>x.upper<y.lower || (x.upper===y.lower && (x.excludeUpper||y.excludeLower))
  if (below(a,b)||below(b,a)) return 'incompatible'
  const contains=(x,y)=>
    (x.lower<y.lower || (x.lower===y.lower && (!x.excludeLower||y.excludeLower))) &&
    (x.upper>y.upper || (x.upper===y.upper && (!x.excludeUpper||y.excludeUpper)))
  if (contains(b,a)) return contains(a,b)?'same':'stronger'
  return contains(a,b)?'weaker':'overlap'
}
export const comparePredicates = (a,b) => relation(atom(a),atom(b))


// Deterministic IDs describe the question. The digest pins it to this
// particular body of evidence so that a revision cannot inherit review.
function proposal(type, rows, target, data) {
  const sources=rows.map(r=>r.id)
  const evidence=[...rows,target].map(r=>({
    id:r.id,paper:r.paper,url:r.url,version:r.version??null,
    digest:createHash('sha256').update(r.text).digest('hex'),
    sourceDigest:hash([r.text,r.title,r.url,r.version,r.status,r.logic,r.annotation]),
  }))
  return {
    id:'discovery-'+hash([type,[...sources].sort(),target.id,data.key??data.title]).slice(0,16),
    type,sources,target:target.id,status:'proposed',review:'awaiting review',
    title:data.title,reason:data.reason,method:data.method,
    evidence,structures:data.structures??union([...rows,target].flatMap(r=>r.structures??[])),
    domains:union([...rows,target].map(r=>r.domain).filter(Boolean)),
    conditions:data.conditions??[],missing:data.missing??[],differences:data.differences??[],
    next:data.next, score:data.score,history:[],
    ...(data.steps&&{steps:data.steps}),
    ...(data.translation&&{translation:data.translation}),
    ...(data.shadow&&{shadow:data.shadow}),
  }
}
const add=(index,key,item)=>{
  if (!index.has(key)) index.set(key,[])
  index.get(key).push(item)
}
function explicitIndex(records) {
  const outputs=new Map(), rules=[], canonical=new Map()
  for (const r of records) {
    if (!r.logic) continue
    if (!Array.isArray(r.logic.requires??[]) || !Array.isArray(r.logic.provides??[]))
      throw Error('Research logic needs arrays of conjunctive predicates on '+r.id)
    const rule={r,needs:(r.logic.requires??[]).map(atom),offers:(r.logic.provides??[]).map(atom)}
    if (!resultKinds.has(r.kind) && rule.offers.length)
      throw Error('A requirement is not a result: '+r.id)
    // Explicit simultaneous choices are ground labels, scoped like predicate names.
    const choices=r.logic.witnesses??{}
    if(typeof choices!=='object'||Array.isArray(choices)||Object.entries(choices).some(([name,value])=>
       !name.trim()||typeof value!=='string'||!value.trim()))throw Error('Expected named witnesses on '+r.id)
    rule.witnesses=Object.entries(choices)
    // A DOI can include several companions. Suppress a duplicate only for
    // the same registered work AND identical normalized statement text.
    if(r.workId&&r.text?.trim()&&rule.offers.length){
      const key=JSON.stringify([r.workId,r.text.trim().replace(/\s+/g,' ')])
      if(canonical.has(key)){
        const previous=canonical.get(key)
        if(JSON.stringify(previous.logic)!==JSON.stringify(r.logic))
          throw Error('Review conflicting annotations on parallel records '+previous.id+' and '+r.id)
        continue
      }
      canonical.set(key,r)
    }
    for (const fact of rule.offers) add(outputs,fact.key,{rule,fact})
    rules.push(rule)
  }
  return {outputs,rules}
}
const matched = rel => rel==='same'||rel==='stronger'

// Goal-directed Horn search with finite depth, bounded alternatives, an active
// stack for cycle detection and an explicit trace of undischarged conditions.
function plans(index, target, {depth=6,breadth=24,budget=1024}={}) {
  const diagnostics={cycles:[],truncated:false,incompatible:[]}
  const options = new Map()
  const choices=need=>{
    const cacheKey=JSON.stringify(need)
    if (!options.has(cacheKey)) {
      const candidates=[]
      for (const {rule,fact} of index.outputs.get(need.key)??[]) {
        const rel=relation(fact,need)
        if (matched(rel)) candidates.push({rule,fact,rel})
        else if (rel==='incompatible') diagnostics.incompatible.push({id:rule.r.id,need:need.label,offered:fact.label})
      }
      candidates.sort((a,b)=>a.rule.needs.length-b.rule.needs.length||byID(a.rule.r,b.rule.r))
      if (candidates.length>breadth) diagnostics.truncated=true
      options.set(cacheKey,candidates.slice(0,breadth))
    }
    return options.get(cacheKey)
  }
  const order=(a,b)=>a.missing.length-b.missing.length || a.steps.length-b.steps.length
  const active = new Set([target.r.id])
  const solve=(reqs,id,level,witnesses)=>{
    let results=[{missing:[],steps:[],facts:[],witnesses}]
    for (const req of reqs) {
      const variants=[]
      if (level<depth && budget>0) {
        for (const {rule,fact,rel} of choices(req)) {
          if (--budget<0) {diagnostics.truncated=true;break}
          if (active.has(rule.r.id)) {
            diagnostics.cycles.push([...active,rule.r.id])
            continue
          }
          active.add(rule.r.id)
          for (const plan of solve(rule.needs,rule.r.id,level+1,rule.witnesses)) {
            const step={source:rule.r.id,target:id,requires:req.label,provides:fact.label,relation:rel}
            variants.push({
              steps:[...plan.steps,step],missing:plan.missing,
              facts:[...plan.facts,...rule.offers],witnesses:plan.witnesses,
            })
          }
          active.delete(rule.r.id)
        }
      } else diagnostics.truncated=true
      if (!variants.length) variants.push({missing:[req.label],steps:[],facts:[req],witnesses:[]})
      const merged=[]
      for (const a of results) for (const b of variants) {
        const bindings=new Map(a.witnesses)
        const conflict=b.witnesses.find(([name,v])=>bindings.has(name)&&bindings.get(name)!==v)
        if(conflict){
          diagnostics.incompatible.push({id,witness:conflict[0],choices:[bindings.get(conflict[0]),conflict[1]]})
          continue
        }
        const facts=[...a.facts,...b.facts]
        // Reject incompatible branches even when different prerequisites
        // individually match. The inconsistency may concern a side-effect.
        if (facts.some((x,i)=>facts.slice(i+1).some(y=>relation(x,y)==='incompatible'))) continue
        // The union of branches must also be acyclic.
        const steps=[...new Map([...a.steps,...b.steps].map(s=>[JSON.stringify(s),s])).values()]
        const stack=new Set(),done=new Set()
        const cyclic=v=>{
          if (stack.has(v)) return true
          if (done.has(v)) return false
          stack.add(v)
          if (steps.some(s=>s.target===v && cyclic(s.source))) return true
          stack.delete(v)
          done.add(v)
          return false
        }
        if (cyclic(id)) continue
        merged.push({steps,missing:union([...a.missing,...b.missing]),facts,witnesses:[...new Map([...a.witnesses,...b.witnesses])]})
      }
      if (merged.length>breadth) diagnostics.truncated=true
      results=merged.sort(order).slice(0,breadth)
    }
    return results
  }
  const chains=solve(target.needs,target.r.id,0,target.witnesses).map(({steps,missing,witnesses})=>({steps,missing,...(witnesses.length&&{witnesses})}))
  return {chains,...diagnostics}
}
/** Local query API. Callers can inspect alternatives, cutoffs and cycles. */
export function traceRequirements(records,id,limits) {
  const index=explicitIndex(records.filter(eligible).sort(byID))
  const target=index.rules.find(rule=>rule.r.id===id)
  if (!target) throw Error('No active requirements record for '+id)
  return plans(index,target,limits)
}
function logicCandidates(records,lookup) {
  const index=explicitIndex(records)
  const result=[]
  const phrase=s=>s.replace(/^[a-z-]+:/,'').replace(/(?<=[a-z])-(?=[a-z])/gi,' ')
  const label=id=>lookup.get(id)?.title?.match(/^(?:Theorem|Proposition|Lemma|Corollary) [A-Z0-9.]+/i)?.[0]?.replace(/\.$/,'')??id
  for (const {r,needs,offers,witnesses} of index.rules) {
    if (needs.length) {
      const {chains}=plans(index,{r,needs,offers,witnesses})
      for (const chain of chains.filter(x=>x.steps.length).slice(0,3)) {
        const rows=union(chain.steps.map(s=>s.source)).map(id=>lookup.get(id))
        const type=rows.length>1?'joint-premises':'candidate-supplier'
        result.push(proposal(type,rows,r,{
          key:chain.steps.map(s=>[s.source,s.target,s.requires]),
          title:(rows.length>1?'Which premises combine for ':'What supplies the premise of ')+label(r.id)+'?',
          reason:chain.steps.map(s=>label(s.source)+' offers '+phrase(s.provides)+(s.relation==='stronger'?' which is stricter than '+phrase(s.requires):'')+' for '+label(s.target)+'.').join(' '),
          conditions:[...needs.map(a=>a.label),...(chain.witnesses??[]).map(([k,v])=>k+' = '+v)],missing:chain.missing,steps:chain.steps,
          next:'Verify all object identifications, quantifiers and side conditions in the source statements. Check that the premises hold simultaneously.',
          method:'ground predicates',score:chain.missing.length?70:95,
        }))
      }
    }
    for (const sought of [...needs,...offers]) {
      const isPremise=needs.includes(sought)
      // Find opposites, tighter bounds, or missing precision in compatible
      // contexts. Indexing by predicate, ordered arguments and units is vital.
      for (const {rule,fact} of index.outputs.get(sought.key)??[]) {
        if (r.id===rule.r.id) continue
        const rel=relation(fact,sought)
        const shared=rule.needs.filter(x=>needs.some(y=>relation(x,y)==='same'))
        const differences=[...rule.needs,...needs].filter(x=>!shared.some(y=>relation(x,y)==='same'))
        const clash=needs.some(x=>rule.needs.some(y=>relation(x,y)==='incompatible'))
        let type,title
        if (clash && (isPremise || rel==='incompatible')) {
          type='incompatible-assumptions'
          title='Which premise prevents a common application?'
        } else if (isPremise && rel==='incompatible') {
          type='candidate-obstruction'
          title='Does the result rule out a required hypothesis?'
        } else if (!isPremise && rel==='incompatible') {
          type='check-contradiction'
          title='Can both claims apply to the same object?'
        } else if (!isPremise && rel==='stronger') {
          type='compare-bounds'
          title='Can a sharper estimate replace the current bound?'
        } else if (!isPremise && rel==='same' && shared.length===rule.needs.length && shared.length<needs.length) {
          type='relax-hypotheses'
          title='Which hypotheses can the alternative argument dispense with?'
        } else continue
        if (!isPremise && ['check-contradiction','incompatible-assumptions'].includes(type) && r.id<rule.r.id) continue
        result.push(proposal(type,[rule.r],r,{
          key:sought.key,title,
          reason:fact.label+(isPremise?' is offered for a premise of ':' is compared with ')+sought.label+'. '+(clash
            ? 'The recorded premises conflict. A common application requires a change of assumptions.'
            : 'The comparison uses the same predicate, ordered arguments and units. Check the mathematical setting before drawing an implication.'),
          conditions:shared.map(x=>x.label),differences:union(differences.map(x=>x.label)),
          missing:['A consistent joint domain for all premises and the same object in both conclusions.'],
          next:'Compare the original quantifiers and conventions. Try a common example and vary each differing premise.',
          method:'ground predicates',score:85,
        }))
      }
    }
  }
  return result
}


// Narrow, explicit mathematical correspondences. Each rule is an editorial
// question about named source results. Rules never certify a transfer. The
// role index also lets a newly ingested paper take either side of the match.
const roles = {
  calibratedModes:/finite equal[- ]weight response recovery|equal (?:known )?modal weights.{0,180}(?:rate multiset|positive rates)/,
  effects:/order of identification.{0,200}(?:povm|unnamed labels)|named probabilities.{0,150}determine the povm/,
  powerStability:/theorem 7\.2.{0,200}(?:dist\s*[(]|exponent cannot be increased)/,
  moments:/minimal realization from moments|least hidden dimension among completions.{0,160}rank/,
  observable:/finite[- ]dimensional observability criterion/,
  projection:/exact projected[- ]dynamics equation/,
  descent:/semigroup descent theorem/,
  injection:/output[- ]injection invariance and autonomous/,
  markov:/observation bound.{0,120}any history differs/,
  histories:/two laws for a schedule/,
  support:/support criterion.{0,160}(?:unitar|probe)/,
  instrument:/instrument dependence vs\.? one[- ]step povm equivalence/,
  quadratic:/quadratic outcome requirement/,
  unsharpness:/sharp bound across outcome counts/,
  fejer:/exact fe[jy][ée]r[ /]+lambda recovery of the generator/,
  profile:/profile injectivity on compact positive spectral classes/,
  ratioLoss:/identical complete ordered nonself ratio measures/,
  source:/canonical minimal completion/,
  target:/target[- ]family completion/,
  ports:/exact predictive versus full[- ]source port cost/,
  gap:/unique sustained state and global attraction/,
  closed:/closed sufficient uniqueness condition/,
  predictive:/assumption 16\.4 \(native predictive[- ]fi(?:bre|ber) congruence/,
  tier:/algebraic criterion for spc[- ]2 assumption 16\.4/,
  witness:/optimal 4[- ]state all[- ]word three[- ]tier separation witness/,
  universal:/universal duality and terminality/,
  nonlinear:/three obstructions breaking linear theorem/,
  rational:/pairs, histories and pure preparations/,
  outcomeGram:/lemma 3\.2.{0,60}realization.{0,180}blocks of size/,
  calibration:/critical brst quantization,? no[- ]ghost theorem,? and unitary null readout/,
  transverse:/unitary null[- ]calibration readout and transition unitary/,
  derivative:/cutoff[- ]independent first[- ]variation gravitational faraday correspondence/,
  envariance:/sharp small[- ]error bounds.{0,200}smallest eigenvalue/,
  obstruction:/universal finite[- ]horizon polyhedral obstruction/,
  modes:/the spectral completion is an interval/,
}
const comparisons = [
  {
    a:['fixed-prime:example:11.6','fixed-prime:proposition:11.5'],b:'paths-records:theorem:3.1',type:'compare-observations',
    title:'Can a pair of signs read the angle between two Gaussian filtration steps?',
    reason:'For n = 2 the schedule has probabilities (1 + C ε₁ ε₂)/4. The probability of different signs is (1 − C)/2. Example 11.6 reads the same scalar as α/π from graph degree, with α = arccos ρ. Thus a candidate Gaussian representation has ρ = sin(πC/2), generally different from C.',
    structures:['measured-filtrations','finite-histories','information-recovery'],
    conditions:['Two fair signs at one schedule. Keep the labels and use zero thresholds and nonzero variances.'],
    differences:['A law on two signs supplies neither a path in the arithmetic system nor correlations for a whole family of schedules.'],
    missing:['A simultaneous positive semidefinite Gaussian correlation matrix and admissible arithmetic paths realizing its entries.'],
    translation:{sourceObject:'Leading coefficient g of negative graph degree',targetObject:'Two-sign correlation C = 1 − 2g',preserved:'All four pair probabilities under sign symmetry, hence pairwise total variation.',lost:'Joint laws on three or more signs and accessibility of each Gaussian angle.'},
    next:'Build the matrix sin(πCᵢⱼ/2) entrywise for three schedules and check its minors. Compare a nonzero odd-parity law with global sign symmetry before attempting a higher-order extension.',
  },
  {
    a:['canonical-minimal-source-completion:theorem:5.1'],b:'fixed-prime:proposition:11.5',type:'compare-observations',
    title:'Are the graph and row measurements interchangeable for intersection mass?',
    reason:'After fixing the marginal masses u,v, the leading graph coefficient g and the weighted change in row loss h divided by log N give w = (u + v − g)/2 = v − h. Each augmented observation could therefore realise the same joint-image quotient for this target.',
    conditions:['The same generated U,V are used throughout. N > 1 for the row difference. Subtract the loss of f₁ before dividing.'],
    structures:['measured-filtrations','quotients','minimal-observation','information-recovery'],
    differences:['The graph coefficient is asymptotic. The finite arithmetic degree has an error depending on heights. Neither coefficient identifies the actual subspaces.'],
    missing:['A quantitative replacement for the asymptotic graph coefficient at finite N on a specified height class.'],
    translation:{sourceObject:'Joint image of a readout and a relation',targetObject:'(u,v,w) for dimension of the intersection',preserved:'The partition by masses and intersection, under exact readings.',lost:'The individual subspaces within each fibre and the price of observing them.'},
    next:'Estimate the graph error uniformly on a bounded-height family and compare it with the resolution of the row experiment.',
  },
  {
    a:['source-readout-non-equivalence:theorem:4.2'],b:'sequence-fields:corollary:H.4',type:'compare-obstructions',
    title:'Which part of a residue is essential for comparing two lifts?',
    reason:'For α with ordinary differential, the target class of dα depends on its residue via normalized trace. Injectivity of signed curvature identifies exactly the quotient needed for that comparison.',
    conditions:['Use the stated two rings and logarithmic complex. Compare classes with the same image in field cohomology.'],
    structures:['sequence-fields','kernel-obstructions','factorisation','minimal-observation'],
    differences:['A coarsest quotient of residues is not a canonical choice of base lift. The image in field cohomology need not be the full space.'],
    missing:['For a family of comparison diagrams, determine which change-of-base maps commute with normalized trace and the degree coordinates.'],
    translation:{sourceObject:'Constancy of a target on observation fibres',targetObject:'Residues modulo the kernel of normalized trace',preserved:'Difference of the two ordinary curvature classes.',lost:'Trace-zero residue and the absolute position of a lift without a chosen origin.'},
    next:'Test the closed form with nonzero trace-zero residue in Example 11.2. Compare the result before and after extending residue constants.',
  },
  {
    a:['target-relative-necessity-of-completion:theorem:11.2','target-relative-necessity-of-completion:theorem:12.3'],b:'sequence-fields:proposition:H.3',type:'compare-observations',
    title:'Which calibrated translation gives the largest spectral decoding margin?',
    reason:'Inversion of the holonomy leaves the untwisted spectral reading unchanged. Translation by s distinguishes the two signs precisely when 2s is nonzero modulo n. At odd n the exact distance calculation in H.3 quantifies this failure of descent.',
    conditions:['The phase is 2πx/n, the circle length is one and both references are known. Use exact real least eigenvalues before adding bounded error.'],
    structures:['spectral-reconstruction','active-probes','sensitivity','descent'],
    differences:['Reducing squared distances modulo n can erase distinctions that were present in the exact pair. A continuous phase space has no positive discrete minimum distance.'],
    missing:['A sharp decoding radius with separate error budgets for the two spectral measurements or a third calibrated phase.'],
    translation:{sourceObject:'Circle phase modulo inversion',targetObject:'Residue x modulo n, with readings at x and x + s',preserved:'Reflection equivalence of each single spectrum.',lost:'Absolute orientation unless a second reference breaks the reflection.'},
    next:'Enumerate n = 49 with shifts 1, 7 and 16. Retain the two coordinate errors separately to test anisotropic noise.',
  },
  {
    a:['non-source-projection-and-internal-identifiability:theorem:6.2'],b:'sequence-fields:proposition:H.6',type:'compare-observations',
    title:'When does a separating probe family remain distinguishing after label errors?',
    reason:'Two labelled supports separate nonconstant points. Their log-weighted symmetric differences give a margin, with intersections producing a common admissible report at the threshold.',
    conditions:['Assume (R), the split curve and good primes of H.7, rational U with 2U ≠ 0, and separate error budgets relative to each true mass.'],
    structures:['active-probes','sensitivity','identifiability','arithmetic-invariants'],
    differences:['Set-theoretic separation gives no error radius. A translated reading can split an internal fibre because the translation acts on the source.'],
    missing:['A criterion that turns weighted separation into a sharp relative threshold for other probe spaces with nonuniform masses.'],
    next:'Test whether a pair of error balls has an admissible intersection witness at equality. Without that witness the triangle inequality gives only sufficiency.',
  },
  {
    a:['fixed-prime:proposition:11.3','fixed-prime:theorem:12.4'],b:'intrinsic-separation',type:'compare-requirement',
    title:'Can depth measurements certify the final Euler cap without short tangent frames?',
    reason:'The half-step test rephrases separation using the measured polygon. The depth formula computes the finite part of changes of caps. A comparison with a pair of known last cap might bound the original obstruction.',
    conditions:['Use every positive-rank Euler list on the fixed sequence field, and both charts of a suitable generic identification.'],
    structures:['degree-polygons','sequence-fields','valuation-depth','local-to-global'],
    differences:['An index sum controls total degree. The smallest cap may still be negative. A depth formula requires a chosen comparison map.'],
    missing:['An independent comparison giving C(r − 1/2) ≤ C(r) uniformly, including the norm chart, without already assuming separation.'],
    next:'For a diagonal pair compute its last cap from (11.3) and test the sign against its total degree. Then isolate the additional restrictions imposed by Euler lists.',
  },
  {
    a:['measured-subspaces:theorem:4.12','fixed-prime:theorem:7.1'],b:'intrinsic-retention',type:'compare-requirement',
    title:'What remains of the fixed-prime argument if the finite-prime input is removed?',
    reason:'The distinguished flat gives one uniform comparison after signed amplification. Section 14 instead asks for a structural explanation for a prescribed geometry. Reversing the amplification alone would risk assuming the same arithmetic estimate.',
    conditions:['Keep the rational functional fixed before testing every finite alphabet and every depth at the chosen prime.'],
    structures:['tensor-comparison','local-to-global','obstructions'],
    differences:['Existence of one distinguished flat does not apply to every candidate geometry.'],
    missing:['A verifiable intrinsic condition independent of a reformulation of the rational product inequality.'],
    next:'Check the minor argument for two sites and identify precisely where it needs a determinant that is unavailable for the general format.',
  },
  {
    a:['measured-subspaces:definition:2.16'],b:'every-object',type:'compare-requirement',
    title:'Does the original arithmetic object already force half entropy at unequal steps?',
    reason:'The original comparison supplies one common weight, but its entropy coefficient is one. The improved construction obtains another universal estimate by using additional structure before passing to the measured object.',
    structures:['measured-filtrations','entropy-bounds','optimisation'],
    conditions:['Start from any one object satisfying Definition 2.16. Keep its local maps and vary the ordered test with arbitrary initial steps.'],
    differences:['The witness from the stronger existence theorem need not coincide with the object under test. Reoptimising weights must preserve all prescribed margins.'],
    missing:['An argument using only the original axioms, or an object satisfying all of them for which the sharp bound fails.'],
    next:'Start with unequal steps of different masses in two rows. Compare the actual local loss sum with the maximum of A + Ent/2 over supported weights.',
  },
  {
    a:['canonical-minimal-source-completion:theorem:5.1','integral-images:theorem:4.3'],b:'integral-images:proposition:10.1',type:'compare-observations',
    title:'When does a least sufficient arithmetic record also minimize preparation slots?',
    reason:'Proposition 10.1 identifies the least sufficient record for all homogeneous linear observations by fibre refinement, whereas Theorem 4.3 minimizes slot count among fixed two-row preparations and trades total unimodularity for a factor of two at five slots.',
    structures:['integral-images','minimal-observation','resource-bounds','quotients'],
    conditions:['Fix ambient rank d >= 3 and pairwise saturated triples up to local integral isomorphism.'],
    differences:['Refinement minimality depends only on the partition into fibres, while slot minimality depends on the permitted integral directions and prime-2 calibration.'],
    missing:['A unified cost functional balancing slot count, direction matrix minors and prime calibration overhead across arbitrary ranks.'],
    translation:{sourceObject:'Coarsest sufficient readout extension',targetObject:'Two-row size-2d determinantal table (D_6 or D_5)',preserved:'The local isomorphism partition at every prime.',lost:'Global integral isomorphism over Z and calibration-free unimodularity when dropping from six slots to five.'},
    next:'Compare the prime-2 calibration cost of D_5 against the extra slot of D_6 on triples with nontrivial 2-torsion in both profiles.',
  },
  {
    a:['measured-subspaces:definition:2.16','integral-images:theorem:6.1'],b:'integral-images:theorem:A.1',type:'compare-hypotheses',
    title:'Which finite-rank positional prime losses extend to measured subspace systems?',
    reason:'Theorem 6.1 computes the three-position losses of the alternating cycle unconditionally over free lattices, while Theorem A.1 extends the same formulas to real depths by importing measured-subspace truncation and mark laws explicitly as hypotheses.',
    structures:['integral-images','measured-filtrations','valuation-depth','local-to-global'],
    conditions:['Pairwise saturated labels in a measured carrier satisfying the four relative-length and mark laws of Appendix A.'],
    differences:['Sections 1 through 9 require no existence theorem for a measured system and no global simultaneous inequality, whereas Appendix A takes those laws as axioms.'],
    missing:['A representation theorem verifying that arbitrary real-depth orders in a measured system decompose along finite-rank local blocks without the extra representation hypothesis of A.2.'],
    next:'Test whether the centred arithmetic plane of Proposition A.3 realizes non-integral depths outside the finite-rank cyclic cokernels of Section 6.',
  },

  {
    a:['markov'],b:'all-word-decision',type:'compare-obstructions',
    title:'Does bounded history testing decide positivity for every word?',
    reason:'The finite schedule bound detects loss of equality with one specified target chain. The cone question asks whether all admissible positive observables can be approximated by word effects.',
    structures:['finite-histories','markovian-completion','operator-order'],
    conditions:['Distinguish exact equality of two output series from membership in a closed cone.'],
    differences:['A stabilised linear span need not imply a stabilised positive cone. Proposition 7.5 in the target paper rules out a naive common finite horizon in the quantum case.'],
    missing:['An effective description of the closed cone, or an independent argument certifying a terminating decision procedure.'],
    next:'Test a rational example with stabilised effect span and strictly increasing cones. Track both sequences separately before attempting a stopping rule.',
  },
  {
    a:['calibration'],b:'finite-coupling',type:'compare-hypotheses',
    title:'Which free-sector estimates survive two interaction insertions?',
    reason:'The free BRST argument controls the physical pairing at each fixed level. A second interaction insertion also sums over intermediate oscillator levels.',
    structures:['geometric-quantization','perturbation'],
    conditions:['Check the two oscillator conventions and the free physical subspaces.'],
    differences:['The reduced targets differ. A fixed-level isometry gives no summable tail estimate.'],
    missing:['Uniform estimates for the two interaction vertices and the intermediate level sum on the chosen packet domain.'],
    next:'Estimate the level-dependent matrix elements before summing. Test whether the fixed-cutoff Ward identities supply cancellations uniform in the cutoff.',
  },
  {
    a:['closed'],b:'stability-endpoint',type:'candidate-supplier',
    title:'Does the later closed condition settle the constant-drive endpoint?',
    reason:'The earlier discussion calls for stability analysis outside a strict sufficient regime. The closed condition covers equality for a positive μ and gives convergence of the complete state.',
    conditions:['Use precisely the finite incidence network and constant drive of the theorem.'],
    structures:['stability','uniqueness','sensitivity'],
    differences:['No claim here covers every smaller μ or any time-dependent drive.'],
    missing:['Check that the stationary elimination and mobility conventions agree for the specified network.'],
    next:'Identify the coefficient dictionaries and test the equality case on a path graph. Keep the questions of uniform exponential rate and changing input separate.',
  },
  {
    a:['ratioLoss'],b:'spectral-identification',type:'candidate-obstruction',
    title:'Do pooled ratios distinguish all admissible carriers?',
    reason:'The two six-point sets in Proposition 7.1 have identical ordered pair differences but are unrelated by translation or reflected translation. Exponentiation turns those differences into equal ratios.',
    conditions:['The proposed statistic must factor through the complete ratio measure. Both carriers must be admissible.'],
    structures:['identifiability','spectral-analysis','information-loss'],
    differences:['A physical model may restrict the carriers more tightly or supply additional observations.'],
    missing:['An admissibility test and a precise equivalence group for the target signature.'],
    next:'Apply the proposed statistic to both spectra and check equivalence on the admissible class before asserting a counterexample.',
  },
  {
    a:['injection','nonlinear'],b:'projection-test',type:'joint-comparison',
    title:'Can the bounded generator test diagnose a failure of gravitational closure?',
    reason:'In the linear model the largest invariant part of the observation kernel is explicit. The nonlinear obstructions identify places where the same reduction can fail.',
    conditions:['Fix a gauge-compatible projection and an invariant physical domain.'],
    structures:['nonclosure','kernel-obstructions','geometric-quantization'],
    differences:['A gravitational constraint flow need not be linear or bounded.'],
    missing:['A controlled linearisation and a domain estimate for the discarded nonlinear terms.'],
    next:'Construct two physical states with one projected value. Compare their projected velocities at the same clock reading before attempting the semigroup test.',
  },
  {
    a:['universal','source'],b:'foundation',type:'joint-comparison',
    title:'Does a linear terminal quotient also minimise target information?',
    reason:'The all-word quotient identifies states by every initial test after each finite operation sequence. The canonical completion is built from target values. Taking those word evaluations as the target family gives a concrete comparison.',
    structures:['quotients','minimality','descent'],
    conditions:['Take the same source, operation alphabet and readout tests.'],
    differences:['Arbitrary target-preserving maps need not preserve linear structure.'],
    missing:['Prove that the comparison maps respect every operation and show whether their universal properties transfer.'],
    next:'Compute fibres of the joint word-evaluation map, then test terminality first on linear morphisms and then on the larger class.',
  },
  {
    a:['markov','rational'],b:'time-direction',type:'joint-comparison',
    title:'Which finite schedules could distinguish forward and reversed observations?',
    reason:'The schedule bound detects a departure from a target chain in bounded time. The infinite-history construction states when a finite uniform stationary model is available.',
    conditions:['A reversed comparison must itself be within the target-chain test class.'],
    structures:['finite-histories','markovian-completion','symmetry'],
    differences:['Time reversal of a hidden projection need not be a visible Markov chain. Stationarity alone does not certify reversibility.'],
    missing:['An identified target law and compatible stationary preparations for both directions.'],
    next:'First check whether the reversed visible law is Markov. When it is, compare the prescribed schedules. In the other case derive an appropriate two-hidden-model comparison.',
  },
  {
    a:['outcomeGram'],b:'mixed-profile',type:'technique-transfer',
    title:'Can a block Gram normalisation preserve the demanded qutrit ranks?',
    reason:'A congruence in the Fisher model preserves the term ranks in a positive block decomposition. The qutrit problem also needs compatible ranks across positive operators.',
    structures:['operator-order','resource-bounds','quantum-measurement'],
    conditions:['Check the support blocks and invertibility of the proposed congruences.'],
    differences:['A stationary instrument must obey an entire word law. Realising a Fisher Gram matrix addresses a local information problem.'],
    missing:['A transformation preserving complete positivity, normalization, stationarity and all required word probabilities simultaneously.'],
    next:'Try the transformation on the known feasible profile first. Check each word constraint rather than inferring feasibility from rank counts.',
  },
  {
    a:['ports'],b:'finite-cost',type:'technique-transfer',
    title:'Can a finite separation problem certify a lower bound on hidden states?',
    reason:'The port problem prices observations that separate necessary prediction classes. An analogous lower certificate would have to rule out a cheaper realisation of the finite history laws.',
    structures:['minimal-observation','finite-histories','resource-bounds'],
    conditions:['Fix a finite horizon and one common preparation per initial symbol.'],
    differences:['Different predictive classes can use overlapping hidden supports. Counting classes as disjoint states can overestimate the cost.'],
    missing:['A sound reduction of stochastic realisation constraints to priced separations or a relaxation that provably bounds the cost.'],
    next:'Test the relaxation first on deterministic maps, whose exact cost is known, then on one chain with overlapping conditional supports.',
  },
  {
    a:['calibratedModes'],b:'effects',type:'technique-transfer',
    title:'Can one power-sum inversion recover both decay modes and unnamed outcomes?',
    reason:'Multiply the equal-weight response by the mode count. The kth calibrated sample then gives the kth power sum of exp(−τλᵢ). A fresh-system coincidence instead sums the kth powers of tr(ρAᵢ). Newton identities lead to a monic polynomial in each problem.',
    structures:['finite-moments','spectral-reconstruction','quantum-measurement','information-recovery'],
    conditions:['A known count m and power sums through m, with multiplicities retained.'],
    differences:['A clock converts scalar roots to rates. A quantum effect is an affine functional of the probe, so a different permutation at every probe cannot identify the operators.'],
    missing:['An argument that a single permutation works across probes. The target proof uses polynomial factorisation over the affine state coordinates.'],
    translation:{sourceObject:'exp(−τλᵢ)',targetObject:'tr(ρAᵢ)',preserved:'Unweighted power sums and the monic root polynomial.',lost:'Labelling of roots. A probe fixed in advance loses the dependence on ρ.'},
    next:'Run the same Newton recursion on both data sets, then recover the global factors from a unisolvent probe set. Test repeated roots and unequal weights separately.',
  },
  {
    a:['powerStability'],b:'calibratedModes',type:'transfer-estimate',
    title:'What rate error follows from stability of a multiset of roots?',
    reason:'The coincidence proof controls a monic polynomial after perturbing power sums. The equal-weight spectrum also gives power sums, but recovering rates introduces −log(x)/τ.',
    conditions:['Fix m and the time step τ. Track root multiplicity.'],
    structures:['finite-moments','sensitivity','spectral-reconstruction'],
    differences:['Spectral roots can approach zero. The inverse logarithm then has no uniform Lipschitz constant.'],
    missing:['A lower bound on all perturbed roots, or a restriction to a bounded rate interval.'],
    next:'Restrict roots to [a,1] with a positive. Test the resulting factor 1/(aτ) against a clustered pair before considering sharpness.',
  },
  {
    a:['observable'],b:'moments',type:'compare-minimality',
    title:'When do observability rank and finite moment rank count the same hidden coordinates?',
    reason:'For a selfadjoint hidden operator T, form the block column of rows Z* Tʲ for 0 ≤ j < k. Its product with its adjoint has blocks Z* Tⁱ⁺ʲ Z. This is the Gram structure in the moment problem.',
    conditions:['Work in finite dimension with the same selfadjoint hidden operator and the same coupling.'],
    structures:['finite-moments','hidden-dynamics','kernel-obstructions','minimality'],
    differences:['Full trajectory observability uses a stabilised span. A finite moment target can stop earlier.'],
    missing:['An explicit identification of the two couplings, the chosen time generator and the relevant invariant subspace.'],
    translation:{sourceObject:'Rows of the observability map',targetObject:'Krylov columns of the hidden completion',preserved:'Rank under adjoint and Gram formation.',lost:'Unobserved directions and the basis in the hidden coordinates.'},
    shadow:{source:'Hidden vector z',readout:'(Z* Tʲ z) for 0 ≤ j < k',target:'The component visible to these tests',fibres:'Cosets of the joint kernel',preserved:'Pairings with the generated columns',lost:'Orthogonal complement of their span',completion:'Coordinates in the generated span',cost:'Rank of the truncated observability map',scope:'Proposed comparison in the finite selfadjoint model only.'},
    next:'Compute both ranks as k grows. Check containment and stabilisation of the generated span before inferring anything about all times.',
  },
  {
    a:['descent'],b:'injection',type:'compare-hypotheses',
    title:'Which invariant subspace survives output injection?',
    reason:'Descent requires an invisible subspace to remain invisible under evolution. Output injection vanishes on zero-output trajectories, suggesting a way to compare the corresponding invisible subspaces.',
    conditions:['Fix one observation map and the domains of both generators.'],
    structures:['descent','kernel-obstructions','nonclosure'],
    differences:['The kernel at one instant can exceed the joint kernel over an entire trajectory.'],
    missing:['A shared invariant domain and an argument that the perturbed evolution exists there.'],
    next:'Write the variation-of-constants formula for zero-output histories and check both directions of the implication.',
  },
  {
    a:['markov'],b:'histories',type:'compare-obstructions',
    title:'Can a passive observation bound distinguish two sign histories?',
    reason:'A discrepancy in a finite joint law can survive agreement of proper marginals. A passive dilation compares scheduled histories, while the sign experiment compares the undisturbed path with separate position records.',
    conditions:['Specify the same finite schedule, preparation and alphabet.'],
    structures:['finite-histories','markovian-completion','information-loss'],
    differences:['The Markov test assumes a fixed finite bistochastic device and a target transition law. The two sign laws are not supplied in that form.'],
    missing:['A single finite realisation satisfying the passive-reading hypotheses for the full family of schedules.'],
    next:'First test whether one transition matrix reproduces the required marginals for each allowed preparation. Without such a model the horizon bound cannot be imported.',
  },
  {
    a:['quadratic'],b:'unsharpness',type:'compare-objectives',
    title:'What happens to white-noise unsharpness under splitting of Fisher-efficient effects?',
    reason:'The Fisher model characterises attaining measurements using proportional splitting. A score indexed by the number of outcomes may change under splitting even when the information target is preserved.',
    conditions:['Choose one attaining measurement and split a specified nonzero effect into two proportional parts.'],
    structures:['resource-bounds','optimisation','quantum-measurement'],
    differences:['The Fisher criterion is local in a statistical model. White noise also changes its normalization when the outcome count changes.'],
    missing:['A score calculation on the split measurement at the new noise normalization.'],
    next:'Compute both noise curves before and after splitting. Check for a monotonicity change on the actual attaining family.',
  },
  {
    a:['effects'],b:'instrument',type:'compare-obstructions',
    title:'Which parts of a repeated measurement can coincidence tomography identify?',
    reason:'Fresh preparations identify the effects up to unnamed permutations. Later records in a sequential instrument also depend on how each outcome changes the state.',
    structures:['quantum-measurement','identifiability','finite-histories'],
    conditions:['Compare instruments with the same first-outcome effects.'],
    differences:['Resetting the input removes information about each post-measurement channel.'],
    missing:['Additional observations of the conditional output states, or a prescribed update map.'],
    next:'Hold the effects fixed, vary the update map and compute a two-step law. Test whether the disagreement survives the allowed controls.',
  },
  {
    a:['calibratedModes'],b:'fejer',type:'compare-obstructions',
    title:'Can a recovered multiset replace a calibrated transmission operator?',
    reason:'Even exact rates leave their eigenspaces unspecified. The operator inverse uses a full functional-calculus readout, including spectral projections.',
    structures:['spectral-analysis','spectral-reconstruction','information-loss'],
    conditions:['Use a positive finite-dimensional selfadjoint generator and fix the time units.'],
    differences:['A scalar response is invariant under unitary conjugation. The matrix-valued readout is covariant.'],
    missing:['Spectral projections or a restriction fixing a common eigenbasis and the rate assignment.'],
    next:'Conjugate a diagonal matrix with two distinct eigenvalues by a rotation. Compare its scalar samples and its transmission matrix.',
  },
  {
    a:['calibratedModes'],b:'profile',type:'compare-hypotheses',
    title:'Which continuous spectral profiles admit a finite-data reconstruction?',
    reason:'Equal-weight samples determine a finite rate multiset. A compact positive spectral profile permits a wider class of measures and asks for a whole scale family.',
    structures:['spectral-analysis','finite-moments','spectral-reconstruction'],
    conditions:['Restrict the profile to an empirical measure of known size with equal masses.'],
    differences:['The profile integrates −log(1−exp(−Tλ)). The calibrated response integrates exp(−Tλ).'],
    missing:['A finite inversion for the logarithmic observations or independent access to the calibrated response.'],
    next:'Compute both transforms on two-rate measures and test injectivity of finitely many logarithmic samples. Do not interchange the two data models.',
  },
  {
    a:['ratioLoss','calibratedModes'],b:'target',type:'joint-comparison',
    title:'Can calibrated samples repair the collision in a pooled ratio readout?',
    reason:'Two carriers can share every pooled ratio. Equal-weight response samples can separate rate multisets under a known clock. The target-family construction asks how much of a source must be distinguished to recover a nominated answer.',
    structures:['minimal-observation','information-loss','spectral-reconstruction','quotients'],
    conditions:['Choose the rate multiset as target and fix m, τ and the weights.'],
    differences:['Recovering the multiset does not reconstruct eigenvectors or a microscopic source.'],
    missing:['A proof of minimal sample cost relative to the allowed menu of observations.'],
    next:'Partition carriers first by the ratio statistic, then by successive responses. Test which refinements are necessary for the target.',
  },
  {
    a:['target'],b:'ports',type:'compare-minimality',
    title:'Which finite ports realise the target quotient at minimum cost?',
    reason:'A target family specifies the distinctions a completed readout must preserve. A port menu adds prices and restricts the observations that can separate those distinctions.',
    structures:['quotients','minimal-observation','resource-bounds'],
    conditions:['Fix a finite source, the original readout and the same predictive target family.'],
    differences:['Minimality in an information order and minimality of a priced protocol answer different questions.'],
    missing:['A port separation certificate for each pair that shares the readout but disagrees on a target.'],
    next:'Construct the collision pairs. Check whether every required pair is separable before comparing costs.',
  },
  {
    a:['closed'],b:'gap',type:'relax-hypotheses',
    title:'Which stability conclusions extend to zero curvature margin?',
    reason:'The sustained-state criterion uses δ = μ − χ‖L‖ > 0. The closed uniqueness test includes equality for the positive parameters and finite incidence network it specifies.',
    structures:['stability','uniqueness','sensitivity'],
    conditions:['Identify the incidence matrix, memory law, positive parameters and constant loading in both models.'],
    differences:['Strict convexity at the endpoint does not imply the positive uniform Hessian lower bound used for exponential rates.'],
    missing:['A separate quantitative decay argument at a degenerate equilibrium if a rate is required.'],
    next:'Set μ = χ‖L‖ > 0. Separate attraction from the estimates that divide by the margin. Test a path network at equality.',
  },
  {
    a:['tier','witness'],b:'predictive',type:'test-hypothesis',
    title:'When does equality of future laws fail to give a Markov quotient?',
    reason:'The finite instrument criterion tests invariance of the point-class subspace under each symbol. The four-state witness supplies a concrete place to check why an additional congruence premise matters.',
    structures:['quotients','finite-histories','markovian-completion','nonclosure'],
    conditions:['Specify the action-record alphabet and ensure the same actions are admitted by the states being compared.'],
    differences:['The target premise concerns admissible native actions. A passive single-alphabet instrument is a restricted instance.'],
    missing:['An embedding of the instrument into the declared native action and state model.'],
    next:'For each equivalent state pair sum the transition entries into every equivalence class, retaining the record label. A failure concerns the premise, not a theorem that assumes it.',
  },
  {
    a:['calibration'],b:'transverse',type:'technique-transfer',
    title:'How does the unitary null readout change between two gravitational reductions?',
    reason:'Both calculations pass from a free cohomological description to a positive physical pairing. The transverse content and background reductions differ.',
    structures:['geometric-quantization','equivalence','duality'],
    conditions:['Restrict the comparison to the free critical sector.'],
    differences:['A spherical Einstein–scalar reduction and an unpolarized two-Killing vacuum reduction have different physical variables.'],
    missing:['A map intertwining the two free differentials, ghost conventions, momentum domains and inner products.'],
    next:'Compare the contracting subspaces at matched nonzero momenta and isolate the transverse sectors. Keep the interacting and cutoff limits separate.',
  },
  {
    a:['envariance'],b:'derivative',type:'compare-hypotheses',
    title:'Could a returned polarization signal serve as a local channel certificate?',
    reason:'The channel estimate uses return of a bipartite probe and its smallest occupied Schmidt weight. A returned Stokes pairing instead specifies a first variation of an observable.',
    structures:['quantum-measurement','perturbation','identifiability'],
    conditions:['Choose a finite probe support and specify all reduced channel and detector maps.'],
    differences:['A matching first variation does not give a lower bound on entangled-state fidelity. The limiting protocols differ.'],
    missing:['Independent local channels and a quantitative estimate of probe return with controlled tails.'],
    next:'Look for two channels with identical Stokes data and distinct probe fidelities before attempting a transfer.',
  },
]


function curated(records) {
  const index=new Map()
  const selectors=Object.entries(roles)
  // A numbered source can be a target, an example or a method. A role
  // can still be matched by text, but a specific edition must resolve by
  // its ID. A repeated label under a second section is ambiguous.
  const explicit=new Set(comparisons.flatMap(rule=>[...rule.a,rule.b]).filter(name=>name.includes(':')))
  for (const r of records) {
    const base=r.id.split(':',3).join(':')
    if(explicit.has(base))add(index,base,r)
    if (r.kind==='ingredient' && r.researchQuestion) {
      add(index,r.researchQuestion.key,r)
      continue
    }
    if (!resultKinds.has(r.kind) && r.kind!=='hypothesis' && r.kind!=='assumption') continue
    const heading=normalize((r.title??'').slice(0,190)+' '+r.text.slice(0,300))
    for (const [name,test] of selectors) {
      if (test.test(heading) && (name==='predictive' || resultKinds.has(r.kind)))
        add(index,name,r)
    }
  }
  const out=[]
  for (const rule of comparisons) {
    // A changed caption that becomes ambiguous needs editorial reassessment.
    // Do not choose an arbitrary endpoint among multiple matches.
    const roles=[...rule.a,rule.b].map(k=>index.get(k))
    if (roles.some(x=>x?.length!==1)) continue
    const rows=roles.map(x=>x[0]), target=rows.pop()
    if (rows.every(row=>row.paper===target.paper)) continue
    out.push(proposal(rule.type,rows,target,{...rule,key:[rule.a,rule.b],method:'editorial comparison',score:90}))
  }
  return out
}

// Formula retrieval deliberately recognises a restricted fragment of LaTeX.
// No commutation, cancellation, renaming constants or algebraic rewriting.
// Restrict signatures to intact balanced relations with repeated operands.
const known=/^\\(?:ker|det|rank|dim|sup|inf|exp|log|sin|cos|sqrt|sum|prod|int|partial|nabla|frac|begin|end|leq?|geq?|subseteq|in|infty|top|dagger|star|circ|cdot|times|oplus|otimes|mapsto|to|perp|Vert|lVert|rVert|left|right|mathrm|mathbb|mathbf|mathcal|operatorname)$/
const greek=/^\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|kappa|lambda|mu|nu|pi|rho|sigma|tau|phi|varphi|chi|psi|omega|Gamma|Delta|Lambda|Sigma|Phi|Psi|Omega)$/
const protectedLetter=/^[eij]$/
export function formulaShape(latex) {
  if (latex.length>460) return null
  const clean=latex.replace(/\\tag\{[\w.-]+\}/g,'').replace(/\\(?:quad\b|qquad\b|left\b|right\b|[!,; ])|\s+/g,'').replace(/[.,]$/,'')
  const tokens=clean.match(/\\[A-Za-z]+|\\\||\d+(?:\.\d+)?|[A-Za-z]|[-_+=<>*^/(){}\[\]|]/g)??[]
  if (tokens.join('')!==clean || tokens.length<11 || tokens.length>140) return null
  const vars=new Map(), seq=[], stack=[], closing={'{':'}','(':')','[':']'}
  let operators=0, comparison=0, repeats=0
  for (const token of tokens) {
    if (Object.hasOwn(closing,token)) stack.push(closing[token])
    else if (['}',')',']'].includes(token) && stack.pop()!==token) return null
    if (/^(?:=|<|>|\\(?:leq?|geq?|subseteq))$/.test(token) && !stack.length) comparison++
    if (/^[a-zA-Z]$/.test(token) && !protectedLetter.test(token) || greek.test(token)) {
      if (vars.has(token)) repeats++
      else vars.set(token,'v'+vars.size)
      seq.push(vars.get(token))
    } else {
      if (/^\\/.test(token) && !known.test(token) && token!=='\\|') return null
      if (/^\\(?:begin|end|mathrm|mathbb|mathbf|mathcal|operatorname)$/.test(token)) return null
      if (known.test(token) || /^[-+*/^]$/.test(token) || (token==='(' && /^v\d+$/.test(seq.at(-1)))) operators++
      seq.push(token)
    }
  }
  if (stack.length || comparison!==1 || operators<3 || vars.size<2 || repeats<2) return null
  return {signature:seq.join(' '),operands:[...vars.keys()]}
}
// A copied formula with the same result caption is useful concordance,
// but the coincidence does not suggest a change of variables.
function repeatedReading(a,b,left,right) {
  const caption=r=>r.title?.match(/\(([^()]{12,})\)/)?.[1]
  return left.tex===right.tex && !!caption(a) && caption(a)===caption(b)
}
function formulaMatches(records) {
  const buckets=new Map(), found=new Map()
  for (const r of records) {
    if (!resultKinds.has(r.kind) && !['hypothesis','problem','ingredient','conclusion'].includes(r.kind)) continue
    for (const [, ,tex] of r.text.matchAll(/(\${1,2})([^$]{8,460})\1/g)) {
      const shape=formulaShape(tex)
      if (!shape) continue
      const bucket=buckets.get(shape.signature)
      if (!bucket || bucket.length<=20) add(buckets,shape.signature,{r,tex:tex.trim(),...shape})
    }
  }
  // Discard common templates. At most one structural question per paper
  // pair and shape, never a claim that the expressions are equivalent.
  for (const [signature,entries] of buckets) {
    if (entries.length<2 || entries.length>20) continue
    for (const left of entries) for (const right of entries) {
      const a=left.r,b=right.r
      if (a.paper===b.paper || repeatedReading(a,b,left,right) || !resultKinds.has(a.kind) && a.kind!=='conclusion') continue
      const needs=['problem','ingredient','hypothesis'].includes(b.kind)
      if (!needs && a.id>b.id) continue
      const shared=(a.structures??[]).filter(x=>b.structures?.includes(x))
      if (!shared.length && !needs) continue
      const key=JSON.stringify([a.paper,b.paper,signature])
      if (found.has(key)) continue
      found.set(key,proposal(needs?'compare-required-form':'compare-formulas',[a],b,{
        key:signature,method:'ordered formula shape',score:needs?65:55,
        title:needs?'Does the supplied relation have the required domain?':'Which operations survive a change of variables?',
        reason:'The two relations share the same order of operators, numeric literals and pattern of repeated operands. The comparison reads “'+left.tex+'” against “'+right.tex+'”.',
        structures:shared,
        translation:{sourceObject:left.tex,targetObject:right.tex,operandPairs:left.operands.map((v,k)=>[v,right.operands[k]]),signature},
        conditions:['This comparison preserves syntax only.'],
        missing:['A type-preserving assignment of objects, compatible quantifiers and a check of every domain restriction.'],
        next:'Look up each symbol in the source definitions. Test the proposed assignment against units, boundary cases, noncommutation and the two sets of hypotheses.',
      }))
    }
  }
  return [...found.values()]
}

// An application needs a specific mathematical capability, not a shared word.
// Each role has independent requirement/output patterns and an explicit
// transfer test. These are fallible retrieval hints, never Horn clauses.
const capabilities = [
  ['injectivity','kernel test',/injectiv|one[- ]to[- ]one|trivial kernel/,/is injective|kernel is trivial|left inverse|separates points/, 'Verify linearity when using the kernel test. Check that the same quotient and the same domain are used.'],
  ['compactness','compactness',/compactness|convergent subsequence/,/is compact\b|compact embedding|has a convergent subsequence|relatively compact/, 'Identify the topology of convergence and check uniformity over the family of interest.'],
  ['stability','stability',/stabil|continuous dependence/,/lipschitz|h[oö]lder|asymptotically stable|lyapunov/, 'Match the perturbation norm, time horizon and uniformity of constants.'],
  ['spectral-reconstruction','spectral inversion',/recover.{0,40}(?:spectrum|generator|rates)|inverse spectral/,/determine.{0,30}(?:spectrum|rate multiset|spectral measure)|recovery of the generator/, 'Identify the accessible observations, calibration, modal weights and treatment of unexcited modes.'],
  ['minimal-observation','sufficient observations',/minimal.{0,20}(?:completion|observation|readout)|sufficient (?:data|statistic)/,/canonical minimal completion|minimal sufficient|order of identification|minimum.cost completion/, 'Compare the observable families and distinguish minimal information from the cost of obtaining it.'],
  ['nonclosure','closure of reduced dynamics',/nonclosure|autonomous closure|closed evolution|markov quotient/,/projectability criterion|autonomous.closure criterion|semigroup descent|predictive.fibre congruence/, 'Identify the invisible subspace and verify invariance under every admissible evolution or intervention.'],
  ['finite-histories','history discrimination',/histories|record law|joint observation|finite horizon/,/observation bound|laws for a schedule|order of identification/, 'Check the horizon and which times and interventions may be requested. Distinguish fresh preparations from passive observations.'],
  ['uniqueness','uniqueness',/uniqueness|single solution/,/unique.{0,40}(?:equilibrium|solution|state|up to)|exactly one solution/, 'Compare admissible classes and distinguish uniqueness of an equilibrium from uniqueness of the trajectory.'],
  ['local-to-global','local conditions',/local.to.global|local obstructions|global kummer/,/localization at|local.to.global|global kummer image/, 'Identify every place at which the comparison needs local control and check that the local witnesses glue.'],
]
const distinctive = new Set(['arithmetic-invariants','geometric-invariants','quotients','kernel-obstructions','operator-order','geometric-quantization','spectral-analysis','hidden-dynamics','markovian-completion','finite-moments','finite-histories','quantum-measurement','equivariance','sensitivity','spectral-reconstruction','conservation','resource-bounds','duality'])
function hints(records) {
  const offer=new Map(), questions=[], out=[]
  for (const r of records) {
    const need=['problem','hypothesis','ingredient'].includes(r.kind)
    if (!need && !resultKinds.has(r.kind) && r.kind!=='conclusion') continue
    const description=normalize((r.title??'')+' '+r.text.slice(0,1600))
    if (!need && /impossible|counterexample|obstruction|cannot|fails? to|does not|not injective/.test(description)) continue
    for (const [structure,name,req,supply,check] of capabilities) {
      const match=description.match(need?req:supply)
      if (!match) continue
      if (need && r.origin==='passage-match' && !/\b(?:need|requires?|missing|would suffice|remains open)\b.{0,80}$/.test(description.slice(0,match.index))) continue
      for (const facet of r.structures??[]) {
        if (!distinctive.has(facet) || facet===structure) continue
        const item={r,name,facet,structure,check,snippet:match[0]}
        const key=name+'|'+facet
        if (need) questions.push({key,...item})
        else if ((offer.get(key)?.length??0)<=40) add(offer,key,item)
      }
    }
  }
  const seen=new Set()
  questions.sort((a,b)=>Number(a.r.kind==='hypothesis')-Number(b.r.kind==='hypothesis')||byID(a.r,b.r))
  for (const q of questions) {
    const bucket=offer.get(q.key)
    if (!bucket || bucket.length>40) continue
    for (const item of bucket) {
      const src=item.r, dst=q.r
      const id=JSON.stringify([src.paper,dst.paper,q.name])
      if (src.paper===dst.paper || seen.has(id)) continue
      const shared=src.structures.filter(x=>dst.structures.includes(x)&&distinctive.has(x))
      if (shared.length<2 && dst.kind==='hypothesis') continue
      const obligations=['A map identifying the target objects with admissible source objects and transporting the conclusion.']
      out.push(proposal('compare-requirement',[src],dst,{
        key:q.name,title:'Can the '+q.name+' argument transfer to this setting?',
        method:'directional capability index',score:Math.min(75,45+5*shared.length),
        reason:'The source mentions “'+item.snippet+'” in its result. The requirement mentions “'+q.snippet+'”. Both involve '+shared.join(', ').replaceAll('-',' ')+'.',
        structures:union([q.structure,...shared]),missing:obligations,
        differences:['Check conditional language and exclusions in the source. The extracted phrases may describe a hypothesis or a limitation.'],
        next:q.check,
      }))
      seen.add(id)
    }
  }
  return out
}

// A named investigation is an interpretation tied to an exact edition.
// Full builds must detect lost endpoints. Subset queries skip absent rules.
export function investigate(records, rules=investigations, strict=false) {
  const index=new Map(records.map(r=>[r.id,r]))
  const out=[]
  for(const rule of rules){
    const ids=[...rule.a,rule.b]
    if(!ids.every(id=>index.has(id))){
      if(strict)throw Error('Review missing or inactive comparison endpoint '+ids.filter(id=>!index.has(id)))
      continue
    }
    if(new Set(ids).size!==ids.length||rule.pins.length!==ids.length||
      !rule.conditions?.length||!rule.differences?.length||!rule.missing?.length||!rule.next)
      throw Error('Incomplete comparison '+rule.title)
    const rows=rule.a.map(id=>index.get(id)), target=index.get(rule.b)
    const item=proposal(rule.type,rows,target,{...rule,key:[rule.a,rule.b],method:'editorial comparison',score:90})
    item.origin='AI-generated'
    item.evidence=item.evidence.map((pin,i)=>{
      const source=rule.pins[i]
      if(['id','url','version','digest'].some(k=>source[k]!==pin[k])||
        !Number.isInteger(source.page)||source.page<1||!source.pdf?.startsWith('/publications/')||
        !/^[a-f0-9]{64}$/.test(source.pdfSha256))throw Error('Stale comparison evidence '+pin.id)
      return {...pin,...source}
    })
    out.push(item)
  }
  return out
}

export function discover(records,{strict=false}={}) {
  const active=records.filter(eligible).sort(byID)
  // Proposed readings of a source passage may suggest questions. They
  // cannot supply a premise, even when an annotation supplies logic.
  const search=records.filter(r=>eligible(r)||(
    r.status==='proposed' && eligible({...r,status:'extracted'}) &&
    ['problem','ingredient','hypothesis','conclusion'].includes(r.kind) &&
    ['passage-match','clause-extraction','editorial-analysis'].includes(r.origin)
  )).sort(byID)
  const lookup=new Map(active.map(r=>[r.id,r]))
  if (lookup.size!==active.length) throw Error('Duplicate active research record ID')
  const candidates=[...logicCandidates(active,lookup),...curated(search),...investigate(search,investigations,strict),...formulaMatches(search),...hints(search)]
  const unique=new Map(candidates.map(c=>[c.id,c]))
  if(unique.size!==candidates.length&&strict)throw Error('Duplicate discovery ID. Review the matching rules.')
  return [...unique.values()].sort((a,b)=>b.score-a.score||byID(a,b))
}


// Research questions are editorial decompositions of identifiable passages.
// The original problem record is never rewritten. These matching anchors
// require both a work ID and a phrase in that work. A deleted passage
// automatically retires its dependent editorial task on the next extraction.
const problems = [
  // These are proposed extensions of specific limits in the paper. The
  // underlying passages are retained verbatim, never labelled open problems.
  ['sounding-the-source',/Finite resolution changes the instrument/,
    'resolved-sign','What does a finite-resolution sign detector still distinguish?',
    'Find a feasible schedule at a fixed initial oscillator cutoff for a specified family of finite-resolution instruments.',
    'Corollary 5.9 bounds ideal depth by six. Proposition 5.10 controls errors for a calibrated matrix of full column rank.',
    'Declare the outcome maps, a postmeasurement energy budget, timing errors, preparation uncertainty and a common reset procedure.',
    'The sharp half-line update can leave the kinetic energy form domain. Matching one-time effects alone leaves later branch probabilities free.',
    'Certify the smallest singular value and a uniform error bound for the new history effects, or exhibit two indistinguishable allowed inputs.',
    ['quantum-measurement','history-effects','sensitivity','resource-bounds']],
  ['sounding-the-source',/If a bath retains unmodeled memory/,
    'retained-bath','When may we compose reduced maps along a history?',
    'Identify conditions under which an environmental memory can be ignored in every allowed branch probability.',
    'Section 5 treats a known depolarizing factor and a rank margin under small perturbations of the design.',
    'Use one specified interface. Include failed branches, the intervention rule and the preparation of the bath before the first reading.',
    'Resetting a bath after each interval can agree with every one-step test while changing a word law.',
    'Compare the retained and reset experiments on all allowed words, giving a distinguishing history or a justified equality test.',
    ['history-effects','finite-histories','internal-observation','hidden-dynamics']],
  ['sounding-the-source',/A bound for arbitrary histories of the device/,
    'history-guarantee','When would a tested-state guarantee extend to later trials?',
    'Specify conditions for extending a logical-register overlap bound to a device used after earlier commands.',
    'Equation (6.10) concerns the tested state and the actual measurements. The station need not control these measurements coherently.',
    'Fix the permitted histories, state resets, trusted station, independence of the late choice and the target error norm.',
    'A branch that is never prepared in the test can have different behavior on a later trial.',
    'Give a uniform conditional guarantee on reachable histories or two models with the tested overlap and different behavior on a reachable branch.',
    ['finite-histories','internal-observation','coherent-width']],
  ['sounding-the-source',/presence of a larger hidden bus remain undetermined/,
    'channel-data','What additional data distinguish interrupted channels?',
    'Specify a tomographically complete extension to the station tests and the channel equivalence it could identify.',
    'The Experiment A threshold witnesses a lower bound on width. Theorem 6.8 changes the classical cost as more of a process is required.',
    'Keep the channel ports fixed and declare trusted preparations, tests, command timing, tolerances and available references.',
    'Independent unused degrees of freedom can enlarge a device without changing any response at the stated ports.',
    'Separate two responses agreeing on the scores with an additional permitted tester, or certify equality on the accessible tester span.',
    ['coherent-width','quantum-measurement','internal-observation','identifiability']],
  ['heat-ratio-law',/largest uniform displacement/i,
    'displacement-order','How far may ratios move before the group type is lost?',
    'Find the growth, as the order cap B increases, of the largest uniform displacement that always preserves the group type.',
    'Theorem 8.2 allows a displacement of order 1/B² at a fixed increment floor. In the monograph, Theorems 14.21 and 14.23 weaken this condition and Section 14.7 gives upper examples.',
    'Fix the increment floor, the nonself law and the order cap. Transport all mass and keep the prime labels in the target.',
    'The integer minor argument gives a sufficient condition only. Separation of single probabilities does not measure separation of complete laws.',
    'Match a recovery bound with explicit pairs of different groups whose laws have displacement of the same order in B.',
    ['reconstruction','stability','spectral-reconstruction']],
  ['heat-ratio-law',/two different collections of local types and strict schedules/i,
    'strict-collision','Can two strict schedules give the same complete law?',
    'Decide whether unrestricted strict schedules at several primes can share one complete energy product.',
    'Proposition 9.1 settles one prime and bounded digits. Theorem 13.38 of the monograph settles every case with exponent at most 14 at each prime.',
    'Compare the complete products after one common injective specialisation. Keep all primary multiplicities.',
    'Equal selected factors do not give an equality of complete products. The known proof makes no prediction at exponent 15.',
    'Give two different presentations with the same complete product, or remove the exponent bound from the rank argument.',
    ['reconstruction','identifiability','spectral-reconstruction']],
  ['reflective-mathematics',/every pair of inequivalent displaced theories/i,
    'comparison-depth','Do ten trials always separate two displaced theories?',
    'Decide whether every pair of inequivalent displaced theories is separated by a legal question of at most ten trials.',
    'One pair needs ten trials. Theorem 46.20 gives the upper bound 224,256 for each directed comparison.',
    'Allow every legal question, including weakenings of fully shared questions, and all admissible periods.',
    'Agreement on fully shared questions leaves weaker questions unchecked. The rivals used for detection against alignment do not list all theories.',
    'Prove a uniform ten-trial test through the finite reduction, or give a pair that agrees on every legal question through ten.',
    ['active-probes','identifiability','minimal-observation']],
  ['reflective-mathematics',/imply the global coverage condition/i,
    'global-coverage','Which local laws force global coverage?',
    'Replace the global coverage hypothesis of the projected-block theorem by local laws that can be checked.',
    'Theorem 46.17 recognises the projected block, but its tests use entire infinite relations and subgroup conditions.',
    'Detect extra tuples that lie in no transversal and the single altered triangle that passes the linear return tests.',
    'Linear return tests alone miss an altered triangle.',
    'Give a finite recognition test with an explicit size bound, or a finite obstruction to every test of the proposed kind.',
    ['local-to-global','obstructions','identifiability']],
  ['reflective-mathematics',/conditions force an actual integral representative/i,
    'integral-representative','When does an arithmetic profile have an integral source?',
    'For a stated class of completed arithmetic profiles, find conditions that force an integral representative in the prescribed placement.',
    'Theorem 46.12 counts placements for calibrated observer networks. Modular examples show that consistency at one prime is insufficient.',
    'Prescribe the points and the placement. Distinguish this from one fixed finite linear system solved modulo every integer.',
    'Consistency at one prime does not give an integral solution. The calibrated rank count does not cover independently permuted labels.',
    'State a class of profiles and prove existence there, or give a locally consistent profile with no integral representative.',
    ['integral-images','local-to-global','obstructions']],
  ['two-geometries',/single pair mode can vanish/i,
    'pair-zero','Can a single pair mode vanish for distinct prime logarithms?',
    'Decide whether a pair eigenvalue of the squared logarithmic distance after centring can be zero for weights log p with distinct primes p.',
    'Under the hypotheses of Theorem 6.1, Lemma 6.2 prevents two such pairs sharing an index and detects higher zero modes by Fourier support.',
    'Keep k ≥ 4, distinct prime bases and the exact logarithms. Use the pair correction in (3.4).',
    'A census over finitely many primes cannot exclude a zero elsewhere. Repeated real weights in the rank-four example fall outside the hypotheses.',
    'Exhibit a vanishing pair with distinct prime logarithms or exclude cancellation of its corrected coefficient.',
    ['sign-orbits','character-sums','spectral-analysis','distance-geometry']],
  ['two-geometries',/optimal uniform range/i,
    'quotient-powers','Which exponents work uniformly on the full quotient?',
    'For which positive exponents is the entrywise power of the maximum overlap strictly positive definite on every full residue quotient?',
    'Theorem 7.1 covers all real a ≥ 1. Proposition 8.1 excludes sufficiently small positive a on a balanced four-coordinate orbit, hence also on any full quotient containing it.',
    'Use every distinct sign class of each modulus. Separate strict positivity from semidefiniteness.',
    'Testing an orbit can disprove positivity on the whole quotient. Positive restrictions alone need not certify the joint matrix.',
    'For intermediate exponents, prove uniform strict positivity or provide a modulus and a nonzero vector with a nonpositive quadratic form.',
    ['sign-orbits','operator-order','quotients','spectral-analysis']],
  ['sequence-fields',/the simultaneous sign|their simultaneous sign/i,
    'intrinsic-separation','An intrinsic sign criterion for tangent caps',
    'Derive nonnegative caps for every tangent list directly from the two-ring diagram.',
    'Theorems 10.1 and 11.1 compute the determinant class. Proposition 6.4 reduces the issue to finite obstruction maps. Paper III, Proposition 11.3 gives a half-step test.',
    'Use no prior separation hypothesis or imported short-frame existence. Test every positive-rank Euler list.',
    'A total determinant degree does not control the sign of each ordered cap.',
    'Prove surjectivity of every finite obstruction map or derive the final half-step inequality uniformly.',
    ['sequence-fields','degree-polygons','surjectivity']],
  ['sequence-fields',/differentials of the residual field/i,
    'residual-action','Separation on the residual field',
    'Separate the residual differentials using the field’s own bounded integral derivations.',
    'Theorem 13.9 transfers derivations and isolates the remaining rank condition. Proposition 13.13 gives a strict relative estimate.',
    'Preserve (13.5) and the induced integral and bounded structures. Avoid the global short-vector theorem.',
    'The residual field may contain positive-height elements. A nonzero motion can have zero growth rate.',
    'Show that each nonzero residual form has a detecting bounded integral direction, or exhibit one missed by every such direction.',
    ['sequence-fields','kernel-obstructions','identifiability']],
  ['sequence-fields',/whole system of reductions/i,
    'reduction-geometry','Compare reductions and measured subobjects with the two rings',
    'Determine how the whole system of reductions and measured subobjects relates to the two integral structures.',
    'Proposition 14.6 compares two defects on one scalar. Paper III constructs measured pairs in §9, recovers ordinary polygons in Theorem 11.2 and compares depths in Theorem 12.4.',
    'Separate the claims for a determinant, a full matrix and a general measured diagram.',
    'Taking a determinant loses the distribution of invariant factors. Residue-level tests discard higher valuation layers.',
    'Identify which maps and reductions are functorially recovered across the two constructions, and which require extra choices.',
    ['sequence-fields','valuation-depth','measured-filtrations']],
  ['fixed-prime',/positive retained fraction, uniformly/i,
    'intrinsic-retention','An intrinsic source of uniform retention at 2',
    'Find a structural law on a rational geometry that forces a positive infimum of the retained fraction at 2.',
    'Theorem 2.2 gives equivalent arithmetic tests. Theorem 7.1 supplies an example. Proposition 2.6 uses minors in the matrix case.',
    'For each fixed positive-width placement and each gap δ₀ in (0,1], quantify over all finite alphabets, all J ≥ 1 and both congruent tensors under the size condition on X alone.',
    'A fixed finite experiment gives no uniform lower bound. Assuming an equivalent product estimate would be circular.',
    'Derive the bound without an equivalent arithmetic assumption, perhaps by finding a substitute for determinant divisibility.',
    ['tensor-comparison','local-to-global','valuation-depth']],
  ['fixed-prime',/strengthened one for arbitrary steps/i,
    'every-object','Half entropy for every original object',
    'Does every object of Paper II, Definition 2.16, satisfy the strengthened simultaneous estimate for arbitrary initial steps?',
    'Theorem 6.1 constructs one such object. Section 8.1 covers a nonsingular square matrix with a common initial step in every object.',
    'Hold the system fixed and keep one weight matrix per ordered test with its exact support and margins.',
    'An existence argument may change the object. The original entropy coefficient one does not by itself imply the sharper coefficient.',
    'Derive the sharp estimate for unequal steps from the original axioms or construct a violating object and test.',
    ['entropy-bounds','measured-filtrations','optimisation']],
  ['fixed-prime',/individual elementary mask/i,
    'mask-proportionality','Proportionality for every elementary mask',
    'Does the proportionality of §10.2 extend to every individual elementary mask on unbounded presentations?',
    'Proposition 10.3 constructs a suitable family by choosing independent masks, controlling costs and moving auxiliary coordinates.',
    'Keep an unbounded presentation and prescribe the elementary masks in advance.',
    'Existence of a selected family gives no uniform comparison for an arbitrary individual mask.',
    'Control both chart costs uniformly for the prescribed mask, or find a sequence with persistent scaled error.',
    ['degree-polygons','measured-filtrations','approximation']],
  ['fixed-prime',/best general constant/i,
    'general-matrix-constant','The optimal small-gap constant beyond matrices',
    'Find the best uniform linear constant in the lower bound on the retained fraction for general functionals satisfying the criterion.',
    'Theorem 2.2 and the optimization after Proposition 2.6 give a positive constant. Ordinary rank has sharp constant one.',
    'Include all positive widths, dimensions, depths and arbitrarily small positive gaps. Keep the two-site normalization explicit when imposing it.',
    'The determinant comparison uses a nonzero minor at ordinary rank, with no direct analogue supplied for general formats.',
    'Improve the universal linear inequality or exhibit a family approaching a sharp lower value of u/δ.',
    ['tensor-comparison','optimisation','approximation']],
  ['common-integral-images',/stabilized core forces the pre-limit matched ternary/i,
    'stabilized-core-ternary','Does the stabilized core force the matched ternary experiment?',
    'Decide whether the stabilized generated core record determines the pre-limit matched unweighted ternary comparisons of Theorem 13.1.',
    'Theorem 13.1 recovers the coupled rational tensor laws before balancing from matched unweighted ternary relations, while Theorem F.2 shows that enriching the stabilized core by geometric or motion functors leaves its witness fibres unchanged.',
    'Restrict to records observable on the stabilized generated core without importing the uncoupled pre-limit ternary witness directly.',
    'An infinite schedule is an existential quantifier rather than a terminating decision procedure, and witness fibres are invariant under geometric and motion enrichments.',
    'Derive the matched-flattening ternary comparisons from the stabilized core alone, or construct two distinct pre-limit coupled tensor laws sharing an isometric stabilized core.',
    ['tensor-comparison','integral-images','identifiability','obstructions']],
  ['common-integral-images',/period comparison alone has not proved it/i,
    'period-comparison-motion','Can marked-period geometry prove uniform noncontraction directly?',
    'Determine whether the functorial marked-period comparisons on split genus-two models establish uniform arithmetic motion without importing the separate measured and vanishing inputs.',
    'Theorem 21.2, Lemma 21.3 and Proposition 21.4 construct all four marked-period comparisons and scalar division fibres functorially, while Theorem 17.4 supplies uniform noncontraction via measured vanishing and Theorem 17.6 via rational abc on rational curve strata.',
    'Work inside the marked-period comparison geometry without circularly importing the measured simultaneous vanishing theorem or external Vojta/abc hypotheses.',
    'The comparison in Section 21 is forgetful from arithmetic motion inputs to period geometry and faces the closed-leg global uniqueness obstruction; no reverse functor is proved.',
    'Derive the uniform noncontraction estimate for the integral log cotangent annihilator directly from marked-period data, or exhibit a period-level obstruction showing why additional arithmetic input is necessary.',
    ['period-comparisons','prime-returns','arithmetic-invariants','obstructions']],
  ['common-arithmetic-integers',/Existence from geometry\./i,
    'existence-from-geometry','Can a geometric construction force the global amplified bound?',
    'Retain the structural laws preceding Main Theorem D while omitting the analytic global bound, and construct a geometric source yielding the amplified liminf inequality at depth ceil(n log(n + 1)) bounded by (1/2) log det(V V^T).',
    'Main Theorems D and E establish a global equivalence between the universal filtered comparison (6.1), exact amplification (7.1), and positivity of all one-cut arithmetic surface stages, while Section 7 reduces the bound to simultaneous finite approximations.',
    'Fix an identity-containing test, finite prime set P and the explicit cuts of Section 1 without assuming an equivalent global analytic bound.',
    'Separate local choices of small minors do not produce the simultaneous finite approximations of Section 7, and counterexamples for weaker finite hypotheses leave the full class open.',
    'Construct the simultaneous finite approximations of Section 7 geometrically with the required size control, or exhibit an obstruction ruling out a purely geometric derivation.',
    ['tensor-comparison','integral-images','degree-polygons','local-to-global']],
  ['common-arithmetic-integers',/Motion from a base\./i,
    'motion-from-base','Can base differentials produce short arithmetic motions directly?',
    'Determine whether a single construction of differentials on the underlying arithmetic geometry produces the short tangent rows with a common direction above each prime, including complexity dependence and effective exceptional loci of Section 30.',
    'Sections 12 through 16 calibrate sequence-field derivations against coefficient ideals and degrees, and Section 30 deduces the switched and exterior estimates from the imported effective finite motion theorem.',
    'Transport denominators and real norms simultaneously with effective complexity bounds and exceptional loci, without importing the external finite motion or canonical-estimate theorems.',
    'A tangent vector modulo a height scale carries much less information than the short-row norm and denominator bounds required in Section 30.',
    'Construct the base differentials transporting finite denominators and Archimedean norms jointly, or identify the missing global arithmetic invariant separating height-scale tangents from effective finite motion.',
    ['sequence-fields','arithmetic-invariants','degree-polygons','obstructions']],
  ['common-arithmetic-integers',/Recognition\./i,
    'recognition','Which abstract local laws are attained simultaneously, and what forces incidence?',
    'Determine which abstract local laws are attained simultaneously, whether calibrated tests recover cross-prime dependence and which morphisms descend, and find the smallest enrichment of arithmetic observations forcing incidence and modification data.',
    'Main Theorem F identifies attained local observable laws affinely and measurably at each prime, Sections 18 through 23 solve the local inverse problem for three labels, and Main Theorem G realizes arbitrary allowed incidence patterns inside one common field.',
    'Extend beyond triples to larger arities and track cross-prime dependence as well as morphisms of arithmetic systems and divisor-incidence data.',
    'A single inverse theorem on triples does not settle larger arities, and Main Theorem G shows that all finite integer evaluations and primary completions leave incidence patterns underdetermined.',
    'Characterize simultaneous attainability across primes in arbitrary arity and determine the minimal enrichment of arithmetic observations that forces the incidence and modification data.',
    ['integral-images','identifiability','reconstruction','local-to-global']],
  ['bistochastic-dilations',/Two size questions remain/i,
    'finite-cost','Optimal cost for conditional histories',
    'Find the minimum hidden size at a fixed horizon when only the conditional averages must agree.',
    'Theorem 3.1 supplies a rounded allocation. Theorem 3.2 gives a sharp formula for deterministic maps.',
    'Allow a general stochastic matrix, fixed partition, one preparation and passive readings.',
    'The row-capacity recursion assumes that individual reachable states obey the target law. Conditional averages impose weaker constraints.',
    'Give a matching lower bound on every admissible averaged realisation, or improve the construction and certify the new minimum.',
    ['hidden-dynamics','markovian-completion','resource-bounds']],
  ['bistochastic-dilations',/minimum support attainable under a fixed state budget/i,
    'budget','Preparation support at fixed size',
    'Determine the smallest initial support that reproduces all powers for a given total state budget.',
    'Theorem 5.1 gives the unrestricted support minimum using the rational span of stationary weights.',
    'Keep the product device, the allowed preparation and the state budget fixed.',
    'An optimal support decomposition can still demand many auxiliary states for rational splitting.',
    'Bound the least denominator cost of feasible mixtures or construct an equivalent device that avoids that cost.',
    ['markovian-completion','resource-bounds','minimality']],
  ['spherical-brst',/mixed pairing remains open/i,
    'mixed-pairing','Positivity after mixed-order subtraction',
    'Determine positivity of the mixed vacuum pairing.',
    'The mixed-order sums converge coefficientwise for the fixed subtraction.',
    'Respect the order of regularisation, perturbation order, subtraction and pairing domain.',
    'Coefficientwise convergence alone leaves the sign of the quadratic form undetermined.',
    'Control the quadratic form on the declared physical domain or exhibit a negative direction there.',
    ['geometric-quantization','operator-order','perturbation']],
  ['spherical-brst',/negative-similarity equation has a real flat parameter/i,
    'negative-selection','Selection on the negative similarity branch',
    'Which finite-radius condition, if any, selects the real flat parameter at the small-variable endpoint?',
    'The de Sitter saddle fixes a local phase portrait.',
    'Preserve the sign of the similarity variable and the claimed expansion order.',
    'Power-series data cannot distinguish solutions differing by a flat term.',
    'Prove a matching estimate between the finite-radius solution and the candidate branch, including the beyond-all-orders coefficient.',
    ['uniqueness','approximation','geometric-invariants']],
  ['spherical-brst',/estimate uniform into the similarity endpoint/i,
    'endpoint','Uniform control at the similarity endpoint',
    'Bound the error in the leading-logarithm description as the endpoint is approached.',
    'The fixed-variable expansion and the real similarity profile address distinct limits.',
    'Track the actual scaling of radius and similarity variable.',
    'An error estimate at fixed similarity variable can diverge in the endpoint limit.',
    'Derive a remainder estimate uniform along the physical approach to the endpoint.',
    ['approximation','geometric-invariants','sensitivity']],
  ['quantum-source-completions',/improved relaxed profile/i,
    'mixed-profile','Can the improved qutrit rank bound be attained?',
    'Realise the mixed profile (19, 23) or its reverse, or improve the obstruction.',
    'The text rules out (19, 22) and gives a source with one additional faithful effect.',
    'Preserve the stationary instrument, positivity and complete-history contract.',
    'A feasible list of integer ranks alone need not lift to a compatible instrument.',
    'Construct positive operators with the required supports and all-word output law, or prove that a joint constraint forbids them.',
    ['operator-order','quantum-measurement','finite-histories','resource-bounds']],
  ['feedback-and-local-readout',/larger-horizon robust optimum/i,
    'robust-horizon','Robust readout beyond two copies',
    'Find the larger-horizon robust optimum without fixing a repeated angle.',
    'The paper removes the repeated-angle restriction for one and two copies.',
    'Retain the allowed feedback information and the declared nuisance model.',
    'An optimum over a repeated-angle family leaves the unrestricted policy class untested.',
    'Derive a valid lower bound for the full policy class and exhibit a matching strategy.',
    ['optimisation','minimal-observation','resource-bounds']],
  ['sustained-carriers',/parameters outside the strict sufficient regime/i,
    'stability-endpoint','Attraction beyond the strict margin',
    'Which constant-input stability conclusions survive at equality in the strict sufficient condition?',
    'The sustained-carrier result proves attraction with a positive margin.',
    'Keep the same complete amplitude and memory dynamics and finite incidence network.',
    'A positive lower Hessian bound degenerates at the endpoint.',
    'Use strict convexity and a complete-state invariance argument, or construct a nonconvergent trajectory.',
    ['stability','uniqueness','sensitivity']],
  ['sustained-carriers',/Time-varying drive needs/i,
    'time-dependent','Time-dependent drive with finite supply',
    'Control the amplitude and memory dynamics when loading varies with time and the reservoir can deplete.',
    'Constant loading permits a tilted energy.',
    'Specify a supply state, depletion law and allowed input variation.',
    'The derivative of a time-dependent tilt includes extra work terms.',
    'Construct a coercive storage functional with a bound on net injected energy and its time dependence.',
    ['stability','conservation','hidden-dynamics']],
  ['slow-passage',/no certified chart radius/i,
    'chart-radius','Explicit finite-rate passage bounds',
    'Find a quantitative chart radius with explicit error constants for the complete source.',
    'Two numerical levels support the leading prediction under the stated controls.',
    'Bound both the chart error and the exit event at finite rate.',
    'A fitted log slope leaves the neighbourhood and the constants uncertified.',
    'Control higher-order terms on a common neighbourhood and derive a finite-rate enclosure.',
    ['approximation','sensitivity','perturbation']],
  ['transport-projective',/open problem is to select the raw law/i,
    'law-selection','Select the dynamics before choosing a readout',
    'Identify a source principle that selects the quadratic spin-two and total-current construction.',
    'The chosen physical starting law gives exact recovery.',
    'Keep the native admission criteria and test the explicit competing actions.',
    'An Einstein readout imposed at the start would presuppose the target.',
    'Separate the candidate law from every competitor by a source condition independent of the desired readout.',
    ['identifiability','rigidity','geometric-invariants']],
  ['second-order-boundary-balls',/finite-norm preparations/i,
    'state-family','Finite-norm boundary preparations',
    'Identify a boundary state family with controlled second variation for the gravitational tangents.',
    'The paper computes wedge responses and gives modes with different boundary behaviour.',
    'Require differentiable relative entropy and the second-order area and stress dictionary.',
    'Wedge falloff allows bulk growth. Bounded boundary behaviour alone allows spatial homogeneity.',
    'Provide normalisable localized preparations and control the second derivatives through the localisation limit.',
    ['perturbation','regularity','geometric-invariants']],
  ['ads4-boundary-ball-reconstruction',/signature-.*intersects|intersects the signature/i,
    'rank-gap','A finite pure versus semidefinite gap',
    'Can a strict finite gap first occur at dimension four?',
    'The low-dimensional dichotomy and the dimension count constrain a first example.',
    'Test real symmetric matrices of the required inertia in the affine fibre.',
    'Matching codimension does not guarantee intersection with the real signature component.',
    'Find a certified affine fibre missing the required component with finite relaxed bound, or establish real intersection for the relevant family.',
    ['kernel-obstructions','operator-order','optimisation','quotients']],
  ['monograph',/suppression from the raw vacuum density scale/i,
    'vacuum-suppression','From vacuum scale to gravitational response',
    'Account for the suppression between the raw vacuum scale and the effective gravitational density.',
    'The monograph states the pressure target and its connection to R6.',
    'Keep bare and gravitating quantities distinct and use one normalization.',
    'Matching the observed magnitude alone would fit the target by construction.',
    'Supply a source or readout mechanism that fixes or bounds the suppression independently.',
    ['reconstruction','resource-bounds']],
  ['monograph',/deposition extension remains unresolved/i,
    'deposit','No-signalling after record deposition',
    'Extend the selected-outcome no-signalling claim to deposited records.',
    'The text specifies a deposition test at (6.21).',
    'Include all no-click and deposition-failure outcomes.',
    'Postselection can change a marginal even when selected instrument outputs obey the desired condition.',
    'Prove the deposition marginal identity on the complete outcome space or give a failing deposition channel.',
    ['quantum-measurement','information-loss','finite-histories']],
  ['problem-universal-spectral-fingerprint',/universal spectral signature/i,
    'spectral-identification','Discriminating a spectral signature',
    'Specify which class of admissible structures a proposed spectral signature distinguishes.',
    'The research registry treats universality as exploratory.',
    'Specify the equivalence group, available statistics and calibration scales.',
    'Distinct spectra can share pooled statistics. Even a spectrum without eigenvectors can fail to identify a generator.',
    'Prove separation on the nominated class, or exhibit a collision outside the declared equivalence.',
    ['spectral-analysis','identifiability','spectral-reconstruction']],
  ['problem-quantum-gravity',/genuine nonclosure/i,
    'projection-test','Which quantum-gravitational variables must be retained?',
    'Distinguish loss under a readout from a genuine obstruction to autonomous evolution.',
    'The programme poses a comparison between source and projected evolution.',
    'Specify the physical sector, gauge quotient, observation and admissible time evolution.',
    'A closure test on a linearized bounded generator can miss domain or nonlinear obstructions.',
    'Test the projected kernel under the physical evolution and give an explicit domain for the descended generator.',
    ['nonclosure','kernel-obstructions','geometric-quantization']],
  ['problem-mathematical-foundations',/category-theoretic/i,
    'foundation','Categorical scope of completion',
    'Determine which completion properties depend on the chosen category of maps.',
    'The registry identifies closure, admissibility and completion as targets.',
    'State precisely which maps preserve the readout and each target.',
    'A terminal object among linear extensions need not solve an ordered or nonlinear problem.',
    'Construct the comparison functor and prove which universal properties it preserves.',
    ['quotients','minimality','descent']],
  ['problem-arrow-of-time',/thermodynamic arrow of time/i,
    'time-direction','Time reversal after observation',
    'Determine which observable histories could witness an arrow of time.',
    'The programme points to a coarse-grained statistical-mechanics instance.',
    'Specify the stationary ensemble, time reversal and record schedule.',
    'A scalar equilibrium autocovariance alone does not test the complete joint law.',
    'Exhibit an observable asymmetry under the declared reversal or prove that every admissible schedule is symmetric.',
    ['finite-histories','information-loss','symmetry']],
]
export function problemRecords(records,work) {
  const tasks=work?listedProblems(work):[]
  const available=[...records.filter(r=>r.kind==='problem'||
    r.paper==='sounding-the-source'&&r.kind==='limitation'&&r.scope==='source-passage'),...tasks]
  for (const [paper,test,key,title,objective,partial,constraints,failure,required,structures] of [...problems,...listedTasks]) {
    const source=available.find(r=>r.paper===paper && r.origin==='source-question' && test.test(normalize(r.text))) ??
      available.find(r=>r.paper===paper && test.test(r.text))
    if (!source) continue
    const {version,domain,section,url,offset,page,publicationStatus}=source
    tasks.push({id:paper+':ingredient:'+key,kind:'ingredient',parent:source.id,
      paper,version,domain,section,url,offset,page,publicationStatus,
      status:'proposed',origin:'editorial-analysis',review:'unreviewed',
      title,text:required,structures,
      researchQuestion:{key,objective,partial,constraints,failure,required,
        scope:source.kind==='limitation'?'Proposed extension of a stated limitation. This question is editorial and needs author review.':'Editorial analysis of the linked passage. Current resolution status requires review.'},
    })
  }
  return tasks
}


// Preserve the author’s own numbered questions alongside passage matches.
// Offsets and page anchors refer to the same normalized text as the corpus.
// These questions are unnumbered. Preserve each source passage separately
// from the editorial decomposition above, including page and block links.
const questionPassages = [
  ['heat-ratio-law','section-12','order-summary','Do two summary numbers fix the order?',/A remaining arithmetic question is whether the two numbers[\s\S]*?uses the prime support and terminal ranks as additional data\./],
  ['heat-ratio-law','section-12','uniform-displacement','Largest movement compatible with the group type',/What is the largest uniform displacement[\s\S]*?separate treatment\./],
  ['heat-ratio-law','section-12','strict-schedules','Two strict schedules with one complete law',/For strictly increasing schedules, the order[\s\S]*?falls short of such an equality\./],
  ['reflective-mathematics','section-6-9','integral-error','The unrestricted integral endpoint',/Does every integral error at[\s\S]*?For general \$a\$ this remains open\./],
  ['reflective-mathematics','section-13-6','order-summary','Do the common denominator and extreme mass fix the order?',/Whether \$\(q,h\)\$ always determines group order remains open\.[\s\S]*?exclusive parts\./],
  ['reflective-mathematics','section-13-13','strict-presentations','Two distinct strict presentations',/The open question is whether a complete product[\s\S]*?such a pair\./],
  ['reflective-mathematics','section-14-7','displacement-order','Asymptotic order of the recovery radius',/The asymptotic order of \$D_\{B\}\$ is open[\s\S]*?transported laws\./],
  ['reflective-mathematics','section-46-12','comparison-depth','General comparison depth',/General comparison depth\.[\s\S]*?known periods also remain undetermined\./],
  ['reflective-mathematics','section-46-12','relational-hypotheses','Smaller relational hypotheses',/Smaller relational hypotheses\.[\s\S]*?condition is imposed\./],
  ['reflective-mathematics','section-46-12','integral-realization','Integral realisation and common origins',/Integral realization and common origins\.[\s\S]*?calibrated problem only\./],
  ['reflective-mathematics','section-46-12','stability','Stability of incidence and action returns',/Stability\. Determine[\s\S]*?remain different requirements\./],
  ['reflective-mathematics','section-46-12','weaker-system','A weaker starting system for the two templates',/Whether a substantially weaker starting system[\s\S]*?in that example\./],
  ['two-geometries','section-6','pair-zero','Possible vanishing of a single pair mode',/This argument does not decide whether a single pair mode can vanish for distinct prime logarithms\./],
  ['two-geometries','section-8','quotient-powers','Uniform range on the full residue quotient',/The all-four character also explains why the restriction on powers[\s\S]{0,380}?optimal uniform range[\s\S]{0,90}?a separate question\./],
  ['sequence-fields','section-15','cap-sign','Tangent cap signs',/The degree and separation problems[\s\S]*?without a prior rank hypothesis\./],
  ['sequence-fields','section-15','residual','Residual rank',/The relative argument of Theorem 13\.9[\s\S]*?observed values\./],
  ['sequence-fields','section-15','reductions','From determinant defects to full reductions',/The comparison of determinant lines[\s\S]*?the two integral structures\./],
  ['fixed-prime','section-14','retention','What forces uniform retention?',/What intrinsic structural law[\s\S]*?deeper question\./],
  ['fixed-prime','section-6','every-object','An arbitrary choice of arithmetic object',/Whether every object satisfying[\s\S]*?remains open\./],
  ['fixed-prime','section-10','masks','Elementary masks on unbounded presentations',/For unbounded presentations[\s\S]*?individual elementary mask\./],
  ['fixed-prime','section-2','constant','Best general small-gap constant',/The example determines[\s\S]*?best general constant undetermined\./],
  ['common-integral-images','appendix-f','stabilized-core-ternary','Stabilized core versus matched ternary witness',/Because an infinite schedule[\s\S]*?matched ternary experiment remains open\./],
  ['common-integral-images','section-21','period-comparison-motion','Marked-period comparison versus uniform motion',/The scalar end of the marked extension[\s\S]*?period comparison alone has not proved it\./],
  ['common-arithmetic-integers','section-40','existence-from-geometry','Existence from geometry',/Existence from geometry\.[\s\S]*?leave the question for the full class open\./],
  ['common-arithmetic-integers','section-40','motion-from-base','Motion from a base',/Motion from a base\.[\s\S]*?uses an imported theorem\./],
  ['common-arithmetic-integers','section-40','recognition','Recognition of simultaneous local laws and enrichments',/Recognition\.[\s\S]*?incidence and modification data\./],
]
function listedProblems(p) {
  const out=[]
  for(const [paper,chapter,slug,title,test] of questionPassages){
    if(p.id!==paper)continue
    const s=p.sections?.find(c=>c.id===chapter)
    if(!s)continue
    const match=test.exec(s.text)
    if(!match||match[0].length>1800)continue
    const offset=match.index
    const text=match[0]
    const a=s.anchors?.findLast(x=>x.offset<=offset)
    out.push({id:p.id+':problem:'+slug,kind:'problem',title,text,
      url:a?s.url.split('#')[0]+'#'+a.id:s.url,
      paper:p.id,version:p.version??p.doi??null,section:s.id,offset,page:a?.page??s.page??null,domain:p.domain,
      publicationStatus:p.status,status:'extracted',review:'unreviewed',origin:'source-question',
      scope:'Question in the cited edition. Check later results for partial or complete answers.',
      structures:classify(text)})
  }
  for(const s of p.sections??[]) {
    let list=[]
    let end=s.text.length
    if(p.id==='observable-completion' && s.id==='section-10') {
      const labels={
        1:'Unbounded semigroups and finite-rank observations',
        2:'Infinite-dimensional closure of the positive cone',
        3:'Sharp finite-time leakage bounds',
        4:'Deciding exact positive-cone realisability',
        5:'Open instrument and control problems',
        a:'Single-word and dephased pooled exponents, and a symplectic spectral gap',
        b:'Non-perturbative passive coherent readout and dimension scaling',
        c:'Memory, uncalibrated acceptance, perturbed readout and finite samples',
        d:'Minimal transitive subgroups for multipartite control',
      }
      for(const m of s.text.matchAll(/^(?:OP(\d+)\.|\(([a-d])\) )/gm)){
        if(!m[1] && !list.some(x=>x.number==='OP5'))continue
        const number='OP'+(m[1]??'5'+m[2])
        list.push({offset:m.index,number,title:number+' · '+(labels[m[1]??m[2]]??'Open question')})
      }
    } else if(p.id==='faraday' && s.id==='section-9') {
      const start=s.text.indexOf('9.2 Open problems')
      if(start<0)continue
      const stop=s.text.slice(start).search(/^#{1,6} 9\.3 /m)
      if(stop>=0)end=start+stop
      const headings=[
        [/^• Higher-order composition/m,'composition','Higher-order composition at finite coupling'],
        [/^• Fourth-order KG-Stokes/m,'multi-patch','Fourth-order deformation and multi-patch evolution'],
        [/^• Higher-loop/m,'global','Higher loops and global target geometry'],
      ]
      for(const [test,number,title] of headings){
        const m=s.text.slice(start,end).match(test)
        if(m)list.push({offset:start+m.index,number,title})
      }
    }
    for(const [i,{offset,number,title}] of list.entries()){
      const text=s.text.slice(offset,list[i+1]?.offset??end).trim()
      const a=s.anchors?.findLast(x=>x.offset<=offset)
      const url=a?s.url.split('#')[0]+'#'+a.id:s.url
      out.push({id:p.id+':problem:'+number,kind:'problem',number,title,text,url,
        paper:p.id,version:p.version??p.doi??null,section:s.id,offset,page:a?.page??s.page??null,domain:p.domain,
        publicationStatus:p.status,status:'extracted',review:'unreviewed',origin:'numbered-source-question',
        scope:'Open in the cited edition. Verify subsequent work before assuming it remains open.',
        structures:classify(text)})
    }
  }
  return out
}
const listedTasks = [
  ['observable-completion',/^OP1\./,'power-resolvent','Generation without quasi-contractivity',
    'Does the compressed resolvent generate a semigroup for an unbounded non-quasi-contractive generator with finite-rank readout?',
    'The resolvent identity at large parameter and the dissipative-shift case are treated in Theorem 3.3.',
    'Allow the resolved space to lie outside the generator domain.',
    'A bound on one resolvent need not supply the required uniform bound over its powers.',
    'Prove the Hille–Yosida power estimates for the compressed operator or construct a rank-one failure.',
    ['hidden-dynamics','nonclosure','stability']],
  ['observable-completion',/^OP2\./,'measure-cone','Closed positivity in a measure quotient',
    'When is the image of the positive measure cone norm-closed, and when do the two weak-star descriptions of the effect cone agree?',
    'Theorem 6.1 proves a finite-dimensional criterion.',
    'Identify the pairing and topologies on bounded functions, measures and the quotient.',
    'A converging sequence of quotient classes need not come with compact positive lifts.',
    'Characterise when a norm limit has a positive lift and prove both directions of the weak-star cone identity.',
    ['quotients','operator-order','duality','compactness']],
  ['observable-completion',/^OP3\./,'finite-leakage','Optimal finite-time leakage',
    'Determine the sharp bounded envelope for the finite-time splitting and transfer inequalities.',
    'Theorem 4.3 characterises first-order saturation as time tends to zero.',
    'Separate rank-one projection, higher rank and non-normal evolution.',
    'First-order agreement with a sine does not establish an optimal finite-time inequality.',
    'Bound the rotating off-diagonal block globally and exhibit an extremiser in each admissible rank class.',
    ['operator-order','spectral-analysis','perturbation']],
  ['observable-completion',/^OP4\./,'all-word-decision','Deciding the all-word cone condition',
    'Determine whether exact positive-cone realisability is decidable for the given rational finite models.',
    'Theorems 6.1 and 6.7 translate the question into effect-cone closure or approximation of rank-one projectors.',
    'Retain exact rational input and quantify over all words.',
    'Finite input data still generate infinitely many effects.',
    'Give a terminating cone-comparison procedure with a proof of correctness or reduce a known undecidable problem to the stated decision problem.',
    ['operator-order','finite-histories','quantum-measurement']],
  ['observable-completion',/^\(a\) Closing the remaining/,'symplectic-gap','A certified spectral gap inside Sp(2)',
    'Construct a control alphabet in the proper symplectic subgroup with a fully explicit gap.',
    'The paper provides constants for special unitary groups and identifies a transitive proper subgroup.',
    'Keep the alphabet inside Sp(2) and state the representation and averaging convention.',
    'A gap for a larger group does not by itself control a subgroup average.',
    'Prove a numerical lower bound for the chosen subgroup alphabet without hidden constants.',
    ['symmetry','spectral-analysis','representation']],
  ['observable-completion',/^\(b\) Full-/,'full-noise','Passive measurement outside the contraction region',
    'Extend the sharp coherent passive estimate across the full stated open parameter square.',
    'Theorems 8.36, 8.41 and 8.46 cover a joint contraction region.',
    'Keep dimension fixed and control both Sobolev and transverse evolution.',
    'Large numerical trajectories do not give a uniform contraction proof.',
    'Replace the small-strength bounds with non-perturbative estimates uniform in the required directions.',
    ['quantum-measurement','sensitivity','regularity']],
  ['observable-completion',/^\(c\) Quantum system/,'persistent-memory','Persistent environment under pooled readout',
    'Extend the robustness calculation to controls with persistent quantum memory.',
    'Theorem 8.50 establishes robustness in the stated memoryless setting.',
    'Track the joint system and environment at every step and retain the same acceptance model.',
    'Memory breaks the single-system recursion (8.194).',
    'Construct a closed recursion on an enlarged state with a controlled error throughout the protocol.',
    ['hidden-dynamics','quantum-measurement','finite-histories']],
  ['observable-completion',/^\(d\) Multipartite/,'transitive-control','Minimal multipartite control',
    'Find a minimal local and two-body Pauli architecture giving the required symplectic transitivity.',
    'Theorem 7.4 addresses the four-dimensional case.',
    'Use the n-qubit factorisation and the specified local and two-body controls.',
    'Group classification alone does not provide an allowed minimal generating set.',
    'Give an allowed generating family, prove transitivity and certify a lower bound on its size.',
    ['symmetry','representation','minimality']],
  ['faraday',/^• Higher-order composition/,'finite-coupling','A uniform remainder for two interaction insertions',
    'What control permits the cutoff to grow at finite coupling?',
    'Theorem 8 removes the cutoff on a first variation taken with the packet fixed.',
    'Retain the physical sector, cutoff prescription, clock and detector pairing.',
    'At fourth order, intermediate levels can re-enter the observed sector through a second insertion.',
    'Bound the level sum for the two-insertion term and the remaining contributions uniformly in the proposed limit.',
    ['geometric-quantization','perturbation','approximation']],
]

