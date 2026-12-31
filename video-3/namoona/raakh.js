// Shot 5.5 ka namoona: raakh hawa mein ek chhoti ladki par thahar jaati hai. 12 second, ek hi shot, camera sthir.
const KUL=12,PHENK=2.75,TIKI=3.0,DADIBOL=7.3,MUD=8.6,CHHUA=5.95,JHAD=10.55; // second
const MX=1012,MY=590,MS=.95; // Munni ke sir ki jagah
const dff=n=>{try{return eval(n)}catch(e){return ''}};
const DEFS_R=['DEFS3','SK_G','SK_D','SK_X','SK_C','BGDEFS','DEFS_K','DEFS_B'].map(dff).join('');
const PATH=[[196,888,196,1],[242,908,188,-1],[318,958,118,1],[392,1004,104,-1],[486,1006,96,1],[582,1030,92,-1],[676,1008,88,1],[772,1032,90,-1]].map(([x,y,r,m])=>({x,y,r,m})),AAKHRI=[{x:872,y:1014,r:92,m:1,t:.55},{x:962,y:1040,r:168,m:-1,t:1.45},{x:1030,y:1034,r:176,m:1,t:1.95}];
const rang2=(z,fn)=>{const w=z.b.width,h=z.b.height,mk=()=>new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true}),s=mk(),t=mk();s.drawImage(z.b,0,0);t.fillStyle='#fff';t.fillRect(0,0,w,h);t.setTransform(w/z.w,0,0,h/z.h,-z.x*w/z.w,-z.y*h/z.h);fn(t);const S=s.getImageData(0,0,w,h),T=t.getImageData(0,0,w,h).data,d=S.data;for(let i=0;i<d.length;i+=4){d[i]=d[i]*T[i]/255;d[i+1]=d[i+1]*T[i+1]/255;d[i+2]=d[i+2]*T[i+2]/255}s.putImageData(S,0,0);z.b.close();return {...z,b:s.canvas.transferToImageBitmap()}};
const gl=(g,mode,x,y,r,st)=>{const G=g.createRadialGradient(x,y,0,x,y,r);for(const [k,c] of st)G.addColorStop(k,c);g.globalCompositeOperation=mode;g.fillStyle=G;g.fillRect(-3000,-3000,6000,6000)};
// raat ki roshni: laltein se garam, baaki neela. (x,y) = laltein us cheez ke hisaab se
const raat=(x,y,r=620,k=1)=>g=>gl(g,'multiply',x,y,r,[[0,'#ffe2b4'],[.22,`rgb(${214*k|0},${158*k|0},${118*k|0})`],[.55,`rgb(${112*k|0},${104*k|0},${128*k|0})`],[1,`rgb(${62*k|0},${78*k|0},${120*k|0})`]]);
const [LX,LY]=JAGAH3.laltein;
// Dadi, bina daant, honth band aur gambhir (muskaan nahi)
const dadiBand=()=>{const s=dadi3('gum'),i=s.indexOf('<path d="M-14,71 C-6,66'),k=s.indexOf('M-12,78 C-6,88'),j=s.indexOf('>',k)+1;if(i<0||k<i)throw Error('dadi3 badal gaya');return s.slice(0,i)+P(quad([-17,75],[3,74],[24,75],3.6),'#3d160b')+P('M-11,79 C-5,85 11,85 17,78 C14,88 -8,89 -11,79Z','#A7623d','opacity=".7"')+s.slice(j)};
async function banao(){seed3=55;const L={};
 const kam=roomWall3()+TR(JAGAH3.khidki[0],JAGAH3.khidki[1],1,window3({sky:['#16294a','#3c638f','#7da5c8'],rain:false}))+TR(1206,336,.8,taak3({teeth:true,left:false}))+TR(604,330,.86,calJan())+roof3()+TR(...JAGAH3.darwaza,.93,darwaza3())+TR(...JAGAH3.patti,1,patti3())+
  BL(E(LX,LY+6,120,20,'#000','opacity=".6"'),'b8');
 const roshni=`<rect x="0" y="0" width="1920" height="1080" fill="#3f5f92" style="mix-blend-mode:color" opacity=".42"/>`+rg('ra',LX,LY-90,1250,[[0,'#ffe9c2'],[.12,'#eeb47a'],[.32,'#8d6350'],[.6,'#454058'],[1,'#232c4c']])+R(0,0,1920,1080,'url(#ra)','style="mix-blend-mode:multiply"')+
  `<g style="mix-blend-mode:screen">`+rg('rk',JAGAH3.khidki[0],340,460,[[0,'#6f9bd0',.42],[.5,'#466b9c',.16],[1,'#466b9c',0]])+R(0,0,1920,1080,'url(#rk)')+BL(P('M884,60 L948,60 L372,930 L70,930Z','#8fb8ea','opacity=".17"')+P('M900,60 L934,60 L300,920 L140,920Z','#a9cdf5','opacity=".13"')+E(222,902,210,52,'#a9cdf5','opacity=".42"'),'b16')+rg('rd',214,640,330,[[0,'#5d86bd',.3],[1,'#5d86bd',0]])+R(0,0,600,1080,'url(#rd)')+`</g>`;
 L.bg=await bake(kam+roshni,[0,0,1920,1080],1);
 L.lal=await bake(lantern3({on:true,k:.72}),[-110,-270,220,300],1);
 const kh=async(inner,V,x,y,r,k,sc=1.2)=>rang2(await bake(inner,V,sc),raat(LX-x,LY-90-y,r,k));
 const [gx,gy,gw]=JAGAH3.khaatG,[dx,dy,dw]=JAGAH3.khaatD;
 L.khG=await kh(TR(0,0,1,cot3(gw,170,{sag:22}))+TR(14,-10,1,meenuSoyi(gw-16)),[-60,-260,gw+130,470],gx,gy,760,.92);
 L.khD=await kh(TR(0,0,1,cot3(dw,170,{sag:22})),[-60,-100,dw+120,310],dx,dy,760,1);
 // Guddu
 const as=aasteen,hh=haath2;aasteen=(p,...a)=>p[0]>3?'':as(p,...a);haath2=()=>'';let dhad;try{dhad=bina(['bandarTopi'],()=>gudduB({haath:'taap'}))}finally{aasteen=as;haath2=hh}
 const god=cloth3('M-156,322 C-176,262 -140,212 -84,206 C-40,226 40,228 96,208 C150,214 182,262 168,322 C80,338 -60,338 -156,322Z',KAMBAL,[[-90,212,-120,270,-116,326,16],[-20,226,-30,280,-22,330,14],[70,218,96,270,88,326,16]],kambalDhaari,-160,172)+hand3(-46,206,1,SKN.g,1);
 const GX=GU.x,GY=GU.y,gk=s=>[(LX-GX)/s,(LY-90-GY)/s];const G=(inner,V)=>bake(inner,V,1.25).then(z=>rang2(z,raat(...gk(GU.s),900,.98)));
 L.gDhad=await G(dhad+god,[-220,70,440,290]);
 const sir=(ex,o)=>G(aankh(o,()=>bandarTopi(guddu3({ex,lx:6,ly:2}))),[-170,-220,340,400]);
 L.gS=[await sir('scared',{dx:3,dy:7,khuli:1}),await sir('scared',{dx:0,dy:0,khuli:0}),await sir('scared',{dx:9,dy:-1,khuli:1}),await sir('khula',{dx:9,dy:-1,khuli:1}).catch(()=>null),await sir('scared',{dx:9,dy:0,khuli:0})];
 const pt=R(-150,158,300,42,'#E6D3A6')+kp('bun'),so={pat:'bun',F:'oon',cuff:'#7d2a1e',over:''};
 const baz=h=>TR(0,0,1,h+as([0,0],[62,30],[118,6],52,42,SWG,so));
 L.gB=[await G(baz(fistAt([140,0],-90,1,'g',.62)),[-60,-80,290,170]),await G(baz(`<g transform="translate(134,2) rotate(82)">${hatheli(0,-6,0,-1,SKN.g,1,1.5)}</g>`),[-60,-80,290,170])];
 // jahan uski ungliyan lagin, wahan raakh reh jaati hai
 L.lagi=await bake([[-20,0],[-7,-7],[7,-7],[20,0],[2,16]].map(([x,y],i)=>[...Array(i==4?70:34)].map(()=>{const a=rnd()*6.28,q=Math.sqrt(rnd())*(i==4?15:7);return C(56+x*.75+Math.cos(a)*q,18+y*.9+Math.sin(a)*q*.9,rr(.7,1.9),rnd()>.4?'#dfe5e9':'#9aa4ac',`opacity="${rr(.4,.95).toFixed(2)}"`)}).join('')).join(''),[-20,-40,160,120],1.6);
 // Dadi
 const D=(inner,V)=>bake(inner,V,1.2).then(z=>rang2(z,raat((LX-DA.x)/DA.s,(LY-90-DA.y)/DA.s,760,.92))),H=HISSE.dadi();
 L.dD=await D(bina(['dadi3','palla'],()=>dadiB({haath:'shawl'})),[-240,70,480,300]);
 L.dP=await D(H.peeche,[-240,-240,480,600]);const dS=(m,o)=>D(aankh(o,()=>(m==='band'?dadiBand():dadi3(m))+palla({c:BHURI,bd:'#7d2a1e',gd:'#E2BE82',w:93,t:-101,buti:butiS(BB,-150,160,-170,360,40)})),[-240,-240,480,600]);L.dS=[await dS('gum',{dx:-10,dy:4,khuli:1}),await dS('band',{dx:-10,dy:4,khuli:0}),await dS('band',{dx:-10,dy:4,khuli:1})];
 // nishaan
 const ch=(p,o)=>chhapa(0,0,p.r,p.m,.98,p.x<300?'#5b646d':'#cfd8e0',o);L.nis=await Promise.all([...PATH,...AAKHRI].map(async(p,i)=>({...p,z:await bake(BL(ch(p,p.x<300?.85:lerp(.46,.4,i/8)),'b0')+(p.x<300?'':[...Array(46)].map(()=>{const a=rnd()*6.28,q=Math.sqrt(rnd())*34;return C(Math.cos(a)*q*1.25,Math.sin(a)*q*.62,rr(.5,1.5),'#c3ccd3',`opacity="${rr(.2,.65).toFixed(2)}"`)}).join('')),[-60,-40,120,80],1.4)})));
 for(const n of L.nis)if(n.x>300){const w=n.z.b.width,h=n.z.b.height,x=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});x.drawImage(n.z.b,0,0);const I=x.getImageData(0,0,w,h);for(let i=0;i<w*h;i++)I.data[i*4+3]*=clamp(.15+1.5*nz(i%w/7,Math.floor(i/w)/7,n.x)*(.5+.8*hash(i+n.y)));x.putImageData(I,0,0);n.z.b=x.canvas.transferToImageBitmap()}
 L.M=await munniBanao();L.kanLand=munniKan(L.M,{sir:[0,0],haathB:-6,haathD:-4},5200);L.kanJhad=munniKan(L.M,{sir:[9,0],haathB:-1,haathD:-21},5200);return L}
