/**
 * THE PORTRAIT HOLOGRAM (About, beside the author's address).
 *
 * A real three-dimensional head, a surface and some 26,000 separate hairs, is
 * drawn from where the visitor stands, and then seen the way a green reflection
 * hologram is seen: one colour that drifts with the angle, laser speckle, sharp
 * at the glass and softer behind it, bright only inside its viewing zone. It is
 * set in a turned brass instrument like the site's other plates.
 *
 * Four passes: the head, the hairs and the equation into one small picture
 * (R brightness, G depth, B and A coverage); then the glass, which rebuilds that
 * picture at eleven wavelengths; then the brass. No library is used.
 *
 * The data (public/shadow/portrait-1) is made outside the repository, see
 * DESIGN.md section 9. A changed file gets a new folder name.
 * How it moves on the page is in portrait.ts.
 */
const BASE = "/shadow/portrait-1/";

/** The camera the head was measured with, in pixels and millimetres; C is the middle of the plate, R its radius, ED the visitor's distance. */
const F = 1710, U0 = 330, V0 = 430, W = 876, H = 1400, D = 400, R = 162, ED = 640;
const C = [1, -25.4, D + 34];

const HEAD=`#version 300 es
precision highp float; precision highp int;`;
const PROJ=`uniform mat3 uR; uniform float uK; const vec3 C=vec3(${C.map((v) => v.toFixed(2)).join()}); const float RP=${R}.;
const float ED=${ED}.0; vec3 seen(vec3 p){ return uR*(p-C)+vec3(0.,0.,ED); }
vec4 clip(vec3 q){ return vec4(q.x*uK,-q.y*uK,(q.z-ED-86.)/1400.*q.z,q.z); }`;
const LIT=`const vec3 L1=vec3(.500,-.560,-.660),L2=vec3(-.84,-.14,-.52),L3=vec3(.80,-.42,.43),L4=vec3(-.86,-.36,.36);
float wrap(float x,float w){ return clamp((x+w)/(1.+w),0.,1.); }`;
const CODE=`vec4 code(float l,float z,float a){ return vec4(sqrt(clamp(l*.5,0.,1.))*a,clamp((z-${ED - 134}.0)/700.,0.,1.)*a,a,a); }`;
const FACE_VS=HEAD+PROJ+`layout(location=0) in vec3 aP; layout(location=1) in vec2 aT; out vec2 vT; out vec3 vP; out float vZ;
void main(){ vT=aT; vP=aP; vec3 q=seen(aP); vZ=q.z; gl_Position=clip(q); }`;
const FACE_FS=HEAD+LIT+CODE+`uniform sampler2D uFace,uNorm,uAo; uniform vec3 uEye; in vec2 vT; in vec3 vP; in float vZ; out vec4 o;
void main(){ vec4 f=texture(uFace,vT); if(f.b<.08) discard; vec4 m=texture(uNorm,vT); vec4 mk=texture(uAo,vT); float ao=mk.r; vec3 n=vec3(m.rg*2.-1.,0.); n.z=-sqrt(max(1.-dot(n,n),.0)); 
 float T=pow(f.r,2.2)*.62, beard=f.g, sh=m.b; vec3 v=normalize(uEye-vP); vec2 px=vT*vec2(876.,1400.)+vec2(330.,430.);
 float eye=mk.g;
 float k=clamp(dot(n,L1),0.,1.), d=.075+1.30*pow(k,1.45)*mix(.16,1.,sh)+.12*wrap(dot(n,L2),.12)+.07*wrap(dot(n,vec3(0.,.80,-.6)),.2); d*=mix(mix(.58,1.,ao),1.,beard*.5);
 vec3 h=normalize(L1+v),h2=normalize(L2+v); float s=(.16*pow(max(dot(n,h),0.),14.)+.25*pow(max(dot(n,h),0.),46.))*sh+.06*pow(max(dot(n,h2),0.),22.);
 float rim=pow(1.-max(dot(n,v),0.),3.)*(.40*wrap(dot(n,L3),.1)+.62*wrap(dot(n,L4),.1));
 float tt=pow(T/.30,1.06)*.30; tt=mix(tt,pow(T/.30,.80)*.30,mk.b); float l=tt*d*1.62+s*(.10+T*1.05)*(1.-eye*.6)+rim*.55*smoothstep(1.,.2,beard);
 l=mix(l,T*(.55+.6*d)*1.25,eye*.85); l+=eye*smoothstep(.24,.5,T)*.55; l=mix(l,l*.72,beard);
 l*=mix(1.,smoothstep(.0,.30,-n.z),.55); l*=mix(1.,.30,smoothstep(488.,478.,px.x)*step(px.y,975.)+smoothstep(1040.,1050.,px.x)*step(px.y,975.));
 float y=(vP.y/(vP.z+0.))*1710.+1000.; l*=mix(1.,smoothstep(1700.,1300.,y),beard);
 o=code(l,vZ,1.); o.a=smoothstep(.18,.82,f.b); }`;
