// Gungun: channel "Scary Gungun" ki ladki (logo, banner, intro ke liye). 25 December 2026. Kisi kahani ka kirdaar nahi.
// Pehchaan: khule kaale baal, kaan ke paas genda ka phool, band honth (wo gungunati hai). Ek aankh pyaari bhoori, doosri baalon ke peeche neeli chamakti.
// Characters ki lock files jaisi hi chhoti drawing cheezein (P, C, E, BL, CL, eye3...) use hoti hain, unme kuch badla nahi.
const GG_DEFS=`${skin3('skW','#5d3524','#96603a','#c58a55','#f0c188')}
<radialGradient id="irisC" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#9ff5ff"/><stop offset="1" stop-color="#19b8dc"/></radialGradient>
<linearGradient id="baal" gradientUnits="userSpaceOnUse" x1="-130" y1="0" x2="130" y2="0"><stop offset="0" stop-color="#0a0a16"/><stop offset=".55" stop-color="#0d0a12"/><stop offset="1" stop-color="#24161a"/></linearGradient>
<linearGradient id="frock" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="#6d7288"/><stop offset=".5" stop-color="#cfc7bb"/><stop offset="1" stop-color="#fff2dc"/></linearGradient>
<filter id="neon" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="9" result="a"/><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="a"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const GF='M-82,-20 C-84,-74 -46,-100 2,-100 C50,-100 86,-72 84,-18 C84,14 78,36 64,58 C48,84 26,103 4,104 C-20,103 -44,84 -60,58 C-76,34 -82,10 -82,-20Z';
const lp=(A,B,t)=>A.map((p,i)=>[p[0]+(B[i][0]-p[0])*t,p[1]+(B[i][1]-p[1])*t]),pt=p=>p.map(z=>z.toFixed(1)).join(',');
// baalon ka parda: A aur B do kinare (4-4 bindu wali rekha), beech mein n latein, nok alag alag lambai ki
function parda(A,B,n,{seed=3,jag=34,fill='url(#baal)',line='#6f86a8',lo=.34}={}){let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647,d=1.15/n;let o='',l='';const q=t=>lp(A,B,Math.max(0,Math.min(1,t)));
 const a=q(0),b=q(1);o+=P(`M${pt(a[0])} C${pt(a[1])} ${pt(a[2])} ${pt(mix(a[2],a[3],.55))} L${pt(mix(b[2],b[3],.55))} C${pt(b[2])} ${pt(b[1])} ${pt(b[0])}Z`,fill);
 for(let i=0;i<n;i++){const t=(i+.5)/n,m=q(t),x=q(t-d),y=q(t+d),e=[m[3][0]+(r()-.5)*jag*.5,m[3][1]+(r()-.4)*jag];o+=P(`M${pt(x[0])} C${pt(x[1])} ${pt(x[2])} ${pt(e)} C${pt(y[2])} ${pt(y[1])} ${pt(y[0])}Z`,fill);
  for(const k of [-.35,.25])l+=((z,w)=>L(`M${pt(mix(z[0],z[1],.15))} C${pt(z[1])} ${pt(z[2])} ${pt(mix(z[2],e,.8))}`,line,w,`opacity="${(lo*(.5+r()*.6)).toFixed(2)}"`))(q(t+k/n),1+r()*1.1)}
 return o+l}
const genda=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">`+BL([[30,14,'#c9560c'],[23,12,'#ef7d12'],[15,10,'#ffa21f'],[7,7,'#ffc84a']].map(([r,n,c],k)=>[...Array(n)].map((_,i)=>{const a=(i+k*.5)*2*Math.PI/n;return E(0,-r*.62,r*.27,r*.46,c,`transform="rotate(${(a*57.3).toFixed(0)})" stroke="#7a2c05" stroke-width=".9" stroke-opacity=".5"`)}).join('')).join('')+C(0,0,4,'#ffe08a'),'lock')+`</g>`;
const aankh=(x,y,s,o,cy)=>{const e=eye3(x,y,s,o);return cy?e.replaceAll('url(#iris3)','url(#irisC)'):e};
// chehra. hide: baayin aankh baalon ke peeche. chamak: us aankh ki roshni 0..1
function gungun({hide=true,chamak=1,lx=3,ly=1,phool=true,muskaan=1,body='bust'}={}){
 const peeche=parda([[-8,-122],[-150,-110],[-120,90],[-128,262]],[[12,-122],[156,-108],[122,90],[134,258]],26,{seed:11,jag:46,lo:.22});
 const kaan=P('M80,-8 C90,-18 104,-10 102,12 C100,32 90,42 78,36Z','#E08a55')+P('M85,0 C96,-2 96,18 86,28 C90,16 90,8 85,0Z','#9c4526','opacity=".8"');
 const honth=P(quad([-17,66],[5,66+15*muskaan],[29,60-3*muskaan],3.6),'#4b1a12')+P('M-7,73 Q5,82 17,71 Q5,91 -7,73Z','#b4553f','opacity=".75"')+P(quad([32,53],[33,59],[27,63],2.4),'#6b2a18','opacity=".8"');
 const chehra=P(GF,'url(#skW)')+CL(GF,BL(P('M-130,-60 C-90,40 -50,90 20,125 L-130,140Z','#1b1830','opacity=".62"'),'b16')+BL(P('M44,-60 C82,-40 92,8 76,44 C62,70 46,62 44,40 C42,18 60,6 52,-16Z','#ffdca6','opacity=".45"')+P('M-100,-50 C-50,-40 40,-46 100,-20 L110,-130 L-110,-130Z','#1c1020','opacity=".6"')+E(56,46,20,14,'#e0523a','opacity=".42"')+E(-44,48,20,14,'#8d2f35','opacity=".35"'),'b8')+cres(GF,'#6fa6d8',5,-2,.45,2)+cres(GF,'#ffd28a',-5,2,.65,2))+
  BL(P('M-5,8 C-7,24 -11,34 -6,41 L9,43 L6,8Z','#5a2b1a','opacity=".34"'),'b4')+P('M-3,41 C0,37 4,39 5,42 C3,45 -2,45 -3,41Z M11,42 C13,38 18,38 19,42 C17,45 12,45 11,42Z','#4a1f12')+C(12,32,2.4,'#fff0d6','opacity=".9"')+
  P('M22,-40 C36,-52 56,-50 70,-36 C56,-43 38,-44 23,-34Z','#0c0709')+P('M-10,-39 C-24,-51 -44,-49 -58,-35 C-44,-42 -26,-43 -11,-33Z','#0c0709')+
  aankh(-35,8,1,{lx,ly,ir:14,lashes:-1})+aankh(43,8,1.02,{lx,ly,ir:14.5,lashes:1})+honth;
 // saamne ke baal: baayin taraf poora parda, daayin taraf patli lat
 const L1=hide?parda([[14,-121],[-34,-74],[22,34],[-26,214]],[[4,-122],[-128,-112],[-116,60],[-126,226]],17,{seed:5,jag:40}):parda([[8,-120],[-30,-96],[-72,-40],[-92,190]],[[2,-122],[-124,-112],[-108,50],[-128,216]],10,{seed:5,jag:40});
 const R1=parda([[6,-120],[44,-98],[84,-50],[92,30]],[[8,-122],[120,-114],[112,-10],[116,216]],10,{seed:23,jag:30,line:'#9a6a4c',lo:.4});
 // baalon ke peeche se jhaankti neeli aankh
 const jhaank=hide&&chamak?`<g opacity="${chamak}">`+BL(E(-40,8,46,30,'#22c7ee','opacity=".5"'),'b16')+`<g filter="url(#neon)">`+P('M-62,10 C-54,-6 -28,-8 -17,9 C-28,21 -52,22 -62,10Z','#c9fbff')+`</g>`+C(-38,8,8.6,'#0a5a78')+C(-38,8,4.6,'#02121a')+C(-41,5,2,'#fff')+
  [[[-66,-30],[-56,2],[-60,44],7],[[-47,-34],[-46,2],[-50,44],5],[[-27,-34],[-25,4],[-31,46],5.5],[[-14,-30],[-14,6],[-20,44],7]].map(([p,c,q,w])=>P(quad(p,c,q,w),'#0b0810')).join('')+`</g>`:'';
 return BL(peeche,'layer')+(body==='bust'?gungunBust():body||'')+BL(kaan+chehra,'layer')+BL(R1,'lock')+BL(L1,'layer')+jhaank+(phool?genda(97,-62,.92):'')}
