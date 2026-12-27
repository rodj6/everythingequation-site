/** Rebuild only this checked transcription. No PDF text inference and no author TeX.
 * Run the PDF comparison separately after reviewing any transcription changes.
 */
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import katex from 'katex'
import {manuscript} from './manuscript.mjs'
const id = 'two-geometries'
const audit = 'research-audit/' + id
const assets = '/publications/research-editions/' + id
const root = 'content/research-editions/' + id
const base = '/research/' + id + '/'
const sha = data => createHash('sha256').update(data).digest('hex')
const pdfSha256 = sha(fs.readFileSync('public' + assets + '/paper.pdf'))
assert.equal(pdfSha256, 'c758d760d15f960c012b7b26a4a2e8ac171bc8ec5cc2de57979dcc83459b6658')
const source = fs.readFileSync(audit + '/edition.txt','utf8').replaceAll('\r','')
const lines = source.split('\n').filter(Boolean)
const chapters = [], units = {}, files = new Map()
const links = new Set(), targets = new Set(), pages = {}
// Bibliographic titles and link destinations in the PDF, in printed order.
// Keep the local Observatory reference relative to the current site.
const citations = [
  null,
  ['Properties of Euclidean and non-Euclidean distance matrices','https://doi.org/10.1016/0024-3795(85)90187-9'],
  ['Nonembeddability theorems via Fourier analysis','https://arxiv.org/pdf/math/0510547'],
  ['Lattices','https://pub.math.leidenuniv.nl/~stevenhagenp/ANTproc/06hwl.pdf#page=49'],
  ['Injectivity, stability, and positive definiteness of max filtering','https://arxiv.org/pdf/2212.11156#page=22'],
  ['The cost of one global sign','/observatory/Research_Findings.pdf#page=5'],
  ['The role of complex conjugation in transcendental number theory','https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/DION2005proceedings.pdf#page=4'],
]
const images = [
  null,
  'Modulo 15, S₁ and S₁₁ meet in 5 points (1/3 of each grid). After reflection S₁ and S₋₁₁ meet in 3 points (1/5).',
  'The four binary labels form a rectangle of side lengths r and s with prescribed diagonals r + s. On a Euclidean line the positions of 00, 10, 01, 11 would be 0, r, s, r + s.',
  'Against |z|, D_g starts at 2 min(a,g), stays level through |a−g|, falls linearly to zero at a+g and then remains zero.',
  'For T = {3,5}, {3,7}, {3,11}, {5,7}, {5,11}, {7,11}, {3,5,7,11}, logarithmic eigenvalues are 4.210959, 3.471654, 2.478541, 1.898547, 6.818331, 9.950187, −7.747255. Corresponding chord eigenvalues have numerators 796, 884, 964, 1152, 1312, 1488, 436 over 1155.'
]
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const maths = (s, displayMode=false) => katex.renderToString(s, {displayMode, throwOnError:true, trust:false, strict:'error'})
const link = (path, text) => {
  links.add(base + path)
  return '<a href="' + base + path + '">' + text + '</a>'
}
function prose(text) {
  const refs = /\b(Theorem|Proposition|Lemma|Definition|Section) (\d+)(\.\d+)?|\(([1-9])\.(\d+)\)|Appendix A|\b(Figure|Table) ([1-4])|\[([1-6])(?=[,\]])/g
  return escape(text).replace(/\b([a-z_]+\.py)\b/g,'<code>$1</code>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(refs,(raw,type,num,part,section,tag,visual,n,citation)=>{
    if(citation)return '['+link('references#ref-'+citation,citation)
    if(raw==='Appendix A')return link('appendix-a',raw)
    if(visual)return link('section-'+(visual==='Table'?7:[0,1,3,5,8][n])+'#'+visual.toLowerCase()+'-'+n,raw)
    if(section)return link('section-'+section+'#eq-'+section+'.'+tag,raw)
    if(type==='Section')return link('section-'+num+(part?'#sub-'+num+part:''),raw)
    if(!part||raw==='Theorem 2.1')return raw // external citation
    return link('section-'+num+'#'+type.toLowerCase()+'-'+num+part,raw)
  }).replace('Lemmas 7.3 and 7.4', text.includes('Lemmas 7.3 and 7.4')
     ? 'Lemmas '+link('section-7#lemma-7.3','7.3')+' and '+link('section-7#lemma-7.4','7.4') : '')
}
function inline(s) {
  const chunks = s.split('$')
  assert(chunks.length%2===1, 'Unpaired inline TeX in '+s)
  return chunks.map((chunk,i)=>i%2?maths(chunk):prose(chunk)).join('')
}
let slug, chapter, unit, html, md, page, block, lastNumber, paragraph, display
function put(markup, text) {
  html.push(markup)
  if(text)md.push(text)
  chapter.lastPage = page
}
function attr(anchor,kind) {
  const target = base+slug+'#'+anchor
  assert(!targets.has(target),'Duplicate anchor '+target)
  targets.add(target)
  ;(pages[page]??=[]).push({kind,slug,anchor})
  return 'id="'+anchor+'" data-source-page="'+page+'"'
}
function finish() {
  if(!unit)return
  assert(!block,'Unclosed block '+block)
  const body = html.join('\n')+'\n'
  const markdown = md.join('\n\n')+'\n'
  unit.equationLabels = unit.labelLocations.length
  unit.htmlSha256 = sha(body)
  unit.markdownSha256 = sha(markdown)
  files.set(root+'/'+slug+'.html',body)
  files.set(root+'/'+slug+'.md',markdown)
}
for(let i=0;i<lines.length;i++){
  const line=lines[i]
  if(line.startsWith('+ ')){
    const previous = html.pop()
    assert(previous.endsWith('</p>'))
    put(previous.slice(0,-4)+' <span '+attr('continuation-'+page,'continuation')+'>'+inline(line.slice(2))+'</span></p>',md.pop()+' '+line.slice(2))
  } else if(line.startsWith('@')) {
    assert.equal(+line.slice(1), (page??0)+1)
    page=+line.slice(1)
  } else if(line.startsWith('# ')) {
    finish()
    const [,number='',title]=line.match(/^# (?:([1-9A]) )?(.+)$/)
    slug=number==='A'?'appendix-a':number?'section-'+number:title.toLowerCase()
    chapter={slug,title,number,firstPage:page,lastPage:page}
    chapters.push(chapter)
    targets.add(base+slug)
    unit=units[slug]={labelLocations:[]}
    html=[]; md=[]; paragraph=0; display=0
  } else if(line.startsWith('## ')) {
    put('<h3 '+attr('sub-'+line.split(' ')[1],'subsection')+'>'+inline(line.slice(3))+'</h3>',line)
  } else if(line.startsWith('> ')) {
    assert(!block)
    const heading=line.slice(2)
    const proof=/^(Proof|Completion)/.test(heading)
    const kind=proof?'proof':heading.split(/[. ]/)[0].toLowerCase()
    const number=heading.match(/\d+\.\d+/)?.[0]??lastNumber
    lastNumber=number
    block=kind+'-'+number
    put('<section class="edition-'+(proof?'proof':'result')+'" '+attr(block,kind)+'><h4>'+(proof?inline(heading):escape(heading))+'</h4>', '**'+heading+'**')
  } else if(line==='<'){
    assert(block)
    put('</section>')
    block=null
  } else if(line.startsWith('=')){
    const [,label,tex]=line.match(/^=([\d.]*) (.+)$/)
    const anchor='display-'+ ++display
    const outer=attr(anchor,'display')
    const key='eq-'+(label||slug+'-'+display)
    const marker='<span '+attr(key,label?'numbered-equation':'equation')+'></span>'
    if(label)unit.labelLocations.push({label,page,anchor})
    const tag=label?'<span class="eq-nos">('+label+')</span>':''
    put('<div class="edition-formula" '+outer+' tabindex="0" role="region" aria-label="'+(label?'Equation '+label:'Displayed expression '+display)+'">'+marker+maths(tex,true)+tag+'</div>',
      '$$\n'+tex+(label?'\\tag{'+label+'}':'')+'\n$$')
  } else if(line.startsWith('! ')){
    const caption=line.slice(2)
    const n=+caption.match(/\d+/)[0]
    const src=assets+'/figure-'+n+'.svg'
    assert(images[n])
    unit.figures??=[]
    unit.figures.push({src,sha256:sha(fs.readFileSync('public'+src,'utf8').replaceAll('\r',''))})
    put('<figure '+attr('figure-'+n,'figure')+'><img alt="'+escape(images[n])+'" src="'+src+'" loading="lazy" decoding="async"><figcaption><strong>Figure '+n+':</strong>'+inline(caption.split(':')[1])+'</figcaption></figure>',
        '!['+images[n]+']('+src+')\n\n'+caption)
  } else if(line.startsWith(':')){
    const name=line.slice(1)
    const rows=[]
    while(lines[++i]!==':')rows.push(lines[i].split(' & '))
    assert(rows.every(r=>r.length===rows[0].length))
    const [header,...rest]=rows.map((r,j)=>'<tr>'+r.map((v,k)=>{
      const cell=!j?'th scope="col"':!k?'th scope="row"':'td'
      return '<'+cell+'>'+inline(v)+'</'+cell.split(' ')[0]+'>'
    }).join('')+'</tr>')
    const table='<table><thead>'+header+'</thead><tbody>'+rest.join('')+'</tbody></table>'
    rows.splice(1,0,rows[0].map(()=>'---'))
    put('<div class="ed-table-wrap" '+attr('table-'+name,'table')+' tabindex="0" role="region" aria-label="'+escape(name==='1'?'Table 1':name.replaceAll('-',' '))+'">'+table+'</div>',
        rows.map(r=>'| '+r.map(c=>c.replaceAll('|','\\|')).join(' | ')+' |').join('\n'))
  } else if(slug==='references'){
    const [,n,entry]=line.match(/^\[(\d)\] (.+)$/)
    const [title,url]=citations[n]
    assert(entry.includes(title))
    const body=inline(entry).replace(title,'<a href="'+url+'">'+title+'</a>')
    put('<p '+attr('ref-'+n,'reference')+'>['+n+'] '+body+'</p>',line.replace(title,'['+title+']('+url+')'))
  } else {
    const anchor=line.startsWith('For the positive bound,')?'proof-5.1-start':line.startsWith('Theorem 1.1(i) follows')?'proof-1.1':line.startsWith('This argument does not decide')?'pair-question':line.startsWith('The all-four character also explains')?'power-question':'p-'+ ++paragraph
    const body=line.startsWith('Table 1:')?'<strong>Table 1:</strong>'+inline(line.slice(8)):inline(line)
    put('<p '+attr(anchor,'paragraph')+'>'+body+'</p>',line)
  }
}
finish()
for(const target of links)assert(targets.has(target),'Missing link '+target)
assert.equal(chapters.length,13)
assert.equal(page,23)
const ledger={pdfSha256,pdfSHA256:pdfSha256,physicalPages:23,sourceSha256:sha(source),units,pages,
  chapters:chapters.map(({slug})=>({url:base+slug,htmlSHA256:units[slug].htmlSha256,markdownSHA256:units[slug].markdownSha256}))}
files.set(root+'/chapters.json',JSON.stringify(chapters,null,2)+'\n')
manuscript(id,chapters,slug=>files.get(root+'/'+slug+'.md'),files,ledger)
files.set(audit+'/pdf-comparison.json',JSON.stringify(ledger,null,2)+'\n')
if(process.argv.includes('--write'))fs.mkdirSync(root,{recursive:true})
for(const [path,body] of files){
  if(process.argv.includes('--write'))fs.writeFileSync(path,body)
  else assert.equal(sha(fs.readFileSync(path,'utf8').replaceAll('\r','')),sha(body),'Review '+path)
}
console.log(id, chapters.length,'chapters,',targets.size,'targets,',links.size,'distinct cross-reference destinations')
