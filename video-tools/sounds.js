// Awaaz ke effects, sab yahin banaye jaate hain (koi bahar ki file nahi, isliye copyright ka jhanjhat nahi).
const SR=48000;
// saans: 0..1, chaadar aur kharrata dono isi se chalte hain
const BREATH={first:.35,every:3.75,inh:1.45,gap:.12,exh:1.5};
function breath(T){const p=((T-BREATH.first)%BREATH.every+BREATH.every)%BREATH.every,{inh,gap,exh}=BREATH;return p<inh?ss(0,inh,p):p<inh+gap?1:1-ss(0,exh+.3,p-inh-gap)}
function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
function reson(f,bw){const r=Math.exp(-Math.PI*bw/SR),a=2*r*Math.cos(2*Math.PI*f/SR),b=-r*r,g=(1-r*r)*Math.sin(2*Math.PI*f/SR);let y1=0,y2=0;return x=>{const y=g*x+a*y1+b*y2;y2=y1;y1=y;return y}}
const lowp=f=>{const k=1-Math.exp(-2*Math.PI*f/SR);let y=0;return x=>y+=k*(x-y)},highp=f=>{const l=lowp(f);return x=>x-l(x)};
// kharrate: saans andar = gale ki phadphadahat, saans bahar = naak se halki phoonk
function snore(len,stopAt){const o=new Float32Array(len),R=rng(77);for(let k=0;;k++){const t0=BREATH.first+k*BREATH.every;if(t0>=stopAt)break;const st=.86+.28*R(),n=Math.floor(BREATH.inh*SR),s0=Math.floor(t0*SR);
  const F=[[290,90,.55],[560,120,1],[980,170,.95],[1720,280,.6],[2900,480,.28]].map(([f,b,a])=>[reson(f*(.96+.08*R()),b),a]),nz=lowp(3200),hz=highp(500),h1=highp(230),h2=highp(230);let ph=0,last=0,next=0,burst=0,dec=0;
  for(let i=0;i<n&&s0+i<len;i++){const u=i/n,env=Math.pow(ss(0,.3,u),1.3)*(1-ss(.88,1,u)),f0=lerp(38,58,ss(0,.7,u))*(1+.05*Math.sin(u*19+k));ph+=f0/SR;if(ph>=next){next=ph+1+(R()-.5)*.24;burst=.75+.5*R();dec=Math.exp(-1/(SR*(.0045+.003*R())))}
   burst*=dec;const w=R()*2-1,pul=burst*(.5+.9*w),x=(pul-last)*1.5+pul*.35+w*.05;last=pul;let y=0;for(const [q,a] of F)y+=q(x)*a;o[s0+i]+=h2(h1(y*2.6+hz(nz(w))*.09*(.3+burst)))*env*st*4.6}
  const m=Math.floor(BREATH.exh*SR),s1=s0+Math.floor((BREATH.inh+BREATH.gap)*SR),A=reson(760,300),B=reson(1500,520),l=lowp(3000),h=highp(350);
  for(let i=0;i<m&&s1+i<len;i++){const u=i/m,e=ss(0,.16,u)*Math.pow(1-u,1.4),w=R()*2-1;o[s1+i]+=h(A(w)*.62+B(w)*.42+l(w)*.07)*e*st*2.3}}
 const cut=Math.floor(stopAt*SR);for(let i=0;i<len;i++){if(i>=cut)o[i]*=Math.max(0,1-(i-cut)/240)}return o}
function rain(len,seed){const o=new Float32Array(len),R=rng(seed),a=lowp(900),b=lowp(5200),h=highp(240);let br=0;const D=[];
 for(let i=0;i<len;i++){const w=R()*2-1;br=br*.995+w*.05;if(R()<16/SR)D.push({i,f:1500+R()*3300,a:.02+.09*Math.pow(R(),3),d:SR*(.004+.01*R())});o[i]=h(a(w)*.62+b(w)*.16+br*.25)*(1+.16*noise1(i/SR*.6,seed))}
 for(const d of D)for(let j=0;j<d.d*5&&d.i+j<len;j++)o[d.i+j]+=Math.sin(j*2*Math.PI*d.f/SR)*Math.exp(-j/d.d)*d.a;return o}
// laltein ki lau ka bujhte-bujhte phadphadana
function flutter(len,at,dur,seed=5){const o=new Float32Array(len),R=rng(seed),l=lowp(420),h=highp(60),s=Math.floor(at*SR),n=Math.floor(dur*SR);for(let i=0;i<n&&s+i<len;i++){const u=i/n,t=i/SR;o[s+i]=h(l(R()*2-1))*Math.sin(Math.PI*u)*(.45+.55*Math.pow(Math.abs(Math.sin(t*2*Math.PI*(8.5+2*Math.sin(t*5)))),2))}return o}
// levels: {rain:[[time,gain]..], snore:[[time,gain]..]}
async function mixdown(sec,{snoreStop,levels,flutters=[]}){const len=Math.round(sec*SR),ac=new OfflineAudioContext(2,len,SR),buf=(...ch)=>{const b=ac.createBuffer(ch.length,len,SR);ch.forEach((c,i)=>b.copyToChannel(c,i));const s=ac.createBufferSource();s.buffer=b;return s},auto=pts=>{const g=ac.createGain();g.gain.setValueAtTime(pts[0][1],0);for(const [t,v] of pts)g.gain.linearRampToValueAtTime(v,Math.max(.001,t));return g};
 const out=ac.createDynamicsCompressor();out.threshold.value=-9;out.ratio.value=5;out.attack.value=.004;out.release.value=.16;const trim=ac.createGain();trim.gain.value=.6;out.connect(trim);trim.connect(ac.destination);
 const R=rng(9),il=Math.floor(.34*SR),ir=ac.createBuffer(2,il,SR);for(let c=0;c<2;c++){const d=ir.getChannelData(c),l=lowp(2600);for(let i=0;i<il;i++)d[i]=l(R()*2-1)*Math.exp(-i/(SR*.055))}
 const sn=buf(snore(len,snoreStop)),sg=auto(levels.snore),cv=ac.createConvolver();cv.buffer=ir;const wet=ac.createGain();wet.gain.value=.2;sn.connect(sg);sg.connect(out);sg.connect(cv);cv.connect(wet);
 // achanak chup: goonj bhi turant kati jaati hai
 const chop=ac.createGain();chop.gain.setValueAtTime(1,0);chop.gain.setValueAtTime(1,snoreStop);chop.gain.linearRampToValueAtTime(0,snoreStop+.09);wet.connect(chop);chop.connect(out);
 const ra=buf(rain(len,21),rain(len,43)),rg=auto(levels.rain);ra.connect(rg);rg.connect(out);
 for(const [t,d,v] of flutters){const f=buf(flutter(len,t,d)),g=ac.createGain();g.gain.value=v;f.connect(g);g.connect(out)}
 [sn,ra].forEach(s=>s.start());
 return ac.startRendering()}
