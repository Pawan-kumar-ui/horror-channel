// Saari jagahein. Har ek: {aag, disha, banao(), peeche(g,C,t,door), aage(g,C,t)}. aag = roshni kahan se. disha 1 = hawa daayin se (aage se), -1 = main gate ki taraf se dekho to baayin se.
//   aangan  : camera 1, saamne se (pasand kiya hua look)          gateSe : camera 2, main gate se andar
//   gatePaas: main gate paas se (kundi, hilna, daraar)             paas   : dhundhla peeche, sirf chehre / haath
//   baada, kamra, mela, colony, kaala : apne scene ki file ke saath neeche
const SET={};
const VIG=()=>chitra(vig3(.34));let KINARA=null;
const KAAT=(l,g,x,y,k=1)=>g.drawImage(l.b,l.V[0]+x,l.V[1]+y,l.V[2]*k,l.V[3]*k);
const DB=()=>`<defs>${lg('bark3',[[0,'#24140d'],[.4,'#5a3a24'],[.75,'#94643c'],[1,'#6b4528']],'x1="0" y1="0" x2="1" y2="0"')}</defs>`;
const patta=(n,o)=>{seed3=n;return [...Array(o)].map((_,i)=>{const t=i/o,x=-t*430+rr(-26,26),y=Math.sin(t*2.4)*70+t*t*150+rr(-34,34),a=rr(1.2,2.5),l=rr(66,120);return P(quad([x,y],[x+Math.cos(a+.35)*l*.5,y+Math.sin(a+.35)*l*.5],[x+Math.cos(a)*l,y+Math.sin(a)*l],rr(18,28)),pick(['#14222e','#1b2d3a','#20384a','#101c27'],rnd()))}).join('')+L('M40,-20 C-120,0 -260,60 -440,210','#0f1a24',13)};
// baalti: jast ki, paani bhari
const baalti3=(paani=1)=>BL(E(0,2,46,9,'#050308','opacity=".5"'),'b4')+BL(L('M-37,-58 C-34,-112 34,-112 37,-58','#5c6468',4)+P('M-38,-60 L-28,2 C-14,8 14,8 28,2 L38,-60Z','url(#jast)')+P('M10,-58 L8,5 C16,5 24,4 28,2 L38,-60Z','#e8eef0','opacity=".35"')+[-40,-16].map(y=>L(`M${-35-y*.02},${y} C-14,${y+8} 14,${y+8} ${35+y*.02},${y}`,'#4e565a',2,'opacity=".7"')).join('')+E(0,-60,38,9,'#cfd8da')+E(0,-59,33,6.6,paani?'#5f8296':'#2a3236')+(paani?E(8,-60,16,2.6,'#dceaf0','opacity=".8"'):''),'layer');
const DEFS_J=lg('jast',[[0,'#4c555a'],[.4,'#99a4a8'],[.7,'#c6d0d3'],[1,'#7d878b']])+'<filter id="b24" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24"/></filter>';
// ---------- aag: neeche ka dher, lapat ka chakkar, aage ke patthar ----------
let AAGT=null;async function aagLao(){if(AAGT)return AAGT;const old=lapat;lapat=()=>'@@';const s=alaav({t:.2,k:1}),b=alaav({t:.2,k:0});lapat=old;const [p,q]=s.split('@@'),V=[-200,-120,400,200],A={};A.dher=await chitra(p+'</g>',V,1.8);A.raakh=await chitra(b.split('@@')[0]+'</g>',V,1.8);A.patthar=await chitra(q.replace(/^<\/g>/,''),V,1.8);A.lapat=[];const LP=40;for(let i=0;i<LP;i++)A.lapat.push(await chitra(TR(0,-4,1,lapat({t:i/LP,k:1,hawa:-1})),[-260,-420,470,460],1.35));return AAGT=A}
function aagJalao(g,C,t,{x,y,s=1.05,p=1,disha=1}){const A=AAGT,k=lau(t),J=jhonka(t),bujhi=kf(DU.bujhi,t,0);lagao(g,C,p);g.translate(x,y);g.scale(s*disha,s);
 g.drawImage(A.raakh.b,...A.raakh.V);if(k>.02){g.globalAlpha=Math.min(1,k*1.6);g.drawImage(A.dher.b,...A.dher.V);g.globalAlpha=1;
  const f=A.lapat[Math.round(t*FPS)%40],ulta=kf(DU.ulta,t,0),lean=1.0*Math.min(1.5,J)*(1-ulta)-.62*ulta+.05*Math.sin(t*3.1)*(J>.1?1:0),h=Math.max(.12,k)*(1+(J>.15?.1*Math.sin(t*26):0)),w=.62+.38*Math.min(1,k*1.15);g.save();g.translate(0,2);g.transform(w,0,lean*h,h,0,0);g.globalAlpha=Math.min(1,k*3);g.drawImage(f.b,...f.V);g.restore();g.globalAlpha=1}
 g.drawImage(A.patthar.b,...A.patthar.V);if(bujhi>0){g.globalAlpha=bujhi*.6;g.globalCompositeOperation='source-atop';g.globalCompositeOperation='source-over';g.globalAlpha=1}}
