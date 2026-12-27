// Run from the site root with node research-audit/arithmetic-observatory/verify-mathematics.mjs.
// --record refreshes the deterministic audit snapshot after all assertions pass.
// --check also verifies that the recorded evidence matches this implementation.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const location = new URL('../../src/app/arithmetic/observatory/engine/', import.meta.url);
const evidence = new URL('math-checks.json', import.meta.url);
const scripts = ['return', 'marks', 'math', 'layers', 'experiments', 'signs', 'tensors'];
const files = scripts.map(name => readFileSync(new URL(name + '.js', location), 'utf8').replaceAll('\r\n', '\n'));
const sha = data => createHash('sha256').update(data).digest('hex');
const report = {
  tests: sha(readFileSync(new URL(import.meta.url), 'utf8').replaceAll('\r\n', '\n')),
  engine: Object.fromEntries(scripts.map((name,i) => [name + '.js', sha(files[i])])),
  instruments: {},
};

// Load the actual arithmetic and layout routines as one scope, as in the client.
// The drawing probe records coordinates and labels. It is not a raster test.
const noop = () => {};
const drawing = {
  moving:false, // Match the initial, resting canvas state in engine/draw.js.
  ink:'ink', ice:'ice', gold:'gold', teal:'teal', indigo:'indigo', white:'white',
  muted:'muted', rose:'rose', faint:'faint', serif:'serif', mono:'mono',
  tag:noop, note:noop, badge:noop, legend:noop, dial:noop, haze:noop, disk:noop, ring:noop, rect:noop,
  ticks:noop, stroke:noop, fill:noop, chooseA:noop, setDepth:noop, smallScreen:false,
  tray:noop,slab:noop,tone:colour=>colour,
  ctx:{beginPath:noop,moveTo:noop,lineTo:noop,closePath:noop,bezierCurveTo:noop,
    rect:noop,ellipse:noop,fill:noop,createRadialGradient:()=>({addColorStop:noop}),
    createLinearGradient:()=>({addColorStop:noop})},
  spectrum:Array(9).fill('axis'),
  rad:(i,n)=>2*Math.PI*i/n,
  poly:noop, arrow:noop, line:noop, txt:noop, dot:noop, hit:noop,
  at:(x,y,r,t) => [x+r*Math.cos(t),y+r*Math.sin(t)]
};
const api = runInNewContext(files.join('\n') + '\n;({init,domain,factors,divisors,val,fmt,operation,carries,' +
  'ReturnMath,MarkMath,drawFactors,drawResidues,drawImage,drawScale,drawFlags,drawReturn,'+
  'drawMotion,drawMarks,drawABC,drawSigns,drawTensor})', drawing);
const state = (scene, options) => ({...api.init(), scene, ...options});
const sample = (scene, options) => api.domain(state(scene, options));
const arrayEqual = (actual, expected) => assert.deepEqual(structuredClone(actual), expected);
const draw = (name, scene, options, step = 0) => {
  const calls = {};
  for (const fn of ['rect','ellipse','moveTo','lineTo']) {
    const output=calls['canvas'+fn]=[];
    drawing.ctx[fn]=(...args)=>{
      assert.ok(args.every(a=>typeof a==='boolean'||Number.isFinite(a)));
      output.push(args);
    };
  }
  for (const fn of ['hit','dot','line','txt','disk','arrow','poly','tag','badge','rect','tray','slab']) {
    calls[fn] = [];
    drawing[fn] = (...args) => {
      assert.ok(args.every(a => typeof a !== 'number' || Number.isFinite(a)));
      calls[fn].push(args);
    };
  }
  const s = state(scene, options);
  api[name](s,api.domain(s),{yaw:0.75,pitch:0.88},0,step);
  return calls;
};
function instrument(name, check, examples) {
  const counts = {};
  check((group, quantity = 1) => { counts[group] = (counts[group] || 0) + quantity; });
  report.instruments[name] = {counts, examples:examples()};
  if(!process.argv.includes('--preview'))console.log('PASS', name, counts);
}
const near = (actual, expected, absolute = 1e-12) =>
  assert.ok(Math.abs(actual - expected) <= absolute, actual + ' ≠ ' + expected + ' ± ' + absolute);
const range = n => Array.from({length:n}, (_,i) => i);
const times = xs => xs.reduce((a,b) => a*b,1);
const norm = x => Math.hypot(...x);
const mod = (a,n) => (a%n+n)%n;
const gcd = (a,b) => {
  let x = BigInt(a), y = BigInt(b);
  while(y !== 0n) [x,y] = [y,x%y];
  return Number(x < 0n ? -x : x);
};

// Independent prime table for A, B, A+B and primitive triples.
const limit = 19998;
const primePowers = Array.from({length:limit+1},() => []);
for(let p=2;p<=limit;++p) {
  if(primePowers[p].length) continue;
  for(let q=p;q<=limit;q*=p) {
    for(let n=q;n<=limit;n+=q) {
      if(q===p) primePowers[n].push([p,1]);
      else primePowers[n].at(-1)[1]++;
    }
  }
}
const primes = range(10000).filter(p => primePowers[p]?.[0]?.[0] === p);
const orderAt = (n,p) => n===0 ? Infinity : primePowers[Math.abs(n)].find(x => x[0]===p)?.[1] ?? 0;
const support = (...nums) => [...new Set(nums.flatMap(n => primePowers[n].map(x=>x[0])))].sort((a,b)=>a-b);
const witnesses = [
  [1,1],[1,3],[3,1],[2,168],[12,5],[12,30],[13,29],[30,19],[210,12],[210,330],
  [14,15],[1024,81],[8192,729],[8192,8192],[2310,4199],[7560,9240],[9973,9999],
  [9999,9973],[9999,9999],[1,9999],[9999,1],[9998,9999]
];
const smallPairs = n => range(n*n).map(i => [1+i%n,1+Math.floor(i/n)]);

