// Reel 2 ("भाप"): aakhri card (?card = frames .h264, ?card&at=1,3 = tasveerein) aur cover (?cover). Hisse thumbnail/bhaap-thumb.js ke, wo file nahi badalti.
(async()=>{let s=await (await fetch('/thumbnail/bhaap-thumb.js')).text();const r=(a,b)=>{if(!s.includes(a))throw Error('nahi mila: '+a);s=s.split(a).join(b)};
r('R(-60,-60,2040,1200','R(-60,-60,2040,2040');const k=s.indexOf('(async()=>{try{const save');if(k<0)throw Error('runner nahi mila');
s=s.slice(0,k)+`
const W=1080,H=1920,FPS=24,N=108,save=(b,n)=>fetch('/save/'+n,{method:'POST',body:b});
const pic=async(inner)=>{const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><style>text{font-family:"Nirmala UI","Mangal",sans-serif}</style><defs>'+DEFS+'</defs>'+inner+'</svg>';const im=new Image();im.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));await im.decode();const c=new OffscreenCanvas(W,H);c.getContext('2d').drawImage(im,0,0);return c};
const peech=(hd)=>'<g filter="url(#b4)">'+TR(-2060,-560,2.05,aanganPeeche({}))+'</g>'+INK(TR(690,1385,2.5,'<g>'+faatak3({khula:1})+'</g>'))+R(-60,1370,1500,700,'#101a2c','opacity=".55"')+neela(.7)+raat(540,900,1350,[[0,'#e6fbff'],[.3,'#93bfdc'],[.6,'#3a5792'],[1,'#0e1640']])+R(400,645,580,745,'#0c5f7a','opacity=".55"')+lo(690,1000,740,'#2fd2f5',.85);
const dana=R(0,0,1080,1920,'#000','filter="url(#grainAll)" opacity=".08"'),beech=(y,sz,t,c)=>line(540,y,sz,t,c).replaceAll('<text ','<text text-anchor="middle" ');
(async()=>{try{
if(q.has('cover')){const c=await pic(peech()+saaya(720,1440,1.02)+kohra(44,{y:1270,h:420,o:.45,c:[.5,.72,.85]})+gehra(540,330,900,.85)+lo(420,1700,900,'#ff8f3a',.5)+INK(TR(300,1420,2.05,gudduB({ex:'khula',lx:8,ly:-6})))+saans(300,1543,2.3,-1,3)+beech(425,170,'हम 5 थे...',SF)+beech(625,185,'भाप 4 की!',PL)+dana);await save(await c.convertToBlob({type:'image/jpeg',quality:.93}),'cover.jpg')}
else{
const BG=await pic(TR(-150,0,1,peech())+gehra(540,250,900,.9)+gehra(540,1650,900,.92)+dana),SA=await pic(saaya(540,1290,.9)),KO=await pic(kohra(44,{y:1050,h:380,o:.5,c:[.5,.72,.85]}));
const lg=new Image();lg.src='/brand/final/logo.png';await lg.decode();
const TH=(q.get('t')||'.4,1.15,1.85,2.5').split(',').map(Number),ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const c=new OffscreenCanvas(W,H),g=c.getContext('2d',{alpha:false});g.imageSmoothingQuality='high';
const likh=(t,x,y,sz,col,k,al='center')=>{g.save();g.translate(x,y);g.scale(k,k);g.font='700 '+sz+'px "Noto Sans Devanagari","Nirmala UI",sans-serif';g.textAlign=al;g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=24;g.shadowOffsetY=8;g.strokeStyle='#050308';g.lineWidth=sz*.24;g.strokeText(t,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(t,0,0);g.restore()};
const pop=(a,T)=>T<a?0:T<a+.1?.75+.33*ss(a,a+.1,T):1.08-.08*ss(a+.1,a+.24,T);
const paint=T=>{let hx=0,hy=0;for(const a of TH)if(T>=a&&T<a+.3){const d=1-(T-a)/.3;hx+=Math.sin((T-a)*75)*9*d;hy+=Math.cos((T-a)*62)*7*d}
 const z=1.03+.02*T/4.5;g.setTransform(z,0,0,z,540-540*z+hx,960-960*z+hy);g.drawImage(BG,0,0);
 const s=.9+.16*ss(0,4.5,T)+.02*T/4.5;g.setTransform(s,0,0,s,540-540*s+hx*.6,1290-1290*s+hy*.6);g.drawImage(SA,0,0);
 g.setTransform(1.5,0,0,1.5,-270-60*Math.cos(T*.5)-T*14,-560);g.globalAlpha=.75;g.drawImage(KO,0,0);g.globalAlpha=1;g.setTransform(1,0,0,1,0,0);
 let p;if(p=pop(TH[0],T))likh('पूरी कहानी',540,400,165,SF,p);
 if(p=pop(TH[1],T)){g.save();g.translate(540,585);g.scale(p,p);g.font='700 126px "Noto Sans Devanagari","Nirmala UI",sans-serif';const w=g.measureText('YouTube पर').width,x=-(w+190)/2;g.fillStyle='#050308';g.beginPath();g.roundRect(x-12,-122,182,134,42);g.fill();g.fillStyle='#ff1f1f';g.beginPath();g.roundRect(x,-110,158,110,32);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(x+60,-83);g.lineTo(x+60,-27);g.lineTo(x+108,-55);g.fill();g.restore();g.save();g.translate(540,585);g.scale(p,p);const m=g.getTransform();g.restore();g.save();g.setTransform(m);likh('YouTube पर',x+190,0,126,PL,1,'left');g.restore()}
 if(p=pop(TH[2],T)){g.save();g.translate(540,1385);g.scale(p,p);g.font='700 84px "Nirmala UI",sans-serif';const w=g.measureText('Scary Gungun').width,x=-(w+190)/2;g.fillStyle='#ffdf1f';g.beginPath();g.arc(x+80,-28,86,0,7);g.fill();g.save();g.beginPath();g.arc(x+80,-28,78,0,7);g.clip();g.drawImage(lg,x+2,-106,156,156);g.restore();likh('Scary Gungun',x+190,0,84,SF,1,'left');g.restore();likh('लिंक bio में है',540,1515,72,PL,p)}
 const f=T<.12?1-T/.12:0;if(f){g.fillStyle='rgba(5,7,12,'+f+')';g.fillRect(0,0,W,H)}};
const at=q.get('at');if(at){const L=at.split(',').map(Number),sh=new OffscreenCanvas(L.length*360,640),y=sh.getContext('2d');L.forEach((t,i)=>{paint(t);y.drawImage(c,i*360,0,360,640)});await save(await sh.convertToBlob({type:'image/jpeg',quality:.9}),'card.jpg')}
else{const out=[];let er;const ve=new VideoEncoder({output:k=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);out.push(d)},error:e=>er=e});ve.configure({codec:'avc1.640028',width:W,height:H,framerate:FPS,bitrate:2.4e7,latencyMode:'quality',avc:{format:'annexb'}});
for(let f=0;f<N;f++){paint(f/FPS);const v=new VideoFrame(c,{timestamp:Math.round(f/FPS*1e6)});ve.encode(v,{keyFrame:f%24===0});v.close();while(ve.encodeQueueSize>4)await new Promise(r=>setTimeout(r,1));if(er)throw er}await ve.flush();await save(new Blob(out),'card.h264')}}
await fetch('/done',{method:'POST',body:'bana'})}catch(e){await fetch('/fail',{method:'POST',body:String(e&&e.stack||e)})}})()}`;
const e=document.createElement('script');e.textContent=s;document.body.append(e)})().catch(e=>fetch('/fail',{method:'POST',body:String(e)}));