const HAIR_VS=HEAD+PROJ+LIT+`layout(location=0) in vec2 aS; layout(location=1) in vec3 p0; layout(location=2) in vec3 p1; layout(location=3) in vec3 p2; layout(location=4) in vec3 p3; layout(location=5) in vec4 aK;
uniform vec3 uEye; uniform float uPx; out float vL,vZ,vA;
void main(){ float t=aS.x,u=1.-t; vec3 p=u*u*u*p0+3.*u*u*t*p1+3.*u*t*t*p2+t*t*t*p3; vec3 g=normalize(3.*(u*u*(p1-p0)+2.*u*t*(p2-p1)+t*t*(p3-p2))+vec3(1e-4)); p.z+=400.; 
 vec3 q=seen(p); vZ=q.z; vec3 gs=uR*g; vec2 a=normalize((gs.xy-q.xy/q.z*gs.z)+vec2(1e-5)); 
 float w=aK.x*(1.-.55*t*t)*(aK.w>3.5?1.-.5*t:1.), pw=uPx*q.z*1.05, ww=max(w,pw); vA=clamp(w/ww,0.,1.);
 q.xy+=vec2(-a.y,a.x)*aS.y*ww*.5; gl_Position=clip(q);
 vec3 v=normalize(uEye-p); float tl=dot(g,L1),tl2=dot(g,L2); vec3 h=normalize(L1+v),h2=normalize(L2+v); float th=dot(g,h),th2=dot(g,h2);
 float df=.55*sqrt(1.-tl*tl)+.2*sqrt(1.-tl2*tl2), sp=pow(sqrt(max(1.-th*th,0.)),46.)*1.25+pow(sqrt(max(1.-th2*th2,0.)),70.)*.6;
 float b=aK.y; float rim=0.;
 float l; if(aK.w<2.5){ float side=smoothstep(58.,100.,abs(p.x)); l=b*(.05+.34*df+sp*(.5+1.1*fract(aK.z*7.3)))*mix(.30,1.1,smoothstep(0.,.5,t))*(1.+.7*side)*(.45+1.1*pow(fract(aK.z*13.7),1.6)); if(aK.w>1.5) l*=1.25; }
 else if(aK.w<3.5) l=b*(.12+.35*df+.5*sp); else l=b*(.55+.5*t);
 float y=p.y/p.z*1710.+1000.; l*=1.45*smoothstep(1700.,1300.,y); vL=l; }`;
const HAIR_FS=HEAD+CODE+`in float vL,vZ,vA; out vec4 o; void main(){ o=code(vL,vZ,1.); o.a=vA*1.02; }`;
const EQ_VS=HEAD+PROJ+`layout(location=0) in vec2 aQ; uniform vec4 uAt; uniform float uZ; out vec2 vT; out float vZ; void main(){ vT=aQ*.5+.5; vec3 q=seen(vec3(uAt.xy+aQ*uAt.zw,uZ)); vZ=q.z; gl_Position=clip(q); }`;
const EQ_FS=HEAD+CODE+`uniform sampler2D uTex; uniform float uL; in vec2 vT; in float vZ; out vec4 o; void main(){ float a=texture(uTex,vT).r; if(a<.5) discard; o=code(uL*(.72+.28*(1.-vT.y)),vZ,1.); }`;

