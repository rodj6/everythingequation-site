// Evaluate against the corresponding checkout. Rank in the queue and by target.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import path from 'node:path'
const phase=process.argv[2]
assert.ok(['before','after'].includes(phase))
const {discover,traceRequirements}=await import(pathToFileURL(path.resolve('scripts/research/discovery.mjs')))
const read=p=>fs.readFileSync('public/research-data/'+p)
const data=JSON.parse(read('discoveries.json'))
const hash=x=>createHash('sha256').update(x).digest('hex')
const cases=[
 ['Signed degree to transgression','sequence-fields:theorem:11.1',['sequence-fields:theorem:10.1']],
 ['Projected observability versus moments','covariance-bounds:theorem:4.2',['observable-quotients-and-exact-projected-dynamics:proposition:7.7']],
 ['Can the stabilized record decide matched cuts?','common-integral-images:ingredient:stabilized-core-ternary',['source-readout-non-equivalence:theorem:4.2','common-integral-images:theorem:F.2','common-integral-images:theorem:13.1']],
 ['Local agreement versus decision risk','constituted-agency-2026:proposition:12.1',['integral-images:proposition:3.3','integral-images:theorem:4.1']],
 ['Finite word equality as preprocessing for order','observable-completion:ingredient:all-word-decision',['shadow-theory-and-consciousness:proposition:B.1']],
 ['Repeated Bell law in related treatments','quantum-measurement-monograph:lemma:4.2',['deterministic-pilot-medium:lemma:A.2'],'duplicate'],
 ['Repeated Bell law, second witness','quantum-measurement-monograph:lemma:4.2',['quantum-hybrid-bell-paths:lemma:7.2'],'duplicate'],
 ['Repeated Bell law in two articles','quantum-hybrid-bell-paths:lemma:7.2',['deterministic-pilot-medium:lemma:A.2'],'duplicate'],
 ['Do moments determine all POVMs?','unsharpness:theorem:7.1',['covariance-bounds:theorem:4.2'],'exclude'],
 ['One common geometry still needed','fixed-prime:theorem:3.3',['fixed-prime:theorem:2.2'],'partial'],
 ['Degree plus transgression','sequence-fields:corollary:H.4',['sequence-fields:theorem:10.1','sequence-fields:theorem:11.1'],'holdout'],
 ['Pair-sum probes and mixed PSD stability','covariance-bounds:theorem:4.2',['common-arithmetic-integers:theorem:A194.1','ads4-boundary-ball-reconstruction:theorem:5.1'],'holdout'],
 ['Collision powers as moments','covariance-bounds:theorem:4.2',['unsharpness:theorem:7.1'],'holdout'],
 ['Translated spectral separation','sequence-fields:proposition:H.3',['target-relative-necessity-of-completion:theorem:11.2','target-relative-necessity-of-completion:theorem:12.3'],'holdout'],
]
const examples=cases.map(([name,target,sources,kind='include'])=>{
 const hits=data.filter(d=>d.target===target)
 const match=d=>d.sources.length===sources.length&&sources.every(s=>d.sources.includes(s))
 const lead=hits.find(match)
 const pins=[...sources,target].map(id=>{
  const w=JSON.parse(read('work/'+id.split(':')[0]+'.json'))
  const part=w.parts[w.records.find(x=>x.id===id).part]
  const r=JSON.parse(fs.readFileSync('public'+part)).find(x=>x.id===id)
  return {id,url:r.url,version:r.version,sha256:hash(r.text)}
 })
 return {name,target,sources,kind,pins,id:lead?.id,globalRank:lead?data.indexOf(lead)+1:null,targetRank:lead?hits.indexOf(lead)+1:null,otherResults:hits.filter(x=>!match(x)).length,passed:['duplicate','exclude'].includes(kind)?!lead:!!lead&&(kind!=='partial'||lead.missing.length>0)}
})
const make=(id,kind,provides,requires=[],extra={})=>({id,paper:id,kind,title:id,text:'Study '+id,url:'/test/'+id,logic:{requires,provides},...extra})
const A=(extra={})=>make('A','theorem',['p'],[],extra)
const q=make('Q','problem',[],['p'])
const probes=[]
function probe(name,rows,want){
 let observed
 try{observed=traceRequirements(rows,'Q').chains.some(c=>c.steps.length&&!c.missing.length)}
 catch(e){if(!/not a result/.test(e.message))throw e;observed=false}
 probes.push({name,want,observed,passed:want===observed})
}
probe('base',[A(),q],true)
for(const status of ['provisional','superseded','stale','rejected','withdrawn','unresolved','proposed'])probe(status,[A({status}),q],false)
for(const kind of ['question','conjecture','assumption'])probe(kind,[A({kind}),q],false)
probe('missing side condition',[make('A','lemma',['p'],['r']),q],false)
probe('cycle',[make('A','lemma',['p'],['r']),make('B','lemma',['r'],['p']),q],false)
const pred=arg=>({predicate:'p',arguments:[arg]})
probe('two different witnesses',[make('A','lemma',[pred('x')]),make('Q','problem',[],[pred('y')])],false)
probe('a conditionally available chain',[make('A','lemma',['p'],['r']),make('B','lemma',['r']),q],true)
const words=discover([{...A(),logic:undefined,text:'A prime example of a photographic image.'},{...q,logic:undefined,text:'Do prime return lengths determine an integral image?'}])
probes.push({name:'prime and image homonyms',want:false,observed:!!words.length,passed:!words.length})
const report={sha256:hash(fs.readFileSync(new URL(import.meta.url))),revision:JSON.parse(read('manifest.json')).revision,bytes:read('discoveries.json').length,count:data.length,examples,probes,ids:data.map(d=>d.id)}
console.log(examples.map(x=>x.globalRank),probes.filter(x=>!x.passed))
fs.writeFileSync(new URL('benchmark-'+phase+'.json',import.meta.url),JSON.stringify(report,null,2)+'\n')

