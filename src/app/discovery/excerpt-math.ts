/** Split a quoted passage for presentation. The source stays untouched.
 * Keep the native inline maths inside \text{...} in the outer expression.
 * Offsets in the masked string and original text are identical. */
type Part = { raw: string; tex?: string; display?: boolean }

export function excerptMath(text: string, equation: boolean) {
  const parts: Part[] = []
  const add = (tex: string, display: boolean, raw: string) => {
    // The print edition can group consecutive, independently numbered
    // rows in one display. Each KaTeX display accepts a single tag.
    const lines = display && tex.includes('\\tag{') ? tex.trim().split('\n') : []
    if (lines.length > 1 && lines.every(line => /\\tag\{[^{}]+\}\s*$/.test(line))) {
      for (const line of lines) parts.push({raw:line,tex:line,display:true})
    } else {
      // Same layout rules as the article readers. A label gives a link
      // destination and an array spacing directive adds horizontal space.
      const layout = tex.replace(/\\label\{[^{}]+\}/g,'').replace(/@\{\\qquad\}/g,'')
      parts.push({raw,tex:layout,display})
    }
  }
  const masked=text.replace(/\\text\{[^{}$\n]*\$[^{}$\n]+\$[^{}$\n]*\}/g, s => s.replaceAll('$',' '))
  if (equation && !masked.includes('$')) add(text,true,text)
  else {
    let start=0
    // Accept a soft line break in inline notation, never a paragraph.
    for (const match of masked.matchAll(/(?<!\\)\$\$([\s\S]*?)(?<!\\)\$\$|(?<!\\)\$((?:[^$\n]|\n(?![ \t]*\n))+?)(?<!\\)\$/g)) {
      // Built-in RegExp.matchAll supplies the start offset for each match.
      const i=match.index!
      if (i>start) parts.push({raw:text.slice(start,i)})
      const raw=text.slice(i,i+match[0].length)
      const display=match[1]!==undefined
      add(display ? raw.slice(2,-2) : raw.slice(1,-1),display,raw)
      start=i+raw.length
    }
    if (start<text.length) parts.push({raw:text.slice(start)})
  }
  return parts
}
