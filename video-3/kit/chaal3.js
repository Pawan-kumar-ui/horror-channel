// video-2/kit/chaal.js ki nakal. Farak sirf ek: chalna shuru aur khatam hote waqt jhatka nahi (30 December 2026).
// Chaal: chalna, uthna, baithna, mudna (28 December 2026). manch.js ka insaan() isi se poochhta hai. scene.html mein naye.js ke baad.
// CHAAL[kaun] = pair ka naap. kat(pn) = dhad ka woh hissa jo pairon ke bina bachta hai; pair alag tukdon se bante hain aur 24 tasveer/second mein chalte hain.
//   per = ek poore kadam-jode ka samay, Amax = bagal mein sabse lamba kadam (aadha), uth = pair kitna uthta hai, kamar/neeche = jahan se kapda dabta aur lehrata hai
const naliP=(w1,w2,c,pat)=>{const a=w1/2,b=w2/2;return cloth3(`M${-a},0 C${-a},${-a*1.05} ${a},${-a*1.05} ${a},0 C${a+1},34 ${b+1},66 ${b},100 C${b},${100+b*.7} ${-b},${100+b*.7} ${-b},100 C${-b-1},66 ${-a-1},34 ${-a},0Z`,c,[[-a*.45,4,-b*.7,50,-b*.35,98,9],[a*.5,4,b*.6,50,b*.4,98,9]],pat?kp(pat):'',-a,a)};
const gahra=c=>[c[0],c[0],c[1]];
const badaJoota=()=>BL(P('M-24,-34 C-28,-18 -28,-4 -20,0 C4,6 38,2 42,-8 C40,-20 26,-28 20,-36Z','#4a3020')+P(quad([-20,-18],[0,-26],[24,-18],2.4),'#a5764c','opacity=".6"'),'layer');
const CHAAL={
 guddu:{hip:[-32,38],hy:268,foot:[-34,38],fy:382,ank:12,a:56,b:56,w:[58,52,50],c:['#2a1c12','#6a4a30','#a07a54'],pat:'twl',per:.8,Amax:44,uth:22,kamar:200,neeche:276,shoe:()=>joota3(0,0,1,undefined,1.1),side:()=>jootaS(0,2,1,undefined,1.02,0),
  kat:()=>'M-400,-400 H400 V700 H76 V268 C40,275 -40,277 -72,268 V700 H-400Z',
  baah:(pn,o)=>o.baalti?null:{stub:[hand3(-88,250,1,SKN.g,1),hand3(92,250,-1,SKN.g,1)],L:[-1,1].map(d=>({x:2+d*62,y:134,s:()=>hand3(d<0?-88:92,250,-d,SKN.g,1)+aasteen([2+d*62,134],[2+d*108,190],[2+d*92,250],54,46,SWG,{pat:'bun',F:'oon',cuff:'#7d2a1e',over:R(-170,158,340,42,'#E6D3A6')+R(-170,154,340,4,'#7d2a1e')+R(-170,200,340,4,'#7d2a1e')+L('M-170,188'+[...Array(28)].map((_,i)=>` L${-170+(i+1)*12.5},${188+(i%2?0:-13)}`).join(''),'#9c3324',5)+kp('bun')})}))}},
 meenu:{hip:[-26,30],hy:236,foot:[-28,32],fy:398,ank:12,a:76,b:76,w:[36,35,33],c:['#8f8068','#DCCBA6','#F6EACB'],pat:'bunC',per:.86,Amax:42,uth:22,kamar:215,neeche:359,shoe:(d,o)=>o&&o.nange?foot3(0,0,1,SKN.m,.92):joota3(0,0,1,['#2a0f12','#6b2026','#a8474a'],1),side:()=>jootaS(0,2,1,['#2a0f12','#6b2026','#a8474a'],1,0),
  kat:()=>'M-400,-400 H400 V338 L110,340 C60,366 -56,366 -106,340 L-400,338Z'},
 maa:{hip:[-30,36],hy:330,foot:[-34,40],fy:514,ank:14,a:95,b:95,w:null,per:1.05,Amax:40,uth:14,kamar:250,neeche:522,shoe:d=>foot3(0,0,d,SKN.m,1.15)+patti2(0,0,'#2f1a3a','#a679a8'),
  kat:()=>'M-400,-400 H400 V500 L117,506 C66,525 -60,525 -111,506 L-400,500Z'},
 babuji:{hip:[-34,40],hy:344,foot:[-36,42],fy:554,ank:10,a:103,b:103,w:[62,54,50],c:['#6d685a','#B9AF97','#E2D8BE'],pat:'sut',per:1.08,Amax:64,uth:26,kamar:250,neeche:pn=>pn==='khade'?436:400,shoe:(d,o)=>chappal3(0,0,d,SKN[o.neele===false?'b':'n'],false),side:o=>BL(P('M-24,12 C-22,20 40,21 44,12 L40,8 H-22Z','#2a3a56'),'b0')+footS([0,0],0,SKN[o.neele===false?'b':'n'],1.08)+L('M2,-6 Q14,2 22,10','#3f5a86',5),
  kat:pn=>pn==='khade'?'M-400,-400 H400 V418 L99,424 C56,442 -50,442 -95,424 L-400,418Z':'M-400,-400 H400 V378 L119,384 C56,403 -50,403 -113,384 L-400,378Z',
  baah:(pn,o)=>pn!=='peethKhade'||o.jhola?null:{stub:[-1,1].map(d=>hand3(3+d*111,300,-d,SKN[o.neele===false?'b':'n'],1.2)),L:[-1,1].map(d=>({x:3+d*88,y:148,s:()=>hand3(3+d*111,300,-d,SKN[o.neele===false?'b':'n'],1.2)+aasteen([3+d*88,148],[3+d*120,226],[3+d*112,298],56,48,COAT,{pat:'sut'})}))}},
 bada:{hip:[-36,42],hy:344,foot:[-44,48],fy:576,ank:22,a:105,b:105,w:[72,66,64],c:['#1f1712','#4A3B30','#7d6552'],per:1.08,Amax:66,uth:26,kamar:230,neeche:328,shoe:()=>TR(-2,0,1.1,badaJoota()),side:()=>TR(0,-4,1,badaJoota()),
  kat:()=>'M-400,-400 H400 V700 H86 V316 C50,331 -50,331 -82,316 V700 H-400Z',
  baah:()=>({stub:[hand3(-103,304,1,SKN.g,1.2),hand3(109,304,-1,SKN.g,1.2)],L:[-1,1].map(d=>({x:3+d*86,y:146,s:()=>hand3(3+d*106,304,-d,SKN.g,1.2)+aasteen([3+d*86,146],[3+d*122,218],[3+d*106,292],56,50,JAK,{pat:'none',cuff:'#0a121a',over:[170,210,250].map(y=>L(`M${3+d*60},${y} L${3+d*150},${y+d*6}`,'#050a10',3,'opacity=".5"')).join('')})}))})}
};
CHAAL.saaya=null;
const KHADE=p=>p==='khade'||p==='phaile'||p==='peethKhade'||p==='diya'||p==='diyaPeeth',BAITHE=p=>p==='baithe'||p==='peeth',PEETH=p=>p.startsWith('peeth')||p==='diyaPeeth';
// ek chalne wale tukde ke andar kahan: {ph, L, dir, dy}
function chaalNaap(a,J){const K=CHAAL[a.kaun];if(!K||!Array.isArray(J)||typeof J[0]==='number')return null;const T=[];for(let i=0;i+1<J.length;i++){const A=J[i],B=J[i+1];if(B[4]==='kood')continue;const dx=B[1]-A[1],dy=B[2]-A[2];if(Math.abs(dx)+Math.abs(dy)<6)continue;const d=B[4]??Math.min(B[0]-A[0],3),s=((A[3]??a.badaNaap(A[2]))+(B[3]??a.badaNaap(B[2])))/2,lat=Math.abs(dx)/s;let n=Math.max(1,Math.round(d/K.per));n=Math.min(Math.max(n,Math.ceil(lat/(4*K.Amax)-.15)),Math.ceil(d/.5));T.push({t0:B[0]-d,t1:B[0],n,Ax:Math.sign(dx)*Math.min(K.Amax*1.15,lat/(4*n)),L:ss(.35,.8,Math.abs(dx)/(Math.abs(dx)+Math.abs(dy)*2.2)),Ay:Math.sign(dy)})}
 return T.length?T:null}
