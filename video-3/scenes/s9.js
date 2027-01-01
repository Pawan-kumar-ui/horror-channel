// Scene 9: chauthi line. Darwaza -> aangan -> khet (sab chalte-chalte) -> yaad -> nadi ki lakeer.
// khet ke nishaan: DU.raaste = [{k, L:kataar, o, s, gehra}] ; DU.khaaliF(x,d) = jahan paudhe nahi ; DU.nadiD = nadi ka paas wala kinaara (metre)
SET.khet.nishaan=(g,C,t)=>{if(DU.nadiD!=null){const nd=kf(DU.nadiD,t,30),had=d=>[-400,400];const [s0,,yy]=nap(C,.0001),a=ZM(C,0,nd)[5],b=ZM(C,0,nd*3.2)[5];poora(g);const G=g.createLinearGradient(0,b,0,a);G.addColorStop(0,'rgba(92,116,134,0)');G.addColorStop(.14,'rgba(58,82,102,.9)');G.addColorStop(1,'#101f2e');g.fillStyle=G;g.beginPath();g.moveTo(-20,b);g.lineTo(1940,b);for(let i=0;i<=60;i++){const X=1940-i*33;g.lineTo(X,a+(Math.sin(i*.9)*3+Math.sin(i*.37+1)*5)*(16/nd))}g.fill();g.globalCompositeOperation='screen';for(let i=0;i<90;i++){const u=Math.pow(hash(i*1.7),1.3),y=lerp(b+4,a-3,u),x=330*.9+(hash(i*5.1)-.5)*(180+u*420),f=.5+.5*Math.sin(t*(1.1+hash(i)*2)+i*2);g.globalAlpha=.55*f;g.fillStyle='#dfeaf2';g.beginPath();g.ellipse(x,y,(8+30*u)*(.4+hash(i)),.9+1.6*u,0,0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 for(const {k,L:Z,o=1,s=1,gehra=0} of DU.raaste||[])for(const q of Z){if(gehra){const M=ZM(C,q.x,q.d),l=DUNIYA.pair[k];g.setTransform(...M);g.rotate(-q.rot*Math.PI/180);for(const [r,c] of [[.92,'rgba(236,246,252,.75)'],[.74,'rgba(70,88,102,.5)']]){g.fillStyle=c;g.beginPath();g.ellipse(0,0,l*r*.42,l*r*.74,0,0,7);g.fill()}poora(g)}nishaan(g,C,k,'paala',q.x,q.d,q.rot,q.m,{o,s});if(gehra)nishaan(g,C,k,'paala',q.x,q.d,q.rot,q.m,{o:.9,s:s*.96})}};
{const k0=SET.khet.khaali;SET.khet.khaali=(x,d)=>DU.khaaliF?DU.khaaliF(x,d):k0(x,d)}
kahani(9,{lead:.7,tail:1.2,gaps:{1:.5,2:.6,3:.9,4:.9,5:.7,6:.5,7:1.1,8:.35,9:1.5,11:.8,12:1.7,13:.5,14:2.9,15:.7,16:.5}},S=>{const A=S.at,E_=S.end;
 const D0=7.35,UPAR=(px,x,d)=>({upar:px,x,d,Z:1,D:0,dz:0,cx:930,cy:560});
 // chalna: [t0,t1] poore samay seedhi raftaar. J = jagah, x(t) = wahi jagah metre mein
 const W=(x0,x1,d,t0,t1,k=1)=>{const l=t1-t0,a=t0-.14*l,b=t1+.14*l,X=x0-(x1-x0)*.2,Y=x1+(x1-x0)*.2,P0=KHADA(X,d,k),P1=KHADA(Y,d,k);return {J:[[a,...P0],[b,...P1,b-a]],x:t=>{const u=(t-a)/(b-a);return X+(Y-X)*(u<.12?u*u/.2112:u>.88?1-(1-u)*(1-u)/.2112:(u-.06)/.88)}}};
 const LAL=(x,d)=>[x-.42,d-.12,.62],lalD=async(g,C,T,S,M)=>lalHaathMein(g,C,T,M,'dadi');
 const dadi={pose:'khade',haath:'laltein',ex:'normal',nazar:[-7,3,-2,0,1]},guddu={pose:'khade',ex:'sad',nazar:'dadi'};
 // raste ke nishaan: sab baayin (nadi) ki taraf
 const M0=(a,b,o={})=>kataar('meenu',[[b,RAAHD+.12],[a,RAAHD+.12]],{beej:4,teda:.12,...o}),C0_=(a,b)=>kataar('munni',[[b,RAAHD-.2],[a,RAAHD-.2]],{beej:9,teda:.4});
 // khatam hone ki jagah x = 0 : aakhri do nishaan Meenu ki taraf mude hue
 const KH_={m1:M0(.1,14),m2:M0(-14,-.15,{kadam:.36,beej:6}),c:[...C0_(.3,14),{x:.06,d:RAAHD-.2,rot:-28,m:1},{x:-.09,d:RAAHD-.19,rot:-14,m:-1}]};
 const dono=[{k:'meenu',L:M0(-60,30),o:.85},{k:'munni',L:C0_(-60,30),o:.85}];
 // sabse bada shot: nishaan paas se door, unke peeche-peeche
 const DOOR=[[5.4,3.4],[3.2,6.2],[.6,10.2],[-2.2,14],[-9,18]],doorR=[{k:'meenu',L:kataar('meenu',DOOR,{beej:4,teda:.12})},{k:'munni',L:kataar('munni',DOOR.map(([x,d])=>[x-.32,d-.12]),{beej:9,teda:.4})}],doorKhaali=(x,d)=>{for(let i=0;i<4;i++){const [a,b]=DOOR[i],[c,e]=DOOR[i+1],u=clamp(((x-a)*(c-a)+(d-b)*(e-b))/((c-a)**2+(e-b)**2));if(Math.hypot(x-a-(c-a)*u,d-b-(e-b)*u)<.75)return true}return false};
 const w4a=A(6)-.6,w4b=A(7)-.25,dv=u=>{const p=(DU_t)=>0;return p};
 const w4={t0:w4a,t1:w4b},pos4=t=>{const u=(t-w4a+.4)/(w4b-w4a+.8);return [lerp(1.35,-1.25,u),lerp(9.2,12.7,u)]};
 const J4=(dx,dd,k=1)=>{const a=pos4(w4a),b=pos4(w4b),f=(q)=>KHADA(q[0]+dx,q[1]+dd,k),X=[lerp(a[0],b[0],-.2),lerp(a[1],b[1],-.2)],Y=[lerp(a[0],b[0],1.2),lerp(a[1],b[1],1.2)],l=w4b-w4a;return [[w4a-.2*l,...f(X)],[w4b+.2*l,...f(Y),1.4*l]]};
 // chalte hue shot
 const chalta=(t0,t1,x0,v=.62)=>{const x1=x0-v*(t1-t0),d=W(x0,x1,D0,t0,t1),g=W(x0+.98,x1+.98,D0-.1,t0,t1);return {x:d.x,log:{dadi:{...dadi,jagah:d.J},guddu:{...guddu,jagah:g.J}},du:{kaal:.3,laltein:t=>LAL(d.x(t),D0),raaste:dono}}};
 const t7=A(7)-.25,t8=A(8)-.2,t9=A(9,1)-.1,t10=A(10)-1.7,ruk=E_(10)-.5,t11=A(11)-.25,t12=A(12)-.35,y1=A(13)-.4,y2=A(13,3)-.2,y3=A(14)-.2,y4=A(14,4)-.25,y5=E_(14)+.5,t15=A(15)-.5,t16=A(16)-.2,t17=A(17)-.15,t18=A(17,4)-.35;
 const s7=chalta(t7,t8,3.6),s8=chalta(t8,t9,1.3),s9=chalta(t9,t10,-.2),s15=chalta(t15,t16,3.8,.5),s16=chalta(t16,t18,.6,.5);
 const s7l={...s7.log,dadi:{...s7.log.dadi,ex:'naram',nazar:[[0,[-7,3,-2,0,1]],[A(7,1)-.4,[-6,-1,-2,0,-2]]]}};
 const kad=[];for(const [a,b] of [[w4a,t10],[t15,S.total-.3]])for(let t=a,i=0;t<b;t+=.56,i++)kad.push([t,.5+.18*(i%2),i%2?.16:-.16]);
 const nx=t=>lerp(4.6,-.05,naram(t,t10-1.2,ruk));
 const roR=t=>1-naram(t,A(14,1)+.7,A(14,1)+1.1);
 // peeche se: nadi ki lakeer
 const J18=(x,k)=>{const a=KHADA(x,5.2),b=KHADA(x*.86-.05,7.6),l=S.total-t18;return [[t18-.2*l,...a],[S.total+.2*l,...b,1.4*l]]};
 return {du:{daant:0},parda:[[y1,.5,.12,.6,'bhaap'],[t15,.5,.12,.6,'bhaap']],
 tracks:len=>AW3(S,len,{jheengur:[[0,0],[w4a,.0],[w4a+1,.35],[t10,.3],[ruk-.1,.3],[ruk+.1,0]],tr:[
  [raakhDabSun(len,kad),.32,.05],[charrSun(len,[[A(5)-.2,1.2,.9,0]]),-10,.2],
  [hawaSun(len,{jh:new Float32Array(Math.ceil(len/SR*KADAM_)+4).map((_,i)=>{const t=i/KADAM_;return .12+.3*ubhar(t,y5-.3,y5+.3,t15-.2,t15+.8)+.12*ubhar(t,w4a,w4a+1.5,w4b,w4b+1)})},[[0,.35],[A(5)-.3,.5],[w4a,1]]),[[0,.25],[w4a,.8],[y1,.35],[y5,1.2],[t15,.8]],.05],
  [saansSun(len,[[A(2)-.5,'guddu',.7],[E_(4)+.3,'guddu',.7],[ruk+1.1,'guddu',.8]]),-6,.1],
  [paaniSun(len,[...Array(Math.ceil((y5-y1)/1.6))].map((_,i)=>[y1+.2+i*1.6,1.3,.5])),[[0,0],[y1-.1,0],[y1+.5,.16],[y5,.16],[y5+.6,.05],[t15,0],[t18,0],[t18+1.5,.07]],.2],
  [naavCharr(len,y1+.6,A(14,5)-.2,.8),[[0,0],[y1,.22],[y5,.2]],.2],[goonj(len),[[0,0],[t10,0],[ruk+.2,0],[ruk+1.2,.08],[t11+.4,.1],[E_(11),.05],[y4,.03],[E_(14)-.7,.13],[E_(14)+.2,0]]]],
  dhun:{bich:[[0,.03],[A(3),.05],[w4a,.05],[t10-.5,.05],[ruk-.3,0],[A(12),0],[A(12)+1,.045],[y5-.4,.05],[y5,0],[t15,0],[t15+1,.055],[S.total-1,.05]],lori:[],chup:[[ruk,A(11)]]}}),
 shots:[
  [0,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{dadi:{pose:'khade',haath:'chaukhat',ex:'scared',jagah:[1336,1010,1.12],p:1,bhaap:false,kaanpe:.5,nazar:[[0,[-5,7,-3,0,4]],[A(1)-.1,'guddu']]},guddu:{pose:'khade',ex:'scared',jagah:[640,1020,1.04],p:1,bhaap:false,nazar:[[0,[7,6,3,0,3]],[A(1,1),[3,8,2,0,6]]]}},cam:JAO(CAM(1310,560,1,1.9),CAM(985,600,1,1.18))}],
  [A(2)-.35,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{guddu:{pose:'khade',ex:'sad',jagah:[640,1020,1.04],p:1,bhaap:false,aansu:[[0,0],[A(2,4),1,1.2]],nazar:[[0,[4,8,3,0,7]],[A(2,1)+.1,[6,3,3,0,2]],[A(2,4)-.1,[-2,9,-2,0,9]]]}},cam:DHEERE(CAM(690,665,1,2.15),.07)}],
  [A(3)-.3,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5},log:{dadi:{pose:'khade',haath:'chaukhat',ex:'naram',jagah:[1336,1010,1.12],p:1,bhaap:false,kaanpe:.4,nazar:[[0,[-7,4,-3,0,3]],[A(3,1)-.05,[0,2,0,0,0]]]}},cam:DHEERE(CAM(1310,500,1,2.5),.08)}],
  [A(4)-.25,{set:'chaukhat',du:{khula:1,bhor:.75,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{},cam:JAO(CAM(985,960,1,2.5),CAM(965,860,1,1.9))}],
  [A(5)-.5,{set:'aangan3',du:{kaal:.35,gate:[[0,.1],[A(5)-.5,1,.8]],laltein:[1.55,7.2,.6]},log:{maa:{pose:'peethKhade',bhaap:false,jagah:[[A(5)-1.2,...KHADA(1.0,8.6)],[A(5)+2.6,...KHADA(-2.2,17.4),3.8]],dikhe:[[0,1],[A(5)+2.2,0,.4]]},babuji:{pose:'peethKhade',bhaap:false,kapde:{neele:false,muffler:'gale'},jagah:[[A(5)-1.3,...KHADA(-.1,9.2)],[A(5)+2.0,...KHADA(-2.6,17.4),3.3]],dikhe:[[0,1],[A(5)+1.7,0,.4]]}},cam:JAO(CAMM(-.6,8,.85,1.05,{sy:560,H:.2}),CAMM(-.9,8.4,.85,1.16,{sy:560,H:.2}))}],
  [A(5,1)-.2,(()=>{const a=A(5,1)-.2,b=A(5,3)-.2,w=W(1.5,-.5,7.1,a,b),h=W(2.5,.5,7.0,a,b);return {set:'aangan3',du:{kaal:.35,gate:1,laltein:t=>LAL(w.x(t),7.1)},log:{dadi:{...dadi,jagah:w.J},guddu:{...guddu,ex:'scared',jagah:h.J}},upar:lalD,cam:(u,T)=>CAMM(w.x(T)*.8+.1,7.1,.85,1.5,{sy:570,H:.15})}})()],
  [A(5,3)-.2,{set:'khet',du:{kaal:.3,laltein:t=>[2.2-.5*(t-A(5,3)),6.6,.6],raaste:dono},log:{},cam:(u)=>UPAR(400,lerp(1.4,.3,u),RAAHD+.02)}],
  [w4a,{set:'khet',du:{kaal:.3,laltein:t=>{const q=pos4(t);return [q[0]-.42,q[1]-.12,.62]},raaste:doorR,khaaliF:doorKhaali},log:{dadi:{...dadi,jagah:J4(0,0)},guddu:{...guddu,jagah:J4(.95,-.1)}},upar:lalD,cam:(u)=>CAMM(lerp(.6,-.6,u),12,1.5,lerp(.93,1.0,u),{sy:500,H:.75})}],
  [t7,{set:'khet',...s7,log:s7l,upar:lalD,cam:(u,T)=>CAMM(s7.x(T)+.12,D0,1.16,2.35+.12*u,{sy:520,H:0})}],
  [t8,{set:'khet',...s8,upar:lalD,cam:(u,T)=>CAMM(s8.x(T)+.35,D0,.92,1.55+.08*u,{sy:560,H:.05})}],
  [t9,{set:'khet',...s9,upar:lalD,cam:(u,T)=>CAMM(s9.x(T)+.12,D0,.34,4.1,{sy:600,H:.55})}],
  [t10,{set:'khet',du:{kaal:.3,laltein:t=>[nx(t)+.95,6.9,.6],raaste:[{k:'meenu',L:KH_.m1,o:.85},{k:'munni',L:KH_.c,o:.9},{k:'meenu',L:KH_.m2,gehra:1,s:1.06}]},log:{},cam:(u,T)=>UPAR(480+70*naram(T,ruk,ruk+3),nx(T),RAAHD-.02)}],
  [t11,{set:'khet',du:{kaal:.3,laltein:[.55,6.9,.6],raaste:[{k:'meenu',L:KH_.m1,o:.85},{k:'munni',L:KH_.c,o:.9},{k:'meenu',L:KH_.m2,gehra:1,s:1.06}]},log:{},cam:(u,T)=>UPAR(lerp(640,820,u),lerp(-.45,-1.35,naram(u,0,1)),RAAHD+.1)}],
  [t12,{set:'khet',du:{kaal:.32,laltein:LAL(-12,D0),raaste:[{k:'meenu',L:kataar('meenu',[[4,RAAHD+.12],[-40,RAAHD+.12]],{beej:6}),gehra:1}]},log:{dadi:{...dadi,haath:'laltein',kapde:[[0,{haath:'laltein'}],[E_(12)+.1,{haath:'laltein+muh'}]],ex:[[0,'normal'],[E_(12),'scared']],jagah:KHADA(-12,D0),nazar:[[0,[2,8,1,0,5]],[A(12)-.1,'guddu'],[E_(12)+.2,[0,1,0,0,-1]]]},guddu:{...guddu,ex:'scared',jagah:KHADA(-11.05,D0-.1),nazar:[[0,[-4,9,-2,0,8]],[A(12)-.2,'dadi']]}},upar:lalD,cam:JAO(CAMM(-11.55,D0,.95,1.75,{sy:560}),CAMM(-11.6,D0,1.05,2.05,{sy:550}))}],
  [y1,{set:'yaad',du:{rona:1},log:{},cam:JAO(CAM(960,540,1,1),CAM(1000,600,1,1.22))}],
  [y2,{set:'yaad',du:{rona:1},log:{},cam:DHEERE(CAM(1190,690,1,2.7),.07)}],
  [y3,{set:'yaad',du:{rona:roR},log:{},cam:JAO(CAM(1085,680,1,2.0),CAM(1100,700,1,2.35))}],
  [y4,{set:'yaad',du:{toot:[[0,0],[E_(14)-.75,1,1.5]]},log:{},cam:JAO(CAM(700,610,1,1.45),CAM(480,700,1,2.3))}],
  [y5,{set:'yaad',du:{toot:.55,khaaliNaav:1},log:{},cam:JAO(CAM(1040,800,1,2.0),CAM(1020,760,1,1.6))}],
  [t15,{set:'khet',...s15,log:{...s15.log,dadi:{...s15.log.dadi,ex:'naram',aansu:0,nazar:[[0,[-7,3,-2,0,1]],[A(15,1)-.2,'guddu'],[A(15,2)-.1,[-7,1,-2,0,-1]]]}},upar:async(g,C,T,S,M)=>{await lalD(g,C,T,S,M);dadiAansu(g,C,M,T,A(15)+.2,1)},cam:(u,T)=>CAMM(s15.x(T)+.1,D0,1.18,2.5+.15*u,{sy:520})}],
  [t16,{set:'khet',...s16,log:{dadi:{...s16.log.dadi,ex:'naram',nazar:[[0,[-7,3,-2,0,1]],[A(17)-.1,'guddu'],[A(17,1),[-5,6,-2,0,4]]]},guddu:{...s16.log.guddu,ex:'sad'}},upar:async(g,C,T,S,M)=>{await lalD(g,C,T,S,M);dadiAansu(g,C,M,T,t16-9,1)},cam:(u,T)=>CAMM(s16.x(T)+.42-.3*naram(T,t17-.2,t17+1.2),D0,.98+.12*naram(T,t17-.2,t17+1.2),1.75+.35*naram(T,t17-.2,t17+1.6),{sy:545})}],
  [t18,{set:'khet',du:{kaal:.42,raah:'khadi',laltein:t=>{const u=(t-t18)/(S.total-t18);return [-.95,lerp(5.6,7.2,u)-.1,.62]},nadiD:t=>lerp(24,15,(t-t18)/(S.total-t18)),raaste:[{k:'meenu',L:kataar('meenu',[[.15,2],[.15,14]],{beej:4}),gehra:1}],khaaliF:(x,d)=>Math.abs(x)<.78||d>DU.nadiD(DU._t||t18)-1.5},log:{dadi:{pose:'peethKhade',haath:'laltein',jagah:J18(-.5,1),bhaap:false},guddu:{pose:'peethKhade',jagah:J18(.62,1),bhaap:false}},upar:lalD,cam:JAO(CAMM(0,6.6,1.0,1.0,{sy:640,H:.45}),CAMM(0,8,1.1,1.12,{sy:620,H:.6}))}]
 ]}});
