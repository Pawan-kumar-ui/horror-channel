// Scene 5: muffler wala aadmi. Usi jagah, usi frame mein rukta hai jahan Meenu ruki thi (Scene 4: RUKI, RUKCAM).
const RUKI=[1290,800],RUKCAM=()=>CAM(1290,640,.52,1.62,{sx:1000,sy:545,D:46});
kahani(5,{lead:1.5,tail:2.2,gaps:{1:.6,2:.5,3:.7,4:.7,5:.8,6:.5,7:.6,8:.5,9:.9,10:.5,11:.5}},S=>{const A=S.at,E=S.end,khul=A(1)-.7,andar=A(2,1)-.2,chala=A(4)-.1,baitha=A(4,1)+.35;
 const dhuna={bhaap:false,uple:false};
 const log={dadi:{ex:'stern',nazar:[[0,'aag'],[khul+.5,'gate'],[baitha,'babuji'],[A(5),'aag'],[A(6),'babuji'],[A(9),'aag']]},maa:{haath:'shawl',nazar:[[0,'aag'],[khul+.4,'gate'],[baitha,'babuji'],[A(8),'aag'],[A(9),'babuji']],ex:[[0,'normal'],[khul+.5,'scared'],[A(2,0)+.4,'normal'],[A(7),'sad']]},
  guddu:{nazar:[[0,'meenu'],[khul+.3,'gate'],[baitha,'babuji'],[A(5),'babuji'],[A(8),'babuji'],[A(9),'babuji']],ex:[[0,'normal'],[khul+.3,'scared']]},
  meenu:{...dhuna,nazar:[[0,'aag'],[khul+1,'aag'],[A(10),'guddu'],[A(12),'aag']],ex:'normal'},
  babuji:{shawl:true,jhola:true,haath:'jhola',ex:'stone',palak:false,mu:[-168,24],nazar:[[0,'aag'],[A(6),'maa'],[A(6,1),'aag'],[A(10),'aag'],[A(11),'guddu'],[A(12),'neeche']]}};
 const god=E(10)-.35,jhBagal=async(g,C,T,S,M,L)=>{L.jh??=await cheez(jholaZameen(),[-130,-150,260,260],2.6,[-420,-60,420]);zameenPar(g,C,L.jh,T,1622,928,.92,{p:.99})};
 const khada={pose:'khade',jhola:true,muffler:'poora',shawl:false,nazar:'cam',palak:false,ex:'stone',kad:1.02,bhaap:false};
 const bina={dadi:{},maa:{},guddu:{},meenu:{}};
 return {k:{khul,andar,chala,baitha},du:{aag:[[0,.72],[E(12),.66,3]],hawaKam:[[0,.2],[baitha,0,1.2]],hawa:[[khul-.1,1.2,2.2]],gate:[[0,0],[khul,.92,1.2]],gateKohra:[[0,.3],[khul,1,1]],aageKohra:1.3},log,
 shots:[
  [0,{log:bina,cam:JAO(CAM(960,700,.85,1.2,{sy:560,D:-20}),CAM(1080,690,.8,1.32,{sy:560,D:30}))}],
  [A(1,1)-.25,{log:{babuji:{...khada,jagah:[1274,742],fog:.42,roshni:.12}},cam:JAO(CAM(1274,610,.42,1.9,{sx:980,sy:530,D:50}),CAM(1274,590,.42,2.7,{sx:970,sy:540,D:56}))}],
  [A(2)-.3,{log:{babuji:{...khada,jagah:[...RUKI],fog:.16}},cam:JAO(RUKCAM(),{...RUKCAM(),Z:RUKCAM().Z*1.02})}],
  [A(2,2)-.2,{log:{babuji:{...khada,jagah:[...RUKI],fog:.12}},cam:JAO(CAM(1290,520,.52,2.3,{sx:980,sy:540,D:46}),CAM(1290,480,.52,3.3,{sx:960,sy:560,D:46}))}],
  [A(3)-.3,{log:bina,cam:DHEERE(BICH(['maa','guddu'],1.9,{sy:540,D:-10}),.05)}],
  [A(4)-.3,{log:{...bina,babuji:{pose:[[0,'khade'],[baitha+.3,'baithe']],shawl:false,mu:[-58,40],kapde:[[0,{haath:'jhola'}]],jagah:[[0,...RUKI,.607],[chala,...RUKI,.607],[baitha-.2,...SEAT.babuji,baitha-chala-.2]],nazar:'aag'}},cam:JAO(CAM(1240,690,.8,1.42,{sx:1000,sy:560,D:20}),CAM(1210,700,.85,1.34,{sx:980,sy:560,D:40}))}],
  [baitha+.62,{log:{...bina,babuji:{shawl:false,kapde:[[0,{haath:'jhola'}]],nazar:'aag'}},cam:DHEERE(BICH(['meenu','babuji'],2.05,{sx:960,sy:535,D:30}),.05)}],
  [A(5)-.3,{cam:DHEERE(MUKH('maa',2.2,{sx:920,sy:550,D:-20}),.04)}],
  [A(6)-.35,{cam:DHEERE(MUKH('babuji',2.35,{sx:1010,sy:540,D:60}),.08)}],
  [A(7)-.3,{cam:DHEERE(MUKH('guddu',2.5,{sx:940,sy:560,D:10}),.05)}],
  [A(8)-.3,{cam:JAO(BICH(['meenu','babuji'],1.95,{sy:540,D:40}),MUKH('babuji',3,{sx:990,sy:560,D:60}))}],
  [A(9)-.35,{log:{...bina,babuji:{haath:'taap',jhola:false,kapde:[[0,{haath:'taap',jhola:false}]]}},upar:jhBagal,cam:JAO(CAM(1200,790,.95,1.45,{sx:960,sy:560,D:30}),CAM(1300,830,.95,1.75,{sx:960,sy:560,D:50}))}],
  [A(9,1)-.25,{draw:async(g,t,T,sh)=>{const L=sh.L2??={bg:await dhundhla(CAM(1000,820,.9,1.9,{sy:470,D:30}),A(9,1),S,{aagNahi:true,log:{...{maa:log.maa,guddu:log.guddu,meenu:log.meenu}}}),h:await cheez(neelaHaath({}),[-1180,-200,1460,420],1.5,[60,330,460]),h2:await cheez(neelaHaath({curl:6}),[-1180,-200,1460,420],1.5,[60,330,460])};bichhao(g,L.bg,t,{z:1.1+.012*t,x:-t*5});const j=1.4*Math.sin(T*1.6);
    rakhCheez(g,L.h2,T,{x:1085,y:440+j,s:-1.0,rot:0});poora(g);badiAag(g,T,900,1120,3.1);poora(g);g.save();g.translate(1050,650-j);g.scale(-1.22,1.22);g.rotate(-4*Math.PI/180);chhaap(g,L.h,roshni(T));g.restore();const f=AAGT.lapat[Math.round((T+.6)*FPS)%40];g.save();g.translate(985,1070);g.scale(2.1,1.75*Math.max(.5,lau(T)));g.globalAlpha=.42;g.globalCompositeOperation='screen';g.drawImage(f.b,...f.V);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over'}}],
  [A(9,2)-.25,{log:{...bina,babuji:{haath:'taap',jhola:false}},upar:jhBagal,cam:DHEERE(MUKH('guddu',2.5,{sx:820,sy:560,D:20}),.06)}],
  [A(10)-.3,{log:{...bina,babuji:{haath:'taap',jhola:false,kapde:[[0,{haath:'taap',jhola:false}],[god,{haath:'neeche',jhola:false}],[god+.95,{haath:'jhola',jhola:true}]],nazar:[[0,'aag'],[god-.2,'neeche'],[god+1,'guddu']]}},
    // jhola zameen se uthakar godi mein kheench leta hai
    upar:async(g,C,T,S,M,L)=>{L.jh??=await cheez(jhola3(),[-110,-140,220,230],2.6,[-420,-60,420]);const u=naram(T,god,god+.34),v=naram(T,god+.4,god+.95),J=[1622,928];if(T>=god+.95)return;const X=bich(J[0],1462,v),Y=bich(J[1],880,v)-46*Math.sin(Math.PI*v);zameenPar(g,C,L.jh,T,X,Y,.92,{p:.99,rot:9*Math.sin(Math.PI*v)});if(T>god)await baazuTak(g,C,T,M,'babuji',1,[bich(1545,X,u),bich(820,Y-86,u)],{mod:-1})},cam:DHEERE(BICH(['guddu','babuji'],1.55,{x:40,sy:540,D:20}),.05)}],
  [A(11)-.3,{cam:DHEERE(MUKH('babuji',2.9,{sx:980,sy:560,D:60}),.04)}],
  [A(12)-.3,{cam:DHEERE(CAM(1455,860,1,3.1,{sx:960,sy:560,D:50}),.08)}]
 ]}});
