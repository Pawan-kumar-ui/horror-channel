// Scene 3 se 16 ki aawazein. Sab yahin bani hui, koi bahar ki file nahi. sounds.js aur common.js ke baad load karo.
// saans aur kharrate ek hi ghadi se chalte hain (breath), isliye kharrata sirf volume se band-chaalu hota hai
const kharrate=len=>snore(len,len/SR),baarishT=len=>[rain(len,21),rain(len,43)];
// boond: tap (khaal ya mitti par) aur tan (peetal par)
const tap=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts){tone(o,t,980,.012,.55*v,-420);tone(o,t+.012,520,.02,.35*v,-120)}return o};
const tan=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts){tone(o,t,1320,.02,.5*v,-300);for(const [f,d,a] of [[742,.32,.22],[1630,.2,.16],[2870,.1,.1]])tone(o,t+.004,f,d,a*v)}return o};
// paraat ki jhanjhanahat
const jhanjh=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts)for(let k=0;k<7;k++){const s=t+k*(.17-.013*k),w=v*Math.pow(.74,k);for(const [f,d,a] of [[418,.5,.34],[905,.42,.32],[1477,.3,.26],[2320,.2,.2],[3710,.1,.14]])tone(o,s,f*(1+.01*k),d,a*w)}return o};
// sutli ki charmarahat: dheeme, ruk-ruk kar
function charmar(len,list,seed=31){const o=track(len),R=rng(seed);for(const [a,b,v=1] of list){const A=reson(640,60),B=reson(1180,90),C2=reson(1900,160),s=Math.floor(a*SR),n=Math.floor((b-a)*SR);let ph=0;for(let i=0;i<n&&s+i<len;i++){const u=i/n,e=Math.sin(Math.PI*u);ph+=(26+34*u+14*Math.sin(u*9+a))/SR;let p=0;if(ph>=1){ph-=1+(R()-.5)*.5;p=.6+.6*R()}if(s+i>=0)o[s+i]+=(A(p)*7+B(p)*4+C2(p)*2+(R()*2-1)*.004)*e*v}}return o}
// bijli: kadak phir gadgadahat
function garaj(len,list,seed=17){const o=track(len),R=rng(seed);for(const [t,v=1,near=0] of list){const s=Math.floor(t*SR),l=lowp(170),l2=lowp(420),h=highp(38),cr=highp(900);for(let i=0;i<6*SR&&s+i<len;i++){const u=i/SR,w=R()*2-1,e=(near?1:ss(0,.5,u))*Math.exp(-u/1.5)*(.6+.5*noise1(u*5,seed+t)+.3*noise1(u*13,seed));if(s+i>=0)o[s+i]+=(h(l(w))*7+h(l2(w))*2.2)*e*v+(near&&u<.5?cr(w)*Math.exp(-u/.09)*(noise1(u*90,3)>.0?1:.25)*.8*v:0)}}return o}
// machis: ragad phir lau
function machis(len,t,v=1){const o=track(len),R=rng(5),h=highp(1700),l=lowp(6500),l2=lowp(900),h2=highp(140),s=Math.floor(t*SR);for(let i=0;i<1.6*SR&&s+i<len;i++){const u=i/SR,w=R()*2-1;o[s+i]+=h(l(w))*(u<.22?Math.sin(Math.PI*u/.22)*.5:.5*Math.exp(-(u-.22)/.12))*v+h2(l2(w))*ss(.2,.3,u)*Math.exp(-(u-.3)/.4)*1.2*v}return o}
// dil: [shuru, khatam, ek minute mein kitni, volume]
function dhadkan(len,list){const o=track(len);for(const [a,b,bpm,v=1,bpm2=bpm] of list){let t=a;while(t<b){for(const [d,f,q] of [[0,62,1],[.16,52,.7]]){tone(o,t+d,f,.055,.9*v*q,30);tone(o,t+d,f*2.4,.03,.35*v*q)}t+=60/lerp(bpm,bpm2,clamp((t-a)/(b-a)))}}return o}
// bansuri: [kab, kitna lamba, sur Hz, volume]
function bansuri(len,notes){const o=track(len),R=rng(12);for(const [t,d,f,v=1,to=f] of notes){const s=Math.floor(t*SR),n=Math.floor(d*SR),N=reson(f,180);let ph=0;for(let i=0;i<n&&s+i<len;i++){const u=i/SR,k=i/n,e=ss(0,.16,u)*(1-ss(.72,1,k)),vib=1+.006*ss(.35,.9,u)*Math.sin(2*Math.PI*5.2*u);ph+=lerp(f,to,ss(.3,.6,k))*vib/SR;const w=2*Math.PI*ph;o[s+i]+=(Math.sin(w)+.28*Math.sin(2*w)+.1*Math.sin(3*w)+N(R()*2-1)*.35)*e*.4*v}}return o}
// murga
function murga(len,t,v=1){const o=track(len),seg=[[0,.17,560,760],[.23,.33,800,820],[.39,.55,860,980],[.6,1.55,1080,600]],F=[[1100,300,1],[2100,420,.8],[3300,600,.4]].map(([f,b,a])=>[reson(f,b),a]);let ph=0;for(const [a,b,f,q] of seg){const s=Math.floor((t+a)*SR),n=Math.floor((b-a)*SR);for(let i=0;i<n&&s+i<len;i++){const u=i/n,fr=lerp(f,q,u*u)*(1+.02*Math.sin(i/SR*2*Math.PI*26));ph+=fr/SR;const saw=2*(ph%1)-1;let y=0;for(const [r,m] of F)y+=r(saw)*m;o[s+i]+=y*Math.sin(Math.PI*Math.min(1,u*1.02))**.5*.55*v}}return o}
const beep=(len,ts,f=988)=>{const o=track(len);for(const [t,v=1,d=.11] of ts){const s=Math.floor(t*SR),n=Math.floor(d*SR);for(let i=0;i<n&&s+i<len;i++)o[s+i]+=Math.sin(2*Math.PI*f*i/SR)*Math.min(1,i/200,(n-i)/200)*.4*v}return o};
const tiktik=(len,a,b,v=1)=>{const o=track(len);let k=0;for(let t=a;t<b;t+=.5,k++){tone(o,t,k%2?1900:2350,.006,.5*v);tone(o,t,820,.012,.25*v)}return o};
// chane chabane ki kadak
const kadak=(len,ts)=>thap(len,ts.flatMap(([t,v=1])=>[[t,v],[t+.045,v*.7],[t+.1,v*.5]]),23,900,5200,.014);
const kadam=(len,a,b,per=.24,v=1,seed=4)=>thap(len,[...Array(Math.max(0,Math.ceil((b-a)/per)))].map((_,i)=>[a+i*per+.02*hash(i+seed),v*(.75+.25*hash(i))]),seed,90,620,.03);
const ghoont=(len,ts)=>{const o=track(len);for(const [t,v=1] of ts){tone(o,t,310,.05,.5*v,-140);tone(o,t+.09,230,.05,.4*v,90)}return o};
// bahut halki neeche ki goonj (drone)
const goonj=(len,f=49)=>{const o=track(len),l=lowp(300),R=rng(8),O=typeof DHUN!=='undefined'?DHUN.shuru:0;for(let i=0;i<len;i++){const t=i/SR+O;o[i]=(Math.sin(2*Math.PI*f*t)+.5*Math.sin(2*Math.PI*f*1.503*t+Math.sin(t*.7))+.22*Math.sin(2*Math.PI*f*4.02*t)*(.5+.5*Math.sin(t*.9))+.14*l(R()*2-1))*.3}return o};
const env=(...p)=>p; // [[time,volume],...]
// ek seema ke andar hi: on(a,b,v,fade)
const on=(a,b,v,f=.25)=>[[0,0],[Math.max(0,a-.01),0],[a+f,v],[Math.max(a+f,b-f),v],[b,0]];
