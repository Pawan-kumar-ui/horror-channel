// Scene 3: aankh band karke. Subah, mazaak se shuru, dadi ke dar par khatam.
SET.farsh3.nishaan=(g,C,t)=>{const K=SET.farsh3.raste3;if(K)NIS3(g,C,'munni',K)};
kahani(3,{lead:.6,tail:1.5,gaps:{1:.55,2:2.1,3:.75,4:.7,5:.8,7:.95,8:.75}},S=>{const A=S.at,E_=S.end;
 const pair1=A(1,1)-.1,naav=A(1,2)-.12,gud=A(2)-.25,hath=E_(2)+.5,l3=A(3)-.3,l3b=A(3,1)-.25,l4=A(4)-.35,l4b=A(4,1)-.2,l5=A(5)-.4,l6=A(6)-.3,chal=A(6,1)-.1,dono=A(6,2)-.25,l7=A(7)-.45,gir=E_(7)+.45,l8=E_(7)+.2,kh=A(8,2)-.15,l9=A(9)-.2;
 const din={khula:1,laltein:0,lakeer:1.35,raakh:1},GJ=[728,838,.92];
 const uj=(g,C,T)=>{};
 // dhaage wala haath: nok (178,14)
 const cheezH=()=>cheez(chutkiG(),[-900,-300,1300,760],1.5,[300,-500,900],.5);
 const nok=(X,Y,s,ulta)=>({x:X-(ulta?-1:1)*178*s,y:Y-14*s});
 const haathRakh=(g,L,T,X,Y,s,ulta,rot=0)=>{poora(g);g.save();g.translate(X,Y);g.scale(ulta?-1:1,1);g.rotate(rot*Math.PI/180);g.translate(-178*s,-14*s);rakhCheezSth(g,L,T,s);g.restore();poora(g)};
 const px=(C,x,d)=>[960+(x-C.x)*C.upar,540-(d-C.d)*C.upar];
 // Meenu aankh band karke: darwaze se hamari taraf, ladkhadati
 const MK=[[0,900,836,.8],[l6+.2,900,836,.8,.1],[l6+1.35,765,905,.89,1.1],[l6+2.5,860,985,.98,1.1]],NM=[['munni',.3,.12,186,1],['munni',.44,.46,166,-1],['munni',.33,.84,186,1]],NK=[['meenu',-.2,.08,204,1],['meenu',-.42,.36,190,-1],['meenu',-.36,.66,160,1],['meenu',-.2,.92,172,-1]],MKN=(g,C,T)=>NK.forEach(([k,x,d,r,m],i)=>{const u=(T-l6-[.65,1.2,1.75,2.3][i])/.25;if(u>0)chkNishaan(g,C,k,x,d,r,m,{u:clamp(u)})}),SAB=[...NM,...NK];
 // sirf pair: [kab tikta, x, d, rot, m]
 const kadam=[[chal-.6,-.20,.30,196,1],[chal+.15,.02,.17,168,-1],[chal+.9,-.05,-.02,176,1],[chal+1.65,.17,-.12,150,-1],[chal+2.4,.22,-.33,176,1]].map(k=>k);
 const EK=[['munni',.17,.36,196,1],['munni',.27,.2,164,-1],['munni',.21,.04,188,1],['munni',.36,-.1,146,-1],['munni',.34,-.27,184,1]],DO=[['meenu',-.42,.36,196,1],['meenu',-.28,.17,164,-1],['meenu',-.35,-.03,188,1],['meenu',-.17,-.2,146,-1]];
 const teda=kataar('munni',[[.62,.06],[.9,.8],[.45,1.3],[.14,1.55],[.5,1.95],[1.35,2.05],[2.1,1.75],[2.5,2.3],[2.62,3.06],[3.05,2.7]],{teda:.8,beej:5});SET.farsh3.raste3=teda;
 const upN=async z=>{seed3=5;return chitra(z(),[-50,-50,110,100],12)};let U=null,H=null;
 const uk=async(g,t,Q,M)=>{M();g.translate(96,176);g.rotate(-1.75+.05*Math.sin(t*2));g.drawImage(U.b,...U.V);M();const h=.5+.5*naram(t,A(5,2)-.4,A(5,2));g.translate(88,166);g.rotate(3.3+.06*Math.sin(t*5));g.scale(.9*h,.9);g.drawImage(H.b,...H.V);M()};
 const jh=t=>{const w=Math.sin((t-l9)*4.4);return [-178+74*w,222-8*Math.abs(w),14+20*w]},DJ=T=>lerp(1240,930,naram(T,l9+1.4,S.total-2.2)),MIT=x=>{for(let t=l9+.4;t<S.total;t+=.1)if((DJ(t)-240-960)/430<x)return t;return S.total};
 const jhAwaaz=[];for(let t=l9+.1;t<S.total-.8;t+=1.428/2)jhAwaaz.push([t,.55,.8]);
 return {du:{daant:1},parda:[[0,0,0,.5]],
 tracks:len=>AW3(S,len,{tr:[[chidiyaSun(len,0,S.total,.8),[[0,.12],[gir-.1,.12],[gir+.1,.03],[S.total,.05]],.3],[chulhaSun(len),[[0,.035],[pair1-.1,.035],[pair1,.12],[naav,.06],[gud,.03],[gir,0]]],[sharaaratSun(len,.4,l5-.6),[[0,.075],[l3b-.3,.075],[l3b,.05],[l5-1,.06],[l5-.6,0]],.15],
  [raakhDabSun(len,[...kadam.map(k=>[k[0]-.02,.8,k[1]]),[l4+1.0,.8,.2]]),.5,.1],[lotaSun(len,gir+.38),.42,.25],[jhaaduSun(len,jhAwaaz),.2,.08],[hawaSun(len,{jh:new Float32Array(Math.ceil(len/SR*KADAM_)+4).fill(.25)},[[0,.3]]),[[0,.1],[dono,.1],[E_(6),.35],[gir,.3],[S.total,.2]],.05],[goonj(len),[[0,0],[E_(6),0],[A(7),.08],[gir,.05],[gir+.1,0],[A(9),.05],[S.total,.07]]],
  [saansSun(len,[[gir+.75,'meenu',.9]]),-5,.1]]}),
 shots:[
  // 1 poora: Guddu ukdoon, raakh ke paas, dhaaga haath mein
  [0,{set:'chaukhat',du:{...din,nish:CHK_ANDAR},log:{guddu:{pose:'ukdoon',haath:'daayan',jagah:[790,838,.92],p:1,bhaap:false,ex:'half',nazar:[[0,[7,10,4,1,6]]],haathChalao:baazuJa('guddu',1,t=>dhadMein([790,838,.92],340,930+4*Math.sin(t*3),905),{min:80,cheez:async(g,ks,Li,R,t)=>{g.strokeStyle='#c8362c';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(-8+4*Math.sin(t*4),40,4+5*Math.sin(t*3),74);g.stroke()}})}},cam:JAO(CAM(945,655,1,1.36),CAM(925,730,1,1.72))}],
  // 2 paas: dhaaga edi se ungli tak
  [Math.min(1.9,A(1,1)-1.6),{set:'upar5',du:{nish5:[['munni',.0,.12,184,1],['munni',.13,-.1,176,-1]]},lao:async()=>({h:await cheezH()}),log:{},cam:JAO(UP5(3000,.03,.11),UP5(3300,.02,.115)),sabse:(g,C,T,S_,M,L)=>{const a=px(C,.004,.205),b=px(C,-.002,.036),u=naram(T,1.95,2.9),B=[lerp(a[0]+24,b[0],u),lerp(a[1]+30,b[1],u)];dhaaga5(g,a,B,26*(1-u)+3,8);haathRakh(g,L.h,T,a[0],a[1],1.34,false,-16);haathRakh(g,L.h,T,B[0],B[1],1.34,true,14)}}],
  // 3 sabke pair: chulhe ke paas, sab baithe
  [pair1,{set:'chulha',du:{kaal:1,aagChulha:1,ujala:.36},log:{babuji:{jagah:[1240,1000,.98],pose:'baithe',ex:'normal',kapde:[[0,{haath:'taap',jhola:false,muffler:'gale',neele:false}]],nazar:[-8,8,-4,0,2]},guddu:{pose:'ukdoon',jagah:[940,1040,.86],ex:'half',nazar:[8,9,4,0,6],kram:5,haath:'baayan',haathChalao:baazuJa('guddu',1,t=>dhadMein([940,1040,.86],340,1066+3*Math.sin(t*5),1022),{min:80,cheez:async(g,ks,Li,R,t)=>{g.strokeStyle='#c8362c';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(30,14+4*Math.sin(t*6),62,2);g.stroke()}})},maa:{jagah:[470,985,.95],ex:'half',nazar:[8,4,3,0,1]}},cam:DHEERE(CAM(1010,680,1,1.45),.05)}],
  // 4 naav jaisa pair
  [naav,{set:'upar5',du:{kism:'farsh'},lao:async()=>({h:await cheezH(),p:await pairUparLao('bada','guddu','meenu','dadi')}),log:{},cam:JAO(UP5(2600,.0,-.01),UP5(2750,0,.0)),upar:(g,C,T)=>{const w=Math.sin(T*9)*3*ss(naav+.5,naav+.8,T);pairRakho(g,C,'bada',-.05,-.02,w,1,{s:1.22});},sabse:(g,C,T,S_,M,L)=>{const u=naram(T,naav+.15,naav+.75),a=px(C,.046,.15),b=px(C,.046,lerp(.02,-.152,u));dhaaga5(g,a,b,20*(1-u)+4,8);haathRakh(g,L.h,T,a[0],a[1],1.12,true,-14);haathRakh(g,L.h,T,b[0],b[1],1.12,true,14)}}],
  // 5 gudgudi
  [gud,{set:'kamra3',du:{laltein:0,subah:1,meenuSoyi:0,nish:[]},log:{meenu:{pose:'khaat',jagah:[522,803,.9],ex:'laugh',nazar:[[0,[7,8,4,0,4]]],jhuk:[[0,[-3,0,0]],[gud+.3,[6,4,0]],[gud+1.0,[-5,-3,0]],[gud+1.7,[5,3,0]],[gud+2.4,[-3,0,0]]]},guddu:{pose:'ukdoon',haath:'daayan',jagah:[800,1040,.98],ex:'laugh',nazar:[-8,2,-4,0,-2],p:1,haathChalao:baazuJa('guddu',0,t=>dhadMein([800,1040,.98],340,634+7*Math.sin(t*15),926+4*Math.sin(t*19)),{min:84})}},lao:async()=>({t:await cheez(cloth3('M-24,-8 C-10,-16 12,-16 24,-8 L20,62 H-20Z',['#8f8068','#DCCBA6','#F6EACB'],[[-10,-8,-12,30,-8,60,6],[10,-8,12,30,8,60,6]],kp('bunC'),-26,26,'layer')+foot3(0,74,1,SKN.m,1.02),[-60,-30,120,140],2,[300,-300,600],.5)}),beech:(g,C,T,S_,M,L)=>{lagao(g,C,1);for(const [x,k] of [[486,0],[588,1]]){g.save();g.translate(x,836);g.rotate((k?.22*Math.sin(T*13)-.1:.08*Math.sin(T*5))*1);if(!k)g.scale(-1,1);chhaap(g,L.t,.7);g.restore()}poora(g)},cam:JAO(RC(640,700,1.75),RC(655,705,1.9))}],
  // 6 hatheli se hatheli
  [hath,{lao:async()=>({bg:await dhundhla(RC(620,640,2.2),0,S,{set:'kamra3',du:{laltein:0,subah:1,meenuSoyi:0}}),m:await cheez(reachBig3('m',{palm:true,curl:0})+AAST.meenu(),[-900,-420,1600,840],1.5,[300,-500,900],.45),g:await cheez(reachBig3('g',{palm:false,curl:0})+AAST.guddu(),[-900,-420,1600,840],1.5,[-300,-500,900],.45)}),draw:async(g,t,T,sh)=>{THAND='#c2cfda';const L=sh.L,u=naram(T,hath,hath+.55);bichhao(g,L.bg,t,{z:1.12,x:-t*5});const f=(z,x,y,r,s,m)=>{poora(g);g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(s*m,s);rakhCheezSth(g,z,T,1);g.restore();poora(g)};f(L.m,940-190*(1-u),770+320*(1-u),-85,2.0,1);f(L.g,966+240*(1-u),836+320*(1-u),-95,1.45,1);wash(g,'soft-light',960,200,1300,[[0,'rgba(255,240,214,.4)'],[1,'rgba(20,30,50,.2)']])}}],
  // 7 Meenu ka pair, 8 Dadi ka pair
  [l3,{set:'upar5',du:{kism:'farsh'},lao:()=>pairUparLao('meenu'),log:{},cam:(u,T)=>camBich(UP5(3300,0,-.02),UP5(5200,.002,.05),naram(T,l3+.5,l3+1.7)),upar:(g,C,T)=>pairRakho(g,C,'meenu',0,-.02,2+2*Math.sin(T*2.2),1)}],
  [l3b,{set:'upar5',du:{kism:'farsh'},lao:()=>pairUparLao('dadi'),log:{},cam:(u,T)=>camBich(UP5(3100,0,-.02),UP5(5200,-.03,.03),naram(T,A(3,1)+.8,A(3,1)+2.2)),upar:(g,C,T)=>pairRakho(g,C,'dadi',0,-.02,-2,1)}],
  // 9 apna pair, chhote nishaan ke paas
  [l4,{set:'upar5',du:{nish5:[['munni',.09,.08,2,-1]]},lao:()=>pairUparLao('guddu'),log:{},cam:JAO(UP5(3200,.0,.05),UP5(3500,.01,.055)),upar:(g,C,T)=>{const u=naram(T,l4+.25,l4+1.0);pairRakho(g,C,'guddu',-.08,lerp(-.06,.07,u),-3,1,{utha:1-u})}}],
  [l4b,{set:'chaukhat',du:{...din,nish:CHK_ANDAR},log:{guddu:{pose:'khade',jagah:[800,985,1.0],p:1,bhaap:false,ex:[[0,'half'],[l4b+.7,'scared']],nazar:[[0,[3,11,2,1,7]],[l4b+1.0,[8,3,4,0,1],.4]]}},cam:JAO(CAM(830,640,1,1.7),CAM(810,600,1,2.3))}],
  // 10 upar se: tedha raasta
  [l5,{set:'farsh3',du:{laltein:0,subah:1,ghera:0,soye:[],upar3:uk},lao:async()=>{U??=await upN(UPAR3.guddu);H??=await upN(UPAR3.baanh);return {}},log:{},cam:(u,T)=>camBich(SET.farsh3.CAM(1.75,1.55,480),SET.farsh3.CAM(.8,1.6,900),naram(T,A(5,2)-.9,A(5,2)+.8))}],
  // 11 Meenu chalkar dikhati
  [l6,{set:'chaukhat',du:{...din,nish:NM},beech:MKN,log:{meenu:{pose:'phaile',nange:1,jagah:MK,p:1,bhaap:false,ex:'sad',aankhBand:[[l6+.35,999]],jhuk:[[0,[0,0,0]],[l6+.5,[4,2,0]],[l6+1.3,[-4,-2,0]]]}},cam:JAO(CAM(950,650,1,1.35),CAM(945,680,1,1.5))}],
  // 12 sirf pair
  [chal,{set:'upar5',du:{kism:'khuli',nish5:kadam.map(([t,x,d,r,m])=>['meenu',x,d,r,m,{t:t+.02,dur:.01}])},lao:()=>pairUparLao('meenu'),log:{},cam:(u,T)=>camBich(UP5(1500,-.02,.05),UP5(1500,.08,-.1),ss(chal,chal+2.6,T)),upar:(g,C,T)=>{for(const m of [1,-1]){const L=kadam.filter(k=>k[4]===m);let i=L.findIndex(k=>T<k[0]);if(i<0)i=L.length;const a=L[Math.max(0,i-1)],b=L[Math.min(i,L.length-1)],k=a===b?1:naram(T,b[0]-.62,b[0]);const h=a===b?0:Math.sin(Math.PI*k);pairRakho(g,C,'meenu',lerp(a[1],b[1],k),lerp(a[2],b[2],k),lerp(a[3],b[3],k),m,{utha:h})}}}],
  // 13 dono nishaan saath-saath
  [dono,{set:'upar5',du:{kism:'khuli',nish5:[...EK,...DO]},log:{},cam:JAO(UP5(1180,0,.04),UP5(1290,0,.03))}],
  // 14 Meenu ka chehra, aankhen ab bhi band
  [l7,{set:'chaukhat',du:{...din,nish:SAB},log:{meenu:{pose:'phaile',nange:1,jagah:[960,1000,1],p:1,bhaap:false,ex:'sad',aankhBand:[[0,999]],nazar:[0,0,0,0,0]}},cam:JAO(CAM(960,640,1,1.7),CAM(960,600,1,2.6))}],
  // 15 dadi darwaze par, lota chhootta hai
  [l8,{set:'chaukhat',lao:lotaLao,du:{...din,nish:SAB},log:{dadi:{pose:'khade',jagah:[960,822,.8],p:1,bhaap:false,palak:[[0,A(9)]],ex:[[0,'scared'],[A(8)-.1,'stern']],nazar:[[0,[-2,8,-1,0,3]]]},meenu:{pose:'phaile',nange:1,jagah:[640,1020,1.04],p:1,bhaap:false,ex:'sad',aankhBand:[[0,999]],kram:5},guddu:{pose:'khade',jagah:[1320,1020,1.04],p:1,bhaap:false,ex:'scared',nazar:[-8,-1,-4,0,-1],kram:5}},upar:(g,C,T)=>lotaGire(g,C,T,gir,1046,640,806,.72,1),cam:JAO(CAM(960,640,1,1.12),CAM(960,600,1,1.4))}],
  [A(8,1)-.2,{set:'chaukhat',du:{...din,nish:SAB},log:{dadi:{pose:'khade',jagah:[960,822,.8],p:1,bhaap:false,ex:'scared',palak:[[A(8)-.5,A(9)]],nazar:[-3,7,-2,0,2]}},cam:DHEERE(CAM(960,500,1,3.0),.08)}],
  // 16 aankh khulti hai
  [kh,{set:'chaukhat',du:{...din,nish:SAB},log:{meenu:{pose:'phaile',nange:1,jagah:[640,1020,1.04],p:1,bhaap:false,ex:'scared',khul:[[0,0],[A(8,2)+.12,1,.14]],nazar:[[0,[0,0,0,0,0]],[A(8,2)+.5,[8,-2,4,0,-1],.2]]}},cam:DHEERE(CAM(660,600,1,2.5),.05)}],
  // 17 jhaadu
  [A(9)-.35,{set:'chaukhat',du:{...din,raakh:1,nish:[]},beech:(g,C,T)=>SAB.forEach(([k,x,d,r,m],i)=>chkNishaan(g,C,k,x,d,r,m,{o:1-ss(MIT(x)-.35,MIT(x)+.2,T)})),upar:(g,C,T)=>dhoolUde(g,C,T,l9,S.total-.4,DJ,jh),log:{dadi:{pose:'jhaadu',jagah:t=>[DJ(t),1015,.98],p:1,bhaap:false,ex:'scared',nazar:[[0,[-6,8,-3,0,3]]],haathChalao:jhaaduHaath(jh)},meenu:{pose:'khade',jagah:[330,1000,.98],p:1,bhaap:false,ex:'scared',nazar:[8,2,4,0,1],kram:-2},guddu:{pose:'khade',jagah:[500,1010,.98],p:1,bhaap:false,ex:'scared',nazar:[8,2,4,0,1],kram:-1}},cam:JAO(CAM(850,680,1,1.2),CAM(900,740,1,1.42))}]
 ]}});