// pose badalne ka hisaab: uthna, baithna, mudna
const UTH=.62,TAIY=.3;
function badlav(a,t){const L=a.badalList;let D=0,ky=1,mx=1,aage=0;if(a.o.neeche)D+=kf(a.o.neeche,t,0);if(!L)return {D,ky,mx,aage};for(const b of L){const d=t-b.t;if(b.k==='uth'){if(d>=-TAIY&&d<0){const u=1+d/TAIY;ky=1-.055*Math.sin(u*Math.PI/2);aage=12*u}else if(d>=0&&d<UTH+.3){const u=clamp(d/UTH),e=u*u*(3-2*u);D+=b.D*(1-e)-7*Math.sin(clamp((d-UTH*.8)/.4)*Math.PI);aage=12*(1-clamp(d/.4))}}
  else if(b.k==='baith'){if(d>=-UTH&&d<0){const u=1+d/UTH;D+=b.D*u*u*(3-2*u);aage=8*u}else if(d>=0&&d<.36){const u=d/.36;ky=1-.05*Math.sin(u*Math.PI);aage=8*(1-u)}}
  if(b.mud&&Math.abs(d)<.17)mx=Math.max(.12,Math.sin(Math.abs(d)/.17*Math.PI/2))}return {D,ky,mx,aage}}
