// Scene 6: paas mere aa. Subah chulha, shaam ki doori, raat ko teen "Phir?", Meenu galat line gaati hai.
kahani(6,{lead:.6,tail:1.2,gaps:{1:.45,2:.7,3:.8,4:.35,6:.5,8:.45,9:.45,10:.5,11:.7,12:.8,14:.5}},S=>{const A=S.at,E_=S.end;
 const raat=A(4)-.45,p1=A(5),p2=A(6),p3=A(8);
 const nish=[['munni',198,890,196,1],['munni',250,908,168,-1],['munni',1102,946,-92,1,p1-.1,.45,{s:1.45}],['munni',968,1012,-84,-1,p2-.1,.45,{s:1.5}],['munni',884,972,-60,1,p3-.1,.45,{s:1.55,o:.95}]];
 const subah={dadi:{pose:'raakh',haath:'tasla',ex:'stern',jagah:[1330,1015,.98],nazar:[[0,[-3,6,-2,2,2]],[A(1,1)-.2,[4,5,2,2,-2]],[E_(2)+.1,[7,3,4,2,-3]]],kram:20},guddu:{pose:'baithe',ex:'sad',jagah:[600,1015,.88],nazar:'dadi',haath:'god',kram:21}};
 const shaam={dadi:{pose:'baithe',haath:'shawl',ex:'sad',jagah:[1370,1000,.96],nazar:[[0,[-3,8,-1,3,2]],[A(3)+1.6,[-9,2,-4,0,1]]]},guddu:{pose:'baithe',ex:'scared',jagah:[230,1012,.86],nazar:[[0,'dadi'],[A(3)+2.0,'meenu']],haath:'god',kram:11},meenu:{pose:'baithe',ex:'sad',jagah:[395,992,.88],nazar:[[0,'dadi'],[A(3)+2.3,[-6,6,-2,2,2]]],haath:'god',kram:10}};
 const meenu={pose:'peethJod',jagah:[694,803,.88],kram:1,ex:[[0,'scared'],[A(10)-.4,'sad'],[A(13)-1.0,'sad'],[A(15)-.1,'scared']],nazar:[[0,[7,3,3,0,2]],[p1+.35,'cam'],[p1+.5,[9,2,4,0,2]],[p2+.3,[7,7,3,2,4]],[A(7)+.4,[-8,3,-3,0,-3]],[p3+.3,[4,9,2,3,3]],[A(9),[-8,2,-3,0,-3]],[A(10)+.6,[9,0,4,0,2]],[A(11)+.2,[-8,3,-3,0,-3]],[A(12),[2,7,0,3,0]],[A(13)-1.0,[4,-3,1,-2,1]],[A(14)-.2,[5,3,2,0,1]],[A(15)+.25,[10,1,1,0,0]]],palak:[[A(14,1),S.total]],aankhBand:[[A(13,0)+.3,E_(13)+1.1]],kaanpe:[[0,0],[A(15)+.2,0],[A(15)+.3,.6]]};
 const guddu={pose:'peethJod',ulta:true,jagah:[540,803,.86],kram:2,ex:[[0,'scared'],[A(11)-.1,'sad'],[A(13)-.6,'scared'],[A(14),'scared']],nazar:[[0,[6,3,3,0,-2]],[p1+.3,[-9,2,-4,0,3]],[p2+.25,[-9,5,-5,1,4]],[A(7),[-8,1,-4,0,4]],[p3+.25,[-8,8,-4,3,5]],[A(9)-.1,[-8,0,-4,0,4]],[A(12)-.4,[3,9,1,4,-3]],[A(13)-.6,[-8,1,-4,0,4]]]};
 const dadi={pose:'soyiPeeth',jagah:JAGD},log={meenu,guddu,dadi},sthir=RC(960,590,1.05);
 return {du:{laltein:.55,meenuSoyi:0,daant:0,nish},parda:[[A(3)-.35,.4,.1,.45],[raat,.45,.2,.5]],
 tracks:len=>AW3(S,len,{jheengur:[[0,0],[A(3)-.3,0],[A(3)+.3,.5],[raat,.5],[raat+.5,.75],[p1-.5,.75],[p1-.35,0]],tr:[[chidiyaSun(len,0,A(3)-.8),[[0,.12],[A(3)-.7,.12],[A(3)-.3,0]],.3],
  [raakhDabSun(len,[[.4,.5,.2],[E_(1,0)-.2,.7,.1],[E_(1,0)+.7,.7,-.1],[p1-.1,.6,.4],[p2-.1,.7,.1],[p3-.1,.9,-.3]]),.5,.1],[saansSun(len,[[p1+.5,'meenu',.7],[p2+.6,'guddu',.9],[p3+.6,'guddu',1],[A(15)+.6,'meenu',1.2]]),-4,.1],
  [chulhaSun(len),[[0,.05],[A(3)-.3,.05],[A(3)+.2,.12],[raat,.12],[raat+.4,0]]],[loriSun(len,[[3,A(13)-.05,E_(13)+1.0]]),.07,.45],[goonj(len),[[0,0],[E_(6),0],[A(7),.05],[p3-.1,.08],[p3,0],[A(9),.04],[A(12),.05],[A(13)-.5,0],[E_(15)+.1,0],[E_(15)+.3,.14],[S.total,.1]]]],
  dhun:{bich:[[0,0],[A(3),0],[A(3)+.8,.07],[raat,.05],[E_(4),0],[A(9),0],[A(10),.05],[E_(12),.05],[A(13)-.5,0]],chup:[[E_(4)+.2,A(7)],[E_(13)+1,A(15)+1]]}}),
 shots:[
  [0,{set:'chulha',du:{kaal:1,aagChulha:0,daant:1,ujala:.42},log:subah,cam:JAO(CAM(960,610,1,1.22),CAM(985,620,1,1.32))}],
  [Math.max(E_(1,0)+.1,A(1)+1.7),{lao:async()=>({bg:await dhundhla(CAM(1180,900,1,1.9),0,S,{set:'chulha',du:{kaal:1,aagChulha:0}}),dh:await chitra(raakhDher(),[-340,-120,680,240],2),a:await cheez(haathSamet(-1),[-520,-900,900,1200],1.3,[100,-200,700],1),b:await cheez(haathSamet(1),[-380,-900,900,1200],1.3,[-100,-200,700],1)}),draw:async(g,t,T,sh)=>{const L=sh.L,k=.5-.5*Math.cos(t*2.6);bichhao(g,L.bg,t,{z:1.1,x:-t*6});poora(g);const w=1060-70*k,h=330+40*k;g.drawImage(L.dh.b,960-w/2,800-h*.42,w,h);rakhCheez(g,L.a,T,{x:lerp(560,690,k),y:745+16*k,s:1.18,R:1});rakhCheez(g,L.b,T,{x:lerp(1360,1230,k),y:745+16*k,s:1.18,R:1});wash(g,'soft-light',960,200,1300,[[0,'rgba(190,214,235,.35)'],[1,'rgba(20,30,50,.25)']])}}],
  [A(2)-.35,{set:'chulha',du:{kaal:1,aagChulha:0,daant:1,ujala:.42},log:subah,cam:DHEERE(CAM(1300,700,1,2.5),.06)}],
  [A(3)-.35,{set:'chulha',du:{kaal:0,aagChulha:1,daant:1},log:shaam,cam:JAO(CAM(1010,640,1,1.32),CAM(880,600,1,1.06))}],
  [raat,{set:'kamra3',log,cam:(u,T)=>camBich(RC(1120,600,1.25),sthir,naram(T,raat+.4,E_(4)-.1))}],
  [A(7)-.3,{set:'kamra3',log,cam:DHEERE(RC(650,620,2.0),.05)}],
  [p3-1.1,{set:'kamra3',log,cam:DHEERE(RC(760,850,2.2),.05)}],
  [A(9)-.35,{set:'kamra3',log,cam:DHEERE(RC(560,580,3.1),.05)}],
  [A(10)-.35,{set:'kamra3',log,cam:JAO(RC(1010,640,1.7),RC(1050,650,1.75))}],
  [A(11)-.3,{set:'kamra3',log,cam:DHEERE(RC(600,600,2.5),.05)}],
  [A(12)-.35,{set:'kamra3',log,cam:DHEERE(RC(545,575,4.0),.06)}],
  [A(13)-1.0,{set:'kamra3',log,cam:JAO(RC(660,620,2.1),RC(690,590,2.9))}],
  [A(14)-.3,{set:'kamra3',log,upar:(g,C,T,S,M)=>latHile(g,C,M.meenu,kf([[0,0],[A(14,1)+.5,0],[A(14,1)+1.0,.35,.4],[A(15)-.35,.12],[A(15)-.05,1,.12],[A(15)+.6,.55],[A(15)+1.3,.15]],T),T),cam:JAO(RC(730,575,3.4),RC(752,572,4.2))}]
 ]}});
