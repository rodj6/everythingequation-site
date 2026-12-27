/**
 * Adapters for approved public reading collections, not a filesystem crawler.
 * Run from the site root. No network, no loading user-provided code. The older
 * deposits are acquired separately by collect-history.mjs, then pinned on disk.
 */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import yaml from 'js-yaml';
import {chapterHtml, frontMatter, markdown} from './source-text.mjs';

const require=createRequire(import.meta.url);
const {quantumPublications}=require('../../src/config/quantum.ts');
const {consciousnessPublication}=require('../../src/config/consciousness.ts');
const {site}=require('../../src/config/site.ts');
const read=file=>fs.readFileSync(file,'utf8').replaceAll('\r\n','\n');
const json=file=>JSON.parse(read(file));
const sha=data=>createHash('sha256').update(data).digest('hex');
const own='Jeremy Rodgers';
const slug=id=>{
  if(!/^[a-z0-9][a-z0-9-]*$/.test(id)||!id)throw Error('Unsafe or missing research slug '+id);
  return id;
};
const date=value=>value instanceof Date?value.toISOString().slice(0,10):value;
function getFile(url){
  if(!/^\/publications\/[\w./-]+$/.test(url) || url.includes('..')) throw Error('Unknown or nonpublic source '+url);
  return read('public'+url);
}
function registrySlug(p){return slug(p.slug||p.id.replace(/^paper:/,'').replaceAll(':','-'));}
function compact(obj){return Object.fromEntries(Object.entries(obj).filter(([,v])=>v!=null));}
function extras(x) {
  const keys=['doi','version','date','pdfUrl','supplementPdfUrl','markdownUrl','texUrl','supplementUrl'];
  return compact(Object.fromEntries(keys.map(k=>[k,k==='date'?date(x.date||x.published):x[k]])));
}
function section(s,url,body){
  const ref=s.source||{};
  return compact({id:slug(s.slug),title:s.title,url:s.url||url+'/'+s.slug,
    page:s.firstPage??s.page??ref.pdfPage??ref.pdfStart??s.sourcePages?.[0],
    endPage:s.lastPage??ref.pdfEndPage??ref.pdfEnd??s.sourcePages?.at(-1),
    texLine:ref.texStartLine,texEndLine:ref.texEndLine,markdownUrl:s.markdownUrl,...body});
}
function htmlSections(dir,list,url){
  return list.map(c=>{
    const file='content/'+dir+'/'+slug(c.slug)+'.html';
    if(c.htmlPath && file!==c.htmlPath)throw Error('Unexpected chapter source '+c.htmlPath);
    const html=read(file);
    const formal=dir.startsWith('source-readout/foundations/') || dir==='rh-museum/reader';
    return section(c,url,{...chapterHtml(html,{formal}),editionHash:sha(html)});
  });
}
// Prefer the companion LaTeX-preserving Markdown to a visual KaTeX copy.
// The HTML hash tracks revisions even when an editor forgets to regenerate it.
function indexed(dir,subdir,filter){
  const root='content/'+dir;
  return json(root+'/index.json').filter(d=>!filter||d.publicationId===filter).map(d=>{
    const html=read(root+'/'+(subdir?slug(subdir)+'/':'')+slug(d.slug)+'.html');
    const md=getFile(d.markdownUrl);
    const body=html.includes('class="quantum-environment ')?
      {...chapterHtml(html,{formal:true}),extraction:'semantic-html'}:
      markdown(md,{html,sections:d.sections});
    return section(d,undefined,{...body,editionHash:sha(html),markdownHash:sha(md)});
  });
}
function mdxChapters(dir,url){
  return fs.readdirSync('content/'+dir).filter(file=>file.endsWith('.mdx')).map(file=>{
    const id=slug(file.slice(0,-4));
    const {metadata,body}=frontMatter(read('content/'+dir+'/'+file));
    if(metadata.status && metadata.status!=='published') throw Error('Review nonpublic chapter in published edition '+id);
    return {id,order:metadata.order,title:metadata.title,url:url+'/'+id,...markdown(body)};
  }).sort((a,b)=>a.order-b.order);
}
function archive(record,author=own){
  const x=json('content/research-archive/'+record+'.json');
  const local=x.pdfUrl.startsWith('/publications/');
  if(x.record!==record || (typeof record==='number'&&x.doi!=='10.5281/zenodo.'+record) ||
     x.author!==author || !['cc-by-4.0','cc-zero','cc0-1.0'].includes(x.license) ||
     !/^[a-f0-9]{64}$/.test(x.pdfSha256) || x.textSha256!==sha(JSON.stringify(x.pages)) ||
     (local ? (x.pdfUrl.includes('..')||sha(fs.readFileSync('public'+x.pdfUrl))!==x.pdfSha256) :
       !x.pdfUrl.startsWith('https://zenodo.org/records/'+record+'/files/')))
    throw Error('Invalid public archival deposit '+record);
  return {...extras(x),title:x.title,author,license:x.license,attribution:x.attribution,
    licenseUrl:x.license==='cc-by-4.0'?'https://creativecommons.org/licenses/by/4.0/':'https://creativecommons.org/publicdomain/zero/1.0/',
    pdfSha256:x.pdfSha256,extraction:'pdf-text',
    sections:x.pages.map((text,index)=>({id:'page-'+(index+1),page:index+1,title:'Page '+(index+1),url:x.pdfUrl+'#page='+(index+1),text}))
      .filter(s=>s.text.trim())};
}

