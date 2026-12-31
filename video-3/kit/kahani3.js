// bana-dhaancha.js ne video-2/kit/kahani.js se banayi. Yahan haath se mat badlo.
// Ek scene ko chalana. Shabd hamesha locked script se. Shots: [kab, {set, cam:[[u,CAM(..)],..], log:{...}, du:{...}, upar(g,C,t,S), lao:async()=>({}) , draw}]
Object.assign(RATE,{'वाचक':13.6,'गुड्डू':13,'मीनू':12.5,'ठंडी मीनू':11,'दादी':11.5,'माँ':13,'बाबूजी':11,'बड़ा गुड्डू':11,'चौकीदार':12.5,'मुन्नी':9});
const NAAM_KAUN={'गुड्डू':'guddu','मीनू':'meenu','ठंडी मीनू':'meenu','दादी':'dadi','माँ':'maa','बाबूजी':'babuji','बड़ा गुड्डू':'bada','चौकीदार':'chauk','मुन्नी':'munni'};
const DEFS_SAB=()=>DEFS3+SK_G+SK_D+SK_X+SK_C+BGDEFS+AAJDEFS+DEFS_K+DEFS_B+DEFS_A+DEFS_P+DEFS_J+(window.DEFS_AUR||'')+aagFilter('aagR',AAG.x,AAG.y-120,380,1.42)+aagFilter('aagGhar',900,900,330,.78,'#4d6786');
// camera ko duniya ke kinare se baahar jaane se rokta hai (khaali patti na dikhe)
const kinaraBand=(C,set)=>{const e=set.kinare;if(!e)return C;let l=0,r=0;for(const p of [.06,.306,.55,1]){const [s,x]=nap(C,p);l=Math.max(l,x+e[0]*s);r=Math.max(r,1920-(x+e[1]*s))}const [bs,,by]=nap(C,1),dn=Math.max(0,1081-(by+1134*bs));if(!l&&!r&&!dn)return C;const d=l&&r?(l-r)/2:l||-r;return {...C,cx:C.cx+d/C.Z,cy:C.cy-dn/C.Z}};
// du.ujala: beech ke rang uthata hai, kaala kaala hi rehta hai (0 = kuch nahi)
const saathKaro=(tm,sa={})=>{const L=tm.L;for(const i in sa){const a=L[i-1],b=L[sa[i]-1],hil=(l,d)=>{l.a+=d;l.b+=d;l.ph=l.ph.map(([p,q,...z])=>[p+d,q+d,...z])},d=b.a-a.a,e0=a.b;hil(a,d);const e=Math.max(a.b,b.b)-e0;L.slice(+i).forEach(l=>hil(l,e));tm.total+=e}return L};
const UJ_SET={kamra3:.34,chaukhat:.12,farsh3:.36,aangan3:.2,chulha:.2,kamra:.3},ujalaKaro=(g,T,jagah)=>{const k=kf(DU.ujala,T,UJ_SET[jagah]||0);if(k<=0)return;poora(g);g.globalCompositeOperation='soft-light';g.fillStyle=`rgba(255,250,240,${k})`;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='source-over'};
// ek shot ki ek tasveer
async function dikhao(g,q,t,T,sh,S){const d=sh.b-sh.a,u=clamp(t/d),set=SET[q.set||'aangan'],C=kinaraBand(typeof q.cam==='function'?q.cam(u,T):camRah(q.cam,u),set),M={};SETAB=q.set||'aangan';poora(g);
 const purana=DU;DU={...DU,...(q.du||{})};BAHA=null;const log=sh.log,A=Object.values(log).map(a=>({a,q:a.kahan(T)})).sort((p,r)=>(p.a.o.kram??p.q.gy)-(r.a.o.kram??r.q.gy)),aag=set.aag||AAG;
 const ek=async(p0,p1)=>{const L=A.filter(x=>x.q.p>=p0&&x.q.p<p1);for(const x of L)if(set.chhaya!==false)await chhaya(g,C,x.a,T,aag);for(const x of L)await insaan(g,C,x.a,T,log,aag,M)};
 SETS=S;await set.peeche(g,C,T,ek,S);const had=set.aagP??1.02,bhp=(p0,p1)=>{for(const x of A)if(x.q.p>=p0&&x.q.p<p1)bhaapUdao2(g,C,x.a,T,M,set.disha)};
 if(q.beech)await q.beech(g,C,T,S,M,sh.L);await ek(.5,had);await jholaRakha(g,C,T);if(set.aagLagao&&!q.aagNahi)set.aagLagao(g,C,T);bhp(0,had);await ek(had,1.12);bhp(had,1.12);
 if(q.upar)await q.upar(g,C,T,S,M,sh.L);if(set.aage)set.aage(g,C,T,S);await ek(1.12,9);bhp(1.12,9);if(q.sabse)await q.sabse(g,C,T,S,M,sh.L);ujalaKaro(g,T,SETAB);poora(g);
 if(kf(DU.kinara,T,1)>0){g.globalAlpha=kf(DU.kinara,T,1);g.drawImage(KINARA.b,0,0);g.globalAlpha=1}grain(g,Math.round(T*FPS),.03);
 const k=kf(DU.kaala,T,0);if(k>0){poora(g);g.globalAlpha=k;g.fillStyle='#05080d';g.fillRect(0,0,1920,1080);g.globalAlpha=1}DU=purana;BAHA=null}