instrument('Divisors', count => {
  for(let n=1;n<=limit;n++) { arrayEqual(api.factors(n),primePowers[n]); count('sieve comparisons'); }
  for(const [a,b] of witnesses) {
    [a,b,a+b,a*b,gcd(a,b),a*b/gcd(a,b)].forEach((x,op) => {
      assert.equal(api.operation(a,b,op),x);
      count('operations');
    });
  }
  for(const n of [...range(512).map(i=>i+1),...witnesses.map(([a,b])=>a*b)]) {
    const {nodes,edges,highest,levels} = api.divisors(n);
    const all = new Set();
    for(let d=1;d*d<=n;d++) if(n%d===0) {all.add(d);all.add(n/d);}
    const sorted = [...all].sort((a,b)=>a-b);
    arrayEqual(nodes.map(x=>x.d),sorted);
    const expected = [];
    const ranks = new Map([[1,0]]);
    for(const d of sorted) {
      for(const q of sorted) {
        if(q>d) break;
        if(d%q || q<2 || (primePowers[q]?.[0]?.[0]!==q)) continue;
        const rank = ranks.get(d/q)+1;
        if(ranks.has(d)) assert.equal(ranks.get(d),rank);
        ranks.set(d,rank);
        expected.push([d/q,d,q,rank]);
      }
    }
    arrayEqual(edges.map(({from,to,p,r})=>[from,to,p,r]), expected);
    for(const {d,r} of nodes) {
      assert.equal(r,ranks.get(d));
      assert.ok(levels[r].some(node=>node.d===d));
    }
    assert.equal(highest,ranks.get(n));
    count('complete intervals');
    count('cover relations',edges.length);
  }
  for(const [a,b] of [[1,1],[12,30],[8192,8192],[2310,4199]]) {
    const options={a,b,op:3,metric:1};
    const d=sample(0,options);
    const picture=draw('drawFactors',0,options,d.highest);
    assert.equal(picture.hit.length,d.nodes.length);
    if(a*b>1) {
      const rows=picture.hit.map(([,y,,label])=>[+label.split(' ')[0],y]);
      const bottom=rows.find(([n])=>n===1)[1],top=rows.find(([n])=>n===a*b)[1];
      for(const [n,y] of rows) near((bottom-y)/(bottom-top),Math.log(n)/Math.log(a*b));
    }
    count('log-height points',picture.hit.length);
  }
}, () => {
  const {n,highest,nodes,edges} = sample(0,{a:12,b:30,op:5});
  return {a:12,b:30,lcm:n,omega:highest,divisors:nodes.length,covers:edges.length};
});

function rank3(x) {
  const [a,b,c,d,e,f,g,h,i] = x;
  if(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)) return 3;
  for(const [r,s] of [[0,1],[0,2],[1,2]]) for(const [u,v] of [[0,1],[0,2],[1,2]]) {
    if(x[r*3+u]*x[s*3+v]!==x[r*3+v]*x[s*3+u]) return 2;
  }
  return x.some(Boolean) ? 1 : 0;
}
instrument('Residues', count => {
  for(const [a,b] of witnesses) {
    for(const p of [2,3,5,7,11,31,9973]) for(const k of range(11)) {
      const q = BigInt(p)**BigInt(k);
      const d = sample(1,{a,b,p,k});
      assert.equal(d.q,q);
      assert.equal(d.va,orderAt(a,p)); assert.equal(d.vb,orderAt(b,p));
      assert.equal(d.equal,orderAt(a-b,p));
      assert.equal(k<=d.equal,BigInt(a)%q===BigInt(b)%q);
      const rows = api.carries(a,b,p,k);
      assert.equal(rows.length,k);
      for(const [h,r] of rows.entries()) {
        const base = BigInt(p)**BigInt(h);
        const digit = x => Number((BigInt(x)/base)%BigInt(p));
        const carry = m => Number((BigInt(a)%m+BigInt(b)%m)/m);
        arrayEqual(r,{x:digit(a),y:digit(b),z:digit(a+b),incoming:carry(base),out:carry(base*BigInt(p))});
      }
      count('depth and carry tests');
    }
    for(const block of range(3)) for(const k of range(11)) {
      const d = sample(1,{res:2,a,b,k,block});
      const axes = [[a],[a,b],[1,1]][block];
      const ps = support(a,...(block?[b]:[]));
      const modulus = ps.reduce((m,p)=>m*BigInt(p)**BigInt(k),1n);
      // Scalar quotient size is gcd with the complete observation modulus.
      assert.equal(d.seen,times(axes.map(v=>gcd(v,modulus))));
      assert.equal(d.rank,axes.length);
      assert.equal(d.index,times(axes));
      arrayEqual(d.bars,(ps.length?ps:[2,3]).map(p=>({p,ex:axes.map(n=>orderAt(n,p))})));
      count('index reconstructions');
    }
  }
  for(const p of [2,3,5,7]) for(const h of [1,2]) for(const alt of [0,1]) {
    const {m} = sample(1,{res:1,p,h,alt});
    assert.equal(m.Q,p**(2*h));
    assert.equal(rank3(m.X),2);
    assert.equal(rank3(m.Y),1+alt);
    assert.equal(m.rank,rank3(m.Y));
    m.X.forEach((x,i)=>assert.equal(mod(x-m.Y[i],m.Q),0));
    near(m.norm,norm(m.X));
    near(m.bound,1-Math.log(norm(m.X))/Math.log(m.Q));
    assert.ok(m.bound<=m.rank/2);
    count('matrix pairs');
  }
  for(const [a,b,p] of [[13,29,2],[9999,9973,9973],[1,1,2]]) for(const k of range(11)) {
    const picture=draw('drawResidues',1,{a,b,p,k},k);
    const expected=[];
    for(let j=0;j<=k;j++) {
      const q=BigInt(p)**BigInt(j);
      const r=Number(BigInt(a)%q),s=Number(BigInt(b)%q);
      expected.push(r);
      if(s!==r) expected.push(s);
    }
    assert.deepEqual(picture.badge.map(c=>c[2]),expected);
    count('path labels',expected.length);
  }
  assert.throws(()=>sample(1,{res:1,p:9973}),/displayed prime/);
  assert.throws(()=>api.val(12,1),/base/);
}, () => ({
  separation13and29at2:sample(1,{a:13,b:29,p:2}).equal+1,
  tower12atDepth1:sample(1,{a:12,res:2,k:1}).seen,
  rankTest:sample(1,{res:1,p:2,h:2,alt:0}).m
}));

