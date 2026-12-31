// Scene 4: upley. Asli Meenu laltein lekar jaati hai (bhaap saaf). Lautti hai: upley, laltein nahi, bhaap nahi. Koi zoom nahi.
const RUKI=[1290,800],RUKCAM=()=>CAM(1290,640,.52,1.62,{sx:1000,sy:545,D:46});
kahani(4,{lead:2.1,tail:3.4,gaps:{1:.5,2:.55,3:.8,4:3.9,5:1.1,6:1.2}},S=>{const A=S.at,E=S.end,jaa=E(3)+.35,gum=A(4,2)+1.1,k3=E(4)+.35,aai=A(5)-.2,ruki=E(5)+.2,muskaan=A(7)+.25,chale=A(7,1)-.35,baithi=E(7)-.55;
 const log={dadi:{nazar:[[0,'aag'],[A(3),'meenu'],[jaa+1,'gate'],[k3+1,'aag'],[ruki,'gate'],[baithi,'meenu'],[baithi+1.6,'aag']],ex:[[0,'normal'],[jaa,'stern'],[ruki,'stern']]},
  maa:{haath:'shawl',nazar:[[0,'gate'],[A(1,1),'aag'],[A(2)-.1,'meenu'],[E(3),'meenu'],[jaa+1,'gate'],[k3+1,'aag'],[ruki,'gate'],[baithi,'aag']]},
  guddu:{nazar:[[0,'gate'],[A(1,1),'aag'],[A(2),'maa'],[A(3),'meenu'],[jaa+1,'gate'],[ruki,'gate'],[A(6,1),'gate'],[baithi,'meenu']],ex:[[0,'sad'],[A(3)+.3,'normal'],[A(4,2),'scared'],[ruki,'normal']]},meenu:{nazar:[[0,'aag'],[A(2)+.2,'maa'],[A(3),'guddu']]}};
 const dhuna={bhaap:false};
 const jati={pose:'peethKhade',laltein:'jali',jagah:[[jaa,1165,890],[jaa+.01,1165,890],[gum+1.0,1272,738,.36,99]],dikhe:[[0,1],[gum-.5,0,1.3]],roshni:.8};
 const lalZ=(g,C,T)=>laltenRakhi(g,C,T,1246,853),uth=A(3)+.12,pak=uth+.46; // laltein uske bagal mein rakhi hai, uthte hue haath mein aati hai
 const lampAt=(t,M)=>M.meenu;
 return {k:{jaa,gum,k3,aai,ruki,baithi},du:{aag:[[0,.36],[A(4),.3,3],[k3,.26,2],[E(7)+.1,.62,1.6]],hawaKam:[[0,.12],[jaa,.2,1],[baithi,.12,1]],hawa:[[A(1)+.8,.7,2.6],[k3+.6,.7,2.4]],gate:[[0,0],[jaa+.4,.92,1.3]],gateKohra:[[0,.3],[jaa+.6,1,1.4]],aageKohra:[[0,1.2],[jaa,1.7,3]],chingari:[[E(7)+.15,.9]]},log,
 parda:[[0,0,.45,1.1]],
 shots:[
  [0,{upar:lalZ,cam:JAO(CAM(980,690,.85,1.18,{sy:560,D:-20}),CAM(1230,740,.9,1.5,{sy:560,D:50}))}],
  [A(1,1)-.25,{upar:lalZ,cam:JAO(CAM(930,800,1,1.62,{sy:600,D:30}),CAM(930,790,1,1.5,{sy:600,D:0}))}],
  [A(2)-.3,{upar:lalZ,cam:DHEERE(BICH(['maa','guddu'],1.85,{sy:540,D:-20}),.05)}],
  [A(3)-.35,{log:{dadi:{},maa:{},guddu:{},meenu:{pose:[[0,'baithe'],[uth,'khade']],haath:'taap',kapde:[[0,{}],[pak,{laltein:'jali'}]],jagah:[...SEAT.meenu],nazar:'guddu',ex:'normal'}},cam:JAO(CAM(1090,730,.9,1.85,{sy:540,D:10}),CAM(1080,640,.9,1.68,{sy:520,D:20})),upar:(g,C,T,S,M)=>T<pak?laltenRakhi(g,C,T,1246,853):lalUjala(g,C,M.meenu,T,.8)}],
  [jaa,{set:'gateSe',log:{dadi:{},guddu:{},maa:{pose:'peeth'},meenu:{pose:'khade',laltein:'jali',jagah:[[jaa,655,985,.95],[jaa+.01,655,985,.95],[jaa+2.95,745,1165,1.2,2.9]],nazar:'cam',ex:'scared',kram:2000,bhaap:[jaa+.15,jaa+1.05,jaa+1.95]}},cam:JAO(CAM(880,740,.8,1.12,{sy:560,D:-20}),CAM(880,740,.8,1.18,{sy:560,D:10})),upar:(g,C,T,S,M)=>lalUjala(g,C,M.meenu,T,.8)}],
  [A(4)+.95,{log:{meenu:{...jati,jagah:[[0,1180,860],[A(4)+1,1180,860],[gum+1.0,1272,738,undefined,gum-A(4)]]}},cam:JAO(CAM(1240,660,.5,1.82,{sx:980,sy:540,D:46}),RUKCAM()),beech:null,upar:(g,C,T,S,M)=>{const m=M.meenu,o=1-naram(T,gum-.3,gum+1.1);if(o>0){const X=m?m.x:1272,Y=m?m.y:640,s=m?m.s:.36;gol(g,C,m?m.p:.42,X+60*s,Y+300*s,(300-150*naram(T,A(4)+1,gum))*Math.max(.5,s),[[0,'rgba(255,206,120,.9)'],[.12,'rgba(255,168,72,.5)'],[.5,'rgba(255,128,48,.16)'],[1,'rgba(255,120,40,0)']],'screen',o)}}}],
  [aai,{log:{meenu:{...dhuna,pose:'khade',uple:true,jagah:[[0,1274,742],[aai+.2,1274,742],[ruki,RUKI[0],RUKI[1],undefined,ruki-aai-.2]],dikhe:[[0,0],[aai+.1,1,1.4]],nazar:[[0,'neeche'],[ruki,'aag']],ex:'scared'},},cam:RUKA(RUKCAM())}],
  [A(6)-.3,{log:{dadi:{},maa:{},guddu:{},meenu:null},cam:DHEERE(MUKH('guddu',2.35,{sx:900,sy:560,D:20}),.05)}],
  [A(6,2)-.25,{set:'gateSe',log:{dadi:{nazar:'cam'},guddu:{nazar:'cam'},maa:{pose:'peeth'},meenu:{...dhuna,pose:'peethKhade',jagah:[1240,1240,1.5],p:1.4,kram:3000,roshni:.1,chhaya:false}},cam:DHEERE(CAM(900,740,.8,1.1,{sx:840,sy:560}),.05)}],
  [A(7)-.3,{log:{meenu:{...dhuna,pose:'khade',uple:true,jagah:[...RUKI],nazar:'guddu',ex:[[0,'scared'],[muskaan,'normal']]}},cam:RUKA(CAM(1290,650,.52,3.0,{sx:960,sy:500,D:46}))}],
  [chale+.15,{log:{dadi:{},maa:{nazar:[[0,'meenu']]},guddu:{},meenu:{...dhuna,kapde:[[0,{uple:true}],[baithi-.12,{uple:false}]],pose:[[0,'khade'],[baithi,'baithe']],jagah:[[0,...RUKI,.607],[chale,...RUKI,.607],[baithi-.42,...SEAT.meenu,baithi-chale-.45]],ex:'normal',nazar:'guddu'}},cam:JAO(CAM(1080,690,.8,1.45,{sy:560,D:30}),CAM(1010,690,.85,1.5,{sy:560,D:0})),upar:async(g,C,T,S,M,L)=>{L.dh??=await cheez(upleDheri(3),[-90,-80,180,110],2.4,[-240,20,380]);const u=naram(T,baithi-.14,baithi+.28);if(u>0)zameenPar(g,C,L.dh,T,bich(1130,1016,u),bich(812,918,u*u),.98,{p:GEH(900)})}}],
  [E(7)+.05,{log:{dadi:{},maa:{},guddu:{nazar:[[0,'neeche'],[E(7)+1.7,'aag']],kapde:[[0,{haath:'taap'}],[E(7)+.2,{haath:'neeche'}],[E(7)+2.1,{haath:'taap'}]]},meenu:{...dhuna,nazar:[[0,'aag']],ex:'normal'}},cam:JAO(CAM(900,700,.85,1.28,{sy:560,D:-20}),CAM(960,690,.85,1.36,{sy:560,D:30})),upar:async(g,C,T,S,M,L)=>{const t0=E(7)+.2;L.dh??=await cheez(upleDheri(3),[-90,-80,180,110],2.4,[-240,20,380]);L.dh2??=await cheez(upleDheri(1),[-90,-80,180,110],2.4,[-240,20,380]);L.do??=await cheez(upleDheri(2),[-90,-80,180,110],2.4,[-240,20,380]);const pk=t0+.5,ch=t0+1.25;zameenPar(g,C,T<pk?L.dh:L.dh2,T,1016,918,.98,{p:GEH(900)});
    // Guddu dher se do upley uthakar aag par rakhta hai
    if(T>t0&&T<t0+1.95){const G=[930,790],a=naram(T,t0,pk),b=naram(T,pk+.05,ch),c=naram(T,ch+.12,t0+1.95);let P=[bich(G[0],1004,a),bich(G[1],900,a)];P=[bich(P[0],946,b),bich(P[1],902,b)-44*Math.sin(Math.PI*b)];P=[bich(P[0],G[0],c),bich(P[1],G[1],c)];await baazuTak(g,C,T,M,'guddu',1,P,{cheez:T>=pk&&T<ch+.1?(g,r)=>{g.translate(0,14);g.scale(1.1,1.1);chhaap(g,L.do,r)}:null})}
    if(T>=ch+.1){const v=clamp((T-ch-.1)/1.4);if(v<1)zameenPar(g,C,L.do,T,944,936,.95,{o:1-v,p:1})}}}]
 ]}});
