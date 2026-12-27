import test from 'node:test'
import assert from 'node:assert/strict'
import {consolidateMatches} from './records.mjs'

const line='A history specifies a finite list of occurrences of shapes.'
const def={id:'one',paper:'p',section:'s',kind:'definition',origin:'pdf-math-transcription',text:'Def. '+line,offset:100}
const excerpt={...def,id:'two',text:line,offset:105,origin:'passage-match'}

test('One indexed occurrence for a numbered definition and the same automatic line',()=>{
  const rows=[def,excerpt]
  consolidateMatches(rows)
  assert.deepEqual(rows,[def])
})
test('Distinct occurrences and incompatible or ambiguous matches are preserved',()=>{
  for(const change of [{section:'s2'},{paper:'q'},{kind:'obstruction'},{offset:800},
                       {origin:'source-question'},{text:line+' A price is also given.'}]){
    const rows=[def,{...excerpt,...change}]
    consolidateMatches(rows)
    assert.equal(rows.length,2)
  }
  const rows=[def,excerpt,{...def,id:'other'}]
  consolidateMatches(rows)
  assert.equal(rows.length,3)
})
test('The source question takes precedence inside its paragraph and retains its requested ingredient',()=>{
  const context={...excerpt,kind:'problem',text:'Question. '+line,offset:0}
  const source={...def,origin:'source-question',text:line,kind:'problem',offset:10}
  const ingredient={...def,id:'three',kind:'ingredient',parent:'two'}
  const rows=[context,source,ingredient]
  consolidateMatches(rows)
  assert.deepEqual(rows.map(r=>r.id),['one','three'])
  assert.equal(ingredient.parent,'one')
})
