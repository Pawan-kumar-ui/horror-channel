// Scene 8: main jaagta rahunga. Raakh ka ghera, chhota haath, khaali khaat.
SET.farsh3.nishaan=(g,C,t)=>{if(!DU.subah)return;const K=SET.farsh3.raste;if(!K)return;NIS3(g,C,'munni',K.AND);NIS3(g,C,'meenu',K.BM);NIS3(g,C,'munni',K.BN)};
kahani(8,{lead:.6,tail:1.6,gaps:{1:.5,2:.7,3:.6,4:.6,6:3.3,7:1.6,8:.4,9:.9}},S=>{const A=S.at,E_=S.end;
 const g2=A(1,1)-.1,khulna=A(7,1)-.15,bujh=E_(6)+.35,subah=A(7)-.7,k3=A(3)-.35;
 const lal=[[0,.9],[A(4)-.2,.85],[A(4,1),.6,.5],[A(4,2),.42,.5],[A(4,3),.28,.6],[A(5),.2,.8],[A(6),.16]];
 const meenu={pose:'khaat',haath:'pakda',jagah:[522,803,.9],kram:1,ex:[[0,'half'],[A(3)-.3,'sad'],[A(4)-.3,'scared']],nazar:[[0,'guddu'],[A(2)+.4,'guddu'],[A(3)-.2,[-7,3,-3,0,-2]],[A(4),[-5,4,-2,0,-1]]],aankhBand:[[A(4,1)+.3,999]],roshni:[[0,1],[A(4)-.2,1],[A(5)-.2,.12,A(5)-A(4)]]};
 const guddu={pose:'khaat',haath:'pakda',jagah:[706,803,.88],kram:2,ex:[[0,'half'],[A(3)-.3,'sad'],[A(4)-.29,'sad'],[A(4,3)-.05,'scared']],nazar:[[0,'meenu'],[A(3)-.2,[-8,3,-3,0,2]],[A(4),[-8,4,-3,1,2]],[A(4,1),[-7,5,-3,2,3]],[A(4,3)+.2,[2,1,0,-1,0]],[A(5)-.05,[-6,9,-3,4,3]]],palak:[[A(4,3),A(5)+1]]};
 const dadi={pose:'baithe',haath:'shawl',ex:'naram',jagah:[1628,803,.95],nazar:[[0,[-9,3,-3,0,1]],[A(3)+1.2,[-5,6,0,4,5]],[A(3)+2.3,[-3,8,2,9,9]]],aankhBand:[[A(3)+.9,A(3)+1.35],[A(3)+1.9,999]]};
 const log={meenu,guddu,dadi};
 // andar: nanhe, darwaze se khaat tak. bahar: do jodi, khaat se darwaze tak
 const AND=kataar('munni',[[.86,.26],[.76,.56],[.9,.84],[1.12,.8]],{teda:.4,beej:3}),BM=kataar('meenu',[[1.9,1.19],[1.7,1.66],[1.14,1.84],[.5,1.62],[.27,1.12],[.25,.3]],{teda:.12,beej:5}),BN=kataar('munni',[[1.68,1.18],[1.5,1.44],[1.1,1.54],[.76,1.36],[.55,1.0],[.52,.3]],{teda:.4,beej:8});
 SET.farsh3.raste={AND,BM,BN};
 const upN=async(k,z)=>{seed3=5;return chitra(z(),[-50,-50,110,100],12)};let U=null;
 const lao=async()=>{U??={g:await upN('g',UPAR3.guddu),m:await upN('m',UPAR3.meenu),t:await upN('t',UPAR3.tang),b:await upN('b',UPAR3.baanh)};return {}};
 const ghF=t=>clamp(lerp(.27,.9,t/g2)),rakhU=(g,z,x,y,r,s=1)=>{g.translate(x,y);g.rotate(r);g.scale(s,s);g.drawImage(z.b,...z.V)};
 const ghera=async(g,t,Q,M)=>{M();rakhU(g,U.m,166,62,.1+.12*Math.sin(t*.8));const P=Q.ghP,n=P.length,i=Math.min(n-1,Math.floor(ghF(t)*n)),fr=ghF(t)*n-i,a=P[i%n],b=P[(i+1)%n],x=lerp(a[0],b[0],clamp(fr)),y=lerp(a[1],b[1],clamp(fr));const c=P[(i+6)%n],r=Math.atan2(c[1]-y,c[0]-x),nx=Math.cos(r-1.571),ny=Math.sin(r-1.571),sw=Math.sin(t*9),bx=x+nx*22+Math.cos(r)*9,by=y+ny*22+Math.sin(r)*9;
  M();rakhU(g,U.t,bx,by,r-1.571+.06*sw);M();const hx=x+Math.cos(r)*6+nx*2*sw,hy=y+Math.sin(r)*6+ny*2*sw,sx=bx-nx*14,sy=by-ny*14,ar=Math.atan2(hy-sy,hx-sx);rakhU(g,U.b,sx,sy,ar,Math.min(1.05,Math.hypot(hx-sx,hy-sy)/36+.32));M();rakhU(g,U.g,bx,by,r-1.571+.05*sw)};
 const khaali=async(g,t,Q,M)=>{M();rakhU(g,U.g,196,76,-.5+.1*Math.sin(t*1.1));};
 const haathBg=du=>dhundhla(RC(600,760,2.2),0,S,{set:'kamra3',du:{meenuSoyi:0,...du}}),HV=[-640,-420,1280,840];
 const haathLao=async chhota=>({bg:await haathBg({laltein:.8}),a:await cheez(chhota?haathMun():haathM()+HaathN.daba(),[-900,-420,1600,840],1.5,[500,-300,900],chhota?.75:1.1),b:await cheez(pakadG(),[-420,-900,1300,1300],1.5,[300,-300,900],1.1)});
 const haathDraw=chhota=>async(g,t,T,sh)=>{const L=sh.L,kp=Math.sin(T*(chhota?5:2))*(chhota?1.6:1.2);bichhao(g,L.bg,t,{z:1.14,x:-t*5});poora(g);g.globalAlpha=chhota?.72:.18;g.fillStyle='#070a12';g.fillRect(0,0,1920,1080);g.globalAlpha=1;const z=1+.02*t;rakhCheez(g,L.a,T,{x:chhota?900:880,y:(chhota?560:590)+kp,s:(chhota?1.45:1.02)*z,R:1});rakhCheez(g,L.b,T,{x:chhota?900:880,y:(chhota?560:590)+kp,s:(chhota?1.45:1.02)*z,R:1});
  if(chhota){const lit=ss(A(6)-1.3,A(6)+.35,T)*(1-ss(bujh-.05,bujh+.22,T))*(.93+.07*kaanp(T));golaRoshni(g,930,600,820,lit)}else golaRoshni(g,900,590,1500,.97)};
 return {du:{laltein:lal,meenuSoyi:0,daant:0,gheraK:1},parda:[[k3,.35,.1,.4]],
 tracks:len=>AW3(S,len,{jheengur:[[0,.7],[A(4,3)-.2,.7],[A(4,3)+.2,0]],tr:[[raakhDabSun(len,[...Array(Math.ceil((g2+.2)/.42))].map((_,i)=>[.1+i*.42,.55+.2*(i%2),i%2?.3:-.3])),.4,.1],[phoonkSun(len,bujh),.5,.15],[goonj(len),[[0,0],[A(4,3)-.1,0],[A(4,3)+.6,.09],[A(5,1),.12],[E_(5),.1],[E_(5)+.6,.03],[A(6),.1],[bujh,.12],[bujh+.1,0],[A(8),0],[A(9),.07],[E_(9),.05],[A(10)-.2,0]]],
  [saansSun(len,[[A(4,3)+.6,'guddu',.8],[E_(5)+.7,'guddu',.9],[subah+.4,'guddu',.9],[E_(7)+.3,'guddu',1.1]]),-4,.1],[raakhDabSun(len,[[khulna+.1,.35,0],[khulna+.8,.3,.1]]),.4],[chidiyaSun(len,subah+1,S.total,.7),.07,.4],[dhadkan(len,[[A(5,1),bujh-.1,74,.7,96]]),.3]],
  dhun:{bich:[[0,0],[1,.05],[A(3),.06],[A(4),.05],[A(4,3)-.1,.05],[A(4,3),0],[A(8)-.2,0],[A(8)+.6,.06],[E_(9),.05],[A(10)-.3,0]],lori:[],chup:[[A(5),A(7)]]}}),
 shots:[
  [0,{set:'farsh3',du:{ujala:.7,ghera:t=>ghF(t),soye:[],upar3:ghera},lao,log:{},cam:JAO(SET.farsh3.CAM(1.7,.86,560),SET.farsh3.CAM(1.72,.72,640))}],
  [g2,{lao:()=>haathLao(0),draw:haathDraw(0)}],
  [A(2)-.35,{set:'kamra3',log,cam:DHEERE(RC(614,620,2.5),.05)}],
  [k3,{set:'kamra3',log,cam:JAO(RC(960,590,1.05),RC(1060,600,1.18))}],
  [A(3)+1.75,{set:'kamra3',log,cam:DHEERE(RC(1610,570,2.3),.04)}],
  [A(4)-.35,{set:'kamra3',log,cam:JAO(RC(650,640,1.8),RC(625,610,2.7))}],
  [A(4,3)-.15,{set:'kamra3',log,cam:DHEERE(RC(700,570,3.9),.04)}],
  [A(5)-.3,{set:'kamra3',log,cam:(u,T)=>camBich(RC(640,590,3.0),RC(610,745,4.4),naram(T,A(5)+.5,A(5,1)+1.1))}],
  [Math.min(E_(5)+.55,A(6)-1.35),{lao:()=>haathLao(1),draw:haathDraw(1)}],
  [subah,{lao:async()=>({bg:await haathBg({laltein:0,subah:1}),h:await Promise.all([0,1,2].map(i=>cheez(mutthiKhul(i)+(i?hatheliRaakh():''),[-900,-420,1600,840],1.5,[-300,-500,900],.9)))}),draw:async(g,t,T,sh)=>{THAND='#b9cbdb';DU={...DU,aag:.15};const L=sh.L;bichhao(g,L.bg,t,{z:1.12,x:-t*4});const u=T-khulna,i=u<0?0:u<.42?1:2,P={x:900,y:590+3*Math.sin(T*1.7)-6*ss(0,.6,u),s:1.22*(1+.012*t)};poora(g);rakhCheez(g,L.h[i],T,{...P,R:.55});if(i&&u<.6||u>.42&&u<.54){const j=u<.42?0:1,k=1-ss(j?.42:0,j?.52:.1,u);if(k>.02){g.globalAlpha=k;rakhCheez(g,L.h[j],T,{...P,R:.55,o:k});g.globalAlpha=1}}
    if(u>.05)raakhDhaar(g,T,1010,650,520,{n:60,w:120,s:3,a:.6*(1-ss(.8,2.6,u))});wash(g,'multiply',900,560,1300,[[0,'#eef4f8'],[1,'#5d7590']]);const k=1-ss(subah,subah+.6,T);if(k>0){poora(g);g.globalAlpha=k;g.fillStyle='#000';g.fillRect(0,0,1920,1080);g.globalAlpha=1}}}],
  [A(8)-.45,{set:'farsh3',du:{laltein:0,subah:.8,ghera:1,soye:['khaali'],upar3:khaali},lao,log:{},cam:JAO(SET.farsh3.CAM(1.5,.95,500),SET.farsh3.CAM(1.2,1.0,600))}],
  [A(9)-.3,{set:'farsh3',du:{laltein:0,subah:.8,ghera:1,soye:['khaali'],upar3:khaali},lao,log:{},cam:JAO(SET.farsh3.CAM(.62,1.3,1150),SET.farsh3.CAM(.5,1.02,1450))}],
  [A(10)-.8,{set:'chaukhat',du:{khula:1,laltein:0,lakeer:5,nish:CHK_BAHAR},log:{guddu:{pose:'peethKhade',jagah:[960,812,.8],p:1,bhaap:false,kaanpe:[[0,0],[A(10),.6]]}},cam:JAO(CAM(960,660,1,1.5),CAM(960,600,1,1.08))}]
 ]}});