const DISC_VS=HEAD+PROJ+`layout(location=0) in vec2 aQ; out vec2 vQ; out vec3 vW; void main(){ vQ=aQ; vec3 q=seen(C+vec3(aQ*RP,0.)); vW=q; gl_Position=clip(q); }`;
const DISC_FS=HEAD+`uniform sampler2D uImg,uSpk,uNz; uniform mat3 uR; uniform float uK,uOn,uT; uniform vec2 uRes,uPt; uniform float uDpr; in vec2 vQ; in vec3 vW; out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture(uNz,(i+f+.5)/256.).r; }
vec3 wave(float l){ // nm, close to green, as the eye sees it
 vec3 a=vec3(.0,.52,.40),b=vec3(.015,.86,.30),c=vec3(.10,1.,.13),d=vec3(.36,1.,.035),e=vec3(.74,.90,.0);
 return l<515.?mix(a,b,clamp((l-498.)/17.,0.,1.)):l<531.?mix(b,c,(l-515.)/16.):l<548.?mix(c,d,(l-531.)/17.):mix(d,e,clamp((l-548.)/20.,0.,1.)); }
void main(){ float r=length(vQ); vec2 uv=gl_FragCoord.xy/uRes; vec3 v=normalize(-vW); vec3 lv=transpose(uR)*v; // to the eye, in the plate's own frame
 float ax=lv.x,ay=lv.y; float zp=vW.z;
 // the viewing zone: bright inside it, gone outside it
 float E=exp(-pow(abs(ax)/.46,3.))*exp(-pow(abs(ay+.02)/.40,2.8)); { float bd=(ay+.02+.28*ax)/.26, b2=(ax*.9-.35*ay)/.32; E*=.62+.56*exp(-bd*bd)*(.72+.28*exp(-b2*b2)); } 
 float lam=537.+74.*ay+30.*ax+7.*(vn(vQ*1.6+3.)-.5);
 vec3 col=vec3(0.); float sumd=0.; vec2 dir=normalize(vec2(uR[1].x*.6,-1.)); float wt=0.; float jit=hash(gl_FragCoord.xy)-.5;
 vec4 c0=texture(uImg,uv); float z0=c0.b>.01?c0.g/c0.b*700.+${ED - 134}.0:${ED + 546}.0; float dmax=max(abs(z0-zp),30.);
 // each wavelength in the narrow band rebuilds the picture at a slightly different height: far things smear, the face does not
 const int N=11; for(int i=0;i<N;i++){ float k=(float(i)+jit-5.)/5.; float amt=k*${(.003385/ED).toExponential(4)}*uK; vec2 best=vec2(0.); 
  float dz=min(dmax,520.); vec2 off=dir*amt*dz; off+=vec2(sin(float(i)*2.4),0.)*${(.001476/ED).toExponential(4)}*uK*dz; vec4 s=texture(uImg,uv+off); float zs=s.b>.01?s.g/s.b*700.+${ED - 134}.0:${ED + 546}.0; float ds=abs(zs-zp); 
  float ok=s.b>.01?smoothstep(.0,.35,(ds+30.)/dz-abs(k)*.75+.1):0.; float w=exp(-k*k*1.5); float q=s.r/max(s.b,.02), I=q*q*2.*min(s.b,1.)*ok; col+=wave(lam+k*15.)*I*w; wt+=w; }
 col/=wt; { float L=max(col.g,1e-4),c=1.27*pow(L,1.28); col*=c/L; col*=mix(vec3(.35,.90,1.45),vec3(1.),smoothstep(0.,.34,c)); } 
 // speckle: two sheets of laser grain that slide against each other as the viewer moves
 vec2 sp=gl_FragCoord.xy/uDpr/256./.80; vec4 a=texture(uSpk,sp+vec2(ax,ay)*.55),b=texture(uSpk,sp*1.03+vec2(.37,.11)-vec2(ax,ay)*.8); float ph=ax*31.+ay*23.; vec2 fld=(a.rg*2.-1.)+mat2(cos(ph),-sin(ph),sin(ph),cos(ph))*(b.rg*2.-1.)*.8; float S=dot(fld,fld)*2.35; S=mix(1.,min(S,3.),.13);
 // emulsion: wood-grain fringes, dust rings, a breath of scattered light
 float g=vn(vQ*1.25+7.)*4.6+vn(vQ*3.1)*1.1+vQ.x*.8+ax*2.1+ay*2.6; float wood=.5+.5*sin(6.2832*g); wood=1.-.13*smoothstep(.35,1.,wood);
 float dust=0.; for(int i=0;i<5;i++){ vec2 c=vec2(hash(vec2(float(i),3.1)),hash(vec2(float(i),7.7)))*1.5-.75; float q=length(vQ-c-vec2(ax,ay)*.05); dust+=cos(q*q*(900.+300.*float(i)))*exp(-q*q*260.); } wood+=dust*.05;
 float veil=(.0065+.010*vn(vQ*2.+ax*2.))*(.6+.4*wood); vec3 band=wave(lam);
 float edge=smoothstep(.998,.955,r); 
 vec3 light=(col*1.70*mix(1.,wood,.16)+band*veil*wood)*S*E*uOn*edge; 
 float lum=dot(light,vec3(.25,.65,.1)); light+=vec3(.80,.86,.62)*pow(max(lum-.46,0.),1.35)*.95; light=1.-exp(-light*1.80); light=pow(light,vec3(1.12));
 // the glass in front: a soft window, a hint of the lamp, hairline scratches where the light catches
 vec3 rr=reflect(-v,uR*vec3(0.,0.,-1.)); rr.z=-abs(rr.z); float win=smoothstep(.16,.03,abs(rr.x+.36))*smoothstep(.30,.08,abs(rr.y+.40)); win*=.75+.25*smoothstep(.012,.02,abs(rr.x+.36)); float sheen=exp(-dot(rr.xy-vec2(.55,-.32),rr.xy-vec2(.55,-.32))*7.);
 float sc=smoothstep(.985,1.,vn(vec2(dot(vQ,vec2(.86,.5))*420.,dot(vQ,vec2(-.5,.86))*5.)))*.5; float fr=.045+.95*pow(1.-abs(dot(v,uR*vec3(0.,0.,-1.))),5.);
 vec3 glass=fr*(vec3(.75,.86,1.)*win*.85+vec3(1.,.72,.42)*sheen*.5+vec3(.10,.12,.16)*.07)*(1.+sc); 
 vec3 base=vec3(.0010,.0018,.0016)*(1.-.4*r); vec3 c=light+pow(glass+base,vec3(1./2.2))*.55; c*=mix(.35,1.,smoothstep(1.,.93,r)); { float be=smoothstep(.968,.976,r)*smoothstep(.990,.982,r); vec2 q=vQ/max(r,1e-3); float a=dot(q,normalize(vec2(-.62+rr.x*1.6,-.60+rr.y*1.6))); c+=(vec3(1.,.86,.62)*pow(max(a,0.),9.)*.55+vec3(.5,.75,1.)*pow(max(-a,0.),14.)*.28+vec3(.10,.42,.13)*uOn*.12)*be; } c+=(hash(gl_FragCoord.xy+.5)-.5)/255.; o=vec4(c,1.); }`;

