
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
 dadi:{nazar:[[0,5,3],[2.3,8,0],[4.6,4,3],[8,8,0],[9.6,4,4]],palak:[1.5,4.55,7.7,10.4],sir:[[0,1.2,0,2],[2.2,3,3,0],[4.6,.6,0,2],[8,2.6,2,1]],bhaap:[.2,2.9,5.55,8.1,10.7],gale:[4,150],mu:[-8,54],saans:0},
 maa:{nazar:[[0,2,3],[1.7,7,2],[5,-7,3],[7.6,4,3]],palak:[1.65,4.95,8.3,11],sir:[[0,-1,0,1],[1.7,2.6,2,1],[5,-2.6,-2,1],[7.6,.8,0,2]],bhaap:[1,3.5,5.7,8.6,11.1],gale:[4,130],mu:[-4,46],saans:.35},
 guddu:{nazar:[[0,1,3],[3,-8,0],[4.7,0,4],[8.5,2,4],[10.15,9,-1]],palak:[2.95,6.9,10.05],sir:[[0,1.5,0,3],[3,-4,-3,0],[4.7,0,0,3],[10.1,3.4,3,-1]],bhaap:[1.6,4,5.85,8.3],gale:[3,118],mu:[0,58],saans:.7,chehra:[[0,'normal'],[10.1,'scared']]},
 meenu:{nazar:[[0,-7,3],[3.4,-9,0],[5.2,-4,4],[8.4,-6,3]],palak:[2.2,5.15,8.35],sir:[[0,-1.6,0,2],[3.4,-3.6,-3,0],[5.2,-.6,0,2],[8.4,-2,-1,2]],bhaap:[],gale:[4,108],mu:[0,50],saans:.5},
 babuji:{nazar:[[0,-6,3],[4.1,-9,0],[6,-5,4],[9,-8,2]],palak:[4.05,5.95,8.9,11.3],sir:[[0,-1,0,2],[4.1,-3,-2,0],[6,-.6,0,3],[9,-2.2,-1,1]],bhaap:[.6,3.2,5.65,7.9,11.6],gale:[4,112],mu:[-26,40],saans:.15}};
