/** Shared parser for article and graph rendering. Collect macro bodies
 * as data without executing or expanding any TeX source. */
function balanced(s,i) {
  if (s[i]!=='{') throw Error(s.slice(i-20,i+30))
  let d=1
  for(let j=i+1;j<s.length;j++){
    if(s[j]==='\\')j++
    else if(s[j]==='{')d++
    else if(s[j]==='}'&&!--d)return [s.slice(i+1,j),j+1]
  }
  throw Error('unclosed group '+s.slice(i,i+75))
}
export function commands(s,re,fn){
 let o='',i=0
 for(;;){
  re.lastIndex=i
  const m=re.exec(s)
  if(!m)return o+s.slice(i)
  const [body,end]=balanced(s,re.lastIndex)
  o+=s.slice(i,m.index)+fn(body,m); i=end
 }
}

export function authorMacros(source){
 const macros={}
 commands(source,/\\(newcommand|DeclareMathOperator)\{(\\\w+)\}(?:\[\d\])?/g,(v,m)=>macros[m[2]]=m[1]==='newcommand'?v:'\\operatorname{'+v+'}')
 return macros
}