// ---------- the brass instrument: same profiles as the site's other plates
const METAL_VS=HEAD+PROJ+`layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU; uniform mat3 uOwn,uTip; uniform float uFree; out vec3 vW,vN,vL,vT; out vec2 vU;
void main(){ vec3 p=uOwn*aP,n=uOwn*aN; vec3 t=uOwn*normalize(vec3(-aP.y,aP.x,1e-5)); mat3 M=uFree>.5?uTip:uR; vec3 q=M*(p*RP)+vec3(0.,0.,ED); vW=q; vN=M*n; vT=M*t; vL=aP; vU=aU; gl_Position=clip(q); }`;
const METAL_FS=HEAD+`uniform sampler2D uNz; uniform int uKind; uniform float uOn; uniform vec3 uGlow; in vec3 vW,vN,vL,vT; in vec2 vU; out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture(uNz,(i+f+.5)/256.).r; }
float fbm(vec2 p){ return vn(p)*.55+vn(p*2.3+3.)*.29+vn(p*5.1+9.)*.16; }
vec3 T,B; float st,sb;
float lobe(vec3 r,vec3 d,float s,float len,vec3 ax){ float fd=dot(r,d); if(fd<-.1) return 0.; vec3 e=r-d; float al=dot(e,ax); e-=ax*(al-clamp(al,-len,len)); float x=dot(e,T),y=dot(e,B),z=dot(e,e)-x*x-y*y; float a=st*st+s*s,b=sb*sb+s*s; return exp(-.5*(x*x/a+y*y/b+z/(min(a,b)+.02)))*s*s/sqrt(a*b); }
vec3 env(vec3 r){ vec3 c=vec3(.016,.017,.021)+vec3(.035,.030,.026)*smoothstep(.5,-1.,r.y)+vec3(.05,.036,.022)*exp(-3.*pow(r.x+.2,2.))*smoothstep(-.6,.8,r.y)*.6;
 c+=vec3(1.,.84,.60)*8.*lobe(r,normalize(vec3(-.62,-.52,-.58)),.10,.26,normalize(vec3(.5,-.7,.1)));
 c+=vec3(1.,.80,.55)*3.0*lobe(r,normalize(vec3(.78,-.28,-.55)),.10,.34,vec3(0.,1.,0.));
 c+=vec3(.55,.74,1.)*3.4*lobe(r,normalize(vec3(.42,-.86,.28)),.20,.25,vec3(1.,0.,0.));
 c+=vec3(1.,.70,.42)*1.6*lobe(r,normalize(vec3(-.25,.80,-.54)),.16,.5,vec3(1.,0.,0.));
 c+=vec3(.6,.76,1.)*2.2*lobe(r,normalize(vec3(-.93,.05,.36)),.14,.5,vec3(0.,1.,0.)); return c; }
float tick(float an,float r,float n,float w,float r0,float r1){ float f=abs(fract(an*n/6.2831853+.5)-.5)*6.2831853/n*r; float a=fwidth(r)*.75+1e-5; return (1.-smoothstep(w-a,w+a,f))*smoothstep(r0-a,r0+a,r)*(1.-smoothstep(r1-a,r1+a,r))*min(1.,w/a*1.2); }
float line(float r,float at,float w){ float a=fwidth(r)*.75+1e-5; return (1.-smoothstep(w-a,w+a,abs(r-at)))*min(1.,w/a*1.2); }
void main(){ vec3 v=normalize(-vW),n=normalize(vN); T=normalize(vT-n*dot(vT,n)); B=cross(n,T); float r=length(vL.xy),an=atan(vL.y,vL.x); vec3 base=vec3(.80,.55,.265); float ro=.30,dark=0.,ao=1.,metal=1.; 
 float pat=fbm(vL.xy*6.+vL.z*9.), sm=vn(vL.xy*17.+4.); st=.15; sb=.34;
 if(uKind==0){ base=vec3(.66,.44,.205); float turned=(vn(vec2(r*760.,an*1.5))-.5)*.06+(vn(vec2(r*210.,2.))-.5)*.03; n=normalize(n+B*turned); 
  float t=max(max(tick(an,r,720.,.0011,1.118,1.142),tick(an,r,144.,.0014,1.105,1.142)),tick(an,r,36.,.0022,1.082,1.142)); t=max(t,max(line(r,1.146,.0014),line(r,1.036,.0012))); t*=step(vL.z,-.05); dark=t*.93; base*=mix(.62,1.08,smoothstep(.25,.7,pat)); st=.085+.05*sm; sb=.30; 
  ao=mix(.42,1.,smoothstep(-.0,-.045,vL.z)); if(r<1.035) ao*=.9; }
 else if(uKind==1){ float ps=atan(-(vL.z+.012),r-1.197); float ph=an*230./6.2831853+ps/6.2831853*3.; float f=fract(ph)*2.-1., aa=clamp(1.25-fwidth(ph)*1.7,0.,1.); vec3 al=normalize(T*.80+B*.60); n=normalize(n+al*f*1.05*aa); ao=mix(.62,1.-.80*pow(abs(f),5.),aa); st=.11; sb=.14; base=vec3(.78,.58,.30); T=normalize(T-n*dot(T,n)); B=cross(n,T); }
 else if(uKind==2){ st=.05+.03*sm; sb=.10+.05*sm; base*=mix(.8,1.1,pat); }
 else if(uKind==3){ base=vec3(.011,.0115,.013); metal=0.; st=sb=.22; }
 else if(uKind==4){ base=vec3(.56,.57,.58); st=.10; sb=.2; }
 vec3 rf=reflect(-v,n); float nv=max(dot(n,v),0.); vec3 e=env(rf); vec3 f0=metal>.5?base:vec3(.045); vec3 F=f0+(1.-f0)*pow(1.-nv,5.)*(metal>.5?.55:.4); 
 vec3 c=e*F; if(metal<.5) c+=base*(.2+.9*max(dot(n,normalize(vec3(-.62,-.52,-.58))),0.)); 
 c*=ao; c=mix(c,c*.07+vec3(.0016,.0012,.0008),dark);
 // the picture's own light, on the lip that faces it
 { vec3 in3=vec3(-vL.xy/max(r,1e-3),0.); float lip=smoothstep(1.05,1.0,r)*step(.9,r); c+=uGlow*base*lip*(uKind==0?1.:0.)*(.35+.65*smoothstep(1.,-.6,vL.y))*uOn; } c*=1.12; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(c,vec3(1./2.2)); c+=(hash(gl_FragCoord.xy)-.5)/255.;
 o=vec4(c,1.); }`;

