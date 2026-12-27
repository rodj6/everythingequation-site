import test from 'node:test'
import assert from 'node:assert/strict'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
import {formatExcerpt} from '../../src/app/discovery/excerpt-format.ts'
import {tableGrids} from './source-text.mjs'

const format=text=>formatExcerpt(excerptMath(text,false),'/research/work/unit#theorem')
const pieces=rows=>rows.flatMap(r=>r.children?[r,...pieces(r.children)]:[r])

test('headings, bold labels and source links leave nested mathematics intact',()=>{
 const text='#### A row $u^*$\n\n**Theorem 4.1 ($A_{*}$).** *Proof.* See [Lemma $B$](#lemma).'
 const all=pieces(format(text))
 assert.deepEqual(all.map(p=>p.tag).filter(Boolean),['heading','strong','em','link'])
 assert.deepEqual(all.map(p=>p.tex).filter(Boolean),['u^*','A_{*}','B'])
 assert.equal(all.find(p=>p.tag==='link').href,'/research/work/unit#lemma')
})
test('a mathematical expression, a plain bracket or an unsafe path is never a link',()=>{
 const text=String.raw`$[A](t) \times B^*$, [B](t), [C](javascript:f), [D](//bad.org), [E](/\bad.org), ![picture](/file.png)`
 assert.equal(pieces(format(text)).filter(p=>p.tag).length,0)
 assert.equal(format('[A](https://example.org/a%20b.pdf)')[0].href,'https://example.org/a%20b.pdf')
 assert.equal(format('[A](/papers)')[0].href,'/papers')
})
test('reader tables carry grouped rows, empty cells and merged headings',()=>{
 const [g]=tableGrids('<table><thead><tr><th colspan="2" scope="colgroup">Pair</th></tr></thead>'+
   '<tbody><tr><th rowspan="2" scope="rowgroup">Case</th><td>A</td></tr><tr><td></td></tr></tbody></table>')
 assert.deepEqual(g.groups[0].rows[0].cells,[{text:'Pair',scope:'colgroup',colSpan:2}])
 assert.deepEqual(g.groups[1].rows[0].cells[0],{text:'Case',scope:'rowgroup',rowSpan:2})
 assert.deepEqual(g.groups[1].rows[1].cells,[{text:''}])
})