instrument('Image', count => {
  for(const [a,b] of [...smallPairs(40),...witnesses]) {
    const global = sample(2,{a,b});
    const active = times(support(a).filter(p=>orderAt(a,p)%p!==0));
    for(const [stripe,idx] of [[0,a],[1,gcd(a,16)],[2,active],[3,1]]) {
      const d = sample(2,{a,b,p:2,k:4,stripe});
      assert.equal(d.idx,idx);
      // For each row y, the shared-coordinate parameterisation fixes x mod idx.
      let same=0, reflected=0;
      for(let y=0;y<idx;y++) {
        if(mod(-y,idx)===mod(-b*y,idx)) same++;
        if(mod(-y,idx)===mod(b*y,idx)) reflected++;
      }
      assert.equal(same,gcd(idx,b-1)); assert.equal(reflected,gcd(idx,b+1));
      if(stripe===0) {
        assert.equal(global.D.plus,idx/same);
        assert.equal(global.D.minus,idx/reflected);
      }
      count('grid comparisons');
    }
    const costs = primePowers[a].map(([p,e])=>{
      const q=p**e;
      let pos=0, neg=0;
      for(let y=0;y<q;y++) {
        pos+=Number(y===b*y%q); neg+=Number(y===mod(-b*y,q));
      }
      return {p,q,A:q/pos,B:q/neg};
    });
    arrayEqual(global.D.local,costs);
    assert.equal(global.D.best,times(costs.map(x=>Math.min(x.A,x.B))));
    count('local sign costs');
  }
  for(const [a,b] of [[1,1],[12,5],[210,12]]) for(const stripe of range(4)) for(const visible of range(3)) {
    const options={a,b,stripe,visible,p:2,k:2};
    const picture=draw('drawImage',2,options,stripe);
    const markers=new Map([...picture.dot,...picture.disk].map(([x,y,,color])=>[[x,y].join(),color]));
    const m=sample(2,options).idx;
    for(const [x,y,,label] of picture.hit) {
      const [i,j]=label.match(/-?\d+/g).slice(0,2).map(Number);
      const left=visible!==1&&mod(i+j,m)===0;
      const right=visible!==0&&mod(i+b*j,m)===0;
      const expected=left?(right?'white':'gold'):(right?'teal':'muted');
      assert.equal(markers.get([x,y].join()),expected);
      count('coloured grid points');
    }
  }
}, () => ({
  slopesAt12:[0,1,2,3].map(stripe=>sample(2,{a:12,b:5,p:2,k:2,stripe}).idx),
  signCostAt12:sample(2,{a:12,b:5}).D
}));