function loadRegistered(add,registered,all){
  for(const p of registered.values()) {
    if(!['historical','superseded'].includes(p.category||'historical'))continue;
    if(!Number.isSafeInteger(p.zenodo)) throw Error('No archival source for '+p.id);
    const old=archive(p.zenodo);
    const problem=p.supports?.[0]?.replace(/^problem:/,'');
    const domain=p.category==='superseded'?'Source and readout':all.find(x=>x.slug===problem)?.domain||'Mathematical physics';
    add(registrySlug(p),{...old,domain,status:p.supersededBy?'superseded':'historical',
      provenance:'Historical publication',supersededBy:p.supersededBy});
  }
  for(const d of ['foundations','constructive']) {
    for(const x of json('content/source-readout/'+d+'.json').papers){
      const url='/source-readout/'+slug(x.slug);
      add(x.slug,{title:x.title,url,domain:'Source and readout',...extras(x),kind:x.kind||'paper',
        extraction:d==='foundations'?'semantic-html':'vector-transcript',
        sections:htmlSections('source-readout/'+d+'/'+x.slug,x.chapters,url)},x.kind==='companion'?null:x.slug);
    }
  }
  for(const x of json('src/config/paper-integrations.json')){
    const domain=x.url.startsWith('/consciousness/')?'Consciousness':x.series==='gravity-holography'||x.series==='source-lift'||x.id==='transport-projective'?'Gravity':'Spectral analysis';
    add(x.paperSlug,{title:x.title,domain,url:x.url,...extras(x),extraction:'mdx',
      sections:mdxChapters('paper-integrations/'+slug(x.id),x.url)});
  }
  const lift=json('src/config/source-lift.json');
  // One DOI for the main paper and companion. Keep their labels, pages and
  // PDF identities separate, while counting the deposit only once.
  add('yang-mills',{domain:'Gauge theory',extraction:'vector-transcript',
    supplementPdfUrl:lift[1].pdfUrl,provenance:'Source reconstruction and mathematical companion',
    sections:lift.flatMap(x=>{
      const dir='source-lift/'+slug(x.id);
      const index=json('content/'+dir+'/index.json');
      if(index.doi!==x.doi||x.doi!==lift[0].doi)throw Error('Yang–Mills identity mismatch');
      return htmlSections(dir,index.chapters,x.url).map(s=>({...s,id:x.id+'-'+s.id,part:x.title,pdfUrl:x.pdfUrl,markdownUrl:x.markdownUrl}));
    })});
  const quantum=[...quantumPublications,...json('content/quantum-research/publications.json').map(x=>{
    const root='/publications/quantum-measurement/research/'+slug(x.id);
    return {...x,paperSlug:'quantum-'+x.id,webUrl:'/quantum-measurement/research/'+x.id,
      pdfUrl:root+'.pdf',texUrl:x.sourceAvailable?root+'.tex':undefined,markdownUrl:root+'.md'};
  })];
  for(const x of quantum) {
    const dir=x.webUrl.startsWith('/quantum-measurement/research/')?'quantum-research':'quantum';
    add(x.paperSlug,{title:x.title,domain:'Quantum measurement',url:x.webUrl,...extras(x),
      kind:x.id==='monograph'?'monograph':'paper',sections:indexed(dir,x.id,x.id)});
  }
  add('sealed-or-leaky',{domain:'Quantum foundations',date:'2026-09-21',sections:indexed('sealed-or-leaky'),
    supplementUrl:'/publications/sealed-or-leaky/Sealed_or_Leaky_v3.1_Verification.py'});
  const x=consciousnessPublication;
  add(x.paperSlug,{title:x.title,kind:'monograph',domain:'Consciousness',url:x.webUrl,...extras(x),
    provenance:'Constitutive proposal and conditional results',sections:indexed('consciousness','monograph')});
  const old=x.previousEdition;
  const oldRoot=old.pdfUrl.slice(0,-4);
  const previous=json('public'+oldRoot.replace(/monograph$/,'edition.json'));
  if(previous.doi!==old.doi) throw Error('Inconsistent consciousness monograph archive');
  add('consciousness-september-2026',{title:previous.title,kind:'monograph',domain:'Consciousness',url:old.pdfUrl,...extras(old),
    markdownUrl:oldRoot+'.md',texUrl:oldRoot+'.tex',status:'superseded',supersededBy:x.paperSlug,workId:x.paperSlug,
    sections:[{id:'monograph',title:previous.title,url:old.pdfUrl,...markdown(getFile(oldRoot+'.md'))}]},null);
  // Keep these identities in sync with the typed registry, without evaluating
  // its Next.js imports or obtaining arbitrary live Zenodo metadata.
  const identities=read('src/lib/consciousness-research.ts').split('const identities = [')[1]?.split('];')[0];
  if(!identities)throw Error('Review identities for the consciousness research collection');
  for(const line of identities.split('\n').filter(l=>l.includes('paperSlug:'))){
    const get=key=>line.match(new RegExp('\\b'+key+':\\s*"([^"]+)"'))?.[1];
    const id=slug(get('id')),root='/publications/consciousness/'+id+'/'+id;
    add(slug(get('paperSlug')),{title:get('title'),version:get('version'),doi:get('doi'),date:get('date'),domain:'Consciousness',
      url:'/consciousness/research/'+id,markdownUrl:root+'.md',texUrl:root+'.tex',pdfUrl:root+'.pdf',
      sections:indexed('consciousness/research',id,id)});
  }
  for(const [id,subdir] of [
    ['relational-development-and-conscious-scaffolding','development'],
    ['bounded-agency-and-reflective-freedom','agency'],
    ['conscious-scaffolding-and-preference-for-continuity','continuity-note'],
    ['reflective-alignment-ai-consciousness','alignment'],
    ['physical-comparison-relational-appearance','relational-awareness']
  ]){
    const p=registered.get(id);
    if(!p)continue;
    const url=p.webUrl;
    const dir='consciousness/'+subdir;
    const sections=subdir==='relational-awareness'?htmlSections(dir,json('content/'+dir+'/index.json'),url)
      : ['alignment','continuity-note'].includes(subdir)?
      [{id:'read',title:p.title,url:subdir==='alignment'?url+'/read':url,...chapterHtml(read('content/'+dir+'/article.html'))}]
      : indexed(dir);
    add(id,{domain:'Consciousness',extraction:['development','agency'].includes(subdir)?'markdown':'semantic-html',
      provenance:subdir==='continuity-note'?'Philosophical research note':'Research article',sections});
  }
}