const FR='M-46,112 C-84,116 -112,132 -124,172 L-140,360 H150 L128,170 C114,130 88,114 56,112 C38,134 -24,134 -46,112Z';
function gungunBust(){return BL(P('M-18,70 H30 V118 Q6,142 -18,118Z','#8a5532')+CL('M-18,70 H30 V118 Q6,142 -18,118Z',BL(E(4,84,42,22,'#1d0f12','opacity=".9"'),'b8')),'layer')+
 BL(P(FR,'url(#frock)')+CL(FR,BL(P('M-150,110 L-60,110 C-70,200 -60,280 -70,360 L-150,360Z','#1a1c36','opacity=".7"')+P('M60,130 C76,200 70,280 84,360 L120,360 L104,130Z','#fff6dd','opacity=".5"'),'b8')+[-70,-34,6,44,82].map(x=>crease([x*.7+4,150],[x*.9,250],[x*1.15,350],4,'#5a5668','#fff',.45)).join(''))+
 P('M-50,110 C-60,140 -34,158 4,152 C6,146 6,140 4,134 C-18,132 -36,124 -50,110Z M58,110 C70,140 44,160 4,152 C2,146 2,140 4,134 C26,132 46,124 58,110Z','#e9ddc8','stroke="#8d1f22" stroke-width="2.4"'),'layer')}
