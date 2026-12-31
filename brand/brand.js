// Scary Gungun: logo #l1 #l2 #l3 (800x800, YouTube ise gol kaatta hai), banner #b1 #b2 (2560x1440), chehra #chehra.
// Banner mein zaroori cheez sirf beech ki patti mein: x 507 se 2053, y 508 se 931. Computer par poori chaudai par sirf yahi oonchai dikhti hai, TV par poora.
const W0=location.hash.slice(1)||'l1';
// ---------- naam: kaagaz se kate akshar (apni banawat, koi font nahi). U ke andar aankhein ----------
const AK={S:[100,'M96,8 L16,0 L0,26 L4,76 L60,86 L62,108 L6,102 L0,134 L84,140 L100,112 L96,62 L40,52 L40,34 L92,40Z'],C:[98,'M96,6 L22,0 L0,24 L2,116 L22,140 L94,136 L98,100 L38,106 L36,36 L94,42Z'],A:[106,'M34,0 L74,3 L108,140 L70,138 L65,113 L41,113 L35,140 L-3,137Z M53,44 L46,86 L61,86Z'],
 R:[102,'M0,3 L72,0 L96,20 L94,64 L77,80 L102,137 L63,140 L43,91 L36,91 L37,140 L0,137Z M36,30 L60,32 L59,60 L36,62Z'],Y:[108,'M-2,2 L36,0 L53,46 L72,2 L110,0 L72,84 L71,140 L34,137 L35,84Z'],G:[102,'M96,6 L22,0 L0,24 L2,116 L22,140 L99,137 L102,64 L54,66 L55,92 L66,92 L66,108 L38,108 L36,36 L94,42Z'],
 U:[132,'M0,2 L34,0 L37,100 L96,102 L98,2 L132,0 L130,116 L110,140 L20,138 L2,116Z'],N:[104,'M0,2 L34,0 L67,66 L66,2 L103,0 L104,138 L70,140 L36,74 L37,140 L0,137Z']};
const JH=[-3,2.2,-1.5,3,-2.4,1.8,-2,2.6,-1.4,2.2],UT=[0,6,-4,3,-5,4,-3,5,-6,2];
function naam(t,x,y,s,{c='#ffdf1f',a2='#c98a00',aankh:ak=true}={}){let o='',cx=0;[...t].forEach((ch,i)=>{const [w,d]=AK[ch],id='nk'+(++uid);
 o+=`<g transform="translate(${cx},${UT[i%10]}) rotate(${JH[i%10]} ${w/2} 70)">`+`<path d="${d}" fill="#07050c" stroke="#07050c" stroke-width="20" stroke-linejoin="round" transform="translate(3,6)"/>`+
 (ch==='U'&&ak?`<path d="M20,20 L112,20 L112,120 L20,120Z" fill="#07050c"/>`+`<g filter="url(#neon)">`+E(67,64,22,17,'#c9fbff')+`</g>`+C(68,65,10,'#0a5a78')+C(68,65,5,'#01080c')+C(64,60,2.6,'#fff'):'')+
 `<path d="${d}" fill="${a2}" fill-rule="evenodd" transform="translate(2,5)"/><path id="${id}" d="${d}" fill="${c}" fill-rule="evenodd"/>`+L(d.split('Z')[0],'#fff',1.6,'opacity=".35" transform="translate(-1,-1.4)"')+`</g>`;cx+=w+13});
 return `<g transform="translate(${x},${y}) scale(${s})">${o}</g>`}
