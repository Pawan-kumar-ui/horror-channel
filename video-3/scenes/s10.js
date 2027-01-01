// Scene 10: ek line baaqi. Kinaare se nadi, naav chaand ki lakeer ki taraf behti hui aur doobti hui.
kahani(10,{lead:1.6,tail:3.8,gaps:{1:.45,2:.7,3:1.0,4:.8,5:.2,6:.7,7:.6,8:.5,9:.9}},S=>{const A=S.at,E_=S.end,T_=S.total;
 const a2=A(2)-.2,a2b=A(2,3)-.25,a3=A(3)-.3,a4=A(4)-.45,a4b=E_(4)-.9,a5=A(5)-.25,a5b=A(5,2)-.3,a6=A(6)-.5,a7=A(7)-.25,a8b=A(8,3)-.3,a9=A(9)-.4,a10=A(10)-.45;
 // naav: poore scene mein baayin taraf (chaand ki or) aur neeche
 const doob=t=>kf([[0,.1],[a5,.28,3],[a6,.4,3],[a9,.54,3],[a10,.64,7]],t,0),NX=t=>lerp(-1.6,-4.4,t/T_),naav=t=>[NX(t),14,doob(t),1.2+2.4*t/T_];
 const paas=t=>[-1.5-.05*(t%20),6.4,doob(t),1+2*t/T_];
 const LALK=[2.02-.42,7.1,.62],DJ=KHADA(2.02,7.2),GJ=KHADA(3.0,7.45),kaal=t=>lerp(.55,.8,t/T_);
 const meenuN={pose:'naav',naavMein:[0,.32],jagah:[0,900,1],ex:'sad',aankhBand:[[0,T_+9]],nazar:[4,6,4,0,5]};
 const lalD=async(g,C,T,S,M)=>lalHaathMein(g,C,T,M,'dadi'),lalG=async(g,C,T,S,M)=>lalHaathMein(g,C,T,M,'guddu',GLAL,.5);
 const dadi={pose:'khade',haath:'laltein',ex:'scared',jagah:DJ,nazar:[-8,3,-3,0,2]},guddu={pose:'khade',ex:'scared',jagah:GJ,nazar:[-8,2,-3,0,1]};
 // rassi: haath se seedhi, tan kar paani mein. K = jagah
 const KH=KHADA(2.35,6.1),khR=async(g,C,T,M,w=11)=>{const m=M.guddu;if(!m)return;const [s,X,Y]=nap(C,m.p),hx=X+(m.bx+RASSI_G[0]*m.bs)*s,hy=Y+(m.by+(RASSI_G[1])*m.bs)*s,Z=ZM(C,1.4,6.1),kp=Math.sin(T*31)*1.3*s,W=w*s*m.bs*.62;rassiKhicho(g,[[hx,hy],[Z[4]+kp,Z[5]]],W);
  // paani mein jaate hue dhundhli
  g.globalAlpha=.4;g.strokeStyle='#42525a';g.lineWidth=W*.9;g.beginPath();g.moveTo(Z[4]+kp,Z[5]);g.lineTo(Z[4]+kp+(Z[4]-hx)*.09,Z[5]+(Z[5]-hy)*.16);g.stroke();g.globalAlpha=1;
  // bachi hui rassi haath ke peeche latakti
  const bx=X+(m.bx+RASSI_P[0]*m.bs)*s,by=Y+(m.by+RASSI_P[1]*m.bs)*s;rassiKhicho(g,[[hx,hy],[bx,by]],W);rassiKhicho(g,[[bx,by],[bx+30*s,by+230*s*m.bs],[bx+190*s,by+KH[2]*196*s]],W*.92);await rassiPakad(g,C,M)};
 const ghR=[...Array(5)].map((_,i)=>[a5+.4+i*2.0,1.4,6.1,.7]);
 return {du:{daant:0,kaal,khoonta:0,sarAage:0,ujala:.16},
 tracks:len=>AW3(S,len,{tr:[
  [paaniSun(len,[...Array(Math.ceil(T_/1.7))].map((_,i)=>[.2+i*1.7+.3*hash(i),1.5,.45])),[[0,.1],[a2,.16],[a2b,.3],[a3,.16],[a4,.1],[a9,.24],[a10,.2]],.2],
  [naavCharr(len,.3,T_-.4,.7),[[0,.12],[a2,.24],[a3,.14],[a5b,.3],[a6-.3,.3],[a6,.14],[a9,.24],[a10,.12]],.2],
  [hawaSun(len,{jh:new Float32Array(Math.ceil(len/SR*KADAM_)+4).map((_,i)=>.14+.08*Math.sin(i/KADAM_*.5))},[[0,1]]),[[0,.4]],.05],
  [charrSun(len,[[a5+.4,1.6,.8,0],[a5b+.2,1.9,1,0]]),-9,.15],
  [saansSun(len,[[E_(4)-.1,'dadi',.9]]),-6,.1],
  [paaniSun(len,[[E_(10)-1.6,.7,1],[E_(10)-.9,.7,1],[E_(10)-.1,.9,.9],[E_(10)+.8,1,.7]]),[[0,0],[a10,0],[E_(10)-1.7,.55]],.15],
  [goonj(len),[[0,.05],[a4-.2,.05],[a4,0],[E_(4),0],[a5b,.12],[a6-.2,.14],[a6,0],[E_(6),0],[a7+.2,.08],[a9-.2,.1],[a9,0],[E_(9),0],[a10,.09],[E_(10),.1],[T_-.3,.03]]]]}),
 shots:[
  [0,{set:'nadi',du:{naav,laltein:[3.1-.42,7.1,.6]},log:{meenu:meenuN,dadi:{...dadi,jagah:[[0,...KHADA(4.6,7.2)],[2.6,...DJ,2.6]]},guddu:{...guddu,jagah:[[.2,...KHADA(5.6,7.45)],[2.9,...GJ,2.7]]}},upar:lalD,cam:JAO(CAMM(-.2,12,1.05,.95,{sy:600,H:.5}),CAMM(-.45,12,1.05,1.04,{sy:600,H:.5}))}],
  [a2,{set:'nadi',du:{naav:paas,laltein:0},log:{meenu:meenuN},cam:JAO(CAMM(-1.35,6.4,.62,1.5,{sy:570,H:.3}),CAMM(-1.45,6.4,.72,1.95,{sy:570,H:.3}))}],
  [a2b,{lao:naavAndarLao,draw:async(g,t,T,sh)=>naavAndar(g,sh.L,t,.22*t-.25)}],
  [a3,{set:'nadi',du:{naav,laltein:LALK},log:{guddu:{...guddu,jagah:KHADA(2.6,6.6),nazar:[-8,1,-3,0,-1]}},cam:DHEERE(CAMM(2.25,6.6,.93,2.15,{sy:560}),.08)}],
  [a4,{set:'nadi',du:{naav,laltein:0},log:{meenu:meenuN},cam:JAO(CAMM(-2.2,14,.75,1.5,{sy:590,H:.4}),CAMM(-2.35,14,.75,1.72,{sy:590,H:.4})),upar:async(g,C,T)=>{poora(g);const b=kohraGola();for(let i=0;i<26;i++){const x=((hash(i)*2400+T*(14+20*hash(i+3)))%2400)-240,y=620+hash(i+5)*330,r=240+260*hash(i+8);g.globalAlpha=.34;g.drawImage(b,x-r,y-r*.45,2*r,.9*r)}g.globalAlpha=1}}],
  [a4b,{set:'nadi',du:{naav,laltein:LALK},log:{dadi:{...dadi,kaanpe:.5,nazar:[[0,[-8,3,-3,0,2]],[a4b+.35,[-3,0,-1,0,-2]]]}},upar:lalD,cam:DHEERE(CAMM(1.95,7.2,1.28,2.5,{sy:520}),.08)}],
  [a5,{set:'nadi',du:{naav,laltein:[3.6,7.3,.6],ghere:ghR},log:{guddu:{pose:'khinch',ex:'scared',jagah:t=>{const u=Math.max(0,Math.sin((t-a5)*2.1));return [KH[0]+7*u,KH[1],KH[2]]},jhuk:KHINCH_JHUK,nazar:[-9,4,-1,0,2],kaanpe:.7}},upar:async(g,C,T,S,M)=>khR(g,C,T,M),cam:JAO(CAMM(1.75,6.1,.72,1.35,{sy:560,H:.35}),CAMM(1.7,6.1,.7,1.5,{sy:560,H:.35}))}],
  [a5b,{set:'nadi',du:{naav,laltein:[3.6,7.3,.6],ghere:ghR,khoonta:0},log:{guddu:{pose:'khinch',ex:'scared',jagah:KH,jhuk:KHINCH_JHUK,nazar:[-9,4,-1,0,2]}},upar:async(g,C,T,S,M)=>khR(g,C,T,M,12),cam:JAO(CAMM(1.75,6.1,.4,2.3,{sy:480,H:.9}),CAMM(1.4,6.1,.1,3.3,{sy:560,H:1.1}))}],
  [a6,{set:'nadi',du:{naav,laltein:LALK},log:{meenu:meenuN,dadi:{...dadi,nazar:[-8,3,-3,0,2]},guddu:{...guddu}},upar:lalD,cam:JAO(CAMM(-.55,12,1.05,1.0,{sy:600,H:.5}),CAMM(-.85,12,1.0,1.07,{sy:600,H:.5}))}],
  [a7,{set:'nadi',du:{naav,laltein:LALK},log:{dadi:{...dadi,kaanpe:.6,nazar:[[0,[-7,4,-3,0,3]],[A(8)-.1,[-5,3,-2,0,2]],[A(8,1),[4,6,2,0,4]],[A(8,2)+.3,[-7,2,-3,0,0]]]}},upar:lalD,cam:JAO(CAMM(1.98,7.2,1.27,2.3,{sy:520}),CAMM(2.0,7.2,1.3,2.85,{sy:520}))}],
  [a8b,{set:'nadi',du:{naav,laltein:[2.9-.2,7.2,.55]},log:{dadi:{...dadi,haath:'',jagah:KHADA(2.0,7.2),nazar:'guddu'},guddu:{...guddu,jagah:KHADA(2.95,7.2),nazar:[[0,'dadi'],[a8b+1.4,[-9,2,-3,0,1]]]}},upar:async(g,C,T,S,M)=>{await lalG(g,C,T,S,M);const m=M.guddu,d=M.dadi;if(!m||!d)return;const u=ss(a8b+.75,a8b+1.45,T),P=[m.bx+(GLAL[0]-5)*m.bs,m.by+(GLAL[1]-9)*m.bs],N=[d.bx+104*d.bs,d.by+286*d.bs];await baazuTak(g,C,T,M,'dadi',1,[lerp(P[0],N[0],u),lerp(P[1],N[1],u)])},cam:JAO(CAMM(2.4,7.2,.98,1.8,{sy:550}),CAMM(2.4,7.2,1.0,1.95,{sy:550}))}],
  [a9,{set:'nadi',du:{naav:paas,laltein:0},log:{meenu:{...meenuN,nazar:[3,2,3,0,0]}},cam:JAO(CAMM(-1.75,6.4,.66,2.0,{sy:570,H:.25}),CAMM(-1.85,6.4,.6,2.35,{sy:570,H:.25}))}],
  [a10,{set:'nadi',du:{naav:t=>{const n=naav(t);return [n[0],lerp(14,12.6,ss(a10,T_,t)),n[2],n[3]]},laltein:[2.95-.2,7.2,.55],ghere:[...Array(8)].map((_,i)=>[A(10,1)+.5+i*.8,lerp(1.3,.3,i/7),7.1,.8])},log:{meenu:meenuN,dadi:{...dadi,haath:'',jagah:[[A(10,1)-.5,...KHADA(2.0,7.2)],[T_+.8,...KHADA(-.1,7.0),T_+1.3-A(10,1)]],paani:t=>.62*ss(A(10,1)+.2,T_-.3,t)},guddu:{...guddu,jagah:KHADA(2.95,7.2),nazar:'dadi'}},upar:lalG,cam:JAO(CAMM(.2,9,1.02,1.12,{sy:585,H:.4}),CAMM(-.5,9,1.0,1.02,{sy:585,H:.4}))}]
 ]}});
