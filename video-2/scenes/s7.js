// Scene 7: didi ki baat. Sir jode hue, apni jagah par. Peeche Babuji dhundhle: nazar unhi par jaaye, Meenu ki gayab bhaap par nahi.
kahani(7,{lead:1.2,tail:2.2,gaps:{1:.8,2:.6,3:.6,4:.8,5:.5,6:.8,7:.4}},S=>{const A=S.at,E=S.end;
 const GJ=[928,866,.82],MJ=[1126,870,.86],jg=[[0,[5,14,2]]],jm=[[0,[-5,-16,2]]];
 const g={jagah:GJ,haath:'neeche',jhuk:jg,nazar:[[0,'meenu'],[A(3,0)+.4,'babuji'],[A(4),'babuji'],[A(4,2),'neeche'],[A(5)-.1,'meenu'],[A(8)+1.6,'babuji']],ex:'scared',bhaapZor:.8},m={jagah:MJ,haath:'shawl',jhuk:jm,bhaap:false,ex:[[0,'normal'],[A(3)-.2,'stern'],[A(8)-.1,'normal']],nazar:[[0,'aag'],[A(2)-.1,'guddu'],[A(3)+.1,'babuji'],[A(3,1)+.3,'guddu'],[A(6,1),'babuji'],[A(6,2),'guddu'],[A(8,1),'babuji'],[A(8,2),'guddu']]};
 const log={dadi:{ex:'stern',nazar:'aag'},maa:{haath:'shawl',nazar:'aag'},guddu:g,meenu:m,babuji:{shawl:true,jhola:true,haath:'jhola',ex:'stone',palak:false,sthir:.7,mu:[-196,14],nazar:[[0,'aag'],[A(4,1),'guddu'],[A(5),'aag']]}};
 // do chehre paas se, peeche Babuji dhundhle. nakli Meenu ki bhaap nahi, isliye dhyan peeche
 const paas=(z0,z1,xg=560,xm=1390)=>async(gg,t,T,sh)=>{const L=sh.L2??={bg:await dhundhla(CAM(1470,700,.98,2.35,{sx:965,sy:380,D:60}),sh.a,S,{k:7,log:{babuji:{...log.babuji}}}),
   g:paatra(S,'guddu',{...g,pose:'khade',jagah:[xg,2090,3.5],nazar:g.nazar.map(([k,v])=>[k,v==='meenu'?[7,1,1.6,2,0]:v==='babuji'?[6,-3,1.2,2,-1]:v==='neeche'?[2,8,0,0,4]:[2,6,0,0,2]]),jhuk:[6,10,4],kram:1,light:{x:60,y:420,z:240}}),
   m:paatra(S,'meenu',{...m,pose:'khade',jagah:[xm,2150,3.5],nazar:m.nazar.map(([k,v])=>[k,v==='guddu'?[-8,1,-1.6,-2,0]:v==='babuji'?[4,-4,.8,2,-1]:[-2,6,0,0,2]]),jhuk:[-7,-10,4],light:{x:-120,y:420,z:240}})};const u=clamp(t/(sh.b-sh.a)),Z=bich(z0,z1,u*.35+.65*ss(0,1,u));bichhao(gg,L.bg,t,{z:1.06+.012*t});
   const C={...C0,Z,cx:960,cy:540};await paatraDikhao(gg,T,[L.m,L.g],{x:960,y:1300},C)};
 return {du:{aag:[[0,.62],[E(8),.54,8]],hawaKam:.05},log,
 shots:[
  [0,{cam:RAH([[0,CAM(1080,690,.85,1.45,{sy:560,D:0})],[.5,BICH(['guddu','meenu'],2.0,{x:40,sy:560,D:10}),1.6]])}],
  [A(2)-.35,{draw:paas(1,1.05)}],
  [A(3,1)-.25,{cam:JAO(BICH(['meenu','babuji'],1.9,{sy:530,D:30}),MUKH('babuji',2.9,{sx:980,sy:550,D:60}))}],
  [A(4)-.35,{cam:DHEERE(MUKH([GJ[0],GJ[1]-316*.82+28,GEH(866)],2.8,{sx:940,sy:570}),.06)}],
  [A(4,2)-.25,{cam:JAO(BICH(['guddu','babuji'],1.5,{x:30,sy:550,D:10}),BICH(['guddu','babuji'],1.62,{x:40,sy:550,D:30}))}],
  [A(5)-.3,{draw:paas(1.02,1.05)}],
  [A(6)-.3,{cam:JAO(CAM(1050,650,.87,2.1,{sx:930,sy:550,D:0}),CAM(1050,640,.87,2.3,{sx:940,sy:550,D:16}))}],
  [A(6,2)-.25,{set:'gateSe',log:{dadi:{},maa:{pose:'peeth'},guddu:{pose:'peeth',jagah:[930,1035,.93],jhuk:[-4,-8,0]},meenu:{pose:'peeth',jagah:[725,1010,.95],jhuk:[5,10,0]},babuji:{nazar:'aag',bhaap:false}},cam:JAO(CAM(760,760,.8,1.35,{sx:900,sy:560,D:-30}),CAM(620,740,.75,1.75,{sx:900,sy:540,D:-10}))}],
  [A(7)-.3,{draw:paas(1.03,1.05)}],
  [A(8,1)-.35,{cam:JAO(CAM(1200,670,.88,1.7,{sx:960,sy:550,D:10}),CAM(1230,665,.88,1.8,{sx:960,sy:550,D:24}))}],
  [A(8,2)-.25,{cam:DHEERE(MUKH('babuji',2.5,{sx:980,sy:550,D:60}),.05)}],
  [A(8,3)-.2,{draw:paas(1.2,1.28,510,1370)}]
 ]}});
