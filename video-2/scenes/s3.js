const LAKDI=()=>BL(R(-84,-15,168,30,'#5a3820','rx="13"')+R(-80,-12,160,8,'#a5703c','rx="4"')+E(84,0,9,15,'#c99660')+E(84,0,5,9,'#8a5a34')+L('M-60,6 H40','#3a2212',3)+L('M-30,-2 q14,-6 26,1','#3a2212',2.4),'layer');
// Scene 3: teen ki railgaadi. Mela sirf yaad (3 shot), baaki aag ke paas.
kahani(3,{lead:1.3,tail:2.9,gaps:{1:2.3,2:.45,3:.5,4:1.1,5:1}},S=>{const A=S.at,E=S.end,l2=A(2)-.7,peeth=E(4)+.15,lakdi=A(5,1)+.55;
 const aa=T=>2.3-T*.62; // patri par rail
 const log={dadi:{nazar:[[0,'aag'],[A(4),'guddu'],[E(4)+.6,'babuji'],[A(6),'aag']],ex:[[0,'normal'],[A(4)+.4,'sad']]},maa:{haath:'shawl',nazar:[[0,'guddu'],[A(3),'babuji'],[A(4),'guddu'],[E(4)+.5,'babuji'],[A(6),'guddu']],ex:[[0,'normal'],[A(4)+.4,'sad']]},
  guddu:{pose:[[0,'baithe'],[peeth,'peeth']],nazar:[[0,'babuji'],[E(3),'neeche'],[A(4)-.1,'babuji']],ex:[[0,'normal'],[A(3)+.3,'sad'],[A(4)-.15,'stern']]},
  meenu:{nazar:[[0,'aag'],[A(2),'guddu'],[A(3),'babuji'],[A(4),'guddu'],[E(4)+.7,'babuji'],[A(6),'guddu']],ex:[[0,'normal'],[A(4)+.3,'scared']]},
  babuji:{muffler:'gale',neele:false,nazar:[[0,'aag'],[A(2)+.3,'guddu'],[A(3,0)+.1,'neeche'],[A(4),'guddu'],[E(4)+1.4,'neeche'],[A(5,1)-.2,'aag'],[A(6),'guddu'],[A(6)+2.2,'aag']],ex:[[0,'normal'],[A(3),'sad'],[A(4)+.2,'stone'],[E(4)+.8,'sad']]}};
 const mela=(z0,z1,x0,x1,y0,y1)=>async(g,t,T,sh)=>{const M=sh.M??=await melaLao(),u=naram(t,-.6,sh.b-sh.a+.6),z=bich(z0,z1,u),x=bich(x0,x1,u),y=bich(y0,y1,u);melaDikhao(g,M,T,{z,x,y,rail:aa(T)});yaad(g,.2)};
 return {k:{l2,peeth,lakdi},du:{aag:[[0,.98],[A(4),.86,2],[lakdi+.1,1.1,1.2]],hawa:[[E(4)+.6,.8,2]],chingari:[[lakdi+.05,1.3]],pattaNahi:false},log,
 parda:[[0,0,.15,.8],[l2,.5,.1,.6],[S.total,.9,0,0]],
 shots:[
  [0,{sun:'mela',draw:async(g,t,T,sh)=>{await (sh.ml??=mela(1.05,1.32,960,960,600,690))(g,t,T,sh);await subBoard(g,T,1.45,4.95)},kinaraNahi:false}],
  [A(1,1)-.3,{draw:async(g,t,T,sh)=>{const M=sh.M??=await melaLao();const Z=2.5;melaDikhao(g,M,T,{z:1.5,x:960,y:640,mez:false});g.setTransform(Z,0,0,Z,960-960*Z-(1.2*24*t),560-930*Z);g.drawImage(M.mez.b,...M.mez.V);poora(g);const x=bich(420,1420,clamp(t/(sh.b-sh.a+.3)));for(const [X,Y] of [[0,0]])railDikhao(g,M.rail,{x,y:640,s:2.15,ghoom:x/46,chaabi:-T*3});yaad(g,.16)}}],
  [E(1)-.35,{sun:'mela',du:{aag:1,hawa:[],chingari:[]},draw:async(g,t,T,sh)=>{const M=sh.M??=await melaLao();melaDikhao(g,M,T,{z:1.5,x:1180,y:470,dukaan:false,mez:false,bulbY:60});const d=sh.b-sh.a;sh.g??=paatra(S,'guddu',{pose:'khade',jagah:[960,2010,3.7],ex:'smile3'in SIR?'normal':'normal',bhaap:false,nazar:[[0,[-7,3,-1.6,-3,2]],[sh.a+d*.34,[0,4,0,0,3]],[sh.a+d*.68,[7,3,1.6,3,2]]],light:{x:0,y:330,z:300}});g.save();await paatraDikhao(g,T,[sh.g]);poora(g);for(const [x,y] of [[838,492],[1118,492]])sparkle(g,x+Math.sin(T*2)*3,y,26,.5+.4*Math.sin(T*5));yaad(g,.12);g.restore()}}],
  [l2,{cam:JAO(BICH(['guddu','babuji'],1.5,{sy:520,D:-10}),BICH(['guddu','babuji'],1.62,{sy:520,D:40}))}],
  [A(3)-.3,{cam:DHEERE(MUKH('babuji',2.3,{sx:1000,sy:540,D:60}),.05)}],
  [A(4)-.3,{cam:DHEERE(MUKH('guddu',2.5,{sx:940,sy:560}),.06)}],
  [peeth-.05,{cam:RAH([[0,CAM(1000,680,.85,1.35,{sy:560})],[peeth+.7,MUKH('babuji',2.35,{sx:960,sy:560,D:50}),1.5]])}],
  [A(5,1)-.25,{cam:JAO(CAM(1130,830,1,1.75,{sx:960,sy:600,D:20}),CAM(1080,840,1,1.9,{sx:960,sy:620,D:40})),log:{babuji:{haath:'neeche'}},upar:async(g,C,T,S,M,L)=>{L.lk??=await cheez(LAKDI(),[-110,-40,220,80],2.4,[-200,40,380]);
     // haath mein lakdi: zara peeche, phir aag ki taraf uchhaal
     const ch=lakdi-.3,P=[kf([[0,1262],[ch-.42,1262],[ch-.2,1292,.22],[ch,1196,.2],[ch+.35,1206,.3],[ch+1.0,1330,.6]],T,0),kf([[0,905],[ch-.42,905],[ch-.2,900,.22],[ch,842,.2],[ch+.35,866,.3],[ch+1.0,930,.6]],T,0)],v=T-lakdi;
     if(T>=ch&&v<.3){const u=clamp((T-ch)/(lakdi-ch)),x=bich(1180,952,u),y=bich(846,950,u*u)-34*Math.sin(Math.PI*u);lagao(g,C,1);g.globalAlpha=clamp(1-v/.3);g.translate(x,y);g.rotate((-14-u*70)*Math.PI/180);chhaap(g,L.lk,roshni(T));g.globalAlpha=1;poora(g)}
     if(T<ch+1.0)await baazuTak(g,C,T,M,'babuji',0,P,{h:'b',mod:-1,cheez:T<ch?(g,r)=>{g.translate(-10,6);g.rotate(-14*Math.PI/180);chhaap(g,L.lk,r)}:null})}}],
  [A(6)-.35,{cam:JAO(CAM(1465,965,1,4.1,{sx:960,sy:600,D:40}),CAM(1465,962,1,3.8,{sx:960,sy:590,D:40})),log:{babuji:{haath:'neeche'}},upar:async(g,C,T,S,M,L)=>{const c=p=>khaaliChappal(1,p);L.c1??=await cheez(c(true),[-60,-50,120,100],4,[-220,-40,380]);const p1=A(6)+.62,p2=A(6)+1.55,u=naram(T,p1,p2);const at=(x,f)=>[x+(1455-x)*.34*u,996-u*80];
     for(const [x,f] of [[1380,-1],[1530,1]]){const [X,Y]=at(x,f);lagao(g,C,1);g.save();g.beginPath();g.moveTo(1240,915);g.quadraticCurveTo(1455,988,1670,915);g.lineTo(1670,1130);g.lineTo(1240,1130);g.closePath();g.clip();g.translate(X,Y);g.scale(1.35*f,1.35*(1-.1*u));chhaap(g,L.c1,roshni(T));g.restore();poora(g)}
     const aa=naram(T,A(6)-.15,p1-.06);for(const i of [0,1]){const [X,Y]=at(i?1530:1380),q=[bich(i?1512:1398,X+(i?6:-6),aa),bich(880,Y-20,aa)];await baazuTak(g,C,T,M,'babuji',i,q,{h:'b'})}}}],
  [A(6)+1.75,{cam:JAO(CAM(960,640,.8,1.22,{sy:560,D:20}),CAM(930,650,.8,1.05,{sy:565,D:-10}))}]
 ]}});

