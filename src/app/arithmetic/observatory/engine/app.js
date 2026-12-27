const $=id=>root.querySelector('#'+id),canvas=$('scene'),tabs=['Divisors','Residues','Image','Scale','Flags','Rotation','Motion','Marks','Signs','Tensors'];
const sources=['VI §1  ·  V, Main Theorem B','III §§1–2  ·  VI §1','IV §1.1  ·  V, Prop. 19.3','I §2.1  ·  III §9','II §1.2  ·  VI §2, App. E','VI §11, Thm. 11.1','VI §§15–17, Thm. 17.4','VI §21.2, pp. 85–87','V, Prop. 19.3  ·  Findings §5','VI §13, Thm. 13.1, step 1'];
const presets=[
 ['See how 12 and 30 overlap',{a:12,b:30,op:5,metric:0}],
 ['Bring 13 and 29 back together',{res:0,a:13,b:29,p:2,k:4}],
 ['Compare both slopes at 2²',{a:12,b:5,p:2,k:2,visible:2,stripe:1}],
 ['Keep 12 / 30 constant',{a:12,b:30,scale:1}],
 ['Measure the XOR tripod',{flag:1}],
 ['Match the angle of 2 and 168',{a:2,b:168,rot:1}],
 ['Why 12 loses its factor 4',{a:12,b:5,vel:1,dual:1}],
 ['Recover the last hidden residue',{curve:0,a:1478,b:1,read:1,count:1}],
 ['Replace 7 with 11',{modulus:330}],
 ['Cut an equilateral example',{a:1,b:1,turn:2,cut:1}]
];
const defaults=()=>({yaw:.21,pitch:.89,zoom:1,panX:0,panY:0,scale:1});
let S=init(),D=domain(S),cam=defaults(),step=4,playing=false,drag=null,timer=0,clock=0,dirty=true,now=0;
const ops=['A','B','A + B','A × B','gcd','lcm'];
const info=()=>{const {a,b,k,scene}=S;
 switch(scene){
 case 0:return[D.highest,'layer',.96];
 case 9:return[8,'angle',1.25];
 case 8:return[3,"pairs",1.35];
 case 1:return S.res===1?[1,'lift',1.6]:[10,'depth',1.35];
 case 2:return[3,'filter',2.4];
 case 3:return[12,'j',.72];
 case 4:return S.flag?[2,'turn',1.3]:[16,'cut',.49];
 case 5:return S.rot?[1,'trace',1.5]:[12,'depth',1.18];
 case 6:return[D.digits.length,'places',1.65];
 case 7:return S.read?[D.profile.minimum,'probes',.45]:[max(...D.orders.map(g=>g.order)),'steps',.48]
 }}
