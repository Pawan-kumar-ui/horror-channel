// Scene 11: aankh khol le. Kam kat, lambe shot. Naav, ghere, paani ke neeche, kinaara, pehli dhoop.
kahani(11,{lead:1.0,tail:2.6,gaps:{1:.5,2:1.0,3:2.4,4:.7,5:.8,6:.9,7:.3,8:.4,9:1.0,10:1.0,11:.7,12:.8,13:.3,14:.9,15:.7,16:.9,17:.9,18:1.0,19:1.6,20:.8,21:1.4,22:1.2,23:.5}},S=>{const A=S.at,E_=S.end,T_=S.total;
 const b2=A(2)-.35,b3=E_(2)+.55,m1=E_(3)+.35,m2=A(5)-.3,m3=A(6)-.3,m3b=A(6,2)-.2,d7=A(7)-.35,r8=A(8)-.5,n9=E_(8)+1.0,k10=A(10)-.45,k10b=A(10,2)-.25,g11=A(11)-.4,g13=A(13)-.25,g13b=A(13,3)-.3,h14=A(14)-.5,f15=A(15)-.15,b16=A(16)-.35,y16=A(16,2)-.25,u17=A(17)-.3,g18=A(18)-.3,p19=A(19)-.25,w20=A(20)-.6,z22=A(22)-.35,z23=A(23)-1.15,z24=E_(23)+.35,out=E_(24)+.7;
 const th=[[0,0],[E_(2)-.15,1,.5],[A(9)+.4,0,1.6]];
 const doob=t=>t<k10?.64+.03*Math.min(1,t/6):lerp(.67,.06,ss(k10+.6,k10b-.3,t)),naavD=t=>{if(t<b3){const v=ss(b2+.1,b3-.1,t);return [lerp(-3.7,-2.7,v),lerp(12.3-.12*t,9,v),doob(t),lerp(3.6,3.2,v)]}const u=ss(A(10,1)-.4,k10b+.2,t);return [lerp(-2.7,-.75,u),lerp(9,7.7,u),doob(t),lerp(3.2,0,u)]},paas=t=>[-1.55,6.4,doob(t),t<k10?2.6:.4];
 const kaal=t=>t<w20?1:t<z24?lerp(1,1.42,ss(w20,z22+1,t)):lerp(1.42,2,ss(z24+.3,z24+3.2,t));
 const NE=.32,meenuN={pose:'naav',naavMein:[-.1,NE],jagah:[0,900,1],kapde:[[0,{alag:1}]],ex:'sad',nazar:[4,6,4,0,5],aankhBand:[[0,T_+9]],kram:1},meenu2={pose:'baahein',naavMein:[-.1,NE],jagah:[0,900,1],kram:3,bhaap:false},
  mun={pose:'god',naavMein:[-.1+GODX.meenu*.98/U_,NE+.016,.58],jagah:[0,900,1],ex:'band',nazar:'cam',khul:0,bhaap:false,kram:2},naavLog=(m={},n={},o={})=>({meenu:{...meenuN,...n},munni:{...mun,...m},meenu2:{...meenu2,...o}});
 const DP=[.45,7.1],LZ=[3.55,7.5,.1],dadiP={pose:'khade',haath:'',ex:'scared',jagah:KHADA(...DP),paani:.62,nazar:[-8,1,-3,0,0]};
 const GK=KHADA(2.75,7.35),guddu={pose:'khade',ex:'scared',jagah:GK,nazar:[-8,2,-3,0,1]};
 const lalt=async(g,C,T)=>laltRakh(g,C,T,T<k10?3.55:4.32,7.5);
 // kinaare par baithi Dadi, god mein Munni
 const DG=KHADA(2.3,6.7),dadiG={pose:'god',ex:'naram',jagah:DG,nazar:[6,8,5,3,6],kram:1},munG={pose:'god',jagah:GODMEIN('dadi',DG),p:PD(6.7),ex:'band',khul:0,nazar:[-3,0,-9,-3,1],bhaap:false,kram:2},dadi2={pose:'baahein',jagah:DG,kram:3,bhaap:false},god=(d={},m={})=>({dadi:{...dadiG,...d},munni:{...munG,...m},dadi2});
 // Meenu aur Guddu: ek doosre ko pakde, thoda peeche
 const MB=[3.35,7.9],bhai=(ex='sad')=>({meenu:{pose:'nange',haath:'lipti',jagah:KHADA(...MB),ex,nazar:[-7,5,-3,0,3],kram:-3},guddu:{pose:'khade',jagah:KHADA(MB[0]+GLIP,MB[1]-.02),ex:'sad',nazar:[-8,5,-4,0,3],kram:-2},meenu2:{pose:'lipat',jagah:KHADA(...MB),kram:-1,bhaap:false}});
 const duN={naav:[-1.5,8.6,.05,0],tham:0},rona=(t0,o=1)=>(g,C,T,S,M)=>dadiAansu(g,C,M,T,t0,o),AN=A(12)+.8;
 const kinara=(dr,mr,x={})=>({set:'nadi',du:{...duN,laltein:LZ},log:{...bhai(),...god(dr,mr)},...x});
 // ghere: naav se Dadi tak
 const gh=[...Array(8)].map((_,i)=>{const u=i/7;return [A(8)+.1+u*(A(8,3)-A(8)-.1),lerp(-1.75,DP[0],u),lerp(8.6,DP[1],u),.9]});
 const jam=ss,gx=T=>ss(m1+.4,A(4)-.35,T);
 return {du:{daant:0,kaal,khoonta:0,sarAage:0,ujala:.14,tham:th},parda:[[y16,.45,.1,.5,'bhaap'],[u17,.4,.1,.5,'bhaap']],
 tracks:len=>AW3(S,len,{tr:[
  [paaniSun(len,[...Array(Math.ceil(T_/1.8))].map((_,i)=>[.2+i*1.8+.3*hash(i),1.5,.45])),[[0,.16],[E_(2)-.1,.16],[E_(2)+.15,0],[A(9)+.4,0],[A(9)+2,.13],[z23,.1],[T_-.2,.16]],.2],
  [paaniSun(len,gh.map(([t],i)=>[t+.05,.45,.5+.3*(i%2)])),.3,.15],
  [paaniSun(len,[...Array(6)].map((_,i)=>[A(10,1)-.2+i*.75,.7,.9])),[[0,0],[k10,0],[k10+.1,.4],[k10b+.4,.3],[k10b+1,0]],.15],
  [naavCharr(len,A(10,1)-.5,k10b+.4,.8),[[0,0],[k10,.25],[k10b+.6,0]],.2],
  [hawaSun(len,{jh:new Float32Array(Math.ceil(len/SR*KADAM_)+4).map((_,i)=>{const t=i/KADAM_;return .12+.3*ubhar(t,out,out+1.2,out+3.5,out+5)})},[[0,1]]),[[0,.35],[E_(2)-.1,.35],[E_(2)+.2,.04],[A(9)+.5,.04],[k10+.5,.3],[f15,.15],[z24,.12],[out,.5]],.05],
  [goonj(len),[[0,.08],[b2,.1],[E_(2)-.05,.12],[E_(2)+.1,0],[m1,.0],[A(4)-.4,.07],[A(4),.03],[d7,.0]]],
  [saansSun(len,[[b2-.3,'dadi',.9],[E_(12)+.3,'dadi',.7],[A(19)+1.1,'dadi',.9]]),-6,.1],
  [chidiyaSun(len,out+.6,T_-.3,.9),.45,.2]]}),
 shots:[
  [0,{set:'nadi',du:{naav:naavD,laltein:LZ},log:{meenu:{pose:'naav',naavMein:[0,NE],jagah:[0,900,1],ex:'sad',aankhBand:[[0,T_+9]],nazar:[4,6,4,0,5]},dadi:{...dadiP,jagah:[[0,...KHADA(.9,7.1)],[2.4,...KHADA(...DP),2.6]]},guddu},upar:lalt,cam:JAO(CAMM(-3.6,12.2,.66,2.7,{sy:570,H:.25}),CAMM(-3.66,12.1,.6,3.5,{sy:570,H:.25}))}],
  [b2,{set:'nadi',du:{naav:naavD,laltein:LZ},log:{dadi:{...dadiP,kaanpe:.6}},cam:DHEERE(CAMM(.35,7.1,.55,2.35,{sy:560}),.09)}],
  [b3,{set:'nadi',du:{naav:naavD,laltein:LZ},log:{meenu:{pose:'naav',naavMein:[0,NE],jagah:[0,900,1],ex:'sad',aankhBand:[[0,T_+9]],nazar:[4,6,4,0,5]},dadi:dadiP,guddu},upar:lalt,cam:RUKA(CAMM(-.7,8.6,.95,1.1,{sy:640,H:.4}))}],
  [m1,{set:'nadi',du:{naav:paas,laltein:0},log:naavLog({dikhe:T=>gx(T)**1.5,nazar:[[0,[0,0,3,0,4]],[A(4)-.3,[0,0,-7,-3,-2]]],ex:[[0,'band'],[A(4)-.2,'dhoond']]}),cam:JAO(CAMM(-1.45,6.4,.8,1.75,{sy:560,H:.2}),CAMM(-1.42,6.4,.72,2.15,{sy:560,H:.2})),
    sabse:async(g,C,T,S,M)=>{const m=M.munni,k=clamp((T-m1)/(A(4)-.2-m1));const p=PD(6.4),[s,X,Y]=nap(C,p),x=X+(930+(-1.55+.1)*U_*p)*s,y=Y+(KSH+425*p-(NE+.22-doob(T)*.571)*U_*p)*s;kohraJamta(g,x,y,250*s*p,k,T,1)}}],
  [m2,{set:'nadi',du:{naav:naavD,laltein:LZ},log:{dadi:{...dadiP,ex:'naram',nazar:[-7,2,-2,0,0]}},cam:DHEERE(CAMM(.4,7.1,.6,2.5,{sy:560}),.07)}],
  [m3,{set:'nadi',du:{naav:paas,laltein:0},log:naavLog({ex:'dhoond',nazar:[[0,[0,0,-6,-3,0]],[A(6,1)-.2,[0,0,7,4,-3]],[A(6,2)-.2,[0,0,-8,-4,-1]]]}),cam:DHEERE(CAMM(-1.43,6.4,.60,2.7,{sy:540,H:.2}),.06)}],
  [m3b,{set:'nadi',du:{naav:naavD,laltein:LZ},log:{dadi:{...dadiP,ex:'sad',nazar:[[0,[-7,2,-2,0,0]],[A(6,3)+.4,[-2,10,0,0,6]]]}},upar:rona(A(6,3)+.6,.8),cam:DHEERE(CAMM(.42,7.1,.7,2.9,{sy:540}),.06)}],
  [d7,{set:'nadi',du:{naav:naavD,laltein:LZ},log:{dadi:{...dadiP,ex:'naram',nazar:[[0,[-7,2,-2,0,0]],[A(7,1),[-4,8,-2,0,7]],[A(7,2)-.1,[-7,2,-3,0,0]]]}},upar:rona(A(6,3)+.6),cam:JAO(CAMM(.42,7.1,.68,2.5,{sy:540}),CAMM(.42,7.1,.74,3.3,{sy:540}))}],
  [r8,{set:'nadi',du:{naav:naavD,laltein:LZ,ghere:gh},log:{...naavLog({ex:'dhoond',nazar:[0,0,6,3,2]}),dadi:{...dadiP,ex:'naram',nazar:[[0,[-7,5,-2,0,3]],[A(8,3)-.5,[-2,11,-1,0,10]]]}},cam:RUKA(CAMM(-.75,8,.45,1.55,{sy:560,H:.5}))}],
  [n9,{set:'neeche',du:{pakad:[[0,0],[A(9)-1.5,1,1.3]]},log:{},cam:JAO(CAM(960,612,1,1.02),CAM(860,650,1,1.32))}],
  [k10,{set:'nadi',du:{naav:naavD,laltein:LZ,tham:0},log:{...naavLog(),dadi:{...dadiP,ex:'naram',jagah:t=>{const n=naavD(t);return KHADA(n[0]+2.36,n[1]-.55)},paani:t=>lerp(.62,.2,ss(A(10,1)-.3,k10b+.2,t)),nazar:[-6,3,-2,0,2]},guddu:{pose:'khinch',ex:'scared',jagah:KHADA(2.75,6.6),jhuk:KHINCH_JHUK,nazar:[-9,4,-2,0,2]}},
    upar:async(g,C,T,S,M)=>{const m=M.guddu;if(!m)return;const [s,X,Y]=nap(C,m.p),P=q=>[X+(m.bx+q[0]*m.bs)*s,Y+(m.by+q[1]*m.bs)*s],h=P(RASSI_G),b=P(RASSI_P),n=naavD(T),Z=ZM(C,n[0]+1.72,n[1]),z=[Z[4],Z[5]-(.62-n[2]*.571)*Z[0]],k=ss(k10+.2,A(10,1)+.3,T),ph=T>A(10,1)?Math.max(0,Math.sin((T-A(10,1))*2.6)):0,W=11*s*m.bs*.62;rassiKhicho(g,[h,[(h[0]+z[0])/2,Math.max(h[1],z[1])+lerp(8,lerp(150,50,ph),k)*s*m.bs],z],W);rassiKhicho(g,[h,b],W);rassiKhicho(g,[b,[b[0]+30*s,b[1]+230*s*m.bs],[b[0]+190*s,b[1]+196*s*m.bs]],W*.92);await rassiPakad(g,C,M);/* Dadi rassi ke aage: dobara, rassi ke upar */await insaan(g,C,SHOT.log.dadi,T,SHOT.log,SET.nadi.aag,M);await laltRakh(g,C,T,2.99,6.15)},
    cam:JAO(CAMM(.2,8,.8,1.0,{sy:650,H:.35}),CAMM(.75,7.8,.8,1.12,{sy:650,H:.35}))}],
  [k10b,{set:'nadi',du:{naav:t=>[-1.55,6.4,.06,0],laltein:[1.5,6.2,.6],tham:0},log:naavLog({nazar:[0,0,-4,-2,2]},{aankhBand:null,khul:t=>ss(A(10,2)+.35,A(10,2)+1.0,t),ex:[[0,'sad'],[A(10,2)+.9,'scared']],nazar:[[0,[4,6,3,0,4]],[A(10,2)+1.1,[7,1,2,0,0]],[A(10,3)-.1,[7,10,6,2,7]]]}),cam:(u,T)=>camBich(CAMM(-1.6,6.4,1.02,2.0,{sy:540,H:.2}),CAMM(-1.46,6.4,.8,2.75,{sy:540,H:.2}),naram(T,A(10,3)-.5,A(10,3)+.9))}],
  [g11,kinara({nazar:[7,8,5,3,5]},{ex:'dhoond',nazar:[[0,[0,0,-3,0,0]],[A(11,0)+.6,[0,0,-9,-3,-1]]]},{upar:async(g,C,T,S,M)=>{dadiAansu(g,C,M,T,AN);await lalt(g,C,T)},cam:JAO(CAMM(2.65,6.9,.75,1.42,{sy:570,H:.15}),CAMM(2.55,6.8,.78,1.75,{sy:570,H:.1}))})],
  [g13,{set:'nadi',du:{...duN,laltein:LZ},log:god({nazar:[[0,[5,8,4,2,5]],[A(13,1),[0,11,1,0,9]],[A(13,2)-.1,[6,8,4,2,5]]]}),upar:rona(AN),cam:JAO(CAMM(2.36,6.7,.95,2.5,{sy:520}),CAMM(2.36,6.7,.99,3.1,{sy:520}))}],
  [g13b,kinara({nazar:[[0,[6,8,4,2,5]],[E_(13)+.2,[2,12,3,0,11]]]},{nazar:[0,0,-6,-2,0]},{upar:async(g,C,T,S,M)=>{dadiAansu(g,C,M,T,AN);await lalt(g,C,T)},cam:JAO(CAMM(.75,10,1.25,.84,{sy:640,H:.6}),CAMM(1.05,9.6,1.2,.92,{sy:640,H:.6}))})],
  [h14,{set:'nadi',du:{...duN,laltein:LZ},log:god({jhuk:[4,6,34],nazar:[[0,[2,9,2,0,4]],[A(14)+.7,[7,6,2,0,0]]]},{haath:'gaal',ex:'band',nazar:[0,0,-9,-3,-2]}),upar:rona(AN),cam:DHEERE(CAMM(2.5,6.7,.74,2.6,{sy:530}),.06)}],
  [f15,{set:'nadi',du:{...duN,laltein:LZ},log:god({jhuk:[4,6,34],nazar:[[0,[7,6,2,0,0]],[E_(15)+1.5,[0,2,0,0,0]],[E_(15)+3.6,[-6,0,-3,0,-3]]],sthir:.4},{haath:'gaal',nazar:[0,0,-9,-3,-2]}),upar:rona(AN),cam:JAO(CAMM(2.42,6.7,.86,2.9,{sy:530}),CAMM(2.36,6.7,.9,3.9,{sy:530}))}],
  [b16,{set:'nadi',du:{...duN,laltein:LZ},log:bhai(),cam:JAO(CAMM(3.45,7.6,1.0,2.6,{sy:520}),CAMM(3.4,7.6,1.02,2.95,{sy:520}))}],
  [y16,{set:'yaad',du:{rona:0},log:{},cam:DHEERE(CAM(1190,690,1,2.5),.08)}],
  [u17,{set:'nadi',du:{...duN,laltein:LZ},log:god({nazar:[7,9,5,3,6]},{kapde:[[0,{haath:'god'}],[A(17,1)-.35,{haath:'aankh'}],[E_(17)+.4,{haath:'god'}]],ex:[[0,'band'],[A(17,1)-.3,'sad']],nazar:[[0,[0,0,-6,-2,0]],[A(17,1)-.3,[0,0,3,2,6]]]}),upar:rona(AN,.7),cam:DHEERE(CAMM(2.46,6.7,.78,2.35,{sy:540}),.07)}],
  [g18,{set:'nadi',du:{...duN,laltein:LZ},log:god({nazar:[[0,[6,8,4,2,5]],[A(18,1),[-3,2,-2,0,0]]]}),upar:rona(AN,.7),cam:JAO(CAMM(2.4,6.7,.9,2.6,{sy:530}),CAMM(2.38,6.7,.95,2.9,{sy:530}))}],
  [p19,{set:'nadi',du:{...duN,laltein:LZ},log:god({nazar:[[0,[-3,2,-2,0,0]],[A(19)+.5,[7,8,5,3,5]]],ex:[[0,'naram'],[E_(19)+.5,'sad']]},{ex:'dhoond',nazar:[0,0,-9,-3,-3]}),upar:rona(AN,.7),cam:DHEERE(CAMM(2.5,6.7,.8,2.75,{sy:530}),.06)}],
  [w20,{set:'nadi',du:{...duN,laltein:LZ},log:{...bhai(),...god({nazar:[7,8,5,3,5]},{nazar:[0,0,-6,-2,0]})},upar:lalt,cam:JAO(CAMM(1.0,8,1.05,.98,{sy:620,H:.4}),CAMM(1.35,8,1.0,1.12,{sy:610,H:.35}))}],
  [z22,{set:'nadi',du:{...duN,laltein:LZ},log:god({nazar:[7,8,5,3,5]},{nazar:[0,0,-5,-2,-1]}),upar:rona(AN),cam:DHEERE(CAMM(2.645,6.7,.55,4.1,{sy:540}),.05)}],
  [z23,{set:'nadi',du:{...duN,laltein:LZ},log:god({nazar:[7,8,5,3,5]}),upar:rona(AN),cam:DHEERE(CAMM(2.36,6.7,.99,3.1,{sy:520}),.05)}],
  [z24,{set:'nadi',du:{...duN,laltein:0},log:god({nazar:[7,8,5,3,5]},{sthir:.6,palak:false,ex:[[0,'band'],[A(24)-1.5,'dhoond'],[A(24)-.12,'hans']],khul:t=>t<A(24)-1.1?.62*ss(A(24)-1.5,A(24)-1.3,t)*(1-ss(A(24)-1.28,A(24)-1.12,t)):ss(A(24)-.85,A(24)-.5,t),nazar:[[0,[0,0,-2,0,0]],[A(24)-.4,[-4,-5,-3,-1,-2]]]}),upar:rona(AN),sabse:async(g,C,T)=>dhoopAayi(g,ss(z24+.5,z24+2.6,T)*.9),cam:JAO(CAMM(2.645,6.7,.56,5.2,{sy:540}),CAMM(2.645,6.7,.565,6.6,{sy:540}))}],
  [out,{set:'nadi',du:{...duN,laltein:0},log:{...bhai('normal'),...god({nazar:[[0,[6,8,4,2,5]],[out+2.4,[-3,-9,-2,0,-6]]]},{ex:'hans',khul:1,nazar:[-4,-5,-3,-1,-2],dikhe:t=>1-ss(out+.7,out+2.6,t)})},upar:rona(AN,.7),sabse:async(g,C,T,S,M)=>{await laltRakh(g,C,T,4.32,7.5,.5,.25);const m=M.dadi,p=PD(6.7),[s,X,Y]=nap(C,p),x=X+(DG[0]+GODX.dadi*DG[2])*s,y=Y+(DG[1]-150*DG[2])*s;kohraUdta(g,x,y,250*s*p,clamp((T-out-.4)/4.6),T,.62);dhoopAayi(g,.62)},cam:JAO(CAMM(2.5,6.8,.8,1.9,{sy:570,H:.1}),CAMM(1.0,8,1.2,.92,{sy:640,H:.45}))}]
 ]}});
