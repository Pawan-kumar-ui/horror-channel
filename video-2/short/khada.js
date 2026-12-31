// "भाप" ka khada Short (1080x1920, 24 fps). scenes/ aur kit/ ki files padhta hai, badalta nahi: page par hi unki drawing ko 1.78 guna bada karke beech ka khada hissa seedha banata hai.
// khada.html?sc=1|2|6 : us scene ke tukde .h264 (bina awaaz) ; &at=2,5.5 : sirf tasveerein. Awaaz aur jodna: jodo.sh
const KH_Q=new URLSearchParams(location.search),KH_SC=+KH_Q.get('sc'),KH_K=1920/1080,KH_W=1080,KH_H=1920,KH_TX=-(960*KH_K-540);
addEventListener("error",e=>{if(!window.GALTI){window.GALTI=1;fetch("/fail",{method:"POST",body:e.message+" line "+e.lineno+" script "+document.scripts.length})}});
// tukde: [naam, shuru, khatam] scene ke apne samay mein (jodo.sh mein wahi samay, scene ki shuruaat jodkar)
const KH_TUKDE={1:[['a',1.5,15.625],['b',18.875,22.875]],2:[['c',51.625,55.25],['d',86.208,92.417],['e',95.042,101.5]],6:[['f',19.917,24],['g',26.208,28.625],['h',28.625,30.25]]}[KH_SC];
const KH_LAAL=['इंसान नहीं था','पाँचवीं नहीं आई','जगह मत देना','छलावा'];
const KH_PEELA='#FFD62E',KH_LAL='#FF3B30',KH_SAFED='#FFFFFF';
// upar ki likhai: tukda -> [[kab, kab tak, [text, rang], ..]]
const KH_UPAR={a:[[0,5,['लोग 5...',KH_SAFED],['भाप 4!',KH_PEELA]]],g:[[27.85,99,['पाँचवाँ कौन था?',KH_PEELA],['जवाब पूरी वीडियो में',KH_SAFED]]]};KH_UPAR.h=KH_UPAR.g;const KH_T=KH_Q.has('thumb');if(KH_T)for(const k of 'abcdefgh')KH_UPAR[k]=[[0,999,['हम 5 थे...',KH_SAFED],['भाप 4 की!',KH_PEELA]]];
const KH_GINTI=S=>KH_SC===1?[1,2,3,4].map(k=>[S.at(2,k)-.05,k]):[];
// har scene ke apne khade camera: [kab, {..}] purane shot ki jagah
const KH_NAYE={
 1:S=>{const A=S.at,g=[1,2,3,4].map(k=>A(2,k)),mb=o=>BICH(['meenu','babuji'],1.2,{sx:960,sy:500,D:40,...o});return{
  1:z=>{delete z.set;delete z.log;z.cam=RAH([[0,CAM(610,690,.85,1.32,{sy:560,D:-60})],[1.75,CAM(1400,690,.85,1.32,{sy:560,D:60}),2.6]])},
  2:z=>{const t=A(1,1);z.log={dadi:{},maa:{ex:'sad',bhaap:[t+.9,t+2.6,t+4.2]},guddu:{bhaap:[t+.1,t+1.8,t+3.5,t+4.9]},meenu:{},babuji:{}};z.cam=JAO(MUKH('guddu',1.9,{sy:500,D:20}),BICH(['maa','guddu'],1.34,{sy:500,D:-20}))},
  3:z=>{const o={sy:500};z.cam=RAH([[0,MUKH('dadi',2.05,{...o,D:-90})],[g[1]-.5,MUKH('maa',2.05,{...o,D:-40}),.48],[g[2]-.5,MUKH('guddu',2.1,{...o}),.48],[g[3]-.62,mb({}),.62]])},
  5:z=>{delete z.set;z.log=Object.fromEntries(SAB5.map(k=>[k,{nazar:'cam',...(k==='meenu'?{bhaap:false,ex:'sad'}:k==='maa'?{ex:'sad'}:{})}]));z.cam=JAO(MUKH('babuji',2.15,{sy:500,D:60}),MUKH('meenu',2.15,{sy:500,D:30}),MUKH('guddu',2.15,{sy:500}),MUKH('maa',2.15,{sy:500,D:-30}),MUKH('dadi',2.4,{sy:500,D:-60}))}}},
 2:S=>{const A=S.at,gc=(u,T)=>camBich(CAM(1266,612,.33,1.5,{sy:500,D:62}),CAM(1266,612,.33,2.7,{sy:500,D:62}),clamp((T-51.6)/3.7)),gate=z=>{delete z.set;z.log=[];z.cam=gc},st=z=>z.log={dadi:{ex:'stern'},maa:{ex:'sad'}};return{9:gate,10:gate,
  17:z=>{st(z);z.cam=DHEERE(MUKH('dadi',1.65,{sy:490,D:-50}),.1)},18:z=>{delete z.set;st(z);z.cam=DHEERE(MUKH('dadi',1.82,{sy:490,D:-50}),.12)},
  20:z=>{z.cam=DHEERE(MUKH('dadi',2.5,{sy:480,D:-40}),.12)},
  // aakhir Guddu par: Meenu ya Babuji par rukna ishaara ban jaata
  21:z=>{delete z.set;z.log={dadi:{},maa:{ex:'sad'},guddu:{},meenu:{},babuji:{}};z.cam=JAO(BICH(['meenu','babuji'],1.25,{sy:500,D:50}),MUKH('guddu',1.45,{sy:500,D:0}))}}},
 6:S=>{const mb=Z=>BICH(['meenu','babuji'],Z,{sy:500,D:40}),band=()=>({...Object.fromEntries(['dadi','maa','guddu'].map(k=>[k,{bhaapBand:[[0,99]]}])),meenu:{ex:'sad'},babuji:{bhaap:false}});return{5:z=>{z.cam=JAO(MUKH('guddu',2.0,{sy:500}),MUKH('guddu',2.3,{sy:500}))},
  6:z=>{z.log=band();z.cam=RUKA(mb(1.2))},7:z=>{z.log=band();z.cam=JAO(mb(1.2),mb(1.4))}}}
}[KH_SC];
let KH_STORY;
function khCaptions(S){const o=[];S.L.forEach(l=>{const tk=BOL.tukde(l.text);l.ph.forEach(([a,b],j)=>{if(!tk[j])return;const [t,p]=tk[j],w=t.split(' '),n=Math.max(1,Math.ceil(t.length/17)),goal=t.length/n,ch=[];let c=[];
  for(const x of w){if(c.length&&ch.length<n-1&&c.join(' ').length+x.length/2>goal){ch.push(c.join(' '));c=[]}c.push(x)}ch.push(c.join(' '));const kul=ch.reduce((s,x)=>s+x.length,0);let x=0;
  ch.forEach((q,k)=>{const s=a+(b-a)*x/kul;x+=q.length;o.push({a:s,b:a+(b-a)*x/kul+(k===ch.length-1?.25:0),t:q+(k===ch.length-1&&p!=='।'&&p!==','&&p?p:''),who:l.who})})})});
 o.forEach((c,i)=>{if(o[i+1])c.b=Math.min(c.b,o[i+1].a)});return o}
