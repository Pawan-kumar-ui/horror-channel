// Scene 10: chhuk chhuk. Baahar halke kadam door jaate hain. Aag ulti jhukti hai: nakli Meenu ki taraf. Khula munh, 4 second, static.
const RUKI=[1290,800],RUKCAM=()=>CAM(1290,640,.52,1.62,{sx:1000,sy:545,D:46});
kahani(10,{lead:1.1,tail:3,gaps:{1:.7,2:.8,3:1.2,4:.7,5:.6,6:.9,7:2.6,8:2.2,9:.7,10:.8}},S=>{const A=S.at,E=S.end,yad={bhaap:false},purani=g=>yaad(g,.3),mk=E(7)+2.0;
 const GJ=[500,944,.86],MJ=[690,905,.92],w0=A(5)-.45;
 const log={dadi:{ex:'stern',nazar:[[0,'gate'],[A(4),'gate'],[A(5),'aag'],[A(7)-.1,'meenu']],bhaapZor:.8},maa:{haath:'shawl',jagah:MJ,ex:'scared',nazar:[[0,'gate'],[A(5),'aag'],[A(6),'dadi'],[A(7),'meenu']]},
  guddu:{jagah:GJ,haath:'neeche',ex:'scared',nazar:[[0,'meenu'],[A(6),'dadi'],[A(7),'meenu']]},meenu:{bhaap:false,ex:[[0,'normal'],[A(7)+.3,'scared'],[A(9)-.2,'normal']],nazar:[[0,'aag'],[A(7)+.2,'dadi'],[mk-.3,'cam'],[A(9),'dadi'],[A(10)+.4,'maa']],palak:false}};
 const Ms={...yad,pose:'khade',uple:true,jagah:RUKI,ex:'scared',nazar:'aag'};
 const paasM={log:{meenu:{sthir:1,muh:[[A(8,0)+.1,A(8,1),1],[A(8,1),A(9)-.35,2]],nazar:'cam',ex:'scared'}},du:{aageKohra:1.5}};
 return {k:{mk},du:{aag:[[0,.5],[A(5),.42,3]],ulta:[[0,0],[A(5)-.6,1,1.2]],jhola:0,gateKohra:.6,kundi:1,hil:0},log,
 parda:[[A(3)-.4,.4,0,.55,'bhaap']],
 shots:[
  [0,{log:{meenu:{pose:'peethKhade',laltein:'jali',jagah:[[0,1240,800],[.1,1240,800],[3.4,1272,740,undefined,3.3]],bhaap:false}},du:{gate:.92,gateKohra:1,ulta:0,jhola:null},cam:DHEERE(CAM(1250,660,.5,1.8,{sx:980,sy:540,D:46}),.05),upar:(g,C,T,S,M)=>lalUjala(g,C,M.meenu,T,.8),sabse:purani}],
  [A(1,1)-.25,{log:{meenu:Ms},du:{gate:.92,gateKohra:1,ulta:0,jhola:null},cam:DHEERE(RUKCAM(),.1),sabse:purani}],
  [A(2)-.3,{set:'gateSe',log:{dadi:{nazar:'cam'},guddu:{jagah:undefined,nazar:'cam',ex:'normal',muh:[[A(2,3),E(2),1]]},maa:{jagah:undefined,pose:'peeth'},meenu:{...yad,pose:'peethKhade',uple:true,jagah:[1240,1240,1.5],p:1.4,kram:3000,roshni:.1,chhaya:false}},du:{ulta:0,jhola:null},cam:DHEERE(CAM(900,740,.8,1.1,{sx:840,sy:560}),.06),sabse:purani}],
  [A(2,1)-.2,{log:{dadi:{ex:'stern',nazar:'guddu',muh:[[A(2,2),A(2,2)+.7,1]]}},du:{ulta:0,jhola:null,aag:.9},cam:DHEERE(MUKH('dadi',2.5,{sx:920,sy:560,D:-40}),.04),sabse:purani}],
  [A(2,3)-.25,{log:{maa:{jagah:SEAT.maa,ex:'normal'},guddu:{jagah:SEAT.guddu,ex:'normal',nazar:'gate',muh:[[A(2,4),A(2,4)+.35,1],[A(2,5),A(2,5)+.6,1]]}},du:{ulta:0,jhola:null},cam:DHEERE(MUKH('guddu',2.5,{sx:930,sy:560}),.05),sabse:purani}],
  [A(3)-.4,{set:'gatePaas',log:{guddu:{pose:'peethKhade',jagah:[945,1195,1.52],p:1,fog:0,bhaap:false},meenu:{pose:'khade',jagah:[1370,1235,1.72],p:1,fog:0,bhaap:false,nazar:[-8,1,-1.8,-3,0],ex:'normal',kram:1100,palak:false}},cam:JAO(CAM(960,650,1,1.35),CAM(960,650,1,1.12))}],
  [A(4)-.35,{cam:DHEERE(MUKH('dadi',2.5,{sx:920,sy:555,D:-50}),.05),log:{dadi:{}}}],
  [w0,{cam:JAO(CAM(850,690,.85,1.1,{sy:560,D:-30}),CAM(890,690,.85,1.16,{sy:560,D:20})),
    // Guddu gate se daud kar Dadi ke paas, nakli Meenu peeche peeche apni jagah par; Maa bhi baith jaati hai
    log:{dadi:{},maa:{pose:[[0,'khade'],[w0+1.0,'baithe']],jagah:[[0,655,922,.88],[w0+.36,...MJ,.34]]},guddu:{pose:[[0,'khade'],[w0+2.55,'baithe']],jagah:[[0,1130,826,.69],[w0+2.05,GJ[0],GJ[1]+4,GJ[2],2.05]],kram:948,nazar:'dadi'},meenu:{pose:[[0,'khade'],[w0+3.1,'baithe']],jagah:[[0,1282,770,.52],[w0+.25,1282,770,.52],[w0+2.55,...SEAT.meenu,2.3]],nazar:'guddu',ex:'normal'}}}],
  [A(6)-.3,{cam:DHEERE(CAM(400,680,.98,2.1,{sx:930,sy:540,D:-30}),.05)}],
  [A(6,1)-.2,{set:'gateSe',log:{dadi:{jagah:undefined,nazar:'aag'},maa:{jagah:undefined,pose:'peeth'},guddu:{jagah:[1130,1000,.93],pose:'peeth'},meenu:{pose:'peeth'}},du:{ulta:1},cam:JAO(CAM(900,760,.8,1.2,{sy:560,D:-20}),CAM(800,750,.8,1.4,{sy:560,D:10}))}],
  [A(7)-.35,{cam:DHEERE(MUKH('dadi',2.7,{sx:920,sy:555,D:-50}),.05),log:{dadi:{}}}],
  [E(7)+.12,{...paasM,cam:RUKA(MUKH('meenu',2.9,{sx:960,sy:560,D:30}))}],
  [E(8)+.85,{log:{guddu:{ex:'scared',nazar:'meenu',bhaap:[E(8)+.95]},dadi:{},maa:{}},cam:DHEERE(MUKH([590,905-372*.92+60,GEH(905)],2.0,{sx:960,sy:520}),.05)}],
  [A(9)-.3,{log:{meenu:{}},cam:DHEERE(MUKH('meenu',2.7,{sx:960,sy:560,D:30}),.05)}],
  [A(10)-.35,{log:{dadi:{},maa:{},guddu:{}},cam:DHEERE(MUKH([690,905-372*.92+34*.92,GEH(905)],2.3,{sx:1000,sy:545,D:-10}),.05)}],
  [A(11)-.35,{log:{meenu:{ex:'normal',nazar:[[0,'maa'],[A(11,1)+.2,'cam']]}},cam:JAO(MUKH('meenu',2.2,{sx:960,sy:560,D:30}),MUKH('meenu',3.1,{sx:960,sy:570,D:40}))}]
 ]}});