const GU={x:706,y:520,s:.88},DA={x:1628,y:482,s:.95},KANDHA=[62,150];
const kf2=(A,t)=>{let v=A[0][1];for(let i=1;i<A.length;i++){const [a,p]=A[i-1],[b,q]=A[i];if(t>=b)v=q;else if(t>a)return lerp(p,q,ss(0,1,(t-a)/(b-a)));else break}return v};
let MC=null,PUFF=null;
const puff=()=>{if(PUFF)return PUFF;PUFF=[0,1,2,3].map(s=>{const c=new OffscreenCanvas(256,256),x=c.getContext('2d'),d=x.createImageData(256,256);for(let j=0;j<256;j++)for(let i=0;i<256;i++){const r=Math.hypot(i-128,j-128)/128,n=.55*nz(i/40,j/40,s+20)+.3*nz(i/17,j/17,s+30)+.15*nz(i/7,j/7,s+40),a=clamp((1-r)*1.5)*clamp((n-.28)*2.1),k=(j*256+i)*4,v=196+46*n;d.data[k]=v-8;d.data[k+1]=v;d.data[k+2]=v+8;d.data[k+3]=a*255}x.putImageData(d,0,0);return c});return PUFF};
// uchhali hui raakh: jo Munni par nahi tiki
const URTI=[...Array(3400)].map((_,i)=>{const a=lerp(-1.02,.30,hash(i+.1)),v=lerp(330,1180,Math.pow(hash(i+.2),.8));return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-130,t:PHENK+hash(i+.3)*.16,s:lerp(1.1,3.2,hash(i+.4)**2),c:Math.floor(hash(i+.5)*4),dr:lerp(1.7,3.4,hash(i+.6)),gz:1004+(hash(i+.7)+hash(i+.71)-1)*74,vt:lerp(120,330,hash(i+.8)),n:i}});
const KR=['#77828d','#a4afb9','#cdd6dd','#f3f7fa'];
const uda=(p,dt)=>{const k=(1-Math.exp(-p.dr*dt))/p.dr;return [p.vx*k+Math.sin(dt*2.2+p.n)*9*Math.min(1,dt),p.vy*k+p.vt*(dt-k*.9)]};
function chitra5(g,L,t){const kp_=.5+.24*Math.sin(t*9.1)+.18*Math.sin(t*15.7+1)+.08*Math.sin(t*23.3+2);
 const rk=(z,x,y,s=1,rot=0,ax=0,ay=0,sy=1)=>{g.save();g.translate(x,y);g.scale(s,s);if(rot||sy!==1){g.translate(ax,ay);g.rotate(rot*Math.PI/180);g.scale(1,sy);g.translate(-ax,-ay)}g.drawImage(z.b,z.x,z.y,z.w,z.h);g.restore()};
 g.drawImage(L.bg.b,0,0,W,H);
 // laltein ki roshni ki halki kaanp
 wash(g,'screen',LX,LY-90,430,[[0,`rgba(255,190,104,${.50+.12*kp_})`],[.3,`rgba(240,140,62,${.17+.05*kp_})`],[1,'rgba(230,120,50,0)']]);
 rk(L.lal,LX,LY+2,.92);wash(g,'screen',LX,LY-68,92,[[0,`rgba(255,214,140,${.55+.2*kp_})`],[1,'rgba(255,170,80,0)']]);
 rk(L.khG,JAGAH3.khaatG[0],JAGAH3.khaatG[1]);
 // Dadi
 rk(L.khD,JAGAH3.khaatD[0],JAGAH3.khaatD[1]);const jh=kf2([[0,0],[DADIBOL-.7,0],[DADIBOL+.1,1],[12,1]],t),sd=Math.sin(t*1.5)*1.2;
 rk(L.dP,DA.x-jh*9,DA.y+sd*.5+jh*5,DA.s,-jh*5-1.5,4,150);rk(L.dD,DA.x,DA.y,DA.s,0,0,338,1+sd*.0016);const dk=(t%4.7>4.35&&t%4.7<4.5)?1:0;const bol=t>DADIBOL&&t<DADIBOL+1.45&&Math.sin((t-DADIBOL)*21)+.6*Math.sin((t-DADIBOL)*13)>-.1;rk(L.dS[bol?0:dk?1:2],DA.x-jh*9,DA.y+sd*.5+jh*5,DA.s,-jh*5-1.5,4,150);
 // nishaan
 for(const n of L.nis){let a=1,sq=1;if(n.t!=null){a=ss(n.t,n.t+.34,t);if(a<=0)continue}const f=n.z;g.save();g.globalAlpha=a;g.drawImage(f.b,n.x-60,n.y-40,120,80);g.restore();
  if(n.t!=null&&t<n.t+.9){const u=(t-n.t)/.9;for(let i=0;i<16;i++){const b=hash(i+n.x)*6.28,r=u*lerp(14,42,hash(i+n.y));g.globalAlpha=.5*(1-u);g.fillStyle='#dfe7ee';g.fillRect(n.x+Math.cos(b)*r,n.y+Math.sin(b)*r*.4-u*(1-u)*26*hash(i),2,2)}g.globalAlpha=1}}
 // Guddu
 const dar=(t<PHENK-.7?.25:t<TIKI+1?.5:1),kx=Math.sin(t*41)*.7*dar,saas=Math.sin(t*2.6)*1.4,fk=kf2([[0,0],[PHENK-.55,0],[PHENK-.18,-1],[PHENK+.12,1],[PHENK+.9,.8],[TIKI+1.6,.15],[12,.1]],t);
 const peeche=kf2([[0,0],[TIKI+1.5,0],[TIKI+1.72,2.2],[TIKI+2.6,1.7],[CHHUA-.1,1.7],[CHHUA+.25,2.5],[12,2.3]],t);
 rk(L.gDhad,GU.x+kx*.4,GU.y+saas*.3,GU.s,fk*1.6-peeche*1.5,0,320);const aB=kf2([[0,52],[PHENK-.55,50],[PHENK-.24,-52],[PHENK+.12,2],[PHENK+.3,14],[TIKI+1.5,22],[TIKI+1.8,44],[TIKI+2.6,54],[12,55]],t),khul=t>PHENK-.02;
 const ei=t<PHENK-.62?0:t<TIKI+1.55?1:2;const jhatka=t>TIKI+1.55&&t<TIKI+2.75,se=jhatka?3:ei===2&&((t>7.35&&t<7.48)||(t>9.9&&t<10.0))?4:ei;
 const sg=GU.s;g.save();g.translate(GU.x+kx*.4+fk*4,GU.y+saas*.4);g.scale(sg,sg);g.translate(KANDHA[0],KANDHA[1]);g.rotate(aB*Math.PI/180);const bz=L.gB[khul&&t<TIKI+1.8?1:0];g.drawImage(bz.b,bz.x,bz.y,bz.w,bz.h);const lagi=ss(CHHUA,CHHUA+.7,t);if(lagi>0){g.globalAlpha=lagi;g.drawImage(L.lagi.b,L.lagi.x,L.lagi.y,L.lagi.w,L.lagi.h)}g.restore();
 const hy=t<PHENK-.6?3:0;rk(L.gS[se],GU.x+kx+fk*6-peeche*9,GU.y+saas*.7+hy,sg,fk*3-peeche*3.2,3,118);
 // Munni
 const B=(a,b)=>ss(a,b,t),jhd=(a,b)=>1-ss(a,b,t),gir=k=>jhd(JHAD+k,JHAD+k+.26);
 const kam=t>5?.93+.07*Math.sin(t*.9):1; // raakh dheere khisakti hai
 const bh={baal:B(TIKI+.02,TIKI+.85)*gir(0)*kam,chehra:B(TIKI+.3,TIKI+1.35)*gir(.03)*kam,dhad:B(TIKI+.35,TIKI+1.6)*gir(.10)*kam,haath:B(TIKI+.7,TIKI+1.9)*gir(.05)*kam};
 const mudna=kf2([[0,-.28],[5.4,-.28],[6.6,.12],[7.8,-.34],[MUD+.25,-.34],[MUD+.62,1],[12,1]],t),jhuk=kf2([[0,-3],[5.4,-3],[6.6,3],[7.8,-4],[MUD+.25,-4],[MUD+.65,7],[12,7]],t);
 const dhd=kf2([[0,0],[5,0],[5.9,1],[6.9,-.6],[7.9,.8],[MUD+.2,.4],[MUD+.8,1],[12,1]],t);
 const pahunch=ss(CHHUA-.7,CHHUA,t)*(1-ss(CHHUA+.5,CHHUA+1.5,t));const h={sir:[mudna*5,Math.sin(t*1.7)*1.3,jhuk],mod:mudna,haathB:-6+dhd*9*(1-pahunch)+pahunch*3+Math.sin(t*2.3)*1.8,haathD:-4-dhd*8+Math.sin(t*2.0+1)*1.8-(mudna>.4?8*mudna:0),bhara:bh};
 if(t>TIKI&&t<JHAD+.6){MC??=new OffscreenCanvas(900,960);const m=MC.getContext('2d');m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.clearRect(0,0,900,960);m.setTransform(1.5,0,0,1.5,450,220);munniChalao(m,L.M,h);
  m.globalCompositeOperation='source-atop';m.setTransform(1,0,0,1,0,0);const G=m.createLinearGradient(110,260,800,430);G.addColorStop(0,'rgba(64,92,140,.50)');G.addColorStop(.42,'rgba(70,92,130,.22)');G.addColorStop(.66,'rgba(255,190,120,.10)');G.addColorStop(1,`rgba(255,168,84,${.46+.08*kp_})`);m.fillStyle=G;m.fillRect(0,0,900,960);
  const nn=m.createLinearGradient(0,430,0,880);nn.addColorStop(0,'rgba(20,24,40,0)');nn.addColorStop(1,'rgba(20,24,40,.5)');m.fillStyle=nn;m.fillRect(0,0,900,960);
  // peeche halki si chamak, taaki andhere se alag dikhe
  const al=Math.min(1,bh.dhad+bh.chehra);wash(g,'screen',MX,MY+130,430,[[0,`rgba(120,160,214,${.17*al})`],[1,'rgba(90,130,190,0)']]);
  g.save();g.globalAlpha=.4*al;g.filter='blur(9px)';g.drawImage(MC,MX-450*MS/1.5,MY-220*MS/1.5,900*MS/1.5,960*MS/1.5);g.restore();
  g.drawImage(MC,MX-450*MS/1.5,MY-220*MS/1.5,900*MS/1.5,960*MS/1.5)}
 // haath se nikalti dhool
 const [hx,hyy]=[GU.x+sg*(KANDHA[0]+118),GU.y+sg*(KANDHA[1]+4)];
 const dhool=(x,y,r,a,i,rot)=>{if(a<=.004)return;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);g.drawImage(puff()[i%4],-r,-r,2*r,2*r);g.restore()};
 if(t>PHENK&&t<8.5)for(let i=0;i<22;i++){const dt=t-PHENK-hash(i+70)*.12;if(dt<0)continue;const a=lerp(-.8,.22,hash(i+80)),v=lerp(260,980,hash(i+90)),k=(1-Math.exp(-2.6*dt))/2.6;dhool(hx+Math.cos(a)*v*k+dt*6,hyy+Math.sin(a)*v*k+dt*dt*5+dt*16,lerp(40,150,1-Math.exp(-1.5*dt))*lerp(.8,1.5,hash(i+100)),lerp(.34,.5,hash(i+110))*Math.min(1,dt*9)*Math.exp(-dt*.95),i,hash(i)*6+dt*.15)}
 // udte kan
 if(t>PHENK&&t<9){for(let c=0;c<4;c++){g.fillStyle=KR[c];for(const p of URTI){if(p.c!==c)continue;const dt=t-p.t;if(dt<0)continue;let [x,y]=uda(p,dt);x+=hx;y+=hyy;let a=1;if(y>p.gz){const over=(y-p.gz)/p.vt;y=p.gz;a=Math.max(0,.55-over*.12)}if(a<=0)continue;g.globalAlpha=a*.92;g.fillRect(x,y,p.s,p.s)}}g.globalAlpha=1}
 // Munni par tikne wale kan, phir jhadna
 const P0=[hx,hyy];for(let c=0;c<4;c++){g.fillStyle=KR[c];L.kanLand.forEach((p,i)=>{if((i&3)!==c)return;const X=MX+p[0]*MS,Y=MY+p[1]*MS,te=TIKI+.05+clamp((p[1]+120)/560)*1.0+hash(i+.9)*.55,ts=PHENK+hash(i+.7)*.1,s=lerp(1.2,2.8,hash(i+.3));
   if(t>ts&&t<te){const u=(t-ts)/(te-ts),e=1-Math.pow(1-u,2.4),up=Math.sin(Math.min(1,u*1.1)*Math.PI)*lerp(40,190,hash(i+.5));g.globalAlpha=.95;g.fillRect(lerp(P0[0],X,e)+Math.sin(u*7+i)*7*(1-u),lerp(P0[1],Y,u*u*.65+u*.35)-up*(1-u*.5),s,s)}
   else if(t>=te&&t<JHAD){ // kuch kan khisakte rehte hain
    if(i%11===0){const q=((t-te)*.55+hash(i+.2))%3.2;if(q<1){g.globalAlpha=.75*(1-q);g.fillRect(X+Math.sin(q*5+i)*5,Y+q*q*150+q*22,s,s)}}}
   const pj=L.kanJhad[i]||p,tj=JHAD+clamp((p[1]+120)/560)*.08+hash(i+.6)**1.6*.30;if(t>=tj){const X=MX+pj[0]*MS,Y=MY+pj[1]*MS,dt=t-tj,gy=1028+(hash(i+.8)+hash(i+.81)+hash(i+.82)-1.5)*46;let x=X+(hash(i+.15)-.5)*170*(1-Math.exp(-dt*2.4))+dt*8,y=Y+lerp(10,150,hash(i+.44))*dt+lerp(330,760,hash(i+.55))*dt*dt,a=.95;if(y>gy){y=gy;const ov=dt;x+= (hash(i+.33)-.5)*46;a=.72}g.globalAlpha=a;g.fillRect(x,y,s,s*(y>=gy?.7:1.25))}})}g.globalAlpha=1;
 if(t>JHAD)for(let i=0;i<18;i++){const dt=t-JHAD-.12-hash(i+40)*.2;if(dt<0)continue;const up=hash(i+41);dhool(MX+lerp(-150,170,hash(i+42))*(1+dt*.7),lerp(1040,760,up)+dt*70*(up),lerp(60,150,1-Math.exp(-2*dt))*lerp(.8,1.3,hash(i+43)),.42*Math.min(1,dt*6)*Math.exp(-dt*1.05),i,i+dt*.2)}
 // hawa mein tairti dhool, chaandni mein
 for(let i=0;i<70;i++){const x=(hash(i+300)*1920+t*lerp(3,14,hash(i+301)))%1920,y=120+hash(i+302)*860+Math.sin(t*.6+i)*14;g.globalAlpha=.12+.2*hash(i+303)*(.6+.4*Math.sin(t+i));g.fillStyle='#cfe0f2';g.fillRect(x,y,1.8,1.8)}g.globalAlpha=1;
 g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,250,242,.34)';g.fillRect(0,0,W,H);g.restore();
 vignette(g,.52);grain(g,Math.round(t*FPS),.06)}