const abhi=(L,t)=>{let i=0;while(i+1<L.length&&t>=L[i+1][0])i++;return i};
// haath se mod: thoda sa aage nikal kar wapas (jhatke wali machine jaisa nahi)
const mod=(L,t,j)=>{const i=abhi(L,t);if(!i)return L[0][j];const u=(t-L[i][0])/.62,k=u>=1?1:1-Math.exp(-5.2*u)*Math.cos(u*3.4)*(1-u);return bich(L[i-1][j],L[i][j],k)};
const patta=(n,o)=>{seed3=n;return [...Array(o)].map((_,i)=>{const t=i/o,x=-t*430+rr(-26,26),y=Math.sin(t*2.4)*70+t*t*150+rr(-34,34),a=rr(1.2,2.5),l=rr(66,120);return P(quad([x,y],[x+Math.cos(a+.35)*l*.5,y+Math.sin(a+.35)*l*.5],[x+Math.cos(a)*l,y+Math.sin(a)*l],rr(18,28)),pick(['#14222e','#1b2d3a','#20384a','#101c27'],rnd()))}).join('')+L('M40,-20 C-120,0 -260,60 -440,210','#0f1a24',13)};
async function chalta(){
 const N=288,aP=+(q.get('a')||0),bP=+(q.get('b')||N),dekho=q.get('dekho');
 const M=1.25,V0=[-60,-60,2040,1200],A=aanganParat({}),P2={},lay=async(k,svg,p,V=V0,m=M)=>P2[k]={c:await chitra(svg,V,m),V,p};
 const DB=`<defs>${lg('bark3',[[0,'#24140d'],[.4,'#5a3a24'],[.75,'#94643c'],[1,'#6b4528']],'x1="0" y1="0" x2="1" y2="0"')}</defs>`,koh=[-240,-200,2400,1100];
 await lay('door',A.door,.06);await lay('deewar',DB+A.deewar,.306);await lay('zameen',A.zameen,1);await lay('andhera',R(-300,-300,2700,1000,'#3d5265','filter="url(#b16)" opacity=".55"'),.306,[-280,-280,2660,1100],.5);
 await lay('dhund',A.dhund,.34,koh,.7);await lay('ped',DB+A.ped,.485);await lay('dhund2',A.dhund2,.42,koh,.7);await lay('cheezein',DB+A.cheezein,.5);await lay('dhund3',A.dhund3,.52,[-240,380,2400,500],.7);await lay('ghar',DB+A.ghar,.55);
 await lay('halo',aagHalo(AAG.x,AAG.y,.8),1,V0,.5);await lay('chamak',aagHalo(AAG.x,AAG.y,.35),1,V0,.5);await lay('aage',aagAage(AAG.x,AAG.y,.75),1,V0,.5);await lay('koh',kohra(21,{y:600,h:520,o:.36,c:[.62,.7,.77]}),1.25,[-240,560,2400,600],.7);
 await lay('dh',dhuaan3(AAG.x-20,AAG.y-230,1,.4),1,[300,100,1000,800],1);await lay('patte',BL('<rect x="-560" y="-140" width="760" height="560" fill="none"/>'+patta(41,64),'b4'),1.9,[-560,-140,760,560],1);
 await lay('koi',aakriti(1266,722,.36,578,babujiK({jhola:false}),1),.34,[1120,420,300,330],1.6);await lay('koiK',kohra(44,{y:470,h:380,o:.75,c:[.6,.69,.77],x:900,w:800}),.36,[900,460,800,400],.7);
 const FT=10,ft=[];for(let i=1;i<=FT;i++)ft.push({c:await chitra(DB+TR(1270,704,1,faatak3({khula:i/FT*.9})),[1060,320,420,400],M),V:[1060,320,420,400],p:.306});
 const LP=40,lp=[];const lpat=async i=>lp[i]??={c:await chitra(TR(AAG.x,AAG.y,1.05,alaav({t:i/LP})),[640,560,600,520],1.5),V:[640,560,600,520],p:1};
 const bh={};for(const [i,k] of ['dadi','maa','guddu','babuji'].entries())bh[k]=await chitra(bhaap3(300,330,1.25,-1,1,[1,2,3,5][i]),[0,0,460,420],1.3);
 // haath patle hain: unpar kinare wali roshni kaali dhaari banati hai, isliye sapaat roshni
 const HF=aagFilter('aagH',AAG.x,AAG.y-120,380,1.42).replace('surfaceScale="17"','surfaceScale="2"').replace('surfaceScale="9"','surfaceScale="1"');
 // log: ek baar dhad, aage, haath; sir har nazar aur palak ke liye, zaroorat par
 const log={},sirs={},KM=1.7;for(const k in JAGAH){const [x,gy,s]=JAGAH[k],y=gy-BAITH[k]*s,h=HISSE[k](),V=[x-300*s,y-20*s,600*s,(BAITH[k]+70)*s],V1=[x-210*s,y-200*s,420*s,540*s],b=(k==='babuji'||k==='maa'?232:k==='dadi'?226:190)*s,o=log[k]={x,y,gy,s,p:GEH(gy)};
  o.dhad={c:await chitra(bori(x,gy-6,b)+aagMein(TR(x,y,s,h.dhad)),V,KM),V};if(h.aage)o.aage={c:await chitra(aagMein(TR(x,y,s,h.aage)),V,KM),V};if(h.haath)o.haath={c:await chitra(`<defs>${HF}</defs>`+aagMein(TR(x,y,s,h.haath),'aagH'),V,KM),V};if(h.peeche)o.peeche={c:await chitra(TR(x,y,s,h.peeche),V1,KM),V:V1}}
 const sirLao=async(k,a,ex)=>{const id=[k,a.dx,a.dy,a.khuli,ex].join();if(!sirs[id]){const {x,y,s}=log[k],V=[x-210*s,y-200*s,420*s,540*s];sirs[id]={c:await chitra(aagMein(TR(x,y,s,aankh(a,()=>HISSE[k](ex).sir))),V,KM),V}}return sirs[id]};
 const c=document.createElement('canvas');c.width=1920;c.height=1080;const g=c.getContext('2d');
 const nap=(C,p)=>{const s=C.Z/(1-p*C.dz);return [s,960-(930+p*C.D)*s-(C.cx-930)*C.Z,540-KSH*s-(C.cy-KSH)*C.Z]};
 const lagao=(C,p)=>{const [s,x,y]=nap(C,p);g.setTransform(s,0,0,s,x,y)},rakh=(C,l,{o=1,m='source-over',x=0,y=0}={})=>{lagao(C,l.p);g.globalAlpha=o;g.globalCompositeOperation=m;g.drawImage(l.c,l.V[0]+x,l.V[1]+y,l.V[2],l.V[3]);g.globalAlpha=1;g.globalCompositeOperation='source-over'},poora=()=>g.setTransform(1,0,0,1,0,0);
 // zameen: har patti apni doori ke hisaab se
 const zameen=C=>{const l=P2.zameen,W=l.V[2];poora();const h=4;for(let y=664;y<1140;y+=h){const [s,x,y0]=nap(C,GEH(Math.max(y,684))),Y=y0+y*s,s2=nap(C,GEH(Math.max(y+h,684))),H=s2[2]+(y+h)*s2[0]-Y;if(Y>1080||Y+H<0)continue;g.drawImage(l.c,0,(y-l.V[1])*M,W*M,h*M,x+l.V[0]*s,Y,W*s,H+.8)}};
 const insaan=async(C,k,t)=>{const o=log[k],H=HARKAT[k],ph=(t/2.6+H.saans)*6.2832,sn=Math.sin(ph),br=1+.007*sn;
  const pk=H.palak.find(a=>t>=a&&t<a+.25),u=pk==null?-1:(t-pk)*FPS,khuli=u<0?1:u<1?.5:u<3.9?0:.5;
  const i=abhi(H.nazar,t),z=H.nazar[i],w=i&&t-z[0]<.07?H.nazar[i-1].map((v,j)=>(v+z[j])/2):z,ex=H.chehra?H.chehra[abhi(H.chehra,t)][1]:'normal';
  const head=await sirLao(k,{dx:khuli?w[1]:0,dy:khuli?w[2]:0,khuli},ex);
  const ang=mod(H.sir,t,1)+.55*Math.sin(t*1.1+H.saans*9)+.3*Math.sin(t*2.3+H.saans*5),hx=mod(H.sir,t,2)+.8*Math.sin(t*.9+H.saans*7),hy=mod(H.sir,t,3)-2.2*sn;
  lagao(C,o.p);g.save();g.translate(0,o.gy);g.scale(1,br);g.translate(0,-o.gy);
  const gx=o.x+H.gale[0]*o.s,gyy=o.y+H.gale[1]*o.s;const sirPar=l=>{g.save();g.translate(gx+hx*o.s,gyy+hy*o.s);g.rotate(ang*Math.PI/180);g.translate(-gx,-gyy);g.drawImage(l.c,...l.V);g.restore()};if(o.peeche)sirPar(o.peeche);g.drawImage(o.dhad.c,...o.dhad.V);sirPar(head);
  if(o.aage)g.drawImage(o.aage.c,...o.aage.V);
  if(o.haath){const hh=1.6*Math.sin(t*1.7+H.saans*8);g.save();g.translate(hh*.5,hh);g.drawImage(o.haath.c,...o.haath.V);g.restore()}g.restore();
  const a=ang*Math.PI/180,rx=(H.mu[0]-H.gale[0])*o.s,ry=(H.mu[1]-H.gale[1])*o.s;return [gx+hx*o.s+rx*Math.cos(a)-ry*Math.sin(a),gyy+hy*o.s+rx*Math.sin(a)+ry*Math.cos(a)]};
 const banao=async t=>{const C=camera(t),fl=.5+.28*Math.sin(t*9.1)+.22*Math.sin(t*15.7+1),P3=P2;poora();g.fillStyle='#5a7084';g.fillRect(0,0,1920,1080);
  rakh(C,P3.door);rakh(C,P3.deewar);const kh=naram(t,8.5,10.3),fi=Math.round(kh*FT);if(fi)rakh(C,ft[fi-1]);zameen(C);rakh(C,P3.andhera,{m:'multiply'});rakh(C,P3.dhund,{x:-t*9});rakh(C,P3.ped);rakh(C,P3.dhund2,{x:-t*6});
  const ko=naram(t,9.2,11);if(ko>0){rakh(C,P3.koi,{o:ko*.92});rakh(C,P3.koiK,{o:ko*.7,x:-(t-9)*8})}rakh(C,P3.cheezein);
  poora();g.globalCompositeOperation='color';g.globalAlpha=.58;g.fillStyle='#5f7d9c';g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.globalCompositeOperation='multiply';{const [s,x,y]=nap(C,1),G=g.createRadialGradient(x+930*s,y+900*s,0,x+930*s,y+900*s,1300*s);[[0,'#e8cfae'],[.22,'#b3aca8'],[.6,'#8797a8'],[1,'#6c7f94']].forEach(a=>G.addColorStop(...a));g.fillStyle=G;g.fillRect(0,0,1920,1080)}g.globalCompositeOperation='source-over';
  rakh(C,P3.dhund3,{x:-t*12});rakh(C,P3.ghar);rakh(C,P3.halo,{m:'screen'});rakh(C,P3.chamak,{m:'screen',o:fl});
  const mu={};for(const k of ['maa','guddu','meenu','dadi','babuji'])mu[k]=await insaan(C,k,t);
  rakh(C,await lpat(Math.round(t*FPS)%LP));rakh(C,P3.dh,{o:.7+.3*Math.sin(t*1.3),x:-8*Math.sin(t)});
  for(const k in bh)for(const b of HARKAT[k].bhaap){const u=(t-b)/2.1;if(u<=0||u>=1)continue;const a=u<.16?u/.16:Math.pow(1-(u-.16)/.84,1.2),sc=.42+.85*Math.pow(u,.7);lagao(C,log[k].p);g.globalAlpha=a;g.translate(mu[k][0]-u*30,mu[k][1]-u*24);g.scale(sc,sc);g.drawImage(bh[k],-300,-330,460,420);g.globalAlpha=1}
  rakh(C,P3.aage,{m:'screen',o:.6+.4*fl});rakh(C,P3.koh,{x:-t*15});
  // sabse paas: dhundhle patte, hawa mein hilte
  {const [s,x,y]=nap(C,1.9);g.setTransform(s,0,0,s,x+1905*s,y+150*s);g.rotate((1.6*Math.sin(t*1.2)+.8*Math.sin(t*2.7))*Math.PI/180);g.drawImage(P2.patte.c,...P2.patte.V)}
  poora();g.drawImage(kin,0,0)};
 const kin=await chitra(vig3(.34));
 if(dekho){const T=dekho.split(',').map(Number),col=+(q.get('col')||2),w=1920/col,sh=document.createElement('canvas');sh.width=1920;sh.height=Math.ceil(T.length/col)*w*9/16;const G=sh.getContext('2d');G.imageSmoothingQuality='high';for(const [i,t] of T.entries()){await banao(t);G.drawImage(c,(i%col)*w,Math.floor(i/col)*w*9/16,w,w*9/16)}const b=await new Promise(r=>sh.toBlob(r,'image/png'));await fetch('/save/'+(q.get('n')||'dekho')+'.png',{method:'POST',body:b});return}
 let job=[];for(let f=aP;f<bP;f++){await banao(f/FPS);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.94));job.push(fetch('/save/c'+String(f).padStart(3,'0')+'.jpg',{method:'POST',body:b}));if(job.length>5){await Promise.all(job);job=[]}}await Promise.all(job)}