// pose ki list se: a.badalList bharo
function chaalJodo(a,o){const Z=o.poseL||o.pose,zz=n=>(POSE[a.kaun][n]||{}).zameen??BAITH[a.kaun];if(Array.isArray(Z)&&Array.isArray(Z[0])){const L=[];for(let i=1;i<Z.length;i++){const [t,n]=Z[i],p=Z[i-1][1],k=BAITHE(p)&&KHADE(n)?'uth':KHADE(p)&&BAITHE(n)?'baith':'';L.push({t,k,D:k?zz(k==='uth'?n:p)-zz(k==='uth'?p:n):0,mud:PEETH(p)!==PEETH(n)&&!n.startsWith('daud')&&!p.startsWith('daud')})}a.badalList=L}
 a.chaal=chaalNaap(a,o.jagah)}
const chaalAbhi=(a,t)=>{if(!a.chaal)return null;for(const c of a.chaal)if(t>=c.t0&&t<=c.t1){const u=(t-c.t0)/(c.t1-c.t0),e=u<.12?u*u/.2112:u>.88?1-(1-u)*(1-u)/.2112:(u-.06)/.88,k=e;return {...c,ph:k*c.n*6.2832,ch:ubhar(u,0,.09,.91,1)}}return null};
const nali=(g,z,p,q,R,fog)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);g.save();g.translate(p[0],p[1]);g.rotate(Math.atan2(q[1]-p[1],q[0]-p[0])-Math.PI/2);g.scale(1,Math.max(.12,d/100));chhaap(g,z,R,fog);g.restore()};
// pair banao: sthaniya napp (0,0 = gale ke upar), zameen = P.zameen. D = kitna baitha, bob = dhad kitna upar
async function pairBanao(g,a,pn,o,w,D,bob,ks,Li,li,R,fog){const K=CHAAL[a.kaun],T=(n,f,V)=>tukda([a.kaun,'pair',n,o.neele,o.nange,ks,li].join('|'),f,V,ks,Li),VN=[-60,-60,120,220],VS=[-60,-60,120,110];const L=w?w.L:0,dir=w?Math.sign(w.Ax)||1:1,peeth=PEETH(pn)?-1:1;
 const jod=[0,1].map(i=>{const th=(w?w.ph:0)+i*Math.PI,ch=w?w.ch:0,s=Math.sin(th)*ch,up=Math.max(0,Math.cos(th))*ch;return {i,s,up,th}});
 // bagal mein: door wala pair pehle
 for(const {i,s,up,th} of jod){const side=i?1:-1,door=L>.5&&i===(dir>0?0:1),x0=K.foot[i]*(1-.62*L)+3*L*.62,hip=[K.hip[i]*(1-.5*L),K.hy+D-bob],f=[x0+(w?w.Ax*s:0),K.fy-K.uth*up*(1+.3*L)+(w?(1-L)*w.Ay*9*s:0)-(door?5:0)],an=[f[0],f[1]-K.ank];
  if(K.w){const dd=Math.hypot(an[0]-hip[0],an[1]-hip[1]),kn=clamp(D/40)*(1-L),out=ik(hip,an,K.a,K.b,-side).j,sd=ik(hip,an,K.a,K.b,-dir).j,sidha=[bich(hip[0],an[0],.5)+side*(2+9*up),bich(hip[1],an[1],.5)-4*up];let j=camBichP(sidha,out,kn);j=camBichP(j,sd,L);
   const c=door?gahra(K.c):K.c,t1=await T('jaangh'+door,()=>naliP(K.w[0],K.w[1],c,K.pat),VN),t2=await T('pindli'+door,()=>naliP(K.w[1],K.w[2],c,K.pat),VN);nali(g,t1,hip,j,R,fog);nali(g,t2,j,an,R,fog)}
  const bagal=K.side&&L>.45,z=await T(bagal?'jbagal':'jsaamne'+(i&&a.kaun==='babuji'||a.kaun==='maa'?i:0),()=>bagal?K.side(o):K.shoe(1,o),VS);g.save();g.translate(f[0],f[1]);const ss1=1+(w?(1-L)*w.Ay*s*.05:0);g.scale((bagal?dir:side)*ss1,ss1);if(bagal)g.rotate((Math.cos(th)>0?16*Math.cos(th)*(s<0?1.5:-.7):0)*Math.PI/180*(w?w.ch:0));else if(up>.05&&K.w)g.scale(1,1-.16*up);chhaap(g,z,R,fog);g.restore()}}
