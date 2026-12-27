// Version 3: roshni wale characters. characters.js ke baad load karo (P, C, E, R, L, uid wahin se aate hain).
// Roshni hamesha daayin taraf se (laltein), baayin taraf raat ka neela saaya.

const DEFS3=`
<filter id="layer" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="w"/>
 <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feOffset in="d" dx="-1.6" dy="1.6" result="o"/><feComposite in="d" in2="o" operator="out" result="e"/>
 <feColorMatrix in="e" type="matrix" values="0 0 0 0 1  0 0 0 0 .78  0 0 0 0 .46  0 0 0 .62 0" result="rim"/>
 <feMerge result="m"><feMergeNode in="d"/><feMergeNode in="rim"/></feMerge>
 <feDropShadow in="m" dx="-4" dy="6" stdDeviation="5" flood-color="#050308" flood-opacity=".6"/></filter>
<filter id="lock" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB">
 <feOffset in="SourceGraphic" dx="-1.1" dy="1.1" result="o"/><feComposite in="SourceGraphic" in2="o" operator="out" result="e"/>
 <feColorMatrix in="e" type="matrix" values="0 0 0 0 .82  0 0 0 0 .5  0 0 0 0 .25  0 0 0 .6 0" result="rim"/>
 <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge>
 <feDropShadow in="m" dx="-2" dy="3" stdDeviation="2.2" flood-color="#000" flood-opacity=".6"/></filter>
<filter id="b2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="b4" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="b8" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="b16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="grainAll" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 -.33"/></filter>
<linearGradient id="hair3" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#120a09"/><stop offset=".55" stop-color="#25150f"/><stop offset="1" stop-color="#51301d"/></linearGradient>
<linearGradient id="white3" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#8f8f98"/><stop offset=".45" stop-color="#cfc6b6"/><stop offset="1" stop-color="#fff3da"/></linearGradient>
<linearGradient id="scl3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b99d79"/><stop offset=".38" stop-color="#FAF0DA"/><stop offset="1" stop-color="#FFFaf0"/></linearGradient>
<radialGradient id="iris3" cx=".5" cy=".7" r=".62"><stop offset="0" stop-color="#C47A38"/><stop offset=".5" stop-color="#7a431d"/><stop offset="1" stop-color="#2b140a"/></radialGradient>`;

const skin3=(id,a,b,c,d)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="-95" y1="-20" x2="95" y2="10"><stop offset="0" stop-color="${a}"/><stop offset=".34" stop-color="${b}"/><stop offset=".68" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
const BL=(inner,f)=>`<g filter="url(#${f})">${inner}</g>`;
const CL=(d,inner)=>{const id='q'+(++uid);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`};
// roshni ka chaand: shape minus khiska hua shape
const cres=(d,col,dx,dy,op,soft=3)=>{const id='q'+(++uid);return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-300" y="-300" width="600" height="900"><path d="${d}" fill="#fff"/><path d="${d}" fill="#000" transform="translate(${dx},${dy})" stroke="#000" stroke-width="${soft}" filter="url(#b2)"/></mask><path d="${d}" fill="${col}" opacity="${op}" mask="url(#${id})"/>`};
const quad=(p,c,q,w,tipOnly)=>{const dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy)||1,nx=-dy/n*w/2,ny=dx/n*w/2;return tipOnly?
  `M${p[0]-nx},${p[1]-ny} Q${c[0]-nx},${c[1]-ny} ${q[0]},${q[1]} Q${c[0]+nx},${c[1]+ny} ${p[0]+nx},${p[1]+ny}Z`:
  `M${p[0]},${p[1]} Q${c[0]+nx*2},${c[1]+ny*2} ${q[0]},${q[1]} Q${c[0]-nx*2},${c[1]-ny*2} ${p[0]},${p[1]}Z`};
