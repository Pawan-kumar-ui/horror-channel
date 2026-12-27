// Scene 1: hook. Wahi raat jo Scene 6 hai. Paanchon ka saaf saamne wala shot yahan nahi. Music nahi.
kahani(1,{lead:1.6,tail:4.2,gaps:{1:.3,2:.5,3:.6,4:.9}},S=>{const A=S.at,E=S.end,g=[1,2,3,4].map(k=>A(2,k)),t3=A(3)-.25,t4=A(4)-.3,t5=A(5)-.4,tt=E(5)+.9;
 const sab={dadi:{ex:'stern',nazar:'aag',bhaap:[A(1)+.4,A(1)+3.4,g[0]-.12]},maa:{nazar:'aag',bhaap:[A(1)+1.1,A(1)+4.2,g[1]-.12]},guddu:{nazar:[[0,'aag'],[g[0]-.5,'dadi'],[g[1]-.5,'maa'],[g[3]-.5,'meenu'],[t3+.2,'dadi'],[t3+.75,'maa'],[t3+1.35,'meenu'],[t3+2,'aag']],ex:[[0,'normal'],[t3,'scared']],bhaap:[A(1)+1.9,g[2]-.12,t3+.9]},
  meenu:{bhaap:false,nazar:'aag'},babuji:{shawl:true,jhola:true,ex:'stone',mu:[-168,24],bhaap:[A(1)+2.6,g[3]-.14,A(3,1)-.1],palak:false}};
 return {k:{g,t3,t4,t5,tt},du:{aag:.86,hawa:[[t4+.25,1.7,2.6]],chingari:[]},log:sab,end:tt+3.6,
 shots:[
  [0,{set:'gateSe',cam:JAO(CAM(880,760,.7,.98,{D:-60,dz:0,sy:600}),CAM(890,740,.7,1.16,{D:30,dz:.12,sy:590})),log:{dadi:{},maa:{pose:'peeth'},guddu:{pose:'peeth'},meenu:{pose:'peeth'},babuji:{}}}],
  [A(1,1)-.2,{cam:JAO(CAM(930,900,1,1.75,{sx:1150,sy:760,D:60}),CAM(700,760,.95,1.55,{sx:960,sy:560,D:-60}))}],
  [A(2)-.35,{cam:u=>{const T=A(2)-.35+u*(t3-A(2)+.35),c=[MUKH('dadi',1.9,{sx:900,sy:520,D:-120}),MUKH('maa',1.9,{sx:930,sy:520,D:-40}),MUKH('guddu',2,{sx:820,sy:540,D:30})];const k1=naram(T,g[0]+.42,g[1]-.05),k2=naram(T,g[1]+.42,g[2]-.05),k3=naram(T,g[2]+.5,g[3]);let q=camBich(c[0],c[1],k1);q=camBich(q,c[2],k2);return camBich(q,MUKH('guddu',2,{sx:560,sy:540,D:50}),k3)}}],
  [t3,{cam:DHEERE(MUKH('guddu',2.7,{sy:560}),.07)}],
  [t4,{set:'gateSe',cam:JAO(CAM(880,760,.7,1.3,{sy:540}),CAM(880,752,.7,1.42,{sy:540})),log:{dadi:{nazar:'cam'},maa:{pose:'peeth'},guddu:{pose:'peeth'},meenu:{pose:'peeth'},babuji:{nazar:'cam'}}}],
  [t5,{cam:JAO(CAM(1240,600,.33,1.35,{sx:1000,sy:520,D:40}),CAM(1268,590,.33,2.35,{sx:960,sy:520,D:62})),log:[],du:{saafKohra:.8,hil:[[0,0],[t5+2.2,1,.05],[t5+2.45,0,.3]]}}],
  [tt,{sun:'kaala',lao:async()=>({}),saaf:true,draw:async(g,t,T,sh)=>{sh.F??=await dhuenAkshar('भाप');g.fillStyle='#05080d';g.fillRect(0,0,1920,1080);const a=ss(0,.35,t),u=clamp((t-1.5)/1.9);aksharDikhao(g,sh.F,u,a)}}]
 ]}});
