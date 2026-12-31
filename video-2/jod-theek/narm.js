// Lagbhag ek hi frame par cut = jhatka. Yahan aise shot ka camera wahin se shuru hota hai jahan pichhla shot khatam hua, phir narmi se apni raah par aata hai.
// scenes/*.js padhta hai, badalta nahi. bash kit/r.sh "n=x/../../jod-theek/narm&sc=9&name=narm-9"   baaki shot kaale (&sab = sab shot)
{const Q0=new URLSearchParams(location.search),N=+Q0.get('sc');
 // scene: {shot number: {der: kitni der mein, ya karo(z,pichhla,q,S,t)}}
 const KAAM={2:{7:{der:1.3},15:{der:1.3,sabLog:1}},4:{2:{der:1.3},3:{der:1.4}},6:{3:{der:1}},8:{5:{der:1.2,karo:(z,p)=>{z.log={...z.log,babuji:p.log.babuji}}}},
  9:{5:{der:1.5},6:{der:1.3,karo:(z,p,q,S,t)=>{const [a,...r]=z.log.guddu.nazar;z.log.guddu.nazar=[[0,[2,1,-1,4,0]],[t+.25,a[1]],...r]}},10:{der:1}},
  11:{2:{der:1.3}},12:{2:{karo:z=>{z.cam=JAO(CAM(925,560,1,1.5,{sy:520}),CAM(960,660,1,1.36))}},7:{der:1.5},12:{der:1.4}},13:{2:{der:1.4},3:{der:1.2},4:{der:1.2},7:{der:1.4},8:{der:1.3},9:{der:1.3}},
  14:{6:{der:1.4},10:{der:1.4,sabLog:1}}}[N];
 const ek=(c,u,T)=>typeof c==='function'?c(u,T):camRah(c,u);
 const asli=kahani;window.kahani=(n,o,b)=>asli(n,o,S=>{const q=b(S),sn=x=>Math.round(x*FPS)/FPS,ts=q.shots.map(s=>sn(s[0]));ts.push(sn(q.end||S.total));
  for(const k in KAAM){const i=k-1,z=q.shots[i][1],p=q.shots[i-1][1],K=KAAM[k],t0=ts[i];if(K.karo)K.karo(z,p,q,S,t0);if(K.sabLog)z.log={...Object.fromEntries(Object.keys(p.log||q.log).filter(k=>(p.log||q.log)[k]!==null).map(k=>[k,(p.log||{})[k]||{}])),...z.log};
   if(K.der){const C0=()=>ek(p.cam,1,t0),c=z.cam;z.cam=(u,T)=>camBich(C0(),ek(c,u,T),naram(T,t0,t0+K.der)*.75+.25*clamp((T-t0)/K.der)*clamp((T-t0)/K.der)*(3-2*clamp((T-t0)/K.der)))}z.naya=1}
  if(!Q0.has('sab'))q.shots=q.shots.map(([t,z])=>[t,z.naya?z:{saaf:true,draw:g=>{g.fillStyle='#000';g.fillRect(0,0,1920,1080)}}]);return q});
 const e=document.createElement('script');e.src=`../scenes/s${N}.js`;document.body.append(e)}