// jhurri: gehri patli lakeer + saath mein halki roshni
const crease=(p,c,q,w,dk='#5b2f17',lt='#E8AD70',op=.6)=>P(quad([p[0]-1,p[1]+2.4],[c[0]-1,c[1]+2.4],[q[0]-1,q[1]+2.4],w),lt,`opacity="${op*.5}"`)+P(quad(p,c,q,w),dk,`opacity="${op}"`);
const mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const strand=(p,c,q,w,f,line)=>{const e=mix(c,q,.72),s=mix(p,c,.22);return BL(P(quad(p,c,q,w,true),f)+P(quad([s[0]+w*.12,s[1]],[c[0]+w*.08,c[1]],e,1.5),line,'opacity=".5"')+P(quad([s[0]-w*.18,s[1]],[c[0]-w*.12,c[1]],mix(c,q,.6),1.1),line,'opacity=".32"'),'lock')};

const EYE='M-27,3 C-27,-20 -13,-30 2,-30 C18,-30 28,-17 28,3 C28,18 15,27 1,27 C-14,27 -27,18 -27,3Z';
function eye3(x,y,s,{lx=4,ly=1,open=1,ir=13.5,lid='#8E5228',lash='#170b07',lamp=true,lashes=0,arch=true}={}){const id='q'+(++uid);
 const streaks=[...Array(16)].map((_,i)=>{const a=i*Math.PI/8;return `M${lx+6*Math.cos(a)},${ly+6*Math.sin(a)} L${lx+(ir-2)*Math.cos(a)},${ly+(ir-2)*Math.sin(a)}`}).join(' ');
 return `<g transform="translate(${x},${y}) scale(${s},${s*open})">`+BL(P(EYE,'#4f2710','transform="scale(1.2)" opacity=".5"'),'b4')+
 `<clipPath id="${id}"><path d="${EYE}"/></clipPath>`+P(EYE,'url(#scl3)')+`<g clip-path="url(#${id})">`+BL(E(-26,4,9,26,'#5d4a55','opacity=".45"')+E(27,6,4,18,'#C9764c','opacity=".4"'),'b4')+
 `<g transform="scale(1,${1/open})">`+C(lx,ly,ir+1.4,'#1c0c06')+C(lx,ly,ir,'url(#iris3)')+L(streaks,'#E2A25c',.8,'opacity=".4"')+C(lx,ly,ir*.46,'#080303')+
 (lamp?`<rect x="${lx+2.2}" y="${ly-9.5}" width="6" height="8" rx="2.4" fill="#FFCB6B"/><rect x="${lx+3.6}" y="${ly-8}" width="3.2" height="5" rx="1.4" fill="#fff8e0"/>`:'')+C(lx-5,ly-5,2.5,'#fff','opacity=".9"')+E(lx-1,ly+8,5,2.2,'#F0B670','opacity=".35"')+`</g>`+
 BL(E(2,-31,34,13,'#331709','opacity=".75"'),'b4')+`</g>`+
 (arch?P('M-29,0 C-28,-21 -14,-33 2,-33 C19,-33 30,-19 30,1 C26,-15 17,-27.5 2,-27.5 C-13,-27.5 -24,-15 -29,0Z',lash):'')+(lashes?P('M29,-8 L38,-14 L30,-2Z M26,-15 L34,-23 L28,-9Z',lash,`transform="scale(${lashes},1)"`):'')+
 L('M-20,21 Q1,33 22,20',lid,2.2,'opacity=".9"')+L('M-17,19 Q1,28 19,18.5','#FFE3BF',1.5,'opacity=".6"')+(arch?P(quad([-25,-27],[2,-47],[29,-25],2.6),lid):'')+`</g>`}

