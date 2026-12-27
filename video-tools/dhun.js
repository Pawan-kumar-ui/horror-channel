// Peeche ki darawni dhun (24 December 2026, user ne maangi). Sab code se bani hai, koi bahar ki file nahi. awaaz.js ke baad load hota hai.
// Raat ke scenes (4 se 12, 14, 15, 16) mein apne aap bajti hai (user ne 24 December 2026 ko haan kaha). ?dhun=no se band. Scene 1 mein nahi: script mein "Music nahi" likha hai.
// Sur: D, Eb, A, Bb. Baansuri (D, E, F#) isi D par hai, isliye dono takraate nahi.
// Phone ke speaker bhaari sur nahi bajate, isliye har sur mein 300 Hz se upar ka hissa bhi hai.
const DHUN={chalu:new URLSearchParams(location.search).get('dhun')!=='no',
 sur:{D:587.33,Eb:622.25,A:440,Bb:466.16},
 // scene ki apni aawazon (t) mein dhun jodta hai. bich = bichhona ka [[time,volume]], lori = [[time,'D',zor]], kas = [[se,tak,volume]], loriV = lori ki volume,
 // chup = [[se,tak]] jahan dhun bilkul nahi honi chahiye (script ki chuppi): naap mein DHUN BAJ RAHI HAI likha aaye to galti hai
 jodo(len,sec,{bich,lori=[],kas=[],loriV=.15,chup=[]},t){if(!DHUN.chalu)return t;const d=[[DHUN.bichhona(len),bich,.35]];if(lori.length)d.push([DHUN.lori(len,lori.map(([a,s,v])=>[a,DHUN.sur[s],v])),loriV,.6]);for(const [a,b,v] of kas)d.push([DHUN.kasav(len,a,b),v,.25]);
  if(new URLSearchParams(location.search).has('audio'))DHUN.naap(d,sec,chup);return [...t,...d]},
 // bichhi hui dheemi goonj: do sur jo saans ki tarah upar neeche hote hain
 // DHUN.shuru = is scene se pehle kitne second beet chuke (saansJodo lagata hai): scene ke jod par sur beech se nahi toot-ta
 shuru:0,
 bichhona(len,seed=3){const O=Math.round(DHUN.shuru*SR);return [0,1].map(ch=>{const o=track(len),S=[[73.42,.4],[146.83,.52],[147.35,.34],[220,.36],[293.66,.34],[311.13,.14],[440,.3],[441.2,.2],[587.33,.2],[880,.06]].map(([f,a],i)=>({w:2*Math.PI*f*(1+(ch?1:-1)*.0007*(i%3))/SR,a,p:i*1.7+ch*.9,r:.05+.021*i,q:i*2.1+seed+ch*1.3})),l=lowp(1500),h=highp(420),R=rng(seed+ch*7);
  for(let i=0;i<len;i++){const n=i+O,t=n/SR;let y=0;for(const s of S)y+=Math.sin(s.w*n+s.p)*s.a*(.55+.45*Math.sin(2*Math.PI*s.r*t+s.q));o[i]=y*.4+h(l(R()*2-1))*.05*(.6+.4*Math.sin(t*.8+ch))}return o})},
 // lori ke bikhre hue sur, jaise purana khilauna baj raha ho: [[time, Hz, zor]]
 lori(len,notes){return [0,1].map(ch=>{const o=track(len);notes.forEach(([t,f,v=1],k)=>{const pan=(k%2?1:-1)*(ch?1:-1)*.22+.78;for(const [m,a,d] of [[1,.5,.75],[1.003,.3,.95],[2.01,.16,.4],[3.94,.07,.16]])tone(o,t+ch*.007,f*m,d,a*v*pan)});return o})},
 // kasav: aapas mein chubhte sur jo a se b tak badhte aur zara upar chadhte hain, aur b par ek jhatke mein band
 kasav(len,a,b){return [0,1].map(ch=>{const o=track(len),s=Math.floor(a*SR),n=Math.floor((b-a)*SR),F=[[440,.34],[466.16,.3],[587.33,.2],[622.25,.17],[880,.07]].map(([f,g],i)=>({f:f*(1+(ch?1:-1)*.0012*(i%2?1:-1)),g,ph:i*.37+ch*.2}));
  for(let i=0;i<n&&s+i<len;i++){const u=i/n,t=i/SR,e=Math.pow(u,1.7)*Math.min(1,(n-i)/(SR*.012)),k=1+.059*Math.pow(u,2.2),tr=1-.42*ss(.25,1,u)*(.5+.5*Math.sin(2*Math.PI*(4+4.5*u)*t));let y=0;for(const q of F){q.ph+=q.f*k/SR;const z=2*Math.PI*q.ph;y+=(Math.sin(z)+.28*Math.sin(2*z)+.12*Math.sin(3*z))*q.g}o[s+i]=y*e*tr}return o})},
 // naap: sirf dhun kitni tez hai, aur usme se phone par kitna sunai dega (300 Hz se upar)
 async naap(tr,sec,chup=[]){const N=Math.min(tr[0][0][0].length,Math.round(sec*SR)),x=track(N);for(const [b,g] of tr){const d=b[0],e=typeof g==='number'?[[0,g]]:g;let k=0;for(let i=0;i<N;i++){const t=i/SR;while(k<e.length-1&&e[k+1][0]<=t)k++;const p=e[k],q=e[k+1];x[i]+=d[i]*(q&&q[0]>p[0]&&t>=p[0]?lerp(p[1],q[1],(t-p[0])/(q[0]-p[0])):p[1])}}
  const h=highp(300),h2=highp(300),r=[];for(let s=0;s<sec;s+=2){let a=0,b=0,n=0;for(let i=Math.floor(s*SR);i<(s+2)*SR&&i<N;i++,n++){a+=x[i]**2;b+=h2(h(x[i]))**2}r.push(`${s}s ${(10*Math.log10(a/n+1e-9)).toFixed(0)}/${(10*Math.log10(b/n+1e-9)).toFixed(0)}`)}const c=chup.map(([a,b])=>{let m=0;for(let i=Math.floor(a*SR);i<Math.min(N,b*SR);i++)m=Math.max(m,Math.abs(x[i]));return `${a.toFixed(2)}-${b.toFixed(2)} ${m<.003?'chup':'DHUN BAJ RAHI HAI '+(20*Math.log10(m)).toFixed(0)+'dB'}`});await say('sirf dhun, poori/phone dB: '+r.join(' | ')+(c.length?'\nchuppi: '+c.join(' | '):''))}};