instrument('Scale', count => {
  for(const [a,b] of [...smallPairs(100), ...witnesses]) {
    const d = sample(3,{a,b});
    const g = gcd(a,b);
    assert.equal(d.x,a/g);assert.equal(d.y,b/g);
    const places = support(a,b).map(p=>[p,orderAt(a,p)-orderAt(b,p)]).filter(x=>x[1]);
    arrayEqual(d.terms,places);
    near(d.cost,Math.log(b)-Math.log(g));
    near(d.rate,Math.log(a)-Math.log(b));
    near(d.h,Math.log(Math.max(a,b)/g));
    for(const j of [1,4,12]) {
      near(places.reduce((total,[p,v])=>total-j*v*Math.log(p),j*d.rate),0);
      count('product balances');
    }
    count('reduced ratios');
  }
  for(const v of [-0.00001,0.00001,-0.000001,0.000001,-0,0]) {
    assert.equal(Math.sign(+api.fmt(v,4)),Math.sign(v||0));
  }
  for(const [a,b] of witnesses) for(const scale of [0,1]) for(const j of [1,4,12]) {
    const picture=draw('drawScale',3,{a,b,scale},j);
    const t=scale?1:j;
    const values=support(a,b).map(p=>t*(orderAt(b,p)-orderAt(a,p))*Math.log(p)).filter(Boolean);
    values.push(t*(Math.log(a)-Math.log(b)));
    const height=Math.max(.1,...values.map(Math.abs));
    // Each actual column now has two coincident fills and a separate beam.
    // Check both ends, and recover the sign from the side of the beam.
    assert.equal(picture.canvasrect.length,2*values.length+1);
    assert.deepEqual(picture.canvasrect.at(-1),[62,295.5,796,9]);
    for(const [i,v] of values.entries()){
      const rect=picture.canvasrect[2*i];
      assert.deepEqual(picture.canvasrect[2*i+1],rect);
      const [x,y,w,h]=rect;
      assert.ok(w>0 && h>=0 && x>62 && x+w<858);
      const top=300-180*v/height;
      near(y,Math.min(300,top));
      near(y+h,Math.max(300,top));
      near((y<300?1:-1)*h/180,v/height);
    }
    count('signed place bars',values.length);
  }
}, () => ({ratio12to30:sample(3,{a:12,b:30})}));

// Simpson integration to 10 standard deviations, independent of the Taylor series.
function normalTail(t) {
  const N=4096, a=t/Math.sqrt(Math.LN2), h=(10-a)/N;
  let sum=0;
  for(let i=0;i<=N;i++) sum+=(i===0||i===N?1:i%2?4:2)*Math.exp(-((a+i*h)**2)/2);
  return h*sum/(3*Math.sqrt(2*Math.PI));
}
instrument('Flags', count => {
  const thresholds = range(17).map(i=>i/4-2);
  const ref = thresholds.map(normalTail);
  for(const [i,u] of thresholds.entries()) for(const [j,v] of thresholds.entries()) {
    const {x,y,mu} = sample(4,{u,v});
    near(x,ref[i],2e-12); near(y,ref[j],2e-12);
    near(mu,ref[i]*ref[j],4e-12);
    assert.ok(mu>0 && mu<=Math.min(x,y) && x+y-mu<=1);
    count('cut pairs');
  }
  const flags = [[0,0,1,1],[0,1,0,1],[0,1,1,0]];
  for(const [i,j] of [[0,1],[0,2],[1,2]]) {
    const cells = flags[i].map((bit,k)=>2*bit+flags[j][k]);
    assert.equal(new Set(cells).size,4);
    const jointEntropy = -cells.reduce((sum,cell)=>{
      const p=cells.filter(c=>c===cell).length/4;
      return sum+Math.log(p)/4;
    },0);
    near(Math.sqrt(jointEntropy),2*Math.sqrt(Math.log(2)/2));
    count('independent bit pairs');
  }
  const tripod=draw('drawFlags',4,{flag:1});
  // The three arms each use a dark stroke under the coloured line.
  assert.equal(tripod.line.length,6);
  const arms=tripod.line.filter((a,i)=>i%2===1);
  assert.equal(arms.length,3);
  for(const [i,a] of arms.entries()){
    assert.deepEqual(a.slice(0,4),tripod.line[2*i].slice(0,4));
    assert.deepEqual(a.slice(0,2),[460,308]);
    assert.equal(a[4],'teal');
  }
  assert.equal(new Set(arms.map(a=>a.slice(2,4).join(','))).size,3);
  const lengths=arms.map(([x,y,X,Y])=>Math.hypot(x-X,y-Y));
  assert.ok(lengths[0]>0);near(lengths[1],lengths[0]);near(lengths[2],lengths[0]);
  count('equal tripod arms',lengths.length);
  for(const u of [-2,0,2]) {
    const picture=draw('drawFlags',4,{u,v:0});
    const mass=+picture.tag[0][0].split(' ').at(-1);
    near(mass,normalTail(u)/2,0.000005);
    count('rounded mass labels');
  }
}, () => ({center:sample(4,{u:0,v:0}),corner:sample(4,{u:2,v:2})}));

