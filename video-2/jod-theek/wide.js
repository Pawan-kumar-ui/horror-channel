// Paas wale shot ko wide banane ka namoona. scenes/*.js padhta hai, badalta nahi.  bash kit/r.sh "n=x/../../jod-theek/wide&sc=5&name=wide-5"   baaki shot kaale (&sab = sab shot)
{const Q0=new URLSearchParams(location.search),N=+Q0.get('sc');
 const KAAM={5:{9:z=>{z.cam=JAO(CAM(1000,700,.85,1.16,{sy:560,D:-10}),CAM(1010,700,.85,1.24,{sy:560,D:20}))}},
  10:{15:z=>{z.log={dadi:{},maa:{},guddu:{},meenu:{nazar:'maa',ex:'normal'}};z.cam=JAO(CAM(930,700,.85,1.18,{sy:560,D:-20}),CAM(945,695,.85,1.24,{sy:560,D:10}))}}}[N];
 const asli=kahani;window.kahani=(n,o,b)=>asli(n,o,S=>{const q=b(S);for(const k in KAAM){const z=q.shots[k-1][1];KAAM[k](z,S);z.naya=1}
  if(!Q0.has('sab'))q.shots=q.shots.map(([t,z])=>[t,z.naya?z:{saaf:true,draw:g=>{g.fillStyle='#000';g.fillRect(0,0,1920,1080)}}]);return q});
 const e=document.createElement('script');e.src=`../scenes/s${N}.js`;document.body.append(e)}