const camBichP=(a,b,k)=>[bich(a[0],b[0],k),bich(a[1],b[1],k)];
// dhad kamar par do hisson mein: neeche wala hissa dabta (ky) aur lehrata (sh) hai
function dhadKata(g,z,R,fog,kamar,ky,kx,sh){if(ky===1&&!sh&&kx===1)return chhaap(g,z,R,fog);const V=z.V;g.save();g.beginPath();g.rect(V[0]-40,V[1]-10,V[2]+80,kamar-V[1]+10.6);g.clip();chhaap(g,z,R,fog);g.restore();g.save();g.translate(0,kamar);g.transform(kx,0,sh,ky,0,0);g.translate(0,-kamar);g.beginPath();g.rect(V[0]-40,kamar-.6,V[2]+80,V[1]+V[3]-kamar+10);g.clip();chhaap(g,z,R,fog);g.restore()}
// chalne wala dhad: kata hua, baahein alag
const RIGH={};
function rigDhad(a,pn,o,ok){const k=a.kaun+pn+ok;if(RIGH[k])return RIGH[k];const K=CHAAL[a.kaun],P=POSE[a.kaun][pn],B=K.baah&&K.baah(pn,o);let H=B?bina(['aasteen'],()=>P.fn(o)):P.fn(o);if(B)for(const s of B.stub)H.dhad=H.dhad.replace(s,'');if(K.hatao)H.dhad=K.hatao(H.dhad);const id='kt'+(++uid);
 return RIGH[k]={dhad:`<clipPath id="${id}"><path d="${K.kat(pn)}"/></clipPath><g clip-path="url(#${id})">${H.dhad}</g>`,baah:B&&B.L,laltein:H.laltein}}