function bhaapUdao2(g,C,a,t,M,disha){if(disha===-1){const m=M[a.naam];if(!m)return;bhaapDisha=-1;bhaapUdao(g,C,a,t,M);bhaapDisha=1}else bhaapUdao(g,C,a,t,M)}
let bhaapDisha=1;
async function kahani(n,opt,build){try{const Q=new URLSearchParams(location.search),ls=(await BOL.script())[n];await BOL.load(n);
 {const c=BOL.CHUP[n]||{},g=opt.gap??.45;opt={...opt,gaps:{...(opt.gaps||{})}};for(const i in c)opt.gaps[i]=c[i]-g+(opt.gaps[i]||0)}const tm=timeline(ls,opt,BOL.line),L=saathKaro(tm,opt.saath),S={n,L,total:tm.total,at:(i,k=0)=>L[i-1].ph[Math.min(k,L[i-1].ph.length-1)][0],end:(i,k)=>k==null?L[i-1].b:L[i-1].ph[Math.min(k,L[i-1].ph.length-1)][1],fr:(i,k)=>lerp(L[i-1].a,L[i-1].b,k),kaunBola:l=>NAAM_KAUN[l.who]};
 // ?tukda: naapne ke liye
 const q=await build(S),snap=x=>Math.round(x*FPS)/FPS,end=snap(q.end||S.total),ts=q.shots.map(s=>snap(s[0]));ts.forEach((a,i)=>{const b=ts[i+1]??end;if(b<=a)throw Error(`shot ${i+1} ulta: ${a} se ${b}`)});
 DU=q.du||{};DU0=DU;const shots=q.shots.map(([,z],i)=>{const sh={a:ts[i],b:ts[i+1]??end,L:{}};const set=SET[z.set||'aangan'];if(!z.draw&&!set)throw Error('set nahi: '+z.set);
  if(!z.draw){const lg={},K=z.log||Object.keys(q.log||{});const names=Array.isArray(K)?K.map(k=>[k,{}]):Object.entries(K);for(const [k,o] of names){if(o===null)continue;const base=(q.log||{})[k]||{},seat=set.seat&&set.seat[k],m={...(set.pSab?{p:set.pSab}:{}),...(set.bhaapNahi?{bhaap:false}:{}),...base,...(z.jagahSab||!base.jagahSet||base.jagahSet===z.set?{}:{jagah:undefined}),...o};m.jagah??=seat;if(!m.jagah)throw Error(`shot ${i+1}: ${k} ki jagah nahi`);lg[k]=taiyarKaun(k,m,S.total+3,S)}sh.log=lg}
  sh.make=async()=>{if(set&&set.banao)await set.banao();await bhaapLao();KINARA??=await VIG();if(z.lao)sh.L=await z.lao(S);return {}};
  sh.draw=async(g,_,t,T,f)=>{SHOT=sh;if(z.draw){const p=DU;DU={...DU,...(z.du||{})};BAHA=null;await z.draw(g,t,T,sh,S);ujalaKaro(g,T);DU=p;poora(g);if(!z.saaf){if(!z.kinaraNahi)g.drawImage(KINARA.b,0,0);grain(g,f,.03)}}else await dikhao(g,z,t,T,sh,S)};return sh});
 if(Q.has('list')){await say(`Scene ${n}: ${end.toFixed(1)} s, ${shots.length} shots\n`+shots.map((s,i)=>`${i+1}. ${s.a.toFixed(2)} (${(s.b-s.a).toFixed(1)}s)${s.b-s.a<1.2?' CHHOTA':''}${s.b-s.a>11?' LAMBA':''}`).join('  ')+'\n'+L.map((l,i)=>`${i+1} ${NAAM_KAUN[l.who]||'v'} ${l.a.toFixed(2)}-${l.b.toFixed(2)}`).join(' | '));return say('list ready','done')}
 if(Q.has('cc')){await say('CC'+JSON.stringify({n,end,L:L.map(l=>({w:l.who,t:l.text,ph:l.ph.map(p=>p.map(x=>+x.toFixed(3)))}))}));return say('cc ready','done')}
 if(Q.has('each')){const fr=Q.get('each').split(',').map(Number),a=+(Q.get('from')||1),b=+(Q.get('to')||shots.length);Q.set('sheet',shots.slice(a-1,b).flatMap(s=>fr.map(k=>(s.a+(s.b-s.a)*k).toFixed(2))).join(','));Q.delete('each');history.replaceState(null,'','?'+Q)}
 await BOL.tayyari(n,L.map((l,i)=>({i:i+1,who:l.who,a:l.a})),q.voice);
 /* sound tasveer se pehle laut aata hai (murga andhere mein) */const PZ=T=>{const [a,k]=pardaZor((q.parda||[]).map(([t,o,h,i,k])=>[t,o,h,Math.min(i,.35),k]),T);return k==='bhaap'?1-.35*a:1-.92*a};
 start({parda:q.parda&&((g,T)=>pardaDikhao(g,q.parda,T)),pardaChup:q.parda&&PZ,rate:8e6,defs:DEFS_SAB()+(window.DEFS3K||''),subs:L.map(l=>[l.a,l.b,l.text,l.who==='वाचक'?0:1]),shots,audio:sec=>mixTracks(sec,(len,ac)=>q.tracks?q.tracks(len,ac):AWAAZ(S,q,len)),audioReport:audioSheet})}catch(e){say(e&&e.stack||e,'fail')}}