const dot = (x,y) => x.reduce((s,t,i)=>s+t*y[i],0n);
function reflect(vector, p, w) {
  // Apply the two reflections directly to an integer vector. No matrix powers.
  const v = vector.slice();
  if(p===2) [v[3],v[4]]=[v[4],v[3]];
  else v[0]=-v[0];
  const coefficient = dot(w,v);
  return v.map((x,i)=>BigInt(p)*x-coefficient*w[i]);
}
instrument('Rotation', count => {
  const first = new Map();
  for(const p of primes) {
    const w = Array.from(api.ReturnMath.frame(p,0).w,BigInt);
    assert.equal(dot(w,w),BigInt(2*p)); assert.equal(w[0],1n);
    if(p===2) assert.deepEqual(w,[1n,1n,1n,1n,0n]);
    let columns=range(5).map(i=>range(5).map(j=>BigInt(i===j)));
    const projections=[];
    for(const k of range(13)) {
      const q = BigInt(p)**BigInt(k);
      const f=api.ReturnMath.frame(p,k);
      assert.equal(BigInt(f.den),q);
      for(let i=0;i<5;i++) for(let j=0;j<5;j++) {
        assert.equal(BigInt(f.numer[i][j]),columns[j][i]);
        assert.equal(dot(columns[i],columns[j]),i===j?q*q:0n);
      }
      assert.equal(gcd(columns[0][0],q),1);
      projections.push(columns[0][0]);
      // The plane is affine at 2, through the origin at odd primes.
      const {x,y,radius,center}=f.plane;
      const angle=k*Math.acos(p===2 ? -0.75 : (1-p)/p);
      near(radius,p===2?Math.sqrt(2/7):1);
      near(norm(f.v),1);
      near(norm(x),1); near(norm(y),1);
      near(f.xy[0],radius*Math.cos(angle));near(f.xy[1],radius*Math.sin(angle));
      for(let j=0;j<5;j++) near(f.v[j],center[j]+radius*(x[j]*Math.cos(angle)+y[j]*Math.sin(angle)));
      const j=Math.floor(k/2);
      const gap=api.ReturnMath.gap(p,j,k);
      assert.equal(BigInt(gap.dotNum),projections[k-j]);
      assert.equal(BigInt(gap.den),BigInt(p)**BigInt(k-j));
      assert.equal(BigInt(gap.halfChordNum),BigInt(gap.den)-BigInt(gap.dotNum));
      for(const n of [1,p,p===2?8192:9999]) {
        const g=api.ReturnMath.measure(n,p,k);
        const index=q/BigInt(gcd(n,q));
        assert.equal(g.index,String(index));
        assert.equal(BigInt(p)**BigInt(g.N),index);
        assert.equal(g.loss,k-g.N);
        near(g.gain,Math.log(Number(index)));
        count('graph gains');
      }
      if(k<12) columns=columns.map(v=>reflect(v,p,w));
      count('orthogonal frames');
    }
    // m=8192 has exponent 13 even though the single-prime slider ends at 12.
    projections.push(reflect(columns[0],p,w)[0]);
    first.set(p,projections);
  }
  for(let m=1;m<=9999;m++) {
    const joint=api.ReturnMath.joint(m);
    const value=primePowers[m].reduce((v,[p,e])=>v*first.get(p)[e],1n);
    const common=gcd(value,m);
    assert.equal(BigInt(joint.dotNum),value/BigInt(common));
    assert.equal(+joint.den,m/common); assert.equal(+joint.vectorDen,m);
    near(joint.chord,Math.sqrt(2*(m-Number(value))/m));
    near(joint.unitGain,Math.log(m));
    count('joint moduli');
  }
  const pair=sample(5,{a:2,b:168,rot:1}).joint;
  for(const joint of pair) { assert.equal(joint.dotNum,'1');assert.equal(joint.den,'2'); }
  assert.equal(+pair[1].vectorDen/+pair[0].vectorDen,84);
  for(const [p,k] of [[1,0],[4,1],[0,0],[2,-1],[2,129],[2,2.5]]) assert.throws(()=>api.ReturnMath.frame(p,k));
  const deep=api.ReturnMath.frame(65521,128);
  near(norm(deep.v),1);
  count('additional deep frames');
  for(const p of [2,3,9973]) for(const k of range(13)) {
    const picture=draw('drawReturn',5,{a:12,p,k},k);
    const f=api.ReturnMath.frame(p,k);
    assert.equal(picture.rect.length,5);
    for(const [i,v] of f.v.entries()) near(picture.rect[i][2]/77,v);
    const depths=picture.hit.slice(k+1);
    assert.equal(depths.length,13);
    depths.forEach(([,y],j)=>near((depths[0][1]-y)*12/148,Math.max(0,j-orderAt(12,p))));
    count('coordinate bars',5);
    count('image length points',depths.length);
  }
}, () => ({
  paired:sample(5,{a:2,b:168,rot:1}).joint,
  atTwoDepth4:sample(5,{a:12,p:2,k:4}).gain
}));

