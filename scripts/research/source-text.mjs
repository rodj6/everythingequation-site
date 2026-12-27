/** Read the public article, never render HTML supplied by a graph record.
 * The published chapter remains authoritative. Offsets count JS string units.
 */
import {parseFragment} from 'parse5';
import yaml from 'js-yaml';

export function frontMatter(raw){
  const match=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(raw);
  if(!match) throw Error('Research MDX missing front matter');
  return {metadata:yaml.load(match[1]),body:raw.slice(match[0].length)};
}
function anchor(id,page){
  return id && /^[\w.:/-]+$/.test(id) ? '\x01'+id+'|'+(page || '')+'\x02' : '';
}
function finish(raw,fragments=[],citations=[]){
  const anchors=[];
  let cut=0;
  const clean=raw.replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
  const text=clean.replace(/\x01([^|\x02]+)\|(\d*)\x02/g,(token,id,page,pos)=>{
    if(id.startsWith('?'))citations[+id.slice(1)].offset=pos-cut;
    else if(id.startsWith('!'))fragments[+id.slice(2)][id[1]==='+'?'offset':'end']=pos-cut;
    else anchors.push({id,offset:pos-cut,...(page ? {page:+page} : {})});
    cut+=token.length;
    return '';
  });
  if(!fragments.length)return {text,anchors,...(citations.length?{citations}:{})};
  const blocks=fragments.map(({kind,offset,end,proves})=>{
    const raw=text.slice(offset,end),body=raw.trim();
    const local=anchors.filter(a=>a.offset>=offset&&a.offset<end);
    offset+=raw.length-raw.trimStart().length;
    let link=local.find(a=>a.offset<=offset);
    if(!link&&local.length&&local[0].offset<=offset+body.split('\n')[0].length+6)link=local[0];
    const number=kind==='proof'?undefined:body.match(/^(?:Constitutive )?[A-Za-z]*\s*\(?([A-Z]*\.?\d[\d.]*[a-z]?|[A-Z])\b/)?.[1]?.replace(/\.$/,'');
    return {id:kind+'-'+(number||offset),kind,number,offset,text:body,anchor:link?.id,proves,scope:'reader-block'};
  });
  return {text,anchors,blocks};
}

export function markdown(raw,{html,sections=[]}={}){
  // Comments can contain editorial annotations or machinery from converters.
  const known=html && new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]));
  const clean=raw.replace(/<!--[\s\S]*?-->|{\/\*[\s\S]*?\*\/}/g,'')
    .replace(/<a\s+id=['"]([^'"]+)['"]\s*(?:><\/a>|\/>)/gi,(_,id)=>!known || known.has(id) ? anchor(id) : '')
    .replace(/<\/?(?:ResultScope|Callout|EquationPanel|StatusCard|Theorem|Proof|Figure)\b([^>]*)>/g,(_,attrs)=>{
      const title=attrs.match(/\btitle="([^"]+)"/)?.[1];
      return title ? '\n**'+title+'**\n' : '\n';
    });
  const result=finish(clean);
  if(known){
    let start=0;
    for(const s of sections){
      if(!s.title || !known.has(s.anchor)) continue;
      const offset=result.text.indexOf(s.title,start);
      if(offset<0) continue;
      result.anchors.push({id:s.anchor,offset});
      start=offset+s.title.length;
    }
    result.anchors.sort((a,b)=>a.offset-b.offset);
  }
  return result;
}

// Suppress the visual copy of each KaTeX expression. Keep the exact TeX in
// the semantic annotation, including original command names and line breaks.
function collapseKatex(html){
  const tag=/<span class="katex">/g, nested=/<(\/?)span\b/g;
  let out='',start=0,m;
  while((m=tag.exec(html))){
    nested.lastIndex=tag.lastIndex;
    let depth=1,t;
    while(depth && (t=nested.exec(html))) depth+=t[1] ? -1 : 1;
    if(depth) throw Error('Unbalanced KaTeX span');
    const end=html.indexOf('>',nested.lastIndex)+1;
    const math=html.slice(m.index,end);
    const tex=math.match(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/)?.[1];
    if(tex===undefined) throw Error('KaTeX expression has no TeX annotation');
    const display=math.includes('display="block"');
    out+=html.slice(start,m.index)+(display ? '<rh-d>'+tex+'</rh-d>' : '<rh-m>'+tex+'</rh-m>');
    tag.lastIndex=start=end;
  }
  return out+html.slice(start);
}
// Read the grid from the same HTML that people use. Tabs in the searchable
// text cannot express a merged cell, distinguish a row header from a value,
// or recover a leading/trailing blank. Keep grouped bodies and loop depth.
export function tableGrids(html){
  return Array.from(html.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi), ([markup])=>{
    const groups=[]
    const {text}=chapterHtml(markup,{groups})
    if(!text||!groups.length)throw Error('Empty chapter table')
    return {text:text.trim(),groups}
  })
}

