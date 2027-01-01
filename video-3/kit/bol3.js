// bana-dhaancha.js ne video-2/kit/bol.js se banayi. Yahan haath se mat badlo.
// Asli awaaz ka kit: script ki lines, recording ke tukde, naya samay, honth, aur awaaz ko baaki sound ke saath milana.
// sounds.js ke baad load hota hai (Scene 1 se 16 sab mein). Sab kuch BOL ke andar hai, taaki scene ke naam se takraav na ho.
//
// Kaunsi recording: voiceover/muse/lines.json (apne aap, ASLI mein likha hai; user ne Muse se banayi, 24 December 2026). ?vox=paid = ElevenLabs paid plan wali. ?vox=test likhne par voiceover/test/lines.json (free plan wali, sirf sunne ke liye).
// lines.json voice.ps1 banata hai: {"2":{"1":{f:"/voiceover/..mp3", a:shuru, b:khatam, ph:[[0,1.2],[1.5,3]]}}}   ph = har vaakya-tukda, line ke shuru se
// Page ke options: ?vachak=test|paid (sirf Vachak badlo) | ?vox=test | ?vox=no (bina awaaz) | ?raftaar=.8 (nakli lambai: har line 80%, sirf jaanch ke liye)
const BOL=(()=>{
 const Q=new URLSearchParams(location.search);
 // naam -> script ka kirdaar. dadi = jaagi hui, dabi = daab ke neeche, saaf = saaf awaaz
 const DABI=[],CHUP={};
 const kirdaar=(who,scene)=>({'वाचक':'vachak','गुड्डू':'guddu','मीनू':'meenu','ठंडी मीनू':'thandi','दादी':'dadi','माँ':'maa','बाबूजी':'babuji','बड़ा गुड्डू':'bada','चौकीदार':'chauk','मुन्नी':'munni'})[who];
 const script=async()=>{const t=await (await fetch('/video-3/raakh-script.md')).text(),o={};for(const s of t.split(/^## SCENE /m).slice(1)){const n=parseInt(s);o[n]=[...s.matchAll(/^> \*\*(.+?):\*\* (.+)$/gm)].map(m=>[m[1],m[2].trim()]);CHUP[n]={};let k=0;for(const l of s.split('\n')){if(/^> \*\*(.+?):\*\* /.test(l))k++;const m=l.match(/^\*\*\[(\d+) second चुप्पी/);if(m)CHUP[n][k]=+m[1]}}return o};
 // line ke tukde: [shabd, baad ka nishaan]
 const tukde=text=>[...text.matchAll(/([^।?!,.]+)(\.\.\.|[।?!,])?/g)].map(m=>[m[1].replace(/["“”']/g,'').trim(),m[2]||'']).filter(x=>x[0]);

 // ---------- load ----------
 const ASLI='muse';let V={},CUE=[],ENV=null,naam=null;
 const load=async n=>{const v=Q.get('vox');if(v==='no'||Q.has('raftaar'))return V={};naam=v||ASLI;CUE=[];
  try{const r=await fetch(`/video-3/voiceover/${naam}/lines.json`);if(!r.ok){if(v==='test')throw Error('voiceover/test/lines.json nahi mili, pehle voice.ps1 -Test chalao');return V={}}V=(await r.json())[n]||{};const c=await fetch(`/video-3/voiceover/${naam}/cue.json`);if(c.ok)CUE=(await c.json())[n]||[]}catch(e){if(v==='test')throw e;V={}}
  // ?vachak=test ya ?vachak=paid: baaki sab waise hi, sirf Vachak ki lines us folder se
  const w=Q.get('vachak');if(w){const r=await fetch(`/video-3/voiceover/${w}/lines.json`),kul=(await script())[n];if(!r.ok)throw Error('lines.json nahi mili: '+w);const N=(await r.json())[n]||{};V={...V};let k=0;kul.forEach(([who],i)=>{if(who==='वाचक'){if(!N[i+1])throw Error(`Vachak ki line ${n}.${i+1} nahi mili`);V[i+1]=N[i+1];k++}});naam+=`, vachak ${w} (${k})`}
  return V};
 // ek line ki asli lambai aur tukde; nahi hai to null. n = tukdon ki ginti (na mile to galti batao, chupchaap galat na chale)
 const line=(i,n)=>{const v=V[i];if(!v)return null;if(v.ph.length!==n)throw Error(`line ${i}: awaaz mein ${v.ph.length} tukde, script mein ${n}. voice.ps1 dobara chalao`);return {d:v.b-v.a,ph:v.ph}};

 // ---------- haath se likhe time wale scene (1 aur 2) ----------
 // likha = har line ke tukde purane time mein: [[[a,b],[a,b]], ...]. Lautata hai M(purana time) = naya time.
 // Bolne ke andar time khinchta hai, lines ke beech ki chuppi utni hi rehti hai. Awaaz na ho to M(x) = x.
 function naksha(likha){const r=+Q.get('raftaar')||0,P=[[0,0]];let shift=0,kuch=false;const start=[];
  likha.forEach((ph,k)=>{const a=ph[0][0],b=ph.at(-1)[1],v=line(k+1,ph.length)||(r?{d:(b-a)*r,ph:ph.map(([x,y])=>[(x-a)*r,(y-a)*r])}:null),s=a+shift;start.push(s);P.push([a,s]);
   if(!v){P.push([b,b+shift]);return}kuch=true;ph.forEach(([x,y],j)=>{if(j)P.push([x,s+v.ph[j][0]]);if(j<ph.length-1)P.push([y,s+v.ph[j][1]])});shift=s+v.d-b;P.push([b,s+v.d])});
  const M=x=>{if(!kuch)return x;if(x<=0)return x;for(let i=1;i<P.length;i++){const [a,p]=P[i-1],[b,q]=P[i];if(x<=b)return b>a?p+(q-p)*(x-a)/(b-a):q}return x+shift};
  M.start=start;M.shift=shift;return M}

 // ---------- honth: asli awaaz jitni tez, munh utna khula ----------
 // [scene mein shuru, khatam, har 1/12 second ki awaaz 0..1]
 const honth=T=>{if(!ENV)return null;for(const [a,b,e] of ENV)if(T>=a&&T<b){const v=e[Math.floor((T-a)*12)]||0;return v<.16?0:v<.5?1:2}return null};

 // ---------- clip ----------
 const files={},clip=async v=>{files[v.f]??=(async()=>{const r=await fetch(v.f);if(!r.ok)throw Error('recording nahi mili: '+v.f);return new OfflineAudioContext(1,SR,SR).decodeAudioData(await r.arrayBuffer())})();
  const b=await files[v.f],d=b.getChannelData(0),d2=b.numberOfChannels>1?b.getChannelData(1):d,s=Math.max(0,Math.floor((v.a-.03)*SR)),e=Math.min(d.length,Math.ceil((v.b+Math.min(.18,v.baad??.18))*SR)),o=new Float32Array(e-s),F=Math.floor(.02*SR);
  for(let i=0;i<o.length;i++)o[i]=(d[s+i]+d2[s+i])/2*Math.min(1,i/F,(o.length-1-i)/F);return {o,lead:(v.a*SR-s)/SR}};
 // sirf bolne wale hisse ki awaaz (chuppi ginti mein nahi)
 const zor=o=>{const w=Math.floor(.05*SR),r=[];for(let i=0;i+w<=o.length;i+=w){let q=0;for(let j=0;j<w;j++)q+=o[i+j]**2;r.push(q/w)}const m=Math.max(...r,1e-9),x=r.filter(q=>q>m*.01);return Math.sqrt(x.reduce((a,b)=>a+b,0)/x.length)};
 const dB=x=>20*Math.log10(x+1e-9);
 // kirdaar: [kitni tez (dB), kamre ki goonj, peeche ka sound kitna dabe]
 const KAISE={'vachak':[-18,0,.5],'guddu':[-19,.08,.55],'meenu':[-19,.08,.55],'thandi':[-19,0,.5],'dadi':[-18.5,.08,.55],'maa':[-19,.08,.55],'babuji':[-19,.08,.55],'bada':[-18,.08,.55],'chauk':[-19,.08,.55],'munni':[-19,.08,.5]};

 // sabhi lines ek saath: lines = [{i, who, a}], khaas = {line: {dabe:peeche ka sound, doob:[tukda, volume]}}
 let taiyar=[],cues=[];
 async function tayyari(scene,lines,khaas={}){taiyar=[];ENV=[];for(const {i,who,a} of lines){const v=V[i];if(!v)continue;const k=kirdaar(who,scene),{o,lead}=await clip(v),g=Math.pow(10,(KAISE[k][0]-dB(zor(o)))/20),x=khaas[i]||{};
   taiyar.push({i,k,at:a-lead,a,b:a+v.b-v.a,o,g,ph:v.ph,...x});
   if(k!=='vachak'){const w=Math.floor(SR/12),off=Math.floor(lead*SR),e=[];for(let s=off;s<o.length;s+=w){let q=0;for(let j=s;j<Math.min(o.length,s+w);j++)q+=o[j]**2;e.push(Math.sqrt(q/w))}const m=e.slice().sort((p,q)=>q-p)[Math.floor(e.length*.08)]||1e-9;ENV.push([a,a+v.b-v.a,e.map(q=>Math.min(1,q/m))])}}
  if(!taiyar.length)ENV=null;
   // hansi, rona, saans (cue.json): pichhli line ke khatam (ant) ya shuru se dt second par. Unki volume lines ke saath hi upar neeche hoti hai
   cues=[];const gs=taiyar.map(v=>v.g).sort((a,b)=>a-b);for(const c of CUE){const v=taiyar.find(v=>v.i===c.line);if(!v||c.band)continue;const at=(c.ant?v.b:v.a)+c.dt,r=await fetch(c.f);if(!r.ok)throw Error('cue nahi mila: '+c.f);const kb=await new OfflineAudioContext(2,SR,SR).decodeAudioData(await r.arrayBuffer());/* kato: cue ka sirf pehla hissa */if(c.kato)for(let q=0;q<kb.numberOfChannels;q++){const d=kb.getChannelData(q),K=c.kato*SR,F=.12*SR;for(let i=0;i<d.length;i++)d[i]*=Math.max(0,Math.min(1,(K-i)/F))}cues.push({at,b:kb,g:gs[gs.length>>1]*(c.zor??1),c,takkar:taiyar.filter(w=>w.i!==c.line&&at<w.b&&at+c.sec>w.a).map(w=>`${w.i} se ${(at+c.sec-w.a).toFixed(2)}s`)})}return taiyar.length}

 // peeche ke sound ko bolte waqt dabao, awaaz upar rakho. Awaaz na ho to sound jaisa tha waisa hi laut jaata hai.
 async function milao(bg){if(!taiyar.length)return bg;/* asli awaaz ke saath mahaul pehli video jitna sunai de: +3 dB */for(let c=0;c<bg.numberOfChannels;c++){const d=bg.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=1.41}const ac=new OfflineAudioContext(2,bg.length,SR),out=ac.createDynamicsCompressor();out.threshold.value=-7;out.ratio.value=8;out.knee.value=6;out.attack.value=.003;out.release.value=.12;out.connect(ac.destination);
  const s=ac.createBufferSource(),duck=ac.createGain();s.buffer=bg;s.connect(duck);duck.connect(out);s.start();
  const R=rng(9),il=Math.floor(.45*SR),ir=ac.createBuffer(2,il,SR);for(let c=0;c<2;c++){const d=ir.getChannelData(c),l=lowp(3400);for(let i=0;i<il;i++)d[i]=l(R()*2-1)*Math.exp(-i/(SR*.075))}const cv=ac.createConvolver();cv.buffer=ir;cv.connect(out);
  // dabne ka graph: har 20 ms par sabse kam wala
  const n=Math.ceil(bg.length/SR*50)+1,D=new Float32Array(n).fill(1),B=bg.getChannelData(0);
  // jahan awaaz phir bhi sound ke paas reh jaaye (10 dB se kam upar), wahan sound aur dabta hai. Scene khud dabe/doob de to nahi.
  for(const v of taiyar){let lo=v.dabe??KAISE[v.k][2];if(v.dabe==null&&!v.doob){let e=0,m=0;for(let i=Math.floor(v.a*SR);i<v.b*SR&&i<B.length;i++,m++)e+=B[i]**2;const f=KAISE[v.k][0]-dB(Math.sqrt(e/Math.max(1,m))*lo);if(f<10)lo=Math.max(.15,lo*Math.pow(10,(f-10)/20))}for(let i=0;i<n;i++){const t=i/50,q=t<v.a?ss(v.a-.18,v.a,t):t>v.b?1-ss(v.b+.05,v.b+.5,t):1;D[i]=Math.min(D[i],1-(1-lo)*q)}}duck.gain.setValueCurveAtTime(D,0,(n-1)/50);
  const rep=[];
  for(const v of taiyar){const b=ac.createBuffer(1,v.o.length,SR);b.copyToChannel(v.o,0);const q=ac.createBufferSource(),g=ac.createGain();q.buffer=b;const at=Math.max(0,v.at);g.gain.setValueAtTime(v.g,0);if(v.doob){const [p,x]=v.doob,t=v.a+v.ph[p][0];g.gain.setValueAtTime(v.g,t);g.gain.linearRampToValueAtTime(v.g*x,v.b)}
   let end=q;const jod=x=>{end.connect(x);end=x},f=(type,fr,Qq=.7)=>{const x=ac.createBiquadFilter();x.type=type;x.frequency.value=fr;x.Q.value=Qq;jod(x)};f('highpass',75);if(v.k==='badi-meenu'){f('highpass',420);f('lowpass',3000);f('peaking',1500,1)}jod(g);g.connect(out);if(KAISE[v.k][1]&&naam!=='muse'){const w=ac.createGain();w.gain.value=KAISE[v.k][1];g.connect(w);w.connect(cv)}q.start(at);
   let e=0,m=0;for(let i=Math.floor(v.a*SR);i<v.b*SR&&i<B.length;i++,m++)e+=(B[i]*D[Math.floor(i/SR*50)])**2;const farq=KAISE[v.k][0]-dB(Math.sqrt(e/Math.max(1,m)));rep.push(`${v.i} ${v.k} ${v.a.toFixed(2)} +${farq.toFixed(0)}dB${farq<8&&!v.doob?' DHEEMI':''}`)}
  for(const q of cues){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=q.b;g.gain.value=q.g;const w=(q.c.f.match(/-(\w+)\.\w+$/)||[])[1]?.toLowerCase(),k={meenucold:'thandi',badaguddu:'bada',kids:'guddu'}[w]||w,v=taiyar.filter(v=>(v.k===k||(k==='bada'&&v.k==='vachak'))&&v.a>q.at+.1).sort((x,y)=>x.a-y.a)[0];/* apni agli line se pehle uski saans/hansi ruk jaati hai */if(v&&v.a<q.at+q.b.duration){const e=Math.max(q.at+.05,v.a-.12);g.gain.setValueAtTime(q.g,Math.max(0,e-.3));g.gain.linearRampToValueAtTime(0,e)}s.connect(g);g.connect(out);s.start(Math.max(0,q.at))}if(cues.length)await say('cues: '+cues.map(q=>`${q.c.f.split('/').pop().slice(0,24)} ${q.at.toFixed(2)}${q.takkar.length?' TAKKAR '+q.takkar.join(','):''}`).join(' | '));
  await say(`awaaz (${naam}) ${taiyar.length} lines, sound se kitni upar: `+rep.join(' | '));
  const b=await ac.startRendering();for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>.7)d[i]=Math.sign(d[i])*(.7+.19*Math.tanh((a-.7)/.19))}}return b}
 return {CHUP,script,tukde,kirdaar,load,line,naksha,honth,tayyari,milao,raftaar:+Q.get('raftaar')||0}})();
