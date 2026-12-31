// Scene 8: kundi. Kundi lagne ke baad camera baahar kabhi nahi jaata. Jhola Babuji ki jagah par rehta hai. Babuji ke uthte hi hawa bachchon par.
kahani(8,{lead:1.1,tail:2.6,gaps:{1:.6,2:1.1,3:.9,4:.5,5:3.7,6:.6,7:.6,8:.8,9:1.1,10:.9}},S=>{const A=S.at,E=S.end,uthe=A(2,2)-.15,gaye=A(3)-.42,band=A(3,1)+.1,kundi=A(3,2)+.55,k1=E(5)+1.7,K=[k1,k1+.72,k1+1.44],GX=[1150,1180,1.6],p3=A(6)-.1;
 const hil=[[0,0]];for(const k of K)hil.push([k-.01,1,.02],[k+.05,0,.34]);for(const [k,z] of [[A(6)+.1,.6],[A(6)+1.1,.7],[E(6)-.3,.6],[A(8)+1,.5],[A(10,0)-.25,.35],[A(10,2)-.1,.25]])hil.push([k-.01,z,.02],[k+.05,0,.3]);
 const log={dadi:{ex:'stern',nazar:[[0,'aag'],[A(2),'guddu'],[A(3),'gate'],[E(3)+.3,'gate'],[A(9)-.1,'maa'],[A(9,1)+.1,'guddu'],[A(9,2),'gate']]},
  maa:{haath:'shawl',nazar:[[0,'aag'],[A(1)+.5,'guddu'],[uthe,'gate'],[A(4)-.2,'gate']],ex:[[0,'normal'],[A(4)-.2,'scared']]},
  guddu:{jagah:[928,866,.82],haath:'neeche',nazar:[[0,'neeche'],[A(1)-.3,'babuji'],[A(1,1),'meenu'],[A(2),'babuji'],[A(2,1),'neeche'],[A(2,2),'gate'],[A(3),'gate']],ex:[[0,'scared']]},
  meenu:{haath:'shawl',bhaap:false,ex:'normal',nazar:[[0,'aag'],[A(1)-.4,'guddu'],[A(2),'aag'],[A(2,2)+.6,'gate']]},
  babuji:{shawl:true,jhola:true,haath:'jhola',ex:[[0,'stone'],[A(2),'sad']],mu:[-196,14],nazar:[[0,'aag'],[A(1)+.7,'guddu'],[A(2,2)-.3,'neeche']]}};
 // kundi ke baad Meenu gate par hi khadi rehti hai: paas se dekho to daayin (Mg), aangan se dekho to gate ke saamne (Md)
 const Md={pose:'khade',jagah:[1322,756],nazar:'maa',ex:'normal',bhaap:false};
 const Mg={pose:'khade',jagah:[1218,1195,1.62],p:1,bhaap:false,fog:0,kaanpe:0};
 const bandH={dadi:{},maa:{pose:'khade',jagah:[655,922,.88],nazar:'gate',ex:'scared'},guddu:{},meenu:Md,babuji:null};
 return {k:{uthe,gaye,band,kundi,k1,K,p3},du:{aag:[[0,.6],[A(4),.48,6]],hawaKam:[[0,.05],[uthe+.6,.5,1.2]],hawa:[[uthe+.5,1.1,2]],gate:[[0,0],[uthe+1.6,.92,1],[band,0,.9]],gateKohra:[[0,.3],[uthe+1.8,1,1],[band+.6,.4,1]],jhola:uthe-.02,khula:[[0,1],[band,0,.55]],kundi:[[0,0],[kundi,1,.42]],hil,dhool:[...K,A(6)+1.1,A(8)+1]},log,
 shots:[
  [0,{cam:DHEERE(BICH(['guddu','babuji'],1.45,{sy:540,D:0}),.06)}],
  [A(1,1)-.2,{cam:DHEERE(MUKH('guddu',2.5,{x:44,sx:910,sy:560}),.05)}],
  [A(2)-.3,{cam:JAO(MUKH('babuji',2.5,{sx:990,sy:545,D:60}),MUKH('babuji',3.1,{sx:980,sy:555,D:66}))}],
  [uthe,{log:{dadi:{},maa:{},guddu:{},meenu:{},babuji:{pose:[[0,'baithe'],[uthe+.32,'khade'],[uthe+1.12,'peethKhade']],jhola:false,haath:'neeche',shawl:true,mu:[-58,40],jagah:[[0,1462,962,.96],[uthe+1.05,1462,962,.96],[gaye,1274,742,.43,gaye-uthe-1.1]],ex:'sad',palak:true,bhaap:[uthe+.5],dikhe:[[0,1],[gaye-.3,0,.7]]}},cam:JAO(CAM(980,690,.8,1.2,{sy:560,D:-10}),CAM(1080,690,.8,1.28,{sy:560,D:20}))}],
  [A(3)-.3,{log:{dadi:{},maa:{},guddu:{},babuji:null,meenu:{pose:[[0,'baithe'],[A(3)-.12,'peethKhade']],jagah:[[0,...SEAT.meenu],[A(3)+.3,...SEAT.meenu],[band+.6,1276,748,.44,band+.3-A(3)]]}},cam:JAO(CAM(1120,690,.75,1.45,{sy:560,D:20}),CAM(1200,680,.65,1.7,{sy:560,D:40}))}],
  [band-.08,{set:'gatePaas',log:{meenu:{pose:'peethKhade',kundi:true,jagah:GX,p:1,fog:0}},cam:RUKA(CAM(960,680,1,1.06))}],
  [kundi-.35,{set:'gatePaas',log:[],cam:DHEERE(CAM(930,705,1,2.7),.03),upar:async(g,C,T,S,M,L)=>{L.h??=await cheez(pinchBig3('m')+aastLaal(),[-1180,-200,1460,420],1.4,[200,700,520]);const e=kf(DU.kundi,T,0),j=naram(T,kundi+.55,kundi+1.1);lagao(g,C,1);g.translate(928-118*(1-e)-40-260*j,742+130*j);g.rotate(-24*Math.PI/180);g.scale(.62,.62);chhaap(g,L.h,roshni(T))}}],
  [A(4)-.3,{log:{...bandH,maa:{...bandH.maa,pose:[[0,'baithe'],[A(4)-.05,'khade']],jagah:[[0,...SEAT.maa],[A(4)+.75,...SEAT.maa],[A(4)+1.75,655,922,.88,.95]]}},cam:JAO(CAM(760,600,.86,1.75,{sx:900,sy:540,D:-20}),CAM(800,600,.86,1.85,{sx:900,sy:540,D:0}))}],
  [A(5)-.3,{set:'gatePaas',log:{meenu:{...Mg,nazar:[0,1,0,0,0],ex:'stern'}},cam:DHEERE(CAM(1130,610,1,1.5),.05)}],
  [k1-.75,{set:'gatePaas',log:{meenu:{...Mg,nazar:[[0,[0,1,0,0,0]],[k1+.12,[-7,0,-1.6,-3,0]]],palak:false}},cam:RUKA(CAM(960,650,1,1.12))}],
  [p3,{set:'gateSe',du:{hil:0},log:{dadi:{nazar:'cam'},maa:{pose:'khade',jagah:[1290,930,.92],nazar:'cam',ex:'scared'},guddu:{nazar:'cam'},meenu:{pose:'peethKhade',jagah:[700,1300,1.42],p:1.35,kram:3000,roshni:.12,chhaya:false}},cam:JAO(CAM(930,740,.8,1.08,{sx:900,sy:560}),CAM(960,740,.8,1.22,{sx:900,sy:560}))}],
  [A(7)-.3,{log:{...bandH,dadi:{}},cam:DHEERE(CAM(720,470,.86,2.5,{sx:930,sy:540,D:-10}),.05)}],
  [A(8)-.3,{set:'gatePaas',log:{meenu:{...Mg,nazar:[0,1,0,0,0],ex:[[0,'normal'],[A(8,1)-.2,'stern']]}},cam:DHEERE(CAM(1180,560,1,1.95,{sy:540}),.06)}],
  [A(9)-.3,{cam:RAH([[0,MUKH('dadi',2.3,{sx:900,sy:550,D:-60})],[A(9,1)+.35,CAM(720,500,.86,2.1,{sx:950,sy:540,D:-20}),.85],[A(9,1)+1.55,MUKH('guddu',2.3,{x:44,sx:950,sy:560}),.85]]),log:bandH}],
  [A(9,2)-.1,{cam:DHEERE(MUKH('dadi',2.9,{sx:920,sy:560,D:-50}),.05),log:{dadi:{},maa:bandH.maa}}],
  [A(10)-.4,{set:'gatePaas',log:{meenu:{...Mg,nazar:[-7,0,-1.6,-3,0],ex:'normal',palak:false}},cam:JAO(CAM(960,640,1,1.5),CAM(960,640,1,1.75))}],
  [A(11)-.35,{log:{maa:bandH.maa,dadi:{},guddu:{haath:'kaan',ex:'scared',aankhBand:[[A(11)+.7,999]],nazar:'neeche'},meenu:{...Md,nazar:'guddu'},babuji:null},cam:JAO(MUKH('guddu',1.75,{x:44,sx:860,sy:580,D:20}),MUKH('guddu',2.35,{x:44,sx:820,sy:590,D:40}))}]
 ]}});
