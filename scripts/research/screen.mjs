// Private review queue. A hit is a suggestion to inspect both passages.
// No observation here can supply a premise or enter a public dataset.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const families=[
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