function readingSources(add){
  // Resolve immutable published identities from the same configuration as
  // the readers. Fail closed when a change in format makes a value ambiguous.
  const config=read('src/config/new-reading-editions.ts');
  const reading=[
    ['riemann-hypothesis','Number theory','/articles/riemann-hypothesis','riemann-hypothesis','riemann-hypothesis',read('src/lib/riemann-hypothesis.ts').split('previousVersion:')[0]],
    ['haar-critical','Random matrix theory','/articles/haar-critical','reading-editions/haar-critical','haar-critical',config.split('export const haarCriticalEdition:')[1]],
    ['ads4-boundary-ball-reconstruction','Gravity','/source-readout/ads4-boundary-ball-reconstruction','reading-editions/ads4-boundary-ball-reconstruction','gravity/ads4-boundary-ball-reconstruction',config.split('export const ads4Edition:')[1]?.split('const haarRoute')[0]]
  ];
  for (const [id,domain,url,dir,assets,source] of reading){
    const field=key=>source?.match(new RegExp('\\b'+key+':\\s*"([^"]+)"'))?.[1];
    const title=field('citationTitle')||field('zenodoTitle')||field('title');
    const doi=field('doi');
    if(!title||!doi) throw Error('Missing public reading identity '+id);
    const chapters=json('content/'+dir+'/chapters.json');
    const root='/publications/'+assets;
    add(id,{title,doi,domain,url,date:field('publicationDate')||field('date'),
      ...(id==='riemann-hypothesis'?{version:'2',provenance:'Mathematical reconstruction from Lean for referee checking'}:{}),
      ...(id==='haar-critical'?{supplementUrl:root+'/HaarCritical_Public_Verification.zip'}:{}),
      pdfUrl:root+'/paper.pdf',markdownUrl:root+'/complete.md',
      extraction:'vector-transcript',sections:htmlSections(dir,chapters,url)});
  }
  const old=archive(24433884);
  // The historical extraction used byte 36 literally in two different
  // fonts. See research-audit/shadow-release/archival-symbols.py for the
  // embedded encodings and a per-page inventory. Keep the raw deposit.
  if(old.pdfSha256!=='bae1f777817c69c9a3ca7eac08543538547315c640a31ff24d13ac02666c3fb3'||
     json('content/research-archive/24433884.json').textSha256!=='c05f8a433bca3a582aa4de401f64714e62c72fc6e4943ad65628857b22db8ae7')
    throw Error('Recheck the two archival glyph encodings')
  // CMEX puts all floor brackets *above* the operands in this extraction.
  // Transcribe the five displays as printed, including the shared premises.
  const floors=new Map([
    [503,["On Ch let\n$","where tildes are",String.raw`On $C_h$ let

$$u(a,b)=\left\lfloor\frac{\widetilde a+\widetilde b}{h}\right\rfloor\pmod q,$$

`]],
    [526,["t , and fix\nLemma 8.69","Proof. First let I",String.raw`Lemma 8.69 (The Jacobi-sum Kummer elements). Let $K=\mathbb Q(\mu_M)$, $M\ge 1$, write $\sigma_t\zeta_M=\zeta_M^t$, and fix $0\le b<M$. For a nonzero integral ideal $I$ of $K$ there is $X_I\in K^\times$ with

$$X_I\overline{X_I}=1,\qquad (X_I)=\prod_{t\in(\mathbb Z/M)^\times}(\sigma_t^{-1}I)^{h_b(t)},\qquad h_b(t)=\left\lfloor\frac{\widetilde t b}{M}\right\rfloor-\left\lfloor\frac{\widetilde{-t} b}{M}\right\rfloor.$$

Two elements satisfying these identities for the same $I,b$ differ by a root of unity of order dividing $2M$.
`]],
    [527,["If carry(u, v) is one","For b = 0, 1 the products",String.raw`If $\operatorname{carry}(u,v)$ is one when $\widetilde u+\widetilde v\ge M$, and zero otherwise, the exponent of $P_t$ in $(J)$ is

$$r_t=\sum_{j=1}^{b-1}\{1-\operatorname{carry}(t,jt)\}=b-1-\left\lfloor\frac{\widetilde t b}{M}\right\rfloor.$$

The last identity telescopes $\lfloor\widetilde t(j+1)/M\rfloor-\lfloor\widetilde t j/M\rfloor=\operatorname{carry}(t,jt)$. `]],
    [528,["same identity for c = 0, gives\n","Delete the one nonunit term",String.raw`same identity for $c=0$, gives

$$\sum_{i=0}^{q-1}\left\lfloor\frac{c+ib}{q}\right\rfloor=c+\sum_{i=0}^{q-1}\left\lfloor\frac{ib}{q}\right\rfloor.$$

Applying division first by $M$, this yields

$$\sum_{i=0}^{q-1}\left\lfloor\frac{(\widetilde t+iM)b}{qM}\right\rfloor=\left\lfloor\frac{\widetilde t b}{M}\right\rfloor+\sum_{i=0}^{q-1}\left\lfloor\frac{ib}{q}\right\rfloor.$$

`]],
  ])
  for(const s of old.sections){
    const row=floors.get(s.page)
    if(row){
      const [from,until,math]=row
      const start=s.text.indexOf(from),end=s.text.indexOf(until)
      if(start<0||end<=start)throw Error('Recheck archival display on p. '+s.page)
      s.text=s.text.slice(0,start)+math+s.text.slice(end)
    }else s.text=s.text.replaceAll('$','ϖ')
  }
  add('riemann-hypothesis-v1',{...old,url:old.pdfUrl,workId:'riemann-hypothesis',
    domain:'Number theory',status:'superseded',supersededBy:'riemann-hypothesis',provenance:'Earlier reconstruction from Lean. The index restores ϖ and floor delimiters from the embedded fonts.'},null);

  const paper=json('src/config/rh-museum.release.json').paper;
  const manuscript=json('src/generated/rh-museum/manuscript.json');
  if(paper.doi!==manuscript.printedDoi || !paper.pdfOffered) throw Error('RH Museum manuscript and public record differ');
  const graph=json('src/generated/rh-museum/proof-graph.json');
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  const dependencies=graph.edges.map(({from,to,kind})=>{
    const u=nodes.get(from),v=nodes.get(to);
    return {sourceAnchor:u.anchor,sourceChapter:u.chapter,targetAnchor:v.anchor,targetChapter:v.chapter,kind};
  });
  const url='/riemann-hypothesis';
  const readerUrl=url+'/reader';
  const chapters=[{slug:'abstract',title:'Abstract',url:readerUrl,page:1},...manuscript.chapters,{slug:'references',title:'References'}];
  const pages=new Map(graph.nodes.map(n=>[n.chapter+'#'+n.anchor,n.page]));
  const sections=htmlSections('rh-museum/reader',chapters,readerUrl);
  for(const s of sections) for(const a of s.anchors){
    const value=pages.get(s.id+'#'+a.id);
    if(value)a.page=value;
  }
  for(const s of sections)for(const b of s.blocks||[]){
    const node=nodes.get(b.proves)||graph.nodes.find(n=>n.chapter===s.id&&n.anchor===b.anchor);
    if(!node)continue;
    if(b.kind==='proof'){
      b.proofTarget=node.kind.toLowerCase().replace(' ','-')+':'+node.number;
    }else{
      b.page=node.page;
      b.number=node.number;
      b.id=b.kind+'-'+node.number;
    }
  }
  add('rh-museum',{title:paper.title,domain:'Number theory',url:readerUrl,version:paper.version,
    doi:paper.doi,date:paper.date,pdfUrl:'/publications/rh-museum/'+paper.pdfFile,
    license:paper.zenodo.license,publicationStatus:paper.status,provenance:paper.statusSentence,
    extraction:'semantic-html',sections,dependencies},null);

  // Curated galleries are third-party reports. Use only the already hosted
  // CC BY manuscript and the site's own proof route for the external paper.
  const axiom=archive('axiom-math','Axiom Math');
  add('museum-axiom-math',{...axiom,domain:'Number theory',url:url+'/axiom-math',
    provenance:'Cited preprint by Axiom Math. The public local copy has a CC BY 4.0 licence.'},null);
  const openai=json('src/config/rh-museum.openai.json');
  const route=url+'/openai-erh/proof-route';
  add('museum-openai-erh',{title:openai.paper.title,domain:'Number theory',url:route,kind:'guide',
    author:openai.paper.author,version:openai.paper.edition,date:openai.paper.released,
    provenance:'Cited preprint. Only the museum’s own guide is indexed.',
    pdfUrl:json('src/generated/rh-museum/openai-graph.json').paperUrl,
    extraction:'editorial-guide',sections:openai.route.map(r=>({id:slug(r.id),title:r.title,url:route,
      text:[r.summary,...r.steps.map(s=>'## '+s.section+' '+s.title+'\n\n'+s.does)].join('\n\n')}))},null);
}