// ---------- गुड्डू ----------
const GH3='M-88,-14 C-92,-72 -50,-100 2,-100 C54,-100 94,-70 90,-12 C90,6 90,20 85,35 C78,68 44,99 6,100 C-36,100 -72,70 -82,35 C-88,20 -88,4 -88,-14Z';
const HAIR3='M-97,6 C-116,-84 -58,-131 4,-128 C68,-130 116,-80 97,6 C94,-12 89,-26 82,-36 C80,-28 75,-22 68,-16 C67,-32 60,-44 50,-52 C48,-42 42,-36 34,-30 C31,-44 24,-54 14,-60 C10,-48 2,-42 -8,-34 C-11,-46 -18,-54 -28,-58 C-32,-46 -40,-38 -50,-28 C-53,-38 -57,-44 -64,-48 C-68,-34 -74,-24 -82,-14 C-88,-10 -94,-4 -97,6Z';
const SK_G=skin3('skG','#6F3A1C','#A05C2C','#C67D44','#EBAE6E');
function gudduHair3(){
 const locks=[[[-62,-84],[-100,-46],[-90,8],27],[[-54,-94],[-86,-56],[-70,-18],27],[[-40,-102],[-68,-68],[-50,-30],28],[[62,-86],[102,-46],[92,8],27],[[54,-96],[90,-58],[76,-18],27],[[42,-103],[72,-72],[58,-32],28],[[-24,-106],[-48,-78],[-30,-38],28],[[30,-106],[52,-80],[38,-40],27],[[-10,-108],[-26,-82],[-8,-42],28],[[14,-108],[30,-84],[16,-46],26]].map(([p,c,q,w])=>BL(P(quad([p[0]*.8,p[1]-14],c,q,w*1.05),'url(#hair3)')+P(quad(mix(p,c,.3),c,mix(c,q,.7),1.4),'#8a5836','opacity=".5"'),'lock')).join('')+[-60,-44,-28,-12,20,36,52,66].map((x,i)=>P(quad([8,-124],[x*.75+4,-120],[x*1.18,-86+Math.abs(x)*.25],1.8),'#8a5836','opacity=".45"')).join('');
 const wisps=[[[0,-116],[-16,-142],[10,-166],27],[[22,-116],[20,-142],[47,-156],24],[[-16,-114],[-34,-130],[-28,-147],16]].map(a=>strand(...a,'url(#hair3)','#8a5836')).join('');
 return wisps+BL(P(HAIR3,'url(#hair3)')+CL(HAIR3,BL(E(44,-98,46,20,'#9a5f33','opacity=".55"'),'b8')),'lock')+locks}
