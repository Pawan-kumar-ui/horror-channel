// Scene 7: naav chhoot jaayegi. Seedhe nishaan, Guddu ki galti, shaam ke aangan mein jhoolti Meenu, "Paar" do awaazon mein.
kahani(7,{lead:.5,tail:2.4,saath:{11:10},gaps:{1:.5,2:.6,3:1.1,4:1.3,5:.5,6:.5,7:.8,8:.6,9:.8,11:1.5}},S=>{const A=S.at,E_=S.end;
 const l1b=A(1,2)-.35,l2=A(2)-.35,l2b=A(2,1)-.3,l2c=A(2,2)-.25,l3=A(3)-.35,nav=A(3,1)+.1,l4=A(4)-.45,jh=A(4,3)-.3,l5=A(5)-1.7,l6=A(6)-.3,l7=A(7)-.3,l8=A(8)-.35,l9=A(9)-.3,l10=A(10)-.85,l12=A(12)-1.0,band=E_(10)+.05;
 // ---- subah: seedhi lakeer, darwaze se Meenu ke sirhaane tak ----
 const seedhi=[...Array(5)].map((_,i)=>({x:.50+i*.115-(i%2?-.03:.03),d:.07+i*.135+(i%2?-.03:.03),rot:-40,m:i%2?1:-1})),ruki=[{x:.985,d:.66,rot:-64,m:1},{x:.945,d:.74,rot:-60,m:-1}];
 SET.farsh3.nishaan=(g,C,t)=>{for(const q of [...seedhi,...ruki])farshNishaan(g,C,'munni',q.x<1.02&&q.d<.42?'raakh':'farsh',q.x,q.d,q.d>.62?118:140,q.m,{o:1})};
 const PK=[[206,888,128,1],[240,914,128,-1],[292,934,116,1],[326,962,116,-1],[372,984,60,1],[404,1004,60,-1]],pk=PK.map(([x,y,r,m],i)=>['munni',x,y,r,m,null,1,{o:i<2?1:.75,s:1.1}]);
 const mS={pose:'leti',kram:1,jagah:JAGL,aankhBand:[[0,999]],ex:'normal'},dS={pose:'soyiPeeth',jagah:JAGD};
 // ---- ponchhna ----
 const WP=[[500,690],[980,500],[1290,215]],W=T=>{let i=T<mit[0]+.5?0:T<mit[1]+.5?1:2,q=WP[i],o=WP[Math.max(0,i-1)],k=i?ss(mit[i]-.12,mit[i]+.08,T):1,b=T-l2;return [lerp(o[0],q[0],k)+70*Math.sin(b*15),lerp(o[1],q[1],k)+95*Math.cos(b*15)]},P5=[['munni',-.17,-.02,-26,1],['munni',.02,.06,-26,-1],['munni',.12,.17,-26,1]],mit=[l2+.2,l2+.8,l2+1.4];
 const mitao=async(g,C,T)=>{for(const [i,p] of P5.entries()){const u=ss(mit[i],mit[i]+.42,T);if(u<1)nishaan(g,C,p[0],'farsh',p[1],p[2],p[3],p[4],{o:1-u});if(u>0){const M=ZM(C,p[1],p[2]);g.save();g.setTransform(1,0,0,1,M[4],M[5]);g.rotate(-.12);g.lineCap='round';g.filter='blur(11px)';for(let k=0;k<7;k++){g.strokeStyle=`rgba(226,232,236,${.13*u*(1-.3*u)})`;g.lineWidth=20+26*hash(i*7+k);g.beginPath();const y=(k-3)*20;g.moveTo(-150-60*hash(k+i),y);g.quadraticCurveTo(0,y+22*(hash(k*3+i)-.5),150+70*hash(k*2+i),y-8);g.stroke()}g.restore();poora(g)}}};
 const gu={pose:'ukdoon',jagah:[[l2b-1,452,1022,.98],[l2b+.1,452,1022,.98]],p:1,kram:3,ex:'scared',kaanpe:.45,nazar:[[0,[-6,9,-3,0,6]],[l2b+1.0,[9,-3,5,2,-2]]],palak:[[l2b+1.0,l3]],haathChalao:baazuJa('guddu',0,t=>{const k=t<l2b+.95?1:0;return [-128+42*Math.sin(t*11)*k,306+7*Math.cos(t*11)*k]},{doosra:'ukdoon'})};
 // ---- deewar par koyla ----
 const din={khula:1,laltein:0,lakeer:5,nish:[]},G3=[752,1020,1.04];
 // ---- shaam ka aangan ----
 const MJ=KHADA(-1.05,10.2),GJ=KHADA(.2,9.7),am=t=>kf([[0,0],[jh,0],[jh+2.2,5],[A(5),4],[band,4],[band+.05,0,1.2]],t),jhool=t=>am(t)*Math.sin((t-jh)*1.55),shaam={kaal:.18,gate:.95,gharRoshni:1};
 const pair=[[-1.135,9.42,3,1],[-.965,9.4,-3,-1]];SET.aangan3.nishaan=(g,C,t)=>{if(t>=l4)for(const [x,d,r,m] of pair)nishaan(g,C,'munni','paala',x,d,r,m,{s:1.25})};
 const M7={pose:'jhoolti',haath:'god',fog:.1,jagah:MJ,ex:'normal',aankhBand:[[0,999]],jhool,nazar:[0,0,0,0,0],kram:1},G7={pose:'khade',fog:.08,jagah:[[l5+.1,...KHADA(2.5,9.4)],[l5+2.1,...GJ,2.0],[l12+.6,...GJ],[l12+2.2,...KHADA(.5,9.8),1.4]],ex:[[0,'sad'],[l7,'scared']],nazar:[[0,'meenu'],[l9+.2,'meenu']],kram:2,kaanpe:[[0,0],[band,0],[band+.2,.6]],palak:[[band,band+2]]},log={meenu:M7,guddu:G7};
 return {du:{daant:1},parda:[[l4,.5,.2,.7]],
 tracks:len=>AW3(S,len,{jheengur:[[0,0],[l4,0],[l4+.8,.5],[A(10)-.3,.42],[band,.35],[band+.04,0]],tr:[[chidiyaSun(len,l3-.2,l4-.3,.7),[[0,0],[l3-.2,0],[l3+.1,.1],[l4-.4,.08],[l4,0]],.3],
  [hawaSun(len,{jh:new Float32Array(Math.ceil(len/SR*KADAM_)+4).map((_,i)=>.2+.08*Math.sin(i/KADAM_*.6))},[[0,1]]),[[0,0],[l4,0],[l4+.8,.4],[band,.4],[band+.04,0]],.05],
  [jhaaduSun(len,[0,1,2,3,4,5].map(i=>[l2+.1+i*.68,.5,.6]).filter(([t])=>t<l2b+.6)),.12,.1],[saansSun(len,[[l1b+.5,'guddu',.9],[l2b+1.15,'guddu',1.1],[E_(12)+.35,'guddu',1]]),-4,.1],[charrSun(len,[[l2b+.75,.7,.7,0]]),-10,.2],
  [koylaSun(len,[[nav,.7,.9],[nav+.75,.5,.8],[A(3,2),.5,1],[A(3,2)+.55,.5,1],[A(3,2)+1.2,.45,1],[A(3,2)+1.7,.4,1]]),.12,.1],
  [naavCharr(len,jh,band,.8),[[0,0],[jh,.05],[jh+2,.13],[l6,.17],[l10,.22],[band-.02,.22],[band,0]],.25],[goonj(len),[[0,.03],[l2b+.8,.05],[l3,0],[l4,0],[l8,0],[l8+.6,.05],[band-.05,.1],[band,0]]]],
  dhun:{bich:[[0,0],[l4+.5,0],[l4+2,.05],[jh,.06],[l8,.06],[l10,0]],chup:[[l10+.2,S.total]]}}),
 shots:[
  [0,{set:'farsh3',du:{laltein:0,subah:.45,ghera:0,soye:['meenu','guddu'],ujala:.5},log:{},cam:(u,T)=>camBich(SET.farsh3.CAM(.62,.42,1050),SET.farsh3.CAM(1.24,.62,960),naram(T,A(1,1)-.1,l1b+.2))}],
  [l1b,{set:'kamra3',du:{laltein:0,subah:.6,meenuSoyi:0,nish:pk},log:{meenu:{...mS,kram:3},guddu:{pose:'khaat',jagah:[706,803,.88],kram:2,ex:'scared',kaanpe:.5,nazar:[[0,[-8,9,-4,1,4]],[A(1,3)-.1,[-8,4,-5,0,3]]]},dadi:dS},cam:JAO(RC(330,850,2.3),RC(560,720,1.85))}],
  [l2,{set:'upar5',du:{kism:'farsh',nish5:[],bich5:mitao,dhoop5:0,andhera5:.45},log:{},lao:async()=>({h:await cheez(pochhaGuddu(),[-1800,-420,2500,840],1.3,[-200,-600,800],.4)}),upar:(g,C,T,S_,M,L_)=>{const [x,y]=W(T),a=-166+3*Math.sin(T*15),r=a*Math.PI/180,X=x+Math.cos(r)*300*1.5,Y=y+Math.sin(r)*300*1.5;poora(g);g.save();g.translate(x+190,y+70);g.rotate(r);g.filter='blur(18px)';g.globalAlpha=.5;g.fillStyle='#050308';g.beginPath();g.ellipse(-300,0,1060,96,0,0,7);g.fill();g.restore();rakhCheez(g,L_.h,T,{x:X,y:Y,s:1.5,rot:a,R:.75})},cam:DHEERE(UP5(2700,0,.05),.05)}],
  [l2b,{set:'kamra3',du:{laltein:0,subah:.62,meenuSoyi:0,nish:[]},log:{meenu:mS,guddu:gu,dadi:dS},cam:(u,T)=>camBich(RC(860,680,1.35),RC(1030,670,1.35),ss(0,1,u))}],
  [l2c,{set:'kamra3',du:{laltein:0,subah:.62,meenuSoyi:0,nish:[]},log:{guddu:{...gu,haathChalao:undefined}},cam:DHEERE(RC(470,790,3.0),.05)}],
  [Math.max(l2c+1.5,A(2,2)+1.3),{set:'kamra3',du:{laltein:0,subah:.62,meenuSoyi:0,daant:0,nish:[]},log:{dadi:{pose:'leti',jagah:JAGD,ex:'naram',aankhBand:[[0,999]],jhuk:[[0,[-5,0,3]],[l2c+1.6,[2,0,0]]]}},cam:JAO(RC(1470,690,2.2),RC(1440,690,2.6))}],
  [l3,{set:'chaukhat',du:din,lao:async()=>{await koylaChitra();return {}},log:{guddu:{pose:'khade',jagah:G3,p:1,bhaap:false,kram:2,ex:'sad',nazar:[[0,[-2,9,-1,0,5]],[nav+.4,[-9,1,-5,0,0]],[A(3,2)+1.2,'cam']]}},beech:(g,C,T)=>{const k=(a,d)=>clamp((T-a)/d);koylaChitraDikhao(g,C,[k(nav,1.2),k(A(3,2)-.05,.95),k(A(3,2)+1.0,.8),k(A(3,2)+1.75,.35)])},cam:(u,T)=>camBich(CAM(735,600,1,2.3),CAM(395,500,1,2.05),naram(T,nav-.6,nav+.5))}],
  [l4,{set:'aangan3',du:shaam,log:{meenu:M7},cam:JAO(CAMM(-.3,8,.75,1.06,{sy:560,H:.2}),CAMM(-.85,8.6,.75,1.3,{sy:560,H:.2}))}],
  [l5,{set:'aangan3',du:shaam,log,cam:JAO(CAMM(-.4,10,.5,2.2,{sy:560,H:.2}),CAMM(-.42,10,.5,2.5,{sy:560,H:.2}))}],
  [l6,{set:'aangan3',du:shaam,log,cam:DHEERE(CAMM(-1.0,10.2,.62,5.4,{sy:560,H:.2}),.06)}],
  [l7,{set:'aangan3',du:shaam,log,cam:DHEERE(CAMM(.12,9.8,.84,4.6,{sy:560,H:.2}),.05)}],
  [l8,{set:'upar5',du:{kism:'paala',nish5:[['munni',-.09,.375,184,1],['munni',.085,.37,176,-1]],dhoop5:0,andhera5:.42},log:{},lao:async()=>({m:await cheez(meenuBaithiUpar(),[-56,-30,112,96],22,[0,-300,600],.2)}),upar:(g,C,T,S_,M,L_)=>{lagao(g,{Z:1,cx:960,cy:540,dz:0,D:0},1);poora(g);const k=C.upar/100*.98,X=960-C.x*C.upar,Y=540+(C.d+.34)*C.upar;g.save();g.translate(X+jhool(T)*k*.9,Y);g.rotate(Math.PI+jhool(T)*.012);g.scale(k,k);chhaap(g,L_.m,.6);g.restore()},cam:(u,T)=>camBich(UP5(1750,0,.09),UP5(1750,0,.27),naram(T,A(8,1)-.7,A(8,1)+.5))}],
  [l9,{set:'aangan3',du:shaam,log,cam:JAO(CAMM(-.46,9.4,.3,2.35,{sy:660,H:.2}),CAMM(-.46,9.4,.3,2.6,{sy:680,H:.2}))}],
  [l10,{set:'aangan3',du:shaam,log,cam:DHEERE(CAMM(-1.02,10.2,.66,7.2,{sy:560,H:.2}),.07)}],
  [l12,{set:'aangan3',du:shaam,log,cam:JAO(CAMM(-.3,9.4,.6,1.75,{sy:560,H:.2}),CAMM(-.4,9,.7,1.3,{sy:560,H:.2}))}]
 ]}});