let DU0={};
// ---------- parda: samay badalne par ----------
// scene lautaye parda:[[kab, bandHone, rukne, khulne, 'bhaap'?],..]   'kab' par poora band. Bina kism = kaala (samay aage badha), 'bhaap' = purani yaad.
// scene ke shuru mein kab=0 aur band=0, ant mein kab=S.total aur khulne=0
const pardaZor=(P,T)=>P?P.reduce((m,[t,o,h,i,k])=>{const a=T<t?(o?ss(t-o,t,T):0):T<=t+h?1:i?1-ss(t+h,t+h+i,T):1;return a>m[0]?[a,k,T-t]:m},[0]):[0];
let PARDA=null;
async function pardaDikhao(g,P,T){const [a,k,d]=pardaZor(P,T);if(a<=0)return;poora(g);if(k!=='bhaap'){g.globalAlpha=a;g.fillStyle='#04070b';g.fillRect(0,0,1920,1080);g.globalAlpha=1;return}
 PARDA??=[await chitra(kohra(301,{y:-300,h:1700,o:1,c:[.74,.8,.85]}),[-240,-200,2400,1500],.5),await chitra(kohra(302,{y:-200,h:1500,o:1,c:[.86,.9,.93]}),[-240,-200,2400,1500],.5)];
 g.globalAlpha=Math.pow(a,1.7);g.fillStyle='#a3b1bc';g.fillRect(0,0,1920,1080);g.globalAlpha=a;for(const [i,b] of PARDA.entries()){const z=1.12+.16*(d+1)*(i?1.3:1),w=2400*z,h=1500*z;g.drawImage(b.b,960-w/2+d*(i?-150:-90),540-h/2-d*40,w,h)}g.globalAlpha=1}