function guddu3({ex='scared',lx=6,ly=1}={}){const fx=6,basic=ex==='scared'||ex==='normal';
 const ear=(x,d,f,g)=>P(`M${x-d*8},-6 C${x+d*2},-16 ${x+d*19},-10 ${x+d*19},12 C${x+d*18},32 ${x+d*6},42 ${x-d*6},38Z`,f)+P(`M${x+d*1},0 C${x+d*13},-2 ${x+d*14},18 ${x+d*3},28 C${x+d*8},16 ${x+d*7},8 ${x+d*1},0Z`,g,'opacity=".8"');
 const brow=(d)=>{const k=d>0?1:.94;return ex==='scared'?P(`M${fx+d*66*k},-24 C${fx+d*56},-42 ${fx+d*36},-52 ${fx+d*15},-54 L${fx+d*17},-49 L${fx+d*13},-47 L${fx+d*19},-43 C${fx+d*38},-42 ${fx+d*54},-35 ${fx+d*66*k},-24Z`,'#170b07'):P(`M${fx+d*66*k},-30 C${fx+d*54},-49 ${fx+d*32},-50 ${fx+d*14},-39 L${fx+d*18},-37 L${fx+d*15},-33 L${fx+d*21},-32 C${fx+d*36},-41 ${fx+d*52},-40 ${fx+d*66*k},-30Z`,'#170b07')};
 const mouth=!basic?mouth3(ex):ex==='scared'?P('M-13,63 C-7,57 -2,58 2,60 C7,57 13,57 19,62 C20,73 13,82 3,82 C-7,82 -14,73 -13,63Z','#2c0a08')+P('M-9,62 C-3,59 9,59 15,62 L14,65.5 Q3,69 -8,65.5Z','#F6E8CE')+E(3,78,8,4.5,'#A8473d')+P('M-17,64 C-10,53 -3,54 2,57 C8,53 15,53 23,63 C14,60 8,60 2,61.5 C-4,60 -10,61 -17,64Z','#8a4526','opacity=".85"')+P('M-11,76 C-7,86 13,86 17,75 C16,89 -9,90 -11,76Z','#B9683F','opacity=".8"')+L('M0,86.5 Q5,88 10,85.5','#F4B98c',1.8,'opacity=".45"'):
  P(quad([-18,64],[3,82],[24,61],3.4),'#5e2414')+P('M-8,74 Q3,81 14,73 Q4,88 -8,74Z','#BC6547','opacity=".7"')+P(quad([-22,60],[-20,65],[-15,66],2.4),'#6b2a18')+P(quad([28,57],[27,62],[21,64],2.4),'#6b2a18');
 return ear(-88,-1,'#7A4220','#4b2411')+ear(90,1,'#EE935A','#B4492a')+P(GH3,'url(#skG)')+
 CL(GH3, BL(P('M-130,-60 C-100,40 -60,90 20,120 L-130,140Z','#3f1f12','opacity=".55"'),'b16')+
  BL(P('M44,-66 C84,-44 98,8 82,46 C70,72 50,70 46,46 C42,22 64,8 54,-16 C48,-30 38,-44 44,-66Z','#FFC98a','opacity=".42"'),'b8')+BL(E(8,-52,34,16,'#FFC98a','opacity=".22"'),'b8')+
  BL(P('M-100,-40 C-60,-20 -40,-34 -22,-18 C0,-30 14,-24 28,-22 C46,-14 66,-16 100,-4 L110,-130 L-110,-130Z','#3b1a0c','opacity=".62"'),'b8')+
  BL(E(-50,50,22,14,'#B53A24','opacity=".34"')+E(64,48,19,14,'#E2532e','opacity=".4"'),'b8')+
  BL(P('M-30,98 C-10,84 20,84 40,96 L30,120 L-30,120Z','#F5BC80','opacity=".28"'),'b4')+BL(E(4,91,13,3.5,'#5b2a14','opacity=".5"'),'b2')+
  cres(GH3,'#5f7fa8',5,-2,.38,2)+cres(GH3,'#FFC678',-5,2,.6,2))+
 // naak
 BL(P('M-7,6 C-9,22 -14,34 -8,42 L8,44 L4,6Z','#5a2b13','opacity=".4"'),'b4')+BL(E(10,33,8,7,'#FFCF96','opacity=".6"'),'b2')+P('M-6,40 C-3,36 1,38 2,41 C0,44 -5,44 -6,40Z M9,41 C11,37 16,37 17,41 C15,44 10,44 9,41Z','#4a1f0e')+P(quad([-10,33],[-14,41],[-6,44],2.4),'#6b3518','opacity=".8"')+P(quad([19,33],[24,41],[16,44],2),'#8a4a24','opacity=".7"')+C(11,31,2.4,'#FFF0D0','opacity=".9"')+
 (basic?'':eyes3(ex,{fx,dx:36.5,y:7,s:.95,lx,ly}))+(!basic?'':eye3(fx-37,7,.97,{lx,ly,ir:ex==='scared'?12.5:14,open:ex==='scared'?1.03:.9})+eye3(fx+36,7,.93,{lx,ly,ir:ex==='scared'?12.5:14,open:ex==='scared'?1.05:.92}))+mouth+
 gudduHair3()+(ex==='scared'?brow(-1)+brow(1):brow3(ex,{fx}))}

// ---------- रज़ाई + हाथ ----------
function quilt3(){const cols=['#8A2F22','#C07E2C','#2F4A52','#A9552A','#5d2436','#D09A45'];let q='';for(let i=0;i<8;i++)for(let j=0;j<7;j++){const x=i*46-190,y=j*46+70;q+=R(x,y,46.5,46.5,cols[(i*2+j*3)%6])+L(`M${x+5},${y+5} h36 v36 h-36z`,'#f3dcae',1.3,'stroke-dasharray="5 5" opacity=".55"')+((i+j)%3===0?[0,1,2].map(k=>C(x+13+k*10,y+23,2.2,'#f3dcae','opacity=".5"')).join(''):'')}
 const side=(d,edge,rot,sh)=>BL(CL(d,`<g transform="rotate(${rot})">${q}</g>`+BL(sh,'b8'))+L(edge,'#E9CB93',8)+L(edge,'#a8752f',1.6,'stroke-dasharray="4 5"'),'layer');
 return side('M-52,110 C-104,112 -150,170 -164,340 L6,340 C-4,270 -16,214 -30,168 C-36,146 -42,126 -52,110Z','M-52,112 C-42,128 -36,146 -30,168 C-16,214 -4,270 6,338',14,
   P('M-170,120 C-140,170 -146,260 -130,350 L-190,350Z','#0b0710','opacity=".75"')+P('M-96,140 C-84,200 -92,270 -80,350 L-58,350 C-66,280 -64,200 -78,140Z','#0b0710','opacity=".5"')+P('M-60,150 C-46,210 -46,280 -34,350 L-22,350 C-30,270 -34,210 -48,150Z','#FFD28c','opacity=".32"'))+
  side('M54,110 C104,112 150,170 166,340 L-8,340 C6,270 20,214 34,168 C40,146 46,126 54,110Z','M54,112 C46,128 40,146 34,168 C20,214 6,270 -8,338',-14,
   P('M70,150 C62,220 72,280 60,350 L84,350 C92,280 84,210 90,150Z','#0b0710','opacity=".5"')+P('M106,136 C128,190 128,270 134,350 L160,350 C156,260 146,180 120,130Z','#FFD28c','opacity=".4"'))}
