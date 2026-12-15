/**
 * Optional public metadata audit for registered older publications. Requires
 * curl. Do not run in builds. Inspect the changes and refresh the research index.
 * The normal build reads the checked-in identity records with no network access.
 */
import fs from 'node:fs';
import {promisify} from 'node:util';
import {execFile} from 'node:child_process';
import assert from 'node:assert/strict';

const run=promisify(execFile),dir='tmp/research-archive';
fs.mkdirSync(dir,{recursive:true});
const {report}=JSON.parse(fs.readFileSync('research-audit/retrospective-inventory.json','utf8'));
const records={};
for(const p of report.filter(p=>p.doi?.startsWith('10.5281/zenodo.'))){
  const id=p.doi.split('.').at(-1);
  assert(/^\d+$/.test(id));
  const file=dir+'/'+id+'.json';
  if(!fs.existsSync(file)||process.argv.includes('--refresh')){
    const {stdout}=await run(process.platform==='win32'?'curl.exe':'curl',
      ['--disable','--fail','--show-error','--silent','--max-time','20','https://zenodo.org/api/records/'+id],
      {maxBuffer:1_000_000,windowsHide:true});
    fs.writeFileSync(file,stdout);
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  const {metadata:m,files,id:record,conceptdoi}=JSON.parse(fs.readFileSync(file,'utf8'));
  assert(String(record)===id&&m.doi===p.doi&&/^10\.5281\/zenodo\.\d+$/.test(conceptdoi));
  assert(m.access_right==='open'&&m.license?.id==='cc-by-4.0','Review changed permissions '+p.id);
  assert(m.creators.length===1&&/^(Rodgers,? Jeremy|Jeremy,? Rodgers)$/i.test(m.creators[0].name),'Review author credit '+p.id);
  const pdfs=files.filter(f=>/\.pdf$/i.test(f.key));
  assert(pdfs.length>=1&&pdfs.every(f=>!/[\\/]/.test(f.key)&&/^md5:[a-f\d]{32}$/i.test(f.checksum)));
  records[m.doi]={
    conceptDoi:conceptdoi,publicationDate:m.publication_date,depositTitle:m.title,license:m.license.id,
    versionIndex:m.relations.version[0].index,
    pdfs:pdfs.map(f=>({url:'https://zenodo.org/records/'+id+'/files/'+encodeURIComponent(f.key),
      bytes:f.size,md5:f.checksum.split(':')[1]})).sort((a,b)=>a.url<b.url?-1:1)
  };
}
const data=Object.fromEntries(Object.keys(records).sort().map(key=>[key,records[key]]));
fs.writeFileSync('content/research-archive/deposits.json',JSON.stringify(data,null,2)+'\n');
console.log(Object.keys(records).length,'DOIs grouped into',new Set(Object.values(records).map(x=>x.conceptDoi)).size,'Zenodo concept records.');