// jhoole par baithi hui: rassi, patra, frock, latakte pair. Sir (0,0) par.
function gungunJhoola({rassi=1200,jhuka=0,...o}={}){const SK='M-62,232 C-96,262 -122,310 -132,352 C-60,372 70,372 140,350 C130,306 104,262 72,232Z',BO='M-44,112 C-66,116 -80,128 -82,150 L-62,238 H72 L90,150 C88,128 74,116 54,112 C36,132 -24,132 -44,112Z';
 const rop=x=>P(`M${x-5},${-rassi} H${x+5} V372 H${x-5}Z`,'#6b4a2a')+L([...Array(Math.ceil((rassi+372)/16))].map((_,i)=>`M${x-5},${-rassi+i*16} l10,9`).join(' '),'#d9ad6c',1.8,'opacity=".6"');
 const baazu=(d,c)=>limbP(`M${4+d*74},138 Q${4+d*122},196 ${4+d*132},120`,24,c)+BL(C(4+d*132,112,16,c[1])+[0,1,2].map(i=>L(`M${4+d*132-13},${104+i*8} h26`,'#4a2414',1.6,'opacity=".55"')).join(''),'lock');
 const pair=(x,k)=>BL(P(`M${x-14},346 L${x-11},440 Q${x},450 ${x+11},440 L${x+15},346Z`,k)+E(x+3,452,18,13,k)+L(`M${x-14},428 Q${x},436 ${x+14},428`,'#d9dde6',4),'layer');
 const c=['#8a5532','#5d3524','#c58a55'];
 return rop(-128)+rop(136)+pair(-34,'#7a4a2e')+pair(44,'#c58a55')+BL(R(-156,346,320,22,'#5a3a20','rx="5"')+L('M-150,352 H158','#b98148',2,'opacity=".6"'),'layer')+
 gungun({...o,body:BL(P('M-18,70 H30 V118 Q6,142 -18,118Z','#7a4a2e'),'layer')+BL(P(SK,'url(#frock)')+CL(SK,[-90,-50,-10,30,70,104].map(x=>crease([x*.55+4,236],[x*.85,300],[x*1.1,362],6,'#4d4a60','#fff',.5)).join('')+BL(P('M-140,220 L-50,230 C-70,300 -80,330 -84,370 L-150,370Z','#141630','opacity=".65"'),'b8'))+L('M-128,342 C-60,361 70,361 136,340','#8d1f22',5),'layer')+BL(P(BO,'url(#frock)')+CL(BO,BL(P('M-90,110 L-36,110 L-40,240 L-90,240Z','#141630','opacity=".6"'),'b8'))+P('M-62,228 H72 V240 H-62Z','#8d1f22')+P('M-46,110 C-54,136 -30,152 4,147 L4,132 C-18,130 -34,122 -46,110Z M54,110 C64,136 40,152 4,147 L4,132 C26,130 44,122 54,110Z','#e9ddc8','stroke="#8d1f22" stroke-width="2"'),'layer')+
  baazu(-1,['#4a2a1c','#7a4a2e','#9a6a48'])+baazu(1,['#8a5532','#c58a55','#efc492'])})}
