// Video 3 ki awaazein. awaazein.js (video 2) ke auzaar use hote hain. AW3(S,len,{tone,jheengur,tr,dhun}) -> tracks
// tr: [awaaz, 0..1 = seedhi volume | dB | [[kab,volume]..], goonj]
// raakh dabna: [[kab, zor, baayin-daayin -1..1]]
const raakhDabSun=(len,L)=>{const o=[track(len),track(len)];for(const [t0,v=1,p=0] of L){const r=rng(17+Math.round(t0*100)),l=(1-p)/2,q=(1+p)/2;for(let k=0;k<46;k++){const t=t0+Math.pow(r(),.8)*.75,s=Math.floor(t*SR),n=Math.floor((.004+.012*r())*SR),B=reson(1500+3600*r(),900),a=(.3+.7*r())*v*(1-.4*(t-t0));for(let i=0;i<n&&s+i<len;i++){const x=B((r()*2-1)*Math.exp(-i/(n*.4)))*a;o[0][s+i]+=x*l*1.6;o[1][s+i]+=x*q*1.6}}
 const lo=lowp(260),s=Math.floor(t0*SR),n=Math.floor(.5*SR);for(let i=0;i<n&&s+i<len;i++){const u=i/n,x=lo(r()*2-1)*Math.sin(Math.PI*Math.pow(u,.5))*.5*v;o[0][s+i]+=x*l;o[1][s+i]+=x*q}}for(const c of o)for(let i=0;i<len;i++)c[i]*=.34;return o};
// naav ki lakdi: dheemi charr, laher ke saath
const naavCharr=(len,a,b,v=1)=>{const L=[];for(let t=a,k=0;t<b-1.1;t+=2.35+.25*hash(k),k++)L.push([t,t+1.05,v*(.7+.3*hash(k+3)),k%2]);return charrSun(len,L)};
// laltein bujhne ki phoonk
const phoonkSun=(len,t0,v=1)=>{const o=track(len),r=rng(23),l=lowp(1500),h=highp(260),s=Math.floor(t0*SR),n=Math.floor(.42*SR);for(let i=0;i<n&&s+i<len;i++){const u=i/n;o[s+i]=h(l(r()*2-1))*Math.pow(Math.sin(Math.PI*Math.pow(u,.45)),1.4)*.5*v}return o};
// lori ki dhun: Re minor. Har line ke sur [ladi mein kab (beat), Hz, kitne beat]
const LSUR={d:293.66,e:329.63,f:349.23,g:392,a:440,b:466.16,c:523.25,D:587.33},
 LORI3=[[['a',0],['a',1],['g',1.5],['f',2],['g',3],['a',4],['f',5],['d',6]],[['f',0],['f',1],['e',1.5],['d',2],['e',3],['f',4],['d',5]],[['a',0],['b',1],['a',1.5],['g',2],['a',3],['c',4],['a',5],['g',6]],[['f',0],['e',1],['f',1.5],['g',2],['f',3],['e',4],['d',5]]];
// lori(k = kaunsi line 0..3, a..b second mein phaila kar)
const loriSun=(len,L)=>[0,1].map(ch=>{const o=track(len);for(const [k,a,b,v=1] of L){const N=LORI3[k],T=N.at(-1)[1]+1.4;for(const [n,x] of N){const t=a+(b-a)*x/T;for(const [m,g,d] of [[1,.5,.9],[1.003,.28,1.1],[2.01,.13,.45],[3.94,.05,.18]])tone(o,t+ch*.008,LSUR[n]*m,d,g*v)}}return o});
async function AW3(S,len,{tone:tv=1,jheengur,tr=[],dhun}={}){const sec=len/SR,t=[];t.push([chuppiHawa(len),1.6*tv,0]);if(jheengur)t.push([jheengurSun(len,jheengur,S.n),1,0]);
 for(const x of tr)t.push([x[0],typeof x[1]==='number'?(x[1]>0&&x[1]<1?x[1]:dbv(x[1])):(x[1]||1),x[2]||0]);return dhun?DHUN.jodo(len,sec,dhun,t):t}
// subah ki chidiya: door se, chhoti cheen
const chidiyaSun=(len,a,b,v=1)=>{const o=track(len),r=rng(77);for(let t=a+.3;t<b;t+=1.1+2.1*r()){const n=2+Math.floor(r()*3),f0=2600+900*r();for(let k=0;k<n;k++){const s=Math.floor((t+k*.15)*SR),N=Math.floor(.085*SR);let p=0;for(let i=0;i<N&&s+i<len;i++){const u=i/N;p+=(f0+700*Math.sin(u*Math.PI)-300*k)/SR;o[s+i]+=Math.sin(6.2832*p)*Math.sin(Math.PI*u)*.35*v*(.6+.4*r())}}}return o};
// chulhe ki aag: dheemi sarsarahat aur chatak
const chulhaSun=len=>{const o=track(len),r=rng(41),l=lowp(420),h=highp(70),q=rng(43);for(let i=0;i<len;i++)o[i]=h(l(r()*2-1))*.5*(.75+.25*Math.sin(i/SR*5.1)*Math.sin(i/SR*1.7));for(let t=.2;t<len/SR;t+=.12+.75*q()){const s=Math.floor(t*SR),n=Math.floor((.003+.009*q())*SR),a=.25+.6*q()*q(),B=reson(1500+2600*q(),700);for(let i=0;i<n&&s+i<len;i++)o[s+i]+=B((q()*2-1)*Math.exp(-i/(n*.35)))*a}return o};
