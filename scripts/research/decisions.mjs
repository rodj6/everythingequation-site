/**
 * A decision belongs to one reading of one proposal. Never attach it to a
 * different reading just because an ID survived a manuscript revision.
 * This module can also print current evidence without reading old exports.
 */
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'

const terminal=new Set(['rejected','disproved','conjectural'])
const keys=['status','reviewer','date','reason','references','evidenceDigest']
const plain=x=>x!==null && typeof x==='object' && !Array.isArray(x)
const named=x=>typeof x==='string' && x.trim().length>0
const only=(row,fields)=>plain(row)&&Object.keys(row).every(x=>fields.includes(x))
function ordered(value){
  if(Array.isArray(value))return value.map(ordered)
  if(plain(value))return Object.fromEntries(Object.keys(value).sort().map(k=>[k,ordered(value[k])]))
  return value
}

// Commit to the proposed reasoning and its ordered, versioned evidence.
// Disposition and reviewer details must not alter the question itself.
export function candidateDigest(candidate){
  const {history,review,status,...question}=candidate
  return createHash('sha256').update(JSON.stringify(ordered(question))).digest('hex')
}
function checkReview(entry,proposal,previous){
  const id=proposal.id
  if(!only(entry,keys)||!keys.every(k=>Object.hasOwn(entry,k)) ||
     !(terminal.has(entry.status) || entry.status==='reopened') ||
     !named(entry.reviewer)||!named(entry.reason) ||
     !/^[0-9a-f]{64}$/.test(entry.evidenceDigest) ||
     !named(entry.date)||!/^\d{4}-\d\d-\d\d$/.test(entry.date) ||
     !Number.isFinite(Date.parse(entry.date))||
     new Date(entry.date).toISOString().slice(0,10)!==entry.date ||
     !Array.isArray(entry.references)||!entry.references.length ||
     !entry.references.every(named)||new Set(entry.references).size!==entry.references.length){
    throw Error('Invalid decision history for '+id)
  }
  if(previous && previous.date>entry.date)throw Error('Decisions out of sequence for '+id)
  if(entry.status==='reopened' && !terminal.has(previous?.status))throw Error('No prior disposition to reopen for '+id)
  if([entry.reason,entry.reviewer,...entry.references].some(s=>/(?:[a-z]:\\Users\\|\/home\/[^/ ]+\/|BEGIN (?:RSA |EC )?PRIVATE KEY|START_HERE_AI\.md|AGENTS\.md|\.env\.local)/i.test(s))){
    throw Error('Private review material for '+id)
  }
}

export function applyDecisions(candidates,decisions){
  if(!Array.isArray(candidates)||!Array.isArray(decisions))throw Error('Expected arrays of candidates and decisions')
  const lookup=new Map()
  for(const c of candidates){
    if(!named(c?.id)||c.status!=='proposed'||!Array.isArray(c.sources)||!c.sources.length||
       !named(c.target)||!Array.isArray(c.evidence)||
       ![...c.sources,c.target].every(id=>c.evidence.some(pin=>pin.id===id&&named(pin.digest)))){
      throw Error('Expected proposed candidate with source evidence')
    }
    if(lookup.has(c.id))throw Error('Duplicate candidate '+c.id)
    lookup.set(c.id,c)
  }
  const reviews=new Map()
  for(const d of decisions){
    if(!only(d,['id','history'])||!named(d.id)||!Array.isArray(d.history)||!d.history.length){
      throw Error('Expected a decision ID and nonempty history')
    }
    if(reviews.has(d.id))throw Error('Duplicate decision '+d.id)
    const candidate=lookup.get(d.id)
    if(!candidate)throw Error('Missing candidate '+d.id+'. Review removal or renumbering before archiving its decisions.')
    for(const [i,entry] of d.history.entries())checkReview(entry,candidate,d.history[i-1])
    const latest=d.history.at(-1)
    if(latest.evidenceDigest!==candidateDigest(candidate)){
      throw Error('Stale decision '+d.id+'. Recheck the sources and append a new review.')
    }
    const endpoints=new Set([...candidate.sources,candidate.target])
    if(!latest.references.every(id=>endpoints.has(id)))throw Error('Unknown decision reference for '+d.id)
    reviews.set(d.id,d.history)
  }
  const active=[],retired=[]
  for(const c of candidates){
    const history=reviews.get(c.id)
    if(!history){active.push(c);continue}
    const latest=history.at(-1),closed=terminal.has(latest.status)
    const result={...c,status:closed?latest.status:'proposed',
      review:closed?'reviewed disposition':'reopened for review',
      history:[...(c.history??[]),...history]}
    ;(closed?retired:active).push(result)
  }
  return {active,retired}
}

// Read-only inspection includes changed evidence even if the normal build
// stops on a stale decision or the public queue already excludes this ID.
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,id,...extra]=process.argv.slice(2)
  if(mode!=='--show'||!id||extra.length)throw Error('Usage: node scripts/research/decisions.mjs --show DISCOVERY_ID')
  const {sources}=await import('./sources.mjs')
  const {editions}=await import('./editions.mjs')
  const {extract}=await import('./records.mjs')
  const {discover}=await import('./discovery.mjs')
  const notes=JSON.parse(readFileSync('content/research-editions/annotations.json','utf8'))
  const records=[...editions(),...sources()].flatMap(work=>extract(work,notes))
  const candidate=discover(records).find(c=>c.id===id)
  if(!candidate)throw Error('Missing candidate. Check revised, withdrawn or renumbered records.')
  const endpoints=new Set([...candidate.sources,candidate.target])
  const evidence=records.filter(r=>endpoints.has(r.id)).map(({id,url,page,text,version})=>({id,url,page,text,version}))
  console.log(JSON.stringify({candidate,evidence,evidenceDigest:candidateDigest(candidate)},null,2))
}

