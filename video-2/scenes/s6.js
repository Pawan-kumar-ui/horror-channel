// Scene 6: ginti. Chauthi bhaap Meenu aur Babuji ke theek beech se. Babuji palak nahi jhapakte. Paanchon ka saaf shot bahut chhota, ginti ke baad.
kahani(6,{lead:1.6,tail:2.4,gaps:{1:.7,2:.7,3:.6,4:3,5:1,6:.8,7:.5,8:.8}},S=>{const A=S.at,E=S.end,g=[A(2,0),A(2,2),A(2,4)],g4=A(3,1)-.1,ruk=E(4)+.1;
 const beechBhaap=[1.2,4.1,g4-.15,g4+1.5,g4+3.4,A(7)+.4,A(8)+.5,A(9)+1.2,A(9)+4.2];
 const log={dadi:{nazar:[[0,'aag'],[A(4),'guddu'],[E(5),'aag']],ex:'stern',bhaapZor:.55,bhaapBand:[[g[0]-1.8,g[2]-.2],[ruk-1.5,E(5)+1]],bhaapAur:[g[2]-.05]},
  maa:{haath:'shawl',nazar:'aag',bhaapBand:[[g[0]-1.8,g[2]+1.6],[ruk-1.5,E(5)+1]],bhaapAur:[g[1]-.05]},
  guddu:{nazar:[[0,'aag'],[A(1,1)-.2,'dadi'],[g[0]-.4,'neeche'],[g[1]-.5,'maa'],[g[2]-.5,'dadi'],[A(3)-.2,'meenu'],[A(4)+.2,'babuji'],[A(5)+.2,'meenu'],[A(5)+1,'babuji'],[A(9)-.1,'meenu'],[A(9,1),'neeche'],[A(9,2),'aag']],ex:'scared',bhaapBand:[[g[0]-1.8,g[1]+1.5],[ruk-1.5,E(5)+1]],bhaapAur:[g[0]-.05]},
  meenu:{bhaap:false,nazar:[[0,'aag'],[A(9)+.5,'guddu'],[A(9,1)+.4,'aag']],ex:'normal'},
  babuji:{shawl:true,jhola:true,haath:'jhola',ex:'stone',palak:false,mu:[-196,14],bhaap:beechBhaap,nazar:[[0,'aag'],[A(7,1)-.2,'guddu'],[A(8,1)+.2,'aag']],sthir:.75}};
 const haathCam=CAM(1010,790,.95,3.0,{sx:960,sy:560,D:10});
 return {k:{g,g4,ruk},du:{aag:[[0,.7],[A(9),.6,4]],hawaKam:.05,chingari:[]},log,
 shots:[
  [0,{set:'gateSe',log:{dadi:{},babuji:{bhaap:false},maa:{pose:'peeth'},guddu:{pose:'peeth'},meenu:{pose:'peeth'}},cam:JAO(CAM(880,760,.8,1.2,{sy:565,D:-30}),CAM(900,750,.8,1.34,{sy:560,D:20}))}],
  [A(1,1)-.3,{cam:DHEERE(MUKH('guddu',2.6,{sx:930,sy:560}),.05)}],
  [g[0]-.35,{cam:RAH([[0,MUKH('guddu',2.35,{sx:960,sy:560})],[g[1]-.62,MUKH('maa',2.15,{sx:950,sy:550,D:-20}),.62],[g[2]-.62,MUKH('dadi',2.2,{sx:900,sy:550,D:-60}),.66]])}],
  [A(3)-.35,{cam:DHEERE(BICH(['meenu','babuji'],2.0,{sx:960,sy:520,D:40}),.07)}],
  [A(4)-.3,{cam:DHEERE(MUKH('guddu',2.9,{sx:900,sy:570,D:10}),.04)}],
  [ruk,{cam:RUKA(BICH(['meenu','babuji'],1.85,{sx:960,sy:520,D:40})),du:{chingari:[]}}],
  [A(5)-.15,{cam:RAH([[0,CAM(930,650,.85,1.02,{sy:565})],[A(5)+.2,CAM(935,655,.85,1.09,{sy:565}),2]]),log:{dadi:{bhaapBand:[[0,99]]},maa:{bhaapBand:[[0,99]]},guddu:{bhaapBand:[[0,99]]},meenu:{},babuji:{bhaap:false}}}],
  [A(6)-.35,{cam:JAO(MUKH('babuji',2.4,{sx:1000,sy:540,D:60}),MUKH('babuji',3.7,{sx:990,sy:560,D:70}))}],
  [A(7)-.3,{cam:DHEERE(BICH(['guddu','babuji'],1.6,{sy:540,D:10}),.05)}],
  [A(8)-.35,{cam:DHEERE(MUKH('babuji',2.8,{sx:960,sy:550,D:60}),.05)}],
  [A(9)-.3,{log:{maa:{},guddu:{jagah:[[0,...SEAT.guddu],[A(9)+.9,935,862,.8,.9]],haath:'taap'},meenu:{},babuji:{}},cam:JAO(CAM(1010,720,.9,1.85,{sy:560,D:0}),CAM(1020,730,.9,2.0,{sy:560,D:10}))}],
  [A(9,1)-.3,{draw:async(g,t,T,sh)=>{const L=sh.L2??={bg:await dhundhla(CAM(1010,860,.95,2.1,{sy:420}),A(9,1),S,{log:{guddu:{...log.guddu,jagah:[935,862,.8],haath:'neeche'},meenu:{...log.meenu,haath:'shawl'}}}),a:await cheez(reachBig3('m',{palm:true})+aastLaal(),[-1180,-200,1460,420],1.5,[-300,420,460]),b:await cheez(TR(0,0,1,reachBig3('g',{curl:9}))+aastNeela(),[-1180,-200,1460,420],1.5,[-300,420,460])};bichhao(g,L.bg,t,{z:1.1+.01*t});const u=naram(t,-.1,.75);
    rakhCheez(g,L.a,T,{x:1010,y:690,s:-1.25,rot:-4});rakhCheez(g,L.b,T,{x:bich(640,905,u),y:bich(560,650,u)+1.5*Math.sin(T*2),s:1.25,rot:bich(4,12,u)})}}],
  [A(9,2)+.3,{cam:DHEERE(MUKH('guddu',2.5,{sx:880,sy:560,x:40}),.05),log:{maa:{},guddu:{jagah:[935,862,.8],haath:'neeche'},meenu:{haath:'shawl'},babuji:{}}}]
 ]}});
