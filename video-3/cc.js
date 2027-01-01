// "राख" ki CC file: node video-3/cc.js [naam] ["vox=.."]   Shabd locked script se, samay seedha scenes se (har scene ka page kholkar), scene ki lambai bani hui video se.
const fs=require("fs"),path=require("path"),{spawnSync}=require("child_process"),N=process.argv[2]||"raakh",Q=process.argv[3]||"",O=path.join(__dirname,"full");
const script={};for(const q of fs.readFileSync(path.join(__dirname,"raakh-script.md"),"utf8").split(/^## SCENE /m).slice(1))script[parseInt(q)]=[...q.matchAll(/^> \*\*(.+?):\*\* (.+)$/gm)].map(m=>[m[1],m[2].trim()]);
const SC={},S={scene:{},kul:0},PH={},dur={};for(const l of fs.readFileSync(path.join(O,"scenes-"+N,"samay.txt"),"utf8").split(/\r?\n/)){const [n,d]=l.trim().split(" ");if(d)dur[n]=+d}
for(let n=1;n<=13;n++){const r=spawnSync("bash",["kit/s.sh","n="+n+"&cc"+(Q?"&"+Q:""),"kit/out","40"],{cwd:__dirname,encoding:"utf8",maxBuffer:1e8}),m=r.stdout.match(/\] CC(\{.*\})/);if(!m)throw Error("scene "+n+": "+r.stdout.slice(-300));const J=JSON.parse(m[1]);if(Math.abs(J.end-dur[n])>.1)throw Error("scene "+n+": video "+dur[n]+" s, page "+J.end+" s. Pehle bash banao.sh");SC[n]=script[n];if(SC[n].length!==J.L.length)throw Error("scene "+n+": lines alag");PH[n]=J.L.map(l=>l.ph);S.scene[n]=S.kul;S.kul+=dur[n]}
// line ke tukde, asli nishaan ke saath (bol.js ke tukde() jaisa hi ginta hai)
const tukde=t=>{const m=[...t.matchAll(/([^।?!,.]+)(\.\.\.|[।?!,])?/g)].filter(x=>x[1].replace(/["“”']/g,'').trim()),o=m.map((x,i)=>t.slice(i?x.index:0,i<m.length-1?m[i+1].index:t.length));
 // agle tukde mein aaya band quote pichhle ka hai
 for(let i=1;i<o.length;i++){const q=o[i].match(/^["”]\s*(?=\S)/);if(q&&(o[i-1].match(/["“”]/g)||[]).length%2){o[i-1]+=q[0].trim();o[i]=o[i].slice(q[0].length)}}return o.map(x=>x.trim())};
const MAX=62,LINE=36,ab=[],lens=x=>[...x].length;
for(const n in SC)SC[n].forEach(([who,text],i)=>{const T=tukde(text),v={ph:PH[n][i]},a=0;if(T.length!==v.ph.length)throw Error(`${n}.${i+1}: ${T.length} tukde, scene mein ${v.ph.length}`);
 let c=null;T.forEach((t,k)=>{const x=S.scene[n]+a+v.ph[k][0],y=S.scene[n]+a+v.ph[k][1];
  if(c&&x-c.b<.75&&lens(c.t+' '+t)<=MAX&&y-c.a<=6)c.t+=' '+t,c.b=y;else ab.push(c={a:x,b:y,t,n:+n,i:i+1,who})})});
// ek saath boli do lines ("पार।") = ek hi caption
for(let i=ab.length-1;i>0;i--)if(Math.abs(ab[i].a-ab[i-1].a)<.1){ab[i-1].t+=" "+ab[i].t;ab[i-1].b=Math.max(ab[i].b,ab[i-1].b);ab.splice(i,1)}
// ek tukda bahut lamba ho to shabdon par baanto
const out=[];for(const c of ab){if(lens(c.t)<=MAX+12){out.push(c);continue}const w=c.t.split(' '),h=lens(c.t)/2;let k=0,s=0;while(s<h-3)s+=lens(w[k++])+1;const f=lens(w.slice(0,k).join(' '))/lens(c.t),m=c.a+(c.b-c.a)*f;out.push({...c,b:m,t:w.slice(0,k).join(' ')},{...c,a:m,t:w.slice(k).join(' ')})}
// do line mein todna ho to pehle nishaan (। , ?) ke baad todo
// aankh ko padhne ka samay: kam se kam 1.1 s, bolne ke baad thoda ruko, agle se pehle hato
out.forEach((c,i)=>{const nx=out[i+1]?.a??S.kul;c.b=Math.min(Math.max(c.b+.25,c.a+1.1),nx-.04)});
const two=t=>{if(lens(t)<=LINE)return t;const w=t.split(' ');let best=1,d=1e9;for(let k=1;k<w.length;k++){const x=Math.abs(lens(w.slice(0,k).join(' '))-lens(w.slice(k).join(" ")))-(/[।?!,.]$/.test(w[k-1])?14:0);if(x<d){d=x;best=k}}return w.slice(0,best).join(' ')+'\n'+w.slice(best).join(' ')};
const tc=x=>{const m=Math.round(x*1000),p=(v,l=2)=>String(v).padStart(l,'0');return `${p(Math.floor(m/36e5))}:${p(Math.floor(m/6e4)%60)}:${p(Math.floor(m/1e3)%60)},${p(m%1000,3)}`};
fs.writeFileSync(path.join(O,N+'-hindi.srt'),out.map((c,i)=>`${i+1}\n${tc(c.a)} --> ${tc(c.b)}\n${two(c.t)}\n`).join('\n'));
// jaanch: shabd poore, samay seedha, padhne layak
const saaf=x=>x.replace(/\s+/g,'');const A=saaf(Object.values(SC).flat().map(x=>x[1]).join('')),B=saaf(out.map(c=>c.t).join(''));
console.log(`${out.length} captions | shabd ${A===B?'script se hubahu':'FARQ!'} | sabse chhota ${Math.min(...out.map(c=>c.b-c.a)).toFixed(2)} s, sabse lamba ${Math.max(...out.map(c=>c.b-c.a)).toFixed(2)} s | ulta/chadhte: ${out.filter((c,i)=>c.b<=c.a||(out[i+1]&&c.b>out[i+1].a)).length}`);
console.log('tez (22 akshar/s se upar):',out.filter(c=>lens(c.t)/(c.b-c.a)>22).map(c=>`${c.n}.${c.i} ${(lens(c.t)/(c.b-c.a)).toFixed(0)}`).join(', ')||'koi nahi');
if(process.argv[4])console.log(out.filter(c=>c.n==process.argv[4]).map(c=>tc(c.a)+' '+c.who+': '+c.t).join('\n'));
