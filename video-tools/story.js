// Scene 3 se 16 ka dhaancha. Lines seedhe locked script se padhi jaati hain (shabd kabhi yahan nahi likhe jaate).
// Har shot kisi line se juda hai. Asli recording (bol.js, voice.ps1) mile to line utni hi lambi hoti hai, aur shots, honth aur sound khud khisak jaate hain.
// Jis line ki recording nahi hai uska samay RATE se andaza lagta hai.
// Page ke options: bol.js wale | ?list = shots aur samay | ?each=.5 = har shot ki tasveer (from=, to= shot number) | baaki engine.js wale
const RATE={'वाचक':14.3,'गुड्डू':13.5,'मीनू':13,'दादी':10.5,'साफ़ आवाज़':10.5,'माँ':13.5,'बाबूजी':12.5,'बड़ी मीनू':12,'बड़ा गुड्डू':12};
function timeline(ls,{lead=.8,tail=1.2,gap=.45,gaps={},slow={}},asli=()=>null){let t=lead;const f=BOL.raftaar||1,L=ls.map(([who,text],i)=>{const n=i+1,r=(RATE[who]||12)*(slow[n]||slow[who]||1);let ph=[],x=0;
  for(const [w,p] of BOL.tukde(text)){const d=Math.max(.35,w.length/r);ph.push([x,x+d]);x+=d+({',':.35,'।':.5,'?':.55,'!':.5,'...':.8}[p]??.3)}
  const v=asli(n,ph.length);if(v)ph=v.ph;else if(f!==1)ph=ph.map(([a,b])=>[a*f,b*f]);const d=v?v.d:ph.at(-1)[1],o={who,text,a:t,b:t+d,ph:ph.map(([a,b])=>[t+a,t+b])};t+=d+gap+(gaps[n]||0);return o});return {L,total:t-gap+tail}}
async function story(n,opt,build){try{const ls=(await BOL.script())[n];await BOL.load(n);
 const tm=timeline(ls,opt,BOL.line),L=tm.L,S={n,L,total:tm.total,at:(i,k=0)=>L[i-1].ph[Math.min(k,L[i-1].ph.length-1)][0],end:(i,k)=>k==null?L[i-1].b:L[i-1].ph[k][1],fr:(i,k)=>lerp(L[i-1].a,L[i-1].b,k),spans:(...is)=>is.flatMap(i=>L[i-1].ph)};
 const q=await build(S),snap=x=>Math.round(x*FPS)/FPS,ts=q.shots.map(s=>snap(s[0])),end=snap(q.end||S.total);
 ts.forEach((a,i)=>{const b=ts[i+1]??end;if(b<=a)throw Error(`shot ${i+1} ulta: ${a} se ${b}`)});
 const shots=q.shots.map(([,make,draw],i)=>{const a=ts[i],b=ts[i+1]??end;return {a,b,make,draw:(g,l,t,T,f)=>draw(g,l,t,T,f,b-a)}}),P=new URLSearchParams(location.search);
 if(P.has('list')){await say(`Scene ${n}: ${end.toFixed(1)} s, ${shots.length} shots\n`+shots.map((s,i)=>`${i+1}. ${s.a.toFixed(2)} (${(s.b-s.a).toFixed(1)}s)${s.b-s.a<.8?' CHHOTA':''}`).join('  ')+'\n'+L.map((l,i)=>`${i+1} ${l.who} ${l.a.toFixed(2)}-${l.b.toFixed(2)}`).join(' | '));return say('list ready','done')}
 if(P.has('each')){const fr=P.get('each').split(',').map(Number),a=+(P.get('from')||1),b=+(P.get('to')||shots.length);P.set('sheet',shots.slice(a-1,b).flatMap(s=>fr.map(k=>(s.a+(s.b-s.a)*k).toFixed(2))).join(','));P.delete('each');history.replaceState(null,'','?'+P)}
 // q.voice = {line: {dabe, doob}}: sirf wahan, jahan awaaz ko sound mein doobna ho
 await BOL.tayyari(n,L.map((l,i)=>({i:i+1,who:l.who,a:l.a})),q.voice);
 start({rate:5e6,defs:SCENE_DEFS+(window.KITDEFS||'')+(typeof AAJDEFS==='string'?AAJDEFS:''),subs:L.map(l=>[l.a,l.b,l.text,l.who==='वाचक'?0:1]),shots,audio:sec=>mixTracks(sec,(len,ac)=>q.tracks(len,ac)),audioReport:audioSheet})}catch(e){say(e&&e.stack||e,'fail')}}
