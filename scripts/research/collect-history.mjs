/**
 * Optional, networked archive acquisition. No credentials, no uploads.
 * Run explicitly from the repository root. The normal build runs offline.
 * Only retrieve PDFs from the exact public, author-owned, CC BY/CC0
 * Zenodo deposits already in the historical publication registry.
 */
import fs from 'node:fs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createHash} from 'node:crypto';
import yaml from 'js-yaml';

const run = promisify(execFile);
const folder = 'content/research-archive';
const tmp = 'tmp/research-archive';
for(const dir of [folder, tmp, 'research-audit']) fs.mkdirSync(dir, { recursive:true });
const hash = (algorithm, body) => createHash(algorithm).update(body).digest('hex');
const papers = yaml.load(fs.readFileSync('content/papers.yaml','utf8')).papers;
const jobs = papers.filter(p => ['historical','superseded'].includes(p.category || 'historical') &&
  p.visibility==='public' && Number.isSafeInteger(p.zenodo) && !p.id.startsWith('paper:edition:'));
const errors = [];
const limit = 50_000_000;
const curl = process.platform==='win32' ? 'curl.exe' : 'curl';
const fetchFile = async (url, size=limit) => (await run(curl, [
  '--disable', '--silent', '--show-error', '--fail', '--max-time','40',
  '--max-filesize',String(size), '--proto','=https', url
], {encoding:'buffer', maxBuffer:size, windowsHide:true})).stdout;
async function acquire(record) {
  const id = record.zenodo;
  const out = folder+'/'+id+'.json';
  if(fs.existsSync(out)) return;
  const base = 'https://zenodo.org/api/records/'+id;
  const metaFile = tmp+'/'+id+'.json';
  const json = fs.existsSync(metaFile) ? fs.readFileSync(metaFile) : await fetchFile(base,1_000_000);
  const {id:returned, metadata:m, files} = JSON.parse(json);
  if(+returned!==id || m.doi!=='10.5281/zenodo.'+id || (record.doi && record.doi!==m.doi)) throw Error('Deposit identity differs');
  if(m.access_right!=='open' || !['cc-by-4.0','cc-zero','cc0-1.0'].includes(m.license?.id)) throw Error('Review licence '+m.license?.id+' and access '+m.access_right);
  if(m.creators.length!==1 || !/^(Rodgers,? Jeremy|Jeremy,? Rodgers)$/i.test(m.creators[0].name)) throw Error('Review author credit');
  fs.writeFileSync(metaFile, json);
  const pdfs = files.filter(f=>/\.pdf$/i.test(f.key));
  if(pdfs.length!==1) throw Error('Select from '+pdfs.length+' PDFs');
  const f = pdfs[0];
  if(/[/\\]/.test(f.key) || f.size>limit) throw Error('Invalid filename or oversize PDF');
  const url = base+'/files/'+encodeURIComponent(f.key)+'/content';
  const pdfFile = tmp+'/'+id+'.pdf';
  const pdf = fs.existsSync(pdfFile) ? fs.readFileSync(pdfFile) : await fetchFile(url);
  if(!pdf.subarray(0,5).equals(Buffer.from('%PDF-')) || pdf.length!==f.size || f.checksum!=='md5:'+hash('md5',pdf)) throw Error('PDF differs from Zenodo checksum');
  fs.writeFileSync(pdfFile,pdf);
  const {stdout} = await run(process.env.PDFTOTEXT || 'pdftotext',['-enc','UTF-8','-eol','unix',pdfFile,'-'],{encoding:'utf8',maxBuffer:limit,windowsHide:true});
  const pages = stdout.replace(/\f\s*$/,'').split('\f').map(s=>s.trim().replace(/[\x00-\x08\x0B\x0E-\x1F]/g,''));
  if(pages.every(x=>x.length<60)) throw Error('No substantive text layer');
  const data = {record:id, doi:m.doi, title:m.title, date:m.publication_date, version:m.version,
    author:'Jeremy Rodgers', license:m.license.id,
    attribution:'Text extracted by pdftotext. Character order and formulae can differ. Check the cited page of the PDF.',
    pdfUrl:'https://zenodo.org/records/'+id+'/files/'+encodeURIComponent(f.key), pdfSha256:hash('sha256',pdf),
    textSha256:hash('sha256',JSON.stringify(pages)), pages};
  fs.writeFileSync(out,JSON.stringify(data,null,2)+'\n');
  console.log('Read',id,pages.length,'pages');
}
const queue = jobs.filter(x=>!fs.existsSync(folder+'/'+x.zenodo+'.json'));
async function worker(){
  while(queue.length){
    const job=queue.shift();
    try { await acquire(job); }
    catch(e){
      const reason = e.stderr?.toString().trim() || e.message;
      console.warn('Skipped',job.zenodo,reason);
      errors.push({record:job.zenodo,reason});
    }
    await new Promise(resolve=>setTimeout(resolve,400));
  }
}
await Promise.all([worker(),worker()]);
fs.writeFileSync('research-audit/archival-access.json', JSON.stringify({
  attempted:jobs.length, acquired:jobs.length-errors.length, errors:errors.sort((a,b)=>a.record-b.record)
},null,2)+'\n');
console.log('Acquired',jobs.length-errors.length,'of',jobs.length);

