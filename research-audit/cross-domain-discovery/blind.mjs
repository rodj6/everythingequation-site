/**
 * Black-box HTTP audit. Only reads the supplied loopback site, via GET.
 * Node 20+. No browser, script evaluation, local site files, or third-party libraries.
 * Usage: node blind.mjs --replay (writes blind-replay.json next to the script)
 */
import {writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const origin = 'http://127.0.0.1:3227';
const headers = {'accept':'text/markdown, text/plain, text/html, application/json, */*;q=0.1'};
const digest = b => createHash('sha256').update(b).digest('hex');
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|amp|gt|lt|quot|apos|nbsp|ndash|mdash|hellip|rsquo|lsquo|rdquo|ldquo);/gi, (_,n)=>{
    if(n[0]==='#') {
        const code = n[1]==='x' ? parseInt(n.slice(2),16) : Number(n.slice(1));
        return Number.isInteger(code) && code>=0 && code<=0x10ffff ? String.fromCodePoint(code) : _;
    }
    return ({amp:'&',gt:'>',lt:'<',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',hellip:'…',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“'})[n]??_;
});
const cleanHTML = body => decode(body.replace(/<\/?(?:h[1-6]|li|p|div|section|article|br|tr|header|footer|title|main|blockquote)\b[^>]*>/ig,'\n').replace(/<[^>]+>/g,' ')).replace(/[ \t]+/g,' ').replace(/ *\n\s*/g,'\n').trim();
function extract(text,type,url){
    const html = type.includes('html');
    const visible = html ? text.replace(/<(script|style|template|svg)\b[^>]*>[\s\S]*?<\/\1\s*>|<!--[\s\S]*?-->/ig,' ') : text;
    const links = [];
    function add(href,label){
        if(!href) return;
        try{
            const resolved = new URL(href,url);
            if(!['http:','https:'].includes(resolved.protocol)) return;
            const dest = resolved.origin === origin ? resolved.pathname+resolved.search+resolved.hash : resolved.href;
            if(!links.some(l=>l.href===href && l.label===label)) links.push({href,label,dest});
        }catch{}
    }
    if(html){
        for(const m of visible.matchAll(/<a\b[^>]*?\shref\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a\s*>/ig)) add(decode(m[1]??m[2]??m[3]),cleanHTML(m[4]));
    }else{
        for(const m of visible.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) add(m[2],m[1]);
        for(const m of visible.matchAll(/https?:\/\/[^\s)"<>\]]+/g)) if(!links.some(l=>l.href===m[0])) add(m[0],'');
    }
    const anchors = html ? [...visible.matchAll(/\s(?:id|name)=(?:"([^"]+)"|'([^']+)')/ig)].map(m=>decode(m[1]??m[2])) : [];
    return {anchors, text:html ? cleanHTML(visible) : visible, links};
}
function allowed(path){
    const url = new URL(path,origin);
    if(url.origin!==origin || url.username || url.password || url.hash) throw Error('Only local, fragment-free URLs allowed.');
    return url;
}
async function get(path,purpose,log){
    const url = allowed(path);
    const start = performance.now();
    const req = {i:log.requests.length+1,when:new Date().toISOString(),method:'GET',path:url.pathname+url.search,purpose};
    const res = await fetch(url,{headers,redirect:'manual',signal:AbortSignal.timeout(70000)});
    const data = Buffer.from(await res.arrayBuffer());
    const type = res.headers.get('content-type')||'';
    const parsed = (/text|json|xml|markdown/i.test(type) || path.endsWith(".jsonl")) ? extract(data.toString('utf8'),type,url) : {text:'',links:[],signature:data.subarray(0,5).toString('ascii')};
    Object.assign(req,{status:res.status,headers:Object.fromEntries(res.headers.entries()),decodedBytes:data.length,sha256:digest(data),ms:Math.round(performance.now()-start),...parsed});
    log.requests.push(req);
    log.count = log.requests.length;
    log.decodedBytes = log.requests.reduce((n,r)=>n+r.decodedBytes,0);
    console.log(req.i, req.status, req.decodedBytes, req.path);
    return req;
}

const indexes = ['/llms.txt'];  // The sole starting point is the public text index.
const log = {origin,headers,redirect:'manual',requests:[],count:0,decodedBytes:0};
const resultfile = new URL('./blind-replay.json',import.meta.url);
function local(url) {
    const u = new URL(url, origin);
    if(u.origin!==origin && u.origin!=='https://everythingequation.com') throw Error('External URL refused');
    return u.pathname+u.search;
}
async function request(ref,why,repeat=false) {
    const dest = local(ref), prev=log.requests.find(r=>r.path===dest);
    if(prev && !repeat) return prev;
    return await get(dest,why,log);
}
const asJson=r=>JSON.parse(r.text);
const index=await request(indexes[0],'Find the instrument index and questions.');
const followLabel=(label)=>index.links.find(l=>label.test(l.label))?.href;
const instruments=asJson(await request(followLabel(/^instrument index$/i),'Find Tensors by public label.'));
const tensor=instruments.instruments.find(i=>/tensors/i.test(i.name));
const questions=asJson(await request(followLabel(/^Research questions and evidence$/i),'Locate question trails.'));
const choose = [
    q=>q.instruments.includes(tensor.id),
    q=>/finite word/i.test(q.title)&&/cone/i.test(q.title),
    q=>/multiset/i.test(q.title)&&/operator/i.test(q.title),
    q=>/moment rank/i.test(q.title)
];
const selected=choose.map(fn=>questions.questions.find(fn));
const trails=[];
for(const q of selected) trails.push(asJson(await request(q.path,q.title)));
const saved=trails[0].illustrations.find(i=>i.instrument===tensor.id);
const html=await request(saved.examples[0],'Review the illustrated tensor example.');
const endpoints=trails.flatMap(t=>t.endpoints);
for(const e of endpoints) await request(e.url,'Read the chapter for '+e.title);
for(const e of endpoints) await request(e.pdf,'Check PDF and checksum for '+e.paper);
const sample=asJson(await request(endpoints[0].workIndex,'Inspect work attribution for the descent result.'));
let bib=await request(questions.works,'Cross-check publication metadata.');
if(/octet-stream/i.test(bib.headers['content-type'])) {
    // Reproduce the original MIME-only reader's retry by file extension.
    bib=await request(questions.works,'Retry explicitly as UTF-8 JSONL following binary MIME response.',true);
}
const works=bib.text.trim().split('\n').map(line=>JSON.parse(line));
const lookup=ref=>log.requests.find(r=>r.path===local(ref));
const anchorOK=ref=>lookup(ref).anchors.includes(new URL(ref,origin).hash.slice(1));
log.scope='Decoded HTTP response bodies, including the observed JSONL retry. Local GET only. No JS execution, PDF rendering, external fetches or review of website files.';
log.discovery={entry:index.path,instrument:tensor,saved,guideExcerpt:html.text.split('What changes').at(-1).split('Follow the mathematics')[0].trim(),matchesCitedSource:tensor.sources[0].record===saved.cited};
log.trails=trails.map((t,i)=>({
    path:selected[i].path, scope:t.scope, discovery:t.discovery, 
    endpoints:t.endpoints.map(e=>{
        const source=lookup(e.url), w=works.find(v=>v.id===e.paper), pdf=lookup(e.pdf);
        const hash=w.pdfSha256??w.sha256, ev=t.discovery.evidence.find(v=>v.id===e.id);
        const proofLocators=e.proofLocators.map(p=>({url:p.url,status:p.status,anchorOK:anchorOK(p.url)}));
        const title=e.title.match(/^(?:Proposition|Theorem) [A-Z0-9]+\.\d+/)?.[0]??e.title;
        const pos=e.kind==='ingredient'?source.text.search(/OP4\. Decidability|Exact remaining witness-rigidity/):source.text.indexOf(title);
        return {
            id:e.id,kind:e.kind,origin:e.origin,status:e.status,review:e.review,parent:e.parent,url:e.url,
            chapterRequest:source.i,anchorOK:anchorOK(e.url),proofLocators,
            excerpt:pos<0 ? null : source.text.slice(pos,pos+400),
            title:w.title,author:w.author,edition:e.edition,doi:w.doi,publication:w.recordUrl,
            pdfRequest:pdf.i, pdf:e.pdf, pdfAnchor:ev.page?e.pdf+'#page='+ev.page:null,
            transcriptionWarning:e.transcriptionWarning, qualification:ev.qualification,
            digestField:w.pdfSha256?'pdfSha256':'sha256',expected:hash,
            pdfOK:pdf.signature==='%PDF-' && pdf.sha256===hash && w.pdfUrl===e.pdf && (!ev.pdfSha256 || ev.pdfSha256===hash)
        };
    })
}));
const refs=log.trails.flatMap(t=>t.endpoints);
const proofs=refs.flatMap(e=>e.proofLocators);
log.checks={
    success:log.requests.filter(r=>r.status===200).length, sourceAnchors:refs.filter(e=>e.anchorOK).length, 
    proofAnchors:proofs.filter(p=>p.anchorOK).length, pdfMatches:new Set(refs.filter(e=>e.pdfOK).map(e=>e.pdf)).size,
    sampleAttribution:sample.author===refs[0].author,
    allOK:log.requests.every(r=>r.status===200) && refs.every(e=>e.pdfOK&&e.anchorOK&&e.excerpt) && proofs.every(p=>p.anchorOK) && sample.author===refs[0].author && log.discovery.matchesCitedSource
};
// Independent finite examples, separate from statements attributed to the cited works.
function relation(blocks){
    const edges=[];
    for(const [a,b] of blocks) for(let h=1;h<=4/(a*b);h++) for(let i=1;i<=a;i++) for(let j=1;j<=b;j++){
        const id=[a,b,h].join('.');
        edges.push([id+'.'+j,id+'.'+i,id+'.'+i+'.'+j]);
    }
    return edges;
}
function profile(triples){
    const cuts=[0,1,2].map(axis=>{
        const rows=new Map(),cols=new Set();
        for(const t of triples) {
            rows.set(t[axis],(rows.get(t[axis])||0)+1);
            cols.add(t.filter((_,i)=>i!==axis).join('/'));
        }
        return {degrees:[...rows.values()].sort(),nonemptyColumns:cols.size};
    });
    const x=[...new Set(triples.map(t=>t[0]))];
    let cycles=0;
    for(const [i,u] of x.entries()) for(const v of x.slice(i+1)){
        const shared=triples.filter(t=>t[0]===u&&triples.some(s=>s[0]===v&&s[1]===t[1])).length;
        cycles+=shared*(shared-1)/2;
    }
    return {cuts,cycles};
}
const f=x=>(1-Math.exp(-x))/x;
const A=profile(relation([[1,1],[2,2]])),B=profile(relation([[1,2],[2,1]]));
log.examples={
    tensor:{A,B,gap:(2-2**(2/3))**2},
    cone:{signedRow:[-1/2,3/2],pairings:[[3,1],[1,3]].map(([x,y])=>(-x+3*y)/8)},
    moments:{T:[1,3],Z:[1,1],first:[0,1,2].map(j=>1+3**j),oneMode:[0,1,2].map(j=>2*2**j)},
    operator:{rates:[1,2],time:1,rotation:'45 degrees',diagonalOffEntry:0,rotatedOffEntry:(f(1)-f(2))/2}
};
log.checks.examplesOK=JSON.stringify(A.cuts)===JSON.stringify(B.cuts)&&A.cycles===1&&B.cycles===0&&
    log.examples.cone.pairings.join(',')==='0,1'&&log.examples.moments.first.join(',')==='2,4,10'&&
    log.examples.moments.oneMode.join(',')==='2,4,8'&&log.examples.operator.rotatedOffEntry>0;
log.requests=log.requests.map(({links,text,anchors,...r})=>r);
console.log(log.count,log.decodedBytes,log.checks);
if(!log.checks.allOK || !log.checks.examplesOK) {
    console.error(refs.filter(r=>!r.anchorOK||!r.pdfOK||!r.excerpt).map(r=>r.id));
    process.exitCode=1;
}
await writeFile(resultfile, JSON.stringify(log,null,2)+'\n');
