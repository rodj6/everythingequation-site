// Private review queue. A hit is a suggestion to inspect both passages.
// No observation here can supply a premise or enter a public dataset.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const families=[
 ['linear histories and resets',/reachable and observable (?:linear )?(?:part|realization)|word[- ]equivalence test|linear records.{0,270}endomorphisms/,
  /retains unmodeled memory|retained and reset experiments|persistent quantum (?:environment|memory)|compose reduced maps|predictive quotient|all allowed words|initial (?:law|distribution).{0,120}(?:word probabilities|visible histories)/,
  'Use joint probabilities on a common alphabet, including failures. Check the initial vector and whether extra memory is bounded before transferring a finite test.'],
 ['finite tomography and stability',/recovering a hermitian expectation|stable observability of a linear functional|finite accuracy on a compact source|certificate for a given schedule/,
  /finite-resolution (?:sign detector|instrument)|smallest singular value.{0,160}history effects|observable spaces at every depth|sampled positions|a uniform depth bound on finite input spaces/,
  'Specify which effects are controlled and which states can be prepared. Separate exact span, numerical conditioning and a physical postmeasurement energy bound.'],
 ['resources at a fixed interface',/finite responses and sharp forecasts|common acceptable value|fibre radii|descent on attained reports|fiber-descent theorem/,
  /distinguish interrupted channels|tested-state guarantee|five-time binary observation|sharp forecasts|width and an unused observation|unknown (?:upper )?bound on the number of messages/,
  'Name the attained report and target. Keep empty fibres, singleton forecasts and lower bounds on a resource distinct. Compare unused extensions of the same device.'],
 ['one-time laws and intervention',/two readings.{0,115}(?:l[üu]ders|rank.one|ray)|when forgetting loses information|pairs, histories and pure preparations|predictive quotient and autonomous rival/,
  /joint law.{0,70}(?:different inverse|separate|later|pairs)|two separate averaged histograms|histories of length three|retained and reset experiments|arbitrary histories of the device/,
  'Check if one specimen supplies a joint record or repeated preparations supply marginal laws. Discarding a recorded answer need not undo the state change.'],
 ['strict schedule collisions',/two recoverable schedule classes|an unrestricted number of primes|strictly increasing list.{0,170}energies added across primes/,
  /(?:strict schedules?|strict presentations?).{0,230}(?:same|complete|agree)|complete product.{0,140}(?:strict|presentations)/,
  'Check the comparison after a common injective specialization, all multiplicities and the sampling rule. Look for distinct factorizations of one product.'],
 ['tails and separation of whole laws',/displacement and exceptional mass|correction on overlapping intervals|uniform mass tolerance|matched-site displacement/,
  /uniform displacement.{0,110}(?:group|type)|displacement compatible with type identification|asymptotic order of .{0,65}is open|largest movement compatible with the group type/,
  'Choose the units, minimum increment and order bound. Separate mass error at exact locations from a bound on transport distance.'],
 ['atom removal',/two separate averaged histograms|minimal realization from moments|two windows at a regular end|smooth finite mixtures|independent finite populations/,
  /first remaining atom|two separate averaged histograms|transform.{0,160}monotone.{0,75}averaging windows/,
  'Identify the two measured transforms and any finite support assumption. Rank truncation or peeling can lose its starting point on a continuous law.'],
 ['isolated character cancellation',/indices on a full sign orbit|zero pair modes cannot|the remaining pair signs/,
  /single pair mode|vanishing pair with distinct prime|the remaining pair signs|indices on a full sign orbit/,
  'Use the corrected coefficient and a prescribed arithmetic chamber. A lower bound on total rank can permit isolated zero modes.'],
 ['visible directions and invisible units',/finite defect and rank|range of the returns|linear memory with reset|finite arithmetic.spectral correspondence/,
  /number of nonzero smith entries|finite defect and rank|the rank is in general undetermined|the minimum free state dimension/,
  'Compare precisely the Smith entries being counted. Separate zero depth, a zero matrix entry and rank already supplied to the observer.'],
 ['state cost and deterministic summaries',/predictive quotient and autonomous rival|canonical minimal completion|reachable and observable part|the separated quotient/,
  /sufficient deterministic history summary|linear memory with reset|canonical minimal completion|exact finite test of all-future equivalence/,
  'Distinguish the cardinality of a deterministic supplement from a dimension over a field or a ring. Check the allowed update operations and reset convention.'],
 ['support of parity summaries',/parity.summary rank|supported frequenc.{0,70}basis/,
  /even (?:subsets|sets).{0,150}(?:eigenbasis|fourier support)|strictly positive definite.{0,160}affinely independent/,
  'Use a complete Boolean domain, fix the output projection, and distinguish the support of the kernel from the support of its centred transform.'],
 ['centred logs of product responses',/binary chart identification|orthogonal projector.{0,85}row space.{0,45}hamming/,
  /largest weight.{0,90}sum of the others|(?:sign orbit|weighted hamming).{0,130}(?:positive power|tensor product|dominant)/,
  'Normalize each row. Is one binary chart valid for all positive rows and is the uniformly centred log rank full?'],
 ['common correlation matrix',/strictly positive definite.{0,240}affinely independent|sign orbit.{0,130}strictly positive definite/,
  /two angular factors|cent(?:red|ered) bivariate gaussian law|joint gaussian.{0,30}(?:correlation|signs)|laws for a schedule/,
  'Separate validity of each two-sign marginal, existence of one common Gaussian law and realizability in the stated experiment.'],
 ['unit slope probes',/prime[- ]power components.{0,280}(?:row|matrix)|(?:orbit|supplementary).{0,150}(?:maximum-overlap|minimum overlap)/,
  /globally isomorphic ordered|smallest enrichment of the arithmetic observations|attainability across primes|cross-prime dependence/,
  'Does an added comparison separate integral classes with equal local types? Name the extra reference, domain and observation menu.'],
 ['inertia of a quadratic form',/mobility-inertia correspondence|open (?:right|left).{0,75}(?:inertia|negative eigenvalues)/,
  /no isometric embedding|affinely independent euclidean|inertia of the logarithmic distance|least possible numbers of positive and negative axes/,
  'Apply the matrix lemma with fixed real symmetric form and positive symmetric part of the mobility. Check the constant mode separately.'],
 ['squared distances and costs',/euclidean families|euclidean space.{0,90}gram matrix.{0,100}rank|midpoint.{0,210}euclidean parallelogram/,
  /no isometric embedding|affinely independent euclidean|least possible numbers of positive and negative axes|all positive powers on a sign orbit/,
  'Distinguish a distance from a squared interval. Test zero-sum contrasts and identify when arbitrary Euclidean tags are allowed.'],
 ['faithful scales',/faithful reparametri[sz]ation|faithful reparameterization|fib(?:er|re)-descent theorem/,
  /supplementary fraction|maximum-overlap matrices|prime[- ]power components.{0,280}(?:row|matrix)/,
  'Fix the target and label equivalence. Separate an injective scale change on attained records from an additional measurement.'],
 ['fibre test',/constant on every fib(?:er|re)|fibre[- ]descent theorem|factor(?:s|ization) through (?:the )?(?:projection|quotient)/,
  /(?:record|observation|readout|core).{0,65}(?:determine|force|recover|suffice)|(?:decide|identify|recover|reconstruct|determine).{0,60}(?:from|using) (?:the |a )?(?:stabilized|observed|projected|visible)/,
  'Name the projection and target. Look for equal observations with unequal targets. Check measurability separately.'],
 ['word span versus order',/word[- ]equivalence test|every finite (?:output|action).{0,20}word.{0,90}stabilized space/,
  /(?:all[- ]word|word[- ]effect).{0,130}(?:cone|positiv)|cone[- ]comparison procedure/,
  'Write down the letter operators. Is the positive hull invariant, or only the linear span?'],
 ['conditional ranks',/(?:cumulative rank|probability integral transform).{0,90}(?:uniform|atomless)/,
  /(?:bounded signed density|kernel for changes of measure).{0,600}(?:conditional|\\mid|mean zero)/,
  'Fix the conditioning sigma-field. Is a nonconstant centred perturbation measurable in the permitted variable?'],
 ['finite positive moments',/minimal realization from moments|rank of (?:the )?(?:block )?hankel matrix/,
  /(?:order of identification|unnamed (?:labels|outcomes)).{0,400}(?:povm|coincidence|power sum)/,
  'At one fixed state form a positive atomic measure. Check the shift in indices, zeros, multiplicities and whether all states are required.'],
 ['local versus integral separation',/agree locally at every prime.{0,160}(?:globally isomorphic|integral isomorphism)/,
  /(?:global(?:ly)?|simultaneous).{0,30}(?:isomorph|integral class|common (?:witness|choice))|(?:recover|determine).{0,30}integral (?:class|isomorphism)/,
  'Compare labelled objects and scalars. Check whether local choices come from a single integral change of basis.'],
 ['pair probes',/(?:pairwise sum of distinct|polarization identity|polarisation identity).{0,230}(?:monomial|inner product|norm|quadratic)/,
  /minimal realization from moments|(?:recover|reconstruct).{0,70}(?:covariance|gram matrix)/,
  'Check access to the same columns in one basis. Include errors on diagonal and sum probes.'],
]
const current=r=>r.publicationStatus==='current'&&!['retired','rejected','stale','disproved','closed','resolved'].includes(r.status)
const statement=r=>['theorem','lemma','corollary','proposition','claim'].includes(r.kind)&&r.status==='extracted'
const text=r=>[r.title,r.researchQuestion?.objective,r.text].join(' ').normalize('NFKC').toLowerCase()
 .replace(/[\u00ad\u200b]/g,'').replace(/[‐‑–—]/g,'-').replace(/\s+/g,' ')
