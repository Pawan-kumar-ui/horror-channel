// Video engine: SVG layers ko bitmap banata hai, camera se jodta hai, aur MP4 file likhta hai. Kuch install nahi chahiye, sirf Chrome.
const W=1920,H=1080,FPS=24;
const say=(t,to='log')=>fetch('/'+to,{method:'POST',body:String(t)});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const noise1=(x,s=0)=>{const i=Math.floor(x),f=x-i;return lerp(hash(i+s*57),hash(i+1+s*57),f*f*(3-2*f))*2-1};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,k)=>{const p=hex(a),q=hex(b);return '#'+p.map((v,i)=>Math.round(lerp(v,q[i],k)).toString(16).padStart(2,'0')).join('')};

// ---------- layer ----------
let DEFS='';
async function bake(inner,[x,y,w,h],scale){const bw=Math.round(w*scale),bh=Math.round(h*scale);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}" viewBox="${x} ${y} ${w} ${h}"><style>text{font-family:"Nirmala UI"}</style><defs>${DEFS}</defs>${inner}</svg>`;
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),im=new Image();im.src=url;await im.decode();
 const c=new OffscreenCanvas(bw,bh);c.getContext('2d').drawImage(im,0,0,bw,bh);URL.revokeObjectURL(url);return {b:c.transferToImageBitmap(),x,y,w,h}}
async function bakeAll(o){const out={};for(const k in o)out[k]=Array.isArray(o[k][0])?await Promise.all(o[k].map(a=>bake(...a))):await bake(...o[k]);return out}
// cam {x,y,z}: scene ka kaunsa point beech mein, kitna paas. p<1 = door ki cheez, p>1 = paas ki cheez
const camAt=(cam,p=1)=>{const o=cam.o||cam;return {x:lerp(o.x,cam.x,p),y:lerp(o.y,cam.y,p),z:lerp(o.z,cam.z,p)}};
function put(g,l,cam,{p=1,dx=0,dy=0,sx=1,sy=1,rot=0,ax=l.x+l.w/2,ay=l.y+l.h/2,a=1}={}){if(a<=0)return;const c=camAt(cam,p);
 g.save();g.globalAlpha=a;g.translate(W/2,H/2);g.scale(c.z,c.z);g.translate(ax+dx-c.x,ay+dy-c.y);if(rot)g.rotate(rot*Math.PI/180);if(sx!==1||sy!==1)g.scale(sx,sy);g.drawImage(l.b,l.x-ax,l.y-ay,l.w,l.h);g.restore()}
const toScreen=(cam,x,y,p=1)=>{const c=camAt(cam,p);return [W/2+(x-c.x)*c.z,H/2+(y-c.y)*c.z,c.z]};
function wash(g,mode,x,y,r,stops,a=1){const q=g.createRadialGradient(x,y,0,x,y,r);for(const [k,c] of stops)q.addColorStop(k,c);g.save();g.globalCompositeOperation=mode;g.globalAlpha=a;g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()}

// ---------- daane, kinare ka andhera, subtitle ----------
let GR=null;
function grain(g,f,a=.09){if(!GR){GR=new OffscreenCanvas(700,700);const q=GR.getContext('2d'),d=q.createImageData(700,700);for(let i=0;i<d.data.length;i+=4){const v=Math.random();d.data[i]=d.data[i+1]=d.data[i+2]=v>.5?255:0;d.data[i+3]=Math.abs(v-.5)*2*(v>.5?120:255)}q.putImageData(d,0,0)}
 const k=Math.floor(f/3);g.save();g.globalAlpha=a;g.fillStyle=g.createPattern(GR,'repeat');const ox=Math.floor(hash(k)*700),oy=Math.floor(hash(k+9)*700);g.translate(-ox,-oy);g.fillRect(0,0,W+700,H+700);g.restore()}
