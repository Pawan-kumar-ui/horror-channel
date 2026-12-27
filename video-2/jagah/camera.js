
// Chalta hua camera, asli gehraai ke saath: paas ki cheez tez khiskti hai, door ki dheere. jagah.js se pehle load karo.
//   Har cheez ki "paas-door" p: aag = 1, faatak = .31, aasmaan = .05. Zameen par y se: p = GEH(y).
//   camera {D: daayein-baayein chalna, dz: aage badhna (0..0.3), Z: zoom, cx, cy: kis or dekh raha hai}
//   Page: jagah.html?p=chalta&a=0&b=288 (frame c000.jpg ...), ya &dekho=0,4,8 (sirf yeh second, ek sheet)
const KSH=560,GEH=y=>(y-KSH)/425,FPS=24;
const naram=(t,a,b)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*u*(u*(u*6-15)+10)},utaar=(t,a,b)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return 1-Math.pow(1-u,2.6)},bich=(a,b,k)=>a+(b-a)*k;
// 0-4.8 s: ghar ki taraf se sarakta hua peeche khulta hai, Babuji sabse aakhir mein aate hain | 4.8-7.4: ruka, bhaap gino | 7.4-10.8: Meenu aur Babuji ke beech se faatak | phir ruka
const RAH=[{D:-170,dz:.16,Z:1.15,cx:880,cy:650},{D:0,dz:0,Z:1.12,cx:930,cy:588},{D:62,dz:.15,Z:1.36,cx:1262,cy:622}];
const camera=t=>{const k=utaar(t,-.35,4.8),k0=utaar(0,-.35,4.8),u=(k-k0)/(1-k0),v=naram(t,7.4,10.9),c={};for(const n in RAH[0])c[n]=bich(bich(RAH[0][n],RAH[1][n],u),RAH[2][n],v);return c};
const HARKAT={ // nazar: [kab se, dx, dy], palak: kab, sir: [kab se, ghumav, x, y], bhaap: kab, chehra: [kab se, ex]
 dadi:{nazar:[[0,5,3],[2.3,8,0],[4.6,4,3],[8,8,0],[9.6,4,4]],palak:[1.5,4.55,7.7,10.4,13.6],sir:[[0,1.2,0,2],[2.2,3,3,0],[4.6,.6,0,2],[8,2.6,2,1]],bhaap:[.2,2.9,5.55,8.1,10.7],gale:[4,150],mu:[-8,54],saans:0},
 maa:{nazar:[[0,2,3],[1.7,7,2],[5,-7,3],[7.6,4,3]],palak:[1.65,4.95,8.3,11,12.9],sir:[[0,-1,0,1],[1.7,2.6,2,1],[5,-2.6,-2,1],[7.6,.8,0,2]],bhaap:[1,3.5,5.7,8.6,11.1,13.5],gale:[4,130],mu:[-4,46],saans:.35},
 guddu:{nazar:[[0,1,3],[3,-8,0],[4.7,0,4],[8.5,2,4],[10.15,9,-1]],palak:[2.95,6.9,10.05,12.15,14],sir:[[0,1.5,0,3],[3,-4,-3,0],[4.7,0,0,3],[10.1,3.4,3,-1]],bhaap:[1.6,4,5.85,8.3,13.2],gale:[3,118],mu:[0,58],saans:.7,chehra:[[0,'normal'],[10.1,'scared']]},
 meenu:{nazar:[[0,-7,3],[3.4,-9,0],[5.2,-4,4],[8.4,-6,3]],palak:[2.2,5.15,8.35,13.9],sir:[[0,-1.6,0,2],[3.4,-3.6,-3,0],[5.2,-.6,0,2],[8.4,-2,-1,2]],bhaap:[],gale:[4,108],mu:[0,50],saans:.5},
 babuji:{nazar:[[0,-6,3],[4.1,-9,0],[6,-5,4],[9,-8,2]],palak:[4.05,5.95,8.9,11.3,12.4],sir:[[0,-1,0,2],[4.1,-3,-2,0],[6,-.6,0,3],[9,-2.2,-1,1]],bhaap:[.6,3.2,5.65,7.9,12.95],gale:[4,112],mu:[-26,40],saans:.15}};
