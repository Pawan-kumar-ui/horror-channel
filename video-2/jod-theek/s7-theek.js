// Scene 7 ke paas wale shot (purane number 2, 6, 9, 12): pehle nakli dhundhla peecha tha aur Babuji bachchon ke peeche dikhte the.
// Ab asli aangan, asli jagah: Babuji Meenu ke barabar mein, usi line mein. Shot 1+2, 6+7 aur 11+12 ab ek-ek lagatar shot hain.
// scenes/s7.js padhta hai, badalta nahi. bash kit/r.sh "n=x/../../jod-theek/s7-theek&name=s7-theek"  (baaki shot kaale; &sab = sab shot)
(async()=>{try{let s=await (await fetch('../scenes/s7.js')).text();const badlo=(a,b)=>{if(s.split(a).length!==2)throw Error('nahi mila: '+a);s=s.replace(a,()=>b)};
 const DO="CAM(1032,652,.87,3,{sx:960,sy:560,D:0})";
 badlo("[0,{cam:RAH([[0,CAM(1080,690,.85,1.45,{sy:560,D:0})],[.5,BICH(['guddu','meenu'],2.0,{x:40,sy:560,D:10}),1.6]])}],","[0,{naya:1,cam:RAH([[0,CAM(1080,690,.85,1.45,{sy:560,D:0})],[.5,BICH(['guddu','meenu'],2.0,{x:40,sy:560,D:10}),1.6],[A(2)-.75,CAM(1032,652,.87,2.95,{sx:960,sy:560,D:14}),2.2]])}],");
 badlo("[A(2)-.35,{draw:paas(1,1.05)}],","");
 // shot 6 aur 7 ek: pehle dono bachche, phir camera peeche khulta hai aur Babuji bagal mein dikhte hain
 badlo("{draw:paas(1.02,1.05)}],",`{naya:1,cam:RAH([[0,${DO}],[A(6)-.45,CAM(1050,645,.87,2.2,{sx:935,sy:550,D:12}),1.7]])}],`);
 badlo("[A(6)-.3,{cam:JAO(CAM(1050,650,.87,2.1,{sx:930,sy:550,D:0}),CAM(1050,640,.87,2.3,{sx:940,sy:550,D:16}))}],","");
 badlo("{draw:paas(1.03,1.05)}",`{naya:1,cam:JAO(${DO},CAM(1036,650,.87,3.15,{sx:960,sy:560,D:14}))}`);
 // shot 11 aur 12 ek: Babuji ke chehre se khisakkar teeno tak
 badlo("{cam:DHEERE(MUKH('babuji',2.5,{sx:980,sy:550,D:60}),.05)}],","{naya:1,cam:RAH([[0,MUKH('babuji',2.5,{sx:980,sy:550,D:60})],[A(8,3)-.3,CAM(1163,666,.88,2.15,{sx:960,sy:550,D:24}),1.8]])}]");
 badlo("[A(8,3)-.2,{draw:paas(1.2,1.28,510,1370)}]","");
 const asli=kahani;window.kahani=(n,o,b)=>asli(n,o,S=>{const q=b(S);if(!new URLSearchParams(location.search).has('sab'))q.shots=q.shots.map(([t,z])=>[t,z.naya?z:{saaf:true,draw:g=>{g.fillStyle='#000';g.fillRect(0,0,1920,1080)}}]);return q});
 const e=document.createElement('script');e.textContent=s;document.body.append(e)}catch(e){say(e&&e.stack||e,'fail')}})();
