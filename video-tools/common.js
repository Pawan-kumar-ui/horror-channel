// Har scene ke kaam ki cheezein: honth, palak, daudna, khaat kheenchna, roshni, aur din ki aawazein.
// Load order: characters.js, v3.js, v3-dadi.js, v3-log.js, bg3.js, bg3-yard.js, poses.js, poses2.js, engine.js, sounds.js, common.js
// Lock wali files ko nahi badalta, sirf unke hisse jodta hai.
const SCENE_DEFS=DEFS3+SK_G+SK_D+SK_X+BGDEFS;

// ---------- camera, shot, putli ----------
// a, b = [x, y, zoom]; dheere se a se b tak
const move=(a,b)=>(t,d)=>{const k=clamp(t/d);return {x:lerp(a[0],b[0],k),y:lerp(a[1],b[1],k),z:a[2]*Math.pow(b[2]/a[2],k)}};
const shotsOf=(cut,list)=>list.map(([make,draw],i)=>({a:cut[i],b:cut[i+1],make,draw:(g,L,t,T,f)=>draw(g,L,t,T,f,cut[i+1]-cut[i])}));
// apne hi naap mein bani layer ko duniya ki jagah (x,y) par rakho; (ax,ay) = kis jagah se ghoome
const pup=(g,l,cam,x,y,s=1,{flip=false,rot=0,a=1,p=1,kx=1,ky=1,ax=0,ay=0}={})=>{const f=flip?-1:1;put(g,l,cam,{p,a,ax,ay,dx:x+ax*s*f-ax,dy:y+ay*s-ay,sx:s*f*kx,sy:s*ky,rot})};
// door ki cheez dhundhli
async function soft(l,px){const w=l.b.width,h=l.b.height,c=new OffscreenCanvas(w,h),q=c.getContext('2d');q.drawImage(l.b,0,0);q.filter=`blur(${px}px)`;q.drawImage(l.b,0,0);q.filter='none';l.b.close();return {...l,b:c.transferToImageBitmap()}}
function gshadow(g,cam,x,y,rx,a=.55,p=1){const [u,v,z]=toScreen(cam,x,y,p),r=rx*z;g.save();g.translate(u,v);g.scale(1,.14);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(16,6,8,${a})`);q.addColorStop(.6,`rgba(16,6,8,${a*.6})`);q.addColorStop(1,'rgba(16,6,8,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}

// ---------- roshni ----------
const YARD_L=[[0,'#fff3dc'],[.2,'#ffd3a0'],[.5,'#d98d66'],[.8,'#8a5058'],[1,'#4f3048']];
// aangan ki roshni alag, taaki log bhi usi roshni mein dikhein
const yardRaw=(time='eve')=>{const s=yard3({time}),i=s.search(/<radialGradient id="yl\d+"/);if(i<0)throw Error('yard3 badal gaya');return s.slice(0,i)};
function eveLight(g,cam){const [x,y,z]=toScreen(cam,1330,560);wash(g,'multiply',x,y,1650*z,YARD_L);wash(g,'screen',x,y-20*z,820*z,[[0,'rgba(255,176,96,.55)'],[.4,'rgba(255,138,58,.2)'],[1,'rgba(255,106,26,0)']])}
// chehre ke paas: shaam | bulb | subah (subah ka rang sunehra nahi, woh sirf Scene 15 ka hai)
const NEAR={eve:[[1400,380,1650,[[0,'#fff6e6'],[.35,'#ffe0b8'],[.7,'#dd9f78'],[1,'#7d4c50']]],[1900,260,1100,[[0,'rgba(255,160,80,.42)'],[1,'rgba(255,120,40,0)']]]],
 bulb:[[760,120,1900,[[0,'#fffbe8'],[.35,'#ffe9bd'],[.7,'#cfa47c'],[1,'#54435a']]],[500,-60,1000,[[0,'rgba(255,200,110,.4)'],[1,'rgba(255,140,50,0)']]]],
 subah:[[1500,240,1900,[[0,'#fffaf4'],[.4,'#f6e2d6'],[.75,'#bfabb0'],[1,'#74708c']]],[1900,120,1200,[[0,'rgba(255,226,206,.34)'],[1,'rgba(255,214,190,0)']]]]};
function nearLight(g,kind){const [[a,b,r,s],[c,d,q,t]]=NEAR[kind];wash(g,'multiply',a,b,r,s);wash(g,'screen',c,d,q,t)}
function bulbLight(g,cam,T=0){const [x,y,z]=toScreen(cam,828,254),k=1+noise1(T*3,6)*.01;wash(g,'multiply',x,y,1700*z*k,[[0,'#fffbe8'],[.25,'#ffe6b4'],[.6,'#c79a72'],[1,'#4a3c50']]);wash(g,'screen',x,y,430*z,[[0,'rgba(255,207,122,.8)'],[.25,'rgba(255,157,60,.36)'],[1,'rgba(255,122,26,0)']])}
// purani yaad: rang thode phike
const yaad=(g,a=.42)=>{g.save();g.globalCompositeOperation='color';g.globalAlpha=a;g.fillStyle='#a07a58';g.fillRect(0,0,W,H);g.restore();wash(g,'screen',960,540,1250,[[.55,'rgba(240,214,170,0)'],[1,'rgba(240,214,170,.2)']])};

// ---------- bolna aur palak ----------
// 0 band, 1 thoda khula, 2 poora khula. Asli recording ho to honth uske utaar-chadhaav se, warna andaze se.
const talk=(T,spans,rate=7.5)=>{for(const [a,b] of spans)if(T>=a&&T<b){const v=BOL.honth(T);if(v!=null)return v;const n=Math.floor((T-a)*rate),h=hash(n*1.7+a);return n%2===0?(h>.45?2:1):(h>.6?1:0)}return 0};
const blink=(T,ts,len=.15)=>ts.some(b=>T>=b&&T<b+len);
const patch=(name,val,f)=>{const o=window[name];window[name]=()=>val;try{return f()}finally{window[name]=o}};
const withMouth=(m,f)=>patch('mouth3',m,f),noHead=f=>patch('dadi3','',f);
const dCr=(p,c,q,w,op=.6)=>crease(p,c,q,w,'#4f2814','#F2BC82',op),D_CHIN=dCr([-12,98],[3,92],[19,98],2.6,.5),D_NOSE=C(-13.6,36.4,1.6,'#fffbe6');
// naqli Dadi (fake, fakecalm) ka rang alag hai, isliye thodi aur palak bhi alag
const D_CHINF=crease([-12,98],[3,92],[19,98],2.6,'#262026','#c9c4c4',.5),BHOORA=[['#8a4a2e','#4b3a3c'],['#A7623d','#7d6f6a'],['#B36B45','#8b7d77'],['#C46D63','#6d4a4c'],['#A8473d','#5a3a3e'],['#3d160b','#0c0708'],['#33170b','#14131a'],['#4f2814','#262026'],['#F2BC82','#c9c4c4']],bhoora=s=>BHOORA.reduce((a,[b,c])=>a.replaceAll(b,c),s);
const fShut=both3(d=>BL(E(3+d*32,2,21,13,'#8b7d77','opacity=".75"'),'b2')+P(quad([3+d*13,5],[3+d*32,20],[3+d*52,5],4.4),'#0c0708')+crease([3+d*15,-7],[3+d*32,-17],[3+d*51,-6],2.8,'#262026','#c9c4c4',.6));
function dParts(mode){const fk=mode.startsWith('fake'),chin=fk?D_CHINF:D_CHIN,s=dadi3(mode),n=s.indexOf(D_NOSE),b=s.indexOf(chin),e=s.indexOf(`</g><g filter="url(#${fk?'layerC':'lock'})"><path d="M3,-112`);if(n<0||b<0||e<0)throw Error('dadi3 badal gaya');const eyes=s.slice(b+chin.length,e),i=eyes.indexOf('<g filter="url(#b0)">');return {chin,pre:s.slice(0,n+D_NOSE.length),mouth:s.slice(n+D_NOSE.length,b),eye:eyes.slice(0,i),brow:eyes.slice(i),post:s.slice(e)}}
const dHead=(mode,{mouth,shut=false}={})=>{const p=dParts(mode);return p.pre+(mouth??p.mouth)+p.chin+(shut?(mode.startsWith('fake')?fShut:dParts(mode.startsWith('old')?'oldsleep':'sleep').eye):p.eye)+p.brow+p.post};
function dMouth(k,{teeth=false,smile=0,plain=false}={}){const pk=plain?'':[-15,-8,0,8,15].map((x,i)=>dCr([3+x,57+Math.abs(i-2)*1.4],[3+x*.96,61],[3+x*.84,66+Math.abs(i-2)*.8],2,.5)).join('')+[-10,0,10].map(x=>dCr([3+x*.8,84],[3+x,87],[3+x*1.15,91],1.8,.3)).join(''),side=plain?'':dCr([-26,60-smile*3],[-31,67-smile*2],[-26,75],3,.6)+dCr([33,58-smile*3],[38,65-smile*2],[32,74],3,.55);
 if(!k)return BL(E(3,73,22,6,'#33170b','opacity=".42"'),'b4')+P(quad([-19,71-smile*3],[3,75+smile*9],[26,70-smile*3],4.2),'#3d160b')+P('M-11,78 Q4,86 19,76 Q4,92 -11,78Z','#B36B45','opacity=".6"')+side+(teeth?'':pk);
 const D=k===1?'M-14,70 C-6,64 12,64 20,70 C18,79 11,83 3,83 C-5,83 -12,79 -14,70Z':'M-19,68 C-8,60 14,60 25,68 C24,83 15,91 3,91 C-9,91 -18,83 -19,68Z',b=k===1?83:91;
 return BL(E(3,76,26,14,'#33170b','opacity=".35"'),'b4')+P(D,'#260806')+CL(D,P('M-24,56 H30 V68 C18,73 -12,73 -24,68Z','#C46D63')+(teeth?P('M-20,66 C-8,71 14,71 26,66 L24,74 C14,79 -8,79 -18,74Z','#FFF6E0')+[-12,-4,4,12,20].map(x=>L(`M${x},67 V77`,'#c9b48c',1.1,'opacity=".6"')).join(''):'')+E(3,b+2,13,k===1?5:9,'#A8473d'))+P(quad([-23,70],[3,k===1?60:55],[29,69],3.4),'#8a4a2e')+P(`M-13,${b-7} C-6,${b+5} 12,${b+5} 19,${b-8} C16,${b+7} -10,${b+7} -13,${b-7}Z`,'#A7623d','opacity=".8"')+side+(teeth?'':pk)}
// 4 chehre: band, thoda khula, poora khula, palak jhapki
const dTalk=(mode,o={})=>mode.startsWith('fake')?[dHead(mode),dHead(mode,{mouth:bhoora(dMouth(1,{plain:true}))}),dHead(mode,{mouth:bhoora(dMouth(2,{plain:true}))}),dHead(mode,{shut:true})]:[dHead(mode,{mouth:dMouth(0,o)}),dHead(mode,{mouth:dMouth(1,o)}),dHead(mode,{mouth:dMouth(2,o)}),dHead(mode,{mouth:dMouth(0,o),shut:true})];
const gLid=k=>lid3(-31,7,1,-1,k,'#8a4a22')+lid3(42,7,.96,1,k,'#A2622f'),mLid=k=>lid3(-30.5,6,.95,-1,k,'#94532a',0,1)+lid3(40.5,6,.95,1,k,'#AE6E3c',0,1);
const mMouth=ex=>mouth3(ex,{fx:3,y:70,s:.94,up:'#96432f',lo:'#C4674c'});
const DHEAD=[-140,-170,290,300];

// ---------- daudna aur kheenchna (8 tasveer ka chakkar) ----------
const footRun=(u,H,A,lift)=>{u=((u%1)+1)%1;if(u<.42){const k=u/.42;return [[lerp(A,-A*1.1,k),H],lerp(-8,30,k*k)]}const k=(u-.42)/.58;return [[lerp(-A*1.1,A,ss(0,1,k)),H-lift*Math.sin(Math.PI*Math.pow(k,.8))],lerp(58,-12,ss(0,.9,k))]};
const runPose=(who,u)=>{const g=who==='guddu',[a,r]=footRun(u,g?360:372,g?50:58,g?78:84),[b,q]=footRun(u+.5,g?360:372,g?50:58,g?78:84),c=Math.cos(2*Math.PI*u);return kidSide3(who,{lean:g?14:12,ex:'normal',fF:a,rF:r,fB:b,rB:q,hF:[6-70*c,(g?172:186)+22*c],hB:[6+70*c,(g?172:186)-22*c],sway:-20+6*Math.sin(4*Math.PI*u)})};
const footPull=(u,x0,H)=>{u=((u%1)+1)%1;if(u<.6)return [[x0+lerp(-28,34,u/.6),H],0];const k=(u-.6)/.4;return [[x0+lerp(34,-28,ss(0,1,k)),H-26*Math.sin(Math.PI*k)],-14*Math.sin(Math.PI*k)]};
const pullPose=(who,u)=>{const g=who==='guddu',H=g?368:380,[a,r]=footPull(u,g?20:28,H),[b,q]=footPull(u+.5,g?6:14,H),h=g?[250,166]:[126,206];return kidSide3(who,{lean:g?-24:-20,ex:'push',fF:a,rF:r,fB:b,rB:q,hF:h,hB:g?h:[132,206],fist:true,sway:-8})};
const CYC=[0,1,2,3,4,5,6,7].map(i=>i/8),KIDBOX=[-200,-200,410,640],cyc=u=>Math.floor((((u%1)+1)%1)*8);
// Dadi ka danda wala haath, alag se, taaki hil sake
function dadiStickArm(h=[176,44],rot=17){const c=SKN.d,A=['#A79A86','#E6DCC6','#FFF8E8'],s=[88,150],o=ik(s,h,78,78,1);return `<g transform="translate(${n1(h)}) rotate(${rot})"><g transform="translate(0,-196)">${stick3(330)}</g></g>`+limbP(bendD(s,o.j,o.e),23,c)+`<g transform="rotate(-34 88 150)">`+cloth3('M62,112 C96,108 130,134 158,152 C160,176 146,196 126,202 C100,202 80,190 70,172Z',A,[[84,124,110,150,134,192,10]],'',62,160,'layer',L('M157,154 C158,176 146,194 127,200','#8A2F22',6))+'</g>'+fistAt(h,rot,1,'d',.66)}
// bistar upar se: takiya aur chadar (Scene 1 wala hi)
function bedTop(){seed3=77;const PW='M-262,-196 C-180,-226 190,-228 268,-190 C300,-130 298,60 262,112 C180,140 -180,142 -256,108 C-296,50 -298,-130 -262,-196Z';
 return BL(P('M-420,-420 H420 V480 H-420Z','#a8946f')+CL('M-420,-420 H420 V480 H-420Z',[...Array(30)].map(()=>{const x=rr(-420,420),y=rr(-300,400);return crease([x,y],[x+rr(-40,40),y+rr(30,60)],[x+rr(-30,30),y+rr(70,140)],rr(3,7),'#5a4630','#f0e2c0',.35)}).join('')),'layer')+
  BL(P('M-280,-190 C-180,-220 190,-222 286,-184 C320,-110 316,90 278,140 C180,170 -190,172 -272,136 C-318,60 -320,-120 -280,-190Z','#1a0f0a','opacity=".6"'),'b16')+
  BL(P(PW,'#DCCFAE')+CL(PW,BL(E(-6,20,150,128,'#6b563a','opacity=".6"'),'b16')+[[-150,-150,-110,-120,-90,-70],[-190,-60,-160,-40,-130,-36],[-200,70,-160,50,-128,40],[160,-150,126,-122,104,-78],[206,-50,170,-34,138,-32],[210,76,176,56,138,42],[-40,-206,-34,-176,-20,-150],[60,-206,54,-176,40,-150]].map(a=>crease([a[0],a[1]],[a[2],a[3]],[a[4],a[5]],6,'#6d5636','#fff3d4',.45)).join('')+L('M-238,-200 C-268,-120 -268,40 -236,116 M240,-198 C274,-120 272,40 240,112','#8A2F22',6)+L('M-226,-200 C-256,-120 -256,40 -224,116 M228,-198 C262,-120 260,40 228,112','#C98A34',2.4)),'layer')}

// ---------- hawa mein cheezein ----------
function puff(g,cam,x,y,age,seed=1,p=1){if(age<0||age>.7)return;const k=age/.7;for(let i=0;i<5;i++){const [u,v,z]=toScreen(cam,x+(hash(seed+i)-.5)*(20+70*k),y-hash(seed+i+9)*34*k,p),r=(6+20*k*(.6+hash(seed+i+4)))*z,q=g.createRadialGradient(u,v,0,u,v,r);q.addColorStop(0,`rgba(214,166,112,${.42*(1-k)})`);q.addColorStop(1,'rgba(214,166,112,0)');g.fillStyle=q;g.fillRect(u-r,v-r,2*r,2*r)}}
function leaves(g,T,n=9,sp=1){for(let i=0;i<n;i++){const v=(150+190*hash(i+3))*sp,x=((hash(i)*2300+T*v)%2300)-190,y=120+hash(i+21)*820+Math.sin(T*1.7+i*2)*46,r=T*(1.5+2*hash(i+5))+i,s=9+13*hash(i+8);g.save();g.translate(x,y);g.rotate(r);g.scale(1,.35+.65*Math.abs(Math.cos(T*2.3+i)));g.fillStyle=['#7d8f3a','#a88a34','#b0692c','#5d7a34'][i%4];g.globalAlpha=.85;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(0,-s*.62,s,0);g.quadraticCurveTo(0,s*.62,-s,0);g.fill();g.restore()}}
function flock(g,cam,T,x0,y0,v=70,n=5,s=1,p=.8){g.save();g.strokeStyle='#2a1520';g.lineCap='round';for(let i=0;i<n;i++){const [x,y,z]=toScreen(cam,x0+T*v+(i%2?-1:1)*i*24-i*14,y0+i*15*(i%2?1:-.6)+Math.sin(T*1.3+i)*7,p),k=Math.sin(T*(8.5+hash(i))+i*1.9),w=17*z*s*(1-.08*i);g.lineWidth=2.7*z*s;g.beginPath();g.moveTo(x-w,y-w*.62*k);g.quadraticCurveTo(x-w*.42,y-w*.3*k-w*.1,x,y);g.quadraticCurveTo(x+w*.42,y-w*.3*k-w*.1,x+w,y-w*.62*k);g.stroke()}g.restore()}
function sparkle(g,x,y,r,a){if(a<=0)return;g.save();g.translate(x,y);g.globalCompositeOperation='screen';g.globalAlpha=a;const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(255,250,225,.9)');q.addColorStop(.25,'rgba(255,240,200,.3)');q.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.fillStyle='#fffdf2';for(const [w,h] of [[r,r*.07],[r*.07,r]]){g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(0,0,0,-h);g.quadraticCurveTo(0,0,w,0);g.quadraticCurveTo(0,0,0,h);g.quadraticCurveTo(0,0,-w,0);g.fill()}g.restore()}

// ---------- din ki aawazein: sab yahin bani hui ----------
const track=len=>new Float32Array(len),tone=(o,at,f,dec,a,sweep=0)=>{const s=Math.floor(at*SR),n=Math.floor(dec*6*SR);let ph=0;for(let i=0;i<n&&s+i<o.length;i++){const t=i/SR;ph+=(f+sweep*Math.exp(-t/dec))/SR;if(s+i>=0)o[s+i]+=Math.sin(2*Math.PI*ph)*Math.exp(-t/dec)*a*Math.min(1,i/60)}};
function chidiya(len,seed,every=1.1){const o=track(len),R=rng(seed);let t=.1+R()*every;while(t<len/SR){const n=2+Math.floor(R()*4),f=2700+R()*1700,up=(R()-.4)*1500,v=.25+.75*R();for(let k=0;k<n;k++){const d=.05+.06*R(),s=Math.floor((t+k*(.1+.03*R()))*SR),m=Math.floor(d*SR);let ph=0;for(let i=0;i<m&&s+i<len;i++){const u=i/m;ph+=(f+up*u+260*Math.sin(u*22))/SR;o[s+i]+=Math.sin(2*Math.PI*ph)*Math.sin(Math.PI*u)**2*v*.5}}t+=every*(.35+1.4*R())}return o}
function jhingur(len,seed){const o=track(len),R=rng(seed),f=4150+R()*350;let ph=0;for(let i=0;i<len;i++){const t=i/SR,c=(t*(1.18+seed%3*.05))%1;ph+=f/SR;if(c<.42)o[i]=Math.sin(2*Math.PI*ph)*Math.pow(Math.max(0,Math.sin(2*Math.PI*31*t)),2)*Math.sin(Math.PI*c/.42)*.5}return o}
function thap(len,list,seed=3,lo=190,hi=900,dec=.035){const o=track(len),R=rng(seed);for(const [at,v=1] of list){const l=lowp(hi),h=highp(lo),s=Math.floor(at*SR);for(let i=0;i<dec*7*SR&&s+i<len;i++)o[s+i]+=h(l(R()*2-1))*Math.exp(-i/SR/dec)*v*2.4}return o}
function ghisat(len,list,seed=8){const o=track(len),R=rng(seed);for(const [a,b,v=1] of list){const A=reson(480,260),B=reson(1250,500),h=highp(260),s=Math.floor(a*SR),n=Math.floor((b-a)*SR),K=reson(820,70),K2=reson(1480,110);let ph=0;for(let i=0;i<n&&s+i<len;i++){const u=i/n,e=Math.sin(Math.PI*Math.pow(u,.7)),w=R()*2-1;ph+=(95+70*Math.sin(u*5+a))/SR;const pul=ph>=1?(ph-=1,1):0;o[s+i]+=(h(A(w)*.5+B(w)*.35)*(.55+.45*noise1(i/SR*38,seed))+(K(pul)*3+K2(pul)*1.6)*.8*ss(.15,.4,u))*e*v}}return o}
const ghanti=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts)for(const [f,d,a] of [[610,.34,.5],[1385,.22,.42],[2190,.14,.3],[3420,.08,.2]])tone(o,t,f,d,a*v);return o};
const bartan=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts)for(const [f,d,a] of [[1040,.2,.4],[2510,.13,.35],[3980,.07,.22],[5600,.04,.12]])tone(o,t,f*(1+.05*Math.sin(t*9)),d,a*v);return o};
const kaanch=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts)for(const [f,d,a] of [[2240,.12,.4],[4630,.08,.3],[6900,.04,.16]])tone(o,t,f,d,a*v);return o};
const dubki=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts){tone(o,t,820,.045,.6*v,-430);tone(o,t+.07,1100,.03,.35*v,-500);for(let i=0;i<6;i++)tone(o,t+.25+i*.13+.05*hash(i+t),700+500*hash(i),.018,.2*v,-200)}return o};
// tracks: [[Float32Array ya [baaya, daaya] ya AudioBuffer, volume ya [[time,volume]..], goonj 0..1, kab shuru, kahan se, kitna]]
async function mixTracks(sec,make){const len=Math.round(sec*SR),ac=new OfflineAudioContext(2,len,SR),out=ac.createDynamicsCompressor();out.threshold.value=-9;out.ratio.value=5;out.attack.value=.004;out.release.value=.16;const trim=ac.createGain();trim.gain.value=.75;out.connect(trim);trim.connect(ac.destination);
 const R=rng(9),il=Math.floor(.5*SR),ir=ac.createBuffer(2,il,SR);for(let c=0;c<2;c++){const d=ir.getChannelData(c),l=lowp(3000);for(let i=0;i<il;i++)d[i]=l(R()*2-1)*Math.exp(-i/(SR*.09))}const cv=ac.createConvolver();cv.buffer=ir;cv.connect(out);
 for(const [src,vol,wet=0,at=0,from=0,dur] of await make(len,ac)){let b=src;if(!(src instanceof AudioBuffer)){const ch=Array.isArray(src)?src:[src];b=ac.createBuffer(ch.length,len,SR);ch.forEach((c,i)=>b.copyToChannel(c,i))}const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;const pts=Array.isArray(vol)?vol:[[0,vol]];v.gain.setValueAtTime(pts[0][1],0);for(const [t,x] of pts)v.gain.linearRampToValueAtTime(x,Math.max(.001,t));s.connect(v);v.connect(out);if(wet){const w=ac.createGain();w.gain.value=wet;v.connect(w);w.connect(cv)}dur?s.start(at,from,dur):s.start(at,from)}
 const b=await ac.startRendering();for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>.55)d[i]=Math.sign(d[i])*(.55+.3*Math.tanh((a-.55)/.3))}}return b}
const audioSheet=async(b,step=+new URLSearchParams(location.search).get('audio')||1)=>{const d=b.getChannelData(0),row=[];for(let s=0;s<b.length/SR;s+=step){let q=0,pk=0,n=0;for(let i=Math.floor(s*SR);i<(s+step)*SR&&i<d.length;i++,n++){q+=d[i]*d[i];pk=Math.max(pk,Math.abs(d[i]))}row.push(`${s}s ${(10*Math.log10(q/n+1e-9)).toFixed(0)}/${(20*Math.log10(pk+1e-6)).toFixed(0)}`)}await say('rms/peak dB: '+row.join(' | '))};
