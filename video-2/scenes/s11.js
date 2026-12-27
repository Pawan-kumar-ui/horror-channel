// Scene 11: aag bujha de. Aansu hain, bhaap nahi. Baalti Meenu ke us taraf. Khaali aakriti 5 s, koi zoom nahi: viewer khud dhoondhe.
kahani(11,{lead:.8,tail:3.6,gaps:{1:.5,2:.6,3:.8,4:.6,5:.7,6:.6,7:3.4,8:1,9:4}},S=>{const A=S.at,E=S.end,GJ=[468,948,.86],bh=A(3)-.45,uthi=A(3,1)-.1,ulti=A(7)+.35,bhari=ulti+.35;
 const log={dadi:{ex:'stern',nazar:[[0,'meenu'],[A(1),'guddu'],[A(2,1),'guddu'],[A(2,2),'meenu'],[A(2,3)-.2,'guddu']]},maa:{haath:'shawl',jagah:[690,905,.92],ex:'scared',nazar:[[0,'meenu'],[bh,'guddu']]},
  guddu:{jagah:GJ,ex:'scared',nazar:[[0,'meenu'],[A(1)-.2,'dadi']]},meenu:{bhaap:false,palak:true,ex:[[0,'normal'],[A(2,3),'scared'],[A(4)-.4,'cry']],nazar:[[0,'aag'],[A(1),'dadi'],[A(2,2),'aag'],[bh,'guddu']],aansu:[[0,0],[A(4)-.3,1,.8]]}};
 const Gb=o=>({pose:'khade',baalti:'bhari',jagah:[1420,890,.86],nazar:'meenu',ex:'scared',...o});
 return {k:{bh,uthi,ulti,bhari},du:{aag:[[0,.46],[ulti+.42,0,.4]],bujhi:[[0,0],[ulti+.4,1,.5]],ulta:[[0,1],[ulti,0,.3]],jhola:0,gateKohra:.5,baalti:[[0,1],[uthi,0,.05]],saafKohra:[[0,0],[E(7)+1.6,1,.3]],aageKohra:[[0,1],[E(7)+1.6,0,.3]]},log,
 shots:[
  [0,{cam:DHEERE(CAM(440,690,.98,2.0,{sx:940,sy:545,D:-30}),.05)}],
  [A(2)-.3,{cam:DHEERE(MUKH('dadi',2.5,{sx:900,sy:555,D:-50}),.06)}],
  [A(2,2)-.25,{log:{meenu:{}},cam:JAO(CAM(1060,800,.95,1.75,{sy:560,D:10}),CAM(1080,790,.95,1.95,{sy:560,D:30}))}],
  [A(2,3)-.2,{log:{dadi:{}},cam:DHEERE(MUKH('dadi',3.2,{sx:940,sy:570,D:-50}),.05)}],
  [bh,{log:{dadi:{},maa:{},meenu:{},guddu:{jagah:[[0,560,1010,.9],[bh,560,1010,.9],[uthi+.1,1500,850,.8,uthi+.1-bh]],pose:daudPose(.5),nazar:'gate'}},cam:RAH([[0,CAM(860,700,.85,1.25,{sy:560,D:-20})],[bh+.2,CAM(1240,720,.8,1.35,{sy:560,D:40}),1.2]])}],
  [uthi+.1,{log:{guddu:Gb({jagah:[1530,850,.84],nazar:[[0,'neeche'],[uthi+1,'meenu']]}),meenu:{}},cam:DHEERE(CAM(1480,700,.8,1.9,{sx:1040,sy:550,D:40}),.05)}],
  [A(4)-.35,{log:{meenu:{},maa:{}},cam:DHEERE(MUKH('meenu',2.6,{sx:960,sy:560,D:20}),.05)}],
  [A(5)-.3,{log:{maa:{},meenu:{},guddu:Gb({jagah:[1400,900,.86]})},cam:JAO(CAM(1250,690,.9,1.6,{sy:560,D:20}),CAM(1270,690,.9,1.7,{sy:560,D:36}))}],
  [A(6)-.3,{log:{guddu:Gb({ex:'stern',aansu:1,nazar:'meenu'}),meenu:{}},du:{pattaNahi:true},cam:DHEERE(MUKH([1420,890-404*.86+20,GEH(890)],2.5,{sx:1000,sy:560,D:40}),.06)}],
  [A(7)-.25,{lao:async()=>{await safedLao();return {}},log:{dadi:{},maa:{},meenu:{nazar:'aag'},guddu:Gb({jagah:[1262,1000,.95],ex:'stern',baalti:undefined,kapde:[[0,{baalti:'bhari'}],[ulti,{baalti:'ulti'}]],nazar:'aag'})},cam:JAO(CAM(930,720,.9,1.32,{sy:570,D:-10}),CAM(940,700,.9,1.2,{sy:570,D:10})),sabse:(g,C,T)=>{paaniGira(g,C,ulti,T,1194,864,950,968);gucche(g,C,bhari,T,930,930);safedBhaap(g,T,naram(T,bhari+.5,bhari+3.4))}}],
  [A(8)-.3,{lao:async()=>{await safedLao();return {}},log:{guddu:{pose:'khade',jagah:[960,2040,3.0],p:1,nazar:[[0,[-6,1,-1,0,0]],[A(8,1)+.4,[6,1,1,0,0]]],ex:'scared',fog:0,chhaya:false,roshni:0,bhaap:[A(8)+.4,A(8)+2.4]}},aagNahi:true,du:{pattaNahi:true},cam:RUKA(CAM(960,540,1,1)),upar:(g,C,T)=>safedBhaap(g,T,.80)}],
  [A(9)-.4,{lao:async()=>{await safedLao();return {}},log:[],du:{pattaNahi:true},cam:RUKA(CAM(1270,585,.31,2.35,{sx:1018,sy:520,D:60})),upar:(g,C,T)=>safedBhaap(g,T,1,naram(T,A(9)-.2,A(9)+1.7)*(1-naram(T,A(10)+.2,E(10)+1.4)))}],
  [A(9,3)-.15,{lao:async()=>{await safedLao();return {}},log:{guddu:{pose:'khade',jagah:[960,2040,3.3],p:1,nazar:[[0,[0,-3,0,0,-4]],[A(9,4),[0,-4,0,0,-9]]],ex:'scared',fog:0,chhaya:false,roshni:0,bhaap:[A(9,3)+.5]}},aagNahi:true,du:{pattaNahi:true},cam:DHEERE(CAM(960,540,1,1),.04),upar:(g,C,T)=>safedBhaap(g,T,.62)}],
  [A(9,5)-.2,{lao:async()=>{await safedLao();return {}},log:[],du:{pattaNahi:true},cam:RUKA(CAM(1270,585,.31,2.35,{sx:1018,sy:520,D:60})),upar:(g,C,T)=>safedBhaap(g,T,1,(1-naram(T,A(10)+.2,E(10)+1.4)))}],
 ]}});
