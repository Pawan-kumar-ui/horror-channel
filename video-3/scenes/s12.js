// Scene 12: pahunch gayi. Chulha, phir bina raakh ki raat, teeno Dadi ki khaat par.
kahani(12,{lead:.8,tail:2.4,gaps:{1:.9,2:1.1,3:.9,5:.9}},S=>{const A=S.at,E_=S.end;
 const m1=A(1,1)-.25,pr=A(2)-.45,dd=A(2,1)-.2,raat=A(3)-.6,lori=A(3,1)-.4,teen=A(4)-.5,ant=A(6)-1.1;
 const subah={maa:{pose:'baithe',haath:'khaali',ex:'sad',jagah:[452,985,.95],kram:1,nazar:[[0,[7,8,2,2,4]],[A(1)+.2,'meenu'],[A(2),[7,8,2,2,4]]]},meenu:{pose:'shaal',jagah:[772,985,.9],kram:2,ex:[[0,'sad'],[A(1)-.1,'half']],nazar:[[0,[4,5,2,0,3]],[A(1)-.15,'guddu']]},guddu:{pose:'baithe',haath:'taap',jagah:[1150,1010,.86],kram:4,ex:[[0,'sad'],[E_(1)+.1,'half']],nazar:[[0,'meenu'],[E_(1)+.35,'dadi']]},dadi:{pose:'baithe',haath:'shawl',jagah:[1412,995,.96],kram:3,ex:[[0,'normal'],[dd+.4,'naram']],nazar:[[0,'meenu'],[dd+1.5,[-3,8,-1,0,3]]]},babuji:{pose:'baithe',haath:'taap',jhola:false,neele:false,muffler:'gale',coat:true,jagah:[1690,985,.96],kram:2,ex:'normal',nazar:'meenu'}};
 const din={kaal:1,aagChulha:1,daant:1,ujala:.34},ragad=T=>Math.sin(T*3.6);
 const khaat3={guddu:{pose:'khaat',jagah:[1470,803,.84],kram:3,ex:[[0,'normal'],[teen,'sad'],[E_(6)+.55,'half']],jhuk:[[0,[11,12,4]],[teen,[5,6,2]]],aankhBand:[[lori+1.0,teen+.1]],nazar:[[0,'dadi'],[teen,[-9,1,-4,0,0]],[E_(5)+.2,[-7,3,-3,0,1]],[A(6)+.1,[8,0,3,1,0]]]},meenu:{pose:'khaat',jagah:[1782,803,.84],kram:3,ex:[[0,'half'],[teen,'sad'],[E_(6)+.75,'half']],jhuk:[[0,[-11,-12,4]],[teen,[-5,-6,2]]],aankhBand:[[lori+1.5,teen+.2]],nazar:[[0,'dadi'],[teen,[-9,1,-4,0,0]],[E_(5)+.5,[-8,3,-3,0,1]],[A(6)+.25,[-8,0,-3,-1,0]]]},
  dadi:{pose:'baithe',haath:'shawl',jagah:[1628,803,.95],kram:1,ex:[[0,'naram'],[E_(6)+.15,'muskaan']],nazar:[[0,[-5,6,-1,2,4]],[teen,[-9,1,-4,0,0]]],muh:[...Array(Math.max(0,Math.floor((teen-lori-.4)/.31)))].map((_,i)=>[lori+.2+i*.31,lori+.2+i*.31+.2,i%3?1:2]),aankhBand:[[E_(6)+.7,999]]}};
 const raatDu={laltein:.62,meenuSoyi:0,raakh:0,khaatG:1,daant:0,nish:[]};
 const gaana=[A(3,1)-.3,(E_(3)-A(3,1)+1.0)/4];
 return {du:{daant:1},parda:[[raat,.5,.2,.6]],
 tracks:len=>AW3(S,len,{jheengur:[[0,0],[raat,0],[raat+.7,.7],[teen,.6],[E_(4),.5],[E_(4)+.2,.0]],tr:[[chulhaSun(len),[[0,.16],[raat-.4,.16],[raat+.1,0]]],[chidiyaSun(len,0,raat,.6),[[0,.07],[raat-.5,.05],[raat,0]],.3],
  [loriSun(len,[0,1,2,3].map(i=>[i,gaana[0]+i*gaana[1],gaana[0]+(i+1)*gaana[1]+.2])),.07,.5],[goonj(len),[[0,0],[E_(5),0],[S.total,0]]]],
  dhun:{bich:[[0,0],[.6,.04],[raat-.4,.04],[raat,0]],chup:[[E_(4)+.3,S.total]]}}),
 shots:[
  [0,{set:'chulha',du:din,log:subah,lao:async()=>({p:await cheez(pairLete(.36),[-90,-90,340,180],3,[400,-60,300],1.2)}),upar:async(g,C,T,S_,M,L_)=>{lagao(g,C,1);g.save();g.beginPath();g.rect(400,780,238,260);g.clip();g.translate(566,918);chhaap(g,L_.p,.9);g.restore();poora(g);const k=ragad(T);await baazuTak(g,C,T,M,'maa',1,[592+12*k,908-5*k]);await baazuTak(g,C,T,M,'maa',0,[556-12*k,934+4*k])},cam:JAO(CAM(1010,650,1,1.12),CAM(960,665,1,1.24))}],
  [m1,{set:'chulha',du:din,log:{meenu:subah.meenu},cam:DHEERE(CAM(775,800,1,3.1),.05)}],
  [pr,{lao:async()=>({bg:await dhundhla(CAM(700,900,1,1.9),0,S,{set:'chulha',du:din}),p:await cheez(pairLete(1.5)+cloth3('M330,-210 C420,-250 700,-236 1200,-260 V330 C800,300 520,300 380,280 C330,180 372,60 340,-40Z',['#3a322c','#6f6052','#a99a86'],[[420,-220,470,40,430,290,26],[600,-230,640,40,610,290,30],[820,-236,850,40,820,300,30]],kp('twl'),320,1200,'oon'),[-330,-300,1500,660],1.5,[900,-300,700],1.15),a:await cheez(haathMaa(-1),[-520,-900,900,1200],1.3,[600,-200,700],1.1),b:await cheez(haathMaa(1),[-380,-900,900,1200],1.3,[600,-200,700],1.1)}),draw:async(g,t,T,sh)=>{const L=sh.L,k=ragad(T);bichhao(g,L.bg,t,{z:1.12,x:-t*6});poora(g);const D=g.createLinearGradient(0,640,0,1080);D.addColorStop(0,'rgba(30,18,16,0)');D.addColorStop(1,'rgba(26,16,18,.6)');g.fillStyle=D;g.fillRect(0,0,1920,1080);rakhCheez(g,L.p,T,{x:790,y:640,s:1+.012*t,R:1});rakhCheez(g,L.a,T,{x:700-34*k,y:640+10*k,s:1.02,R:1});rakhCheez(g,L.b,T,{x:1080+34*k,y:700-10*k,s:1.02,R:1});golaRoshni(g,1100,560,1350,1)}}],
  [dd,{set:'chulha',du:din,log:{dadi:subah.dadi},cam:DHEERE(CAM(1408,800,1,2.9),.06)}],
  [raat,{set:'kamra3',du:raatDu,log:{},cam:DHEERE(RC(300,800,2.1),.04)}],
  [lori,{set:'kamra3',du:raatDu,log:khaat3,cam:DHEERE(RC(1628,650,2.1),.05)}],
  [teen,{set:'kamra3',du:raatDu,log:khaat3,cam:RUKA(RC(972,585,1.03))}],
  [ant,{set:'kamra3',du:raatDu,log:khaat3,cam:DHEERE(RC(1610,560,3.1),.05)}]
 ]}});
