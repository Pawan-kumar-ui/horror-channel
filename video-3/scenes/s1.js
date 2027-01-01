// Scene 1: paanch andar, bahar shoonya. Pehla frame hi raakh ka. Music nahi.
kahani(1,{lead:.25,tail:.6,gaps:{1:-.05,2:-.05,3:.55,4:.6,5:.75,6:2.2}},S=>{const A=S.at,E_=S.end;
 const GJ=[728,838,.92],MJ=[1196,838,.92],kheench=A(1,2)-.05,b5=A(5)-.4,b6=A(6)-.4,peeth=A(6,1)-.35,sh=E_(6)+.45,bikhar=A(7)-.75;
 // haath: teesri, chauthi lakeer chhoo kar, paanchvi kheenchta hai. [x,y] duniya mein
 const hx=[[0,LAKX(2)+8],[A(1,1)-.25,LAKX(3)+8,.25],[kheench-.3,LAKX(4)+4,.25],[kheench+.95,LAKX(4)+30,.6]],hy=[[0,470],[A(1,1)-.25,452,.12],[A(1,1)-.1,474,.15],[kheench-.3,428,.26],[kheench,522,.62],[kheench+.95,640,.7]];
 const haath=baazuJa('guddu',0,t=>dhadMein(GJ,340,kf(hx,t),kf(hy,t)),{cheez:koylaTukda});
 const guddu={pose:'ukdoon',jagah:GJ,p:1,bhaap:false,kram:2,ex:'scared',haathChalao:haath,nazar:[[0,[-7,1,-4,0,0]],[kheench+.75,[8,1,4,0,0]],[A(1,4)-.2,[7,9,3,1,5]],[A(3)-.2,'meenu'],[A(3)+.75,[6,10,3,1,6]]],kaanpe:.35},
  meenu={pose:'ukdoon',jagah:MJ,p:1,bhaap:false,kram:1,ex:'scared',nazar:[[0,'guddu'],[A(1,4),[-7,9,-3,0,5]],[A(2)+.15,[-7,-2,-4,0,-1]],[E_(2)+.1,'guddu'],[A(3)+.8,[-7,9,-3,0,5]]]};
 const bachche={guddu,meenu},andar={khula:1,bhor:.45,laltein:0,lakeer:3.35,nish:CHK_ANDAR},lk=(g,C,T)=>lakeerBadhe(g,C,4,ss(kheench+.03,kheench+.6,T));
 // upar se: teen subah, teen alag kataar. sab andar
 const sub=[[['munni',.02,.26,184,1],['munni',.12,.09,176,-1],['munni',-.01,-.06,182,1]],[['munni',-.2,.26,150,-1],['munni',-.06,.11,196,1],['munni',-.1,-.06,172,-1]],[['munni',.24,.26,200,1],['munni',.12,.09,186,-1],['munni',.16,-.06,168,1]]],n1=A(4)+1.45,n2=A(4)+2.85,kab=T=>T<n1?0:T<n2?1:2;
 const raatein=[[0,0],[n1-.3,.93,.28],[n1+.04,0,.45],[n2-.3,.93,.28],[n2+.04,0,.45]];
 const subah4=(g,C,T)=>{for(const [k,x,d,r,m] of sub[kab(T)])nishaan(g,C,k,'raakh',x,d,r,m,{s:1.25})};
 const donoN=[['meenu',-.16,.0,4,1],['meenu',-.02,.2,-3,-1],['munni',.2,-.02,8,1],['munni',.3,.12,-6,-1],['munni',.2,.25,4,1]];
 return {parda:[[sh,.25,.02,.12]],
 tracks:len=>AW3(S,len,{tr:[[koylaSun(len,[[A(1,1)-.13,.08,.5],[.1,.07,.5],[kheench,.62,1]]),.3,.08],[saansSun(len,[[E_(1)+.0,'guddu',.5],[E_(3)+.15,'guddu',.8],[peeth+.3,'guddu',.8],[E_(6)-.1,'guddu',.7]]),-5,.1],[raakhDabSun(len,[[n1,.35,0],[n2,.35,.1],[b5+.5,.35,-.2]]),.35],
  [hawaSun(len,{jh:new Float32Array(Math.ceil(len/SR*KADAM_)+4).fill(.25)},[[0,.3]]),[[0,.12],[b6,.2],[b6+1,.6],[sh-.2,.5],[sh,0],[bikhar,0],[bikhar+.5,.5],[S.total,.3]],.05],[goonj(len),[[0,0],[A(5,2)-.2,0],[A(5,3),.08],[b6,.05],[E_(6),.09],[sh-.05,.1],[sh+.02,0]]],[raakhDabSun(len,[[bikhar,.9,0],[bikhar+.5,.7,-.3]]),.4,.1]]}),
 shots:[
  [0,{set:'chaukhat',du:andar,log:bachche,beech:lk,cam:JAO(CAM(945,655,1,1.36),CAM(935,645,1,1.46))}],
  [A(2)-.18,{set:'chaukhat',du:{...andar,lakeer:5},log:bachche,cam:DHEERE(CAM(1150,575,1,2.5),.05)}],
  [A(3)-.15,{set:'chaukhat',du:{...andar,lakeer:5},log:bachche,cam:(u,T)=>camBich(CAM(715,585,1,2.6),CAM(800,640,1,1.95),naram(T,A(3)+.65,E_(3)+.4))}],
  [A(4)-.35,{set:'upar5',du:{andhera5:raatein,bich5:(g,C,T)=>subah4(g,C,T)},log:{},cam:(u,T)=>camBich(UP5(1000,.06,.14),T>n2?UP5(1500,.14,.06):UP5(1060,.05,.12),T>n2?naram(T,n2+.2,A(5)-.4):ss(0,1,u))}],
  [b5,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{},cam:(u,T)=>camBich(CAM(945,655,1,1.36),CAM(960,860,1,2.5),naram(T,A(5,2)-.7,A(5,2)+.9))}],
  [A(5,3)-.2,{set:'upar5',du:{nish5:donoN},log:{},cam:JAO(UP5(1650,.08,.12),UP5(1850,-.02,.13)),sabse:(g,C,T)=>{const k=naram(T,A(5,3)+.2,A(5,3)+1.1);poora(g);const X=960+(-.09-C.x)*C.upar,Y=540-(.13-C.d)*C.upar;g.globalCompositeOperation='multiply';const G=g.createRadialGradient(X,Y,180,X,Y,620);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(1,mixc('#ffffff','#46566e',k));g.fillStyle=G;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='source-over'}}],
  [b6,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{},cam:(u,T)=>camBich(CAM(960,830,1,1.7),CAM(960,560,1,3.0),ss(0,1,u))}],
  [peeth,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{guddu:{pose:'peethKhade',jagah:[960,812,.8],p:1,bhaap:false,kaanpe:.5}},cam:JAO(CAM(960,640,1,1.75),CAM(960,610,1,1.06))}],
  [sh,{lao:async()=>({P:await raakhAkshar('राख',470)}),kinaraNahi:1,draw:async(g,t,T,sh_)=>raakhAksharDikhao(g,sh_.L.P,t,bikhar-sh)}]
 ]}});