const abhi=(L,t)=>{let i=0;while(i+1<L.length&&t>=L[i+1][0])i++;return i};
// haath se mod: thoda sa aage nikal kar wapas (jhatke wali machine jaisa nahi)
const mod=(L,t,j)=>{const i=abhi(L,t);if(!i)return L[0][j];const u=(t-L[i][0])/.62,k=u>=1?1:1-Math.exp(-5.2*u)*Math.cos(u*3.4)*(1-u);return bich(L[i-1][j],L[i][j],k)};
const patta=(n,o)=>{seed3=n;return [...Array(o)].map((_,i)=>{const t=i/o,x=-t*430+rr(-26,26),y=Math.sin(t*2.4)*70+t*t*150+rr(-34,34),a=rr(1.2,2.5),l=rr(66,120);return P(quad([x,y],[x+Math.cos(a+.35)*l*.5,y+Math.sin(a+.35)*l*.5],[x+Math.cos(a)*l,y+Math.sin(a)*l],rr(18,28)),pick(['#14222e','#1b2d3a','#20384a','#101c27'],rnd()))}).join('')+L('M40,-20 C-120,0 -260,60 -440,210','#0f1a24',13)};
// hawa ke do jhonke (faatak khulte hi, aur phir jisme saaya gayab hota hai): 0..1. Awaaz (awaaz/aangan.js) inhi waqton par chalti hai
const ubhar=(t,a,b,c,d)=>naram(t,a,b)*(1-naram(t,c,d)),JH1=t=>ubhar(t,8.85,9.45,9.65,10.6),JH2=t=>ubhar(t,11.8,12.12,12.42,13.05),JHONKA=t=>.75*JH1(t)+JH2(t);
const LAU=t=>1-.42*JH1(t)-.88*JH2(t); // lapat kitni unchi
// aag ki roshni 0..1: lapat ke saath halki kaanpti hai
const kaanp=t=>.5+.24*Math.sin(t*9.1)+.18*Math.sin(t*15.7+1)+.08*Math.sin(t*23.3+2),ROSHNI=t=>(.78+.22*kaanp(t))*(1-.4*JH1(t)-.95*JH2(t));
const BAHA=(()=>{const a=[0];for(let i=1;i<=400;i++)a.push(a[i-1]+JHONKA(i/24)/24);return t=>a[Math.min(400,Math.round(t*24))]})(); // ab tak kitni hawa chali
async function chalta(){
 const N=360,aP=+(q.get('a')||0),bP=+(q.get('b')||N),dekho=q.get('dekho');
 const M=1.25,V0=[-60,-60,2040,1200],A=aanganParat({}),P2={},lay=async(k,svg,p,V=V0,m=M)=>P2[k]={c:await chitra(svg,V,m),V,p};
 const DB=`<defs>${lg('bark3',[[0,'#24140d'],[.4,'#5a3a24'],[.75,'#94643c'],[1,'#6b4528']],'x1="0" y1="0" x2="1" y2="0"')}</defs>`,koh=[-240,-200,2400,1100];
 await lay('door',A.door,.06);await lay('deewar',DB+A.deewar,.306);await lay('zameen',A.zameen,1);await lay('andhera',R(-300,-300,2700,1000,'#3d5265','filter="url(#b16)" opacity=".55"'),.306,[-280,-280,2660,1100],.5);
 await lay('dhund',A.dhund,.34,koh,.7);await lay('ped',DB+A.ped,.485);await lay('dhund2',A.dhund2,.42,koh,.7);await lay('cheezein',DB+A.cheezein,.5);await lay('dhund3',A.dhund3,.52,[-240,380,2400,500],.7);await lay('ghar',DB+A.ghar,.55);
 await lay('halo',aagHalo(AAG.x,AAG.y,.8),1,V0,.5);await lay('chamak',aagHalo(AAG.x,AAG.y,.35),1,V0,.5);await lay('aage',aagAage(AAG.x,AAG.y,.75),1,V0,.5);await lay('koh',kohra(21,{y:600,h:520,o:.36,c:[.62,.7,.77]}),1.25,[-240,560,2400,600],.7);
 await lay('dh',dhuaan3(AAG.x-20,AAG.y-230,1,.4),1,[300,100,1000,800],1);await lay('patte',BL('<rect x="-560" y="-140" width="760" height="560" fill="none"/>'+patta(41,64),'b4'),1.9,[-560,-140,760,560],1);
 await lay('koi',aakriti(1266,722,.36,578,babujiK({jhola:false}),1),.34,[1120,420,300,330],1.6);await lay('koiK',kohra(44,{y:470,h:380,o:.75,c:[.6,.69,.77],x:900,w:800}),.36,[900,460,800,400],.7);
 {const l=P2.koiK,h=l.c.getContext('2d'),G=h.createLinearGradient(0,0,l.c.width,0);[[0,0],[.28,1],[.62,1],[1,0]].forEach(([a,o])=>G.addColorStop(a,`rgba(0,0,0,${o})`));h.globalCompositeOperation='destination-in';h.fillStyle=G;h.fillRect(0,0,l.c.width,l.c.height)}
 const FT=10,ft=[];for(let i=1;i<=FT;i++)ft.push({c:await chitra(DB+TR(1270,704,1,faatak3({khula:i/FT*.9})),[1060,320,420,400],M),V:[1060,320,420,400],p:.306});
 const LP=40,lp=[];const lpat=async i=>lp[i]??={c:await chitra(TR(AAG.x,AAG.y,1.05,alaav({t:i/LP})),[640,560,600,520],1.5),V:[640,560,600,520],p:1};
 const jhuki=async t=>{const J=JHONKA(t),k=LAU(t);if(J<.02)return lpat(Math.round(t*FPS)%LP);const V=[330,540,960,540];return {c:await chitra(TR(AAG.x,AAG.y,1.05,alaav({t:(t*FPS/LP)%1,k:Math.max(.08,k),hawa:-1-3.4*J})),V,1.3),V,p:1}};
 const bh={};for(const [i,k] of ['dadi','maa','guddu','babuji'].entries())bh[k]=await chitra(bhaap3(300,330,1.25,-1,1,[1,2,3,5][i]),[0,0,460,420],1.3);
 // haath patle hain: unpar kinare wali roshni kaali dhaari banati hai, isliye sapaat roshni
 const TF=`<defs>${aagFilter('aagT',AAG.x,AAG.y-120,380,.14).replace('k3=".62"','k3=".7"')}${aagFilter('aagHT',AAG.x,AAG.y-120,380,.14).replace('surfaceScale="17"','surfaceScale="2"').replace('surfaceScale="9"','surfaceScale="1"').replace('k3=".62"','k3=".7"')}</defs>`;
 const jodi=async(inner,V,id,neeche='')=>({c:await chitra((id==='aagH'?`<defs>${HF}</defs>`:'')+neeche+aagMein(inner,id),V,KM),t:await chitra(TF+neeche+aagMein(inner,id==='aagH'?'aagHT':'aagT'),V,KM),V});
 const HF=aagFilter('aagH',AAG.x,AAG.y-120,380,1.42).replace('surfaceScale="17"','surfaceScale="2"').replace('surfaceScale="9"','surfaceScale="1"');
 // log: ek baar dhad, aage, haath; sir har nazar aur palak ke liye, zaroorat par
 const log={},sirs={},KM=1.7;for(const k in JAGAH){const [x,gy,s]=JAGAH[k],y=gy-BAITH[k]*s,h=HISSE[k](),V=[x-300*s,y-20*s,600*s,(BAITH[k]+70)*s],V1=[x-210*s,y-200*s,420*s,540*s],b=(k==='babuji'||k==='maa'?232:k==='dadi'?226:190)*s,o=log[k]={x,y,gy,s,p:GEH(gy)};
  o.dhad=await jodi(TR(x,y,s,h.dhad),V,'aagR',bori(x,gy-6,b));if(h.aage)o.aage=await jodi(TR(x,y,s,h.aage),V,'aagR');if(h.haath)o.haath=await jodi(TR(x,y,s,h.haath),V,'aagH');if(h.peeche)o.peeche={c:await chitra(TR(x,y,s,h.peeche),V1,KM),V:V1}}
 const sirLao=async(k,a,ex)=>{const id=[k,a.dx,a.dy,a.khuli,ex].join();if(!sirs[id]){const {x,y,s}=log[k],V=[x-210*s,y-200*s,420*s,540*s];sirs[id]=await jodi(TR(x,y,s,aankh(a,()=>HISSE[k](ex).sir)),V,'aagR')}return sirs[id]};
 const c=document.createElement('canvas');c.width=1920;c.height=1080;const g=c.getContext('2d');
 const nap=(C,p)=>{const s=C.Z/(1-p*C.dz);return [s,960-(930+p*C.D)*s-(C.cx-930)*C.Z,540-KSH*s-(C.cy-KSH)*C.Z]};
 const lagao=(C,p)=>{const [s,x,y]=nap(C,p);g.setTransform(s,0,0,s,x,y)},rakh=(C,l,{o=1,m='source-over',x=0,y=0}={})=>{lagao(C,l.p);g.globalAlpha=o;g.globalCompositeOperation=m;g.drawImage(l.c,l.V[0]+x,l.V[1]+y,l.V[2],l.V[3]);g.globalAlpha=1;g.globalCompositeOperation='source-over'},poora=()=>g.setTransform(1,0,0,1,0,0);
 // zameen: har patti apni doori ke hisaab se
 const zameen=C=>{const l=P2.zameen,W=l.V[2];poora();const h=4;for(let y=664;y<1140;y+=h){const [s,x,y0]=nap(C,GEH(Math.max(y,684))),Y=y0+y*s,s2=nap(C,GEH(Math.max(y+h,684))),H=s2[2]+(y+h)*s2[0]-Y;if(Y>1080||Y+H<0)continue;g.drawImage(l.c,0,(y-l.V[1])*M,W*M,h*M,x+l.V[0]*s,Y,W*s,H+.8)}};
 // garm tasveer, upar thandi utni hi jitni aag kam
 const roshan=(l,R)=>{g.drawImage(l.c,...l.V);if(l.t&&R<.995){g.globalAlpha=1-R;g.drawImage(l.t,...l.V);g.globalAlpha=1}};
 const insaan=async(C,k,t)=>{const R=ROSHNI(t);const o=log[k],H=HARKAT[k],ph=(t/2.6+H.saans)*6.2832,sn=Math.sin(ph),br=1+.007*sn;
  const pk=H.palak.find(a=>t>=a&&t<a+.25),u=pk==null?-1:(t-pk)*FPS,khuli=u<0?1:u<1?.5:u<3.9?0:.5;
  const i=abhi(H.nazar,t),z=H.nazar[i],w=i&&t-z[0]<.07?H.nazar[i-1].map((v,j)=>(v+z[j])/2):z,ex=H.chehra?H.chehra[abhi(H.chehra,t)][1]:'normal';
  const head=await sirLao(k,{dx:khuli?w[1]:0,dy:khuli?w[2]:0,khuli},ex);
  const ang=mod(H.sir,t,1)+.55*Math.sin(t*1.1+H.saans*9)+.3*Math.sin(t*2.3+H.saans*5),hx=mod(H.sir,t,2)+.8*Math.sin(t*.9+H.saans*7),hy=mod(H.sir,t,3)-2.2*sn;
  lagao(C,o.p);g.save();g.translate(0,o.gy);g.scale(1,br);g.translate(0,-o.gy);
  const gx=o.x+H.gale[0]*o.s,gyy=o.y+H.gale[1]*o.s;const sirPar=l=>{g.save();g.translate(gx+hx*o.s,gyy+hy*o.s);g.rotate(ang*Math.PI/180);g.translate(-gx,-gyy);roshan(l,R);g.restore()};if(o.peeche)sirPar(o.peeche);roshan(o.dhad,R);sirPar(head);
  if(o.aage)roshan(o.aage,R);
  if(o.haath){const hh=1.6*Math.sin(t*1.7+H.saans*8);g.save();g.translate(hh*.5,hh);roshan(o.haath,R);g.restore()}g.restore();
  const a=ang*Math.PI/180,rx=(H.mu[0]-H.gale[0])*o.s,ry=(H.mu[1]-H.gale[1])*o.s;return [gx+hx*o.s+rx*Math.cos(a)-ry*Math.sin(a),gyy+hy*o.s+rx*Math.sin(a)+ry*Math.cos(a)]};
 // zameen par parchhai, aag se ulti taraf; lapat ke saath lambi-chhoti hoti hai
 const PV=[-120,-270,240,300],parch=await chitra(BL('<rect x="-118" y="-268" width="236" height="296" fill="none"/>'+E(0,-62,66,84,'#0b1018')+P('M-40,-110 H40 L34,-160 H-34Z','#0b1018')+E(0,-190,46,50,'#0b1018'),'b8'),PV,1);
 const chhaya=(C,k,t)=>{const o=log[k],R=ROSHNI(t),dx=(o.x-930)*.62,dy=(o.gy-985)*.62-10,f=.3,n=Math.hypot(dx,dy/f)||1,wd=o.s*1.25,l=(1.25+.16*(kaanp(t)-.5)+.5*JHONKA(t))/240,hil=5*Math.sin(t*9.1+o.x)+3*Math.sin(t*15.7);
  lagao(C,GEH(o.gy+dy*.5));g.translate(o.x,o.gy-6);g.transform(-dy/f/n*wd,dx*f/n*wd,-(dx+hil)*l,-dy*l,0,0);g.globalAlpha=.62*R;g.drawImage(parch,...PV);g.globalAlpha=1};
 // chingariyan jo jhonke mein udti hain
 const ching=[...Array(120)].map((_,i)=>{const R=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};return {t:i<56?8.95+R(1)*.95:11.85+R(1)*.5,l:.7+R(2)*.9,x:930+(R(3)-.5)*130,y:960-R(4)*150,v:230+R(5)*330,u:60+R(6)*130,w:R(7)*6,r:1.3+R(8)*2.1}});
 const banao=async t=>{const C=camera(t),fl=.5+.28*Math.sin(t*9.1)+.22*Math.sin(t*15.7+1),P3=P2,J=JHONKA(t),RO=ROSHNI(t)/.89,W=BAHA(t);poora();g.fillStyle='#5a7084';g.fillRect(0,0,1920,1080);
  rakh(C,P3.door);rakh(C,P3.deewar);const kh=naram(t,8.5,10.3),fi=Math.round(kh*FT);if(fi)rakh(C,ft[fi-1]);zameen(C);rakh(C,P3.andhera,{m:'multiply'});rakh(C,P3.dhund,{x:140-t*9-W*60});rakh(C,P3.ped);rakh(C,P3.dhund2,{x:140-t*6-W*45});
  const ko=naram(t,9.4,11)*(1-naram(t,12.04,12.3)),kk=Math.max(naram(t,9.4,11),0)*(1+.7*JH2(t));if(kk>0){rakh(C,P3.koi,{o:ko*.92});rakh(C,P3.koiK,{o:Math.min(1,kk*.7),x:-(t-9)*8-W*30})}for(const k in log)chhaya(C,k,t);rakh(C,P3.cheezein);
  poora();g.globalCompositeOperation='color';g.globalAlpha=.58;g.fillStyle='#5f7d9c';g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.globalCompositeOperation='multiply';{const [s,x,y]=nap(C,1),G=g.createRadialGradient(x+930*s,y+900*s,0,x+930*s,y+900*s,1300*s);[[0,'#e8cfae'],[.22,'#b3aca8'],[.6,'#8797a8'],[1,'#6c7f94']].forEach(a=>G.addColorStop(...a));g.fillStyle=G;g.fillRect(0,0,1920,1080)}g.globalCompositeOperation='source-over';
  rakh(C,P3.dhund3,{x:150-t*12-W*70});rakh(C,P3.ghar);if(RO<.9){poora();g.globalCompositeOperation='multiply';g.globalAlpha=Math.min(1,(.9-RO)*.85);g.fillStyle='#64789a';g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  rakh(C,P3.halo,{m:'screen',o:Math.max(.04,Math.min(1,RO))});rakh(C,P3.chamak,{m:'screen',o:fl*Math.min(1,RO)});
  const mu={};for(const k of ['maa','guddu','meenu','dadi','babuji'])mu[k]=await insaan(C,k,t);
  rakh(C,await jhuki(t));rakh(C,P3.dh,{o:Math.min(1,.7+.3*Math.sin(t*1.3)+J*.4),x:-8*Math.sin(t)-J*70,y:J*60});
  g.globalCompositeOperation='lighter';for(const c0 of ching){const a=t-c0.t;if(a<=0||a>=c0.l)continue;const u=a/c0.l,x=c0.x-c0.v*a*(1+.3*a),y=c0.y-c0.u*a+Math.sin(a*7+c0.w)*12;lagao(C,1);const x2=x+(c0.v*.02+Math.sin(a*9+c0.w)*3),y2=y+c0.u*.022+Math.cos(a*8+c0.w)*3,o=Math.min(1,a*12)*Math.pow(1-u,.8)*(.65+.35*Math.sin(t*40+c0.w*5)),q=c0.r*(1-.5*u);g.lineCap='round';for(const [w,cc,m] of [[7,'#ff5a14',.16],[3.4,'#ff7a22',.45],[1.5,'#ffb04a',.95]]){g.globalAlpha=o*m;g.strokeStyle=cc;g.lineWidth=q*w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}}g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(const k in bh)for(const b of HARKAT[k].bhaap){const u=(t-b)/2.1;if(u<=0||u>=1)continue;const a=u<.16?u/.16:Math.pow(1-(u-.16)/.84,1.2),sc=.42+.85*Math.pow(u,.7);lagao(C,log[k].p);g.globalAlpha=a;g.translate(mu[k][0]-u*30,mu[k][1]-u*24);g.scale(sc,sc);g.drawImage(bh[k],-300,-330,460,420);g.globalAlpha=1}
  rakh(C,P3.aage,{m:'screen',o:(.6+.4*fl)*Math.max(.05,Math.min(1,RO))});rakh(C,P3.koh,{x:120-t*15-W*40});
  // sabse paas: dhundhle patte, hawa mein hilte
  {const [s,x,y]=nap(C,1.9);g.setTransform(s,0,0,s,x+1905*s,y+150*s);g.rotate((1.6*Math.sin(t*1.2)+.8*Math.sin(t*2.7)+J*(6+1.6*Math.sin(t*17)))*Math.PI/180);g.drawImage(P2.patte.c,...P2.patte.V)}
  poora();g.drawImage(kin,0,0)};
 const kin=await chitra(vig3(.34));
 if(dekho){const T=dekho.split(',').map(Number),col=+(q.get('col')||2),w=1920/col,sh=document.createElement('canvas');sh.width=1920;sh.height=Math.ceil(T.length/col)*w*9/16;const G=sh.getContext('2d');G.imageSmoothingQuality='high';for(const [i,t] of T.entries()){await banao(t);G.drawImage(c,(i%col)*w,Math.floor(i/col)*w*9/16,w,w*9/16)}const b=await new Promise(r=>sh.toBlob(r,'image/png'));await fetch('/save/'+(q.get('n')||'dekho')+'.png',{method:'POST',body:b});return}
 let job=[];for(let f=aP;f<bP;f++){await banao(f/FPS);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.94));job.push(fetch('/save/c'+String(f).padStart(3,'0')+'.jpg',{method:'POST',body:b}));if(job.length>5){await Promise.all(job);job=[]}}await Promise.all(job)}
