import fs from "node:fs"
import catalog from "@content/research-editions/catalog.json"
export type Chapter = {slug:string; title:string; firstPage:number; lastPage:number; number?:string}
export const researchEditions = catalog.map(p=>({
  ...p, route:'/research/'+p.id,
  chapters:JSON.parse(fs.readFileSync('content/research-editions/'+p.id+'/chapters.json','utf8')) as Chapter[]
}))
export function readChapter(id:string,slug:string){
 const p=researchEditions.find(p=>p.id===id)
 if(!p?.chapters.some(c=>c.slug===slug))throw Error("Unknown chapter")
 return fs.readFileSync('content/research-editions/'+id+'/'+slug+'.html','utf8')
}