/** Unpacks the nine grey maps into three textures: 0 tone, beard, edge; 1 normal, shadow; 2 openness, eyes, brows and lips. */
const UNPACK_VS = `#version 300 es
void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }`;
const UNPACK_FS = `#version 300 es
precision highp float; uniform sampler2D uAt; uniform int uSet; out vec4 o;
float sharp(int i){ return texelFetch(uAt,ivec2(gl_FragCoord.xy)+ivec2(876*i,0),0).r; }
float soft(int i){ vec2 p=clamp(gl_FragCoord.xy*.5,vec2(.5),vec2(437.5,699.5))+vec2(2628+438*(i%3),700*(i/3)); return texture(uAt,p/vec2(3942.,1400.)).r; }
void main(){ o=uSet==0?vec4(sharp(0),soft(0),soft(1),1.):uSet==1?vec4(sharp(1),sharp(2),soft(2),1.):vec4(soft(3),soft(4),soft(5),1.); }`;

type Mat3 = number[];
type Profile = [number, number][];
interface Solid { P: number[]; N: number[]; T: number[]; I: number[] }
interface Part { kind: number; vao: WebGLVertexArrayObject; count: number; free: boolean; own: Mat3 }
interface Program { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> }

const mul = (a: Mat3, b: Mat3): Mat3 => { const o: number[] = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]); return o; };
const rotation = (yaw: number, pitch: number): Mat3 => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch); return mul([1, 0, 0, 0, cp, sp, 0, -sp, cp], [cy, 0, -sy, 0, 1, 0, sy, 0, cy]); };

/** Turns a profile (radius, height towards the visitor) on the lathe. */
function lathe(prof: Profile, seg: number, close = true): Solid {
  const P: number[] = [], N: number[] = [], T: number[] = [], I: number[] = [], k = prof.length, e = close ? k : k - 1, nrm: Profile = []; let base = 0;
  for (let j = 0; j < e; j++) { const a = prof[j], b = prof[(j + 1) % k], dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1; nrm.push([dz / l, -dr / l]); }
  const area = prof.reduce((s, a, i) => { const b = prof[(i + 1) % k]; return s + a[0] * b[1] - b[0] * a[1]; }, 0), sg = close ? Math.sign(area) : 1;
  const soften = (x: [number, number], y: [number, number]): [number, number] => { if (x[0] * y[0] + x[1] * y[1] < 0.8) return x; const s = [x[0] + y[0], x[1] + y[1]], l = Math.hypot(s[0], s[1]); return [s[0] / l, s[1] / l]; };
  for (let j = 0; j < e; j++) {
    const n = nrm[j], ends = [[prof[j], soften(n, nrm[(j - 1 + e) % e]), 0], [prof[(j + 1) % k], soften(n, nrm[(j + 1) % e]), 1]] as const;
    for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); for (const [v, m, w] of ends) { P.push(v[0] * c, v[0] * s, -v[1]); N.push(m[0] * c * sg, m[0] * s * sg, -m[1] * sg); T.push(i / seg, w); } }
    for (let i = 0; i < seg; i++) { const o = base + i * 2; I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
    base += (seg + 1) * 2;
  }
  return { P, N, T, I };
}
/** Rounds the corners of a profile, so that every edge catches a line of light. */
function round(pts: Profile, rad: number, n = 4): Profile {
  const o: Profile = [], k = pts.length;
  for (let i = 0; i < k; i++) {
    const p = pts[i], a = pts[(i - 1 + k) % k], b = pts[(i + 1) % k], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]), d = Math.min(rad, lu * 0.45, lv * 0.45);
    const A = [p[0] + (u[0] / lu) * d, p[1] + (u[1] / lu) * d], B = [p[0] + (v[0] / lv) * d, p[1] + (v[1] / lv) * d];
    for (let j = 0; j <= n; j++) { const t = j / n, m = (x: number, y: number, z: number) => (x * (1 - t) + y * t) * (1 - t) + (y * (1 - t) + z * t) * t; o.push([m(A[0], p[0], B[0]), m(A[1], p[1], B[1])]); }
  }
  return o;
}
function place(g: Solid, m: Mat3, at: number[]): Solid {
  const go = (a: number[], add: boolean) => { const o: number[] = []; for (let i = 0; i < a.length; i += 3) for (let r = 0; r < 3; r++) o.push(m[r] * a[i] + m[3 + r] * a[i + 1] + m[6 + r] * a[i + 2] + (add ? at[r] : 0)); return o; };
  return { ...g, P: go(g.P, true), N: go(g.N, false) };
}

