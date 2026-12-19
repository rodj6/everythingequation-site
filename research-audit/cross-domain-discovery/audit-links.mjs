import fs from 'node:fs'
import path from 'node:path'
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3227'
if(!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin))throw Error('Use a local production build')
const root='research-audit/cross-domain-discovery'
const report={origin,files:[],local:0,links:[],errors:[]}
const pages=new Map()
for (let file of fs.readdirSync(root).filter(x=>x.endsWith('.md'))){
 report.files.push(file)
 for(let [,href] of fs.readFileSync(root+'/'+file,'utf8').matchAll(/\]\(([^ )\n]+)\)/g)){
   if(href.startsWith('http://127.0.0.1:3227/')){
     const {pathname,search,hash}=new URL(href)
     const route=pathname+search
     if(!pages.has(route))pages.set(route,new Set())
     if(hash)pages.get(route).add(decodeURIComponent(hash.slice(1)))
   }else if(!href.includes('://')){
     const local=decodeURIComponent(href.split('#')[0])
     if(local&&!fs.existsSync(path.join(root,local)))report.errors.push({file,href})
     report.local++
   }
 }
}
for(const [route,frags] of pages){
 try{
  const res=await fetch(origin+route,{redirect:'manual',method:frags.size&&!route.endsWith('.pdf')?'GET':'HEAD'})
  if(res.status!==200)report.errors.push({route,status:res.status})
  const ids=[...frags]
  if(ids.length&&!route.endsWith('.pdf')){
   const source=await res.text()
   for(const id of ids)if(!source.includes('id="'+id+'"'))report.errors.push({route,id})
  }
  report.links.push({route,status:res.status,ids})
 }catch(e){report.errors.push({route,message:e.message})}
}
fs.writeFileSync(root+'/audit-links.json',JSON.stringify(report,null,1)+'\n')
console.log(report.files.length,report.local,report.links.length,report.errors)
if(report.errors.length)process.exitCode=1
