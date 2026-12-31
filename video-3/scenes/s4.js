// Scene 4: adhoori lori. Laltein, chhat par naav jaisi parchhai, "Phir?", do khade pair.
kahani(4,{lead:.7,tail:1.1,gaps:{1:.55,2:.25,3:1.0,4:.5,5:.9,7:.7,8:.35,9:.35,10:.35,12:.6}},S=>{const A=S.at,E_=S.end;
 const so=A(6)-.4,phir=A(7),khule=phir+.4,uth=A(4)-.45;
 const pair=[['munni',1046,922,88,1,null,1,{s:1.5,o:.95}],['munni',1052,962,94,-1,null,1,{s:1.5,o:.95}]],raah=[[196,892,196,1],[250,908,166,-1],[334,968,122,1],[470,1016,96,-1],[618,1004,84,1],[762,1020,92,-1],[900,984,70,1]].map(([x,y,r,m],i)=>['munni',x,y,r,m,null,1,{o:i<2?1:.42}]);
 const nish=[...raah,...pair];
 const meenu={pose:[[0,'leti'],[uth,'khaat'],[so,'leti']],jagah:t=>t>=uth&&t<so?[522,803,.9]:JAGL,kram:1,ex:[[0,'sad'],[uth,'half'],[so,'sad'],[A(9)-.2,'scared']],aankhBand:[[1.6,A(2)+.2],[A(3)-.3,uth],[so,khule]],nazar:[[0,NL.mChhat],[uth,'dadi'],[so,NL.mSuno],[A(9)-.2,NL.mG],[E_(11)+.75,NL.mNeeche]],haath:null};
 const guddu={pose:'leta',jagah:JAGL,kram:2,ex:[[0,'sad'],[phir,'scared'],[A(8)-.3,'sad'],[A(10)-.3,'scared']],aankhBand:[[A(2)+.6,A(4)],[A(6,1)+.2,khule+.12],[A(8)-.2,A(9)+.1]],nazar:[[0,NL.gChhat],[A(4),NL.gKhaali],[phir,NL.gKhaali],[A(9),NL.gM],[E_(11)+1.0,NL.gNeeche]]};
 const dadi={pose:[[0,'baithe'],[so,'leti']],haath:'shawl',jagah:t=>t<so?[1628,803,.95]:JAGD,ex:[[0,'naram'],[A(5)-.5,'normal'],[so,'naram']],nazar:[[0,[-6,3,-3,0,1]],[A(3)-.2,[-5,-3,-1,-1,-2]],[E_(3)+.25,[-2,6,0,2,2]],[A(5)-.45,[-9,0,-3,0,1]],[A(5,1),[-9,2,-4,0,2]],[so,[-9,-3,0,0,0]]],aankhBand:[[so,phir+1.4]]};
 const log={meenu,guddu,dadi},lal=[[0,1],[so,.36]],naav=(g,C,T)=>naavParchhai(g,C,T,kf([[0,0],[.6,.5],[E_(3)-.5,.5],[E_(3)+.5,0,.8]],T));
 const wide=RC(960,590,1.06);
 return {du:{laltein:lal,meenuSoyi:0,daant:0,nish:[]},parda:[[so,.4,.12,.5]],
 tracks:len=>AW3(S,len,{jheengur:[[0,.7],[E_(6),.7],[E_(6)+.25,0],[S.total,0]],tr:[[loriSun(len,[[0,A(2)-.05,E_(2,0)+.5],[1,A(2,1)-.05,E_(2,1)+.5],[2,A(3)-.05,E_(3)+.4]]),.1,.45],[naavCharr(len,A(2,1)-.3,E_(3)+.2,.7),.12,.3],  [saansSun(len,[[khule+.05,'guddu',.8],[E_(11)+1.2,'meenu',.9],[E_(12)+.1,'guddu',.8]]),-4,.1],[goonj(len),[[0,0],[E_(11)+.9,0],[A(12),.09],[E_(12),.12],[A(13),.06],[S.total,.02]]]],
  dhun:{bich:[[0,0],[1,.05],[A(2)-.4,.04],[E_(3),.03],[E_(3)+.1,0],[A(8),0],[A(9),.05],[E_(11),.07],[E_(11)+.2,0]],chup:[[E_(6)+.1,A(7)+1]]}}),
 shots:[
  [0,{set:'kamra3',log,upar:naav,cam:DHEERE(RC(960,560,1.02),.07)}],
  [A(2)-.35,{set:'kamra3',log,upar:naav,cam:JAO(RC(1500,560,1.65),RC(1560,560,1.85))}],
  [Math.max(A(2,1)-.25,A(2)+1.6),{set:'kamra3',log,upar:naav,cam:JAO(RC(990,330,1.75),RC(890,310,1.75))}],
  [A(3)-.3,{set:'kamra3',log,upar:naav,cam:JAO(RC(1590,510,2.4),RC(1615,500,2.75))}],
  [uth,{set:'kamra3',log,cam:JAO(RC(640,640,1.95),RC(660,630,2.1))}],
  [A(5)-.45,{set:'kamra3',log,cam:DHEERE(RC(1610,500,3.0),.06)}],
  [so,{set:'kamra3',du:{nish},log,cam:(u,T)=>camBich(RC(960,570,1.0),wide,naram(T,so,E_(6)+.2))}],
  [A(8)-.35,{set:'kamra3',du:{nish},log,cam:DHEERE(RC(640,700,2.15),.04)}],
  [A(9)-.3,{set:'kamra3',du:{nish},log,cam:DHEERE(RC(530,720,3.5),.05)}],
  [A(10)-.25,{set:'kamra3',du:{nish},log,cam:DHEERE(RC(735,680,3.4),.05)}],
  [A(11)-.3,{set:'kamra3',du:{nish},log,cam:JAO(RC(620,710,2.2),RC(660,740,2.05))}],
  [A(12)-.35,{set:'kamra3',du:{nish},log:{dadi},lao:async()=>({sir:await aageSir('guddu')}),cam:JAO(RC(1085,890,2.9),RC(1075,915,3.2)),sabse:async(g,C,T,S,M,L)=>{poora(g);g.globalAlpha=1;const y=760+7*Math.sin(T*1.3);g.save();g.translate(270-46*clamp((T-A(12))/5),y);g.rotate(.1);g.scale(3.5,3.5);g.filter='brightness(.5)';g.drawImage(L.sir.b,...L.sir.V);g.filter='none';g.restore()}}],
  [A(13)-.35,{set:'kamra3',du:{nish},log,cam:JAO(RC(1200,760,1.75),RC(1290,740,1.95))}],
  [A(13,1)-.25,{set:'kamra3',du:{nish},log,upar:(g,C,T)=>letiAansu(g,C,T,A(13,1)+.1,1),cam:DHEERE(RC(1430,700,3.7),.06)}]
 ]}});
