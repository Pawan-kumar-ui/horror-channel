// Paas ke haath, video 3. haath.js, mutthi.js, naye.js, cheezein.js ke baad. Raakh jaisa safed haath: SKN.mun (neeche.js)
const AAST={guddu:()=>lambiAasteen(SWG,'bun','#7d2a1e'),meenu:()=>lambiAasteen(LAAL,'twl','#4b0c12'),dadi:()=>lambiAasteen(BHURI,'twl','#7d2a1e')};
const raakhKan=(n,f,a=.4,b=.95)=>[...Array(n)].map(()=>{const [x,y]=f();return C(x,y,rr(.8,2.6),pick(['#eef1f2','#b9c0c6','#8a9299','#ffffff'],rnd()),`opacity="${rr(a,b).toFixed(2)}"`)}).join('');
// Guddu ki pakad: baazu upar daayin se. (0,0) = pakdi hui kalai
const pakadG=()=>HaathN.pakad('g',{to:[300,-430]})+`<g transform="translate(214,-308) rotate(-55)">`+cloth3('M-60,-78 C80,-92 420,-96 620,-92 L620,92 C420,100 80,92 -60,80 C-76,40 -76,-40 -60,-78Z',SWG,[[40,-70,60,0,40,74,16],[220,-76,240,0,220,80,16]],[90,200,310,420].map((x,i)=>R(x,-130,i%2?46:16,260,i%2?'#E6D3A6':'#7d2a1e','opacity=".85"')).join('')+kp('bun'),-60,620,'oon',R(-74,-84,34,170,'#7d2a1e','rx="12" opacity=".95"'))+`</g>`;
// baayin se aata haath jiski kalai pakdi hai. kiska = 'm' (asli Meenu, bada) | 'mun' (nanha, raakh jaisa)
const haathM=()=>TR(150,0,1.22,HaathN.badhta('m'))+TR(28,0,1.1,AAST.meenu());
const haathMun=()=>{const id='hm'+(++uid);return `<defs><linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="-70" y1="0" x2="10" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="-600" y="-300" width="1200" height="600"><rect x="-600" y="-300" width="1200" height="600" fill="url(#${id}g)"/></mask></defs><g mask="url(#${id})">`+TR(92,0,.6,HaathN.badhta('mun',{curl:.25}))+raakhKan(150,()=>[rr(-120,120),rr(-26,28)],.2,.6)+raakhKan(70,()=>[rr(100,170),rr(-26,22)],.2,.6)+'</g>'};
// mutthi khulti hui: 0 band, 1 aadhi, 2 khuli; hatheli par raakh
const mutthiKhul=i=>(i?reachBig3('g',{palm:true,curl:i===1?26:6}):mutthi3('g'))+AAST.guddu();
const hatheliRaakh=()=>BL(P('M-52,18 C-40,-8 -6,-26 26,-22 C58,-18 82,2 78,24 C50,42 -30,42 -52,18Z','#a7adb2')+P('M-34,12 C-20,-8 6,-16 26,-14 C46,-12 60,2 58,14 C30,24 -14,24 -34,12Z','#dfe3e5'),'b2')+raakhKan(320,()=>{const a=rnd()*6.28,q=Math.sqrt(rnd());return [14+Math.cos(a)*q*78,8+Math.sin(a)*q*32]});
// Dadi ki mutthi upar se, raakh girti hui (dhaar scene mein)
const mutthiDadi=()=>`<g transform="rotate(58)">${mutthi3('d')+AAST.dadi()}</g>`;
// Dadi ke dono haath raakh samet-te hue. d = -1 baayan, 1 daayan
const haathSamet=d=>`<g transform="scale(${d},1)">${wrapBig3('d',{to:[210,-420],w:84,len:[84,94,90,72]})}<g transform="translate(150,-330) rotate(-62)">${cloth3('M-40,-74 C120,-90 420,-96 620,-92 L620,92 C420,100 120,90 -40,76Z',BHURI,[[60,-70,80,0,60,74,16],[240,-76,260,0,240,80,16]],BT.d()+kp('twl'),-40,620,'oon',R(-52,-80,28,162,'#7d2a1e','rx="10"'))}</g></g>`;
const raakhDher=()=>BL(E(0,24,330,46,'#3a3d42','opacity=".6"'),'b8')+BL(P('M-300,26 C-220,-20 -120,-58 0,-62 C120,-58 230,-16 300,26 C180,58 -180,58 -300,26Z','#8f959a')+P('M-210,8 C-130,-34 -60,-48 0,-50 C80,-46 160,-22 214,8 C110,30 -110,30 -210,8Z','#cdd1d4'),'b2')+raakhKan(900,()=>{const a=rnd()*6.28,q=Math.sqrt(rnd());return [Math.cos(a)*q*310,6+Math.sin(a)*q*44-(1-q)*34]});
