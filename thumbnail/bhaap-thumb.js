// "भाप" ke thumbnail, 28 December 2026. bhaap-thumb.html?p=h,i,j,k,l  (h = 5 log 4 bhaap, i = gate par kaun, j = ginti, k = ye Babuji hain?, l = Dadi ka niyam)
// Tareeka thumb2.js wala: 2 mote shabdon ki line, ek line ek rang, badi dari aankhein, andhera neela + aag, neeli chamak sirf EK cheez par. Meenu ka raaz kabhi mat kholo.
// 1 aur 3 mein chauthi bhaap Meenu aur Babuji ke BEECH se uthti hai (video jaisa), Meenu ke munh se kabhi nahi. 2 mein asli Meenu hai (Scene 2), wahan bhaap sahi.
// Neeche daayin taraf (1600,930 ke baad) YouTube ka samay aata hai.
{const SF='#ffffff',PL='#ffdf1f',LL='#ff2b1e',q=new URLSearchParams(location.search);
const line=(x,y,s,t,c)=>{const b=`x="${x}" y="${y}" font-size="${s}" font-weight="700" stroke-linejoin="round" font-family="'Noto Sans Devanagari','Nirmala UI',sans-serif"`;
 return `<text ${b} fill="#000" stroke="#000" stroke-width="${s*.3}" opacity=".6" transform="translate(8,14)">${t}</text><text ${b} fill="#050308" stroke="#050308" stroke-width="${s*.2}">${t}</text><text ${b} fill="${c}" stroke="${c}" stroke-width="${s*.05}">${t}</text>`};
const glow=(id,c,sd)=>`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="a"/><feFlood flood-color="${c}"/><feComposite in2="a" operator="in" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const TD=`<filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="a"/><feFlood flood-color="#07040a"/><feComposite in2="a" operator="in" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>${glow('chamak','#35e4ff',26)}
<filter id="kaala" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .012  0 0 0 0 .02  0 0 0 0 .04  0 0 0 1 0"/></filter>`;
const INK=s=>`<g filter="url(#ink)">${s}</g>`,NEEL=s=>`<g filter="url(#chamak)">${s}</g>`,KAALA=s=>`<g filter="url(#kaala)">${s}</g>`;
const gol=(p,x,y,r,st,e)=>{const i=p+(++uid);return rg(i,x,y,r,st)+R(-60,-60,2040,1200,`url(#${i})`,e)};
const raat=(x,y,r,st)=>gol('r',x,y,r,st||[[0,'#fff2d6'],[.25,'#e8b483'],[.5,'#7f5a4c'],[.75,'#2f3158'],[1,'#0d1434']],'style="mix-blend-mode:multiply"');
const lo=(x,y,r,c='#ff9d3c',o=.55)=>gol('l',x,y,r,[[0,c,o],[.4,c,o*.4],[1,c,0]],'style="mix-blend-mode:screen"');
const gehra=(x,y,r,o=.8)=>gol('g',x,y,r,[[0,'#04050e',o],[.6,'#04050e',o*.6],[1,'#04050e',0]],'');
const neela=(o=.6)=>R(-60,-60,2040,1200,'#2f5f96',`style="mix-blend-mode:color" opacity="${o}"`);
const teer=(x0,y0,x1,y1,w)=>{const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0),h=w*1.5;return `<g transform="translate(${x0},${y0}) rotate(${a*180/Math.PI})"><path d="M0,${-w/2} L${L-h},${-w/2} L${L-h},${-w*1.15} L${L},0 L${L-h},${w*1.15} L${L-h},${w/2} L0,${w/2}Z" fill="#ff2b1e" stroke="#fff" stroke-width="${w*.26}" stroke-linejoin="round" paint-order="stroke"/></g>`};
const saans=(x,y,s,d=-1,j=1)=>bhaap3(x,y,s,d,1,j)+bhaap3(x,y,s*.94,d,1,j+4);
const peeche=(x,y,s,o={},b='b4')=>`<g filter="url(#${b})">${TR(x,y,s,aanganPeeche(o))}</g>`;
const aag=(x,y,s,t=.2)=>TR(x,y,s,alaav({t}));
const saaya=(x,y,s,o=1)=>`<g opacity="${o}">${NEEL(KAALA(TR(x,y-578*s,s,babujiK({jhola:false}))))}</g>`;
// Dadi: 'chup' = dari hui, honth band | 'bole' = badi aankhein, bolti hui (daant lage hue)
{const d0=window.dadi3;window.dadi3=m=>m==='chup'?dHead('teeth',{mouth:dMouth(0,{teeth:true})}):m==='bole'?dHead('story',{mouth:dMouth(1.5,{teeth:true})}):d0(m)}
const JG={dadi:[235,1075,1.3],maa:[585,975,1.2],guddu:[915,950,1.14],meenu:[1235,960,1.2],babuji:[1640,1075,1.3]};
const at=(k,i,G=JG)=>{const [x,g,s]=G[k];return TR(x,g-BAITH[k]*s,s,i)},mu=(k,dx,dy,G=JG)=>{const [x,g,s]=G[k];return [x+dx*s,g-BAITH[k]*s+dy*s]};
const T={
 h:()=>peeche(-40,-30,1.05)+neela(.6)+raat(900,860,1450,[[0,'#fff6e2'],[.35,'#f0c79c'],[.6,'#94706a'],[1,'#141c48']])+lo(900,930,760,'#ff8f3a',.5)+
  INK(at('maa',maaB({ex:'scared',lx:9,ly:3}))+at('guddu',gudduB({ex:'scared',lx:9,ly:2}))+at('meenu',meenuB({ex:'scared',lx:9,ly:2})))+INK(at('dadi',dadiB({mode:'chup'})))+lo(1620,720,420,'#22c7ee',.7)+NEEL(at('babuji',babujiB({lx:-5,ly:2})))+
  saans(...mu('dadi',-10,54),2.1,-1,1)+saans(...mu('maa',-4,46),2,-1,2)+saans(...mu('guddu',0,58),2,-1,3)+saans(1492,mu('meenu',0,40)[1],1.9,-1,5)+
  aag(915,1085,1.05)+lo(900,1000,520,'#ff9a3a',.4)+gol('t',760,60,1500,[[0,'#04050e',.75],[.3,'#04050e',.35],[1,'#04050e',0]],'')+teer(1880,350,1770,500,48)+line(60,232,215,'लोग 5...',SF)+line(920,232,215,'भाप 4!',PL),
 i:()=>`<g filter="url(#b4)">${TR(-1254,-735,2.1,aanganPeeche({}))}</g>`+INK(TR(1400,860,2.25,`<g>${faatak3({khula:1})}</g>`))+neela(.7)+raat(1400,560,1250,[[0,'#e6fbff'],[.3,'#93bfdc'],[.6,'#3a5792'],[1,'#0e1640']])+R(1140,186,520,680,'#0c5f7a','opacity=".55"')+lo(1400,520,640,'#2fd2f5',.85)+
  saaya(1400,885,1.02)+kohra(44,{y:700,h:380,o:.5,c:[.5,.72,.85]})+
  gehra(400,170,950,.85)+INK(TR(870,905,1.6,meenuB({ex:'khula',lx:9,ly:-5})))+INK(TR(330,835,2.1,gudduB({ex:'khula',lx:9,ly:-5})))+lo(420,1080,900,'#ff8f3a',.5)+saans(330,962,2.4,-1,3)+saans(866,990,1.9,-1,2)+
  teer(1850,230,1590,350,58)+line(56,182,158,'हम 5 अंदर थे...',PL)+line(56,452,196,'बाहर कौन?',LL),
 j:()=>{const X=[205,585,960,1335,1715],Y=600,s=[1.55,1.6,1.62,1.62,1.62],c=(x,t,f)=>C(x,940,74,'#050308')+C(x,940,64,f)+`<text x="${x}" y="${978}" font-size="108" font-weight="700" text-anchor="middle" fill="#fff" stroke="#fff" stroke-width="4" font-family="'Noto Sans Devanagari','Nirmala UI'">${t}</text>`;
  return peeche(-40,-60,1.1,{},'b8')+neela(.7)+raat(760,760,1500,[[0,'#fff6e2'],[.35,'#f0c79c'],[.6,'#94706a'],[1,'#141c48']])+lo(700,1050,900,'#ff8f3a',.5)+R(1525,-10,420,1120,'#052a3a','opacity=".62"')+
  gehra(500,120,1100,.75)+INK(TR(X[1],Y,s[1],maaB({ex:'scared',lx:8,ly:2}))+TR(X[3],Y,s[3],meenuB({ex:'scared',lx:8,ly:2})))+INK(TR(X[0],Y,s[0],dadiB({mode:'chup'}))+TR(X[2],Y,s[2],gudduB({ex:'scared',lx:8,ly:2})))+lo(X[4],Y,430,'#22c7ee',.8)+NEEL(TR(X[4],Y,s[4],babujiB({lx:0,ly:2})))+
  saans(X[0]-10,Y+84,1.9,-1,1)+saans(X[1],Y+74,1.9,-1,2)+saans(X[2],Y+94,1.9,-1,3)+saans(1572,Y+62,1.75,-1,5)+gol('n',960,1130,900,[[0,'#04050e',.7],[1,'#04050e',0]],'')+
  [1,2,3,4].map((n,i)=>c(X[i],n,'#1f9d3a')).join('')+c(X[4]-40,'?','#e0170c')+line(56,235,205,'5वें की भाप',PL)+line(1090,235,205,'कहाँ है?',LL)},
 k:()=>peeche(-300,-260,1.5,{},'b8')+neela(.75)+raat(800,820,1500,[[0,'#fff2d6'],[.3,'#e8b483'],[.55,'#7f5a5c'],[1,'#10183e']])+lo(1400,560,820,'#22c7ee',.8)+
  gehra(420,170,950,.85)+NEEL(TR(1410,590,3.1,babujiB({haath:'taap',jhola:false,lx:-5,ly:2})))+INK(TR(420,840,2.4,gudduB({ex:'khula',lx:10,ly:-3})))+lo(300,1100,900,'#ff9a3a',.5)+saans(420,980,2.7,-1,3)+
  line(56,180,158,'ये बाबूजी हैं...',PL)+line(56,450,186,'या कोई और?',LL),
 l:()=>peeche(-300,-240,1.4,{},'b8')+neela(.7)+raat(1420,640,1400)+lo(840,700,560,'#22c7ee',.85)+saaya(860,1130,.98)+kohra(44,{y:760,h:360,o:.4,c:[.5,.72,.85]})+
  gehra(420,170,950,.85)+INK(TR(1490,650,3.1,dadiB({mode:'bole'})))+lo(1300,1080,900,'#ff9a3a',.45)+saans(1465,850,2.9,-1,1)+INK(TR(300,880,1.9,gudduB({ex:'khula',lx:9,ly:-3})))+saans(300,990,2.1,-1,3)+
  line(56,185,158,'भाप नहीं निकली...',PL)+line(56,420,190,'तो इंसान नहीं!',LL)};
