// Scene 2: raakh dab rahi thi. Raat, kundi lagi, laltein dheemi.
SET.kamra3.shaam=1;
kahani(2,{lead:1.1,tail:1.0,gaps:{1:.5,2:.2,3:.5,4:.7,5:.7,6:.9}},S=>{const A=S.at,E_=S.end;
 const p1=A(2,0)+.55,p2=A(3,0)+.15,p3=A(3,2)+.2,p4=A(4,1)-.1,p5=A(4,1)+1.0,jaaga=A(1,0)+.9;
 // darwaze se Guddu ki khaat ki taraf, tedhe
 const nish=[['munni',196,892,196,1,p1,1.5],['munni',246,910,166,-1,p2,1.3],['munni',330,962,122,1,p3,1.0],['munni',430,1000,98,-1,p4,.8],['munni',540,1012,78,1,p5,.8]];
 const raat={laltein:.42,meenuSoyi:0,daant:0,nish};
 const meenu={pose:'leti',jagah:JAGL,aankhBand:[[0,999]],ex:'scared',kram:1},guddu={pose:'leta',jagah:JAGL,ex:'scared',kram:2,palak:[[p1-.2,p1+1.6],[p2-.2,p2+1.4]],aankhBand:[[0,jaaga]],nazar:[[0,[0,2,0,0,0]],[jaaga+.7,[-5,4,-2,0,0]],[p2+.3,[-6,5,-3,0,0]],[p3+.4,[-7,5,-4,0,0]],[p4+.4,[-6,6,-5,0,1]],[p5+.3,[-4,7,-5,0,2]],[A(5)+.35,[8,-1,9,3,-3]]],kaanpe:[[0,0],[p1+.6,.5,.8]]};
 const dadi={pose:'baithe',haath:'shawl',ex:'naram',nazar:[[0,[-9,4,-3,-2,2]]]},sab={meenu,guddu,dadi};
 const ghar={laltein:1,shaam:1,meenuSoyi:0,bichhi:[[A(7,3)-.4,.18],[A(7,3)+.6,1,E_(7)-A(7,3)]]},hx=T=>kf([[0,20+400*.18],[A(7,3)+.6,420,E_(7)-A(7,3)]],T);
 return {du:raat,parda:[[A(7)-.3,.55,.05,.6,'bhaap']],
 tracks:len=>AW3(S,len,{jheengur:[[0,.8],[p1-.35,.8],[p1-.3,0],[A(7)-.3,0],[A(7)+.5,.4],[S.total,.4]],tr:[[raakhDabSun(len,[[p1,1,-.6],[p1+.75,.8,-.6],[p2,1,-.5],[p2+.65,.8,-.5],[p3,.7,-.4],[p4,.7,-.3],[p5,.7,-.2]]),.75,.1],
  [saansSun(len,[[jaaga+.3,'guddu',.7],[p1+1.7,'guddu',1],[p2+1.5,'guddu',.9],[A(4)-.4,'guddu',1.1],[E_(5)+.2,'guddu',.8]]),-3,.1],[goonj(len),[[0,0],[p2+1,0],[A(4),.09],[A(5)-.1,.13],[A(5),0],[A(6),.05],[A(7)-.4,0]]],[loriSun(len,[[0,A(7)-.1,E_(7,1)+1.4],[1,A(7,3),E_(7,3)+1]]),.09,.5]],
  dhun:{bich:[[0,0],[A(4)-.2,0],[A(4)+1.2,.08],[A(5)-.15,.08],[A(5)-.05,0],[A(6),.05],[E_(6),.07],[A(7)-.3,0]],chup:[[p1-.3,p2+1.5]]}}),
 shots:[
  [0,{set:'kamra3',log:{meenu,guddu},cam:JAO(RC(710,560,1.34),RC(640,600,1.5))}],
  // bina cut, camera sthir: raakh, kundi aur Guddu ka sir ek saath
  [A(2)-.3,{set:'kamra3',log:{meenu,guddu},cam:RUKA(RC(470,780,2.06))}],
  [A(4)-.35,{set:'kamra3',log:{meenu,guddu},cam:DHEERE(RC(742,672,3.9),.05)}],
  [A(4,1)-.4,{set:'kamra3',log:{meenu,guddu},cam:JAO(RC(440,900,2.7),RC(560,900,2.7))}],
  [A(5)-.4,{set:'kamra3',log:{meenu,guddu},cam:DHEERE(RC(750,668,3.5),.04)}],
  [A(6)-.35,{set:'kamra3',log:sab,cam:JAO(RC(1420,600,1.55),RC(1540,580,1.75))}],
  [A(6,1)+.3,{set:'kamra3',log:sab,cam:DHEERE(RC(1610,520,3),.07)}],
  // yaad: shaam
  [A(7)-.3,{set:'kamra3',du:{laltein:1,shaam:1,meenuSoyi:1,nish:[]},log:{},cam:JAO(RC(604,385,3),RC(604,405,3.6))}],
  [A(7,3)-.45,{lao:async()=>({bg:await dhundhla(RC(300,860,2),0,S,{set:'kamra3',du:ghar}),h:await cheez(mutthiDadi(),[-900,-900,1500,1300],1.3,[500,200,700],1.2),dh:await chitra(raakhDher(),[-340,-90,680,180],1.5)}),draw:async(g,t,T,sh)=>{DU={...DU,aag:1};const L=sh.L,x=780+t*36,y=430+Math.sin(T*2.1)*5;bichhao(g,L.bg,t,{z:1.12,x:-t*8});
    poora(g);g.globalAlpha=.95;g.drawImage(L.dh.b,520-1.0*t,850,950+t*60,215);g.globalAlpha=1;rakhCheez(g,L.h,T,{x:x-20,y:y-60,s:1.35,R:1});raakhDhaar(g,T,x+44,y+118,420,{n:260,w:44,s:4});wash(g,'screen',1500,300,1100,[[0,'rgba(255,180,90,.22)'],[1,'rgba(255,160,80,0)']])}}],
  [A(7,4)-.35,{set:'kamra3',du:{...ghar,nish:[]},log:{meenu:{pose:'khaat',nazar:[[0,'guddu'],[A(7,5),[-4,5,-2,0,1]]],ex:'half'},guddu:{pose:'khaat',ex:'half',nazar:[[0,[-7,4,-3,-1,2]],[A(7,5)-.2,'maa'],[A(7,6),[-7,4,-3,-1,2]]]},
    dadi:{pose:'raakh',haath:[[0,'dur']][0][1],jagah:[468,1000,.92],kapde:[[0,{haath:'dur'}],[A(7,5),{haath:'paas'}]],nazar:[-5,7,-2,-2,3],ex:'normal',kram:3000},maa:{pose:'khade',jagah:[[0,1330,1062,.92],[E_(7)+.3,900,1062,.92,E_(7)+.3-A(7,4)+.35]],nazar:'dadi',ex:'normal',kram:2500}},
    upar:(g,C,T)=>{const [s,X,Y]=nap(C,1),x=468-180*.92,y=1000-(338-226)*.92;raakhDhaar(g,T,X+x*s,Y+y*s,48*s,{n:70,w:16*s,s:1.3*s})},cam:JAO(RC(560,700,1.62),RC(640,690,1.55))}]
 ]}});
