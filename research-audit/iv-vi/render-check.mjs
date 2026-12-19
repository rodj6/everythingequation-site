/** Independently replay the annotated expressions with reviewed author commands.
 * The separate compare.py matches these annotations to the ordered manuscripts.
 * This checks the rendering pipeline, using the same installed KaTeX engine.
 */
import katex from 'katex'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const source=read('research-audit/iv-vi/formula-check.json')
const report={katex:katex.version,papers:{},errors:[]}
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const decode=s=>s.replace(/&(amp|lt|gt|quot|#x27|#39);/g,(_,key)=>({amp:'&',lt:'<',gt:'>',quot:'"','#x27':"'",'#39':"'"}[key]))
// Transcribed from the three main.tex preambles. The only body commands in
// the source inputs are prose links, plus a table spacing setting in IV.
for(const paper of ['integral-images','common-arithmetic-integers','common-integral-images']){
 const monograph=paper==='common-arithmetic-integers'
 const vi=paper==='common-integral-images'
 const macros={}
 for(const l of vi?'QZRF':monograph?'ZQRPFNC':'ZQRPFN')macros['\\'+(vi?l:l+l)]='\\mathbb '+l
 if(monograph)macros['\\OO']='\\mathcal O'
 if(vi)Object.assign(macros,{'\\cD':'\\mathcal D','\\pos':'\\left[#1\\right]_+','\\loc':'\\textup{#1}'})
 const operators=vi?'Ent vol rank covol supp val':'sat rk im coker length conv dist'+(monograph?' Spec supp':'')
 for(const name of operators.split(' '))macros['\\'+name]='\\operatorname{'+name+'}'
 const dir='content/research-editions/'+paper+'/'
 const output=report.papers[paper]={macros,units:{},formulas:0,custom:0,scriptCommands:0}
 for(const c of read(dir+'chapters.json')){
  const data=fs.readFileSync(dir+c.slug+(monograph?'.html.gz':'.html'))
  const raw=(monograph?gunzipSync(data):data).toString('utf8').replaceAll('\r\n','\n')
  const expected=source[paper].units[c.slug]
  assert.equal(digest(raw),expected.htmlSha256)
  let count=0,custom=0,scriptCommands=0
  for(const m of raw.matchAll(/(<span class="katex-display">)?<span class="katex"><span class="katex-mathml"><math\b[^>]*><semantics>[\s\S]*?<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)){
    count++
    const tex=decode(m[2])
    const names=tex.match(/\\[A-Za-z]+/g)??[]
    if(names.some(n=>Object.hasOwn(macros,n)))custom++
    scriptCommands+=names.filter(n=>n==='\\mathscr').length
    const result=katex.renderToString(tex,{displayMode:Boolean(m[1]),macros:{...macros},strict:'ignore',throwOnError:true,trust:false})
    // Same vendor tall-delimiter repair as the edition.
    const fixed=result.replace(/(<path\b[^>]*\bd="[^"]*)\bMM(?=\d)/g,'$1M')
    if(!raw.startsWith(fixed,m.index)){
     let i=0
     while(i<fixed.length&&raw[m.index+i]===fixed[i])i++
     const error={paper,slug:c.slug,count,tex,expected:fixed.slice(i,i+90),found:raw.slice(m.index+i,m.index+i+90)}
     report.errors.push(error)
     if(report.errors.length<=3)console.error(error)
    }
  }
  assert.equal(count,expected.authorFormulas,c.slug)
  output.units[c.slug]={count,custom,scriptCommands,sha256:expected.htmlSha256}
  output.formulas+=count
  output.custom+=custom
  output.scriptCommands+=scriptCommands
 }
 console.log(paper,output.formulas,output.custom,output.scriptCommands,report.errors.length)
}
assert.match(fs.readFileSync('public/styles/research-v.css','utf8'),/\.rv-main \.katex \.mathscr \{ font-family: KaTeX_Caligraphic;/)
fs.writeFileSync('research-audit/iv-vi/render-check.json',JSON.stringify(report,null,2)+'\n')
assert.equal(report.errors.length,0)