// ---------- haath badhana: kisi cheez ko uthana, rakhna, aag mein daalna ----------
// baazuTak(g,C,T,M,naam,taraf 0|1,[X,Y] duniya mein,{cheez:(g)=>..}) : kandhe se us jagah tak poori baanh. cheez = ungliyon ke peeche
const BAAZU={maa:{sh:[[-70,150],[78,150]],c:JAM,w:[56,46,38],h:'m',cuff:'#2f1a3a',l:92},dadi:{sh:[[-66,160],[74,160]],c:BHURI,w:[56,46,38],h:'d',cuff:'#7d2a1e',l:88},guddu:{sh:[[-54,136],[62,136]],c:SWG,w:[52,46,40],h:'g',cuff:'#7d2a1e',l:74,pat:'bun'},meenu:{sh:[[-60,142],[68,142]],c:LAAL,w:[52,46,38],h:'m',cuff:'#4b0c12',l:78},babuji:{sh:[[-84,150],[90,150]],c:COAT,w:[58,50,44],h:'n',cuff:'#2c231a',l:104,pat:'sut'}};
async function baazuTak(g,C,T,M,naam,tar,to,{cheez:ch=null,khula=false,mod=1,h=null,R=null,s0=1,bina=false}={}){const m=M[naam];if(!m||m.bs==null)return;const B=BAAZU[naam.replace(/\d$/,'')],k=2.4,Li={x:tar?-240:240,y:330,z:360,garam:1.36},f=[(to[0]-m.bx)/m.bs,(to[1]-m.by)/m.bs],p=B.sh[tar],l=Math.max(B.l,Math.hypot(f[0]-p[0],f[1]-p[1])/2+1),{j,e}=ik(p,f,l,l,(tar?-1:1)*mod),who=h||B.h,r=R??roshni(T);
 const t1=await tukda('czb'+naam+'1',()=>naliP(B.w[0],B.w[1],B.c,B.pat||'twl'),[-60,-60,120,220],k,Li),t2=await tukda('czb'+naam+'2',()=>naliP(B.w[1],B.w[2],B.c,B.pat||'twl')+LB(`M${-B.w[2]/2-1},92 H${B.w[2]/2+1}`,B.cuff,15),[-60,-60,120,220],k,Li),hz=await tukda('czb'+who+(khula?'k':'m'),()=>khula?hand3(0,0,1,SKN[who],1.1):fistAt([0,0],0,1,who,.62),[-60,-60,120,130],k,Li);
 lagao(g,C,m.p);g.globalAlpha=m.alpha;g.translate(m.bx,m.by);g.scale(m.bs,m.bs);const an=Math.atan2(e[1]-j[1],e[0]-j[0]),q=[e[0]-Math.cos(an)*14,e[1]-Math.sin(an)*14];nali(g,t1,p,j,r,0);nali(g,t2,j,q,r,0);
 g.translate(e[0],e[1]);if(ch){g.save();ch(g,r);g.restore()}if(!bina){g.rotate(khula?an-Math.PI/2:(an-Math.PI/2)*.8);g.scale((tar?1:-1)*s0,s0);chhaap(g,hz,r)}poora(g);g.globalAlpha=1}
// zameen par rakhi cheez (duniya mein), apni parchhai ke saath
function zameenPar(g,C,z,T,x,y,s,{R=null,rot=0,o=1,p=null}={}){lagao(g,C,p??GEH(y));g.globalAlpha=o;g.translate(x,y);if(rot)g.rotate(rot*Math.PI/180);g.scale(s,s);chhaap(g,z,R??roshni(T));g.globalAlpha=1;poora(g)}
// laltein zameen par, apni roshni ke saath
let LALZ=null;async function laltenRakhi(g,C,T,x,y,s=.61,o=1){LALZ??=await cheez(lantern3({on:true,k:1}),[-90,-270,180,290],2,[-300,-100,420]);zameenPar(g,C,LALZ,T,x,y,s,{R:.9,o});gol(g,C,GEH(y),x,y-72*s,300*s,[[0,'rgba(255,206,120,.85)'],[.12,'rgba(255,168,72,.5)'],[.5,'rgba(255,128,48,.16)'],[1,'rgba(255,120,40,0)']],'screen',o*(.85+.15*jhilmil(T+3)))}
// Guddu baalti se paani maarta hai: pehle peeche kheenchna, phir poore zor se aage. t0 = paani nikalne ka pal. Khade pose mein, baalti:'chalti' ke saath
// har pal: [baalti ka beech x,y (dhad ke naap mein), jhukav deg]
const PHENK=t0=>{const X=[[0,3],[t0-1.0,98,.55],[t0-.24,-128,.3],[t0+.75,-92,.6]],Y=[[0,262],[t0-1.0,232,.55],[t0-.24,172,.3],[t0+.75,236,.6]],A=[[0,0],[t0-1.0,26,.55],[t0-.24,-96,.34],[t0+.12,-122,.3],[t0+.9,-70,.6]];return {x:t=>kf(X,t),y:t=>kf(Y,t),a:t=>kf(A,t),
  dhalaan:[[0,0],[t0-1.0,9,.55],[t0-.26,-15,.32],[t0+.7,-3,.7]],neeche:[[0,0],[t0-1.0,20,.55],[t0-.26,4,.3],[t0+.7,0,.6]],kab:t=>t>t0-1.6,t0}};
