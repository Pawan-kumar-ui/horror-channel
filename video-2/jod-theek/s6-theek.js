// Scene 6 ka haath milne wala shot (5:24): peeche wahi Guddu aur Meenu baithe dikhte the jinke haath aage hain. Ab peeche sirf aangan.
// scenes/s6.js padhta hai, badalta nahi. bash kit/r.sh "n=x/../../jod-theek/s6-theek&name=s6-theek"  (baaki shot kaale; &sab = sab shot)
(async()=>{try{let s=await (await fetch('../scenes/s6.js')).text();const badlo=(a,b)=>{if(s.split(a).length!==2)throw Error('nahi mila: '+a);s=s.replace(a,()=>b)};
 badlo("dhundhla(CAM(1010,860,.95,2.1,{sy:420}),A(9,1),S,{log:{guddu:{...log.guddu,jagah:[935,862,.8],haath:'neeche'},meenu:{...log.meenu,haath:'shawl'}}})","dhundhla(CAM(1030,800,.9,1.9,{sy:600}),A(9,1),S,{aagNahi:true})");
 badlo("{draw:async(g,t,T,sh)=>","{naya:1,draw:async(g,t,T,sh)=>");
 const asli=kahani;window.kahani=(n,o,b)=>asli(n,o,S=>{const q=b(S);if(!new URLSearchParams(location.search).has('sab'))q.shots=q.shots.map(([t,z])=>[t,z.naya?z:{saaf:true,draw:g=>{g.fillStyle='#000';g.fillRect(0,0,1920,1080)}}]);return q});
 const e=document.createElement('script');e.textContent=s;document.body.append(e)}catch(e){say(e&&e.stack||e,'fail')}})();