function editorialSources(add,problems){
  const book=site.monograph;
  add('monograph',{title:book.title,kind:'monograph',domain:'Source and readout',url:'/monograph',
    doi:book.doi,version:book.version,date:book.webDate,license:book.license,extraction:'mdx',
    sections:mdxChapters('monograph','/monograph')},null);
  for(const file of fs.readdirSync('content/articles').filter(f=>f.endsWith('.mdx'))){
    const {metadata:m,body}=frontMatter(read('content/articles/'+file));
    if(m.status!=='published')continue;
    const id=slug(file.slice(0,-4)),url='/articles/'+id;
    add('article-'+id,{kind:'article',title:m.title,url,date:date(m.date),version:date(m.updated),
      domain:(m.tags||[]).find(t=>!['notes','physics'].includes(t))||'Research articles',
      provenance:'Editorial article',extraction:'mdx',sections:[{id:'article',title:m.title,url,...markdown(body)}]},null);
  }
  for(const p of problems){
    const id=slug(p.slug),url='/problems/'+id,domain=p.domain||'Mathematical physics';
    add('problem-'+id,{kind:'problem',title:p.title,url,domain,maturity:p.maturity,
      provenance:'Published research target',extraction:'registry',
      sections:[{id:'target',title:p.title,url,text:p.target.trim()}]},null);
    // The legacy notes are kept on the original site explicitly as historical
    // drafts. They are neither new targets nor an authority for present claims.
  }
  for(const guide of json('content/consciousness/editorial.json').guides){
    const url='/consciousness/guides/'+slug(guide.slug);
    add('guide-'+guide.slug,{title:guide.title,url,domain:'Consciousness',kind:'guide',
      provenance:'Public explanatory guide',extraction:'editorial-guide',
      sections:guide.sections.map(s=>({id:slug(s.id),title:s.title,url,...chapterHtml(s.html)}))},null);
  }
  // Keep the site's noindex legacy pages out of the public machine export.
}

