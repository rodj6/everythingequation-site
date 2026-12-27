import type { Guide } from '@/app/arithmetic/observatory/guide'

export type Work = {
  id:string; title:string; domain:string; url:string; status:string; index:string
  structures:string[]; kinds:string[]; recordCount:number; candidates:number; doi?:string
}
export type Catalogue = {works:Work[]; taxonomy:Record<string,string>; counts:Record<string,number>}
export type Row = {
  id:string; kind:string; title:string; section:string; url:string; part:number; status:string
  page?:number; pageSource?:string; structures:string[]; relations?:number[]
}
export type TableGrid = {
  before?:string; after?:string
  groups:{
    tag:'thead'|'tbody'
    rows:{
      depth?:number
      cells:{text:string;scope?:'row'|'col'|'rowgroup'|'colgroup';colSpan?:number;rowSpan?:number}[]
    }[]
  }[]
}
export type Detail = Row & {
  headings?:{title:string;url:string;page:number;offset:number}[]
  grid?:TableGrid
  origin:string; review:string; version?:string; text:string; parent?:string; credit?:string
  image?:string; scope?:string
  vector?:{href:string;width:number;height:number
    assembly?:{width:number;height:number;parts:{href:string;width:number;height:number;x:number;y:number}[]}}
  cites?:{id:string;doi:string;localIdentifier:string;exact:boolean;title:string}
  researchQuestion?:{objective:string; partial:string; constraints:string; failure:string; required:string; scope:string}
  annotation?:{hypotheses:string[]; conclusion:string; proofOutline?:string; limitations?:string[]; techniques?:string[]
    shadow?:Record<string,string>}
}
export type WorkIndex = Work & {
  aliases?:Record<string,string>
  mathMacros?:Record<string,string>
  parts:string[]; records:Row[]; relations:string[]; chapters:{id:string; title:string; url:string}[]
  coverageNote?:string; pdfComparison?:string; depositPdfUrl?:string; pdfUrl?:string; transcriptionWarning?:string
}
export type Instrument = {
  collection?:string
  name:string; href:string; question:string; terms:string; records:string[]; scope:string; research?:Guide['research']
  leads:{id:string; title:string; record:string; direct:boolean}[]
}
type Evidence = {id:string; url:string; version?:string; page?:number; pdf?:string; qualification?:string}
export type Connection = {
  id:string; type:string; sources:string[]; target:string; reason:string; status:string
  evidence:Evidence[]; history?:{status?:string; date?:string; reason?:string; scope?:string; reviewer?:string}[]
  locators?:{offset:number; url:string}[]
}
export type Candidate = Connection & {
  title:string; method:string; review:string; origin?:string; structures:string[]; domains:string[]
  conditions:string[]; missing:string[]; differences:string[]; next:string
  translation?:{
    sourceObject:string; targetObject:string; preserved?:string; lost?:string
    operandPairs?:string[][]
  }
  steps?:{source:string; target:string; requires:string; provides:string; relation:string}[]
}

export const label = (s:string) => s.replaceAll('-', ' ')
export const workOf = (id:string) => id.split(':')[0]
export const recordUrl = (id:string) => '/discovery?paper='+workOf(id)+'&record='+encodeURIComponent(id)+'#index'
export const leadsUrl = (paper:string) => '/discovery?leadPaper='+encodeURIComponent(paper)+'#questions'
export const unique = (values:string[]) => [...new Set(values)].sort()
// This display key groups capitalization variants without changing any manuscript or exported value.
export const domainKey = (name:string) => name.toLowerCase()
export function domainNames(domains:string[]){
  const names = new Map<string,string>()
  for(const name of domains) if(!names.has(domainKey(name)))names.set(domainKey(name),name)
  return [...names.values()].sort()
}
export function searchTerms(query:string) {
  const words = query.toLowerCase().trim().split(/\s+/)
  return (fields:string[]) => {
    if(!words[0])return true
    const text = fields.join(' ').toLowerCase()
    return words.every(word=>text.includes(word))
  }
}