// chingariyan: jhonke ke saath
const CHING=[...Array(70)].map((_,i)=>({d:hsh(i,1),l:.7+hsh(i,2)*.9,x:(hsh(i,3)-.5)*130,y:-hsh(i,4)*150,v:230+hsh(i,5)*330,u:60+hsh(i,6)*130,w:hsh(i,7)*6,r:1.3+hsh(i,8)*2.1}));
function chingari(g,C,t,{x:X,y:Y,p=1,disha=1}){const ev=[...(DU.hawa||[]).map(([a,z])=>[a+.1,z]),...(DU.chingari||[])];if(!ev.length||lau(t)<.15)return;g.globalCompositeOperation='lighter';g.lineCap='round';for(const [e,z] of ev){if(t<e||t>e+2.6)continue;const n=Math.round(60*Math.min(1,z));for(let i=0;i<n;i++){const c=CHING[i],a=t-e-c.d*.8;if(a<=0||a>=c.l)continue;const u=a/c.l,x=X-disha*c.v*a*(1+.3*a)+c.x,y=Y-20+c.y-c.u*a+Math.sin(a*7+c.w)*12;lagao(g,C,p);const x2=x+disha*(c.v*.02+Math.sin(a*9+c.w)*3),y2=y+c.u*.022+Math.cos(a*8+c.w)*3,o=Math.min(1,a*12)*Math.pow(1-u,.8)*(.65+.35*Math.sin(t*40+c.w*5)),q=c.r*(1-.5*u);for(const [w,cc,m] of [[7,'#ff5a14',.16],[3.4,'#ff7a22',.45],[1.5,'#ffb04a',.95]]){g.globalAlpha=o*m;g.strokeStyle=cc;g.lineWidth=q*w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}}}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
const jhilmil=t=>.5+.28*Math.sin(t*9.1)+.22*Math.sin(t*15.7+1);
const mult=(g,col,a)=>{if(a<=.003)return;poora(g);g.globalCompositeOperation='multiply';g.globalAlpha=Math.min(1,a);g.fillStyle=col;g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
const scr=(g,col,a,m='screen')=>{if(a<=.003)return;poora(g);g.globalCompositeOperation=m;g.globalAlpha=Math.min(1,a);g.fillStyle=col;g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
const gol=(g,C,p,X,Y,r,stops,m='screen',a=1)=>{if(a<=.003)return;const [s,x,y]=nap(C,p);poora(g);const G=g.createRadialGradient(x+X*s,y+Y*s,0,x+X*s,y+Y*s,r*s);stops.forEach(([k,c])=>G.addColorStop(k,c));g.globalCompositeOperation=m;g.globalAlpha=a;g.fillStyle=G;g.fillRect(0,0,1920,1080);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
// zameen ki pattiyan: har patti apni doori ke hisaab se
const zameenBichao=(g,C,l,M)=>{const Wd=l.V[2];poora(g);const h=4;for(let y=664;y<1140;y+=h){const [s,x,y0]=nap(C,GEH(Math.max(y,684))),Y=y0+y*s,s2=nap(C,GEH(Math.max(y+h,684))),Hh=s2[2]+(y+h)*s2[0]-Y;if(Y>1080||Y+Hh<0)continue;g.drawImage(l.b,0,(y-l.V[1])*M,Wd*M,h*M,x+l.V[0]*s,Y,Wd*s,y+h>=1140?Math.max(Hh+.8,1082-Y):Hh+.8)}};
const saafPump=()=>{let s=pump3();const i=s.indexOf('<path d="M22,-34 L28,4'),j=s.indexOf('</g>',i);return i<0?s:s.slice(0,i)+s.slice(j)};

// ================= 1. AANGAN, saamne se =================
const SEAT={dadi:[330,1000,.98],maa:[600,905,.92],guddu:[880,862,.8],meenu:[1135,866,.85],babuji:[1455,985,.98]};
SET.aangan={kinare:[-56,1976],aag:AAG,disha:1,seat:SEAT,L:null,
 async banao(){if(this.L)return;const M=1.25,V0=[-60,-60,2040,1200],koh=[-240,-200,2400,1100],Q=this.L={},lay=async(k,s,p,V=V0,m=M)=>Q[k]=await chitra(s,V,m,p);const old=pump3,A=aanganParat({});
  await lay('door',A.door,.06);await lay('deewar',DB()+A.deewar,.306);await lay('zameen',A.zameen,1);await lay('andhera',R(-300,-300,2700,1000,'#3d5265','filter="url(#b16)" opacity=".55"'),.306,[-280,-280,2660,1100],.5);
  await lay('dhund',A.dhund,.34,koh,.7);await lay('ped',DB()+A.ped,.485);await lay('dhund2',A.dhund2,.42,koh,.7);await lay('cheezein',DB()+TR(1500,772,.86,saafPump())+TR(690,806,.86,tulsi3()),.5);await lay('baalti',TR(1592,800,.95,baalti3()),.56,[1530,680,130,140],2);
  await lay('dhund3',A.dhund3,.52,[-240,380,2400,500],.7);await lay('ghar',DB()+A.ghar,.55);
  await lay('halo',aagHalo(AAG.x,AAG.y,.8),1,V0,.5);await lay('chamak',aagHalo(AAG.x,AAG.y,.35),1,V0,.5);await lay('aage',aagAage(AAG.x,AAG.y,.75),1,V0,.5);await lay('koh',kohra(21,{y:600,h:520,o:.36,c:[.62,.7,.77]}),1.25,[-240,560,2400,600],.7);
  await lay('dh',dhuaan3(AAG.x-20,AAG.y-230,1,.4),1,[300,100,1000,800],1);await lay('patte',BL('<rect x="-560" y="-140" width="760" height="560" fill="none"/>'+patta(41,64),'b4'),1.9,[-560,-140,760,560],1);
  Q.koiK=kohraKat(await chitra(kohra(44,{y:470,h:380,o:.75,c:[.6,.69,.77],x:900,w:800}),[900,460,800,400],.7,.36),[[0,0],[.28,1],[.62,1],[1,0]]);
  await lay('koi',aakriti(1266,722,.36,578,babujiK({jhola:false}),1),.34,[1120,420,300,330],2);
  Q.ft=[];for(let i=1;i<=10;i++)Q.ft.push(await chitra(DB()+TR(1270,704,1,faatak3({khula:i/10*.9})),[1060,320,420,400],1.8,.306));Q.g0=await chitra(DB()+TR(1270,704,1,faatak3({khula:0,kundi:false})),[1060,320,420,400],1.8,.306);
  KINARA??=await VIG();await aagLao()},
 async peeche(g,C,t,door){const Q=this.L,W=baha(t),J=jhonka(t),RO=roshni(t)/.89,din=kf(DU.din,t,0);poora(g);g.fillStyle='#5a7084';g.fillRect(0,0,1920,1080);
  rakh(g,C,Q.door);rakh(g,C,Q.deewar);const fi=Math.round(clamp(kf(DU.gate,t,0))*10);const hil=kf(DU.hil,t,0),hx=hil*2.2*Math.sin(t*71);if(fi)rakh(g,C,Q.ft[fi-1]);else if(DU.kundiNahi&&t<DU.kundiNahi)rakh(g,C,Q.g0,{x:hx});else if(hil)rakh(g,C,Q.g0,{x:hx});
  zameenBichao(g,C,Q.zameen,1.25);rakh(g,C,Q.andhera,{m:'multiply'});rakh(g,C,Q.dhund,{o:1-.6*kf(DU.saafKohra,t,0),x:140-bahav(t,60)*9-W*60});rakh(g,C,Q.ped);rakh(g,C,Q.dhund2,{o:1-.7*kf(DU.saafKohra,t,0),x:140-bahav(t,60)*6-W*45});
  const ko=kf(DU.koi,t,0);if(ko>0)rakh(g,C,Q.koi,{o:ko*.92});const kk=Math.max(ko,kf(DU.gateKohra,t,0));if(kk>0)rakh(g,C,Q.koiK,{o:Math.min(1,kk*.7),x:-bahav(t,40)*3-W*20+30});
  await door(0,.5);rakh(g,C,Q.cheezein);rakh(g,C,Q.baalti,{o:kf(DU.baalti,t,1)});
  poora(g);g.globalCompositeOperation='color';g.globalAlpha=.58*(1-.6*din);g.fillStyle='#5f7d9c';g.fillRect(0,0,1920,1080);g.globalAlpha=1;
  {const [s,x,y]=nap(C,1),G=g.createRadialGradient(x+930*s,y+900*s,0,x+930*s,y+900*s,1300*s),n=[['#e8cfae',0],['#b3aca8',.22],['#8797a8',.6],['#6c7f94',1]],d=['#dfe4e4','#d6dde0','#c3ced6','#a9b8c4'];n.forEach(([c,k],i)=>G.addColorStop(k,mixc(c,d[i],din)));g.globalCompositeOperation='multiply';g.fillStyle=G;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='source-over'}
  rakh(g,C,Q.dhund3,{o:1-.55*kf(DU.saafKohra,t,0),x:150-bahav(t,60)*12-W*70});rakh(g,C,Q.ghar);if(RO<.9&&!din)mult(g,'#8496b2',(.9-RO)*.42);
  const h=Math.min(1,RO)*(1-din);rakh(g,C,Q.halo,{m:'screen',o:Math.max(din?0:.04,h)*(lau(t)>.02?1:0)});rakh(g,C,Q.chamak,{m:'screen',o:jhilmil(t)*h})},
 aagLagao(g,C,t){aagJalao(g,C,t,{x:AAG.x,y:AAG.y});const J=jhonka(t),Q=this.L,k=lau(t);if(k>.02)rakh(g,C,Q.dh,{o:Math.min(1,.7+.3*Math.sin(t*1.3)+J*.4)*Math.min(1,k+.3),x:-8*Math.sin(t)-J*70,y:J*60});chingari(g,C,t,AAG)},
 aage(g,C,t){const Q=this.L,W=baha(t),J=jhonka(t),RO=roshni(t)/.89,din=kf(DU.din,t,0);if(lau(t)>.02)rakh(g,C,Q.aage,{m:'screen',o:(.6+.4*jhilmil(t))*Math.min(1,RO)*(1-din)});rakh(g,C,Q.koh,{x:120-bahav(t,50)*15-W*40,o:kf(DU.aageKohra,t,1)});
  if(!DU.pattaNahi){const [s,x,y]=nap(C,1.9);g.setTransform(s,0,0,s,x+1905*s,y+150*s);g.rotate((1.6*Math.sin(t*1.2)+.8*Math.sin(t*2.7)+J*(6+1.6*Math.sin(t*17)))*Math.PI/180);g.drawImage(Q.patte.b,...Q.patte.V)}poora(g)}};

// ================= 2. MAIN GATE SE ANDAR =================
const SEATG={babuji:[520,838,.74],dadi:[1385,842,.74],meenu:[655,1000,.95],guddu:[985,1035,.93],maa:[1310,1010,.99]};
const AAGG={x:880,y:905};
SET.gateSe={kinare:[-56,1976],aag:AAGG,disha:-1,seat:SEATG,L:null,
 async banao(){if(this.L)return;const M=1.1,V0=[-60,-60,2040,1200],koh=[-240,-200,2400,1100],Q=this.L={},lay=async(k,s,p,V=V0,m=M)=>Q[k]=await chitra(s,V,m,p);const A=aanganParat({}),fl=s=>`<g transform="translate(1920,0) scale(-1,1)">${s}</g>`,id='gs'+(++uid);
  // saamne ki deewar (jahan camera 1 hota hai), kohre mein; bichkul saadi
  const Wd='M-120,560 C200,548 700,566 1100,554 C1500,546 1800,560 2040,552 V700 H-120Z';
  await lay('door',fl(A.door),.06);await lay('deewar',DB()+BL(P(Wd,'url(#mud3)')+P('M-120,554 C300,544 800,562 1200,548 C1600,540 1900,556 2040,546 V562 H-120Z','#D8B07C'),'layer'),.3);await lay('zameen',fl(A.zameen),1);await lay('andhera',R(-300,-300,2700,1000,'#3d5265','filter="url(#b16)" opacity=".6"'),.306,[-280,-280,2660,1100],.5);
  await lay('dhund',A.dhund,.34,koh,.7);await lay('ped',DB()+BL(E(300,770,230,26,'#10161c','opacity=".5"'),'b8')+TR(300,764,.92,aamBinaPhal()),.45);await lay('dhund2',A.dhund2,.42,koh,.7);await lay('dhund3',kohra(15,{y:400,h:460,o:.72,c:[.55,.65,.74]}),.52,[-240,380,2400,500],.7);
  await lay('ghar',`<g transform="translate(1990,-30) scale(-1,1)">${DB()+A.ghar}</g>`,.5);
  await lay('halo',aagHalo(AAGG.x,AAGG.y,.8),.8,V0,.5);await lay('aage',aagAage(AAGG.x,AAGG.y,.7),.8,V0,.5);await lay('koh',kohra(22,{y:640,h:480,o:.34,c:[.62,.7,.77]}),1.25,[-240,560,2400,600],.7);await lay('dh',`<g transform="translate(${AAGG.x*2},0) scale(-1,1)">${dhuaan3(AAGG.x-20,AAGG.y-190,.85,.4)}</g>`,.8,[500,100,1000,800],1);
  // sabse paas: main gate ki chaukhat, andheri aur dhundhli
  await lay('khamba',BL(P('M-420,-300 H-40 C-20,200 -50,700 -30,1400 H-420Z','#0d151d')+P('M-60,-300 H-30 C-12,200 -42,700 -22,1400 H-56 C-70,700 -44,200 -60,-300Z','#3a4c5c','opacity=".7"')+P('M1960,-300 H2340 V1400 H1950 C1970,700 1940,200 1960,-300Z','#0d151d')+P('M1954,-300 H1974 C1956,200 1984,700 1966,1400 H1946 C1966,700 1938,200 1954,-300Z','#33434f','opacity=".6"')+R(-420,-420,2760,380,'#0d151d'),'b8'),1.35,[-420,-420,2760,1840],.5);
  KINARA??=await VIG();await aagLao()},
 async peeche(g,C,t,door){const Q=this.L,W=baha(t),RO=roshni(t)/.89;poora(g);g.fillStyle='#5a7084';g.fillRect(0,0,1920,1080);rakh(g,C,Q.door);rakh(g,C,Q.deewar);zameenBichao(g,C,Q.zameen,1.1);rakh(g,C,Q.andhera,{m:'multiply'});rakh(g,C,Q.dhund,{o:1-.6*kf(DU.saafKohra,t,0),x:bahav(t,60)*9-100+W*60});rakh(g,C,Q.ped);rakh(g,C,Q.dhund2,{o:1-.7*kf(DU.saafKohra,t,0),x:bahav(t,60)*6-100+W*40});await door(0,.5);
  poora(g);g.globalCompositeOperation='color';g.globalAlpha=.58;g.fillStyle='#5f7d9c';g.fillRect(0,0,1920,1080);g.globalAlpha=1;{const [s,x,y]=nap(C,.8),G=g.createRadialGradient(x+AAGG.x*s,y+840*s,0,x+AAGG.x*s,y+840*s,1250*s);[[0,'#e8cfae'],[.22,'#b3aca8'],[.6,'#8797a8'],[1,'#6c7f94']].forEach(a=>G.addColorStop(...a));g.globalCompositeOperation='multiply';g.fillStyle=G;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='source-over'}
  rakh(g,C,Q.dhund3,{o:1-.55*kf(DU.saafKohra,t,0),x:bahav(t,60)*10-120+W*60});rakh(g,C,Q.ghar);if(RO<.9)mult(g,'#8496b2',(.9-RO)*.42);rakh(g,C,Q.halo,{m:'screen',o:Math.min(1,RO)*(.8+.2*jhilmil(t))*(lau(t)>.02?1:0)})},
 aagLagao(g,C,t){aagJalao(g,C,t,{x:AAGG.x,y:AAGG.y,s:.88,p:.81,disha:-1});const J=jhonka(t),k=lau(t);if(k>.02)rakh(g,C,this.L.dh,{o:Math.min(1,.7+.3*Math.sin(t*1.3))*Math.min(1,k+.3),x:8*Math.sin(t)+J*70,y:J*50});chingari(g,C,t,{x:AAGG.x,y:AAGG.y,p:.81,disha:-1})},
 aage(g,C,t){const Q=this.L,RO=roshni(t)/.89;if(lau(t)>.02)rakh(g,C,Q.aage,{m:'screen',o:(.6+.4*jhilmil(t))*Math.min(1,RO)});rakh(g,C,Q.koh,{x:bahav(t,50)*14-100+baha(t)*40});if(DU.khambaNahi!==true)rakh(g,C,Q.khamba)}};
// ================= DOOR SE GHAR (Scene 2) =================
SET.gaon={L:null,seat:{},async banao(){if(this.L)return;const Q=this.L={},V=[-240,-160,2400,1400],id='gn'+(++uid);seed3=314;
  const ped=(x,y,s,c,o=1)=>`<g transform="translate(${x},${y}) scale(${s})" opacity="${o}">`+P('M-12,6 C-6,-90 -16,-180 -8,-260 L10,-260 C6,-180 14,-90 16,6Z',c)+[[-90,-290,86,56],[70,-300,90,62],[0,-360,110,72],[-120,-240,56,40],[126,-248,60,42],[20,-250,90,50]].map(a=>E(...a,c)).join('')+'</g>';
  Q.sky=await chitra(lg(id,[[0,'#33475a'],[.45,'#58708a'],[.7,'#7b92a5'],[1,'#8ea3b2']])+R(-240,-160,2400,1400,`url(#${id})`)+rg(id+'m',1500,190,330,[[0,'#eef6fa',.5],[.12,'#d5e6f0',.32],[1,'#b0c8d8',0]])+R(1000,-160,1160,800,`url(#${id}m)`),V,.6,.03);
  Q.door=await chitra(BL([[-60,640,.9],[190,650,1.1],[480,636,.8],[1480,640,1],[1750,652,1.25],[2010,640,.9]].map(a=>ped(...a,'#5a7186')).join('')+R(-240,600,2400,60,'#5a7186'),'b8'),V,.6,.12);
  Q.koh1=await chitra(kohra(51,{y:300,h:560,o:.95}),V,.5,.16);
  const kh=(x,y,w,h)=>P(`M${x},${y} C${x-14},${y-h*.5} ${x+w*.2},${y-h} ${x+w*.5},${y-h} C${x+w*.8},${y-h} ${x+w+14},${y-h*.5} ${x+w},${y}Z`,'#22303d');
  // ghar aur chaardiwari: chhoti, andheri; andar aag ka ujala
  Q.ghar=await chitra(BL(ped(1330,676,.86,'#2b3b4a')+ped(700,684,.78,'#30414f'),'b2')+BL(P('M700,690 V600 H930 V690Z','#2a2521')+P('M672,606 L716,540 L914,546 L956,610Z','#33231d')+[0,1,2].map(r=>L(`M${690+r*8},${594-r*17} L${946-r*12},${598-r*17}`,'#4a3228',3,'opacity=".8"')).join('')+R(800,630,38,60,'#ffb865')+R(730,628,34,28,'#e89a48')+P('M640,652 C800,644 1100,650 1420,646 V700 H640Z','#4a3c30')+P('M636,646 C800,638 1100,644 1424,640 V654 H636Z','#6b5846')+R(1246,628,70,74,'#2a2019')+P('M1236,622 H1326 V634 H1236Z','#3b2c20')+L('M1281,634 V700','#120d0a',3),'b0')+BL(P('M-240,694 C300,684 900,700 1500,690 C1800,686 2000,696 2160,690 V1240 H-240Z','#3c4a55'),'b2'),V,1.1,.3);
  Q.ujala=await chitra(BL(E(1030,640,170,70,'#ff9a3c','opacity=".85"')+E(1030,650,60,34,'#ffe0a0'),'b16')+BL(E(1030,610,420,190,'#ff8a30','opacity=".32"'),'b40'),V,.5,.3);
  Q.dhuan=await chitra(dhuaan3(1030,560,.62,.5),V,.6,.3);Q.koh2=await chitra(kohra(52,{y:480,h:460,o:.9,c:[.6,.69,.77]}),V,.5,.36);
  const khet=(y,n,h,c1,c2,w)=>[...Array(n)].map(()=>{const x=rr(-240,2160),k=rr(-24,14),l=h*rr(.6,1.2);return P(quad([x,y+rr(-6,10)],[x+k*.5,y-l*.6],[x+k*1.6,y-l],w,true),rnd()>.5?c1:c2)}).join('');
  Q.khet=await chitra(BL(P('M-240,790 C300,776 900,800 1500,784 C1800,780 2000,790 2160,782 V1240 H-240Z','#2c3a42')+khet(800,420,34,'#3d5148','#51645a',4),'b0'),V,1,.55);Q.koh3=await chitra(kohra(53,{y:640,h:420,o:.8,c:[.58,.67,.75]}),V,.5,.7);
  Q.ghaas=await chitra(BL(P('M-240,1010 C300,990 900,1020 1500,1000 C1800,994 2000,1006 2160,996 V1240 H-240Z','#121c24')+khet(1030,360,190,'#121c24','#1c2a33',9),'b2'),V,.8,1.15);KINARA??=await VIG();this.aag={x:1030,y:660}},
 async peeche(g,C,t){const Q=this.L;poora(g);g.fillStyle='#58708a';g.fillRect(0,0,1920,1080);rakh(g,C,Q.sky);rakh(g,C,Q.door);rakh(g,C,Q.koh1,{x:-bahav(t,60)*7});rakh(g,C,Q.ghar);rakh(g,C,Q.ujala,{m:'screen',o:.72+.28*jhilmil(t)});rakh(g,C,Q.dhuan,{x:-6*Math.sin(t*.7)});rakh(g,C,Q.koh2,{x:-bahav(t,60)*12+80});rakh(g,C,Q.khet);rakh(g,C,Q.koh3,{x:-bahav(t,60)*18+120});rakh(g,C,Q.ujala,{m:'screen',o:.3+.15*jhilmil(t)});rakh(g,C,Q.ghaas)}};