instrument('Motion', count => {
  for(const [a,b] of [...smallPairs(70),...witnesses]) {
    for(const vel of [0,1]) {
      const data=sample(6,{vel,a,b});
      const digits=support(a,vel?1:b).map(p=>({
        p,i:orderAt(a,p)%p,j:(vel?b*orderAt(a,p):orderAt(b,p))%p
      }));
      const active=digits.filter(({i,j})=>i+j>0);
      arrayEqual(data.digits,digits); arrayEqual(data.active,active);
      assert.equal(data.index,times(active.map(x=>x.p)));
      if(vel) assert.equal(data.index,sample(2,{a,b,stripe:2}).idx);
      count('contact tables');
    }
  }
  for(const [a,b] of [[1,1],[2,3],[12,5],[4,27],[6,10],[210,12],[9999,9973]]) {
    for(const vel of [0,1]) {
      const {digits}=sample(6,{a,b,vel});
      for(let z=0;z<=digits.length;z++) {
        const active=digits.slice(0,z).filter(({i,j})=>i+j);
        const index=times(active.map(t=>t.p));
        const velocity=draw('drawMotion',6,{a,b,vel,dual:0},z);
        const coords=velocity.hit.map(([x,y])=>[
          Math.round((x-244)*index/432),Math.round((521-y)*index/432)
        ]);
        const actual=new Set(coords.map(x=>x.join()));
        assert.equal(actual.size,Math.min(1500,index));
        // A point is on every selected line mod p iff all two-by-two determinants vanish.
        for(const [x,y] of coords) for(const {i,j,p} of active) assert.equal(mod(x*j-y*i,p),0);
        const dual=draw('drawMotion',6,{a,b,vel,dual:1},z);
        assert.equal(dual.hit.length,33*33);
        for(const [x,y,,label] of dual.hit) {
          const a=Math.round((x-460)*32/432), b=Math.round((305-y)*32/432);
          const allowed=active.every(({p,i,j})=>mod(a*i+b*j,p)===0);
          assert.equal(label.endsWith('allowed'),allowed);
          count('dual points');
        }
        count('velocity classes shown',coords.length);
      }
    }
  }
  for(const [a,b] of [...smallPairs(140),...witnesses]) {
    const d=sample(6,{vel:2,a,b});
    const g=gcd(a,b), x=a/g,y=b/g,c=x+y;
    assert.equal(d.g,g);assert.equal(d.x,x);assert.equal(d.y,y);assert.equal(d.c,c);
    const digits=[x,y,c].flatMap((n,i)=>primePowers[n].map(([p,e])=>({p,e,i,live:e%p!==0}))).sort((x,y)=>x.p-y.p);
    arrayEqual(d.digits,digits);
    const primes=support(x,y,c);
    assert.equal(primes.length,d.digits.length);
    assert.equal(d.radical,times(primes));
    assert.equal(d.active,times(primes.filter(p=>(orderAt(x,p)+orderAt(y,p)+orderAt(c,p))%p!==0)));
    assert.ok(Number.isSafeInteger(d.radical));
    count('primitive triples');
  }
  for(const [a,b] of [[1,1],[1,3],[1,8],[12,30],[9973,9999]]) {
    const d=sample(6,{vel:2,a,b});
    for(let z=0;z<=d.digits.length;z++) {
      const bars=draw('drawABC',6,{a,b,vel:2},z).dot.slice(-2);
      for(const [i,[x]] of bars.entries()) {
        const r=times(d.digits.slice(0,z).filter(t=>i===0||t.live).map(t=>t.p));
        const gain=Math.log(d.c/r)-Math.log(d.c/d.radical);
        near((x-73)/769,gain/Math.log(d.radical));
        count('bar positions');
      }
    }
  }
}, () => ({
  torus12power5:sample(6,{a:12,b:5,vel:1}),
  primitive1plus3:sample(6,{a:1,b:3,vel:2})
}));

