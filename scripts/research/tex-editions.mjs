/** Compile reviewed mathematical sources to semantic chapters. No TeX execution. */
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import katex from 'katex'
import {parseFragment} from 'parse5'
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
const save=(p,data)=>fs.writeFileSync(p,typeof data==='string'?data:JSON.stringify(data,null,2)+'\n')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const root='content/research-editions'
function balanced(s,i) {
  if (s[i]!=='{') throw Error(s.slice(i-20,i+30))
  let d=1
  for(let j=i+1;j<s.length;j++){
    if(s[j]==='\\')j++
    else if(s[j]==='{')d++
    else if(s[j]==='}'&&!--d)return [s.slice(i+1,j),j+1]
  }
  throw Error('unclosed group '+s.slice(i,i+75))
}
function commands(s,re,fn){
 let o='',i=0
 for(;;){
  re.lastIndex=i
  const m=re.exec(s)
  if(!m)return o+s.slice(i)
  const [body,end]=balanced(s,re.lastIndex)
  o+=s.slice(i,m.index)+fn(body,m); i=end
 }
}
const hash=s=>createHash('sha256').update(s).digest('hex')
const errors=[]
for(const paper of JSON.parse(read(root+'/catalog.json')).filter(p=>p.tex)){
 const {id}=paper,dir=root+'/'+id,base='/research/'+id+'/',meta=JSON.parse(read('research-audit/sources/'+id+'/crossrefs.json'))
 const original=read('public'+paper.tex)
 if(hash(original)!==meta.texSha256&&hash(fs.readFileSync('public'+paper.tex))!==meta.texSha256||meta.sha256!==paper.sha256)throw Error(id+' source changed')
 fs.mkdirSync(dir,{recursive:true})
 const source=original.replace(/(?<!\\)%[^\n]*\n/g,'')
 const macros={}
 commands(source,/\\(newcommand|DeclareMathOperator)\{(\\\w+)\}(?:\[\d\])?/g,(v,m)=>macros[m[2]]=m[1]==='newcommand'?v:'\\operatorname{'+v+'}')
 const body=source.slice(source.indexOf('\\begin{abstract}'),source.indexOf('\\end{document}'))
 .replace(/\\bibliographystyle\{[^}]+\}\s*\\bibliography\{[^}]+\}/,()=>meta.bibliography.slice(meta.bibliography.indexOf('\\begin{thebibliography}')))
 .replace(/\\begin\{thebibliography\}[\s\S]*?(?=\\bibitem)/,'\\section*{References}\n')
 .replace(/\\end\{thebibliography\}/,'')
 .replace(/\\bibitem(?:\[[\s\S]*?\])?\{([^}]+)\}/g,'\\bibitem{$1}')
 const pieces=body.split(/\\section(\*?)\{([^}]+)\}/g)
 let appendix=false,number=0,chapters=[],count=0,refs={},cites={},bi=0
 for(let i=0;i<pieces.length;i+=3){
  const title=i?pieces[i-1].replaceAll('~',' '):'Abstract'
  if(i&&pieces[i-3].includes('\\appendix')){number=0;appendix=true}
  const n=i&&!pieces[i-2]?(appendix?String.fromCharCode(65+number++):String(++number)):''
  const slug=n?(appendix?'appendix-'+n.toLowerCase():'section-'+n):title.split(' ')[0].toLowerCase()
  const text=pieces[i], firstPage=i?(meta.toc[i/3-1]?.[1]??meta.labels['cite.'+text.match(/\\bibitem\{(.+?)\}/)?.[1]]?.[1]??meta.pages):1
  chapters.push({slug,title,number:n,firstPage,text})
  for(const [,label] of text.matchAll(/\\label\{([^}]+)\}/g)){
   if(!meta.labels[label])errors.push(id+' missing label '+label)
   refs[label]=[base+slug+'#'+label,meta.labels[label]?.[0]]
  }
  for(const [,label] of text.matchAll(/\\bibitem\{([^}]+)\}/g))cites[label]=[base+slug+'#cite.'+label,++bi]
 }
 const leads=JSON.parse(read(root+'/leads.json'))[id]||[]
 const audit=[],global=id==='spherical-brst'
 let result=0,tab=0,eq=0
 const index=[]
 for(const [i,c] of chapters.entries()){
  const {slug,title,number:n}=c
  const lastPage=chapters[i+1]?.firstPage??meta.pages
  const stats={slug,title,number:n,firstPage:c.firstPage,lastPage}
  index.push(stats)
  if(!global)result=0
  if(id!=='quintic')eq=0
  const parts=[],mark=(s,block=false)=>{const k='⟦'+(parts.push(s)-1)+'⟧';return block?'\n\n'+k+'\n\n':k}
  const anchors=[]
  const anchor=l=>{anchors.push(l);return '<span id="'+esc(l)+'"></span>'}
  const link=(ref,l,wrap=false)=>{
   if(!ref) {errors.push(id+' unknown ref '+l);return '??'}
   return '<a href="'+esc(ref[0])+'">'+(wrap?'('+ref[1]+')':ref[1])+'</a>'
  }
  let sub=0,remark=0,proof=0,display=0,inline=0,bib=0
  const math=(s,block,kind)=>{
    const labels=[]
    let value=s.replace(/\\label\{([^}]+)\}/g,(_,l)=>{labels.push(l);return ''})
     .replace(/\\(eq)?ref\{([^}]+)\}/g,(_,e,l)=>e?'('+refs[l][1]+')':refs[l][1])
     .replaceAll('\\allowbreak','').replaceAll('\\qedhere','').replaceAll('\\begin{split}','\\begin{aligned}').replaceAll('\\end{split}','\\end{aligned}')
    const nums=[]
    if(kind==='equation'||kind==='align'){
      for(const row of kind==='align'?value.replace(/\\begin\{cases\}[\s\S]*?\\end\{cases\}/g,'cases').split(/\\\\/):[value]){
       if(!/\\(?:nonumber|notag)/.test(row)&&row.trim())nums.push((id==='quintic'?'':n+'.')+(++eq))
      }
      for(const l of labels)if(!nums.includes(refs[l]?.[1]))errors.push(id+' '+l+' expected '+refs[l]?.[1]+' got '+nums)
    }
    value=value.replace(/\\(?:toprule|midrule|bottomrule)/g,'\\hline').replaceAll('\\lhook\\joinrel\\longrightarrow','\\hookrightarrow').replace(/\\(?:nonumber|notag)/g,'').trim()
    if(kind?.startsWith('align'))value='\\begin{aligned}'+value+'\\end{aligned}'
    const key=block?'display-'+(++display):'inline-'+(++inline)
    try{
     const html=katex.renderToString(value,{displayMode:block,macros:{...macros},strict:'ignore',trust:false,throwOnError:true})
     if(!block)return mark(html)
     return mark('<div class="edition-formula" id="'+key+'">'+labels.map(anchor).join('')+html+(nums.length?'<span class="eq-nos">'+nums.map(x=>'('+x+')').join('<br>')+'</span>':'')+'</div>',true)
    }catch(e){errors.push(id+' '+slug+' '+key+' '+e.message.slice(0,165));return mark(esc(value))}
  }
  let s=c.text.replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g,()=>mark('<img src="/publications/research-editions/'+id+'.svg" alt="'+esc({'unsharpness':'Repeat failure reaches its minimum at three quarters as the noise parameter moves from right to left.','paths-records':'Sign correlation curves for detector records and undisturbed paths versus delay.','bistochastic-dilations':'Schedules indexed by final time and number of readings. The boundary is r plus ℓ equal to seven.'}[id])+'">',true))
   .replace(/\\begin\{(equation|align\*?)\}([\s\S]*?)\\end\{\1\}|\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)|(?<!\\)\$([\s\S]*?)(?<!\\)\$/g,(_,kind,a,b,d,e)=>math(a??b??d??e,!!kind||b!==undefined,kind))
   .replace(/\\begin\{longtable\}.*\n(.*)\\\\\n/,'$1\n\\begin{tabular}{lll}\n').replace(/\\endfirsthead[\s\S]*?\\endlastfoot/,'').replace('\\end{longtable}','\\end{tabular}')
   .replace(/\\(?:setlength|renewcommand)\{[^}]*\}\{[^}]*\}|\\(?:enlargethispage|vspace)\*?\{[^}]*\}|\\addcontentsline\{toc\}\{section\}\{Declarations\}|\\interlinepenalty\s*=?\d+/g,'')
   .replace(/\\(?:begin|end)\{(?:abstract|center)\}|\\(?:maketitle|clearpage|tableofcontents|appendix|pagebreak|medskip|smallskip|small|centering|noindent|hfill|begingroup|endgroup|leavevmode|footnotesize|normalsize|raggedright|newblock)\b(?:\[\d+\])?|\\penalty\d+/g,'')
   .replace(/\\label\{([^}]+)\}/g,(_,l)=>mark(anchor(l)))
   .replace(/\\(eq)?ref\{([^}]+)\}/g,(_,e,l)=>mark(link(refs[l],l,!!e)))
   .replace(/\\cite(?:\[([^\]]*)\])?\{([^}]+)\}/g,(_,note,ls)=>'['+ls.split(',').map(l=>mark(link(cites[l.trim()],l))).join(', ')+(note?', '+note:'')+']')
   .replace(/\\bibitem\{([^}]+)\}/g,(_,l)=>'\n\n'+mark(anchor('cite.'+l)+'<b>['+(++bib)+']</b>')+' ')
   .replace(/\\texorpdfstring\{([^}]+)\}\{[^}]+\}/g,'$1')
   .replace(/\\(nolinkurl|path)\{([^}]+)\}/g,'$2')
   .replace(/\\href\{([^}]+)\}\{([^}]+)\}/g,(_,href,label)=>mark('<a href="'+esc(new URL(href.replaceAll('\\_','_')).href)+'">'+esc(label.replaceAll('\\_','_'))+'</a>'))
   .replace(/\\(arx|doi|url)\{([^}]+)\}/g,(_,type,v)=>mark('<a href="'+esc(({arx:'https://arxiv.org/abs/',doi:'https://doi.org/',url:''})[type]+v)+'">'+esc(v)+'</a>'))
   .replace(/\\begin\{(table|figure)\}(?:\[[^\]]+\])?/g,()=>mark('<figure>',true)).replace(/\\end\{(table|figure)\}/g,()=>mark('</figure>',true))
  s=commands(s,/\\caption/g,v=>mark('<figcaption>',true)+(v.includes('Three-box')||v.includes('Two blocks of four')||v.includes('Optimal repeat')?'Figure 1. ':'Table '+(++tab)+'. ')+v+mark('</figcaption>',true))
  s=s.replace(/\\begin\{tabular\}[^\n]*\n([\s\S]*?)\\end\{tabular\}/g,(_,rows)=>{
   const data=rows.replace(/\\(?:toprule|bottomrule|midrule|hline)/g,'').split(/\\\\(?:\[[^\]]*\])?/).filter(r=>r.trim())
   return mark('<div class="edition-table"><table><tbody>',true)+data.map((row,i)=>mark('<tr>',true)+row.split('&').map(v=>mark(i?'<td>':'<th scope="col">',true)+v+mark(i?'</td>':'</th>',true)).join('')+mark('</tr>',true)).join('')+mark('</tbody></table></div>',true)
  })
  s=commands(s,/\\(subsection\*?|paragraph)/g,(v,m)=>mark('<h3 id="sub-'+(++count)+'">',true)+(m[1]==='subsection'?n+'.'+(++sub)+'  ':'')+v+mark('</h3>',true))
  s=s.replace(/\\begin\{(theorem|proposition|lemma|remark|corollary|proof|definition)\}(?:\[([^\]]*)\])?/g,(_,k,opt)=>{
   const isProof=k==='proof', num=isProof?++proof:global&&k==='remark'?n+'.'+(++remark):global?++result:n+'.'+(++result)
   const head=isProof?opt||'Proof':k[0].toUpperCase()+k.slice(1)+' '+num+(opt?' ('+opt+')':'')
   return mark('<section class="edition-'+(isProof?'proof':'result')+'" id="'+k+'-'+num+'"><h4>',true)+head+mark('</h4>',true)
  }).replace(/\\end\{(theorem|proposition|lemma|remark|corollary|proof|definition)\}/g,()=>mark('</section>',true))
   .replace(/\\begin\{enumerate\}(\[[^\]]+\])?([\s\S]*?)\\end\{enumerate\}/g,(_,options,list)=>mark('<ol class="explicit-steps">',true)+list.split(/\\item\b/).filter(r=>r.trim()).map((r,i)=>mark('<li>',true)+'('+(options?.includes('(C')?'C':'')+(i+1)+') '+r+mark('</li>',true)).join('')+mark('</ol>',true))
   .replace(/\\(["'~\x60^vk])\s*([a-zA-Z])/g,(_,a,v)=>(v+({'"':'\u0308',"'":'\u0301','v':'\u030c',k:'\u0328','^':'\u0302','~':'\u0303','\x60':'\u0300'})[a]).normalize())
   .replace(/\\o\b/g,'ø').replaceAll('\\v{r}','ř').replaceAll('\\bysame','Michael Stoll').replace(/\\S/g,'§').replace(/\\par\b/g,'\n\n').replace(/\\(?:qquad|quad|,|;| )/g,' ')
   .replaceAll('---',', ').replaceAll('--','–').replaceAll('\x60\x60','“').replaceAll("''",'”').replaceAll('~',' ').replaceAll('\\_','_').replaceAll('\\&','&').replaceAll('\\%','%')
  for(const [name,tag] of [['textbf','strong'],['texttt','code'],['emph','em']])s=commands(s,new RegExp('\\\\'+name,'g'),v=>mark('<'+tag+'>')+v+mark('</'+tag+'>'))
  const leftovers=s.match(/\\[A-Za-z]+/g)
  if(leftovers)errors.push(id+' '+slug+' '+[...new Set(leftovers)])
  const unwrap=v=>v.replace(/⟦(\d+)⟧/g,(_,i)=>parts[i])
  const lead=n?leads[chapters.slice(0,i).filter(ch=>ch.number).length]:null
  const html=(lead?'<p class="ed-lead">'+esc(lead)+'</p>\n':'')+s.trim().split(/\n\s*\n/).map(v=>{
    v=v.trim()
    if(!v)return ''
    const inner=unwrap(esc(v.replace(/[{}]/g,'').replace(/\s+/g,' ')))
    if(/^⟦\d+⟧$/.test(v)&&/^<(?:\/|section|ol|li|figure|figcaption|tr|td|th|h[34]|div|img)/.test(inner))return inner
    return '<p>'+inner+'</p>'
  }).join('\n').replace(/(<(?:h[34]|th|td|figcaption)\b[^>]*>)\n<p>(.*?)<\/p>\n(<\/(?:h[34]|td|th|figcaption)>)/g,'$1$2$3')
  if(/⟦|undefined/.test(html))errors.push(id+' '+slug+' unresolved output')
  const tree=parseFragment(html)
  function plain(node){
   if(node.nodeName==='#text')return node.value
   if(node.tagName==='math')return ''
   if(node.attrs?.some(a=>a.name==='class'&&a.value==='katex')){
     const tex=node.childNodes[0].childNodes[0].childNodes[0].childNodes.at(-1).childNodes[0].value
     return '$'+tex+'$'
   }
   let text=(node.childNodes||[]).map(plain).join('')
   return ['td','th'].includes(node.tagName)?text+' | ':node.tagName==='br'?'\n':text
  }
  const text=plain(tree).replace(/\n{3,}/g,'\n\n').trim()
  save(dir+'/'+slug+'.html',html+'\n')
  save(dir+'/'+slug+'.md',text+'\n')
  audit.push({...stats,inline,display,proof,bib,anchors,sourceHash:hash(c.text),htmlHash:hash(html+'\n')})
 }
 save(dir+'/chapters.json',index)
 save('research-audit/'+id+'-coverage.json',audit)
 console.log(id,index.length,'chapters',audit.reduce((a,c)=>a+c.inline+c.display,0),'math spans')
}
if(errors.length){console.error(errors.length,errors.slice(0,50));process.exitCode=1}