function syncStep(){
 let [n,l]=info();
 step=clamp(step,0,n);
 $('scrub').min=S.scene===3?1:0;$('scrub').max=max(n,1);$('scrub').value=step;$('stepName').value=(l==='layer'?'Ω':l)+' '+step+' / '+n;
 for(let id of ['play','scrub','prev','step'])$(id).disabled=n===0;
 $('speed').disabled=n===0;
 $('scrub').setAttribute('aria-valuetext',n?l+' '+step+' of '+n:'No steps for this input');
 $('play').innerHTML=playing?'Ⅱ Pause':'▶ Play';morph();invalidate()
}
function stop(){playing=false;timer=0;syncStep()}
function setStep(z){
 const ch=S.scene;step=clamp(z,ch===3?1:0,info()[0]);
 if(ch===1&&S.res===1)S.alt=step;
 if(ch===1&&S.res!==1||ch===5&&!S.rot)S.k=step;
 if(ch===2){S.stripe=step;if(step===1)S.k=clamp(S.k,1,10)}
 if(ch===4&&!S.flag)S.u=(step-8)/4;
 if(ch===4&&S.flag)cam.yaw=step*TAU/3;
 if(ch===9)S.turn=step;
 if(ch===7&&S.read)S.count=step;
 D=domain(S);display(ch===2);syncStep()
}
function setDepth(k){stop();setStep(k)}
function chooseA(n){if(n>9999){toast('A accepts 1–9999. This divisor is '+n+'.');return}update({a:n,op:0})}
function update(data={},reset=false){
 if (data.scene !== undefined && data.scene !== scene) {
  location.assign(destination(data.scene,data))
  return
 }
 stop();Object.assign(S,data);
 if(reset)cam=defaults();
 if(S.res===1&&S.scene===1&&S.p>7)S.p=2;
 if(S.scene===1&&S.res!==1)S.k=min(10,S.k);
 if(S.scene===2&&S.stripe===1)S.k=clamp(S.k,1,10);
 if(S.scene===7)S.count=min(S.curve?36:28,S.count);
 if(S.scene===4&&S.flag)cam.yaw=0;
 D=domain(S);
 step=[D.highest,S.res===1?S.alt:S.k,S.stripe,4,S.flag?0:round(S.u*4)+8,S.rot?1:S.k,D.digits?.length,S.read?S.count:0,3,S.turn][S.scene];
 $('A').value=S.a;$('B').value=S.b;
 display(true);syncStep()
}
function group(key,labels,name='',slim=false,values=null){
 return '<div class="fieldset" role="group" aria-label="'+(name||tabs[S.scene]+' mode')+'">'+(name?'<div class="key">'+name+'</div>':'')+'<div class="group '+(slim?'slim':'')+'">'+labels.map((t,i)=>{
 let v=values?values[i]:i,on=S[key]===v;
 return '<button data-key="'+key+'" data-val="'+v+'" aria-pressed="'+on+'" class="'+(on?'on':'')+'">'+t+'</button>'}).join('')+'</div></div>'
}
function range(key,label,min,max,delta){return '<label class="fieldset"><span class="key">'+label+'<b>'+S[key]+'</b></span><input data-range="'+key+'" aria-label="'+label+'" type="range" value="'+S[key]+'" min="'+min+'" max="'+max+'" step="'+delta+'"></label>'}
function primeList(limited=false){
 const ps=limited?[2,3,5,7]:[...new Set([...primesFor(S.a,S.b),S.p])];
 return '<label class="fieldset"><span class="key">Local prime</span><select aria-label="Prime" id="prime">'+ps.map(p=>'<option value="'+p+'" '+(p===S.p?'selected':'')+'>p = '+p+(S.a%p===0?'   ·   divides A':'')+(S.b%p===0?'   ·   divides B':'')+'</option>').join('')+'</select></label>'
}
const row=(x,y)=>'<div class="row"><span>'+x+'</span><span>'+y+'</span></div>',formula=t=>'<div class="formula">'+t+'</div>',say=t=>'<p>'+t+'</p>';
function display(refresh){
 const {scene:i,p,k,a,b}=S,d=D;
 let title,sub,description,plate,right,stats,controls;
 let [label,preset]=presets[i]
 if (Object.entries(preset).every(([key,v])=>S[key]===v)) {
  label='Restore opening example'
  preset=opening.state
 }
 switch(i){
 case 0:{
  const {n,highest:h,F,nodes}=d;
  title='The shape of <em>'+n+'</em>';sub='Divisibility';description='Start at 1. Each coloured thread multiplies by one prime. Follow every possible route to the same number.';
  controls=group('a',[1,2,3,5,7,12,30,210],'Choose A',true,[1,2,3,5,7,12,30,210])+group('op',ops,'Observe')+group('metric',['Prime layers','Log height'],'Vertical spacing');
  stats=formula(facText(n))+row('Divisors',nodes.length)+row('Common factor of A and B',gcd(a,b))+say(n===1?'The unit divides every positive integer.':h===1?'A prime gives one indivisible step from 1.':(S.op===2?'Addition can bring in new primes. ':S.op===3?'Multiplication adds the exponents. ':S.op===5?'A and B both divide this least common multiple. ':'')+(S.metric?'Log height counts each step with weight log p.':'The layer Ω counts prime factors with repetition.'));
  plate='Divisor lattice   /   '+ops[S.op];right='Drag to orbit   ·   Select a node';break
 }
 case 1:{
  controls=group('res',['Digit paths','Matrix test','Image size','Addition']);
  if(S.res===3){
    title='A chain of <em>carries</em>';sub='Local addition';
    description='Read from the right. Each carry changes the next digit. Equal prime exponents can hide very different sums.';
    controls+=primeList();
    stats=formula(a+' + '+b+' = '+(a+b))+row('Input valuations',d.va+' , '+d.vb)+row('Valuation of sum',val(a+b,p))+row('Visible remainder',String(BigInt(a+b)%d.q))+say('At 2, compare 1 + 1 with 1 + 3. All four inputs are odd. The second sum gains another factor of two.');
    plate='Digit addition   /   p = '+p;right='Inspect a sum digit';break
  }
  if(S.res===2){
    title='Inside the <em>image</em>';sub='The source and its quotient';
    description='One box is one missing power of a prime. Increase the depth. The visible boxes recover the index of the image inside its saturation.';
    controls+=group('block',['A','diag(A, B)','Saturate'],'Integral map');
    stats=formula('Index seen = '+d.seen)+row('True index',d.index)+row('Rank',d.rank)+row('Remaining factor',d.index/d.seen)+row('Log index seen',fmt(log(d.seen)))+say(S.block===2?'The saturated plane has index one. Every missing power is gone.':'Each column counts one axis at one prime. All primes dividing the original diagonal entries are shown. The possible support is supplied here.');
    plate='Local defects   /   depth '+k;right='Inspect a box   ·   VI §1';break
  }
  title=S.res?'A vanishing <em>rank</em>':'When numbers <em>separate</em>';sub='Prime resolution';
  description=S.res?'Change a single entry by the modulus. Two matrices keep exactly the same remainders while their rational ranks can differ.':'Two numbers travel together until a finer measurement distinguishes them. Each step adds one more base-p digit.';
  controls+=primeList(S.res)+(S.res?group('h',['p²','p⁴'],'Modulus Q',false,[1,2])+group('alt',['Rank-one lift','Edit entry']):'');
  const {m,q,va,vb,equal}=d;
  stats=S.res?formula('rank ratio ≥ '+fmt(m.bound))+row('Ratio observed',m.rank+'/2')+row('‖X‖₂ · Frobenius',fmt(m.norm))+say('A fixed matrix family from III, §1.1. The two-site bound here uses determinants.'):formula('A '+(k<=equal?'≡':'≢')+' B  (mod '+pn(p,k)+')')+row('A, B residues',[a,b].map(v=>String(BigInt(v)%q)).join(' , '))+row('First separation',a===b?'never':'depth '+(equal+1))+row('Clipped lengths',min(k,va)+' , '+min(k,vb))+say('Each length counts missing residue layers for multiplication by that number.');
  plate=S.res?'Two-site example   /   III':'Residue tree   /   p = '+p;right=S.res?'Fixed family   ·   A, B unused':'Gold A   ·   Turquoise B';break
 }
 case 2:{
  const {idx,D:g}=d;let u=gcd(a,b)===1&&a>2;
  title='The missing <em>stripes</em>';sub='Literal image';description='The same hidden point supplies two coordinates. Only certain pairs can occur. Saturate the image and that information disappears.';
  controls=group('visible',['Slope 1','Slope B','Overlay'],'Compare grids')+group('stripe',['Full','Local','Motion','Saturate'],'Measurement')+(S.stripe===1?primeList()+range('k','Depth',1,10,1):'');
  stats=formula((S.visible===0?'x + y':S.visible===1?'x + '+b+'y':'Two grids')+(S.visible===2?' mod ':' ≡ 0 mod ')+idx)+row('Index per grid',idx)+row('Original index A',a)+row('Overlap per full period','1 / '+(idx/gcd(idx,b-1)))+say(S.stripe===2?'For (A, Aᴮ), only primes with vₚ(A) nonzero mod p remain in the motion dual.':S.stripe===3?'Every integer point is now admitted. Both grids leave the same readout.':u?'At the original modulus A = '+a+', the ordered line triples agree locally. '+(min(g.plus,g.minus)===1?'One global sign also works.':'No single global sign works.'):'The slope test uses the quotient of the two shared rows. See the guide for its hypotheses.');
  plate=['Full quotient','Prime-power test','Motion dual','Saturated image'][S.stripe];right='Drag to tilt   ·   Inspect a point';break
 }
 case 3:{
  title='Two ways to be <em>small</em>';sub='The real place';description='Watch one rational number at every place where its size differs from 1. A denominator and a real magnitude tell different stories.';
  controls=group('scale',['Powers','Constant'],'Sequence at height j');
  let y=S.scale?0:d.cost,x=S.scale?0:d.rate;
  stats=formula('xⱼ = ('+d.x+' / '+d.y+')'+(S.scale?'':sup(step)))+row('log denominator / j',fmt(d.cost*(S.scale?1/step:1)))+row('log real size / j',fmt(d.rate*(S.scale?1/step:1)))+row('Ring A · limit cost = 0',y===0?'yes':'no')+row('Ring O · limit rate ≤ 0',x<=0?'yes':'no')+say('Every other finite place contributes exactly zero. Here both limits follow from the sequence formula.');
  plate='All nonzero contributions';right='Real place ∞   ·   Natural logs';break
 }
 case 4:{
  title=S.flag?'A triangle that <em>branches</em>':'Dimension as <em>probability</em>';sub='Measured subspaces';
  description=S.flag?'Observe two bits separately, then their parity. Three equally distant flags have one shared midpoint in the flag metric.':'Slide two thresholds across independent binary flags. The probability above both cuts measures the dimension of their intersection.';
  controls=group('flag',['Two cuts','XOR tripod'])+(S.flag?'':range('u','First threshold s',-2,2,.25)+range('v','Second threshold t',-2,2,.25)+primeList()+range('k','Defect depth',0,12,1));
  stats=S.flag?formula('D = √(2 log 2)')+row('Distance to M',fmt(sqrt(log(2)/2)))+row('Euclidean prediction',fmt(sqrt(3*log(2)/2)))+say('Read the branch lengths as path distances. No Euclidean triangle preserves these four points.'):formula('μ(U ∩ V) ≈ '+fmt(d.mu))+row('First cut μ(U)',fmt(d.x))+row('Second cut μ(V)',fmt(d.y))+row('Join μ(U + V)',fmt(d.x+d.y-d.mu))+row('Defect on U ∩ V',fmt(d.mu*min(k,val(a,p))))+say('The last row tests multiplication by A = '+a+' at p = '+p+', depth '+k+'. Each missing layer weighs μ(U ∩ V).');
  plate=S.flag?'Metric tree   /   VI, E.2':'Gaussian cuts   /   II, §1.2';right='Drag to rotate';break
 }
 case 5:{
  title=S.rot?(a!==b&&d.joint[0].dotNum===d.joint[1].dotNum&&d.joint[0].den===d.joint[1].den?'One angle, <em>two heights</em>':'Two <em>joint returns</em>'):'A turn measures <em>depth</em>';sub='Prime returns';
  description=S.rot?'Compare two simultaneous returns. Can the visible angle to the starting point tell you the denominator of the full vector?':'A rational rotation in five dimensions keeps the real length fixed. Its denominators grow at every turn. The graph of multiplication by A reads this growth.';
  controls=group('rot',['One prime','Joint angles'])+(S.rot?'':primeList());
  stats=S.rot?formula('m = '+a+'  and  '+b)+row('Angle A',fmt(Math.acos(+d.joint[0].dotNum/+d.joint[0].den),5)+' rad')+row('Angle B',fmt(Math.acos(+d.joint[1].dotNum/+d.joint[1].den),5)+' rad')+say('Here A and B label the return moduli. The scalar map is the identity.'):formula('N = '+k+' − '+d.gain.loss+' = '+d.gain.N)+row('Full denominator',pn(p,k))+row('Graph gain N log p',fmt(d.gain.gain))+row('Defect · missing layers',d.gain.loss)+say('The orbit depends on p. The gap between the dotted line and the image length depends on A. Open the guide for the exact vector.');
  plate=S.rot?'Tensor frames   /   exact projections':'Circle in R⁵    /    p = '+p;right=S.rot?'Two angle diagrams':'Select a turn';break
 }
 case 6:{
  controls=group('vel',['(A, B)','(A, Aᴮ)','abc'],'Experiment');
  if(S.vel===2){
   title='The shortest <em>motion</em>';sub='Three punctures';
   description='Reduce A + B to a primitive triple. A prime contributes once to the radical. The Euler test drops it when its exponent is divisible by that prime.';
   stats=formula(d.x+' + '+d.y+' = '+d.c)+row('Full radical',d.radical)+row('Active radical',d.active)+row('Minimum · full',d.c+' / '+d.radical)+row('Minimum · Euler',d.c+' / '+d.active)+say('Final values above. Play feeds the primes into both bars. These are exact identities for a single triple. A uniform bound is a separate question.');
   plate='VI, Corollary 17.7   /   (23)';right='Inspect a prime power';break
  }
  const index=d.digits.slice(0,step).reduce((r,x)=>r*(x.i||x.j?x.p:1),1);
  title='Allowed <em>motion</em>';sub='Logarithmic tangents';description='Each active prime permits one line of fractional velocities. Two coordinates can share that allowance. Switch to the dual to see what still pairs integrally.';
  controls+=group('dual',['Velocities','Dual grid'],'Observation');
  stats=formula('θₚ = (vₚ(x), vₚ(y)) mod p')+row('Selected index',index)+row('Full index',d.index)+row('Active primes',d.active.length+' / '+d.digits.length)+say(S.vel?'Compare the dual with Image → Slope B → Motion. Both impose the same test when all places are included.':'Log velocities are tangent vectors. Play adds primes to the lattice, one direction at a time.');
  plate='Rational torus   /   two directions';right=S.dual?'Trace annihilator':'Simultaneous lattice';break
 }
 case 7:{
  let {profile:g,orders:[l,r]}=d;
  title=S.read?'How many <em>probes?</em>':'The hidden <em>mark</em>';sub='Genus-two Jacobians';description=S.read?'Fix a hidden mark A. Each reference excludes classes with a different pair of orders. Count what remains after every query.':'Each bead is an actual reduced divisor class. Repeatedly add the difference between two marks. Count the steps until it returns to zero.';
  controls=group('curve',['C₀','C₁'],'Curve')+group('read',['Order','Recover'],'Experiment');
  stats=S.read?formula(g.candidates.length+' of '+g.modulus+' left')+row('Distinct signatures',g.distinct)+row('Universal threshold',g.minimum)+row('Target A mod '+g.modulus,a%g.modulus)+say((S.count?'Fixed references 0 through '+(S.count-1)+'.':'No probes yet.')+' B is unused. Recovery concerns the residue class only.'):formula('Δ = log(N / gcd(N, A−B))')+row('Difference A − B',a-b)+row('Gain at 3',fmt(l.gain))+row('Gain at 5',fmt(r.gain))+say('Zero gain means the reduced marks agree. Equal nonzero gains need not identify the same class.');
  plate='C'+(S.curve?'₁':'₀')+'    /    '+(S.read?'paired tests':'cyclic subgroups');right=S.read?'Exact order signatures':'Inspect a bead for its divisor';break
 }
 case 8:{
  title=d.ok?'A nearly flat <em>tetrahedron</em>':'Where space <em>fails</em>';sub='Global signs';
  description='Choose a sign at each prime. A simultaneous reversal gives the same class. Can six straight edges between four classes show their true arithmetic distances?';
  controls=group('modulus',['210','330'],'Modulus n',false,[210,330]);
  stats=formula('log² 3 + log² 5 − log² '+d.p)+row('Value',fmt(d.delta,7))+row('Euclidean realization',d.ok?'yes':'impossible')+say(d.ok?'Drag to see how little thickness remains. Replacing 7 by 11 changes the sign of the displayed expression.':'Any realization would give a negative squared length. Read the labels on this diagram. The drawing cannot preserve all six distances.');
  plate='Classes up to sign   /   n = '+d.n;right=d.ok?'Drag to orbit   ·   Projection':'Diagram   ·   Read labels';break
 }
 case 9:{
  title='What the cuts <em>miss</em>';sub='Three-site tensors';
  description='Two arrays each have eight entries equal to one. Flatten either array into a matrix on any of the three cuts. After independent permutations, the matrices agree.';
  controls=group('cut',['Triples','Cut 1','Cut 2','Cut 3'],'Representation');
  stats=formula('Gap = (2 − x)(2 − y)')+row('Included angle',d.deg+'°')+row('x = 2<sup>A/g</sup>',fmt(d.x,6))+row('y = 2<sup>B/g</sup>',fmt(d.y,6))+say('A and B give two side lengths. The half-perimeter is g. Both exponential geometric values are forced by the same rules, yet their difference is positive. Play changes the triangle.');
  plate='Ternary relations   /   geometric values';right='Exact support   ·   rounded values';break
 }
 }
 for (const link of routes) {
   if (+link.dataset.scene!==scene) link.href=destination(+link.dataset.scene)
  }
 if(refresh){
  const focus=document.activeElement
  const selector=focus?.id==='prime'?'#prime':focus?.dataset.key?'[data-key="'+focus.dataset.key+'"][data-val="'+focus.dataset.val+'"]':null
  $('text').innerHTML='<div class="eyebrow">'+String(i+1).padStart(2,'0')+' &nbsp; / &nbsp; '+sub+'</div><h2>'+title+'</h2>'+say(description);
  if ($('settings').dataset.state!==controls) {
   $('settings').innerHTML=controls
   $('settings').dataset.state=controls
   if (selector) root.querySelector(selector)?.focus({preventScroll:true})
  }
  $('ref').textContent='Read the construction  ↗';canvas.setAttribute('aria-label',plate+'. '+description)
 }else{
  root.querySelectorAll('[data-key]').forEach(el=>{let on=S[el.dataset.key]===+el.dataset.val;el.classList.toggle('on',on);el.setAttribute('aria-pressed',String(on))});
  root.querySelectorAll('[data-range]').forEach(el=>{el.value=S[el.dataset.range];el.previousElementSibling.lastChild.textContent=el.value})
 }
  $('example').innerHTML=label+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H21M15 6L21 12L15 18"/></svg>';$('example').onclick=()=>preset===opening.state?start(opening):update(preset,true);
 $('result').textContent=measurement()
 if(i===8||i===4&&S.flag||i===1&&S.res===1) right='Fixed example · A and B apply to Follow A'
 const orbit=spatial()
 $('pan').hidden=!orbit
 $('dragMode').textContent=orbit?'Drag to turn or Shift-drag to move.':'Drag to move the view.'
 $('plate').textContent=plate;$('rightLabel').textContent=right;$('stats').innerHTML=stats
}
function guide(){
 $('story').onclick=null;
 const {p,a,b,scene:i,k}=S,d=D;
 let body=[
 ['Why a lattice?','Every point divides the displayed integer. A thread goes from d to pd with p prime. Build the interval by choosing an exponent from 0 to vₚ(n) independently for each p. In this product of chains, each distinct prime gives one chain of exponents. The drawing stacks equal sums of exponents. Azimuth orders divisors of equal rank by size. Distances on the plate have no intrinsic meaning. The logarithmic view places each divisor at its real log height.','The greatest common divisor takes the smaller exponent on each axis, the least common multiple the larger. Products add axis lengths. Addition uses digits instead. For example, 12 + 30 = 42 introduces 7. Choose lcm to see A and B in the same interval. The gold route multiplies the smallest primes first. Dense intervals use dots. Hover or zoom to identify them. The incoming edges at a point count its distinct prime factors.'],
 ['A finite observation','A and B agree mod pᵏ precisely when k ≤ vₚ(A−B). This is ultrametric proximity. By contrast the clipped length min(k,vₚ(A)) records only how much of A disappears. Two nonzero units can have equal lengths at every depth and different residues. In Addition, the sum digit is the remainder after dividing the two input digits plus the incoming carry by p. A carry past the left edge drops out modulo pᵏ. The rays behind the paths are schematic.','In the matrix view t = p or p² and Q = t². X has rows (0,0,0), (−t,0,0), (−1,−t,0). The rank-one lift is the negative outer product of (Q,t,1) and (1,t,Q). Setting its first entry to zero restores rank two. All changes vanish modulo Q. This is a finite illustration of III §1, not a proof of the uniform tensor criterion. In Image size, a missing box at level j records one lost factor p. Each column has min(j,vₚ) visible losses at depth j. Multiplying the losses over primes and axes reconstructs the observed index. Switch from the diagonal map to its saturated plane and all losses vanish.'],
 ['One point shared by both rows','Extend the example in IV §1.1 (b=1). Take U given by x=0, V by y=0, and W by x+by+Az=0. The two outputs u+w, v+w must share one w. The surviving coordinates obey x+by ≡ 0 mod A. The full grid shows this quotient. The local view replaces A by gcd(A,pᵏ). Saturation replaces it by 1.','Choose both slopes to compare 1 and B. The fraction of points from one stripe grid also in the other is gcd(m,B−1)/m over one full period at the current modulus m. The drawn window need not be a full period. The related ordered lines of V, Proposition 19.3, have equal local types when A>2 and B is a unit mod A. They agree globally exactly for B ≡ ±1 mod A when A>2. The motion setting keeps just the product of primes with vₚ(A) nonzero modulo p.'],
 ['A rational family in two rings','Write A/B = x/y in lowest terms. For the powers (x/y)ʲ at height scale Hⱼ=j, log denominator divided by j is log y. The normalized real growth rate is log(x/y). They give the two membership tests in Paper I. For a constant sequence both limits are zero. The integer control A and the ring named A play different roles.','The bars are log absolute values, namely −vₚ(xⱼ) log p and log |xⱼ|. They sum to zero. Only finitely many can be nonzero here. Constant rationals sit in both rings. This explicit family has ordinary limits and works for every choice of nonprincipal ultrafilter on the positive integers.'],
 ['A measured dimension','Choose two disjoint binary coordinates. The cuts U,V of the generating flags have independent centered normal scores of variance log 2. With thresholds s,t their intersection mass is the product of two Gaussian tails. The surface shows density in standard deviation units, normalized to peak at one. Integrals include the tails beyond the displayed window.','For scalar multiplication by A on the intersection, the defect at depth k is μ(U ∩ V) min(k,vₚ(A)). Change prime and depth in Residues or Rotation. In the XOR example three different binary partitions of two bits give flags at distance D. Their common midpoint is the half-scaled full-block flag. A path through the centre gives the correct metric on these four points. The faint straight triangle is the failed Euclidean comparison.'],
 ['An orthogonal return','For a unit vector e in the first coordinate, Uₚ=(I−wwᵀ/p)P. At odd p the signed permutation P negates coordinate 1. At 2 it swaps coordinates 4 and 5. The two reflections confine the orbit to a circle in five dimensions. Its displayed radius is normalized. Bars give actual coordinates. The first coordinate has reduced denominator pᵏ. The full vector stays at Euclidean norm one.','The rotation alone carries the denominator. Test the graph of multiplication by A. Then N = logₚ |im(A mod pᵏ)| and the height gain is N log p. For joint returns compare the tensor over the prime factors of m with its starting vector. The dot product multiplies. Each diagram preserves one angle only. At m=2 and 168 the projections both equal 1/2. The denominator of the second full vector is 84 times the first.'],
 ['What moves?','On the two-dimensional rational torus let θₚ=(vₚ(x),vₚ(y)) mod p. Start with integral logarithmic velocities. One active prime adds all integer multiples of θₚ/p. Each point in the tile is an allowed vector modulo integer translations. The yellow arrow marks the sum of one generator per active prime, reduced into the tile. It generates the finite quotient by the Chinese remainder theorem.','An integral covector (i,j) belongs to the dual exactly when iθₚ₁+jθₚ₂ vanishes mod p at each selected prime. At (A,Aᴮ) this is the stripe test with slope B and only the surviving primes. The arrows describe tangent constraints. They do not depict physical time or produce the global small-vector bound. In abc use a=A/g, b=B/g and c=a+b with g=gcd(A,B). On the punctured line at x=a/c the maximum log-coordinate norm of the shortest admissible tangent is c/rad(abc). The exact Euler version keeps only the active primes. Try 1 + 8 = 9, then 1 + 3 = 4. See VI, Corollary 17.7 and (23).'],
 ['Divisor classes on two curves','Use Cₜ with y²+y=qₜ(x)=x⁵−3x³+t x²+(2−t)x. At q=3 and 5 the class P=[(1,0)−∞] generates the group of rational points of the Jacobian, of order N. Starting at zero, step by (A−B)P. The visited vertices form a subgroup of order N/gcd(N,A−B). The gain over the unmarked baseline is the logarithm of that order. The circles encode addition, not the real shape of the curve.','Select a bead to read its reduced Mumford pair (u,v) in ascending coefficients for Y=2y+1, where u divides 1+4qₜ−v². Recover uses paired exact orders at reference powers 0,1,…,k−1. The candidate array lists the residues modulo 1479 or 740 giving all the same answers. These fixed queries distinguish every class after 28 or 36 probes respectively.'],
 ['The price of a common sign','Take the unit slopes b with b² ≡ 1 mod n and identify b with −b. There are four classes here. For a chosen orientation the cost is log(n / gcd(n,b−c)). This is the negative log of the overlap fraction of the two stripe lattices. Keep the cheaper cost of c and −c.','The distances come in opposite pairs with lengths log 3, log 5 and log p. In Euclidean space the squared length of the difference of the two longest edge midpoints would be half the displayed test value. This is barely positive at 210 and negative at 330. The obstruction concerns these exact distances. See Research Findings, page 5. A and B are unused in this fixed experiment.'],
 ['Matched separately on all three cuts','This is the anchor pair in VI, Theorem 13.1. A link from row i to row j with central label h means the indicator has a 1 at (i,j,h). No other triples occur. Disjoint block sums give two arrays of size 6 × 6 × 8. Each nonzero column of a flattening has a single one. Sorting the row counts and placing these columns in row order gives identical matrices for the two arrays on each cut.','The left array contains a four-cycle between the first two sites. The right consists of disjoint two-edge stars. A common relabelling cannot identify them. With half-perimeter g, put x = 2^(A/g) and y = 2^(B/g). The respective exponential values are 4 + xy and 2x + 2y. Even so, both bare D values in VI are zero. The full witness reconstruction uses a prime-sensitive tag and an entire family of matched comparisons.']
 ][i];
 let v=i===5&&!S.rot?'<code>w = ['+d.frame.w+']\nUₚᵏ e₁ = ['+d.frame.numer.map(r=>r[0]).join(', ')+'] / '+d.frame.den+'\nHalf squared chord = '+d.gap.halfChordNum+' / '+d.gap.den+'</code>':'';
 $('story').innerHTML='<small>'+sources[i]+'</small><h2>'+body[0]+'</h2>'+say(body[1])+v+say(body[2])+
 '<h3>Try a connected experiment</h3>'+[
 ['Separate two nearby residues',1,{a:13,b:29,p:2,k:4,res:0}],
 ['Follow the missing layers in the rotation',5,{a:12,p:2,k:4,rot:0}],
 ['Test the same stripe in the motion dual',6,{vel:1,dual:1}],
 ['Inspect the numerator and denominator',0,{op:0}],
 ['Follow the scalar graph',5,{rot:0}],
 ['See which image saturation destroys',2,{visible:0,stripe:0}],
 ['Compare with the full stripe grid',2,{visible:1,stripe:0}],
 ['See a geometric obstruction',8,{modulus:210}],
 ['See matched tensor cuts',9,{a:1,b:1,cut:0,turn:2}],
 ['Compare matrix representatives',1,{res:1,p:2,h:2}]
 ].map(([name,j,params],idx)=>idx===i?'<button id="go">'+name+' →</button>':'').join('')+
 '<h3>Controls</h3>'+say('A and B accept integers 1–9999. Enter commits a value. The instrument links carry A, B, p and depth. Each example can be restored. Play sweeps the current measurement. Use ← and → to step, space to play and + or − to zoom. Drag to rotate in spatial views, or shift-drag to pan. Save PNG exports the current plate. Reset view centres the drawing.')+
 '<h3>Reading the evidence</h3>'+say('Integer and residue calculations are exact. Logs, norms, angles and Gaussian probabilities are numerical. Angles, light and layout help compare them. The supplied guide and companion explain which structures come from the six papers and which are deductions made for this exhibit.');
 const jump=[[1,{a:13,b:29,p:2,k:4,res:0}],[5,{a:12,p:2,k:4,rot:0}],[6,{vel:1,dual:1}],[0,{op:0}],[5,{rot:0}],[2,{visible:0,stripe:0}],[2,{visible:1,stripe:0}],[8,{modulus:210}],[9,{a:1,b:1,cut:0,turn:2}],[1,{res:1,p:2,h:2}]][i];
 $('go').onclick=()=>{$('info').close();update({scene:jump[0],...jump[1]},true)};
 stop();$('info').showModal();$('info').scrollTop=0
}
function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').hidden=true,2800)}
$('settings').onclick=e=>{let el=e.target.closest('button');if(el?.dataset.key)update({[el.dataset.key]:+el.dataset.val},false)};
$('settings').onchange=e=>{if(e.target.id==='prime')update({p:+e.target.value})};
$('settings').oninput=e=>{
 if(!e.target.dataset.range)return;
 stop();S[e.target.dataset.range]=+e.target.value;D=domain(S);
 if(S.scene===4)step=round(S.u*4)+8;
 display(false);syncStep()
};
for(let id of ['A','B']){
 let el=$(id);el.onchange=()=>{let n=Number(el.value);if(!/^\d+$/.test(el.value)||!Number.isInteger(n)||n<1||n>9999){el.value=S[id.toLowerCase()];toast('Enter an integer from 1 to 9999.');return}update({[id.toLowerCase()]:n})};
 el.onkeydown=e=>{if(e.key==='Enter'){el.blur();el.focus({preventScroll:true})}}
}
$('swap').onclick=()=>update({a:S.b,b:S.a});
$('help').onclick=guide;
$('close').onclick=()=>$('info').close();
$('info').onclick=e=>{if(e.target.id==='info')$('info').close()};
function advance(dx){
 let lo=S.scene===3?1:0,n=info()[0];if(n>=lo)setStep(lo+mod(step-lo+dx,n-lo+1))
}
$('play').onclick=()=>{if(playing)stop();else{playing=true;if(step>=info()[0])setStep(S.scene===3?1:0);timer=0;syncStep()}};
$('scrub').oninput=e=>{let v=+e.target.value;stop();setStep(v)};
$('prev').onclick=()=>{stop();advance(-1)};$('step').onclick=()=>{stop();advance(1)};
function zoom(f){cam.zoom=clamp(cam.zoom*f,.6,5);$('tip').hidden=true;invalidate()}
$('out').onclick=()=>zoom(.84);$('in').onclick=()=>zoom(1.19);$('reset').onclick=()=>{cam=defaults();invalidate()};
function pointer(e){
 let r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,u=(x-r.width*(.5+cam.panX))/cam.scale+460,v=(y-r.height*(.5+cam.panY))/cam.scale+320;
 let obj=hits.slice().reverse().find(o=>(u-o.x)**2+(v-o.y)**2<=o.r**2);
 return{x,y,obj}
}
canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,pan:e.shiftKey||!spatial()||$('pan').getAttribute('aria-pressed')==='true',moved:false};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{
 let {x,y,obj}=pointer(e),t=$('tip');
 if(drag){let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&abs(dx)+abs(dy)<3)return;
 if(drag.pan){cam.panX=clamp(cam.panX+dx/canvas.clientWidth,-2.6,2.6);cam.panY=clamp(cam.panY+dy/canvas.clientHeight,-2.6,2.6)}
 else{cam.yaw+=dx*.008;cam.pitch=clamp(cam.pitch+dy*.006,.28,1.8)}
 drag.x=e.clientX;drag.y=e.clientY;drag.moved=true;invalidate();t.hidden=true;return}
 t.hidden=!obj;if(obj){t.textContent=obj.info;t.style.left=clamp(x+14,0,canvas.clientWidth-t.offsetWidth-6)+'px';t.style.top=clamp(y+14,0,canvas.clientHeight-t.offsetHeight-5)+'px'}
 canvas.style.cursor=obj?.action?'pointer':'grab'
};
canvas.onpointerup=e=>{let {obj}=pointer(e);if(drag&&!drag.moved){if(obj?.action)obj.action();else if(obj)toast(obj.info)}drag=null;$('tip').hidden=true};
canvas.onpointercancel=()=>drag=null;canvas.onpointerleave=()=>$('tip').hidden=true;
canvas.onwheel=e=>{if(e.ctrlKey||e.metaKey||!e.shiftKey)return;e.preventDefault();zoom(exp(-.001*clamp(e.deltaY,-200,200)))};
canvas.onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.shiftKey && e.key.startsWith('Arrow')){
  e.preventDefault()
  cam.panX=clamp(cam.panX+.09*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),-2.6,2.6)
  cam.panY=clamp(cam.panY+.09*((e.key==='ArrowDown')-(e.key==='ArrowUp')),-2.6,2.6)
  invalidate()
  return
 }
 if(spatial()&&['w','a','s','d'].includes(e.key.toLowerCase())){
  const key=e.key.toLowerCase()
  cam.yaw+=.14*((key==='d')-(key==='a'))
  cam.pitch=clamp(cam.pitch+.1*((key==='s')-(key==='w')),.28,1.8)
  invalidate()
 }

 if($('info').open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();advance(e.key==='ArrowLeft'?-1:1)}
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click()}
 if(e.key==='+')zoom(1.18);if(e.key==='-')zoom(.85)
};
function makePlate(w=2400,h=1800){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 let g=c.getContext('2d');g.scale(w/1200,h/900);g.fillStyle=ink;g.fillRect(0,0,1200,900);
 let p=document.createElement('canvas'),bak=hits;
 render(p,1020,703,w/1200,S,D,cam,clock,step,false);
 g.drawImage(p,90,102,1020,703);hits=bak;
 g.fillStyle=gold;g.font='14px '+mono;g.fillText('THE ARITHMETIC OBSERVATORY    /    JEREMY RODGERS',65,34);
 g.fillStyle=white;g.font='39px '+serif;g.fillText($('text').querySelector('h2').textContent,64,82);
 g.textAlign='right';g.font='16px '+mono;g.fillStyle=teal;let label=S.scene===8?'n = '+S.modulus:S.scene===4?(S.flag?'XOR':'s = '+S.u+'    t = '+S.v):S.scene===1&&S.res===1?'Q = '+D.m.Q:S.scene===5&&!S.rot?'A = '+S.a+'    k = '+S.k:S.scene===7&&S.read?'A = '+S.a+'    tests = '+S.count:'A = '+S.a+'    B = '+S.b;
 g.fillText(label+'    /    '+String(S.scene+1).padStart(2,'0'),1135,78);
 g.textAlign='left';g.font='17px '+mono;g.fillStyle=gold;g.fillText($('plate').textContent.toUpperCase(),68,847);
 g.textAlign='right';g.fillStyle=muted;g.fillText(sources[S.scene],1134,847);
 return c
}
$('save').onclick=()=>{let a=document.createElement('a');a.href=makePlate().toDataURL('image/png');a.download='Observatory_'+tabs[S.scene]+'_'+S.a+'_'+S.b+'.png';a.click();invalidate()};
// Follow one source across measurements. Every prime row opens a live experiment.
function trace(){
 const {a,b,k}=S,F=factors(a),ps=F.length?F:[[2,0]],M=motion(a,b,1).index;
 let seen=ps.reduce((t,[p,e])=>t*p**min(e,k),1);
 const route=[
  ['Inspect all divisors',0,{op:0}],
  ['Count the missing factors',1,{res:2,block:0}],
  ['Compare the two images',2,{visible:1,stripe:0}],
  ['Keep only active primes',6,{vel:1,dual:1}],
  ['Balance A / B at infinity',3,{scale:0}],
  ['Test the sum in the abc experiment',6,{vel:2}]
 ];
 $('story').innerHTML='<small>ONE INTEGER   /   LINKED MEASUREMENTS</small><h2>Follow '+a+'</h2>'+
 say('Start with the integer line. Multiplication by '+a+' reaches only multiples of '+a+'. There are '+a+' residue classes modulo this image. The table tracks the same map at depth '+k+'. Choose any prime to see its five-coordinate return.')+
 '<div class="tablewrap" tabindex="0" role="region" aria-label="Local measurements"><table><thead><tr><th>Prime</th><th>Power in A</th><th>Missing</th><th>Image length</th><th>Active</th></tr></thead><tbody>'+
 ps.map(([p,e])=>'<tr><td><button data-p="'+p+'">'+p+' ›</button></td><td>'+e+'</td><td>'+min(e,k)+'</td><td>'+max(0,k-e)+'</td><td>'+(e%p?'yes':'no')+'</td></tr>').join('')+
 '</tbody></table></div>'+say('The missing and image lengths add to '+k+' in each row. All unlisted primes have exponent zero and full image length. A unit shows a sample row at 2.')+
 '<h3>What each observation keeps</h3>'+row('Factorization',facText(a))+row('Index seen at this depth',seen)+row('Unseen index factor',a/seen)+row('Index after saturation',1)+row('Motion dual at (A, Aᴮ)',M)+row('Log index over all places',fmt(log(a)))+
 say('The missing powers multiply across primes. Saturation fills every gap. The motion test retains one copy of a prime precisely when its exponent in A is nonzero modulo that prime.')+'<h3>Continue with the same inputs</h3><div class="paths">'+route.map(([l],i)=>'<button data-route="'+i+'">'+l+' ›</button>').join('')+'</div>';
 $('story').onclick=e=>{
  const t=e.target.closest('button');if(!t)return;
  let choice=t.dataset.p?[null,5,{rot:0,p:+t.dataset.p}]:route[+t.dataset.route];
  if(!choice)return;$('info').close();$('story').onclick=null;update({scene:choice[1],...choice[2]},true)
 };
 stop();$('info').showModal();$('info').scrollTop=0
}
$('trace').onclick=trace;