const phenkHaath=F=>({kab:F.kab,chalao:async(g,t,R,ks,Li)=>{const x=F.x(t),y=F.y(t),r=F.a(t)*Math.PI/180,W=(a,b)=>[x+a*Math.cos(r)-b*Math.sin(r),y+a*Math.sin(r)+b*Math.cos(r)],khali=t>F.t0+.2;
  const B=await tukda('czbt'+khali+ks,()=>baalti3(khali?0:1),[-60,-125,120,145],ks,Li),b=BAAZU.guddu,t1=await tukda('czbg1'+ks,()=>naliP(b.w[0],b.w[1],b.c,'bun'),[-60,-60,120,220],ks,Li),t2=await tukda('czbg2'+ks,()=>naliP(b.w[1],b.w[2],b.c,'bun')+LB('M-21,92 H21',b.cuff,15),[-60,-60,120,220],ks,Li),h=await tukda('czbgh'+ks,()=>fistAt([0,0],0,1,'g',.62),[-60,-60,120,130],ks,Li);
  const haath=[W(-40,-18),W(40,-18)],kon=[0,1].sort((p,q)=>haath[p][1]-haath[q][1]);const baah=i=>{const p=b.sh[i],q=haath[i],l=Math.max(76,Math.hypot(q[0]-p[0],q[1]-p[1])/2+1),{j,e}=ik(p,q,l,l,i?-1:1),an=Math.atan2(e[1]-j[1],e[0]-j[0]),k=[e[0]-Math.cos(an)*12,e[1]-Math.sin(an)*12];nali(g,t1,p,j,R,0);nali(g,t2,j,k,R,0)};
  baah(0);g.save();g.translate(x,y);g.rotate(r);g.translate(0,30);g.scale(1.25,1.25);chhaap(g,B,R);g.restore();baah(1);for(const i of kon){g.save();g.translate(...haath[i]);g.rotate(r+(i?.9:-.9));g.scale(i?1:-1,1);chhaap(g,h,R);g.restore()}}});
// jhukkar zameen par rakhi baalti pakadna: haath kandhe se handle tak
async function baaltiPakad(g,t,R,ks,Li,u){const b=BAAZU.guddu,t1=await tukda('czbg1'+ks,()=>naliP(b.w[0],b.w[1],b.c,'bun'),[-60,-60,120,220],ks,Li),t2=await tukda('czbg2'+ks,()=>naliP(b.w[1],b.w[2],b.c,'bun')+LB('M-21,92 H21',b.cuff,15),[-60,-60,120,220],ks,Li),h=await tukda('czbgh'+ks,()=>fistAt([0,0],0,1,'g',.62),[-60,-60,120,130],ks,Li);
 for(const i of [0,1]){const d=i?1:-1,p=b.sh[i],q=[bich(3+d*92,3+d*16,u),bich(246,208,u)],{j,e}=ik(p,q,74,74,-d);nali(g,t1,p,j,R,0);nali(g,t2,j,e,R,0);g.save();g.translate(...e);g.rotate(-d*.5);g.scale(d,1);chhaap(g,h,R);g.restore()}}
