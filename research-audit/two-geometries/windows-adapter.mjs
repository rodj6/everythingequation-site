/** Windows test copy of the isolated CI adapter, never the application builder.
 * Run only after installing the pins in tmp/tg-run/adapter. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const builder='tmp/tg-run/adapter/node_modules/@vercel/next/'
const lib=builder+'dist/adapter/'
const input=fs.readFileSync(lib+'index.js','utf8')
assert.equal(process.platform,'win32')
assert.equal(JSON.parse(fs.readFileSync(builder+'package.json')).version,'24.0.0')
assert.equal(JSON.parse(fs.readFileSync(builder+'../build-utils/package.json')).version,'14.22.0')
const from=input.indexOf('await import_promises.default.symlink(\n            import_node_path.default.relative(')
const to=input.indexOf(').catch((err) => {',from)
assert.ok(from>0&&to>from&&to-from<370&&input.slice(from,to).includes('prerenderFunctionDir'))
const withJunction=input.slice(0,from)+'await import_promises.default.symlink(parentFunctionDir, prerenderFunctionDir, "junction"'+input.slice(to)
const result=withJunction.replaceAll('import_node_path.default.posix.relative(', 'windowsRelative(')
assert.ok(result.includes('fallback: prerenderFallbackPath ? windowsRelative('))
const helper='\nfunction windowsRelative(from, to) { return require("node:path").relative(from,to).split(require("node:path").sep).join("/") }\n'
fs.writeFileSync(lib+'windows-test.cjs',result+helper)
console.log('Official adapter SHA-256',createHash('sha256').update(input).digest('hex'))
console.log('Windows fixture SHA-256',createHash('sha256').update(result+helper).digest('hex'))