// Concept membership describes a publication history. It does not assert
// mathematical equivalence or automatic supersession of any result.
function attachDeposit(asset,registered,deposits){
  const companions={
    'quantum-source-technical-companion':'quantum-source-completions',
    'detector-interfaces-companion':'phase-to-record-conversion',
    'reader-methods-companion':'feedback-and-local-readout'
  };
  const {id}=asset;
  if(companions[id]){
    asset.companionTo=companions[id];
    asset.parentDoi=registered.get(companions[id])?.doi;
    if(!asset.parentDoi)throw Error('Companion requires published parent '+id);
  }
  const doi=asset.doi||asset.parentDoi;
  if(!doi?.startsWith('10.5281/zenodo.'))return;
  const deposit=deposits[doi];
  if(!deposit)throw Error('Unverified historical DOI '+doi);
  const {conceptDoi,publicationDate,versionIndex,depositTitle,license,pdfs}=deposit;
  if(license!=='cc-by-4.0'||!/^10\.5281\/zenodo\.\d+$/.test(conceptDoi))throw Error('Check deposit identity '+doi);
  Object.assign(asset,{conceptDoi,publicationDate,depositTitle,versionIndex,license,
    licenseUrl:'https://creativecommons.org/licenses/by/4.0/',workId:'zenodo-'+conceptDoi.split('.').at(-1),
    recordUrl:'https://zenodo.org/records/'+doi.split('.').at(-1)});
  if(!asset.pdfUrl&&pdfs.length===1)asset.pdfUrl=pdfs[0].url;
  if(asset.pdfUrl?.startsWith('/publications/')){
    const pdf=fs.readFileSync('public'+asset.pdfUrl);
    const digest=createHash('md5').update(pdf).digest('hex');
    const published=pdfs.find(f=>f.md5===digest);
    asset.pdfSha256=sha(pdf);
    asset.depositPdfUrl=published?.url||pdfs.find(f=>!/supplement/i.test(f.url))?.url;
    asset.pdfComparison=published?'Matches deposited PDF':'Site edition differs from the Zenodo file. Cite the specific text used and check the original before transferring claims.';
    if(asset.supplementPdfUrl){
      const supplement=fs.readFileSync('public'+asset.supplementPdfUrl);
      const match=pdfs.find(f=>f.md5===createHash('md5').update(supplement).digest('hex'));
      if(!match)throw Error('Check companion document version for '+id);
      asset.supplementPdfSha256=sha(supplement);
    }
  }else if(!pdfs.some(f=>f.url===asset.pdfUrl))throw Error('Unknown remote manuscript '+id);
}

