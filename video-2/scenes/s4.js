// Scene 4: upley. Asli Meenu laltein lekar jaati hai (bhaap saaf). Lautti hai: upley, laltein nahi, bhaap nahi. Koi zoom nahi.
const RUKI=[1290,800],RUKCAM=()=>CAM(1290,640,.52,1.62,{sx:1000,sy:545,D:46});
kahani(4,{lead:1.2,tail:3.4,gaps:{1:.5,2:.55,3:.8,4:3.9,5:1.1,6:1.2}},S=>{const A=S.at,E=S.end,jaa=E(3)+.35,gum=A(4,2)+1.1,k3=E(4)+.35,aai=A(5)-.2,ruki=E(5)+.2,muskaan=A(7)+.25,chale=A(7,1)-.35,baithi=E(7)-.55;
 const log={dadi:{nazar:[[0,'aag'],[A(3),'meenu'],[jaa+1,'gate'],[k3+1,'aag'],[ruki,'gate'],[baithi,'meenu'],[baithi+1.6,'aag']],ex:[[0,'normal'],[jaa,'stern'],[ruki,'stern']]},
  maa:{haath:'shawl',nazar:[[0,'gate'],[A(1,1),'aag'],[A(2)-.1,'meenu'],[E(3),'meenu'],[jaa+1,'gate'],[k3+1,'aag'],[ruki,'gate'],[baithi,'aag']]},
  guddu:{nazar:[[0,'gate'],[A(1,1),'aag'],[A(2),'maa'],[A(3),'meenu'],[jaa+1,'gate'],[ruki,'gate'],[A(6,1),'gate'],[baithi,'meenu']],ex:[[0,'sad'],[A(3)+.3,'normal'],[A(4,2),'scared'],[ruki,'normal']]},meenu:{nazar:[[0,'aag'],[A(2)+.2,'maa'],[A(3),'guddu']]}};
 const dhuna={bhaap:false};
 const jati={pose:'peethKhade',laltein:'jali',jagah:[[jaa,1165,890],[jaa+.01,1165,890],[gum+1.0,1272,738,.36,99]],dikhe:[[0,1],[gum-.5,0,1.3]],roshni:.8};
 const lampAt=(t,M)=>M.meenu;
 return {k:{jaa,gum,k3,aai,ruki,baithi},du:{aag:[[0,.36],[A(4),.3,3],[k3,.26,2],[E(7)+.1,.62,1.6]],hawaKam:[[0,.12],[jaa,.2,1],[baithi,.12,1]],hawa:[[A(1)+.8,.7,2.6],[k3+.6,.7,2.4]],gate:[[0,0],[jaa+.4,.92,1.3]],gateKohra:[[0,.3],[jaa+.6,1,1.4]],aageKohra:[[0,1.2],[jaa,1.7,3]],chingari:[[E(7)+.15,.9]]},log,
 shots:[
  [0,{cam:JAO(CAM(980,690,.85,1.18,{sy:560,D:-20}),CAM(1230,740,.9,1.5,{sy:560,D:50}))}],
  [A(1,1)-.25,{cam:JAO(CAM(930,800,1,1.62,{sy:600,D:30}),CAM(930,790,1,1.5,{sy:600,D:0}))}],
  [A(2)-.3,{cam:DHEERE(BICH(['maa','guddu'],1.85,{sy:540,D:-20}),.05)}],
  [A(3)-.35,{log:{dadi:{},maa:{},guddu:{},meenu:{pose:'khade',laltein:'jali',jagah:[1180,930,.8],nazar:'guddu',ex:'normal'}},cam:DHEERE(CAM(1090,690,.9,1.85,{sy:500,D:20}),.05),upar:(g,C,T,S,M)=>lalUjala(g,C,M.meenu,T,.8)}],
  [jaa,{set:'gateSe',log:{dadi:{},guddu:{},maa:{pose:'peeth'},meenu:{pose:'khade',laltein:'jali',jagah:[[jaa,790,880],[jaa+.01,790,880],[jaa+3,900,1120,1.12,2.95]],nazar:'cam',ex:'scared',kram:2000,bhaap:[jaa+.15,jaa+1.05,jaa+1.95]}},cam:JAO(CAM(880,740,.8,1.12,{sy:560,D:-20}),CAM(880,740,.8,1.18,{sy:560,D:10})),upar:(g,C,T,S,M)=>lalUjala(g,C,M.meenu,T,.8)}],
  [A(4)+.95,{log:{meenu:{...jati,jagah:[[0,1180,860],[A(4)+1,1180,860],[gum+1.0,1272,738,undefined,gum-A(4)]]}},cam:JAO(CAM(1240,660,.5,1.82,{sx:980,sy:540,D:46}),RUKCAM()),beech:null,upar:(g,C,T,S,M)=>{const m=M.meenu,o=1-naram(T,gum-.3,gum+1.1);if(o>0){const X=m?m.x:1272,Y=m?m.y:640,s=m?m.s:.36;gol(g,C,m?m.p:.42,X+60*s,Y+300*s,(300-150*naram(T,A(4)+1,gum))*Math.max(.5,s),[[0,'rgba(255,206,120,.9)'],[.12,'rgba(255,168,72,.5)'],[.5,'rgba(255,128,48,.16)'],[1,'rgba(255,120,40,0)']],'screen',o)}}}],
  [aai,{log:{meenu:{...dhuna,pose:'khade',uple:true,jagah:[[0,1274,742],[aai+.2,1274,742],[ruki,RUKI[0],RUKI[1],undefined,ruki-aai-.2]],dikhe:[[0,0],[aai+.1,1,1.4]],nazar:[[0,'neeche'],[ruki,'aag']],ex:'scared'},},cam:RUKA(RUKCAM())}],
  [A(6)-.3,{log:{dadi:{},maa:{},guddu:{},meenu:null},cam:DHEERE(MUKH('guddu',2.35,{sx:900,sy:560,D:20}),.05)}],
  [A(6,2)-.25,{set:'gateSe',log:{dadi:{nazar:'cam'},guddu:{nazar:'cam'},maa:{pose:'peeth'},meenu:{...dhuna,pose:'peethKhade',jagah:[1240,1240,1.5],p:1.4,kram:3000,roshni:.1,chhaya:false}},cam:DHEERE(CAM(900,740,.8,1.1,{sx:840,sy:560}),.05)}],
  [A(7)-.3,{log:{meenu:{...dhuna,pose:'khade',uple:true,jagah:[...RUKI],nazar:'guddu',ex:[[0,'scared'],[muskaan,'normal']]}},cam:RUKA(CAM(1290,650,.52,3.0,{sx:960,sy:500,D:46}))}],
  [chale+.15,{log:{dadi:{},maa:{nazar:[[0,'meenu']]},guddu:{},meenu:{...dhuna,uple:true,pose:[[0,'khade'],[baithi,'baithe']],jagah:[[0,...RUKI],[chale,...RUKI],[baithi-.02,1165,872,.85,baithi-chale-.05],[baithi,...SEAT.meenu,0,'kood']],ex:'normal',nazar:'guddu'}},cam:JAO(CAM(1080,690,.8,1.45,{sy:560,D:30}),CAM(1010,690,.85,1.5,{sy:560,D:0}))}],
  [E(7)+.05,{log:{dadi:{},maa:{},guddu:{},meenu:{...dhuna,nazar:[[0,'aag']],ex:'normal'}},cam:JAO(CAM(900,700,.85,1.28,{sy:560,D:-20}),CAM(960,690,.85,1.36,{sy:560,D:30})),upar:async(g,C,T,S,M,L)=>{const t0=E(7)+.05,u=naram(T,t0,t0+.55),v=T-t0-.55;if(v>.3)return;L.up??=await cheez(uple(0,0),[-60,-40,120,80],2.4,[240,60,380]);lagao(g,C,1);g.globalAlpha=clamp(1-v/.3);const x=bich(660,925,u),y=bich(850,958,u)-46*Math.sin(Math.PI*u);g.translate(x,y);g.scale(1.1,1.1);chhaap(g,L.up,roshni(T));g.globalAlpha=1}}]
 ]}});