// ---------- shot likhne ke chhote auzaar ----------
// kisi ke chehre par camera: MUKH('guddu',Z,{sx,sy,D,dz,set}) ; do ya zyada par: BICH(['meenu','babuji'],Z)
const seatSir=(k,set='aangan')=>{const [x,gy,s]=SET[set].seat[k];return [x,gy-BAITH[k]*s+34*s,GEH(gy)]};
const MUKH=(k,Z,o={})=>{const [x,y,p]=Array.isArray(k)?k:seatSir(k,o.set);return CAM(x+(o.x||0),y+(o.y||0),p,Z,o)};
const BICH=(ks,Z,o={})=>{const A=ks.map(k=>seatSir(k,o.set)),n=A.length,m=[0,1,2].map(j=>A.reduce((a,v)=>a+v[j],0)/n);return CAM(m[0]+(o.x||0),m[1]+(o.y||0),m[2],Z,o)};
const RUKA=c=>[[0,c]]; // camera khada
const DHEERE=(c,dZ=.06,o={})=>[[0,c],[1,{...c,Z:c.Z*(1+dZ),cx:c.cx+(o.x||0),cy:c.cy+(o.y||0),D:c.D+(o.D||0),dz:c.dz+(o.dz||0)}]]; // halka sa aage
const JAO=(...c)=>c.map((v,i)=>[i/(c.length-1),v]);
const SAB5=['dadi','maa','guddu','meenu','babuji'];
// likhai: title card. akshar dhuen ki tarah upar udte hain
async function dhuenAkshar(txt,size=420,n=14){const F=[];for(let i=0;i<n;i++){const u=i/(n-1),id='dk'+(++uid);F.push(await chitra(`<defs><filter id="${id}" x="-30%" y="-80%" width="160%" height="230%"><feTurbulence type="fractalNoise" baseFrequency="${(.012-.004*u).toFixed(4)} ${(.02-.008*u).toFixed(4)}" numOctaves="4" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${(6+u*u*330).toFixed(0)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="${(.4+u*13).toFixed(1)}"/></filter></defs><g filter="url(#${id})"><text x="960" y="640" text-anchor="middle" font-family="Nirmala UI" font-weight="800" font-size="${size}" fill="#e8f1f5">${txt}</text></g>`,[0,0,1920,1080],1))}return F}
const aksharDikhao=(g,F,u,a=1)=>{const x=u*(F.length-1),i=Math.floor(x),k=x-i,y=-150*u*u;g.save();for(const [j,o] of [[i,1-k],[Math.min(F.length-1,i+1),k]]){g.globalAlpha=a*o*(1-u*u);g.drawImage(F[j].b,0,y)}g.restore()};
// samay se bandha camera: [[kab, camera, kitni der mein pahunche],..]
const RAH=K=>(u,T)=>{let q=K[0][1];for(let i=1;i<K.length;i++)q=camBich(q,K[i][1],naram(T,K[i][0],K[i][0]+(K[i][2]||1.3)));const z=1+.025*u;return {...q,Z:q.Z*z}};
// dhundhla peecha: aangan ki ek tasveer, chhoti karke phaila di. log = {kaun:{...}} bhi khade kar sakte ho
async function dhundhla(C,T,S,{log={},k=9,set='aangan',du={},aagNahi=false}={}){const st0=SET[set];await st0.banao();await bhaapLao();const c=new OffscreenCanvas(1920,1080),g=c.getContext('2d',{alpha:false});const p=DU;DU={...DU,...du};BAHA=null;const L={};for(const n in log)L[n]=taiyarKaun(n,{jagah:st0.seat[n],...log[n]},T+3,S);const M={};
 await st0.peeche(g,C,T,async()=>{},S);for(const n in L)await insaan(g,C,L[n],T,L,st0.aag,M);if(st0.aagLagao&&!aagNahi)st0.aagLagao(g,C,T);if(st0.aage)st0.aage(g,C,T,S);DU=p;BAHA=null;
 let w=1920,h=1080,x=c;for(const f of [2,2,2,...(k>8?[k/8]:[])]){const n=new OffscreenCanvas(Math.round(w/f),Math.round(h/f)),q=n.getContext('2d',{alpha:false});q.imageSmoothingQuality='high';q.drawImage(x,0,0,n.width,n.height);x=n;w=n.width;h=n.height}
 const o=new OffscreenCanvas(w*4,h*4),q=o.getContext('2d',{alpha:false});q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(x,0,0,o.width,o.height);return o.transferToImageBitmap()}
