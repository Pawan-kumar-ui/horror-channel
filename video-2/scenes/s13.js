// Scene 13: jhola. Rajai, subah, railgaadi, hawa wali taraf.
kahani(13,{lead:1.2,tail:5.2,gaps:{1:.8,2:.6,3:2,4:.8,5:1,6:.8,7:1,8:2.2,9:.7,10:1,11:.6,12:1.2}},S=>{const A=S.at,E=S.end,seat=SET.kamra.seat,sub=A(9)-.7,yad=A(11,1)-.2,ch=A(13,2);
 const R={};for(const k of SAB5)R[k]={pose:'razai',jagah:seat[k],p:1,fog:0,roshni:.95,nazar:'neeche',bhaapZor:.8};
 Object.assign(R.dadi,{aankhBand:[[0,999]],ex:'love'});Object.assign(R.maa,{aankhBand:[[0,999]],jhuk:[4,6,0]});
 Object.assign(R.meenu,{ex:'half',nazar:[[0,[7,2,1.6,2,0]]],aankhBand:[[0,A(1)-.4],[E(3)+.5,999]],jhuk:[5,6,2],ex:'normal'});
 Object.assign(R.guddu,{ex:[[0,'normal'],[A(3,1)-.1,'scared'],[A(4),'sad']],nazar:[[0,[-7,2,-1.6,-2,0]],[A(3,1)+.3,[0,1,0,0,0]],[A(4,1),[0,-3,0,0,0]],[A(5)-.3,[8,1,1.8,2,0]],[A(5,1),[0,7,0,0,2]],[A(6)+.4,[8,1,1.6,2,0]]],aansu:[[0,0],[A(8,2),1,1]]});
 Object.assign(R.babuji,{muffler:'nahi',ex:[[0,'normal'],[A(8),'sad']],nazar:[[0,[0,-3,0,0,0]],[A(5)+.7,[-8,1,-1.6,-2,0]],[A(8)-.2,[-4,5,-1,-1,1]],[A(8,2),[0,-2,0,0,0]],[A(8,4),[-8,2,-1.6,-3,0]]],aansu:[[0,0],[A(8,2)+.4,1,1]],palak:[[A(8,1),A(8,2)]]});
 const kam=(cam,l=R)=>({set:'kamra',log:l,cam,du:{aag:.8,din:0,hawa:[],hawaKam:0}});
 // subah
 const Gs={pose:'baithe',jagah:[1230,985,.95],haath:'shawl2',nazar:'neeche',ex:'normal'};
 const din={din:1,aag:0,geeli:1,jhola:0,gate:0,hawaKam:0,saafKohra:.75,aageKohra:.08,gateKohra:.1,kinara:.35,pattaNahi:true};
 const rail=(x0,x1,s,y)=>async(g,C,T,S,M,L)=>{};
 const dinBg=async(sh,cam,log={})=>sh.bg??=await dhundhla(cam,A(9),S,{log,du:din});
 const dhoop=(g,t,a=.5)=>{poora(g);g.globalCompositeOperation='soft-light';g.fillStyle=`rgba(255,196,112,${.62*a})`;g.fillRect(0,0,1920,1080);const G=g.createRadialGradient(1980,-120,0,1980,-120,1500);G.addColorStop(0,`rgba(255,222,160,${.72*a})`);G.addColorStop(.35,`rgba(255,206,136,${.3*a})`);G.addColorStop(1,'rgba(255,200,130,0)');g.globalCompositeOperation='screen';g.fillStyle=G;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='source-over'};
 const hawaLakeer=(g,T,a)=>{poora(g);g.lineCap='round';for(let i=0;i<34;i++){const v=900+900*hsh(i,1),x=2300-((T*v+hsh(i,2)*2700)%2700),y=80+960*hsh(i,3)+20*Math.sin(T*2+i),l=120+240*hsh(i,4);g.globalAlpha=a*(.12+.22*hsh(i,5));g.strokeStyle='#dbe8f0';g.lineWidth=1.6+3*hsh(i,6);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-10+20*hsh(i,7),x+l,y+6);g.stroke()}g.globalAlpha=1};
 return {k:{sub,yad,ch},du:{aag:.8},log:{},
 shots:[
  [0,kam(DHEERE(CAM(1050,500,1,2.15,{sx:960,sy:530}),.06))],
  [A(2)-.3,kam(DHEERE(CAM(1160,505,1,2.8,{sx:980,sy:550}),.04))],
  [A(3)-.3,kam(DHEERE(CAM(942,500,1,2.8,{sx:940,sy:550}),.05))],
  [A(3,1)+.75,kam(DHEERE(CAM(1160,505,1,2.9,{sx:960,sy:550}),.09))],
  [A(4)-.3,kam(JAO(CAM(945,560,1,1.42),CAM(1100,560,1,1.5)))],
  [A(4,2)-.2,kam(DHEERE(CAM(1275,510,1,2.2,{sx:960,sy:540}),.05))],
  [A(6)-.35,kam(DHEERE(CAM(1392,510,1,2.7,{sx:980,sy:550}),.04))],
  [A(7)-.3,kam(DHEERE(CAM(1160,505,1,2.7,{sx:940,sy:550}),.05))],
  [A(8)-.35,kam(DHEERE(CAM(1392,510,1,2.6,{sx:970,sy:550}),.16))],
  [E(8)+.75,kam(DHEERE(CAM(1275,510,1,2.0,{sx:960,sy:540}),-.06))],
  [sub,{log:{},du:din,cam:JAO(CAM(1000,680,.85,1.16,{sy:560,D:-20}),CAM(1200,780,.95,1.6,{sy:560,D:40})),sabse:(g,C,T)=>dhoop(g,T,1)}],
  [A(9,1)-.35,{sun:'aangan',draw:async(g,t,T,sh)=>{await dinBg(sh,CAM(1300,860,1,1.9,{sy:470}));bichhao(g,sh.bg,t,{z:1.08});const Z=sh.Z??=await railLao(2.4,[200,-300,700],1.0),J=sh.J??=await cheez(jholaKhula(),[-130,-110,260,220],5,[200,-300,700],1.0),u=naram(T,A(9,1)-.1,A(9,1)+1.5),k=1+.02*t;g.setTransform(k,0,0,k,960-960*k,600-600*k);
     // rail jhole se upar uthti hai; aage ka hissa jhola dhak leta hai
     g.save();g.translate(960,690);g.scale(4.6,4.6);chhaap(g,J,.9);g.restore();g.save();g.beginPath();g.moveTo(0,-400);g.lineTo(1920,-400);g.lineTo(1920,470);g.quadraticCurveTo(960,560,0,470);g.closePath();g.clip();railDikhao(g,Z,{x:900,y:bich(700,500,u),s:1.75,ghoom:0,dibba:false,rot:bich(-.16,-.05,u),R:.95});g.restore();dhoop(g,T,.8)}}],
  [A(9,2)-.2,{draw:async(g,t,T,sh)=>{await dinBg(sh,CAM(1100,860,1,1.7,{sy:400}));bichhao(g,sh.bg,t,{z:1.08+.01*t});const Z=await railLao(2.4,[200,-300,700],1.0),k=1+.035*t;g.setTransform(k,0,0,k,960-960*k,640-640*k);g.fillStyle='rgba(20,14,10,.4)';g.filter='blur(14px)';g.beginPath();g.ellipse(840,842,640,26,0,0,7);g.fill();g.filter='none';railDikhao(g,Z,{x:1010,y:840,s:2.5,R:.95});dhoop(g,T,.8)}}],
  [A(10)-.35,{log:{maa:{pose:'khade',jagah:[640,900,.88],nazar:'guddu',ex:[[0,'normal'],[A(10,1),'sad']],p:.8,fog:0},guddu:{...Gs,haath:'taap',nazar:'maa'}},du:din,cam:JAO(CAM(760,620,.85,1.6,{sx:940,sy:545}),CAM(780,610,.85,1.72,{sx:940,sy:545})),sabse:(g,C,T)=>dhoop(g,T,.9)}],
  [A(10,1)-.3,{draw:async(g,t,T,sh)=>{await dinBg(sh,CAM(500,800,.8,1.8,{sy:380}));bichhao(g,sh.bg,t,{z:1.1});const c=sh.c??=[await cheez(khaaliChappal(1,true),[-60,-40,120,80],9,[120,-200,500],1.0),await cheez(khaaliChappal(-1,false),[-60,-40,120,80],9,[120,-200,500],1.0)],k=1+.03*t;g.setTransform(k,0,0,k,960-960*k,600-600*k);poora(g);g.fillStyle='rgba(18,12,8,.42)';g.filter='blur(12px)';for(const x of [690,1220]){g.beginPath();g.ellipse(x,790,250,34,0,0,7);g.fill()}g.filter='none';rakhCheez(g,c[1],T,{x:690,y:700,s:7.6*k,rot:-5,R:.95});rakhCheez(g,c[0],T,{x:1230,y:712,s:7.6*k,rot:7,R:.95});dhoop(g,T,.7)}}],
  [A(11)-.35,{log:{guddu:{...Gs,haath:'taap',nazar:[[0,'neeche'],[A(11)+1.2,[7,-1,1.4,2,0]]],ex:[[0,'normal'],[A(11)+1.2,'sad']]}},du:din,cam:DHEERE(CAM(1230,720,1,2.6,{sx:930,sy:555}),.06),sabse:(g,C,T)=>dhoop(g,T,.9)}],
  [yad,{set:'gateSe',log:{babuji:{pose:'peethKhade',jagah:[1395,1500,1.7],p:1.3,shawl:true,fog:0,kram:3000,roshni:.35,bhaap:[yad+.4,yad+3]},guddu:{jagah:[640,960,.92],nazar:'aag',ex:'normal'},meenu:{jagah:[985,965,.95],nazar:'guddu',ex:'laugh'}},du:{aag:.95,din:0,jhola:null,hawaKam:.1},cam:JAO(CAM(1060,760,.95,1.36,{sy:555}),CAM(960,740,.95,1.12,{sy:555})),sabse:(g,C,T)=>{hawaLakeer(g,T,1);yaad(g,.18)}}],
  [A(12)-.3,{log:{guddu:{nazar:'meenu',ex:'laugh'},meenu:{nazar:'guddu',ex:'laugh'},babuji:{muffler:'gale',neele:false,nazar:[[0,'guddu']],ex:'normal'}},du:{aag:.95,din:0,jhola:null,hawaKam:0},cam:JAO(BICH(['guddu','meenu'],2.0,{sy:560}),BICH(['guddu','babuji'],1.42,{sy:555,D:20})),sabse:g=>yaad(g,.18)}],
  [A(13)-.4,{log:{guddu:{...Gs,haath:'taap',nazar:[[0,[7,0,1.4,2,0]],[A(13,1),'neeche']],ex:'sad',aansu:.9},babuji:{pose:'khade',muffler:'gale',neele:false,shawl:true,jagah:[1560,900,.94],p:.8,fog:0,nazar:'guddu',ex:'normal'}},du:{...din,jhola:null},cam:DHEERE(CAM(1400,585,.9,1.45,{sx:960,sy:545}),.05),sabse:(g,C,T)=>dhoop(g,T,.9)}],
  [ch-.5,{draw:async(g,t,T,sh)=>{await dinBg(sh,CAM(1100,860,1,1.7,{sy:400}));bichhao(g,sh.bg,t,{z:1.08+.006*t});const Z=await railLao(2.4,[200,-300,700],1.0),H=sh.H??=await cheez(pinchBig3('g')+aastNeela(),[-1180,-200,1460,420],1.6,[200,-400,800],1.0);const chale=E(13)+.7,mod=clamp((T-ch+.2)/(chale-ch-.2)),v=Math.max(0,T-chale),x=960+90*v*v*Math.min(1,v)+120*Math.max(0,v-1),gh=(x-960)/56,ck=v>0?-(v*2.6)-6.3:Math.floor(mod*5)*-1.26-1.26*ss(0,.7,(mod*5)%1),hat=naram(T,chale-.35,chale+.35);
     g.fillStyle='rgba(20,14,10,.4)';g.filter='blur(14px)';g.beginPath();g.ellipse(x-160,842,640,26,0,0,7);g.fill();g.filter='none';railDikhao(g,Z,{x:x+20,y:840,s:2.5,R:.95,ghoom:gh,chaabi:ck});
     rakhCheez(g,H,T,{x:700-520*hat,y:642+240*hat,s:1.28,rot:-20+7*Math.sin((mod*5%1)*6.28)*(1-hat),R:.95});dhoop(g,T,.8)}}],
  [E(13)+2.4,{log:{guddu:{...Gs,haath:'taap',nazar:[[0,'neeche'],[E(13)+3.4,[7,0,1.4,2,0]]],ex:'normal'},babuji:{pose:'khade',muffler:'gale',neele:false,shawl:true,jagah:[1560,900,.94],p:.8,fog:0,nazar:'guddu',ex:'normal'}},du:{...din,jhola:null},cam:JAO(CAM(1360,660,.9,1.42,{sx:960,sy:550}),CAM(1180,640,.85,1.12,{sx:960,sy:560})),upar:async(g,C,T,S,M,L)=>{const Z=await railLao(1.4,[200,-300,700],1.0),v=T-E(13)-2.4;lagao(g,C,1);g.translate(1430-60*v,1012);railDikhao(g,Z,{x:0,y:0,s:.6,kx:-1,ghoom:v*3,chaabi:-v*2.6,R:.95})},sabse:(g,C,T)=>dhoop(g,T,.9)}]
 ]}});
