import katex from 'katex'
import {Fragment, useMemo} from 'react'
import {excerptMath} from './excerpt-math'
import {formatExcerpt,type ExcerptPiece} from './excerpt-format'
import type {TableGrid} from './model'

// Typeset the delimited TeX or a complete equation record. Keep ordinary
// text escaped, including HTML-like strings in historical sources.
function expression(tex: string, display: boolean, raw: string, key: number, macros?: Record<string,string>) {
  try {
    const html = katex.renderToString(tex, {
      displayMode: display, output: 'htmlAndMathml', throwOnError: true,
      trust: false, strict: 'ignore', maxExpand: 1000, maxSize: 50, macros:{...macros},
    })
    return <span key={key} className={display ? 'dc-display' : 'dc-inline'} dangerouslySetInnerHTML={{__html:html}} />
  } catch {
    // Some early source transcriptions use plain symbols instead of TeX.
    return <Fragment key={key}>{raw}</Fragment>
  }
}

type Props = {text:string;equation:boolean;macros?:Record<string,string>;url?:string;grid?:TableGrid;title?:string}

function typeset(pieces:ExcerptPiece[],macros?:Props['macros']):React.ReactNode {
  return pieces.map((piece,i)=>{
    if('tag' in piece){
      const content=typeset(piece.children,macros)
      if(piece.tag==='link')return <a key={i} href={piece.href}>{content}</a>
      if(piece.tag==='heading')return <strong key={i} className="dc-subhead">{content}</strong>
      const Tag=piece.tag
      return <Tag key={i}>{content}</Tag>
    }
    const {raw,tex,display}=piece
    return tex===undefined?raw:expression(tex,!!display,raw,i,macros)
  })
}

export default function RecordMath({text,equation,macros,url,grid,title}:Props) {
  const elements = useMemo(()=>{
    const part=(s:string)=>typeset(excerptMath(s,false),macros)
    if(grid)return <>
      {grid.before&&part(grid.before)}
      <table className="dc-grid" aria-label={title}>
        {grid.groups.map(({tag:Group,rows},g)=><Group key={g}>
          {rows.map(({cells,depth},y)=><tr key={y} data-depth={depth}>
            {cells.map(({text,scope,colSpan,rowSpan},x)=>{
              const Cell=scope?'th':'td'
              return <Cell key={x} scope={scope} colSpan={colSpan} rowSpan={rowSpan}>
                {depth===1&&<span className="sr-only">For this candidate. </span>}
                {depth===2&&<span className="sr-only">For each triple. </span>}
                {part(text)}
              </Cell>
            })}
          </tr>)}
        </Group>)}
      </table>
      {grid.after&&part(grid.after)}
    </>
    const parts=excerptMath(text,equation)
    return typeset(url&&!equation?formatExcerpt(parts,url):parts,macros)
  },[text,equation,macros,grid,title,url])
  return <>{elements}</>
}