/** The brass instrument, in plate radii. Kinds: 0 engraved ring, 1 rope edge, 2 polished brass, 3 black, 4 steel. */
function instrument(): { kind: number; solid: Solid; free: boolean; own: Mat3 }[] {
  const one: Mat3 = [1, 0, 0, 0, 1, 0, 0, 0, 1], out: { kind: number; solid: Solid; free: boolean; own: Mat3 }[] = [], add = (kind: number, solid: Solid, free = false, own = one) => { out.push({ kind, solid, free, own }); };
  add(0, lathe(round([[1, -0.05], [1, 0.012], [1.03, 0.055], [1.155, 0.055], [1.155, -0.05]], 0.006), 360));
  add(3, lathe(round([[1.155, -0.06], [1.155, 0.036], [1.176, 0.036], [1.176, -0.06]], 0.004), 240));
  add(1, lathe(Array.from({ length: 16 }, (_, i): [number, number] => { const a = (-i / 16) * Math.PI * 2; return [1.197 + 0.0235 * Math.cos(a), 0.012 + 0.0235 * Math.sin(a)]; }), 420));
  add(3, lathe(round([[0.001, -0.075], [0.001, -0.055], [1.19, -0.055], [1.19, -0.075]], 0.004), 160));
  for (let i = 0; i < 6; i++) { // six screws, each stopped at its own angle
    const t = ((15 + 60 * i) * Math.PI) / 180, cx = 1.058 * Math.cos(t), cy = 1.058 * Math.sin(t), a = t * 3 + 0.4, c = Math.cos(a), s = Math.sin(a), w = 0.0115, h = 0.0017;
    add(4, place(lathe([[0.0135, 0.052], [0.0135, 0.0615], [0.0115, 0.0645], [0.0001, 0.0648]], 28, false), one, [cx, cy, 0]));
    add(3, { P: [[-w, -h], [w, -h], [w, h], [-w, h]].flatMap(([p, q]) => [cx + p * c - q * s, cy + p * s + q * c, -0.0655]), N: [0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1], T: [0, 0, 0, 0, 0, 0, 0, 0], I: [0, 1, 2, 0, 2, 3] });
  }
  const tilt = (13 * Math.PI) / 180, lean = (9 * Math.PI) / 180, own = mul([1, 0, 0, 0, Math.cos(tilt), Math.sin(tilt), 0, -Math.sin(tilt), Math.cos(tilt)], [Math.cos(lean), 0, -Math.sin(lean), 0, 1, 0, Math.sin(lean), 0, Math.cos(lean)]);
  add(2, lathe(round([[1.285, -0.022], [1.285, 0.022], [1.31, 0.022], [1.31, -0.022]], 0.005), 360), true, own);
  add(3, lathe(round([[1.2825, -0.006], [1.2825, 0.006], [1.286, 0.006], [1.286, -0.006]], 0.001), 240), true, own);
  const upright: Mat3 = [1, 0, 0, 0, 0, 1, 0, -1, 0];
  for (const side of [1, -1]) { // the pivots, and the rod it hangs from
    const rod = (r: number, l: number, kind: number, y: number) => add(kind, place(lathe(round([[0.0001, -l / 2], [0.0001, l / 2], [r, l / 2], [r, -l / 2]], r * 0.12), 40), upright, [0, side * y, 0.005]), true);
    rod(0.018, 0.13, 4, 1.275); rod(0.036, 0.042, 2, 1.232); rod(0.042, 0.055, 2, 1.342); if (side < 0) rod(0.014, 1.6, 4, 2.15);
  }
  return out;
}

const picture = (name: string) => new Promise<HTMLImageElement>((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = () => reject(new Error(name)); i.src = BASE + name; });

/** head.bin: the surface and the hairs, in sixteen-bit steps, low bytes and high bytes apart, packed with gzip. */
async function measurements() {
  const answer = await fetch(`${BASE}head.bin`); if (!answer.ok || !answer.body) throw new Error("head.bin");
  const all = await new Response(answer.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const [gx, gy, hairs] = new Uint32Array(all, 0, 3), f = new Float32Array(all, 16, 12), bytes = new Uint8Array(all, 64); let at = 0;
  const words = (n: number) => { const lo = bytes.subarray(at, at + n), hi = bytes.subarray(at + n, at + 2 * n); at += 2 * n; return (i: number) => lo[i] | (hi[i] << 8); };
  const n = gx * gy, step = words(n), depth = new Float32Array(n); let row = 0;
  for (let j = 0; j < gy; j++) { row = (row + step(j * gx)) & 65535; let v = row; for (let i = 0; i < gx; i++) { if (i) v = (v + step(j * gx + i)) & 65535; depth[j * gx + i] = f[0] + v * f[1]; } }
  const held = bytes.subarray(at, at + n); at += n;
  const hair = new Float32Array(hairs * 16), whole = new Int32Array(hairs * 3);
  for (let k = 0; k < 4; k++) for (let c = 0; c < 3; c++) { const w = words(hairs); for (let i = 0; i < hairs; i++) { const v = w(i), q = (whole[i * 3 + c] += k ? (v >>> 1) ^ -(v & 1) : v); hair[i * 16 + k * 3 + c] = f[2] + q * f[3]; } }
  for (let c = 0; c < 4; c++) { for (let i = 0; i < hairs; i++) hair[i * 16 + 12 + c] = f[4 + c] + bytes[at + i] * f[8 + c]; at += hairs; }
  return { gx, gy, hairs, depth, held, hair };
}

export interface Hologram {
  canvas: HTMLCanvasElement;
  /** yaw and pitch in radians; light 0 to 1. */
  draw(yaw: number, pitch: number, light: number): void;
  /** sharpness of the canvas, sharpness of the head inside it, share of the hairs: all 1 at best. */
  ease(canvas: number, head: number, hairs: number): void;
  dispose(): void;
}

/** Makes the live picture inside `host`, or gives null where this device should keep the still one. */
export async function hologram(host: HTMLElement): Promise<Hologram | null> {
  const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "low-power" }); if (!context) return null;
  const gl = context, drop = () => { gl.getExtension("WEBGL_lose_context")?.loseContext(); canvas.remove(); };
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  if (/swiftshader|llvmpipe|basic render/i.test(info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "")) { drop(); return null; }
  try { return await build(gl, canvas, host, drop); } catch (error) { drop(); throw error; }
}

