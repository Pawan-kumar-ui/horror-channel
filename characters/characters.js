// मुझे मत जगाना: सारे characters का एक ही source.
// हर shot यहीं से character लेता है, इसलिए चेहरा कभी नहीं बदलता।
// Head functions: (0,0) = चेहरे का बीच. Body functions: वही origin, नीचे की तरफ पूरा शरीर।

const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const L=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const G=(inner,t='',f='paperS',e='')=>`<g ${t?`transform="${t}"`:''} ${e}><g ${f?`filter="url(#${f})"`:''}>${inner}</g></g>`;
const flip=s=>`<g transform="scale(-1,1)">${s}</g>`;
let uid=0;

const COL={hair:'#20120d',guddu:'#B9713A',gudduLit:'#D98F4C',meenu:'#C27C45',meenuLit:'#E09A58',dadi:'#A8683C',dadiLit:'#C98348',
  maa:'#C07A45',babuji:'#A9673A',vest:'#3C6E8F',shorts:'#7B5A34',frock:'#B3261E',white:'#E4DCCB',sari:'#E2D6BC',sariD:'#C9B994',border:'#8A2F22',gold:'#C07E2C',
  maaSari:'#3F6B4A',shirt:'#CDBB93',pant:'#4A3B30',shirtBig:'#44708F',gown:'#A9C2B4',daab:'#050409'};

const FILTERS=`
<filter id="paper" x="-15%" y="-15%" width="130%" height="135%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="w"/>
 <feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="9" result="n"/>
 <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.3 0 0 0 -0.7" result="dark"/>
 <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .93  0 0 0 0 .8  0 1.1 0 0 -0.62" result="lite"/>
 <feComposite in="dark" in2="d" operator="in" result="dk"/><feComposite in="lite" in2="d" operator="in" result="lt"/>
 <feMerge result="tex"><feMergeNode in="d"/><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge>
 <feDropShadow in="tex" dx="5" dy="9" stdDeviation="7" flood-color="#050308" flood-opacity=".6"/>
</filter>
<filter id="paperS" x="-15%" y="-15%" width="130%" height="135%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="w"/>
 <feDisplacementMap in="SourceGraphic" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="2" result="n"/>
 <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.2 0 0 0 -0.62" result="dark"/>
 <feComposite in="dark" in2="d" operator="in" result="dk"/>
 <feMerge result="tex"><feMergeNode in="d"/><feMergeNode in="dk"/></feMerge>
 <feDropShadow in="tex" dx="3" dy="5" stdDeviation="4" flood-color="#050308" flood-opacity=".45"/>
</filter>`;