export function sources(){
  const papers=yaml.load(read('content/papers.yaml')).papers.filter(p=>!p.id.startsWith('paper:edition:')&&!p.stagedArchiveOnly);
  const eligible=papers.filter(p=>p.visibility==='public');
  const registered=new Map(eligible.map(p=>[registrySlug(p),p]));
  const problems=yaml.load(read('content/problems.yaml')).problems.filter(p=>p.status==='public');
  if(registered.size!==eligible.length)throw Error('Duplicate publication slug');
  const output=new Map(),seen=new Set();
  const deposits=json('content/research-archive/deposits.json');
  function add(id,resource,registry=id){
    slug(id);
    const p=registered.get(registry);
    if(registry && !p){
      if(papers.some(candidate=>registrySlug(candidate)===registry))return;
      throw Error('Missing registered identity for '+registry);
    }
    if(output.has(id))throw Error('Duplicate research identity '+id);
    if(p && resource.doi && p.doi && resource.doi!==p.doi)throw Error('Inconsistent DOI for '+id);
    const asset=compact({
      id,title:p?.title,kind:'paper',status:'current',author:own,extraction:'markdown',
      url:p?.webUrl||'/papers/'+id,registryId:p?.id,category:p?.category,
      ...(p?extras(p):{}),...resource
    });
    if(!asset.title || !asset.domain || !asset.url || !asset.sections.length)throw Error('Incomplete research identity '+id);
    if(asset.version!=null||asset.doi)asset.version=String(asset.version??'').trim()||asset.doi||undefined;
    if(registry){
      seen.add(registry);
      asset.registryUrl='/papers/'+registry;
      const notes='content/manual/papers/'+registry+'.mdx';
      if(fs.existsSync(notes))asset.sections.push({id:'publication-notes',title:'Publication notes',
        url:asset.registryUrl,extraction:'mdx',...markdown(read(notes))});
    }
    const ids=new Set();
    asset.sections=asset.sections.filter(s=>s.text.trim()).map(s=>{
      if(ids.has(s.id))throw Error('Duplicate chapter '+id+'/'+s.id);
      ids.add(s.id);
      return s;
    });
    if(!asset.sections.length)throw Error('Empty research body '+id);
    for(const key of ['pdfUrl','texUrl','markdownUrl','supplementUrl','supplementPdfUrl']){
      if(asset[key]?.startsWith('/') && !fs.existsSync('public'+asset[key]))throw Error('Missing '+key+' for '+id);
    }
    attachDeposit(asset,registered,deposits);
    if(id==='rh-museum')asset.mathMacros=json('src/generated/rh-museum/katex-macros.json');
    if(asset.extraction==='markdown'&&asset.markdownUrl?.startsWith('/publications/')){
      const header=read('public'+asset.markdownUrl).match(/Mathematical macros used below:\n([\s\S]*?)\n-->/)
      if(header){
        const defs=header[1].split('\n').map(line=>{
          const m=line.match(/^(\\[a-zA-Z]+) = (.*)$/)
          if(!m)throw Error('Recheck mathematical notation in '+id)
          return [m[1],m[2]]
        })
        asset.mathMacros=Object.fromEntries(defs)
      }
    }
    output.set(id,asset);
  }
  loadRegistered(add,registered,problems);
  readingSources(add);
  editorialSources(add,problems);
  for(const id of registered.keys())if(!seen.has(id))throw Error('No public source adapter for registered paper '+id);
  return [...output.values()];
}

