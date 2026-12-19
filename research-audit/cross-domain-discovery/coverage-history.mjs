// Optional forensic replay, read only. Requires the actual three historical local copies.
import {readFileSync,existsSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {homedir} from 'node:os'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

const given=process.argv.slice(2)
const [a,b,c]=given.length?given:['EE-audit-080e3/site','EE-Observatory-1219/site','EE-Cross-1219/before'].map(x=>join(homedir(),x))
const rd='public/research-data/'
const editions='content/research-editions/'
const scripts='scripts/research/'
const read=file=>JSON.parse(readFileSync(file))
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const sha=file=>hash(readFileSync(file))
const lines=file=>readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(x=>JSON.parse(x))
const original=read(join(a,'../baseline.json'))
const checked=Object.keys(original).filter(k=>[rd,editions,scripts].some(p=>k.startsWith(p)))
for(const k of checked)assert.equal(sha(join(a,k)),original[k],k)

function inventory(inventory, left, right, early=false) {
  const checks={left:0,right:0,early:[]}
  for(const row of read(join(c,'research-audit',inventory)).changes) {
    const old=row.before??row.oldSHA256, now=row.after??row.newSHA256
    if(old){
      let f=join(left,row.path)
      if(early && sha(f)!==old){
        checks.early.push({path:row.path,siteHash:sha(f),earlyHash:old})
        f=join(left,'../early',row.path)
      }
      assert.equal(sha(f),old,row.path)
      checks.left++
    }
    if(now){
      assert.equal(sha(join(right,row.path)),now,row.path)
      checks.right++
    }
  }
  return checks
}
function snapshot(root){
  const data=join(root,rd), m=read(join(data,'manifest.json'))
  for(const [path,entry] of Object.entries(m.files)){
    const bytes=readFileSync(join(data,path))
    assert.equal(bytes.length,entry.bytes)
    assert.equal(hash(bytes),entry.sha256)
  }
  const lock=read(join(root,'research-audit/research-lock.json'))
  assert.equal(hash(JSON.stringify(lock)),m.revision)
  const papers=lines(join(data,'papers.jsonl')), connections=lines(join(data,'connections.jsonl')), candidates=lines(join(data,'discoveries.jsonl'))
  const annotations=read(join(root,editions,'annotations.json')), relationships=read(join(root,editions,'relationships.json'))
  const six={}
  let rows=0
  for(const p of papers){
    const w=read(join(root,'public',p.index))
    assert.equal(w.records.length,p.recordCount)
    rows+=w.records.length
    if(p.programme!=='/arithmetic')continue
    const records=w.parts.flatMap(u=>read(join(root,'public',u)))
    const touching=connections.filter(e=>e.sources.concat(e.target).some(id=>id.startsWith(p.id+':')))
    six[p.id]={records:records.length,chapters:w.chapters.length,
      indexedLabels:records.filter(r=>r.kind==='equation').reduce((s,r)=>s+(r.numbers??(r.number?[r.number]:[])).length,0),
      proofs:records.filter(r=>r.kind==='proof').length,proofEdges:touching.filter(e=>e.type==='proof-of').length,
      annotations:records.filter(r=>r.annotation).length,sourceReferences:touching.filter(e=>e.status==='source-reference').length,active:p.candidates}
  }
  const hashes={}
  for(const k of ['research-audit/research-lock.json',rd+'manifest.json',...['build','discovery','editions','records','sources','decisions'].map(x=>scripts+x+'.mjs'),
      ...['annotations','annotation-sources','relationships','decisions','catalog'].map(x=>editions+x+'.json'),
      'src/lib/machine.ts','src/app/discovery/page.tsx','src/app/discovery/explorer.tsx','src/app/arithmetic/observatory/guide.ts','content/atlas/research.yaml']){
    hashes[k]=existsSync(join(root,k))?sha(join(root,k)):null
  }
  const summary={revision:m.revision,hashes,works:papers.length,rows,connections:connections.length,active:candidates.length,
    translations:candidates.filter(c=>c.translation).length,resourcesExcludingManifest:Object.keys(m.files).length,readerChapters:papers.filter(i=>i.url.startsWith('/research/')).reduce((n,p)=>n+p.chapterCount,0),six}
  return {summary,collections:{papers,annotations,relationships,connections,candidates}}
}
function diff(u,v){
  const entries=r=>Array.isArray(r)?Object.fromEntries(r.map(i=>[i.id,i])):r
  return Object.fromEntries(Object.keys(u.collections).map(k=>{
    const a=entries(u.collections[k]),b=entries(v.collections[k])
    const added=Object.keys(b).filter(id=>!a[id])
    const removed=Object.keys(a).filter(id=>!b[id])
    const changed=Object.keys(a).filter(id=>b[id]&&JSON.stringify(a[id])!==JSON.stringify(b[id]))
    return [k,{before:Object.keys(a).length,after:Object.keys(b).length,added,removed,changed:Object.fromEntries(changed.map(id=>[id,Object.keys({...a[id],...b[id]}).filter(name=>JSON.stringify(a[id][name])!==JSON.stringify(b[id][name]))]))}]
  }))
}
const [intake,corrected,observatory]=[a,b,c].map(snapshot)
const history={
  note:'The copies identify states of files, not authors. Indexed labels at intake are record fields and can include spurious numbers. Comparison inventories omit self hashes.',
  initialHashesChecked:checked.length,
  correctionInventory:inventory('iv-vi/ARITHMETIC_FILE_CHANGES.json',a,b,true),
  observatoryInventory:inventory('arithmetic-observatory/ARITHMETIC_OBSERVATORY_FILE_CHANGES.json',b,c),
  intake:intake.summary, corrected:corrected.summary, observatory:observatory.summary,
  correctionDelta:diff(intake,corrected),observatoryDelta:diff(corrected,observatory)
}
assert.equal(corrected.summary.hashes[rd+'manifest.json'],observatory.summary.hashes[rd+'manifest.json'])
writeFileSync(new URL('coverage-history.json',import.meta.url),JSON.stringify(history,null,1)+'\n')
console.log(history.initialHashesChecked, history.correctionInventory, history.observatoryInventory)
for(const t of [intake,corrected,observatory])console.log(t.summary.revision,t.summary.works,t.summary.rows,t.summary.connections)
