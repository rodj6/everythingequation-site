/** Inspect each legacy programme search finding without altering its verdict. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
const get=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const input=get('research-audit/two-geometries/legacy-checks.json')
const affected=input['paper-integration'].additionalBuiltFailures
const lead='Consciousness search lacks '
const live=get('.next/server/app/source-readout/search.json.body')
const ids=new Set(live.map(row=>row.url))
for(const item of affected){
 assert.ok(item.startsWith(lead+'/source-readout/'),item)
 const url=item.slice(lead.length)
 assert.ok(ids.has(url),url)
}
assert.equal(input['spectral-editions'].additionalBuiltFailures.length,0)
console.log(affected.length,'out of',affected.length,'legacy search findings have exact URLs in /source-readout/search.json')

