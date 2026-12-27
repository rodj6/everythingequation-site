import type {excerptMath} from './excerpt-math'

type Parts=ReturnType<typeof excerptMath>
export type ExcerptPiece = Parts[number] | {tag:'strong'|'heading'|'link'|'em'|'code';children:ExcerptPiece[];href?:string}

function destination(target:string,url:string){
  if(/[\\\s\x00-\x1f]/.test(target))return
  if(/^#[\w.:-]+$/.test(target))target=url.split('#')[0]+target
  if(/^\/(?!\/)/.test(target))return target
  if(/^https:\/\/[a-z\d.-]+(?:[/?#]|$)/i.test(target)){
    try{if(new URL(target).protocol==='https:')return target}catch{return}
  }
}

// Source headings are quotations, not sections of the explorer. Parse the
// small set of editorial marks used by the readers, never supplied HTML.
// Protect whole expressions before interpreting stars, braces or brackets.
export function formatExcerpt(parts:Parts,url:string):ExcerptPiece[]{
  if(parts.some(p=>p.raw.includes('\0')))return parts
  const text=parts.map((p,i)=>p.tex===undefined?p.raw:'\0'+i+'\0').join('')
  function parse(s:string,n=0,insideLink=false){
    const pieces:ExcerptPiece[]=[]
    let pos=0
    for(const m of s.matchAll(/\0(\d+)\0|^#{1,6} +([^\n]+)|\*\*([^*\n]+?)\*\*|\*(Proof(?:[ .][^*\n]*)?)\*|(?<!\x60)\x60([^\x60\n]+)\x60(?!\x60)|(?<!!)\[([^\]\n]+)\]\(((?:https:\/\/|\/|#)[^\s()]*)\)/gm)){
      const start=m.index!,raw=m[0]
      if(start>pos)pieces.push({raw:s.slice(pos,start)})
      pos=start+raw.length
      if(m[1]!==undefined){pieces.push(parts[Number(m[1])]);continue}
      const tag=m[2]?'heading':m[3]?'strong':m[4]?'em':m[5]?'code':'link'
      const href=tag==='link'&&!insideLink?destination(m[7],url):undefined
      if(n>3||(tag==='link'&&!href)){
        // Unsupported markup remains literal, including its delimiters.
        let end=0
        for(const token of raw.matchAll(/\0(\d+)\0/g)){
          if(token.index!>end)pieces.push({raw:raw.slice(end,token.index)})
          pieces.push(parts[Number(token[1])])
          end=token.index!+token[0].length
        }
        if(end<raw.length)pieces.push({raw:raw.slice(end)})
      }else pieces.push({tag,children:parse(m[2]||m[3]||m[4]||m[5]||m[6],n+1,insideLink||tag==='link'),href})
    }
    if(pos<s.length)pieces.push({raw:s.slice(pos)})
    return pieces
  }
  return parse(text)
}