const naamW=t=>[...t].reduce((a,c)=>a+AK[c][0]+13,-13);
// sur ka nishaan (gungunahat)
const sur=(x,y,s,c='#8cf3ff',r=0,o=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})" opacity="${o}" filter="url(#neon)">`+E(0,0,13,9.5,c,'transform="rotate(-22)"')+P('M8,-3 L12,-5 L12,-62 C18,-46 38,-46 34,-22 C32,-34 20,-36 12,-38Z',c)+`</g>`;
const bg=(w,h,cx,cy,r,st)=>{const i='bb'+(++uid);return rg(i,cx,cy,r,st)+R(0,0,w,h,`url(#${i})`)};
const mul=(w,h,cx,cy,r,st,m='multiply')=>{const i='bm'+(++uid);return rg(i,cx,cy,r,st)+R(0,0,w,h,`url(#${i})`,`style="mix-blend-mode:${m}"`)};
const TR2=(x,y,s,i,r=0)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${i}</g>`;

// ---------- logo 1: chehra, ek aankh pyaari, ek aankh baalon ke peeche neeli ----------
const logo1=()=>bg(800,800,560,330,620,[[0,'#ff9a34'],[.42,'#c2461a'],[1,'#3a0d18']])+TR2(398,424,2.8,gungun({}));
// ---------- logo 2: sur ka nishaan, jiska gol hissa aankh hai aur jhanda baal ----------
const logo2=()=>{const N='#0b0710';return bg(800,800,400,380,560,[[0,'#ffcf33'],[.6,'#f7a51c'],[1,'#c9620e']])+
 `<g transform="translate(6,12)" opacity=".35" filter="url(#b8)">`+E(318,540,176,136,N,'transform="rotate(-16 318 540)"')+R(440,120,44,420,N)+`</g>`+
 parda([[446,96],[520,250],[700,220],[640,520]],[[484,92],[640,170],[760,300],[560,600]],13,{seed:9,jag:70,fill:N,line:'#7a4a2e',lo:.6})+
 P('M440,96 L486,90 L484,560 L440,560Z',N)+E(318,540,180,140,N,'transform="rotate(-16 318 540)"')+
 `<g transform="translate(312,544) rotate(-10) scale(4.7)">${eye3(0,0,1,{lx:3,ly:0,ir:14.5,lashes:0}).replaceAll('url(#iris3)','url(#irisC)').replaceAll('#8E5228','#0b0710').replaceAll('#4f2710','#0b0710')}</g>`};
// ---------- logo 3: purane darwaze ke peeche se jhaankti Gungun ----------
const darwaza=(x,w)=>{const D=`M${x},-20 H${x+w} V820 H${x}Z`;return BL(P(D,'#5b3318')+CL(D,[0,1,2,3].map(i=>R(x+i*w/4,-20,w/4-5,860,['#6b3d1d','#5f3519','#744321','#693a1b'][i])+[0,1,2,3].map(k=>L(`M${x+i*w/4+12+k*20},-20 C${x+i*w/4+22+k*18},240 ${x+i*w/4+4+k*22},520 ${x+i*w/4+16+k*19},820`,'#3b1e0c',2.4,'opacity=".6"')).join('')).join('')+[150,640].map(y=>R(x-10,y,w+20,64,'#2b2a30')+R(x-10,y,w+20,6,'#77737c')+[.15,.5,.85].map(f=>C(x+w*f,y+33,12,'#8b8791')+C(x+w*f+3,y+30,5,'#d9d3cf')).join('')).join('')+R(x+w-14,-20,14,860,'#a56a35')),'layer')};
const logo3=()=>bg(800,800,600,360,560,[[0,'#2c6f8f'],[.5,'#123349'],[1,'#050912']])+TR2(432,424,2.62,gungun({hide:false,lx:-3,muskaan:1.15}),8)+
 mul(800,800,560,380,560,[[0,'#ffffff'],[.6,'#c9d3ee'],[1,'#59628c']])+darwaza(-60,372)+mul(800,800,520,420,600,[[0,'#ffffff'],[.7,'#ffffff'],[1,'#33304a']])+
 `<g transform="translate(320,512) scale(2.15)">${grip3(-1,['#8a5a38','#a06a42','#b27a4d','#96623d'])}</g>`;

// ---------- banner ----------
const X0=507,X1=2053,Y0=508,Y1=931,TAG='गाँव की डरावनी कहानियाँ';
const tag=(x,y,s,t,c='#fff')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="#07050c" stroke="#07050c" stroke-width="${s*.24}" stroke-linejoin="round">${t}</text><text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const aangan=()=>`<g transform="scale(1.3334)">${yard3({time:'grey'})}</g>`;
// dono banner ka likha hua hissa ek jaisa: do line naam + chhoti line
const likha=(x,c1,a1)=>naam('SCARY',x,518,1.08,{c:c1,a2:a1})+naam('GUNGUN',x,678,1.08,{})+tag(x+4,916,56,TAG)+sur(x+690,640,1.15,'#8cf3ff',-6)+sur(x+762,596,.72,'#8cf3ff',10,.85)+sur(x+805,556,.45,'#8cf3ff',-4,.6);
// #b1: raat ka aangan, jhoole par Gungun
function banner1(){return `<g transform="translate(-150,-130) scale(1.12)">${aangan()}</g>`+mul(2560,1440,800,760,1750,[[0,'#cfdcff'],[.3,'#6a82c6'],[.7,'#2b3a72'],[1,'#141b40']])+mul(2560,1440,1690,190,330,[[0,'#a9c8ff',.75],[.35,'#7ea2e6',.3],[1,'#5f86d8',0]],'screen')+C(1690,190,88,'#f4f0d8')+C(1662,170,15,'#ddd6b8')+C(1716,218,23,'#ddd6b8')+
 mul(2560,1440,790,730,620,[[0,'#ffb45a',.5],[.5,'#ff8a2a',.16],[1,'#ff8a2a',0]],'screen')+TR2(790,598,.67,gungunJhoola({rassi:1000}),3)+TR2(980*.13,717*.13,.87,likha(990,'#ff3a26','#8c0f0a'))}
// #b2: paas se chehra, uske baal hawa mein sur ki paanch lakeerein ban jaate hain
function banner2(){const sw=i=>{const y=600+i*62,k=(i-2)*26;return `M800,${560+i*45} C1000,${y-130+k} 1330,${y+150} 1700,${y+20} C2060,${y-110} 2300,${y+70} 2700,${y-40+k}`};
 return bg(2560,1440,800,640,1700,[[0,'#d8451c'],[.32,'#93201d'],[.7,'#4a0d1c'],[1,'#1f0712']])+BL([0,1,2,3,4].map(i=>L(sw(i),'#0b0912',15)).join('')+[0,1,2,3,4].map(i=>L(sw(i),'#6d4a48',2,'opacity=".6" transform="translate(0,-3)"')).join(''),'layer')+
 sur(2190,640,1.7,'#8cf3ff',6)+sur(2380,760,1.35,'#8cf3ff',-8,.85)+sur(2130,860,1.1,'#8cf3ff',10,.8)+sur(250,700,1.6,'#8cf3ff',-8,.7)+TR2(745,768,1.98,gungun({}),-3)+likha(1090,'#ffffff','#9c9390')}
const SV={l1:[800,800,logo1],l2:[800,800,logo2],l3:[800,800,logo3],b1:[2560,1440,banner1],b2:[2560,1440,banner2],chehra:[1920,1080,()=>R(0,0,1920,1080,'#4a4f6a')+TR2(430,420,2.4,gungun({}))+TR2(1040,420,2.4,gungun({hide:false}))+TR2(1600,380,1.3,gungunJhoola({}))]};
const [SW,SH,fn]=SV[W0];document.getElementById('stage').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}"><defs>${DEFS3}${SK_G}${SK_D}${SK_X}${BGDEFS}${GG_DEFS}</defs>${fn()}${R(0,0,SW,SH,'#000','filter="url(#grainAll)" opacity=".1"')}</svg>`;