// ---------- awaaz (sab code se) ----------
async function awaaz(end){const sr=48000,o=new OfflineAudioContext(2,Math.ceil(end*sr),sr),nb=o.createBuffer(1,sr*4,sr);{const d=nb.getChannelData(0);let q=1234567;for(let i=0;i<d.length;i++){q=(q*16807)%2147483647;d[i]=q/1073741823.5-1}}
 const sh=(t0,d,{type='bandpass',f=1000,f2=f,Q=.7,v=.1,at=.01,rel=.2,pan=0,off=0})=>{const s=o.createBufferSource();s.buffer=nb;s.loop=true;const b=o.createBiquadFilter();b.type=type;b.Q.value=Q;b.frequency.setValueAtTime(f,t0);b.frequency.exponentialRampToValueAtTime(f2,t0+d);const g=o.createGain();g.gain.setValueAtTime(0,t0);v*=2.4;g.gain.linearRampToValueAtTime(v,t0+at);g.gain.setValueAtTime(v,Math.max(t0+at,t0+d-rel));g.gain.linearRampToValueAtTime(0,t0+d);const p=o.createStereoPanner();p.pan.value=pan;s.connect(b).connect(g).connect(p).connect(o.destination);s.start(t0,off%3.5);s.stop(t0+d+.02)};
 // kamra: halki hawa aur door ke jheengur, raakh thaharte hi band
 sh(0,TIKI+1.0,{type:'lowpass',f:320,v:.085,at:.4,rel:1.0});sh(.1,TIKI+.7,{f:620,f2:480,Q:3,v:.05,at:1.2,rel:1.2,pan:-.5});
 for(let t=.1;t<TIKI+.5;t+=.62)for(let k=0;k<4;k++)sh(t+k*.045,.03,{f:4300,Q:16,v:.05*(1-.5*ss(TIKI-.2,TIKI+.5,t)),at:.006,rel:.02,pan:.55,off:t+k});
 // pair: raakh dabne ki kurkurahat
 for(const p of AAKHRI){const pan=(p.x-960)/960;sh(p.t,.30,{f:2300,f2:1300,Q:.9,v:.16,at:.02,rel:.22,pan,off:p.t});sh(p.t+.02,.2,{type:'lowpass',f:190,v:.30,at:.015,rel:.16,pan});for(let k=0;k<14;k++)sh(p.t+hash(k+p.x)*.26,.016,{f:lerp(1800,4600,hash(k+p.y)),Q:4,v:.12*hash(k+9),at:.002,rel:.012,pan,off:k*.21})}
 // Guddu ki kaanpti saans, phir phenkna
 for(const [t,d,v,f] of [[.25,.7,.05,900],[1.15,.55,.055,1250],[1.95,.4,.06,900],[2.35,.33,.09,1500],[5.0,.34,.10,1500]])sh(t,d,{f,f2:f*(f>1000?1.25:.7),Q:1.1,v,at:d*.35,rel:d*.5,pan:-.25,off:t});
 sh(PHENK-.14,.34,{f:500,f2:1700,Q:.8,v:.26,at:.12,rel:.18,pan:-.15});sh(PHENK+.04,1.5,{type:'highpass',f:2600,f2:4200,v:.075,at:.05,rel:1.3,pan:0});for(let k=0;k<130;k++){const u=hash(k+500);sh(PHENK+.25+u*1.9,.012,{f:lerp(2600,7000,hash(k+501)),Q:3,v:.06*(1-u*.7),at:.002,rel:.009,pan:lerp(-.3,.6,hash(k+502)),off:k*.13})}
 // thaharne ke baad chuppi: bas ek bahut gehri goonj, dheere dheere
 for(const [f,v] of [[46,.10],[69.3,.05],[92.6,.022],[138.6,.03],[185.2,.016],[277.8,.009]]){const s=o.createOscillator(),g=o.createGain();s.frequency.value=f;g.gain.value=0;g.gain.setValueAtTime(0,TIKI+1.2);g.gain.linearRampToValueAtTime(v,MUD);g.gain.setValueAtTime(v,JHAD-.03);g.gain.linearRampToValueAtTime(0,JHAD+.03);s.connect(g).connect(o.destination);s.start(TIKI+1);s.stop(JHAD+.1)}
 // sir mudna: raakh ki halki khisak
 for(let k=0;k<26;k++)sh(MUD+.22+hash(k+600)*.42,.014,{f:lerp(2200,5600,hash(k+601)),Q:3,v:.075,at:.002,rel:.01,pan:.1,off:k*.17});sh(MUD+.2,.5,{f:1500,f2:900,Q:1,v:.05,at:.15,rel:.3,pan:.08});
 // jhadna
 sh(JHAD,.9,{type:'highpass',f:3200,f2:1500,v:.16,at:.03,rel:.75,pan:.05});sh(JHAD+.2,.5,{type:'lowpass',f:240,f2:90,v:.34,at:.03,rel:.42,pan:.05});for(let k=0;k<90;k++){const u=hash(k+700);sh(JHAD+.2+u*.8,.012,{f:lerp(1800,6000,hash(k+701)),Q:3,v:.09*(1-u),at:.002,rel:.009,pan:lerp(-.15,.3,hash(k+702)),off:k*.11})}
 return o.startRendering()}
start({defs:DEFS_R,rate:14e6,shots:[{a:0,b:KUL,make:banao,draw:chitra5}],subs:[],audio:awaaz,audioReport:async b=>{const d=b.getChannelData(0),R=[];for(let i=0;i<b.duration*2;i++){let s=0,p=0;for(let j=i*24000;j<Math.min(d.length,(i+1)*24000);j++){s+=d[j]*d[j];p=Math.max(p,Math.abs(d[j]))}R.push(`${(i/2).toFixed(1)}:${(10*Math.log10(s/24000+1e-9)).toFixed(0)}/${p.toFixed(2)}`)}await say(R.join(' '))}});
