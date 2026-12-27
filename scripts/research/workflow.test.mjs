import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import {extract,digest} from './records.mjs'

// The fixture has no path into the live catalogue. Copy the production pipeline
// into a fresh private directory and replace only its publication adapters.
test('isolated workflow preserves old identities and re-evaluates both directions on a new or revised publication',()=>{
 const parent=path.resolve('tmp')
 fs.mkdirSync(parent,{recursive:true})
 const dir=fs.mkdtempSync(path.join(parent,'research-fixture-'))
 const output='public/research-data/'
 const initial='content/research-editions/'
 function save(file,value){
  const target=path.join(dir,file)
  fs.mkdirSync(path.dirname(target),{recursive:true})
  fs.writeFileSync(target,typeof value==='string'?value:JSON.stringify(value))
 }
 const read=file=>JSON.parse(fs.readFileSync(path.join(dir,output,file)))
 function run(mode,expectedError){
  const result=spawnSync(process.execPath,['scripts/research/build.mjs',mode],{cwd:dir,encoding:'utf8'})
  if(expectedError){assert.notEqual(result.status,0);assert.match(result.stderr,expectedError)}
  else assert.equal(result.status,0,result.stderr)
  return result.stdout
 }
 const make=(id,kind,text)=>({id,version:'1',kind:'paper',title:id,status:'current',domain:id,url:'/work/'+id,
  sections:[{id:'one',url:'/work/'+id+'/one',title:'First chapter',text,blocks:[{id:kind+'-1',kind,number:'1',offset:0,text}]}]})
 const old=make('geometry','problem','Does the observed projection determine the original element?')
 const fresh=make('algebra','theorem','Suppose the kernel is trivial, then the map is injective.')
 const pin=(papers)=>{
  const notes={},pins={}
  for(const p of papers){
   const r=extract(p)[0]
   notes[r.id]={logic:r.kind==='problem'?{requires:['fixture:injective']}:{provides:['fixture:injective']}}
   pins[r.id]={url:r.url,version:r.version,digest:digest(r.text)}
  }
  save(initial+'annotations.json',notes)
  save(initial+'annotation-sources.json',pins)
 }
 try{
  for(const name of ['build','source-text','discovery','decisions','records','trails','transcript-evidence','argument-guide','reading-index','edition-links','edition-passages','reference-locations']){
   const file='scripts/research/'+name+'.mjs'
   save(file,fs.readFileSync(file,'utf8'))
  }
  save('scripts/research/comparisons.mjs','export const comparisons=[];export function checkedLocation(){}')
  save(initial+'bibliography.json',[])
  save(initial+'argument-locations.json',{})
  save(initial+'experiments.json',[])
  save(initial+'reference-locations.json',{mentions:[],printed:[],ambiguous:[]})
  save(initial+'record-aliases.json',[])
  save('src/app/arithmetic/observatory/guide.ts','export const guides=[]')
  save('src/app/arithmetic/observatory/views.json',{})
  save('scripts/research/editions.mjs','export function editions(){return []}')
  save('scripts/research/sources.mjs',"import fs from 'node:fs';export function sources(){return JSON.parse(fs.readFileSync('fixture.json'))}")
  save(initial+'decisions.json',[])
  save('fixture.json',[old]);pin([old])
  run('update')
  const before=read('work/geometry.json')
  assert.equal(before.candidates,0)
  assert.match(run('check'),/reused 1 extractions/)
  save('fixture.json',[old,fresh])
  const snapshot=read('manifest.json')
  run('check',/Research inputs changed/)
  assert.deepEqual(snapshot,read('manifest.json'))
  assert.deepEqual(before,read('work/geometry.json'))
  assert.ok(!fs.existsSync(path.join(dir,output+'work/algebra.json')))
  pin([old,fresh])
  assert.match(run('update'),/reused 1 extractions/)
  run('verify')
  const after=read('work/geometry.json')
  const identities=work=>work.records.map(({relations,...record})=>record)
  assert.deepEqual(identities(before),identities(after))
  assert.deepEqual(before.records[0].relations,[])
  assert.deepEqual(after.records[0].relations,[0])
  assert.equal(after.candidates,1)
  const [lead]=read('discoveries.json')
  assert.equal(lead.target,before.records[0].id)
  assert.equal(lead.status,'proposed')
  const changed=make('algebra','theorem','Suppose the kernel is not trivial, then the map is not injective.')
  changed.version='2'
  save('fixture.json',[old,changed])
  run('update',/Stale annotation/)
  // A review finds that the revised result no longer supplies the task.
  pin([old])
  run('update')
  assert.equal(read('work/geometry.json').candidates,0)
  assert.deepEqual(read('discoveries.json'),[])
  assert.equal(read('work/algebra.json').records[0].id,lead.sources[0])
  save('fixture.json',[old,{...fresh,status:'superseded'}]);pin([old,fresh])
  run('update')
  assert.equal(read('work/geometry.json').candidates,0)
  save(output+'work/geometry.json',{})
  run('validate',/Outdated research resource/)
  run('check')
  run('validate')
  save('fixture.json',[old,{...fresh,status:'private'}])
  run('update',/Unapproved source/)
  pin([old])
  save('fixture.json',[old,old])
  run('update',/Duplicate/)
 }finally{
  if(path.dirname(dir)===parent&&path.basename(dir).startsWith('research-fixture-'))fs.rmSync(dir,{recursive:true})
 }
})
