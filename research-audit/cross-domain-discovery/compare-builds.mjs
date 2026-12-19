// Verify the application inputs of the isolated builds against the working tree.
// Pass the older and current build roots. No tests, caches or private audit output
// enter the generated site through this comparison.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const [, , previous,current]=process.argv
assert(previous && current,'Pass the two production directories')
const groups=['src','public','content']
const hash=(dir,file)=>createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex')
function names(root){
 const files=[]
 function walk(base){
  for(const file of fs.readdirSync(path.join(root,base),{withFileTypes:true})){
   if(file.isDirectory()) walk(base+'/'+file.name)
   else if(file.isFile()) files.push(base+'/'+file.name)
   else throw Error('Unexpected entry '+file.name)
  }
 }
 groups.forEach(walk)
 for(const key of ['package.json','package-lock.json','tsconfig.json','next.config.mjs'])if(fs.existsSync(path.join(root,key)))files.push(key)
 return files.sort()
}
const files=names('.')
const report={compared:files.length,groups,releaseDifferences:[],earlierDifferences:[],inputs:null}
for(const root of [previous,current])assert.deepEqual(names(root),files)
const all=createHash('sha256')
for(const key of files){
 const live=hash('.',key), prior=hash(previous,key), built=hash(current,key)
 all.update(JSON.stringify([key,live])+'\n')
 if(live!==prior)report.earlierDifferences.push({key,prior,live})
 if(live!==built)report.releaseDifferences.push({key,built,live})
}
report.inputs=all.digest('hex')
console.log(report)
assert.deepEqual(report.releaseDifferences,[])
assert.deepEqual(report.earlierDifferences.map(r=>r.key),['src/app/consciousness/manifest.json/route.ts'])
fs.writeFileSync(new URL('build-inputs.json',import.meta.url),JSON.stringify(report,null,2)+'\n')
