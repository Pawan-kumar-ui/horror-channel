// Scene 12: paanch. Pehli baar baahar. Phir ek rajai mein paanch sir, har ginti par ek bhaap, "paanch" par asli Meenu ki.
kahani(12,{lead:1.4,tail:3.4,gaps:{1:.6,2:.7,3:.7,4:.7,5:1.4,6:.8,7:3,8:.7}},S=>{const A=S.at,E=S.end,khuli=A(1)+.35,khul=A(1)+1.15,cn=[1,2,3,4].map(k=>A(7,k)),paanch=[A(8)+.05,A(8,1)+.05];
 const seat=SET.kamra.seat,RZ5={dadi:{pose:'razai',aankhBand:[[0,cn[0]-.6]],bhaap:[cn[2]-.05,cn[2]+4.6]},maa:{pose:'razai',bhaap:[cn[1]-.05,cn[1]+4.4]},guddu:{pose:'razai',bhaap:[cn[0]-.05,cn[0]+4.5,A(9)+1.3]},babuji:{pose:'razai',muffler:'nahi',bhaap:[cn[3]-.05,cn[3]+4.2]},meenu:{pose:'razai',bhaap:paanch}};
 for(const k in RZ5)Object.assign(RZ5[k],{jagah:seat[k],p:1,fog:0,roshni:.95,bhaapZor:1.25,nazar:'neeche',bori:0});
 Object.assign(RZ5.dadi,{aankhBand:[[0,cn[2]-.5],[cn[2]+1.4,99]],ex:'love'});Object.assign(RZ5.maa,{aankhBand:[[0,cn[1]-.5],[cn[3],99]],jhuk:[4,6,0]});Object.assign(RZ5.meenu,{aankhBand:[[0,999]],jhuk:[4,4,2]});Object.assign(RZ5.babuji,{nazar:[-6,3,-1,-3,0],ex:'normal',jhuk:[-4,-4,0]});
 Object.assign(RZ5.guddu,{nazar:[[0,[-4,3,-1,-2,0]],[cn[0]-.4,[0,7,0,0,2]],[cn[1]-.5,[-8,1,-1.6,-2,0]],[cn[2]-.5,[-9,1,-2,-3,0]],[cn[3]-.5,[8,1,1.6,2,0]],[cn[3]+1.2,[-6,2,-1.4,-3,0]]],ex:[[0,'sad'],[A(9)-.1,'laugh']],aansu:[[0,1],[A(6)+2,0,2]]});
 const kam=(cam,l=RZ5)=>({set:'kamra',log:l,cam,du:{aag:.8,hawaKam:0,din:0}});
 const maaD={pose:'diya',ex:'scared',nazar:'babuji',kram:1500},bab={pose:'kurta',muffler:'nahi',ex:'sad',nazar:[[0,'neeche'],[A(3,2),'maa'],[A(4)+.3,'neeche'],[A(5)-.2,'maa'],[E(5)-1,'neeche']],p:.98,fog:0,kaanpe:.8,bhaapZor:1.1},mee={pose:'lipti',ex:'sad',nazar:'neeche',aankhBand:[[0,A(4,3)],[A(5)+1,99]],bhaapZor:.7,kram:2000,p:.985,fog:0,saansPer:3.4};
 const dX=[[0,300],[A(3)-.2,300],[A(3)+.3,720,3.4]];
 return {k:{khuli,khul,cn,paanch},du:{aag:.55,hawaKam:.05,kundi:[[0,1],[khuli,0,.4]],khula:[[0,0],[khul,1,.6]],hil:0,diyaX:dX,diyaY:760},log:{},
 shots:[
  [0,{set:'gatePaas',log:{maa:{pose:'peethKhade',jagah:[1230,1230,1.35],p:1,fog:0,kram:1}},cam:JAO(CAM(980,680,1,1.02),CAM(960,680,1,1.16)),du:{aag:.5},upar:(g,C,T)=>gol(g,C,1,1080,760,620,[[0,'rgba(255,196,112,.5)'],[.4,'rgba(255,150,66,.16)'],[1,'rgba(255,120,40,0)']],'screen',.85+.15*jhilmil(T))}],
  [A(1,1)-.15,{set:'gatePaas',log:[],cam:JAO(CAM(960,680,1,1.3),CAM(960,700,1,1.75)),upar:(g,C,T)=>gol(g,C,1,960,1050,620,[[0,'rgba(255,196,112,.42)'],[.4,'rgba(255,150,66,.14)'],[1,'rgba(255,120,40,0)']],'screen',.85+.15*jhilmil(T))}],
  [A(1,2)-.2,{draw:async(g,t,T,sh)=>{const Q=sh.Q??=await raastaLao(),d=sh.b-sh.a,u=ss(-.15,1.1,t/d),z=1.42,x=bich(620,1230,u),y=bich(720,430,u);g.setTransform(z,0,0,z,960-x*z,540-y*z);g.drawImage(Q.z.b,...Q.z.V);g.translate(560,560);g.scale(.92,.92);chhaap(g,Q.lal,.8);g.setTransform(z,0,0,z,960-x*z,540-y*z);poora(g);const lx=bich(760,1080,u),G=g.createRadialGradient(lx,620,40,lx,620,1150);[[0,'#fff0d2'],[.25,'#ecd9c2'],[.6,'#aebccc'],[1,'#7f94ab']].forEach(a=>G.addColorStop(...a));g.globalCompositeOperation='multiply';g.fillStyle=G;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='screen';g.fillStyle='rgba(120,112,108,.42)';g.fillRect(0,0,1920,1080);g.globalCompositeOperation='source-over';g.globalAlpha=.5;g.drawImage(Q.koh.b,-160-t*22,-160,2240,1320);g.globalAlpha=1}}],
  [A(2)-.3,{set:'baada',log:{maa:{...maaD,jagah:[[0,330,1040,1.12],[A(2)-.3,330,1040,1.12],[A(3),430,1040,1.12,A(3)-A(2)]],nazar:[[0,[-6,0,-1.4,-2,0]],[A(2,1)-.2,[7,0,1.6,2,0]]]},guddu:{pose:'khade',jagah:[620,1050,1.05],nazar:[[0,[-6,0,-1,-1,0]],[A(2,1),[7,0,1,1,0]]],ex:'scared',kram:1400}},cam:DHEERE(CAM(480,640,1,1.62,{sx:930,sy:545}),.05)}],
  [A(3)-.35,{set:'baada',log:{maa:{...maaD,jagah:[[0,400,1040,1.12],[A(3)-.3,400,1040,1.12],[A(3)+3.4,600,1050,1.12,3.2]]},babuji:bab,meenu:mee},cam:RAH([[0,CAM(700,620,1,1.25,{sx:900,sy:530,D:-20})],[A(3)+.4,CAM(1000,640,1,1.3,{sy:530,D:10}),2.2],[A(3,2)-.4,CAM(1130,730,1,2.0,{sy:540,D:20}),1.8]])}],
  [A(4)-.35,{set:'baada',log:{babuji:bab,meenu:mee},du:{diyaX:760},cam:RAH([[0,CAM(1125,850,1,2.9,{sy:560,D:20})],[A(4,4)-.5,CAM(1130,590,1,2.9,{sy:560,D:20}),1.7]])}],
  [A(5)-.35,{set:'baada',log:{babuji:{...bab,aansu:[[0,0],[A(5,1),1,1]]},meenu:mee},du:{diyaX:760},cam:DHEERE(CAM(1130,640,1,2.35,{sy:530,D:20}),.07)}],
  [E(5)+.35,{set:'baada',log:{maa:{...maaD,jagah:[760,1060,1.12],ex:'sad',aansu:1,nazar:[6,5,1.4,2,2]},guddu:{pose:'khade',jagah:[545,1050,1.05],nazar:[7,3,1,1,1],ex:'sad',aansu:1,kram:1400},babuji:bab,meenu:mee},du:{diyaX:740},cam:DHEERE(CAM(900,680,1,1.36,{sy:560,D:0}),.05)}],
  [A(6)-.3,kam(JAO(CAM(945,560,1,1.34),CAM(945,580,1,1.24)))],
  [A(7)-.4,kam(JAO(CAM(945,540,1,1.72),CAM(945,600,1,1.2)))],
  [A(8)-.45,kam(DHEERE(CAM(945,510,1,2.7,{sx:960,sy:540}),-.05))],
  [A(9)-.3,kam(JAO(CAM(1160,500,1,2.6,{sx:1010,sy:540}),CAM(1000,560,1,1.5)))]
 ]}});