// Raat ka kaalapan kam karna (24 December 2026). UJAAS=1 wale scenes mein har shot ki apni roshni naapi jaati hai: jitna andhera shot, utna uthta hai.
// Jaan-boojhkar kaale shots kaale hi rehte hain, ujle shots (yaadein, dhoop) nahi badalte. Din wale scenes mein UJAAS=0, sab pehle jaisa.
let UJAAS=0,UTHAO=0,BAAKI=0;
const uthao=(g,a)=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="screen";for(let k=a;k>.01;k-=1){g.globalAlpha=Math.min(1,k);g.drawImage(g.canvas,0,0)}g.restore()};
const vignette=(g,a=.7)=>{if(BAAKI>.01){uthao(g,BAAKI);BAAKI=0}if(UJAAS)a*=1-.55*UJAAS;const q=g.createRadialGradient(960,520,560,960,520,1180);q.addColorStop(0,'rgba(3,4,10,0)');q.addColorStop(1,`rgba(3,4,10,${a})`);g.fillStyle=q;g.fillRect(0,0,W,H)};
function subtitle(g,T,list){for(const [a,b,txt,who] of list){if(T<a||T>=b)continue;const k=Math.min(ss(a,a+.16,T),1-ss(b-.14,b,T));g.save();g.globalAlpha=k;g.font=`700 ${who?66:60}px "Nirmala UI"`;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
  const w=g.measureText(txt).width;const q=g.createRadialGradient(960,0,0,960,0,w*.72);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(0,962);g.scale(1,.12);g.fillStyle=q;g.fillRect(0,-900,W,1800);g.restore();
  g.strokeStyle='rgba(8,5,8,.94)';g.lineWidth=13;g.strokeText(txt,960,984);g.fillStyle=who?'#FFD98E':'#FFF8EA';g.fillText(txt,960,984);g.restore()}}

// ---------- MP4 likhna ----------
const u8=(...a)=>new Uint8Array(a),be=(v,n)=>{const o=new Uint8Array(n);for(let i=n-1;i>=0;i--){o[i]=v%256;v=Math.floor(v/256)}return o},asc=s=>new TextEncoder().encode(s);
const cat=a=>{let n=0;for(const x of a)n+=x.length;const o=new Uint8Array(n);n=0;for(const x of a){o.set(x,n);n+=x.length}return o};
const box=(t,...p)=>{const b=cat(p);return cat([be(b.length+8,4),asc(t),b])},full=(t,v,f,...p)=>box(t,u8(v),be(f,3),...p);
const words=a=>{const o=new Uint8Array(a.length*4),d=new DataView(o.buffer);a.forEach((v,i)=>d.setUint32(i*4,v));return o};
const MAT=words([65536,0,0,0,65536,0,0,0,1073741824]);
function mp4({video,audio,vcfg,acfg,frames}){const dur=Math.round(frames/FPS*1000);
 const all=[...video.map((s,i)=>({...s,t:i/FPS,v:1})),...audio.map((s,i)=>({...s,t:i*1024/48000+.0001,v:0}))].sort((a,b)=>a.t-b.t);
 const desc=(tag,...p)=>{const b=cat(p);return cat([u8(tag,0x80,0x80,0x80,b.length),b])},cs=vcfg.colorSpace||{};
 const pr={bt709:1,smpte170m:6,bt470bg:5}[cs.primaries]||1,tr={bt709:1,'iec61966-2-1':13,smpte170m:6}[cs.transfer]||1,mx={bt709:1,smpte170m:6,bt470bg:5,rgb:0}[cs.matrix]??1;
 const avc1=box('avc1',new Uint8Array(6),be(1,2),new Uint8Array(16),be(W,2),be(H,2),be(0x480000,4),be(0x480000,4),new Uint8Array(4),be(1,2),new Uint8Array(32),be(24,2),be(65535,2),box('avcC',new Uint8Array(vcfg.description)),box('colr',asc('nclx'),be(pr,2),be(tr,2),be(mx,2),u8(cs.fullRange?128:0)));
 const mp4a=box('mp4a',new Uint8Array(6),be(1,2),new Uint8Array(8),be(2,2),be(16,2),new Uint8Array(4),be(48000*65536,4),full('esds',0,0,desc(3,be(1,2),u8(0),desc(4,u8(0x40,0x15),be(0,3),be(192000,4),be(192000,4),desc(5,new Uint8Array(acfg.description))),desc(6,u8(2)))));
 const trak=(id,v,list,off)=>{const n=list.length,scale=v?FPS:48000,md=v?n:n*1024;return box('trak',full('tkhd',0,3,words([0,0,id,0,dur,0,0]),be(0,2),be(0,2),be(v?0:256,2),be(0,2),MAT,be(v?W*65536:0,4),be(v?H*65536:0,4)),
  box('mdia',full('mdhd',0,0,words([0,0,scale,md]),be(0x55c4,2),be(0,2)),full('hdlr',0,0,words([0]),asc(v?'vide':'soun'),new Uint8Array(12),asc(v?'video\0':'audio\0')),
   box('minf',v?full('vmhd',0,1,new Uint8Array(8)):full('smhd',0,0,new Uint8Array(4)),box('dinf',full('dref',0,0,words([1]),full('url ',0,1))),
    box('stbl',full('stsd',0,0,words([1]),v?avc1:mp4a),full('stts',0,0,words([1,n,v?1:1024])),...(v?[(k=>full('stss',0,0,words([k.length,...k])))(list.map((s,i)=>s.key?i+1:0).filter(Boolean))]:[]),
     full('stsc',0,0,words([1,1,1,1])),full('stsz',0,0,words([0,n,...list.map(s=>s.d.length)])),full('stco',0,0,words([n,...off]))))))};
 const ftyp=box('ftyp',asc('isom'),be(512,4),asc('isomiso2avc1mp41'));
 const moov=base=>{let p=base;const vo=[],ao=[];for(const s of all){(s.v?vo:ao).push(p);p+=s.d.length}return box('moov',full('mvhd',0,0,words([0,0,1000,dur,65536]),be(256,2),new Uint8Array(10),MAT,new Uint8Array(24),be(3,4)),trak(1,1,video,vo),trak(2,0,audio,ao))};
 const m=moov(0).length,size=all.reduce((a,s)=>a+s.d.length,0);return new Blob([ftyp,moov(ftyp.length+m+8),be(size+8,4),asc('mdat'),...all.map(s=>s.d)],{type:'video/mp4'})}

