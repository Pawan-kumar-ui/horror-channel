// VIDEO 3 KI APNI NAKAL (30 December 2026). Farak sirf ek: camera ki unchai. C.H = kitna uncha (0 = 1.15 m, 1 = 2.3 m), taaki zameen ke nishaan dikhein.
// Manch: video 2 ka asli kit. Har scene isi par chalta hai. Look, camera ki raftaar, palak aur sir ki harkat jagah/camera.js ke pasand kiye hue namoone wali.
// Load order: scene.html mein. Har cheez ki "paas-door" p: aag = 1, main gate = .31, aasmaan = .05. Zameen par y se p = GEH(y).
//   kahani(n, options, S => ({sthiti, shots, tracks}))   : ek scene. S.at(line,tukda) S.end(line) se samay, shabd script se
//   kf(arr,t): [[kab, kitna, kitni der mein]..] naram badlaav | st(arr,t): [[kab, kya]..] seedha badlaav
const KSH=560,GEH=y=>(y-KSH)/425,YGEH=p=>KSH+425*p;
const naram=(t,a,b)=>{if(b<=a)return t>=b?1:0;const u=clamp((t-a)/(b-a));return u*u*u*(u*(u*6-15)+10)},utaar=(t,a,b)=>1-Math.pow(1-clamp((t-a)/(b-a)),2.6),bich=(a,b,k)=>a+(b-a)*k;
const ubhar=(t,a,b,c,d)=>naram(t,a,b)*(1-naram(t,c,d));
// kohre ka bahav: P second mein ghoomkar shuru se. Kisi shot ke beech mein kabhi nahi koodta (tab us shot ki apni ghadi chalti hai).
let SHOT=null;const bahav=(t,P)=>SHOT&&t>=SHOT.a-.1&&t<=SHOT.b+.1&&Math.floor(SHOT.a/P)!==Math.floor((SHOT.b-.001)/P)?Math.max(0,t-SHOT.a):t%P;
const kf=(A,t,d=0)=>{if(A==null)return d;if(typeof A==='number')return A;if(typeof A==='function')return A(t);let v=A[0][1];for(let i=1;i<A.length;i++){const [a,z,l=.6]=A[i];if(t<a)break;v=bich(v,z,naram(t,a,a+l))}return v};
const st=(A,t)=>{if(!Array.isArray(A)||!Array.isArray(A[0]))return A;let v=A[0][1];for(const [a,z] of A)if(t>=a-1e-6)v=z;return v};
const abhi=(A,t)=>{let i=0;while(i+1<A.length&&t>=A[i+1][0]-1e-6)i++;return i};
// ---------- camera ----------
const nap=(C,p)=>{const s=C.Z/(1-p*C.dz);return [s,960-(930+p*C.D)*s-(C.cx-930)*C.Z,540-KSH*s-(C.cy-KSH)*C.Z+425*(C.H||0)*p*s]};
// duniya ka bindu (X,Y) p gehrai par, parde par (sx,sy) par dikhe
const CAM=(X,Y,p,Z,{D=0,dz=0,H=0,sx=960,sy=540}={})=>{const s=Z/(1-p*dz);return {D,dz,H,Z,cx:930+(960-sx+(X-930-p*D)*s)/Z,cy:KSH+(540-sy+(Y-KSH+425*H*p)*s)/Z}};
const camBich=(a,b,k)=>{const o={};for(const n in a)o[n]=bich(a[n],b[n],k);return o};
// ek shot ke andar: [[u 0..1, camera],..] naram, bina ruke
const camRah=(K,u)=>{if(!Array.isArray(K))return K;if(K.length===1)return K[0][1];let i=0;while(i+2<K.length&&u>K[i+1][0])i++;const [a,A]=K[i],[b,B]=K[i+1],k=clamp((u-a)/(b-a));return camBich(A,B,K.length===2?(k*.35+.65*(k*k*(3-2*k))):k*k*(3-2*k))};
const lagao=(g,C,p)=>{const [s,x,y]=nap(C,p);g.setTransform(s,0,0,s,x,y);return s},poora=g=>g.setTransform(1,0,0,1,0,0);
const chitra=async(inner,V=[0,0,1920,1080],k=1,p=1)=>{const l=await bake(inner,V,k);return {b:l.b,V,p,k}};
const rakh=(g,C,l,{o=1,m='source-over',x=0,y=0,p=l.p}={})=>{if(o<=.002)return;lagao(g,C,p);g.globalAlpha=o;g.globalCompositeOperation=m;g.drawImage(l.b,l.V[0]+x,l.V[1]+y,l.V[2],l.V[3]);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
// kohra jo behta rahe par kinara kabhi na dikhe: do pratiyan baari baari. dx = ab tak kitna beh chuka (duniya ke naap mein)
const rakhBaha=(g,C,l,dx,{o=1,m,a=130}={})=>{const f=(((dx/(2*a))%1)+1)%1;for(const h of [0,.5]){const u=(f+h)%1,k=Math.sin(u*Math.PI)**2;if(k>.004)rakh(g,C,l,{o:Math.min(1,o)*k**.8,m,x:a*(2*u-1)})}};
const kohraKat=(l,stops,khada)=>{const c=new OffscreenCanvas(l.b.width,l.b.height),h=c.getContext('2d');h.drawImage(l.b,0,0);const G=h.createLinearGradient(0,0,c.width,0);stops.forEach(([a,o])=>G.addColorStop(a,`rgba(0,0,0,${o})`));h.globalCompositeOperation='destination-in';h.fillStyle=G;h.fillRect(0,0,c.width,c.height);if(khada){const K=h.createLinearGradient(0,0,0,c.height);khada.forEach(([a,o])=>K.addColorStop(a,`rgba(0,0,0,${o})`));h.fillStyle=K;h.fillRect(0,0,c.width,c.height)}return {...l,b:c.transferToImageBitmap()}};
const rang=(b,col)=>{const c=new OffscreenCanvas(b.width,b.height),h=c.getContext('2d');h.drawImage(b,0,0);h.globalCompositeOperation='source-in';h.fillStyle=col;h.fillRect(0,0,c.width,c.height);return c.transferToImageBitmap()};
const thanda=(b,col)=>{const c=new OffscreenCanvas(b.width,b.height),h=c.getContext('2d');h.drawImage(b,0,0);h.globalCompositeOperation='multiply';h.fillStyle=col;h.fillRect(0,0,c.width,c.height);h.globalCompositeOperation='destination-in';h.drawImage(b,0,0);return c.transferToImageBitmap()};

// ---------- duniya ka haal (har scene apna bharta hai) ----------
const kaanp=t=>.5+.24*Math.sin(t*9.1)+.18*Math.sin(t*15.7+1)+.08*Math.sin(t*23.3+2);
// aag: [[kab, unchai 0..1.1, der]] | hawa: jhonke [[shuru, zor, kitni der]] | hawaKam: lagataar hawa | ulta: lapat ulti taraf 0..1 | gate: 0..1 khula
let DU={};
const jhonka=t=>{let j=kf(DU.hawaKam,t,0)*(.75+.25*Math.sin(t*2.3)+.18*Math.sin(t*5.1+1));for(const [a,z,d=1.3] of DU.hawa||[])j+=z*ubhar(t,a,a+.4,a+d*.55,a+d);return j};
const lau=t=>Math.max(0,kf(DU.aag,t,1)*(1-.42*Math.min(1.6,jhonka(t))));
const roshni=t=>{if(kf(DU.din,t,0)>.5)return .8;const k=lau(t);return clamp((.78+.22*kaanp(t))*Math.min(1,k*1.5)*(1-.25*Math.min(1,jhonka(t))))};
let BAHA=null;const baha=t=>{if(!BAHA){BAHA=[0];for(let i=1;i<=24*200;i++)BAHA.push(BAHA[i-1]+jhonka(i/24)/24)}return BAHA[clamp(Math.round(t*24),0,BAHA.length-1)]};

// ---------- chehre ----------
const muhBad=(k,F,muh,ex)=>{ // muh 0 band, 1 aadha, 2 khula
 const M={laugh:['normal','laugh','laugh'],stern:['stern','whisper','khula'],cry:['whisper','khula','cry'],normal:['normal','whisper','khula'],half:['half','whisper','khula'],sad:['sad','whisper','khula'],scared:['sad','whisper','khula']}[ex]||['sleepy','whisper','khula'];
 const e=k==='guddu'?({scared:'stone',normal:'half'}[ex]||ex):ex;let args=null;if(k!=='guddu'){const o=window.mouth3;window.mouth3=(x,q)=>{args=q;return ''};try{F(e)}finally{window.mouth3=o}}
 return withMouth(mouth3(M[muh],args||{}),()=>F(e))};
const dadiSir=(ex,muh)=>{const m={normal:'love',naram:'love',muskaan:'love',scared:'teeth',stern:'scold',sad:'love',dekho:'teeth'}[ex]||ex;return muh==null&&ex==='sad'?dHead(m,{mouth:BL(E(3,76,19,5,'#33170b','opacity=".35"'),'b4')+P(quad([-17,79],[3,72],[25,78],3.6),'#3d160b')+P('M-11,80 C-5,85 11,85 17,79 C14,88 -8,89 -11,80Z','#A7623d','opacity=".7"')}):muh==null?(m==='scold'||m==='teeth'||m==='story'?dHead(m,{mouth:dMouth(0,{teeth:true})}):dadi3(m)):dHead(m,{mouth:dMouth(muh,{teeth:true})})};
// raat mein daant nikle hue: DU.daant 0. ex: normal/scared = khuli gambhir aankhein, naram = dheemi aankhein
// bina daant ka bolta munh: upar ka honth gol, kone neeche. pehle wala munh bolte waqt muskurata lagta tha (30 December 2026)
const gumMuh=k=>{const [D,U,b,w]=k===1?['M-13,79 C-12,66 18,66 19,79 C15,86 -9,86 -13,79Z',[[-16,80],[3,60],[22,80]],84,12]:['M-15,84 C-17,60 23,60 21,84 C16,96 -10,96 -15,84Z',[[-18,85],[3,51],[24,85]],93,13],pk=[-15,-8,0,8,15].map((x,i)=>dCr([3+x,54+Math.abs(i-2)*1.6],[3+x*.96,58],[3+x*.84,62+Math.abs(i-2)*1.4],2,.5)).join('')+[-10,0,10].map(x=>dCr([3+x*.8,b+4],[3+x,b+7],[3+x*1.1,b+10],1.8,.3)).join('');
 return BL(E(3,78,24,15,'#33170b','opacity=".35"'),'b4')+P(D,'#260806')+CL(D,E(3,k===1?66:62,20,9,'#B9635a')+E(3,b+1,w,k===1?5:9,'#8f3b34'))+P(quad(...U,3.4),'#8a4a2e')+P(`M-11,${b-5} C-5,${b+4} 11,${b+4} 17,${b-5} C14,${b+7} -8,${b+7} -11,${b-5}Z`,'#A7623d','opacity=".8"')+dCr([-24,72],[-29,79],[-25,87],3,.55)+dCr([31,71],[36,78],[31,86],3,.5)+pk};
const dadiGum=(ex,muh)=>{const m=ex==='naram'||ex==='sad'||ex==='muskaan'?'love':'gum';if(muh)return dHead(m,{mouth:gumMuh(muh)});return dHead(m,{mouth:BL(E(3,75,20,6,'#33170b','opacity=".42"'),'b4')+P(ex==='muskaan'?quad([-20,69],[3,82],[27,68],3.4):quad(ex==='sad'?[-17,79]:[-17,75],[3,ex==='sad'?72:74],ex==='sad'?[25,78]:[24,75],3.6),'#3d160b')+P('M-11,80 C-5,86 11,86 17,79 C14,89 -8,90 -11,80Z','#A7623d','opacity=".7"')+dMouth(0,{teeth:false}).replace(/^.*?(?=<path)/s,'').split('</g>').at(-1)})};
const BT={d:()=>butiS(BB,-150,160,-170,360,40),m:()=>butiS(['#d9a9c8','#fbe6ea'],-160,170,-170,380,46)};
const SIR={
 dadi:(ex,m)=>(DU.daant===0?dadiGum(ex,m):dadiSir(ex,m))+palla({c:BHURI,bd:'#7d2a1e',gd:'#E2BE82',w:93,t:-101,buti:BT.d()}),
 maa:(ex,m)=>{const F=e=>maa3({ex:e,lx:3,ly:3});return TR0(.86,(m==null?F(ex):muhBad('maa',F,m,ex))+palla({c:JAM,bd:'#2f1a3a',gd:'#E9B9A0',w:88,t:-100,buti:BT.m()}))},
 guddu:(ex,m)=>{const F=e=>guddu3({ex:e,lx:6,ly:2});return bandarTopi(m==null?F(ex):muhBad('guddu',F,m,ex))},
 meenu:(ex,m)=>{const F=e=>meenu3({ex:e,lx:3,ly:2});return m==null?F(ex):muhBad('meenu',F,m,ex)},
 babuji:(ex,m,o)=>{const F=e=>babujiKHead({ex:e,lx:0,ly:2,muffler:o.muffler||'poora'});return TR0(.88,m==null||(o.muffler||'poora')==='poora'?F(ex):muhBad('babuji',F,m,ex))},
 bada:(ex,m)=>{const F=e=>badaGuddu3({ex:e,lx:4,ly:1});return TR0(.88,m==null?F(ex):muhBad('bada',F,m,ex))},
 chauk:(ex,m)=>{const F=e=>chauk3({ex:e,lx:4,ly:1});return TR0(.88,(m==null?F(ex):muhBad('chauk',F,m,ex))+topiC())}
};
// sir ghoomne ki jagah (gale), munh ki jagah (bhaap)
const NAAP={dadi:{gale:[4,150],mu:[-8,54],saans:0},maa:{gale:[4,130],mu:[-4,46],saans:.35},guddu:{gale:[3,118],mu:[0,58],saans:.7},meenu:{gale:[4,108],mu:[0,50],saans:.5},babuji:{gale:[4,112],mu:[-26,40],saans:.15},bada:{gale:[4,112],mu:[-2,56],saans:.55},chauk:{gale:[4,112],mu:[2,62],saans:.1}};
// ---------- pose: POSE[kaun][naam](o) -> {peeche, dhad, aage, haath, zameen, V, sir:false?} (naye.js bharta hai) ----------
const POSE={};
const SV=[-210,-215,420,540]; // sir ki tasveer ka dabba
// ek tukda: garam (aag ki roshni), thanda, dhundh. ulti=true: aag peeche hai (peeth par kinare ki roshni)
let THAND='#5c7290',DHUNDH='#7f95a6',FN=0;
const TUK=new Map(),HC={};
async function tukda(key,inner,V,k,L,haath){let z=TUK.get(key);if(z){z.kab=++FN;return z}
 const id='rf'+(++uid);let f=aagFilter(id,L.x,L.y,L.z??380,L.garam??1.42,L.neela);if(haath)f=f.replace('surfaceScale="17"','surfaceScale="2"').replace('surfaceScale="9"','surfaceScale="1"');
 const s=typeof inner==='function'?inner():inner,w=await bake(`<defs>${f}</defs>`+aagMein(s,id),V,k),n=await bake(s,V,k);z={w:w.b,c:thanda(n.b,L.thand||THAND),V,kab:++FN};n.b.close();TUK.set(key,z);
 // yaadasht: kul 110 megapixel ke upar sabse purani tasveerein chhodo. 'cz...' (cheez) wali scene khud pakde rehta hai, unhe kabhi nahi
 const mp=v=>(v.w.width*v.w.height*(v.f?3:2))/1e6;let kul=0;for(const v of TUK.values())kul+=mp(v);
 if(kul>110){for(const [i,v] of [...TUK.entries()].filter(([i,v])=>!i.startsWith('cz')&&v.kab<FN-160).sort((p,q)=>p[1].kab-q[1].kab)){if(kul<80)break;kul-=mp(v);v.w.close();v.c.close();v.f&&v.f.close();TUK.delete(i)}}return z}
const chhaap=(g,z,R,dh=0)=>{if(R>.995&&!dh){g.drawImage(z.w,...z.V);return}const a0=g.globalAlpha;if(R<=.01)g.drawImage(z.c,...z.V);else{g.drawImage(z.w,...z.V);if(R<.995){g.globalAlpha=a0*(1-R);g.drawImage(z.c,...z.V)}}if(dh>.01){z.f??=rang(z.c,DHUNDH);g.globalAlpha=a0*dh;g.drawImage(z.f,...z.V)}g.globalAlpha=a0};

// ---------- kirdaar ki harkat ----------
const mod=(L,t,j)=>{const i=abhi(L,t);if(!i)return L[0][j];const u=(t-L[i][0])/.62,k=u>=1?1:1-Math.exp(-5.2*u)*Math.cos(u*3.4)*(1-u);return bich(L[i-1][j],L[i][j],k)};
// kaun kahan dekh raha hai -> [putli dx, dy, sir ghumav, x, y]
function nazarNaap(a,kisko,t,log,aag){if(Array.isArray(kisko))return kisko;let T;if(kisko==='aag'||kisko==null)T=[aag.x,aag.y-60];else if(kisko==='cam')return [0,1,0,0,0];else if(kisko==='neeche')return [0,8,0,0,4];else if(kisko==='gate'){if(SETAB==='gateSe')return [0,1,0,0,0];T=[1275,600]}else if(kisko==='door')return [0,-2,0,0,-1];else{const b=log[kisko];if(!b)return [0,1,0,0,0];const q=b.kahan(t);T=[q.x,q.y+20*q.s]}
 const m=a.kahan(t),dx=T[0]-m.x,dy=T[1]-(m.y+20*m.s);return [clamp(dx/58,-9,9),clamp(dy/70,-2,4),clamp(dx/190,-3.6,3.6),clamp(dx/260,-3,3),clamp(dy/260,-1,3)]}
let SETAB='aangan';
const hsh=(n,s)=>hash(n*7.13+s*31.7);
function taiyarKaun(naam,o,T,S){const N=NAAP[naam.replace(/\d$/,'')]||NAAP.guddu,a={naam,kaun:o.kaun||naam.replace(/\d$/,''),o,N};
 // jagah: [[kab, x, zameen y, s?]..] beech mein chalta hai; pose: naam ya [[kab,naam]..]
 const J=o.jagah;a.pose=typeof o.pose==='function'?o.pose:t=>st(o.pose||'baithe',t);
 const zam=t=>{const P=POSE[a.kaun][a.pose(t)];return P.zameen??BAITH[a.kaun]};
 const bada=y=>{const p=GEH(y);return p<.71?bich(.36,.8,(p-.38)/.33):bich(.8,.98,(p-.71)/.29)};
 a.badaNaap=y=>bada(y)*(o.kad||1);chaalJodo(a,o);const zamE=t=>zam(t)-badlav(a,t).D;a.zam=zam;a.kahan=t=>{let x,gy,s,ch=0;if(typeof J==='function')[x,gy,s]=J(t);else if(typeof J[0]==='number')[x,gy,s]=J;else{const i=abhi(J,t),A=J[i],B=J[i+1];[,x,gy,s]=A;if(B&&B[4]!=='kood'){const d=B[4]??Math.min(B[0]-A[0],3),t0=B[0]-d,u=clamp((t-t0)/d);if(u>0){const e=u<.12?u*u/.2112:u>.88?1-(1-u)*(1-u)/.2112:(u-.06)/.88;const k=(e-.0)/1;x=bich(A[1],B[1],k);gy=bich(A[2],B[2],k);s=A[3]!=null&&B[3]!=null?bich(A[3],B[3],k):undefined;ch=ubhar(u,0,.08,.92,1)}}}
  s??=bada(gy)*(o.kad||1);return {x,gy,s,y:gy-zamE(t)*s,ch,p:o.p??GEH(gy)}};
 const nz=o.nazar||'aag';a.nz=Array.isArray(nz)&&Array.isArray(nz[0])?nz:[[0,nz]];
 const ex=o.ex||'normal';a.ex=Array.isArray(ex)?ex:[[0,ex]];
 // palak: apne aap, aur chehra badalte ya nazar ghumate waqt
 const B=[],sd=(N.saans*97+naam.length)|0;if(o.palak!==false){let t=1+2*hsh(1,sd);for(let i=2;t<T;i++){B.push(t);t+=2+3.1*hsh(i,sd)}for(const [k] of a.ex.slice(1))B.push(k-.1);for(const [k] of a.nz.slice(1))if(hsh(k*10|0,sd)>.35)B.push(k+.03);if(Array.isArray(o.palak)&&Array.isArray(o.palak[0]))for(const [p,q] of o.palak)for(let i=B.length;i--;)if(B[i]>=p&&B[i]<q)B.splice(i,1)}
 a.palak=B.sort((p,q)=>p-q).filter((v,i,A)=>!i||v-A[i-1]>.45);
 // bhaap: apni saans, aur bolte waqt har tukde par
 const bol=S.L.filter(l=>S.kaunBola(l)===naam);a.bol=bol;let bh=[];
 if(o.bhaap===false)bh=[];else if(Array.isArray(o.bhaap)&&typeof o.bhaap[0]==='number')bh=o.bhaap;else{let t=.3+N.saans*2;const per=o.saansPer||2.75;for(let i=0;t<T;i++){if(!bol.some(l=>t>l.a-.9&&t<l.b+.5))bh.push(t);t+=per*(.9+.2*hsh(i,sd+3))}for(const l of bol)for(const [p,q] of l.ph){bh.push(p+.06);if(q-p>1.5)bh.push(p+.9+.2*hsh(p*9|0,1))}for(const [p,q] of o.bhaapBand||[])bh=bh.filter(v=>v<p||v>=q);for(const v of o.bhaapAur||[])bh.push(v);bh.sort((p,q)=>p-q)}a.bhaap=bh;return a}
const muhAbhi=(a,t)=>{for(const [p,q,k] of a.o.muh||[])if(t>=p&&t<q)return k;const l=a.bol.find(l=>t>=l.a-.02&&t<l.b+.05);if(!l)return null;const h=BOL.honth(t);if(h!=null)return h;if(!l.ph.some(([p,q])=>t>=p&&t<q-.05))return 0;const i=Math.floor(t*8.5),v=hash(i*3.7+l.a);return v<.24?0:v<.62?1:2};
// ek kirdaar banao. R = roshni 0..1
async function insaan(g,C,a,t,log,aag,M){const q=a.kahan(t),P=POSE[a.kaun][a.pose(t)],pn=a.pose(t),o={...a.o,...(st(a.o.kapde,t)||{})},ok=JSON.stringify([o.muffler,o.neele,o.haath,o.jhola,o.shawl,o.uple,o.laltein,o.baalti,o.coat,o.kundi,o.kambal,o.hisaab,o.alag]);
 const zs=C.Z/(1-q.p*C.dz)*q.s,ks=[.3,.55,.9,1.3,1.75,2.4,3.2].find(v=>v>=zs*.98)||3.6; // tasveer kitni baareek
 const aagX=(aag.x-q.x)/q.s,aagY=(aag.y-120-q.y)/q.s,LX=Math.round(aagX/60)*60,LY=Math.round(aagY/60)*60,Li=a.o.light||{x:LX,y:LY,z:380/q.s},li=JSON.stringify(Li)+THAND;
 const fog=a.o.fog??clamp((.66-q.p)/.33)*.62,door=clamp((q.p-.33)/.3)*.75+.25,R=clamp(kf(a.o.roshni,t,1)*roshni(t)*(a.o.light?1:door)),alpha=kf(a.o.dikhe,t,1);if(alpha<=.003)return;
 const key=x=>[a.kaun,x,pn,ok,ks,li].join('|'),dh=P.V||[-300,-40,600,(P.zameen??BAITH[a.kaun])+90],H=HC[a.kaun+pn+ok]??=P.fn(o);
 const T1=x=>tukda(key(x),()=>H[x],dh,ks,Li,x==='haath');
 const ph=(t/(a.o.saansPer||2.75)+a.N.saans)*6.2832,sn=Math.sin(ph),br=1+.007*sn,BD=badlav(a,t),W=KHADE(pn)&&CHAAL[a.kaun]?chaalAbhi(a,t):null,rig=KHADE(pn)&&CHAAL[a.kaun]&&(!!a.chaal||BD.D>0||!!a.o.dhalaan||!!a.o.neeche),khisak=BAITHE(pn)&&a.chaal?chaalAbhi(a,t):null,
  chalB=W?W.ch*(5+3*W.L)*(1-Math.abs(Math.sin(W.ph))):khisak?0:q.ch*Math.abs(Math.sin(t*5.6))*7,chalR=W?W.ch*Math.sin(W.ph)*(1.5+.6*W.L)+W.ch*W.L*Math.sign(W.Ax)*1.6:khisak?0:q.ch*Math.sin(t*5.6)*1.6;
 let zi=abhi(a.nz,t);const nn=a.nz.map(([k,w])=>[k,...nazarNaap(a,w,t,log,aag)]),z=nn[zi],w=zi&&t-z[0]<.07?nn[zi-1].map((v,j)=>(v+z[j])/2):z;
 let ang=mod(nn,t,3)+.55*Math.sin(t*1.1+a.N.saans*9)+.3*Math.sin(t*2.3+a.N.saans*5),hx=mod(nn,t,4)+.8*Math.sin(t*.9+a.N.saans*7),hy=mod(nn,t,5)-2.2*sn;
 if(a.o.jhuk){const j=st(a.o.jhuk,t)||[0,0,0],i=Array.isArray(a.o.jhuk[0])?abhi(a.o.jhuk,t):0,pj=i?a.o.jhuk[i-1][1]:j,k=i?naram(t,a.o.jhuk[i][0],a.o.jhuk[i][0]+.7):1;ang+=bich(pj[0],j[0],k);hx+=bich(pj[1],j[1],k);hy+=bich(pj[2],j[2],k)}
 if(a.o.sthir){const k=1-kf(a.o.sthir,t,0);ang*=k;hx*=k;hy*=k}
 lagao(g,C,q.p);g.globalAlpha=alpha;g.save();
 const jl=(a.o.kaanpe?kf(a.o.kaanpe,t,0)*1.6*Math.sin(t*47):0);g.translate(q.x+jl,q.gy-(W?0:chalB)*q.s);if(khisak){const h=Math.abs(Math.sin(khisak.ph));g.translate(0,-9*h*khisak.ch*q.s);g.rotate(Math.sign(khisak.Ax)*4*h*khisak.ch*Math.PI/180)}if(!W)g.rotate((chalR+(a.o.jhool?a.o.jhool(t):0))*Math.PI/180);const ul=typeof a.o.ulta==='function'?a.o.ulta(t):a.o.ulta;if(ul)g.scale(-1,1);g.scale(q.s*BD.mx,q.s*(rig?1:br)*BD.ky);
 let rd=null,kd=null;if(rig){const K=CHAAL[a.kaun];rd=rigDhad(a,pn,o,ok);g.save();g.translate(0,-a.zam(t));await pairBanao(g,a,pn,o,W,BD.D,chalB,ks,Li,li,R,fog);g.restore();
  const nb=typeof K.neeche==='function'?K.neeche(pn):K.neeche,zz=a.zam(t),jg=zz-9-(K.kamar+BD.D),ky=Math.min(1,jg/(nb-K.kamar)),sh=W?W.ch*(-.05*Math.sin(W.ph)*(1-W.L)-.07*Math.sign(W.Ax)*W.L-.03*W.L*Math.sin(W.ph*2)):0;kd=[K.kamar,ky,1+(1-ky)*.28,sh];
  g.translate(0,-zz+BD.D-chalB);const dhl=kf(a.o.dhalaan,t,0)+(W?chalR:0);if(dhl){g.translate(0,K.hy);g.rotate(dhl*Math.PI/180);g.translate(0,-K.hy)}g.translate(0,zz);g.scale(1,br);g.translate(0,-zz)}
 else g.translate(0,-a.zam(t));
 if(P.bori)chhaap(g,await tukda(key('bori'),()=>bori(0,a.zam(t)-6,P.bori),dh,ks,Li),R,fog);
 const [gx,gy]=P.gale||a.N.gale,sirPar=async z=>{g.save();if(P.leta){const [lx,ly,lr,ls]=typeof P.leta==='function'?P.leta(o,t):P.leta;if(P.sirKat)g.clip(P.sirKat);g.translate(lx+hx*.35,ly+hy*.35);g.rotate((lr+ang*.5)*Math.PI/180);g.scale(ls,ls);g.translate(-3,-20);chhaap(g,z,R,fog);g.restore();return}g.translate(gx+hx,gy+hy+BD.aage);g.rotate(ang*Math.PI/180);if(P.sirS)g.scale(P.sirS,P.sirS);g.translate(-gx,-gy);chhaap(g,z,R,fog);g.restore()};
 if(H.peeche)await sirPar(await T1('peeche'));if(rig){const am=W?(5+11*W.L)*W.ch:0,bz=async(i)=>{const b=rd.baah[i],an=(W&&W.L<.5?(i?-1:1)*(1+Math.sin(W.ph+(i?0:Math.PI)))*am*.35:0)+(W&&W.L>=.5?Math.sin(W.ph+(i?0:Math.PI))*-am*Math.sign(W.Ax):0);g.save();g.translate(b.x,b.y);g.rotate(an*Math.PI/180);if(W)g.scale(1,1+W.ch*.05*(1-W.L)*Math.sin(W.ph+(i?0:Math.PI)));g.translate(-b.x,-b.y);chhaap(g,await tukda(key('baah'+i),b.s,dh,ks,Li),R,fog);g.restore()};
   if(rd.baah){await bz(0);await bz(1)}dhadKata(g,await tukda(key('dhadR'),()=>rd.dhad,dh,ks,Li),R,fog,...kd);if(rd.laltein)await jhooloHaath(g,await tukda(key('lal'),()=>rd.laltein,dh,ks,Li),R,fog,t,W)}
 else{if(H.dhad)chhaap(g,await T1('dhad'),R,fog);if(H.laltein)await jhooloHaath(g,await tukda(key('lal'),()=>H.laltein,dh,ks,Li),R,fog,t,W)}
 if(P.sir!==false){const pk=a.palak.find(b=>t>=b&&t<b+.25),u=pk==null?-1:(t-pk)*FPS,band=a.o.aankhBand&&a.o.aankhBand.some(([p,q])=>t>=p&&t<q);const pkn=a.o.khul==null?null:Math.round(kf(a.o.khul,t,1)*14)/14;const kh=pkn!=null&&pkn<=0?0:pkn!=null&&pkn<1?1:band?0:u<0?1:u<1?.5:u<3.9?0:.5,ex=a.ex[abhi(a.ex,t)][1],muh=muhAbhi(a,t);
  const dx=kh?Math.round(w[1]/1.5)*1.5:0,dy=kh?Math.round(w[2]):0;
  await sirPar(await tukda([a.kaun,'sir',DU.daant,o.muffler,dx,dy,kh,pkn,ex,muh,ks,li].join('|'),()=>aankh({dx,dy,khuli:kh,palkein:pkn},()=>SIR[a.kaun](ex,muh,o)),SV,ks,P.leta?(()=>{const [lx,ly,lr]=typeof P.leta==='function'?P.leta(o,t):P.leta,b=-lr*Math.PI/180,X=Li.x-lx,Y=Li.y-ly;return {...Li,x:Math.round(X*Math.cos(b)-Y*Math.sin(b)),y:Math.round(X*Math.sin(b)+Y*Math.cos(b))}})():Li))}
 if(a.o.aansu&&P.sir!==false){const k=kf(a.o.aansu,t,0);if(k>.02){g.save();const o0=g.globalAlpha;g.globalAlpha=o0*k;await sirPar(await tukda([a.kaun,'aansu',ks].join('|'),()=>a.kaun==='bada'?aansuBada():aankhAansu(a.kaun),SV,ks,{x:0,y:0,z:900,garam:1}));g.globalAlpha=o0;g.restore()}}
 if(H.sirP)await sirPar(await T1('sirP'));
 if(H.aage)chhaap(g,await T1('aage'),R,fog);
 if(a.o.haathChalao&&a.o.haathChalao.kab(t))await a.o.haathChalao.chalao(g,t,R,ks,Li);
 else if(H.haath){const hh=1.6*Math.sin(t*1.7+a.N.saans*8);g.save();g.translate(hh*.5,hh);
  // aag taapte haath: kabhi kabhi dono paas aakar halke se ragadte hain
  const rg=BAITHE(pn)&&(o.haath==null||o.haath==='taap')?((t+a.N.saans*13+a.naam.length*2.3)%12.5)/1.9:2;if(rg<1){const k=Math.sin(rg*Math.PI),z=await T1('haath'),V=z.V;for(const d of [-1,1]){g.save();g.beginPath();g.rect(d<0?V[0]:3,V[1],d<0?3-V[0]:V[2],V[3]);g.clip();g.translate(-d*13*k,d*4.5*k*Math.sin(t*13)-3*k);chhaap(g,z,R,fog);g.restore()}}
  else chhaap(g,await T1('haath'),R,fog);g.restore()}
 g.restore();g.globalAlpha=1;
 const r=ang*Math.PI/180,mu=a.o.mu||a.N.mu,rx=(mu[0]-gx),ry=(mu[1]-gy),f=ul?-1:1;M[a.naam]={bx:q.x,by:q.y,bs:q.s,bob:W?chalB:0,x:q.x+f*q.s*(gx+hx+rx*Math.cos(r)-ry*Math.sin(r)),y:q.y+q.s*(gy+hy+BD.aage-(W?chalB:0)+rx*Math.sin(r)+ry*Math.cos(r)),s:q.s,p:q.p,alpha,sir:[q.x+f*q.s*(gx+hx),q.y+q.s*(gy+hy),ang*f]}}
// zameen par parchhai
let PARCH=null;async function chhaya(g,C,a,t,aag){const q=a.kahan(t);if(a.o.chhaya===false||q.p<.6)return;PARCH??=await chitra(BL('<rect x="-118" y="-268" width="236" height="296" fill="none"/>'+E(0,-62,66,84,'#0b1018')+P('M-40,-110 H40 L34,-160 H-34Z','#0b1018')+E(0,-190,46,50,'#0b1018'),'b8'),[-120,-270,240,300],1);
 const R=roshni(t),dx=(q.x-aag.x)*.62,dy=(q.gy-aag.y)*.62-10,f=.3,n=Math.hypot(dx,dy/f)||1,wd=q.s*1.25,l=(1.25+.16*(kaanp(t)-.5)+.5*jhonka(t))/240,hil=5*Math.sin(t*9.1+q.x)+3*Math.sin(t*15.7);
 lagao(g,C,GEH(q.gy+dy*.5));g.translate(q.x,q.gy-6);g.transform(-dy/f/n*wd,dx*f/n*wd,-(dx+hil)*l,-dy*l,0,0);g.globalAlpha=.62*R*kf(a.o.dikhe,t,1);g.drawImage(PARCH.b,...PARCH.V);g.globalAlpha=1}
// bhaap
let BHP=null;const bhaapLao=async()=>BHP??=await Promise.all([1,2,3,5,7].map(j=>chitra(bhaap3(300,330,1.25,-1,1,j),[0,0,460,420],1.3)));
function bhaapUdao(g,C,a,t,M,zor=1){const m=M[a.naam];if(!m||a.o.bhaap===false)return;for(const [i,b] of a.bhaap.entries()){const u=(t-b)/2.1;if(u<=0||u>=1)continue;const o=(u<.16?u/.16:Math.pow(1-(u-.16)/.84,1.2))*(a.o.bhaapZor||1)*zor*m.alpha,sc=(.42+.85*Math.pow(u,.7))*m.s*1.12,J=jhonka(b+u);lagao(g,C,m.p);g.globalAlpha=clamp(o);g.translate(m.x-bhaapDisha*u*(30+J*90),m.y-u*24);g.scale(sc*bhaapDisha,sc);const l=BHP[(i+(a.naam.length))%BHP.length];g.drawImage(l.b,-300,-330,460,420);g.globalAlpha=1}}

// haath mein latki laltein: kandhe se halka jhoolti hai
async function jhooloHaath(g,z,R,fog,t,W){const an=(1.1*Math.sin(t*2.1)+(W?W.ch*4.5*Math.sin(W.ph+.6):0));g.save();g.translate(70,150);g.rotate(an*Math.PI/180);g.translate(-70,-150);chhaap(g,z,R,fog);g.restore()}
// jhoolte waqt munh aur sir ki jagah bhi saath (bhaap wahi se nikle)
{const i0=insaan;insaan=async function(g,C,a,t,log,aag,M){await i0(g,C,a,t,log,aag,M);const m=M[a.naam],j=a.o.jhool&&a.o.jhool(t);if(!m||!j)return;const q=a.kahan(t),r=j*Math.PI/180,c=Math.cos(r),n=Math.sin(r),gh=(x,y)=>[q.x+(x-q.x)*c-(y-q.gy)*n,q.gy+(x-q.x)*n+(y-q.gy)*c];[m.x,m.y]=gh(m.x,m.y);[m.sir[0],m.sir[1]]=gh(m.sir[0],m.sir[1]);m.sir[2]+=j}}
// bade Guddu ke aansu: palak se gaal tak patli geeli lakeer, ek taraf lambi
const aansuBada=()=>[[-31,20,30],[37,20,17]].map(([x,y,l],i)=>BL(P(`M${x-1.6},${y} C${x-3},${y+l*.5} ${x-3},${y+l*.8} ${x-3.2},${y+l} C${x-3},${y+l+6} ${x+3},${y+l+6} ${x+3.2},${y+l} C${x+2.6},${y+l*.7} ${x+1.6},${y+l*.4} ${x+1.6},${y}Z`,'#cfe6f4','opacity=".42"')+C(x,y+l,3.1,'#e4f3fb','opacity=".8"')+C(x-1,y+l-1.2,1.1,'#fff')+L(`M${x-14},${y-3} Q${x},${y+3} ${x+13},${y-3}`,'#e8f6fd',2.2,'opacity=".75"'),'b0')).join('');