function grip3(m,sk){// ungliyan razai ke kinare par
 const f=[0,1,2,3].map(i=>`<g transform="translate(${[0,3,3,0][i]},${i*13.5})">`+`<rect x="-20" y="0" width="${[37,41,40,34][i]}" height="14.5" rx="7.2" fill="${sk[i]}"/>`+`<rect x="-14" y="1.8" width="${[24,28,27,21][i]}" height="3.6" rx="1.8" fill="#FFD9A0" opacity=".22" filter="url(#b2)"/>`+`<rect x="${[7,11,10,4][i]}" y="3.6" width="8" height="7.4" rx="3.4" fill="#F2BF95" opacity=".85"/>`+L(`M-3,2.5 q2.4,4.6 0,9.4`,'#6b3518',1.3,'opacity=".6"')+`</g>`).join('');
 return `<g transform="scale(${m},1)">`+BL(P('M-20,-6 C-32,0 -34,44 -22,56 L-6,55 L-6,-4Z',sk[1])+f+P('M-26,-4 C-18,-16 2,-18 14,-10 C20,-5 16,4 6,3 C-6,1 -16,4 -24,8Z',sk[2])+`<rect x="4" y="-10" width="8" height="7" rx="3.2" fill="#F2BF95" opacity=".85" transform="rotate(14 8 -7)"/>`,'layer')+`</g>`}
const VEST3='M-54,110 C-46,103 -34,100 -25,99 C-22,130 26,130 29,99 C38,100 50,103 58,110 L74,170 L76,340 H-72 L-70,170Z';
function gudduBust3(){return BL(P('M-54,110 C-80,114 -96,130 -100,170 L-104,340 H100 L98,170 C94,130 82,114 58,110Z','#8E5228')+P('M-20,66 H26 V110 Q3,140 -20,110Z','#96572B')+CL('M-20,66 H26 V110 Q3,140 -20,110Z',BL(E(0,82,42,22,'#341609','opacity=".9"'),'b8'))+P('M-30,98 C-24,130 28,130 34,98 C48,106 44,124 34,130 C20,146 -16,146 -30,130 C-40,124 -44,106 -30,98Z','#A8632F')+crease([-30,118],[-16,126],[-5,121],3)+crease([36,117],[22,126],[10,121],3),'layer')+
 BL(P(VEST3,'#3C6E8F')+CL(VEST3,[...Array(26)].map((_,i)=>L(`M${-74+i*6},96 V340`,'#2c556f',1.5,'opacity=".6"')).join('')+BL(P('M-90,90 L-34,96 C-44,180 -40,250 -46,340 L-90,340Z','#0f2430','opacity=".7"')+E(2,104,60,18,'#0b1a24','opacity=".6"')+P('M44,120 C54,180 50,260 58,340 L80,340 L78,120Z','#9ccbe6','opacity=".35"'),'b8'))+L('M-25,100 C-22,131 26,131 29,100','#234a61',6)+L('M-25,100 C-22,131 26,131 29,100','#8fbdd8',1.6,'stroke-dasharray="3 4"'),'layer')}
const SKH=['#9A592B','#AF6A35','#C27C43','#B16B37'],SKH2=['#B87039','#CC8549','#DD9857','#C47B42'];
const gudduFull3=(o)=>gudduBust3()+quilt3()+`<g transform="translate(-22,176) rotate(-14)">${grip3(1,SKH)}</g><g transform="translate(30,190) rotate(13)">${grip3(-1,SKH2)}</g>`+BL(guddu3(o),'layer');