function khLikho(g,txt,y,size,col,pop=1,maxw=960){g.save();g.font=`700 ${size}px "Nirmala UI"`;g.textAlign='center';g.lineJoin='round';const w=g.measureText(txt).width,k=Math.min(1,maxw/w)*pop;g.translate(540,y);g.scale(k,k);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=26;g.shadowOffsetY=8;g.strokeStyle='#080508';g.lineWidth=size*.27;g.strokeText(txt,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(txt,0,0);g.restore()}
async function runKhada(scene){DEFS=scene.defs;const S=KH_STORY,CAPS=khCaptions(S),GN=KH_GINTI(S);
 if(KH_Q.has('caps')){await say(scene.shots.map((s,i)=>`${i+1}:${s.a.toFixed(2)}`).join(' ')+'\n'+CAPS.map(c=>`${c.a.toFixed(2)}-${c.b.toFixed(2)} ${c.t}`).join('\n'));return say('ok','done')}
 const c=new OffscreenCanvas(KH_W,KH_H),g=c.getContext('2d',{alpha:false});g.imageSmoothingQuality='high';let cur=null,L=null;
 const saaf=()=>{poora(g);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#05080d';g.fillRect(0,0,1920,1080)};
 const paint=async(T,naam,t0)=>{const s=scene.shots.find(s=>T>=s.a-1e-6&&T<s.b-1e-6)||scene.shots.at(-1);if(s!==cur){if(L)for(const l of Object.values(L).flat())l.b&&l.b.close();cur=s;L=await s.make()}
  UTHAO=BAAKI=0;saaf();await s.draw(g,L,T-s.a,T,Math.round(T*FPS));g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  let q=g.createLinearGradient(0,1080,0,1920);q.addColorStop(0,'rgba(5,7,12,0)');q.addColorStop(.35,'rgba(5,7,12,.4)');q.addColorStop(1,'rgba(5,7,12,.7)');g.fillStyle=q;g.fillRect(0,1080,KH_W,840);
  for(const [a,b,...l] of KH_UPAR[naam]||[]){if(T<a||T>=b)continue;const p=T-t0<.3?1:.8+.2*ss(a,a+.18,T);q=g.createLinearGradient(0,0,0,620);q.addColorStop(0,'rgba(5,7,12,.72)');q.addColorStop(1,'rgba(5,7,12,0)');g.fillStyle=q;g.fillRect(0,0,KH_W,620);l.forEach(([t,col],j)=>khLikho(g,t,290+j*(naam==='a'||KH_T?200:135),KH_T?190:naam==='a'?150:112,col,p,940))}
  for(const [a,n] of GN)if(T>=a&&T<a+.62)khLikho(g,String(n),430,300,n===4?KH_LAL:KH_PEELA,.7+.3*ss(a,a+.12,T));
  const cp=CAPS.find(c=>T>=c.a-.04&&T<c.b-.04);if(!KH_T&&cp&&!(KH_SC===6&&T>28.6)&&!(GN.some(([a])=>T>=a-.04)&&KH_SC===1&&T<15.7)){const r=KH_LAAL.some(x=>cp.t.startsWith(x));khLikho(g,cp.t,1390,r?132:108,r?KH_LAL:cp.who==='वाचक'?KH_SAFED:KH_PEELA,.84+.16*ss(cp.a-.04,cp.a+.08,T))}};
 const at=KH_Q.get('at');if(at){const ts=at.split(',').map(Number),cols=+(KH_Q.get('cols')||6),w=310,h=w*16/9,sh=new OffscreenCanvas(cols*w,Math.ceil(ts.length/cols)*h),y=sh.getContext('2d');
  for(let i=0;i<ts.length;i++){const u=KH_TUKDE.find(t=>ts[i]>=t[1]&&ts[i]<t[2]);await paint(ts[i],u&&u[0],u?u[1]:0);y.drawImage(c,(i%cols)*w,Math.floor(i/cols)*h,w,h);y.fillStyle='#0f0';y.font='22px sans-serif';y.fillText(ts[i],(i%cols)*w+8,Math.floor(i/cols)*h+24);if(KH_Q.has('bada'))await fetch(`/save/b${KH_SC}-${ts[i]}.jpg`,{method:'POST',body:await c.convertToBlob({type:'image/jpeg',quality:.93})})}
  await fetch(`/save/sheet${KH_SC}.jpg`,{method:'POST',body:await sh.convertToBlob({type:'image/jpeg',quality:.9})});return say('sheet','done')}
 const chuno=KH_Q.get('sirf')?.split(',');for(const [naam,a,b] of KH_TUKDE){if(chuno&&!chuno.includes(naam))continue;const n=Math.round((b-a)*FPS),out=[],t9=performance.now();let err;const ve=new VideoEncoder({output:k=>{const d=new Uint8Array(k.byteLength);k.copyTo(d);out.push(d)},error:e=>err=e});ve.configure({codec:'avc1.640028',width:KH_W,height:KH_H,framerate:FPS,bitrate:2.4e7,latencyMode:'quality',avc:{format:'annexb'}});
  for(let f=0;f<n;f++){await paint(a+f/FPS,naam,a);const v=new VideoFrame(c,{timestamp:Math.round(f/FPS*1e6),duration:Math.round(1e6/FPS)});ve.encode(v,{keyFrame:f%24===0});v.close();while(ve.encodeQueueSize>4)await new Promise(r=>setTimeout(r,1));if(err)throw err}
  await ve.flush();await fetch(`/save/${naam}.h264`,{method:'POST',body:new Blob(out)});await say(`${naam}: ${n} frames, ${Math.round((performance.now()-t9)/n)} ms`)}
 return say('ok','done')}
(async()=>{try{const base='/video-2/kit/',h=await (await fetch(base+'scene.html')).text();const daalo=s=>{const e=document.createElement('script');e.textContent=s;document.body.append(e)};
 for(const m of h.matchAll(/<script src="([^"]+)"/g)){let s=await (await fetch(new URL(m[1],location.origin+base))).text();
  if(m[1]==='manch.js'){const a=s;s=s.replace('g.setTransform(s,0,0,s,x,y);return s}','g.setTransform(s*KH_K,0,0,s*KH_K,x*KH_K+KH_TX,y*KH_K);return s}').replace('poora=g=>g.setTransform(1,0,0,1,0,0)','poora=g=>g.setTransform(KH_K,0,0,KH_K,KH_TX,0)');if(a.length===s.length)throw Error('manch nahi badla')}
  if(m[1]==='jagahein.js')s=s.replace('setTransform(s,0,0,s,x+1905*s,y+150*s)','setTransform(s*KH_K,0,0,s*KH_K,(x+1905*s)*KH_K+KH_TX,(y+150*s)*KH_K)');
  if(m[1]==='engine.js')s=s.replace('async function run(scene)','const run=s=>runKhada(s);async function run_purana(scene)').replace('async function bake(inner,[x,y,w,h],scale){','async function bake(inner,[x,y,w,h],scale){scale*=1.35;');
  // kinare: sirf beech ka khada hissa dikhta hai, isliye camera ko utna hi roko
  if(m[1]==='kahani.js')s=s.replace('l=Math.max(l,x+e[0]*s);r=Math.max(r,1920-(x+e[1]*s))','l=Math.max(l,x+e[0]*s-656);r=Math.max(r,1264-(x+e[1]*s))');
  daalo(s)}
 daalo(`{const asli=kahani;window.kahani=(n,o,b)=>asli(n,o,S=>{KH_STORY=S;const q=b(S),K=KH_NAYE(S);for(const k in K)K[k](q.shots[k-1][1]);if(n===6)q.shots[7][0]=31,q.shots[8][0]=Math.max(q.shots[8][0],31.5);delete q.parda;return q})}`);
 daalo((await (await fetch(`/video-2/scenes/s${KH_SC}.js`)).text()).replace(/^kahani\(/m,'window.kahani('))}catch(e){fetch('/fail',{method:'POST',body:String(e.stack||e)})}})();