const digest=s=>createHash('sha256').update(s).digest('hex')
const pin=r=>({id:r.id,version:r.version,url:r.url,digest:digest(r.text)})
export function screen(records,works,decisions=[]){
 const pool=records.filter(r=>current(r)&&(statement(r)||['ingredient','problem','question'].includes(r.kind)&&r.origin!=='passage-match'))
   .sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0).map(r=>[r,text(r)])
 const same=(a,b)=>a.paper===b.paper||works.get(a.paper)?.workId&&works.get(a.paper).workId===works.get(b.paper)?.workId
 const closed=new Set(decisions.filter(e=>['rejected','conjectural','disproved'].includes(e.status))
   .flatMap(e=>e.sources.map(id=>id+'|'+e.target)))
 const queue=[]
 const body=r=>r.text.replace(/^[#*\s]*(?:Proposition|Theorem|Lemma|Corollary|Claim) [A-Z0-9.]+\s*/,'').replace(/\s+/g,' ')
 for(const [family,method,context,check] of families){
   const tools=pool.filter(([r,s])=>statement(r)&&method.test(s)&&!/(?:does not|cannot|fails to) (?:give|provide|establish|imply)/.test(s))
   const tasks=pool.filter(([,s])=>context.test(s))
   for(const [a] of tools)for(const [b] of tasks){
     if(same(a,b)||body(a)===body(b)||closed.has(a.id+'|'+b.id))continue
     queue.push({family,method:pin(a),context:pin(b),check})
   }
 }
 return queue
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const load=file=>fs.readFileSync('public/research-data/'+file,'utf8')
 const rows=file=>load(file+'.jsonl').trim().split('\n').filter(Boolean).map(JSON.parse)
 const manifest=JSON.parse(load('manifest.json'))
 const works=new Map(rows('papers').map(w=>[w.id,w]))
 const records=['results','ingredients','problems','questions'].flatMap(k=>manifest.counts[k]?rows(k):[])
 const decisions=rows('connections').filter(e=>e.id.startsWith('discovery-'))
 const queue=screen(records,works,decisions)
 const report=JSON.stringify({revision:manifest.revision,scope:'Possible reading pairs only. Order indicates method then context, never logical supply.',works:works.size,examined:records.length,queue},null,2)+'\n'
 const file='research-audit/structural-review.json'
 if(process.argv.includes('--check')){
   if(!fs.existsSync(file)||fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')!==report)
     throw Error('Missing or stale structural review. Run npm run research:update and inspect the private reading pairs.')
 }else fs.writeFileSync(file,report)
 console.log('Structural review:',works.size,'works,',records.length,'records screened,',queue.length,'pairs for inspection.')
}