// ---------- shared face: ex = normal | scared | cry | laugh | stern | happycry ----------
function face({dx=37,w=25,h=29,ir=12,ex='normal',lx=0,ly=2,skin,shade,brow=COL.hair,bw=7,by=-34,my=62}){
  let s='';const both=f=>f(-1)+f(1);
  const lid=(k)=>both(d=>{const a=(w+1.5)*Math.sqrt(1-k*k),yl=8-h*k,x=d*dx;return P(`M${x-a},${yl} A${w+1.5},${h+1.5} 0 0 1 ${x+a},${yl} Q${x},${yl-9} ${x-a},${yl}Z`,skin,`stroke="${skin}" stroke-width="2"`)+L(`M${x-a},${yl} Q${x},${yl-9} ${x+a},${yl}`,COL.hair,4)});
  const open=(hh=h)=>both(d=>E(d*dx,8,w,hh,'#F6E9CF')+C(d*dx+lx,8+ly,ir,'#1c0f0a')+C(d*dx+lx-4,4+ly,ir*.3,'#fff'));
  const worried=both(d=>L(`M${d*(dx+27)},${by+12} Q${d*(dx+9)},${by-2} ${d*(dx-17)},${by-10}`,brow,bw));
  const soft=both(d=>L(`M${d*(dx+23)},${by+3} Q${d*dx},${by-13} ${d*(dx-19)},${by-3}`,brow,bw));
  const tears=both(d=>P(`M${d*(dx-7)},26 L${d*(dx+7)},26 C${d*(dx+13)},46 ${d*(dx+13)},58 ${d*(dx+3)},66 C${d*(dx-8)},60 ${d*(dx-9)},44 ${d*(dx-7)},26Z`,'#A9D3E6','opacity=".9"')+C(d*(dx+4),56,3,'#fff'));
  const grin=P(`M-30,${my-10} Q0,${my-3} 30,${my-10} Q26,${my+24} 0,${my+25} Q-26,${my+24} -30,${my-10}Z`,'#4a1712')+P(`M-26,${my-8} Q0,${my-1} 26,${my-8} L23,${my+1} Q0,${my+7} -23,${my+1}Z`,'#FBF1DC')+E(0,my+17,13,6,'#C65B54');
  const arcs=both(d=>L(`M${d*dx-w},14 Q${d*dx},${-h*.75} ${d*dx+w},14`,COL.hair,7));
  if(ex==='normal') s=open(h*.94)+lid(.8)+soft+L(`M-15,${my-2} Q0,${my+10} 15,${my-2}`,'#6b2a18',5.5);
  if(ex==='scared') s=open()+worried+E(0,my+4,11,10,'#4a1712');
  if(ex==='cry') s=open(h*.85)+lid(.5)+worried+tears+P(`M-24,${my+15} Q0,${my-22} 24,${my+15} Q0,${my+5} -24,${my+15}Z`,'#4a1712');
  if(ex==='laugh') s=arcs+both(d=>L(`M${d*(dx+22)},${by-6} Q${d*dx},${by-22} ${d*(dx-18)},${by-10}`,brow,bw))+grin;
  if(ex==='happycry') s=arcs+worried+tears+grin;
  if(ex==='stern') s=open(h*.85)+lid(.5)+both(d=>L(`M${d*(dx+24)},${by-4} L${d*(dx-20)},${by+13}`,brow,bw+1))+L(`M-13,${my+4} Q0,${my-3} 13,${my+4}`,'#5b1d15',6);
  return s+L('M-5,36 Q1,43 8,36',shade,5);
}
const lit=(d,path,col)=>{const id='h'+(++uid);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${P(path,col,'opacity=".75"')}</g>`};
const litR='M30,-130 C70,-40 70,50 20,130 L130,130 L130,-130Z';

// ---------- गुड्डू ----------
const GH='M-92,0 C-96,-70 -50,-98 0,-98 C52,-98 96,-70 92,0 C90,56 48,96 0,98 C-48,96 -90,56 -92,0Z';
const GHAIR='M-98,-8 C-112,-84 -56,-128 4,-124 C64,-126 112,-80 97,-8 L82,-34 L70,-22 L56,-52 L36,-34 L18,-62 L-4,-38 L-26,-60 L-44,-34 L-62,-50 L-74,-22 L-86,-32Z';
const cowlick=P('M-8,-118 L4,-152 L16,-120Z',COL.hair)+P('M14,-118 L36,-146 L38,-112Z',COL.hair);
function guddu(o={}){return E(-92,14,17,24,'#a5622f')+E(92,14,17,24,'#d58a48')+P(GH,COL.guddu)+lit(GH,litR,COL.gudduLit)+cowlick+P(GHAIR,COL.hair)+face({skin:COL.guddu,shade:'#7d431d',...o})}
const SIDE='M-10,-98 C50,-100 84,-60 82,-20 C81,-8 86,2 97,18 C99,27 90,30 82,30 C85,38 82,43 78,46 C83,52 79,60 71,63 C69,82 48,98 8,98 C-60,98 -95,50 -94,0 C-94,-60 -60,-98 -10,-98Z';
const sideFace=(skin,ex)=>E(50,6,16,27,'#F6E9CF')+C(56,8,11,'#1c0f0a')+C(53,4,3.4,'#fff')+(ex==='scared'?L('M34,-46 Q54,-42 68,-28',COL.hair,7)+E(76,54,6,8,'#4a1712'):L('M32,-32 Q50,-46 68,-36',COL.hair,7)+L('M62,52 Q70,56 78,50','#6b2a18',5));
function gudduSide(ex='normal'){return P(SIDE,COL.guddu)+lit(SIDE,'M50,-120 C70,-40 60,50 40,110 L130,110 L130,-120Z',COL.gudduLit)+P('M-40,-116 L-34,-150 L-14,-120Z',COL.hair)+P('M-16,-118 L4,-146 L12,-114Z',COL.hair)+P('M88,-28 L68,-46 L60,-24 L42,-52 L26,-22 L10,-46 L-6,-12 L-30,8 C-30,36 -34,62 -50,82 C-112,50 -122,-68 -60,-110 C-6,-140 78,-126 88,-28Z',COL.hair)+E(-14,18,17,23,'#a5622f')+L('M-18,10 Q-6,16 -14,28','#7d431d',4)+sideFace(COL.guddu,ex)}
function gudduBody(){const s=COL.guddu;return L('M-27,285 L-29,370',s,30)+L('M27,285 L29,370',s,30)+E(-36,384,27,13,s)+E(36,384,27,13,s)+P('M-58,232 H58 L66,314 H8 L0,276 L-8,314 H-66Z',COL.shorts)+
  L('M-54,136 C-82,170 -84,210 -76,246',s,27)+C(-75,254,16,s)+L('M54,136 C82,170 84,210 76,246',s,27)+C(75,254,16,s)+
  P('M-24,78 H24 V118 Q0,142 -24,118Z','#A5622F')+P('M-52,104 L-28,100 C-24,128 24,128 28,100 L52,104 L64,150 L60,248 H-60 L-64,150Z',COL.vest)+L('M-28,102 C-24,130 24,130 28,102','#28506b',5)+L('M-56,238 H56','#28506b',4)}

// ---------- मीनू ----------
const MH='M-84,0 C-88,-66 -46,-92 0,-92 C46,-92 88,-66 84,0 C80,58 40,100 0,102 C-40,100 -80,58 -84,0Z';
const braid=x=>[0,1,2,3].map(i=>E(x+(i%2?5:-5),74+i*34,21,23,i%2?'#2c1811':COL.hair)).join('')+P(`M${x-26},208 L${x},196 L${x+26},208 L${x+18},232 L${x},214 L${x-18},232Z`,'#C4281F')+P(`M${x-9},214 L${x+9},214 L${x+4},252 L${x-6},250Z`,COL.hair);
function meenu(o={}){return P('M-100,30 C-122,-80 -62,-128 0,-126 C62,-128 122,-80 100,30 C104,70 80,86 70,60 L-70,60 C-80,86 -104,70 -100,30Z',COL.hair)+(o.braids===false?'':braid(-96)+braid(96))+P(MH,COL.meenu)+lit(MH,litR,COL.meenuLit)+
  P('M0,-104 C-10,-70 -48,-52 -90,-8 C-104,-70 -60,-122 0,-112Z',COL.hair)+P('M0,-104 C10,-70 48,-52 90,-8 C104,-70 60,-122 0,-112Z',COL.hair)+L('M0,-122 L0,-92','#8a5530',4)+
  face({dx:34,w:24,h:28,ir:11.5,bw:6,by:-32,my:64,skin:COL.meenu,shade:'#8a4a22',...o})+C(0,-58,4.5,'#1c0f0a')}
function meenuSide(ex='normal'){return braid(-78)+P(SIDE,COL.meenu)+lit(SIDE,'M50,-120 C70,-40 60,50 40,110 L130,110 L130,-120Z',COL.meenuLit)+P('M78,-54 C44,-46 10,-32 -4,8 C-8,50 -34,74 -68,72 C-118,40 -120,-72 -60,-112 C-8,-138 66,-122 78,-54Z',COL.hair)+E(-10,20,15,21,'#a5622f')+C(-8,44,5,'#E3B04B')+sideFace(COL.meenu,ex)}
function meenuBody(){const s=COL.meenu;return L('M-26,310 L-27,396',s,27)+L('M26,310 L27,396',s,27)+E(-34,410,26,12,s)+E(34,410,26,12,s)+
  L('M-62,140 C-88,180 -90,220 -82,258',s,24)+C(-81,266,15,s)+L('M62,140 C88,180 90,220 82,258',s,24)+C(81,266,15,s)+P('M-22,80 H22 V114 Q0,136 -22,114Z','#A8683C')+
  P('M-46,106 Q0,136 46,106 L60,150 L50,216 L98,330 Q0,354 -98,330 L-50,216 L-60,150Z',COL.frock)+E(-60,132,27,25,COL.frock)+E(60,132,27,25,COL.frock)+L('M-50,216 Q0,228 50,216','#7d1812',7)+L('M-90,318 Q0,340 90,318','#E3B04B',5)+L('M-42,240 L-60,318 M0,232 V332 M42,240 L60,318','#8f1d16',4)}

// ---------- दादी: mode = teeth | gum | laugh | love | worry | sleep | tear | fakecalm | fake | old ----------
const DH='M-78,-6 C-82,-66 -44,-96 0,-96 C44,-96 82,-66 78,-6 C76,40 54,76 36,94 C18,108 -18,108 -36,94 C-54,76 -76,40 -78,-6Z';
function dadi(mode='teeth'){
  const fake=mode.startsWith('fake'),old=mode==='old',shut=mode==='sleep'||mode==='tear';
  const skin=fake?'#8F7567':old?'#B4835F':COL.dadi, light=fake?'#A48D80':old?'#CDA07C':COL.dadiLit, line=fake?'#5e4a42':'#7a4426', white=fake?'#C9CCCB':COL.white, strand=fake?'#9aa09f':'#b9af9d';
  const both=f=>f(-1)+f(1);
  let s='';
  if(shut||old) s+=P('M-92,30 C-124,-60 -84,-128 0,-126 C84,-128 124,-60 92,30 C118,66 112,112 74,132 C86,104 80,84 66,66 L-66,66 C-80,84 -86,104 -74,132 C-112,112 -118,66 -92,30Z',white)+both(d=>L(`M${d*96},-30 C${d*112},10 ${d*104},60 ${d*92},104`,strand,4));
  else s+=E(0,-122,36,26,white)+L('M-24,-126 Q0,-140 24,-126 M-28,-116 Q0,-128 28,-116',strand,4)+P('M-90,10 C-106,-80 -50,-122 0,-118 C50,-122 106,-80 90,10 C84,26 74,20 70,4 L-70,4 C-74,20 -84,26 -90,10Z',white);
  s+=both(d=>E(d*79,14,12,20,skin)+C(d*81,38,6,'#E3B04B'));
  s+=P(DH,skin)+lit(DH,litR,light);
  s+=both(d=>P(`M0,-102 C${d*12},-70 ${d*46},-52 ${d*82},-4 C${d*98},-66 ${d*54},-116 0,-110Z`,white)+L(`M${d*8},-100 C${d*30},-78 ${d*58},-60 ${d*78},-24 M${d*24},-106 C${d*52},-94 ${d*76},-70 ${d*84},-40`,strand,3.5));
  if(!fake) s+=L('M-26,-46 Q0,-54 26,-46 M-20,-34 Q0,-41 20,-34',line,3)+both(d=>L(`M${d*54},4 L${d*68},-3 M${d*55},12 L${d*70},13`,line,3));
  s+=both(d=>L(`M${d*17},38 Q${d*34},50 ${d*31},70`,line,3.5));
  if(old) s+=both(d=>P(`M${d*62},30 C${d*46},38 ${d*44},60 ${d*52},76 C${d*64},60 ${d*70},44 ${d*62},30Z`,'#8d5f42','opacity=".45"')+L(`M${d*22},24 Q${d*34},30 ${d*46},24 M${d*40},36 Q${d*50},48 ${d*46},62`,line,3));
  // eyes
  const eye=(w,h,ir,lx,ly)=>both(d=>E(d*32,6,w,h,'#F3E7D0')+C(d*32+lx,6+ly,ir,'#24140d')+C(d*32+lx-3,3+ly,2.6,'#fff'));
  const lid=(w,h,k)=>both(d=>{const a=(w+1.5)*Math.sqrt(1-k*k),y=6-h*k;return P(`M${d*32-a},${y} A${w+1.5},${h+1.5} 0 0 1 ${d*32+a},${y}Z`,skin,`stroke="${skin}" stroke-width="2"`)+L(`M${d*32-a-3},${y+1} Q${d*32},${y-9} ${d*32+a+3},${y+1}`,'#3a1c10',4)});
  const under=both(d=>L(`M${d*20},24 Q${d*32},31 ${d*45},23`,line,3));
  const brow=(a,b)=>both(d=>L(`M${d*50},${a} Q${d*34},${Math.min(a,b)-8} ${d*17},${b}`,fake?'#b9bdbc':'#D9D0BF',6));
  if(shut) s+=both(d=>P(`M${d*14},4 Q${d*32},-14 ${d*50},4 Q${d*32},18 ${d*14},4Z`,light,'opacity=".45"')+L(`M${d*14},5 Q${d*32},19 ${d*50},5`,'#3a1c10',5))+under+brow(-20,-22);
  if(mode==='tear') s+=L('M49,8 C58,12 64,20 67,34','#9CCBE2',5)+P('M66,28 C72,40 78,46 77,55 A9.5,9.5 0 0 1 58,55 C58,46 64,40 66,28Z','#A9D3E6')+C(64,55,2.8,'#fff');
  if(mode==='teeth') s+=eye(18,16,10.5,0,1)+lid(18,16,.7)+under+brow(-15,-30);
  if(mode==='laugh') s+=both(d=>L(`M${d*16},12 Q${d*32},-10 ${d*50},10`,'#3a1c10',5.5))+under+brow(-20,-32);
  if(mode==='love') s+=eye(18,14,10.5,0,1)+lid(18,14,.6)+under+brow(-14,-30);
  if(mode==='gum') s+=eye(18,17,10,0,1)+lid(18,17,.78)+under+brow(-15,-30);
  if(mode==='worry') s+=eye(18,19,8.5,4,-5)+lid(18,19,.7)+under+brow(-16,-32);
  if(old) s+=eye(16,14,8.5,0,1)+lid(16,14,.55)+under+brow(-13,-28);
  if(mode==='fake') s+=eye(20,22,6.5,0,0)+brow(-28,-28);
  if(mode==='fakecalm') s+=eye(17,18,6.5,0,0)+brow(-24,-24);
  // nose + pin
  s+=L('M-6,0 C-9,18 -18,32 -10,40 Q0,47 10,40 C18,32 9,18 6,0',line,4)+C(-14,36,4.6,'#F0C45A');
  // mouth
  const pucker=L('M-19,60 L-15,66 M-8,56 L-6,63 M8,56 L6,63 M19,60 L15,66 M-16,86 L-12,80 M16,86 L12,80',line,3)+L('M-15,97 Q0,90 15,97',line,3);
  if(mode==='teeth') s+=P('M-31,56 Q0,71 31,56 Q25,87 0,89 Q-25,87 -31,56Z','#4a1712')+P('M-28,59 Q0,73 28,59 L23,72 Q0,83 -23,72Z','#FFF6E2')+L('M-14,67 V76 M0,70 V79 M14,67 V76','#d8c8a4',2);
  if(mode==='gum') s+=P('M-20,68 Q0,60 20,68 Q15,86 0,87 Q-15,86 -20,68Z','#4a1712')+P('M-15,68 Q0,62 15,68 Q8,74 0,74 Q-8,74 -15,68Z','#D07A72')+pucker;
  if(mode==='laugh') s+=P('M-27,60 Q0,68 27,60 Q22,91 0,92 Q-22,91 -27,60Z','#4a1712')+P('M-22,62 Q0,69 22,62 Q12,73 0,73 Q-12,73 -22,62Z','#D07A72')+E(0,85,11,5,'#C65B54');
  if(mode==='love') s+=L('M-23,64 Q0,84 23,64','#4d2114',5)+L('M-15,97 Q0,91 15,97',line,3);
  if(mode==='worry') s+=E(0,74,12,8,'#4a1712')+P('M-9,70 Q0,65 9,70 Q0,74 -9,70Z','#D07A72')+pucker;
  if(shut) s+=L('M-19,73 Q0,74 19,73','#4d2114',5)+pucker;
  if(old) s+=L('M-20,68 Q0,82 20,68','#5b2a18',5)+pucker;
  if(mode==='fakecalm') s+=L('M-27,66 Q0,86 27,66','#2c1512',5.5);
  if(mode==='fake') s+=L('M-49,54 Q0,100 49,54','#2c1512',6)+both(d=>L(`M${d*49},54 Q${d*56},48 ${d*53},40`,'#2c1512',4.5));
  return s;
}
function dadiSide(){return P('M-20,-100 C30,-105 62,-75 66,-40 C70,-22 62,-8 72,2 L100,30 C103,40 90,45 77,44 C78,50 74,52 71,54 C78,58 77,63 68,64 C77,68 77,75 66,79 C64,85 72,90 74,97 C78,110 66,119 50,117 C30,116 14,108 2,98 L-2,170 L-78,170 L-74,60 C-104,30 -108,-70 -20,-100Z',COL.dadi)+
  P('M66,-40 C70,-22 62,-8 72,2 L100,30 C103,40 90,45 77,44 C60,40 52,10 50,-20 C48,-50 40,-80 10,-101 C44,-96 62,-72 66,-40Z','#D08B50','opacity=".8"')+
  P('M-22,-106 C24,-114 54,-90 58,-64 C24,-72 0,-52 -10,-14 C-14,14 -28,40 -56,62 C-112,40 -126,-84 -22,-106Z',COL.white)+L('M30,-92 C0,-84 -24,-60 -34,-10 M4,-102 C-34,-90 -60,-50 -60,10 M-30,-102 C-70,-80 -86,-30 -78,30','#b9af9d',4)+
  E(-8,20,13,20,'#8f552e')+C(-6,44,6,'#E3B04B')+L('M26,-10 Q42,2 60,-6','#3a1c10',6)+L('M30,2 Q42,10 56,4','#80492a',3)+L('M24,-34 Q42,-44 60,-34','#cfc6b6',6)+L('M68,64 L48,66','#5b2a18',5)+C(82,36,5,'#F0C45A')+
  L('M46,40 Q34,58 44,82 M30,36 Q18,58 28,86 M20,-54 Q40,-62 56,-54 M18,-66 Q36,-76 50,-68','#80492a',3.2)}
function dadiBody({stick=true,fake=false}={}){const s=fake?'#8F7567':COL.dadi;return (stick?L('M104,190 L112,448','#5a3a1e',12):'')+E(-32,440,26,11,s)+E(32,440,26,11,s)+
  L('M-52,140 C-78,180 -80,214 -66,246',s,21)+C(-64,252,13,s)+P('M-20,58 H20 V118 Q0,134 -20,118Z',fake?'#7d6558':'#8f552e')+
  P('M-38,104 Q0,126 38,104 L66,130 L62,250 L84,432 Q0,450 -84,432 L-62,250 L-66,130Z',COL.sari)+P('M-40,103 L-68,130 L-56,232 L66,300 L64,240 L-4,118Z',COL.sariD)+
  L('M-4,118 L64,240','#8A2F22',8)+L('M-13,124 L60,254',COL.gold,3)+L('M-82,424 Q0,442 82,424',COL.border,9)+L('M-80,412 Q0,430 80,412',COL.gold,3)+L('M-30,300 L-42,408 M4,310 V414 M36,304 L46,408','#a8966f',4)+
  L('M54,140 C84,166 100,178 104,198',s,21)+C(105,200,14,s)}
function gownBody(){return P('M-20,84 H20 V118 Q0,134 -20,118Z','#96683f')+P('M-40,104 Q0,130 40,104 L78,134 L90,260 H-90 L-78,134Z',COL.gown)+L('M-40,106 Q0,132 40,106','#7f9c8c',5)+L('M0,122 V256','#8fae9e',3)}

// ---------- बड़े लोग ----------
const AH='M-84,-6 C-88,-70 -48,-98 0,-98 C48,-98 88,-70 84,-6 C84,50 58,108 0,112 C-58,108 -84,50 -84,-6Z';
function badaGuddu(o={}){return E(-85,14,14,22,'#a5622f')+E(85,14,14,22,'#d58a48')+P(AH,COL.guddu)+lit(AH,litR,COL.gudduLit)+
  P('M-80,30 C-74,74 -50,110 0,113 C50,110 74,74 80,30 C70,54 56,60 34,54 Q0,44 -34,54 C-56,60 -70,54 -80,30Z',COL.hair,'opacity=".27"')+cowlick+P(GHAIR,COL.hair,'transform="scale(.93,.98)"')+
  face({dx:34,w:21,h:22,ir:10.5,by:-26,my:68,skin:COL.guddu,shade:'#7d431d',...o})}
function babuji(o={}){return E(-85,14,14,22,'#8f552e')+E(85,14,14,22,'#c07a42')+P(AH,COL.babuji)+lit(AH,litR,'#C6824A')+P('M-90,-2 C-104,-84 -50,-122 6,-120 C64,-122 104,-78 90,-2 L79,-30 C70,-62 44,-70 14,-56 C-20,-44 -62,-56 -78,-30Z',COL.hair)+
  face({dx:33,w:19,h:19,ir:9.5,by:-24,my:74,skin:COL.babuji,shade:'#743f1f',...o})+P('M0,50 C-14,42 -36,48 -42,64 C-28,62 -12,64 0,60 C12,64 28,62 42,64 C36,48 14,42 0,50Z',COL.hair)}
function maa(o={}){return E(0,-112,46,34,COL.hair)+P('M-92,24 C-112,-78 -58,-124 0,-122 C58,-124 112,-78 92,24 C88,44 78,40 74,20 L-74,20 C-78,40 -88,44 -92,24Z',COL.hair)+P(MH,COL.maa,'transform="scale(.95,1)"')+`<g transform="scale(.95,1)">${lit(MH,litR,'#DA9656')}</g>`+
  P('M0,-104 C-10,-72 -46,-54 -86,-8 C-100,-70 -58,-120 0,-112Z',COL.hair)+P('M0,-104 C10,-72 46,-54 86,-8 C100,-70 58,-120 0,-112Z',COL.hair)+L('M0,-116 L0,-90','#C4281F',6)+
  face({dx:32,w:20,h:20,ir:10,bw:5,by:-26,my:66,skin:COL.maa,shade:'#8a4a22',...o})+C(0,-44,7,'#C4281F')+C(-80,40,6,'#E3B04B')+C(80,40,6,'#E3B04B')}
function manBody(shirt,pant,check){const id='s'+(++uid),sh='M-46,96 L-90,122 L-94,304 H94 L90,122 L46,96 Q0,122 -46,96Z';return skin=>E(-44,560,38,15,'#2a1a10')+E(44,560,38,15,'#2a1a10')+P('M-74,292 H74 L78,552 H12 L0,350 L-12,552 H-78Z',pant)+
  L('M-86,142 C-112,190 -114,240 -106,286',skin,28)+C(-105,296,17,skin)+L('M86,142 C112,190 114,240 106,286',skin,28)+C(105,296,17,skin)+P('M-26,60 H26 V124 Q0,146 -26,124Z',skin)+
  P(sh,shirt)+(check?`<clipPath id="${id}"><path d="${sh}"/></clipPath><g clip-path="url(#${id})">${L([-70,-42,-14,14,42,70].map(x=>`M${x},90 V310`).join(' ')+[140,172,204,236,268,300].map(y=>`M-100,${y} H100`).join(' '),'#8b6b3f',3,'opacity=".6"')}</g>`:'')+
  L('M-84,132 C-108,160 -112,186 -112,214',shirt,38)+L('M84,132 C108,160 112,186 112,214',shirt,38)+L('M0,122 V300','#00000055',3)+P('M-46,96 L-26,92 L0,128 L-22,140Z',shirt,'stroke="#00000055" stroke-width="3"')+P('M46,96 L26,92 L0,128 L22,140Z',shirt,'stroke="#00000055" stroke-width="3"')}
function maaBody(){const s=COL.maa;return E(-34,528,30,12,s)+E(34,528,30,12,s)+L('M-66,142 C-94,190 -96,232 -80,274',s,24)+C(-78,282,15,s)+L('M66,142 C94,190 96,232 80,274',s,24)+C(78,282,15,s)+E(-64,140,24,30,'#8A2F22')+E(64,140,24,30,'#8A2F22')+P('M-22,56 H22 V118 Q0,138 -22,118Z','#9d5f33')+
  P('M-44,106 Q0,130 44,106 L70,136 L62,262 L94,520 Q0,540 -94,520 L-62,262 L-70,136Z',COL.maaSari)+P('M-46,105 L-72,136 L-60,250 L70,330 L68,262 L-4,122Z','#2F5239')+L('M-4,122 L68,262','#E3B04B',8)+L('M-91,508 Q0,528 91,508','#E3B04B',9)+L('M-34,330 L-48,496 M6,344 V502 M42,334 L54,496','#2F5239',4)}

// ---------- दाब: कभी चेहरा नहीं ----------
const D=COL.daab;
function daabCrouch(){return E(16,10,56,84,D,'transform="rotate(16)"')+L('M2,76 L-10,150',D,34)+P('M-120,250 C-130,170 -70,134 -10,132 C56,134 116,170 108,250 L90,372 H-100Z',D)+
  L('M-70,350 L-132,238 L-98,404',D,46)+L('M62,350 L124,238 L92,404',D,46)+E(-104,414,44,15,D)+E(98,414,44,15,D)+L('M-100,190 C-150,260 -44,330 -34,410',D,24)+L('M92,190 C142,260 38,330 26,410',D,24)+
  L('M-34,404 l-20,30 M-34,404 l-6,36 M-34,404 l8,36 M26,404 l-8,36 M26,404 l6,36 M26,404 l20,30',D,8)}
function daabLean(){return P('M36,-132 C90,-128 118,-78 104,-14 C92,42 56,78 24,84 C16,120 20,152 50,170 C170,176 276,220 330,340 C370,440 380,560 390,680 H-390 C-380,560 -370,440 -330,340 C-276,220 -160,184 -50,170 C-26,150 -24,110 -32,66 C-52,38 -56,-10 -46,-56 C-34,-104 -4,-134 36,-132Z',D)}