const DEFS=`${DEFS3}${SK_G}${SK_D}${SK_X}${SK_C}${BGDEFS}${DEFS_K}${DEFS_B}${DEFS_A}${DEFS_P}${TD}${aagFilter('aagR',AAG.x,AAG.y-120,380,1.42)}${aagFilter('aagGhar',900,900,330,.78,'#4d6786')}`;
(async()=>{try{const save=(c,n,t,k)=>new Promise(r=>c.toBlob(r,t,k)).then(b=>fetch('/save/'+n,{method:'POST',body:b})),L=(q.get('p')||'h,i,j,k,l').split(','),sh=document.createElement('canvas');sh.width=1320;sh.height=Math.ceil(L.length/2)*380;const g=sh.getContext('2d');let i=0;
 for(const k of L){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><style>text{font-family:"Nirmala UI","Mangal",sans-serif}</style><defs>${DEFS}</defs>${T[k]()}${R(0,0,1920,1080,'#000','filter="url(#grainAll)" opacity=".08"')}</svg>`;
  const e=new DOMParser().parseFromString(svg,'image/svg+xml').querySelector('parsererror');if(e)throw Error(k+': '+e.textContent.slice(0,400));
  const im=new Image();im.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));await im.decode();const c=document.createElement('canvas');c.width=1920;c.height=1080;c.getContext('2d').drawImage(im,0,0);await save(c,`bhaap-${'hijkl'.indexOf(k)+1}.jpg`,'image/jpeg',.93);
  const X=10+(i%2)*655,Y=10+Math.floor(i/2)*378;g.drawImage(c,X,Y,645,363);g.fillStyle='#000';g.beginPath();g.arc(X+610,Y+328,31,0,7);g.fill();g.fillStyle='#ffdf1f';g.font='bold 42px sans-serif';g.textAlign='center';g.fillText(i+1,X+610,Y+343);i++}
 await save(sh,'sheet.jpg','image/jpeg',.9);await fetch('/done',{method:'POST',body:'bana'})}catch(e){await fetch('/fail',{method:'POST',body:String(e&&e.stack||e)})}})()}