async function build(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement, host: HTMLElement, drop: () => void): Promise<Hologram> {
  // The programs are compiled while the data is on its way, off the page's own thread where the browser can.
  const compile = (vs: string, fs: string) => { const p = gl.createProgram()!; for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(p, s); } gl.linkProgram(p); return p; };
  const raw = { face: compile(FACE_VS, FACE_FS), hair: compile(HAIR_VS, HAIR_FS), eq: compile(EQ_VS, EQ_FS), disc: compile(DISC_VS, DISC_FS), metal: compile(METAL_VS, METAL_FS), unpack: compile(UNPACK_VS, UNPACK_FS) };
  const [maps, equation, head] = await Promise.all([picture("head.webp"), picture("equation.webp"), measurements()]);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (parallel) for (let i = 0; i < 400 && !Object.values(raw).every((p) => gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR)); i++) await new Promise((done) => setTimeout(done, 25));
  const ready = (p: WebGLProgram): Program => {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error((gl.getAttachedShaders(p) ?? []).map((s) => gl.getShaderInfoLog(s)).join(" ") || "link");
    const u: Program["u"] = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number; i < n; i++) { const a = gl.getActiveUniform(p, i)!; u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u };
  };
  const P = { face: ready(raw.face), hair: ready(raw.hair), eq: ready(raw.eq), disc: ready(raw.disc), metal: ready(raw.metal), unpack: ready(raw.unpack) };

  const buffer = (data: ArrayBufferView, target: number = gl.ARRAY_BUFFER) => { gl.bindBuffer(target, gl.createBuffer()); gl.bufferData(target, data, gl.STATIC_DRAW); };
  const floats = (slot: number, size: number, data: Float32Array) => { buffer(data); gl.enableVertexAttribArray(slot); gl.vertexAttribPointer(slot, size, gl.FLOAT, false, 0, 0); };
  const shape = () => { const v = gl.createVertexArray()!; gl.bindVertexArray(v); return v; };
  const bind = (unit: number, texture: WebGLTexture, where: WebGLUniformLocation | null) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture); gl.uniform1i(where, unit); };
  const finish = (mip: boolean, wrap: number) => { if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); };
  const fresh = () => { const t = gl.createTexture()!; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); return t; };
  const fromPicture = (i: HTMLImageElement, mip: boolean) => { const t = fresh(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, i); finish(mip, gl.CLAMP_TO_EDGE); return t; };
  const fromBytes = (n: number, data: Uint8Array) => { const t = fresh(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, data); finish(false, gl.REPEAT); return t; };
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);

  // the maps of the head
  const packed = fromPicture(maps, false), desk = gl.createFramebuffer(), blank = shape();
  const [tFace, tNorm, tOpen] = [0, 1, 2].map((set) => {
    const t = fresh(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, desk); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, W, H);
    gl.useProgram(P.unpack.p); bind(0, packed, P.unpack.u.uAt); gl.uniform1i(P.unpack.u.uSet, set); gl.bindVertexArray(blank); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindTexture(gl.TEXTURE_2D, t); finish(true, gl.CLAMP_TO_EDGE); return t;
  });
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(desk); gl.deleteTexture(packed);
  const tEq = fromPicture(equation, true);

  // the surface: one point for every fourth pixel of the camera
  const { gx, gy } = head, at = new Float32Array(gx * gy * 3), uv = new Float32Array(gx * gy * 2), index: number[] = [];
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
    const k = j * gx + i, z = D + head.depth[k]; at.set([((U0 + i * 4 + 0.5 - 764) / F) * z, ((V0 + j * 4 + 0.5 - 1000) / F) * z, z], k * 3); uv.set([(i * 4 + 0.5) / W, (j * 4 + 0.5) / H], k * 2);
    if (i < gx - 1 && j < gy - 1 && head.held[k]) index.push(k, k + 1, k + gx, k + gx, k + 1, k + gx + 1);
  }
  const vFace = shape(); floats(0, 3, at); floats(1, 2, uv); buffer(new Uint32Array(index), gl.ELEMENT_ARRAY_BUFFER);

  // the hairs: one ribbon, drawn once for each
  const SEG = 6, vHair = shape(); floats(0, 2, new Float32Array(Array.from({ length: SEG + 1 }, (_, i) => [i / SEG, -1, i / SEG, 1]).flat())); buffer(head.hair);
  for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, i < 4 ? 3 : 4, gl.FLOAT, false, 64, i * 12); gl.vertexAttribDivisor(1 + i, 1); }

  const vQuad = shape(); floats(0, 2, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const vDisc = shape(); floats(0, 2, new Float32Array([0, 0, ...Array.from({ length: 161 }, (_, i) => [1.004 * Math.cos((i / 80) * Math.PI), 1.004 * Math.sin((i / 80) * Math.PI)]).flat()]));

  // laser grain: a random complex field, softened to the size of one grain; and plain noise for the metal
  const n = 256, re = new Float32Array(n * n), im = new Float32Array(n * n), grain = new Uint8Array(n * n * 4), noise = new Uint8Array(n * n * 4), soft = [0.28, 1, 0.28]; let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, clamp = (v: number) => Math.max(0, Math.min(255, v));
  for (let i = 0; i < n * n; i++) { const a = Math.sqrt(-2 * Math.log(random() + 1e-9)), b = random() * 6.2832; re[i] = a * Math.cos(b); im[i] = a * Math.sin(b); }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let a = 0, b = 0; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const w = soft[p + 1] * soft[q + 1], k = ((j + q + n) % n) * n + ((i + p + n) % n); a += re[k] * w; b += im[k] * w; } grain.set([clamp(128 + a * 36), clamp(128 + b * 36), 0, 255], (j * n + i) * 4); }
  for (let i = 0; i < noise.length; i++) noise[i] = random() * 256;
  const tGrain = fromBytes(n, grain), tNoise = fromBytes(n, noise);

  const brass: Part[] = instrument().map(({ kind, solid, free, own }) => { const vao = shape(); floats(0, 3, new Float32Array(solid.P)); floats(1, 3, new Float32Array(solid.N)); floats(2, 2, new Float32Array(solid.T)); buffer(new Uint32Array(solid.I), gl.ELEMENT_ARRAY_BUFFER); return { kind, vao, count: solid.I.length, free, own }; });

  // the small picture of the head that the glass looks at
  let w = 0, h = 0, rw = 0, rh = 0, dpr = 1, sharp = 1, inner = 1, share = 1, sized = 0;
  let many: WebGLFramebuffer | null = null, flat: WebGLFramebuffer | null = null, colour: WebGLRenderbuffer | null = null, depth: WebGLRenderbuffer | null = null, image: WebGLTexture | null = null;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2) * sharp; const nw = Math.max(2, Math.round(host.clientWidth * dpr)), nh = Math.max(2, Math.round(host.clientHeight * dpr));
    if (nw === w && nh === h && sized === inner) return;
    sized = inner; w = canvas.width = nw; h = canvas.height = nh; const s = Math.min((dpr < 1.5 ? 1.08 : 0.9) * inner, 1500 / w); rw = Math.round(w * s); rh = Math.round(h * s);
    gl.deleteFramebuffer(many); gl.deleteFramebuffer(flat); gl.deleteRenderbuffer(colour); gl.deleteRenderbuffer(depth); gl.deleteTexture(image);
    const samples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES) as number);
    many = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, many);
    colour = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, colour); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA8, rw, rh); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, colour);
    depth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depth); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, rw, rh); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
    flat = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, flat); image = fresh(); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, rw, rh); finish(false, gl.CLAMP_TO_EDGE); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, image, 0);
  }

  const SPAN = 1.5; // half the width of the canvas, in plate radii
  const EQ = { z: 205, v: 378, half: 300, light: 0.6, layers: 7 }; // where the equation floats: millimetres behind the glass
  function draw(yaw: number, pitch: number, light: number) {
    if (gl.isContextLost()) return;
    size(); const k = ED / (R * SPAN), M = rotation(yaw, pitch), eye = [0, 1, 2].map((r) => -ED * M[r * 3 + 2] + C[r]);
    const use = ({ p, u }: Program) => { gl.useProgram(p); gl.uniformMatrix3fv(u.uR ?? null, false, M); gl.uniform1f(u.uK ?? null, k); gl.uniform3fv(u.uEye ?? null, eye); return u; };
    gl.bindFramebuffer(gl.FRAMEBUFFER, many); gl.viewport(0, 0, rw, rh); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    let u = use(P.face); bind(0, tFace, u.uFace); bind(1, tNorm, u.uNorm); bind(2, tOpen, u.uAo); gl.bindVertexArray(vFace); gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
    u = use(P.hair); gl.uniform1f(u.uPx, 2 / (k * rw)); gl.bindVertexArray(vHair); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, Math.round(head.hairs * share)); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    u = use(P.eq); bind(0, tEq, u.uTex); gl.bindVertexArray(vQuad); const s = ((C[2] / F) * (ED + EQ.z)) / ED; gl.uniform4f(u.uAt, C[0], C[1] + (EQ.v - 900) * s, EQ.half * 1.08 * s, EQ.half * 0.27 * s);
    for (let i = 0; i < EQ.layers; i++) { gl.uniform1f(u.uZ, C[2] + EQ.z + i * 2.2); gl.uniform1f(u.uL, EQ.light * (i ? 0.34 * (1 - i / EQ.layers) : 1)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, many); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, flat); gl.blitFramebuffer(0, 0, rw, rh, 0, 0, rw, rh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    u = use(P.disc); bind(0, image!, u.uImg); bind(1, tGrain, u.uSpk); bind(2, tNoise, u.uNz); gl.uniform2f(u.uRes, w, h); gl.uniform1f(u.uOn, light); gl.uniform1f(u.uDpr, dpr); gl.bindVertexArray(vDisc); gl.drawArrays(gl.TRIANGLE_FAN, 0, 162);
    u = use(P.metal); bind(2, tNoise, u.uNz); gl.uniformMatrix3fv(u.uTip, false, rotation(0, pitch)); gl.uniform1f(u.uOn, light); gl.uniform3f(u.uGlow, 0.01, 0.075, 0.012);
    for (const part of brass) { gl.uniform1i(u.uKind, part.kind); gl.uniform1f(u.uFree, part.free ? 1 : 0); gl.uniformMatrix3fv(u.uOwn, false, part.own); gl.bindVertexArray(part.vao); gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_INT, 0); }
  }
  host.appendChild(canvas);
  return { canvas, draw, ease(a, b, c) { sharp = a; inner = b; share = c; }, dispose: drop };
}
