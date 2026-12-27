// Dara hua par CHUP chehra (25 December 2026, audit ka point 10). Purana 'scared' chehra hamesha munh khola rakhta tha, isliye chup bachcha bhi bolta lagta tha.
// Lock wali files nahi badalti: yeh file unke upar baithti hai. Load order: characters/v3 files (aur poses.js, raat.js, haath.js ho to unke baad), door.js se pehle.
//   'scared'  = ab honth band, kaanpte hue (saamne aur side dono)
//   'khula'   = purana khula munh, sirf bolte waqt (mouth3)        | side se: 'scaredO'
//   heads(who,'hairan') = purana khula munh, chup par saans atki hui: sirf sabse bade jhatke par
(()=>{let KH=false;const ln='#5e2414',m0=mouth3,g0=guddu3;
 const band=(lo='#B9683F')=>P(quad([-15,75],[-6,65],[3,69],4),ln)+P(quad([2,69],[12,65],[21,75],4),ln)+P('M-8,76 Q3,71 14,76 Q4,84 -8,76Z',lo,'opacity=".6"')+crease([-19,72],[-23,78],[-19,84],2.8)+crease([25,72],[29,78],[25,84],2.8)+crease([-5,91],[3,88],[11,91],2.2);
 window.KHULA=f=>{const p=KH;KH=true;try{return f()}finally{KH=p}};
 window.mouth3=(ex,o={})=>{if(ex==='khula'||(ex==='scared'&&KH))return m0('scared',o);if(ex!=='scared')return m0(ex,o);const {fx=3,y=70,s=1,lo}=o;return `<g transform="translate(${fx-3*s},${y-70*s}) scale(${s})">${band(lo)}</g>`};
 const A=P('M-13,63 C-7,57 -2,58 2,60 C7,57 13,57 19,62 C20,73 13,82 3,82 C-7,82 -14,73 -13,63Z','#2c0a08'),Z=L('M0,86.5 Q5,88 10,85.5','#F4B98c',1.8,'opacity=".45"');
 window.guddu3=(o={})=>{const s=g0(o);if((o.ex||'scared')!=='scared'||KH)return s;const i=s.indexOf(A),j=s.indexOf(Z);if(i<0||j<i)throw Error('guddu3 badal gaya');return s.slice(0,i)+band()+s.slice(j+Z.length)};
 if(typeof TALKM!=='undefined'){for(const k in TALKM)TALKM[k]=TALKM[k].map(x=>x==='scared'?'khula':x);for(const k of ['scared','stone','sleepy','whisper'])TALKM[k]??=['sleepy','whisper','khula'];
  const h0=heads;window.heads=(who,ex,o)=>{if(ex!=='hairan')return h0(who,ex,o);KH=true;try{return h0(who,'scared',o)}finally{KH=false}}}
 if(typeof sideX!=='undefined'){const x0=sideX,M=P('M82,50 C73,47 65,51 65,57 C66,64 74,67 80,62 C80,58 80,54 82,50Z','#2c0a08')+P(quad([63,53],[70,45],[87,48],3),'#8a4526'),N=P(quad([61,59],[73,48],[88,54],3.8),ln)+P('M69,58 Q79,54 87,56 Q80,64 71,62Z','#C4674c','opacity=".55"')+P(quad([58,56],[55,61],[57,66],2.2),'#6b3518','opacity=".6"');
  window.sideX=(w,e)=>{if(e==='scaredO')return x0(w,'scared');const s=x0(w,e);if(e!=='scared')return s;if(!s.includes(M))throw Error('side3 badal gaya');return s.replace(M,()=>N)}}
})();
// poora chehra dare hue, munh khula: ex 'khula' (bolte waqt ya sabse bada jhatka)
{const kholo=(n,f=window[n])=>{window[n]=(o={})=>{if(o.ex!=='khula')return f(o);const m=window.mouth3;window.mouth3=(e,q)=>m(e==='scared'?'khula':e,q);try{return KHULA(()=>f({...o,ex:'scared'}))}finally{window.mouth3=m}}};for(const n of ['guddu3','meenu3','badaGuddu3'])if(window[n])kholo(n)}