// Only the four fixed tiny examples from VI §21.2. Enumerate all possible
// reduced pairs and test incidence with the interpolating quadratic by search.
function fixedPairs(t,q) {
  assert.ok((t===0||t===1)&&(q===3||q===5));
  const f=[1,8-4*t,4*t,-12,0,4];
  const clean=cs=>{
    const out=Array.from(cs,c=>mod(c,q));
    while(out.at(-1)===0) out.pop();
    return out;
  };
  const same=(a,b)=>clean(a).join()===clean(b).join();
  const product=(a,b)=>{
    const out=Array(a.length+b.length).fill(0);
    for(const [i,x] of a.entries()) for(const [j,y] of b.entries()) out[i+j]+=x*y;
    return clean(out);
  };
  const gap=v=>{
    const square=product(v,v);
    return f.map((c,i)=>c-(square[i]||0));
  };
  // Horner evaluation with x ≡ −u0 or x² ≡ −u1 x − u0.
  function residue(cs,u) {
    if(u.length===1) return [];
    let a=0,b=0;
    for(const c of cs.slice().reverse()) {
      if(u.length===2) a=mod(c-a*u[0],q);
      else [a,b]=[mod(c-b*u[0],q),mod(a-b*u[1],q)];
    }
    return clean([a,b]);
  }
  const atOne=v=>mod(v.reduce((sum,c)=>sum+c,0),q);
  const values = size => range(q**size).map(i=>range(size).map(j=>Math.floor(i/q**j)%q));
  const pairs=new Set();
  for(const degree of [0,1,2]) for(const lower of values(degree)) for(const cs of values(degree)) {
    const u=[...lower,1], v=clean(cs);
    if(!residue(gap(v),u).length) pairs.add(u+'|'+v);
  }
  const linear=[-1,1];
  function verifyStep({u,v},next) {
    if(atOne(u)===0 && atOne(v)===q-1) {
      assert.ok(same(product(next.u,linear),u));
      assert.ok(same(residue(v,next.u),next.v));
    } else if(u.length<3) {
      assert.ok(same(product(u,linear),next.u));
      assert.ok(same(residue(next.v,u),v));assert.equal(atOne(next.v),1);
    } else {
      // f − h² = 4 u(x)(x−1)u'(x), h(1)=1, h = v mod u, h = −v' mod u'.
      const expected=product([4],product(product(u,linear),next.u));
      assert.ok(values(3).some(h=>atOne(h)===1 && same(gap(h),expected) &&
        same(residue(h,u),v) && same(residue(h,next.u),next.v.map(c=>-c))));
    }
  }
  return {pairs,verifyStep};
}
instrument('Marks', count => {
  for(const t of [0,1]) {
    const [n,m]=t?[20,37]:[29,51];
    const lengths=[];
    for(const [q,N] of [[3,n],[5,m]]) {
      const {pairs,verifyStep}=fixedPairs(t,q);
      const orbit=api.MarkMath.orbit(t,q);
      assert.equal(pairs.size,N);assert.equal(orbit.length,N);
      for(const [i,{u,v}] of orbit.entries()) {
        assert.ok(pairs.delete(u+'|'+v));
        verifyStep(orbit[i],orbit[(i+1)%N]);
        count('reduced classes and transitions');
      }
      assert.equal(pairs.size,0);
      // Count steps until the same bead recurs, for all differences.
      const orders=range(N).map(delta=>range(N).map(i=>i+1).find(k=>k*delta%N===0));
      lengths.push(orders);
      for(const a of range(N)) for(const b of range(N)) {
        const record=api.MarkMath.compare(t,q,a,b);
        const delta=mod(a-b,N);
        assert.equal(record.delta,delta);assert.equal(record.order,orders[delta]);
        near(record.gain,Math.log(orders[delta]));
        near(record.baseGain,Math.log(N**3));
        near(record.augmentedGain,Math.log(N**3*orders[delta]));
        count('ordered class pairs');
      }
      const picture=draw('drawMarks',7,{curve:t,a:1,b:1},1);
      const label=picture.txt.find(([text,x])=>text==='0' && (q===3?x<460:x>460));
      const identity=picture.hit[q===3?0:n];
      near(Math.hypot(label[1]-identity[0],label[2]-identity[1]),43);
      count('rotated zero labels');
    }
    // Reference signatures are the literal paired orders, never production gcd labels.
    const M=n*m;
    const signatures=range(M).map(()=>[]);
    for(const k of range(37)) {
      const classes=new Map();
      for(let a=0;a<M;a++) {
        if(k>0) signatures[a].push(lengths[0][mod(a-k+1,n)],lengths[1][mod(a-k+1,m)]);
        const key=signatures[a].join();
        if(!classes.has(key)) classes.set(key,[]);
        classes.get(key).push(a);
      }
      const optimal=primePowers[M].reduce((acc,[p,e])=>acc*(1+range(e).reduce((s,j)=>s+Math.min(k,(p-1)*p**j),0)),1);
      assert.equal(classes.size,optimal);
      for(let a=0;a<M;a++) {
        const d=api.MarkMath.profile(t,a,k);
        assert.equal(d.modulus,M);
        assert.equal(d.minimum,t?36:28);
        assert.equal(d.distinct,classes.size);
        const expected=classes.get(signatures[a].join());
        assert.equal(d.candidates.length,expected.length);
        assert.ok(d.candidates.every((c,j)=>c===expected[j]));
        count('target and probe-count pairs');
      }
    }
  }
},()=>[0,1].map(t=>{
  const orders=[3,5].map(q=>api.MarkMath.orbit(t,q).length);
  const {minimum,modulus}=api.MarkMath.profile(t,1);
  const before=api.MarkMath.profile(t,t?220:1071,minimum-1);
  return {t,orders,modulus,minimum,tiedBefore:before.candidates};
}));

instrument('Signs', count => {
  for(const modulus of [210,330]) {
    const d=sample(8,{modulus});
    // Build all sign assignments via CRT conditions, then remove simultaneous reversal.
    const classes=new Set();
    for(const choice of range(8)) {
      const rep=range(modulus).find(u=>u%2 && [3,5,modulus/30].every((p,i)=>u%p===((choice>>i)&1?p-1:1)));
      assert.ok(rep);
      classes.add(Math.min(rep,modulus-rep));
    }
    assert.deepEqual(new Set(d.classes),classes);
    assert.equal(classes.size,4);assert.equal(d.edges.length,6);
    const mates=[[],[],[]];
    for(const edge of d.edges) {
      const a=d.classes[edge.i],b=d.classes[edge.j];
      const matches=[1,-1].map(sign=>range(modulus).filter(y=>mod(a*y,modulus)===mod(sign*b*y,modulus)).length);
      const ratio=modulus/Math.max(...matches);
      assert.equal(edge.prime,ratio);
      near(edge.length,-Math.log(Math.max(...matches)/modulus));
      mates[edge.k].push(edge.i,edge.j);
      if(d.points) {
        const v=d.points[edge.i].map((x,i)=>x-d.points[edge.j][i]);
        near(norm(v),edge.length);
      }
      count('opposite-sign distances');
    }
    assert.ok(mates.every(pair=>new Set(pair).size===4));
    // Twice the squared distance between opposite long-edge midpoints.
    const weights=[1,-1,-1,1];
    const delta=-d.edges.reduce((v,e)=>v+weights[e.i]*weights[e.j]*e.length**2,0)/2;
    near(delta,d.delta);
    assert.equal(d.ok,modulus===210);
    assert.equal(Boolean(d.points),modulus===210);
    assert.ok(modulus===210?delta>0:delta<0);
    count('feasibility decisions');
    const picture=draw('drawSigns',8,{modulus},3);
    assert.deepEqual(picture.badge.map(c=>+c[2]).sort(),[...classes].sort());
    count('plotted sign classes',picture.badge.length);
  }
  assert.throws(()=>sample(8,{modulus:30}),/210/);
},()=>[210,330].map(modulus=>{
  const {classes,delta,ok}=sample(8,{modulus});
  return {modulus,classes,delta,ok};
}));