const bichhao=(g,b,t,{z=1.04,x=0,y=0}={})=>{poora(g);const w=1920*z,h=1080*z;g.drawImage(b,(1920-w)/2+x,(1080-h)/2+y,w,h)};
// paas ki cheez: garam aur thandi jodi, aag ki roshni ke saath. (x,y) par aag
const cheez=async(inner,V,k,aag=[960,1000,420],garam=1.3)=>tukda('cz'+(++uid),inner,V,k,{x:aag[0],y:aag[1],z:aag[2]||420,garam});
const rakhCheez=(g,z,t,{x=0,y=0,s=1,rot=0,ax=0,ay=0,R=null,o=1}={})=>{poora(g);g.globalAlpha=o;g.translate(x+ax,y+ay);if(rot)g.rotate(rot*Math.PI/180);g.scale(s,s);g.translate(-ax,-ay);chhaap(g,z,R??roshni(t));g.globalAlpha=1;poora(g)};
// badi lapat, paas ke shot ke liye
const badiAag=(g,t,x,y,s)=>{const C={D:0,dz:0,Z:1,cx:930,cy:KSH};const [k,a,b]=nap(C,1);aagJalao(g,C,t,{x:x-a,y:y-b,s})};

// chehra kisi bhi peeche ke saamne: C0 = seedha parda (duniya = parda)
const C0={D:0,dz:0,Z:1,cx:960,cy:540};
const paatra=(S,naam,o)=>taiyarKaun(naam,{p:1,chhaya:false,...o},S.total+3,S);
const paatraDikhao=async(g,T,list,aag={x:960,y:1100},C=C0)=>{const M={},lg=Object.fromEntries(list.map(a=>[a.naam,a]));for(const a of list)await insaan(g,C,a,T,lg,aag,M);for(const a of list)bhaapUdao(g,C,a,T,M);return M};

// jhola Babuji ki jagah par rakha hua (Scene 8 se subah tak): DU.jhola = kab se
const JHR={aangan:[1455,985,.98],gateSe:[520,838,.74]};let JHZ=null;
async function jholaRakha(g,C,T){if(DU.jhola==null||T<DU.jhola||!JHR[SETAB])return;const [x,y,s]=JHR[SETAB];JHZ??=await cheez(jholaZameen(),[-130,-150,260,260],2.4,[-420,-60,420]);const b=bori(0,0,232);JHR.b??=await cheez(b,[-260,-50,520,100],2,[-420,-60,420]);const p=GEH(y);lagao(g,C,p);g.translate(x,y);g.scale(s,s);chhaap(g,JHR.b,roshni(T)*.95);g.translate(0,-84);g.scale(1.08,1.08);chhaap(g,JHZ,roshni(T)*.95);poora(g)}
