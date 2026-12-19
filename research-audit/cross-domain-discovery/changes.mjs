// Compare the live worktree against the private recovery copy, never HEAD alone.
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const backup=process.argv[2]
if(!backup)throw Error('Pass directory with before.json and status.txt')
const read=name=>fs.readFileSync(path.join(backup,name))
const hash=buf=>createHash('sha256').update(buf).digest('hex')
const before=JSON.parse(read('before.json'))
const statuses=new Map(read('status.txt').toString().trimEnd().split(/\r?\n/).map(line=>[line.slice(3),line.slice(0,2)]))
const out='research-audit/cross-domain-discovery/FILE_CHANGES.json'
const changes=[]
const group=name=>name.startsWith('public/research-data/')?'derived (ignored)':name.startsWith('tmp/')?'cache (ignored)':
 name.startsWith('research-audit/cross-domain-discovery/')?'task audit':name.startsWith('research-audit/')?'research ledger':
 name.endsWith('.md')?'guidance':'implementation'
let unchanged=0
function visit(dir=''){
 for(const x of fs.readdirSync(dir||'.',{withFileTypes:true})){
  const file=dir+x.name
  if(['.git','node_modules','.next',out].includes(file))continue
  if(x.isDirectory()){visit(file+'/');continue}
  if(!x.isFile())throw Error('Inspect non-file '+file)
  if(!(file.startsWith('tmp/research-cache/')&&!before[file])){
   const sha=hash(fs.readFileSync(file))
   if(sha===before[file])unchanged++
   else changes.push({file,group:group(file),baselineGit:statuses.get(file)||null,prior:before[file]??null,sha256:sha})
  }else changes.push({file,group:group(file),prior:null,sha256:hash(fs.readFileSync(file))})
  delete before[file]
 }
}
visit()
for(const [file,prior] of Object.entries(before))
 changes.push({file,group:group(file),baselineGit:statuses.get(file)||null,prior,sha256:null})
const totals=Object.fromEntries(Object.entries(Object.groupBy(changes,x=>x.group)).map(([k,a])=>
 [k,{added:a.filter(x=>!x.prior).length,modified:a.filter(x=>x.prior&&x.sha256).length,removed:a.filter(x=>!x.sha256).length}]))
const doc={method:'SHA-256 against verified private byte copy before this task. Excludes the Git database, dependencies, separate build outputs and this self-referencing report. Baseline Git is porcelain XY, ?? means previously untracked. A prior hash with null Git means tracked clean or ignored. Cache rows are disposable.',baseline:hash(read('before.json')),status:hash(read('status.txt')),unchanged,totals,changes}
fs.writeFileSync(out,JSON.stringify(doc,null,1)+'\n')
console.log({unchanged,totals})