instrument('Tensors', count => {
  const anchors=sample(9,{}).arrays;
  for(const cut of [0,1,2,3]) {
    const picture=draw('drawTensor',9,{cut});
    if(cut) {
      assert.equal(picture.dot.length,16);
        assert.equal(picture.hit.length,16);
        for(const [i,[x,y,,label]] of picture.hit.entries()) {
          assert.equal(picture.dot[i][0],x);
          assert.equal(picture.dot[i][1],y);
          const row=anchors[i>>3].flat[cut-1].counts.findIndex((_,r,c)=>c.slice(0,r+1).reduce((a,b)=>a+b,0)>i%8);
          assert.equal(label,(i<8?'Left':'Right')+' · sorted cut '+cut+' · row '+(row+1)+', column '+(i%8+1)+' = 1');
        }
      const rows=picture.dot.map(([,y])=>y);
      assert.deepEqual(rows.slice(0,8),rows.slice(8));
      count('plotted cut entries',16);
    } else {
      assert.equal(picture.hit.length,16);
      for(const [i,[,,,label]] of picture.hit.entries()) {
          assert.equal(label.split(' · ')[0],i<8?'Left':'Right');
        const triple=label.match(/\d+/g).map(x=>+x-1);
        arrayEqual(anchors[i>>3].triples[i%8],triple);
      }
      count('plotted triples',16);
    }
  }
  const edges=[
    [[0,0],[1,1],[2,2],[3,3],[4,4],[5,4],[4,5],[5,5]],
    [[0,0],[1,0],[2,1],[3,1],[4,2],[4,3],[5,4],[5,5]]
  ];
  for(const [h,{triples,flat}] of anchors.entries()) {
    arrayEqual(triples,edges[h].map(([i,j],k)=>[i,j,k]));
    // Count complete bipartite rectangles in the first two sites.
    let squares=0;
    for(const i of range(6)) for(const j of range(i)) {
      const common=range(6).filter(b=>[i,j].every(a=>edges[h].some(([x,y])=>x===a && y===b)));
      squares+=common.length*(common.length-1)/2;
    }
    assert.equal(squares,h===0?1:0);
    for(const cut of [0,1,2]) {
      const dims=[6,6,8];
      const n=dims.splice(cut,1)[0];
      const matrix=range(n).map(()=>Array(dims[0]*dims[1]).fill(0));
      for(const triple of triples) {
        const c=Array.from(triple), i=c.splice(cut,1)[0];
        matrix[i][c[0]*dims[1]+c[1]]++;
      }
      const columns=range(matrix[0].length).map(j=>matrix.reduce((t,row)=>t+row[j],0));
      assert.equal(columns.filter(x=>x===1).length,8);assert.equal(columns.filter(x=>x>1).length,0);
      const counts=matrix.map(r=>r.reduce((a,b)=>a+b,0)).sort((a,b)=>a-b);
      assert.deepEqual(counts,cut===2?Array(8).fill(1):[1,1,1,1,2,2]);
      arrayEqual(flat[cut],{counts,cols:columns.length});
      count('literal flattenings');
    }
  }
  for(const [a,b] of [...smallPairs(50),...witnesses]) for(const turn of range(9)) {
    const d=sample(9,{a,b,turn});
    const theta=(30+15*turn)*Math.PI/180;
    const c=Math.hypot((a-b)*Math.cos(theta/2),(a+b)*Math.sin(theta/2));
    const g=(a+b+c)/2;
    assert.ok(g>Math.max(a,b,c));
    near(d.c,c,1e-10);near(d.g,g,1e-10);
    const x=Math.exp(a*Math.LN2/g), y=Math.exp(b*Math.LN2/g);
    near(d.x,x); near(d.y,y);
    near(d.left,4+x*y); near(d.right,2*(x+y));
    assert.ok(d.delta>0);near(d.delta,d.left-d.right,5e-15);
    // Independent stable tiny gap via triangle identities and expm1.
    const span=(r,s)=>r<=s?(s-r+c)/2:r*s*(1-Math.cos(theta))/(c+r-s);
    const gap=4*Math.expm1(-Math.LN2*span(a,b)/g)*Math.expm1(-Math.LN2*span(b,a)/g);
    near(d.delta,gap,3e-15);
    count('nondegenerate triangles');
  }
},()=>{
  const {left,right,delta}=sample(9,{a:1,b:1,turn:2});
  return {equilateral:{left,right,delta}};
});

assert.equal(Object.keys(report.instruments).length,10);
const json=JSON.stringify(report,null,2)+'\n';
if(process.argv.includes('--preview'))process.stdout.write(json);
if(process.argv.includes('--check')) assert.equal(readFileSync(evidence,'utf8').replaceAll('\r\n','\n'),json);
if(process.argv.includes('--record')) writeFileSync(evidence,json);
if(!process.argv.includes('--preview'))console.log('PASS all ten mathematical instruments');