// ---------- chalana ----------
// scene = {defs, shots:[{a,b,make(),draw(g,L,t,T,f)}], subs, audio:async()=>AudioBuffer}
async function run(scene){DEFS=scene.defs;const q=new URLSearchParams(location.search),c=new OffscreenCanvas(W,H),g=c.getContext('2d',{alpha:false});g.imageSmoothingQuality=q.get('sq')||'low';if(q.has('sw'))g.getImageData(0,0,1,1);
 const end=scene.shots.at(-1).b,frames=Math.round(Math.min(end,+(q.get('upto')||1e9))*FPS);let cur=null,L=null,bakeMs=0;
 const NC=new OffscreenCanvas(64,36),nx=NC.getContext("2d",{willReadFrequently:true}),naapo=async(s,L,g)=>{UTHAO=BAAKI=0;let m=0;for(const u of [.25,.55,.85]){const t=(s.b-s.a)*u,T=s.a+t;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.fillStyle="#000";g.fillRect(0,0,W,H);await s.draw(g,L,t,T,Math.round(T*FPS));nx.drawImage(c,0,0,64,36);const d=nx.getImageData(0,0,64,36).data;for(let i=0;i<d.length;i+=4)m+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2]}m/=64*36*3;UTHAO=UJAAS*(m<8?0:Math.max(0,Math.min(.82,(100-m)/52)));if(q.has("log"))await say("roshni "+m.toFixed(0)+" uthao "+UTHAO.toFixed(2))};
 const paint=async f=>{const T=f/FPS,s=scene.shots.find(s=>T>=s.a-1e-6&&T<s.b-1e-6)||scene.shots.at(-1);if(s!==cur){if(L)for(const l of Object.values(L).flat())l.b&&l.b.close();const t=performance.now();cur=s;L=await s.make();bakeMs+=performance.now()-t;if(UJAAS)await naapo(s,L,g);if(q.has('log'))await say(`shot ${scene.shots.indexOf(s)+1} layers ${Math.round(performance.now()-t)} ms`)}
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);BAAKI=UTHAO;await s.draw(g,L,T-s.a,T,f);if(scene.parda)await scene.parda(g,T);if(q.has('sub'))subtitle(g,T,scene.subs)}; // captions sirf ?sub likhne par: user inhe sabse aakhir mein voiceover ke saath chahta hai
 const save=async(cv,name,type='image/jpeg')=>{const b=await cv.convertToBlob({type,quality:.92});await fetch('/save/'+name,{method:'POST',body:b})};
 if(q.has('naap')){const [a,n]=q.get('naap').split(',').map(Number);await paint(Math.round(a*FPS));let d=0,r=0;for(let i=0;i<n;i++){let t=performance.now();await paint(Math.round(a*FPS)+i);d+=performance.now()-t;t=performance.now();g.setTransform(1,0,0,1,0,0);g.getImageData(0,0,1,1);r+=performance.now()-t}let gl='';try{const x=new OffscreenCanvas(1,1).getContext('webgl'),i=x.getExtension('WEBGL_debug_renderer_info');gl=x.getParameter(i.UNMASKED_RENDERER_WEBGL)}catch(e){}await say(`banana ${(d/n).toFixed(0)} ms, khatam ${(r/n).toFixed(0)} ms, ${gl}`);return say('naap ready','done')}
 if(q.has('stills')){for(const t of q.get('stills').split(',')){await paint(Math.round(+t*FPS));await save(c,`t${(+t).toFixed(2)}.png`,'image/png')}return say('stills ready','done')}
 if(q.has('sheet')){const ts=q.get('sheet').split(','),n=+(q.get('cols')||3),w=1920/n,h=w*9/16,o=new OffscreenCanvas(1920,Math.ceil(ts.length/n)*h),x=o.getContext('2d');for(let i=0;i<ts.length;i++){await paint(Math.round(+ts[i]*FPS));x.drawImage(c,(i%n)*w,Math.floor(i/n)*h,w,h);x.fillStyle='#fff';x.font='20px sans-serif';x.fillText(ts[i],(i%n)*w+8,Math.floor(i/n)*h+24)}await save(o,(q.get('name')||'sheet')+'.jpg');return say('sheet ready','done')}
 const t0=performance.now(),buf=await (typeof BOL==="undefined"?x=>x:BOL.milao)((b=>{if(scene.pardaChup)for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=scene.pardaChup(i/48000)}return b})(await scene.audio(end))),audio=[],video=[];let acfg,vcfg,err;
 if(q.has('audio')){await scene.audioReport(buf);return say('audio checked','done')}
 const ae=new AudioEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);audio.push({d});if(m?.decoderConfig)acfg=m.decoderConfig},error:e=>err=e});ae.configure({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000});
 for(let i=0;i<buf.length;i+=4800){const n=Math.min(4800,buf.length-i),d=new Float32Array(n*2);d.set(buf.getChannelData(0).subarray(i,i+n));d.set(buf.getChannelData(1).subarray(i,i+n),n);ae.encode(new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:i/48000*1e6,data:d}))}await ae.flush();
 const ve=new VideoEncoder({output:(k,m)=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);video.push({d,key:k.type==='key'});if(m?.decoderConfig)vcfg=m.decoderConfig},error:e=>err=e});ve.configure({codec:'avc1.640028',width:W,height:H,framerate:FPS,bitrate:scene.rate||9e6,latencyMode:q.get('lm')||'quality',hardwareAcceleration:q.get('hw')||'no-preference'});
 let RUK=0,BAN=0,VF=0;for(let f=0;f<frames;f++){let tt=performance.now();await paint(f);BAN+=performance.now()-tt;tt=performance.now();const v=new VideoFrame(c,{timestamp:Math.round(f/FPS*1e6),duration:Math.round(1e6/FPS)});ve.encode(v,{keyFrame:f%48===0||scene.shots.some(s=>Math.round(s.a*FPS)===f)});v.close();VF+=performance.now()-tt;tt=performance.now();while(ve.encodeQueueSize>6)await new Promise(r=>setTimeout(r,1));RUK+=performance.now()-tt;if(err)throw err;if(f%240===239)await say(`${f+1}/${frames} frames, ${((performance.now()-t0)/(f+1)).toFixed(0)} ms har tasveer`)}
 await ve.flush();const out=mp4({video,audio,vcfg,acfg,frames});await say(`frames ${video.length}, audio packets ${audio.length}, ${(out.size/1e6).toFixed(1)} MB, colour ${JSON.stringify(vcfg.colorSpace||{})}, layers ${Math.round(bakeMs)} ms, total ${Math.round(performance.now()-t0)} ms, encode ke liye ruka ${Math.round(RUK)} ms, banana ${Math.round(BAN)} ms, vf ${Math.round(VF)}`);
 await fetch('/save/'+(q.get('name')||'scene')+'.mp4',{method:'POST',body:out});return say('video ready','done')}
const start=s=>run(s).catch(e=>say(e&&e.stack||e,'fail'));addEventListener('error',e=>say(e.message+' '+e.filename+':'+e.lineno,'fail'));
