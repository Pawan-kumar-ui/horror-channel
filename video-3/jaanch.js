// node video-3/jaanch.js : script ki jaanch (lines, lambai ka andaza, Dadi ki lines mein s/sh)
const fs=require('fs');const P=f=>{const s=fs.readFileSync(f,'utf8');return s.split(/^## SCENE /m).slice(1).map(q=>({n:parseInt(q),t:q.split('\n')[0],L:[...q.matchAll(/^> \*\*(.+?):\*\* (.+)$/gm)].map(m=>[m[1],m[2]]),chup:[...q.matchAll(/\*\*\[(\d+) second/g)].reduce((a,m)=>a+ +m[1],0)}))};
const b=P(__dirname+'/../video-2/bhaap-script.md'),r=P(__dirname+'/raakh-script.md'),c=S=>S.flatMap(x=>x.L).reduce((a,l)=>a+l[1].length,0);
const rate=818/c(b);let T=0;const W={};
for(const x of r){const d=x.L.reduce((a,l)=>a+l[1].length,0)*rate;console.log('Scene',x.t.padEnd(26),x.L.length+' lines',Math.floor(T/60)+':'+String(Math.round(T%60)).padStart(2,'0'));T+=d;x.L.forEach(l=>{W[l[0]]=(W[l[0]]||0)+1;if(l[0]=='दादी'&&/[सशष]/.test(l[1]))console.log('  !! Dadi s/sh:',l[1])})}
console.log('lines',r.flatMap(x=>x.L).length,'| lambai',(T/60).toFixed(1),'min | bhaap',b.flatMap(x=>x.L).length,'lines');console.log(W);
const t=fs.readFileSync(__dirname+'/raakh-script.md','utf8').match(/\*\*Title:\*\* `(.+)`/)[1];console.log('title',[...t].length);
