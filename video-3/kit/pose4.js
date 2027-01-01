// Scene 9, 10, 11 ke naye pose: kohre wali Munni, naav mein Meenu, god, Dadi ki peeth, rassi, paani mein khade log. haath3.js ke baad.
// ================= MUNNI, KOHRE WALI =================
// Wahi ladki jo Scene 5 mein raakh se bani thi (munni.js ke wahi baal aur chehre ka dhaancha), yahan kohre ke rang mein. Aankhen band, sirf 11.13 mein khulti hain.
SKN.mk=['#8294a1','#ccd8df','#f8fbfc'];TONE.mk=['#93a4b0','#ccd8df','#eef4f6','#b9c7d0'];
const KOHRA_R=['#53656f','#8b9ea9','#bfced6','#f2f7f9'];
const kohraRang=fn=>{const o=[...RA];RA.splice(0,4,...KOHRA_R);try{return fn()}finally{RA.splice(0,4,...o)}};
const RANGM={'#FFC98a':'#ffffff','#FFC678':'#ffffff','#F5BC80':'#f4f8fa','#FFCF96':'#ffffff','#FFF0D0':'#ffffff','#5a2b13':'#7b8e9a','#4a1f0e':'#566873','#6b3518':'#8597a2','#8a4a24':'#97a8b2','#4f2710':'#5f7482','#170b07':'#2f3b45','#331709':'#465866','#C9764c':'#aebcc5','#FFE3BF':'#ffffff','#5e2414':'#6d5c64','#2c0a08':'#30252b','#3b1a0c':'#6a7f8d','#B53A24':'#d9a9a6','#E2532e':'#dba5a0','#5b2f17':'#6f828e','#E8AD70':'#f6fafb'},
 kohraKaro=s=>s.replace(/#[0-9A-Fa-f]{6}/g,c=>RANGM[c]||RANGM[c.toUpperCase()]||c);
{const R0={...RANGM};for(const k in R0){RANGM[k.toLowerCase()]=R0[k];RANGM[k.toUpperCase()]=R0[k]}}
// ex: 'band' shaant | 'sad' | 'hans' muskurahat | 'dhoond' awaaz dhoondhti
const munniChehra=(ex,m)=>{const F={band:'normal',dhoond:'scared',sad:'scared',hans:'normal'}[ex]||ex,mu=m&&ex==='hans'?(m===2?'laugh':'normal'):m?'whisper':ex==='hans'?'normal':ex==='sad'?'sad':'sleepy';
 return BL(`<linearGradient id="mkc" gradientUnits="userSpaceOnUse" x1="-60" y1="-70" x2="50" y2="90"><stop offset="0" stop-color="#b9c8d1"/><stop offset=".45" stop-color="#dde6ea"/><stop offset="1" stop-color="#f4f8f9"/></linearGradient>`+P(MSIR,'url(#mkc)')+kohraKaro(form3(MSIR,{hs:FRINGESH,sh:'#5f7787',blush:.42})+nose3(5,35,.8)+eyes3(F,{fx:3,dx:34,y:8,s:.92,lx:3,ly:2,lidL:'#a9bac4',lidR:'#d2dde3',girl:0,ir:14.5})+mouth3(mu,{fx:4,y:66,s:ex==='hans'?.76:m===2?.92:m===1?.68:.82,up:'#a08c94',lo:'#cfa9a8'})),'layer')+
 kohraKaro(brow3(ex==='dhoond'||ex==='sad'?'scared':'normal',{fx:4,w:5,y:6,s:.82}))+kohraRang(()=>MUNNI.baalAage())};
SIR.munni=(ex,m)=>munniChehra(ex,m);NAAP.munni={gale:[4,92],mu:[4,52],saans:.4};
// frock ki seedhi aadhi baanh (gol phooli baanh seene par gole jaisi dikhti thi, wapas mat lana)
const mkAasteen=(p,j,q,k=.46)=>{const N=7,U=[],D=[],n1=v=>v.toFixed(1);for(let i=0;i<=N;i++){const t=k*i/N,a=(1-t)*(1-t),b=2*t*(1-t),c=t*t,x=a*p[0]+b*j[0]+c*q[0],y=a*p[1]+b*j[1]+c*q[1],dx=2*(1-t)*(j[0]-p[0])+2*t*(q[0]-j[0]),dy=2*(1-t)*(j[1]-p[1])+2*t*(q[1]-j[1]),l=Math.hypot(dx,dy)||1,w=lerp(14,17.5,Math.min(1,i/3));U.push([x-dy/l*w,y+dx/l*w]);D.push([x+dy/l*w,y-dx/l*w])}
 const o=q=>q.map(z=>n1(z[0])+','+n1(z[1])),u=o(U),d=o(D),e=U[N],g=D[N],b=U[N-1],h=D[N-1],T='M'+u.join(' L')+' L'+d.slice().reverse().join(' L')+'Z';
 return BL(P(T,'#e3eaed')+CL(T,kp('sut')+BL(L('M'+d.join(' L'),'#7f929f',9,'opacity=".45"'),'b2')+L('M'+n1(b[0])+','+n1(b[1])+' L'+n1(h[0])+','+n1(h[1]),'#93a5b0',2.4,'opacity=".8"')),'b0')};
const mkBaanh=(p,j,q,w=25)=>limbP(`M${p} Q${j} ${q}`,w,SKN.mk)+mkAasteen(p,j,q);
const frockGod=()=>{const id='fg'+(++uid),F='M-42,96 C-58,100 -66,112 -66,128 L-58,180 C-96,204 -124,238 -118,268 C-60,292 60,296 128,268 C136,238 106,204 66,180 L72,128 C72,112 64,100 50,96 C36,114 -28,114 -42,96Z';
 return `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2="372"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="-300" y="-100" width="700" height="600"><rect x="-300" y="-100" width="700" height="600" fill="url(#${id}g)"/></mask><g mask="url(#${id})">`+
  [[58,262,74,330],[92,258,116,322]].map(([a,b,c,d])=>limbP(`M${a},${b} Q${c-4},${b+26} ${c},${d}`,26,SKN.mk)+foot3(c+4,d+12,1,SKN.mk,1)).join('')+P('M-22,64 H30 V108 Q4,126 -22,108Z','#aebec8')+
  cloth3(F,['#8a9dab','#ccd9e0','#f7fbfc'],[[-44,184,-78,226,-92,276,14],[-14,186,-22,236,-24,288,13],[18,186,30,236,32,290,13],[48,184,82,226,96,276,14]],BL(E(4,112,60,14,'#fff','opacity=".7"'),'b4')+kp('sut'),-120,128,'layer',L('M-59,180 C-30,192 40,192 67,180','#7f93a1',4,'opacity=".7"')+L('M-59,175 C-30,187 40,187 66,175','#ffffff',2.6,'opacity=".9"')+L('M-116,258 C-60,282 60,286 126,258','#ffffff',3,'opacity=".8"'))+'</g>'};
// zameen = god ki satah
POSE.munni={god:{zameen:268,bori:0,sirS:1.2,V:[-300,-230,640,640],fn:o=>({peeche:kohraRang(()=>MUNNI.baalPeeche()),dhad:frockGod(),
 haath:o.haath==='aankh'?[-1,1].map(d=>mkBaanh([4+d*52,132],[4+d*128,150],[4+d*40,34])+fistAt([4+d*36,24],180+d*22,-d,'mk',.56)).join(''):
  o.haath==='gaal'?mkBaanh([56,132],[100,196],[28,222])+fistAt([24,224],66,1,'mk',.5)+mkBaanh([-48,132],[-118,84],[-142,-30],24)+hatheli(-146,-48,-8,-1,SKN.mk,.8,0):o.haath==='ek'?mkBaanh([56,132],[100,196],[28,222])+fistAt([24,224],66,1,'mk',.5):
  [-1,1].map(d=>mkBaanh([4+d*52,132],[4+d*98,198],[4+d*24,224])+fistAt([4+d*20,226],d*62,d,'mk',.5)).join('')})}};
BAAZU.munni={sh:[[-48,132],[56,132]],c:SKN.mk,w:[30,26,23],h:'mk',cuff:'#ccd8df',l:62,pat:'sut'};
// ================= GOD KE HAATH =================
// alag kirdaar 'meenu2' / 'dadi2' : sirf baanhein, taaki Munni beech mein aaye. x = Munni kitni daayin
const ghereAage=(c,o,k,s,x)=>aasteen([3-s*.98,152],[-124,244],[x-46,278],56,44,c,o)+fistAt([x-34,280],-66,-1,k,.62)+fistAt([x+72,250],100,1,k,.62),
 ghereePeeche=(c,o,s,x)=>aasteen([3+s*.98,152],[x+128,196],[x+92,252],56,44,c,o),DLK={F:'oon',cuff:'#7d2a1e'};
POSE.meenu.baahein={zameen:326,sir:false,bori:0,V:[-300,-230,660,600],fn:()=>({haath:ghereAage(LAAL,LLK,'m',72,GODX.meenu)})};
POSE.dadi.baahein={zameen:338,sir:false,bori:0,V:[-300,-60,660,460],fn:()=>({haath:ghereAage(BHURI,{...DLK,over:BT.d()},'d',86,GODX.dadi)})};
POSE.dadi.god={zameen:338,bori:0,V:[-320,-60,660,440],fn:()=>({dhad:nl(()=>dadiB({haath:'khaali'}),['dadi3','palla','haath2'])+ghereePeeche(BHURI,{...DLK,over:BT.d()},86,GODX.dadi),peeche:palla({peeche:1})})};
// god mein baithi Munni ki jagah: jiski god [x,gy,s] hai
const GODX={meenu:94,dadi:134},GODMEIN=(k,[x,gy,s])=>[x+GODX[k]*s,gy-(k==='meenu'?6:12)*s,s*(k==='meenu'?.58:.62)];
// naav mein Meenu: baanhein aise jaise kisi ko chhupaye ho, beech khaali
POSE.meenu.naav={zameen:326,bori:0,V:[-300,-230,600,600],fn:o=>({dhad:dhadM()+(o.alag?ghereePeeche(LAAL,LLK,72,GODX.meenu):''),haath:o.alag?'':[-1,1].map(d=>aasteen([3+d*72,144],[3+d*148,212],[3+d*42,254],54,44,LAAL,LLK)+fistAt([3+d*30,258],d*70,d,'m',.62)).join('')})};
// ================= DADI PEECHE SE =================
function dadiPeeth(b=332){const D=`M-92,20 C-108,-78 -62,-140 4,-140 C72,-140 116,-78 102,20 C106,66 128,104 138,166 C150,230 154,${b-40} 152,${b-8} C80,${b+14} -74,${b+14} -146,${b-8} C-148,${b-40} -144,230 -130,166 C-120,104 -98,66 -92,20Z`,hem=`M-150,${b-22} C-74,${b} 80,${b} 156,${b-22}`;
 return jhalar([-140,b-4],[146,b-4],24,24,['#7d2a1e','#E2BE82','#8a5a3a'],10,4)+cloth3(D,BHURI,[[-60,-90,-84,20,-112,b-30,17],[66,-90,92,20,120,b-30,17],[-30,60,-50,190,-60,b,14],[40,60,56,190,68,b,14],[4,-120,8,60,2,b,8]],butiS(BB,-160,170,-130,b-30,42)+kp('twl'),-140,150,'oon',LB(hem,'#7d2a1e',20)+L(hem,'#E2BE82',5,'stroke-dasharray="1 11"'))}
POSE.dadi.peethKhade={zameen:500,sir:false,V:KH,fn:()=>({dhad:dadiBody3({stick:false})+patti2(-34,444)+patti2(40,444)+dadiPeeth()})};
// ================= GUDDU RASSI KHEENCHTA =================
// baayin taraf, peeche jhuka hua. rassi ka sira RASSI_G (sir ke naap mein) se nikalta hai
const KHINCH=11,gumao=(p,a=KHINCH,c=[0,392])=>{const r=a*Math.PI/180,x=p[0]-c[0],y=p[1]-c[1];return [c[0]+x*Math.cos(r)-y*Math.sin(r),c[1]+x*Math.sin(r)+y*Math.cos(r)]},RASSI_G=gumao([-114,206]),RASSI_P=gumao([-64,211]);
const gudduBinaBaanh=()=>{const h=hand3;let s=bina(['bandarTopi','aasteen'],()=>gudduK({}));return s.replace(hand3(-88,250,1,SKN.g,1),'').replace(hand3(92,250,-1,SKN.g,1),'')};
POSE.guddu.khinch={zameen:404,V:KH,gale:[3,118],fn:()=>{const gh=s=>`<g transform="rotate(${KHINCH} 0 392)">${s}</g>`;return {dhad:gh(gudduBinaBaanh()+aasteen([58,140],[20,226],[-62,208],52,42,SWG,{...SWK,over:PATTG()})),haath:gh(fistAt([-66,210],96,-1,'g',.62)+aasteen([-50,140],[-98,214],[-108,204],52,42,SWG,{...SWK,over:PATTG()})+fistAt([-112,206],96,-1,'g',.64))}}};
const KHINCH_JHUK=(()=>{const n=gumao([3,118]);return [KHINCH,n[0]-3,n[1]-118]})();
// khadi Dadi ke haath: 'laltein' (baayan, neeche latka), 'chaukhat' (baayan haath upar), 'muh' (daayan munh par). kai ek saath: 'laltein+muh'
const dadiHaath=o=>{const h=o.haath||'',op={...DLK,over:BT.d()};return (h.includes('laltein')?aasteen([-66,160],[-138,204],[DLAL[0],DLAL[1]-14],56,42,BHURI,op)+fistAt(DLAL,0,-1,'d',.62):'')+(h.includes('chaukhat')?aasteen([-66,164],[-156,206],[-186,118],56,42,BHURI,op)+fistAt([-190,100],172,1,'d',.68):'')+(h.includes('muh')?aasteen([76,166],[142,232],[62,132],58,42,BHURI,op)+limbP('M56,126 L34,100',22,SKN.d)+hatheli(20,70,-34,-1,SKN.d,1.1,0):'')},DLAL=[-140,262];
POSE.dadi.khade={zameen:500,V:KH,fn:o=>({dhad:nl(()=>dadiK('teeth',{stick:!!o.lathi}),['dadi3','palla']),peeche:palla({peeche:1}),haath:dadiHaath(o)})};
POSE.dadi.peethKhade.fn=o=>({dhad:dadiBody3({stick:false})+patti2(-34,444)+patti2(40,444)+dadiPeeth()+dadiHaath(o)});
// chalte waqt Dadi ke pair (saadi ke neeche se)
// khade shareer ke apne pair (chappal ke saath) hata kar wahi pair alag se chalte hain, warna chaar pair dikhte hain
CHAAL.dadi={hip:[-28,34],hy:320,foot:[-34,40],fy:444,ank:14,a:80,b:80,w:null,per:1.25,Amax:30,uth:12,kamar:240,neeche:470,shoe:d=>foot3(0,0,d,SKN.d,1.15)+patti2(0,0),kat:()=>'M-400,-400 H400 V700 H-400Z',
 hatao:h=>{for(const x of [foot3(-34,444,-1,SKN.d,1.15)+foot3(40,444,1,SKN.d,1.15),patti2(-34,444)+patti2(40,444)]){if(!h.includes(x))throw Error('Dadi ke pair nahi mile');h=h.replace(x,'')}return h}};
// ================= PAANI AUR NAAV MEIN LOG =================
// naavMein:[dx, neeche] : jagah naav ke saath chalti hai (DU.naav) ; paani: t => gehraai (metre), satah par kat-ta hai
{const t0=taiyarKaun;taiyarKaun=function(naam,o,T,S){const nm=o.naavMein;const a=t0(naam,nm?{...o,jagah:o.jagah||[0,900,1]}:o,T,S);
 if(nm){const [dx,ne=.12,k=1]=nm;a.naavJal=t=>PD((SET.nadi.ab(t)||[0,8])[1]);a.kahan=t=>{const n=SET.nadi.ab(t)||[0,8],[x,d,doob=0]=n,p=PD(d),tham=DU.tham==null?1:1-kf(DU.tham,t,0),n2=ne-doob*.571-tham*Math.sin(t*.9)*.022,s=.98*p*k,gy=KSH+425*p-n2*U_*p;return {x:930+(x+dx)*U_*p,gy,s,y:gy-a.zam(t)*s,ch:0,p}}}
 if(o.paani){const k0=a.kahan;a.satah=k0;a.kahan=t=>{const q=k0(t),dy=kf(o.paani,t,0)*U_*q.p;return {...q,gy:q.gy+dy,y:q.y+dy}}}return a};
 const i0=insaan;insaan=async function(g,C,a,t,log,aag,M){
  // doobti naav: paani ki satah ke neeche ka kuch (joote, pair) naav ke paar na jhaanke
  if(a.naavJal){const p=a.naavJal(t),[s,,Y]=nap(C,p);poora(g);g.save();g.beginPath();g.rect(-50,-900,2020,900+Y+(KSH+425*p)*s);g.clip();const r=await i0(g,C,a,t,log,aag,M);poora(g);g.restore();return r}
  if(!a.satah)return i0(g,C,a,t,log,aag,M);const h=kf(a.o.paani,t,0);if(h<=.015)return i0(g,C,a,t,log,aag,M);const q=a.satah(t),[s,X,Y]=nap(C,q.p),x=X+q.x*s,y=Y+q.gy*s,w=s*q.s,k=clamp(h/.5),rx=w*lerp(70,128,k),ry=rx*.2;
  // pair ke gird tairti saadi
  poora(g);const T=t*(DU.tham==null?1:1-kf(DU.tham,t,0)*.85);if(a.kaun==='dadi'){const e=(f,c,o,l)=>{g.globalAlpha=o;g.beginPath();for(let i=0;i<=40;i++){const b=i/40*6.283,r=1+.05*Math.sin(b*5+T*1.1)+.035*Math.sin(b*9-T*.8);g.lineTo(x+Math.cos(b)*rx*f*r+w*10*Math.sin(T*.6),y+ry*.3+Math.sin(b)*ry*f*r)}g.closePath();if(l){g.lineWidth=l;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};const f=1+.5*k,c0=KM(t,['#7f8a92','#b3b8b6','#e2d2b2']);for(let i=0;i<7;i++)e(f*(1.06-i*.075),c0,.14);e(f*.9,'#7d2f26',.3,2.2*w);e(f*.72,'#5a3f33',.22);g.globalAlpha=1}
  g.save();g.beginPath();g.rect(-50,-900,2020,900+y);g.ellipse(x,y,rx,ry,0,0,7);g.clip();await i0(g,C,a,t,log,aag,M);g.restore();
  poora(g);g.globalCompositeOperation='screen';for(let i=0;i<3;i++){const u=((T*.32+i/3)%1+1)%1;g.globalAlpha=.42*(1-u)*Math.min(1,u*5);g.strokeStyle='#dcebf4';g.lineWidth=Math.max(1,2.4*w);g.beginPath();g.ellipse(x,y+ry*.2,rx*(1.15+u*1.5),ry*(1.15+u*1.5),0,0,7);g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
// ================= LALTEIN HAATH MEIN =================
let LALZ9=null;const lalZ9=async()=>LALZ9??=await chitra(lantern3({on:true,k:1}),[-90,-270,180,290],2);
// kisi ke haath mein latki laltein: (dx,dy) = haath sir ke naap mein. tar 0 baayan, 1 daayan
const lalHaathMein=async(g,C,T,M,naam,[dx,dy]=DLAL,k=.56)=>{const m=M[naam];if(!m)return;const z=await lalZ9(),x=m.bx+dx*m.bs,y=m.by+(dy-(m.bob||0)/m.bs)*m.bs,r=roshni(T);lagao(g,C,m.p);g.globalAlpha=m.alpha;g.translate(x,y);g.scale(m.bs,m.bs);g.save();g.rotate((2.4*Math.sin(T*2.1)+1.3*Math.sin(T*4.7))*Math.PI/180);g.scale(k,k);g.drawImage(z.b,-90,-20,180,290);g.restore();
 const who=naam.replace(/\d$/,'')==='guddu'?'g':'d';chhaap(g,await tukda('czlf'+who,()=>fistAt([0,0],0,-1,who,.62),[-60,-60,120,130],2.4,{x:0,y:200,z:200,garam:1.4}),1);poora(g);g.globalAlpha=1;
 gol(g,C,m.p,x,y+95*m.bs,300*m.bs,[[0,'rgba(255,214,140,.75)'],[.14,'rgba(255,170,80,.42)'],[.5,'rgba(255,130,50,.14)'],[1,'rgba(255,120,40,0)']],'screen',.8+.25*kaanp(T))};
// ================= RASSI =================
// Guddu ke haath (khinch) ki dono mutthi, rassi ke upar
const rassiPakad=async(g,C,M,naam='guddu')=>{const m=M[naam];if(!m)return;const z=await tukda('czrs',()=>fistAt([0,0],96,-1,'g',.64),[-70,-70,140,140],3,{x:200,y:0,z:300,garam:1});for(const p of [[-66,210],[-112,206]]){const q=gumao(p);lagao(g,C,m.p);g.translate(m.bx+q[0]*m.bs,m.by+q[1]*m.bs);g.rotate(KHINCH*Math.PI/180);g.scale(m.bs,m.bs);chhaap(g,z,.35)}poora(g)};
// parde ke bindu par: L = [[x,y],..] do ya teen (bezier). w = motai
const rassiKhicho=(g,L,w,kaal=1)=>{poora(g);g.lineCap='round';const raah=dy=>{g.beginPath();g.moveTo(L[0][0],L[0][1]+dy);L.length>2?g.quadraticCurveTo(L[1][0],L[1][1]+dy,L[2][0],L[2][1]+dy):g.lineTo(L[1][0],L[1][1]+dy)};for(const [c,W,dy,ds] of [['rgba(6,12,18,.4)',w*1.35,w*.35],['#54452f',w,0],['#9c885f',w*.62,-w*.12],['#d9c9a0',w*.28,-w*.18,[w*.55,w*.8]]]){g.strokeStyle=c;g.lineWidth=W;g.setLineDash(ds||[]);raah(dy);g.stroke()}g.setLineDash([])};
// ================= KOHRA JAMNA / UDNA =================
let KGOL=null;const kohraGola=()=>{if(KGOL)return KGOL;const c=new OffscreenCanvas(128,128),h=c.getContext('2d'),G=h.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,'rgba(232,241,246,.55)');G.addColorStop(.5,'rgba(224,236,243,.2)');G.addColorStop(1,'rgba(220,233,241,0)');h.fillStyle=G;h.fillRect(0,0,128,128);return KGOL=c};
// k 0 = door bikhra hua kohra, 1 = poori jam gayi. parde ke bindu (x,y), r = kad
const kohraJamta=(g,x,y,r,k,t,o=1)=>{if(k<=0||k>=1)return;poora(g);const b=kohraGola();for(let i=0;i<54;i++){const a=hash(i)*6.283+(1-k)*(1.6+hash(i+3)*2)+t*.12,q=lerp(.25+hash(i+7)*.5,1.6+hash(i+9)*2.4,Math.pow(1-k,1.1)),X=x+Math.cos(a)*q*r,Y=y+Math.sin(a)*q*r*.62+r*.2,z=r*(.5+hash(i+5)*.7);g.globalAlpha=o*.5*Math.sin(Math.PI*Math.min(1,k*1.02))**.7;g.drawImage(b,X-z,Y-z*.8,2*z,1.6*z)}g.globalAlpha=1};
// dhoop mein udta kohra: k 0..1
const kohraUdta=(g,x,y,r,k,t,o=1)=>{if(k<=0||k>=1)return;poora(g);const b=kohraGola();g.globalCompositeOperation='screen';for(let i=0;i<70;i++){const d=hash(i+2)*.45,u=clamp((k-d)/(1-d));if(u<=0||u>=1)continue;const X=x+(hash(i)-.5)*r*1.3+Math.sin(t*.7+i)*r*.18*u-u*r*(.5+hash(i+8)),Y=y+(hash(i+4)-.5)*r*1.7-u*r*(1.4+1.6*hash(i+6)),z=r*(.22+.5*u)*(.6+hash(i+5));g.globalAlpha=o*.62*Math.sin(Math.PI*u)**.8;g.drawImage(b,X-z,Y-z,2*z,2*z)}for(let i=0;i<60;i++){const d=hash(i+40)*.5,u=clamp((k-d)/(1-d));if(u<=0||u>=1)continue;g.globalAlpha=o*.9*Math.sin(Math.PI*u);g.fillStyle=i%2?'#fff3d2':'#ffffff';const X=x+(hash(i+50)-.5)*r*1.4+Math.sin(t+i)*r*.2*u-u*r*.7,Y=y+(hash(i+60)-.5)*r*1.8-u*r*(1.2+2*hash(i+70));g.beginPath();g.arc(X,Y,1.2+2*hash(i+80),0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'};
// pehli dhoop chehron par: baayin se aati sunehri roshni, parde par
const dhoopAayi=(g,k,x=-100,y=360,r=1900)=>{if(k<=0)return;poora(g);for(const [m,a] of [['soft-light',.75],['screen',.34]]){g.globalCompositeOperation=m;const G=g.createRadialGradient(x,y,40,x,y,r);G.addColorStop(0,`rgba(255,222,150,${a*k})`);G.addColorStop(.5,`rgba(255,190,104,${a*.62*k})`);G.addColorStop(1,`rgba(255,160,80,${a*.12*k})`);g.fillStyle=G;g.fillRect(0,0,1920,1080)}g.globalCompositeOperation='source-over'};
// khadi/baithi Dadi ke aansu (seedha sir): gaalon par do dhaar, neeche boond. o = kitne
const dadiAansu=(g,C,M,T,t0,o=1,naam='dadi')=>{const m=M[naam];if(!m||T<t0)return;const [x,y,r]=m.sir,[gx,gy]=NAAP.dadi.gale,mk=M.munni;lagao(g,C,m.p);g.save();if(mk&&mk.sir){const [X,Y,R]=mk.sir,S=mk.s*(mk.sirS||1.2),[ax,ay]=NAAP.munni.gale,h=new Path2D(),A=new DOMMatrix().translate(X,Y).rotate(R).scale(S).translate(-ax,-ay);h.rect(x-3000,y-3000,6000,6000);h.addPath(new Path2D(BAALP),A);g.clip(h,'evenodd')}g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(m.s,m.s);g.translate(-gx,-gy);g.lineCap='round';[[-36,24,0],[42,24,.7]].forEach(([a,b,d],i)=>{const k=ss(0,1.8,T-t0-d);if(k<=0)return;const l=34*k,u=((T-t0-d)/3.4)%1;g.globalAlpha=o*.5;g.strokeStyle='#e2f1fb';g.lineWidth=3;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+(i?5:-5),b+l*.5,a+(i?2:-2),b+l);g.stroke();const Y=b+l*(k<1?1:Math.min(1,.2+u)),Z=k<1?1:Math.sin(Math.PI*Math.min(1,u*1.15));g.globalAlpha=o*.92*Z;g.fillStyle='#dcf0fb';g.beginPath();g.ellipse(a+(i?2.5:-2.5),Y,3.6,5.2,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(a+(i?1.4:-3.6),Y-1.6,1.3,0,7);g.fill()});g.globalAlpha=1;g.restore();poora(g)};
// ================= NAAV KE ANDAR (10.2 ka paas wala tukda) =================
// Meenu ke nange pair naav ke patron par, paani dheere chadhta hua. bhar 0..1
const naavTal=()=>{seed3=91;const g1=['#3d2c1d','#5e462f','#80623f'],pat=(x0,x1,y0,y1,X0,X1,c)=>BL(P(`M${x0},${y0} L${x1},${y0} L${X1},${y1} L${X0},${y1}Z`,c),'b0')+L(`M${x0},${y0} L${X0},${y1}`,'#1a110a',6,'opacity=".75"')+[...Array(5)].map(()=>{const u=rr(.1,.9),v=rr(.1,.9);return L(`M${lerp(x0,x1,u)},${y0+10} Q${lerp(lerp(x0,x1,u),lerp(X0,X1,v),.5)+rr(-14,14)},${(y0+y1)/2} ${lerp(X0,X1,v)},${y1}`,pick(['#2f2116','#957650'],rnd()),rr(1.4,3.4),'opacity=".45"')}).join('');
 let s=R(-60,-60,2040,1200,'#120d09');
 // saamne ki deewar: teen lambe patre
 for(let i=0;i<4;i++)s+=BL(P(`M-60,${20+i*118} Q960,${64+i*118} 1980,${20+i*118} V${140+i*118} Q960,${184+i*118} -60,${140+i*118}Z`,g1[i%2?1:0])+[...Array(16)].map(()=>{const x=rr(0,1900),y=rr(30,125)+i*118;return L(`M${x},${y} q${rr(60,150)},${rr(4,14)} ${rr(180,340)},2`,pick(['#251a11','#8d6f4a'],rnd()),rr(1,3),'opacity=".4"')}).join(''),'layer')+L(`M-60,${140+i*118} Q960,${184+i*118} 1980,${140+i*118}`,'#0d0805',7,'opacity=".8"');
 // tal ke patre
 for(let i=-6;i<6;i++)s+=pat(960+i*150,960+(i+1)*150,520,1150,960+i*300,960+(i+1)*300,g1[(i+12)%3?1:2]);
 // do pasliyan
 for(const [x,X] of [[330,60],[1590,1860]])s+=BL(P(`M${x-26},0 L${x+26},0 C${x+20},300 ${x},480 ${lerp(x,X,.4)+40},620 L${X+60},1150 L${X-60},1150 L${lerp(x,X,.4)-40},620 C${x-30},480 ${x-22},300 ${x-26},0Z`,'#6d5236')+L(`M${x+14},0 C${x+8},300 ${x-10},480 ${lerp(x,X,.4)+26},620 L${X+40},1150`,'#a5835a',5,'opacity=".6"'),'layer');
 return s};
const naavPair=()=>{const t=(x,d)=>limbP(`M${x-d*30},200 Q${x+d*8},420 ${x},640`,92,SKN.m)+`<g transform="translate(${x},716) scale(3.5)">${foot3(0,0,d,SKN.m,1)}</g>`;return t(830,-1)+t(1090,1)+cloth3('M420,-80 L1500,-80 C1540,120 1520,300 1440,392 C1240,470 1120,440 960,470 C800,440 660,476 480,392 C400,300 380,120 420,-80Z',['#3a1420','#6d2a38','#a85560'],[[560,-60,540,200,570,410,30],[760,-60,740,200,760,440,34],[960,-60,965,200,960,450,34],[1160,-60,1180,200,1160,440,34],[1360,-60,1390,200,1350,410,30]],kp('chkS'),380,1540,'layer',LB('M480,388 C660,470 800,434 960,464 C1120,434 1240,464 1440,388','#E3B04B',13))};
const naavAndarLao=async()=>({tal:await chitra(naavTal(),[0,0,1920,1080],1),pair:await cheez(naavPair(),[340,-100,1260,1000],1,[1300,-200,1500],.35)});
const naavAndar=(g,Q,t,bhar)=>{const z=1.03+.012*t;poora(g);g.save();g.translate(960,540);g.scale(z,z);g.translate(-960,-540);g.drawImage(Q.tal.b,0,0,1920,1080);const y=lerp(760,560,bhar);g.fillStyle='rgba(6,10,16,.42)';for(const x of [830,1090]){g.beginPath();g.ellipse(x+14,770,150,38,0,0,7);g.fill()}g.save();chhaap(g,Q.pair,1);g.restore();
 // paani: paar-darshi, satah par chamak
 const wave=x=>y+Math.sin(x*.006+t*1.3)*5+Math.sin(x*.013-t*1.9)*3;g.save();g.beginPath();g.moveTo(-60,1200);for(let x=-60;x<=1980;x+=30)g.lineTo(x,wave(x));g.lineTo(1980,1200);g.closePath();g.clip();const G=g.createLinearGradient(0,y,0,1100);G.addColorStop(0,'rgba(66,98,120,.62)');G.addColorStop(.3,'rgba(30,54,74,.74)');G.addColorStop(1,'rgba(8,20,32,.9)');g.fillStyle=G;g.fillRect(-60,0,2040,1200);
 g.globalCompositeOperation='screen';for(let i=0;i<46;i++){const v=hash(i*3.1),Y=y+14+v*v*470,w=(40+v*190)*(.5+hash(i)),x=((hash(i*7.7)*2100+t*(8+10*v)*(i%2?1:-1))%2100+2100)%2100-90;g.globalAlpha=.2+.28*Math.sin(t*(1+hash(i))+i)**2;g.fillStyle='#b9d4e4';g.beginPath();g.ellipse(x,Y,w,1.5+v*4,0,0,7);g.fill()}
 for(const [x,ph] of [[830,0],[1090,.5]])for(let i=0;i<3;i++){const u=((t*.3+i/3+ph)%1+1)%1;g.globalAlpha=.5*(1-u);g.strokeStyle='#e6f2f8';g.lineWidth=4;g.beginPath();g.ellipse(x,y+10,70+u*180,13+u*34,0,0,7);g.stroke()}g.restore();g.globalAlpha=.8;g.globalCompositeOperation='screen';g.strokeStyle='#cfe2ed';g.lineWidth=3;g.beginPath();for(let x=-60;x<=1980;x+=30)g.lineTo(x,wave(x));g.stroke();g.restore();poora(g);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 // chaandni ki thandak
 g.globalCompositeOperation='multiply';const V=g.createRadialGradient(960,560,300,960,560,1250);V.addColorStop(0,'#c3d3e2');V.addColorStop(1,'#46586c');g.fillStyle=V;g.fillRect(0,0,1920,1080);poora(g);g.globalCompositeOperation='source-over'};
// laltein Guddu ke haath mein
const GLAL=[-88,262];
// nange pair wali khadi Meenu (raat ko nange pair nikli thi). lipti: Guddu GLIP daayin khada hai, ek baanh uske peeche se, ek aage se
const GLIP=.5;POSE.meenu.nange={zameen:404,V:[-300,-40,760,520],fn:o=>{const J=['#2a0f12','#6b2026','#a8474a'];let dd=nl(()=>meenuK({hold:false}),['meenu3']);for(const [x,d] of [[-28,-1],[32,1]]){const j=joota3(x,398,d,J,1);if(!dd.includes(j))throw Error('joota nahi mila');dd=dd.replace(j,()=>foot3(x,398,d,SKN.m,.92))}return {dhad:dd+(o.haath==='lipti'?aasteen([78,152],[180,170],[262,206],54,44,LAAL,LLK)+fistAt([268,214],150,-1,'m',.6):[-1,1].map(d=>aasteen([3+d*76,150],[3+d*112,214],[3+d*98,276],52,42,LAAL,LLK)+fistAt([3+d*96,290],0,-d,'m',.58)).join(''))}}};
POSE.meenu.lipat={zameen:404,sir:false,bori:0,V:[-300,-40,760,520],fn:()=>({haath:aasteen([-70,152],[-34,262],[92,250],54,44,LAAL,LLK)+fistAt([104,248],88,-1,'m',.6)})};
// ================= PALKEIN DHEERE KHULNA (11.13) =================
// o.khul = t => 0 band .. 1 khuli. palak aankh ke upar se sarakti hai, aankh khud nahi badalti
{const e1=eye3,mil=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
 eye3=function(x,y,s,o={}){const k=AANKH.palkein;if(k==null||k<=0||k>=1)return e1(x,y,s,o);const l=o.lid||'#8E5228',lash='#8698a4',op=o.open??1,id='pl'+(++uid),c=lerp(4,-12,k),q=lerp(34,-44,k);
  return e1(x,y,s,o)+`<g transform="translate(${x},${y}) scale(${s},${s*op})"><clipPath id="${id}"><path d="${EYE}" transform="scale(1.07)"/></clipPath>${lg(id+'g',[[0,mil(l,'#2a1208',.3)],[.6,l],[1,mil(l,'#ffcf98',.3)]])}<g clip-path="url(#${id})"><path d="M-38,-46 H38 V${c} Q1,${q} -38,${c}Z" fill="url(#${id}g)"/><path d="M-38,${c} Q1,${q} 38,${c} V${c+6} Q1,${q+13} -38,${c+6}Z" fill="#20303c" opacity=".1"/></g>${L(`M-30,${lerp(3,-7,k)} Q1,${q} 31,${lerp(3,-9,k)}`,lash,2.4)}</g>`}}
// dekho.. zameen par rakhi laltein
const laltRakh=async(g,C,T,x,d,k=.5,ch=1)=>{const z=await lalZ9(),M=ZM(C,x,d),s=M[0]/U_*k;poora(g);g.setTransform(s,0,0,s,M[4],M[5]);g.drawImage(z.b,-90,-270,180,290);poora(g);const p=PD(d);gol(g,C,p,930+x*U_*p,KSH+425*p-60*p*k*2,320*p,[[0,'rgba(255,214,140,.7)'],[.14,'rgba(255,170,80,.4)'],[.5,'rgba(255,130,50,.13)'],[1,'rgba(255,120,40,0)']],'screen',(.75+.25*kaanp(T))*ch)};
