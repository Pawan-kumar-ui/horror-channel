// node jaanch.js : kya script ki har line kisi shot mein hai, ek hi baar aur kram se; shot kitne door ke hain
const fs=require('fs');const p=__dirname+'/';const sc=fs.readFileSync(p+'../raakh-script.md','utf8').split('## SCENE ').slice(1).map(t=>[...t.matchAll(/^> \*\*(.+?):\*\* (.+)$/gm)].length);
const pl=fs.readFileSync(p+'director-plan.md','utf8').split('### Scene ').slice(1);let n=0,c={};
pl.forEach((t,i)=>{let e=1;for(const m of t.matchAll(/^\| (\d+)\.(\d+) \| ([DBPC]) \| ([\d-]+) \|/gm)){n++;c[m[3]]=(c[m[3]]||0)+1;if(+m[1]!==i+1)console.log('galat scene',m[0]);if(m[4]==='-')continue;const [a,b=a]=m[4].split('-').map(Number);if(a!==e)console.log('!! scene',i+1,'shot',m[2],'line',a,'chahiye thi',e);e=b+1}if(e-1!==sc[i])console.log('!! scene',i+1,'lines',sc[i],'plan mein',e-1)});
console.log(pl.length,'scene,',n,'shot,',sc.reduce((a,b)=>a+b),'lines |',Object.entries(c).map(([k,v])=>k+' '+v+' ('+Math.round(v/n*100)+'%)').join(', '));