export function chapterHtml(raw,{formal=false,locateLinks=false,groups}={}){
  const fragments=[];
  const citations=[];
  let cells=[],rows=[];
  // Some older PDF transcripts contain control bytes in place of glyphs.
  // Make them visible, never reinterpret them as mathematical operators.
  raw=raw.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]|&#(?:x0?[12]|[12]);/gi,
    s=>String.fromCharCode(0x2400+(s.length===1?s.charCodeAt(0):Number(s.at(-2)))));
  const fragment=parseFragment(collapseKatex(raw).replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi,''));
  const text=(node)=>node.value || (node.childNodes||[]).map(text).join('');
  const blocks=new Set(['p','section','div','li','tr','ul','ol','blockquote','br','article','aside','figcaption','figure','table','dl','dt','dd','pre','hr']);
  function visit(node){
    if(node.nodeName==='#text') return node.value;
    const tag=node.tagName;
    if(['script','style','template','svg','button','summary','noscript'].includes(tag)) return '';
    const attr=Object.fromEntries((node.attrs||[]).map(a=>[a.name,a.value]));
    const classes=(attr.class || '').split(' ');
    if(classes.some(c=>['sr-formula-scroll','sr-checked-body','sr-vector-archive','rh-printed-source','rh-formula-original','sr-only','rh-copy'].includes(c)))return '';
    const location=anchor(attr.id,attr['data-source-page']);
    if(tag==='img')return attr.alt ? ' '+attr.alt.trim()+' ' : '';
    if(tag==='rh-m')return '$'+text(node)+'$';
    if(tag==='rh-d')return '\n$$\n'+text(node)+'\n$$\n';
    // These vector editions use source transcriptions, not necessarily TeX.
    if(classes.includes('rh-inline-math'))return attr['aria-label'] || text(node);
    if(classes.includes('rh-formula-transcript') || classes.includes('sr-formula-transcript')){
      const pre=node.childNodes.find(t=>t.tagName==='pre');
      const table=node.childNodes.find(t=>t.tagName==='table');
      if(table)return visit(table);
      if(!pre) throw Error('Missing public expression transcript');
      const checked=node.childNodes.some(t=>t.tagName==='summary' && text(t)==='Checked LaTeX');
      return checked ? '\n$$\n'+text(pre)+'\n$$\n' : '\n'+text(pre)+'\n';
    }
    const body=(node.childNodes||[]).map(visit).join('');
    if(groups){
      if(tag==='th'||tag==='td'){
        const cell={text:finish(body).text};
        if(tag==='th'){
          if(!['row','col','rowgroup','colgroup'].includes(attr.scope))throw Error('Missing table header scope');
          cell.scope=attr.scope;
        }
        if(attr.colspan)cell.colSpan=+attr.colspan;
        if(attr.rowspan)cell.rowSpan=+attr.rowspan;
        cells.push(cell);
      }else if(tag==='tr'){
        const depth=attr['data-loop-depth'];
        rows.push({cells,...(depth===undefined?{}:{depth:+depth})});
        cells=[];
      }else if(tag==='tbody'||tag==='thead'){
        groups.push({tag,rows});
        rows=[];
      }
    }
    // Retain the actual target, even when the printed link is just a number
    // or several works use the same theorem number. Count UTF-16 units in
    // the same text as the public section, after whitespace normalization.
    if(locateLinks&&tag==='a'&&/^\/research\/[\w-]+\/[\w-]+(?:#[\w.-]+)?$/.test(attr.href||'')){
      const n=citations.push({url:attr.href})-1;
      return location+'\x01?'+n+'|\x02'+body;
    }
    if(/^h[1-6]$/.test(tag))return '\n\n'+location+'#'.repeat(+tag[1])+' '+body.trim()+'\n\n';
    if(tag==='td'||tag==='th')return location+body+'\t';
    if(tag==='tr'&&/^[012]$/.test(attr['data-loop-depth']))
      return '\n'+location+'  '.repeat(+attr['data-loop-depth'])+'- '+body.trim()+'\n';
    if(blocks.has(tag)){
      if(formal){
        let kind;
        if(classes.includes('rhm-statement'))kind=classes[1].slice(4);
        else if(classes.includes('rhm-proof'))kind='proof';
        else if(classes.includes('quantum-environment') && attr['data-kind']!=='abstract')kind=attr['data-kind'];
        else if(tag==='div' && /^(theorem|lemma|definition|proof|corollary|proposition|remark|example|claim)$/.test(attr.class))kind=attr.class;
        else if(tag==='tr' && body.includes('\x01lib-B'))kind='library-input';
        else if(tag==='p' && body.includes('\x01prop-appB-sw-rallis-hecke|'))kind='cluster';
        if(kind){
          const id=fragments.push({kind,proves:attr['data-proves']})-1;
          return '\n\x01!+'+id+'|\x02'+location+body.trim()+'\x01!-'+id+'|\x02\n';
        }
      }
      return '\n'+location+body.trim()+'\n';
    }
    return location+body;
  }
  return finish(visit(fragment),fragments,citations);
}

