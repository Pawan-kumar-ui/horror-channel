// DUNIYA: video 3 "राख" ka ek hi naksha. Har jagah, har kad, har nishaan yahin se naapa jaata hai (metre mein). plan/naksha.js bhi yahi file padhta hai.
// Camera HAMESHA dakkhin ki taraf dekhta hai (ek hi taraf), isliye har jagah: baayin = poorab = nadi, purana chaand, suraj, "jaana". Daayin = ghar, "wapas aana".
// x = metre, daayin badhta hai. d = camera se doori (metre). p = paas-door = D1/d (manch.js wala hi p). 1 metre = U px jab p=1. Kshitij hamesha 560 par, camera 1.15 m ki unchai par.
const DUNIYA={U:370,D1:5.5,
 // chaar jagah ek hi lakeer par: kamra -> aangan -> main gate -> khet -> nadi
 lambai:{kamra:[0,5.5],aangan:[-15,0],gate:-15,khet:[-215,-15],kinaara:-215,naavShaam:-216.5,naavRaat:-223,paar:-330},
 // nishaan: chhote pair beech khet mein khatam hote hain
 chhoteKhatam:-120,
 kad:{munni:1.02,guddu:1.18,meenu:1.38,dadi:1.5,maa:1.6,babuji:1.72,bada:1.74},
 pair:{munni:.15,guddu:.185,meenu:.21,dadi:.232,babuji:.265,bada:.265}, // pair ki lambai
 kadam:{munni:.27,meenu:.42,dadi:.36,guddu:.4},                      // nange pair ka ek kadam, aankh band karke chhota
 kamra:{ch:5.5,ga:3.2,darwaza:.61,raakh:[.62,.42,.98,.42],khaatG:[1.12,.15,1.25,.9],khaatD:[3.8,.15,1.6,.9],laltein:[3.54,1.25],khidki:4.57,taak:3.45,cal:1.72},
 naav:{l:3.4,ch:1.05},khoonta:[.95,6.6],chaand:[330,205,46]};
if(typeof module!=='undefined')module.exports=DUNIYA;
if(typeof window!=='undefined'){
const {U,D1}=DUNIYA;window.PD=d=>D1/d;window.DP=p=>D1/p;
// kisi ko (x,d) metre par khada karo: [X, zameen ka y, bada-chhota]
window.KHADA=(x,d,k=1)=>{const p=PD(d);return [930+x*U*p,KSH+425*p,.98*p*k]};
// camera: (x,d) metre par, zameen se h metre upar ka bindu, parde par (sx,sy). Z = zoom
window.CAMM=(x,d,h,Z,o={})=>{const p=PD(d);return CAM(930+x*U*p,KSH+425*p-h*U*p,p,Z,o)};
// zameen ka bindu parde par, aur wahan ki dhalaan: g.setTransform ke liye (1 unit = 1 metre, upar = door)
window.ZM=(C,x,d)=>{if(C.upar){const k=C.upar;return [k,0,0,-k,960+(x-C.x)*k,540-(d-C.d)*k]}
 if(C.kamra){const [s,X,Y]=nap(C,1),K=DUNIYA.kamra;return [349*s,0,0,-96*s,X+x*349*s,Y+(852+96*(K.ga-d))*s]}
 const p=D1/d,k=C.Z/(1-p*C.dz),k2=k*k/C.Z,q=-p*p/D1,F=425*(1+(C.H||0));return [U*p*k,0,(x*U-C.D)*k2*q,F*k2*q,960-(C.cx-930)*C.Z+p*k*(x*U-C.D),540-(C.cy-KSH)*C.Z+F*p*k]};
// ---------- zameen: upar se bani tasveer, har patti apni doori par bichhti hai. Wahi tasveer upar wale shot mein bhi ----------
window.zameenBanao=async(inner,m,px)=>{const l=await bake(inner,[0,0,m*100,m*100],px/100),T=[l.b];let w=l.b.width;while(w>40){const c=new OffscreenCanvas(w>>1,w>>1),h=c.getContext('2d');h.imageSmoothingQuality='high';h.drawImage(T.at(-1),0,0,w>>1,w>>1);T.push(c.transferToImageBitmap());w>>=1}
 // chhoti tasveerein 4 baar bagal mein, taaki door ki patti jaldi bane
 const W4=T.map(b=>{if(b.width>620)return {b,n:1};const c=new OffscreenCanvas(b.width*4,b.height),h=c.getContext('2d');for(let i=0;i<4;i++)h.drawImage(b,i*b.width,0);return {b:c.transferToImageBitmap(),n:4}});return {m,T:W4,w:T.map(b=>b.width)}};
// d0..d1 = sirf itni doori ke beech; x0,x1 = sirf itni chaudai (metre); dx,dd = khiskao (paani); had = [d]=>[x0,x1]
window.zameenDalo=(g,C,Z,{d0=1.2,d1=400,x0=-1e4,x1=1e4,dx=0,dd=0,o=1,had}={})=>{poora(g);g.globalAlpha=o;g.imageSmoothingQuality='medium';const m=Z.m;
 if(C.upar){const k=C.upar,i=Math.max(0,Z.w.findIndex(w=>w/m<k*.9)-1),t=Z.T[i].b,n=Z.T[i].n,w=t.width/n;g.save();g.beginPath();g.rect(960+(x0-C.x)*k,540-(d1-C.d)*k,(x1-x0)*k,(d1-d0)*k);g.clip();const a=Math.floor((C.x-960/k-dx)/m),b=Math.ceil((C.x+960/k-dx)/m),c=Math.floor((C.d-540/k-dd)/m),e=Math.ceil((C.d+540/k-dd)/m);for(let X=a;X<b;X++)for(let Y=c;Y<e;Y++)g.drawImage(t,0,0,w,t.height,960+(X*m+dx-C.x)*k,540-((Y+1)*m+dd-C.d)*k,m*k+.6,m*k+.6);g.restore();g.globalAlpha=1;return}
 const A0=(C.cy-KSH)*C.Z-540,pY=Y=>{const A=Y+A0;return A/(425*(1+(C.H||0))*C.Z+A*C.dz)};let Y=Math.max(0,Math.ceil(-A0+.5));
 while(Y<1080){const h=Y+A0<70?1:2,p=pY(Y+h/2);if(p<=0){Y+=h;continue}const d=D1/p,dA=D1/Math.max(1e-4,pY(Y)),dB=D1/pY(Y+h);if(d<d1&&d>d0){const k=C.Z/(1-p*C.dz)*p*U,X0=960-(C.cx-930)*C.Z-C.Z/(1-p*C.dz)*p*C.D;let i=Z.w.findIndex(w=>w/m<k*.8);i=i<0?Z.w.length-1:Math.max(0,i-1);const t=Z.T[i].b,n=Z.T[i].n,w=t.width/n,H=t.height,sh=clamp((dA-dB)/m*H,1,H*.5);let v=(((d-dd)/m)%1+1)%1,sy=clamp((1-v)*H-sh/2,0,H-sh);
   let [l,r]=had?had(d):[x0,x1];l=Math.max(l,(0-X0)/k);r=Math.min(r,(1920-X0)/k);if(r>l){const st=m*n;for(let q=Math.floor((l-dx)/st);q*st+dx<r;q++){const a=Math.max(l,q*st+dx),b=Math.min(r,(q+1)*st+dx);if(b>a)g.drawImage(t,(a-q*st-dx)/m*w,sy,Math.max(.5,(b-a)/m*w),sh,X0+a*k,Y,(b-a)*k+.5,h+.4)}}}Y+=h}
 g.globalAlpha=1};
// ---------- nishaan: teen tarah ke nange pair, upar se. lambai 100 unit, edi neeche, panja upar. Baayan pair; daayan = ulta ----------
const DHAAR='M-15,44 C-24,34 -20,16 -17,2 C-16,-14 -25,-24 -23,-36 C-19,-49 7,-52 19,-44 C28,-36 24,-20 17,-6 C13,4 14,20 15,32 C15,48 -4,54 -15,44Z';
const UNGLI={munni:[[15,-60,9,10],[1.6,-64,5.6,6.8],[-9,-61.4,5,6],[-17.6,-55.6,4.7,5.4],[-25,-47.6,4.2,4.8]],
 meenu:[[13.5,-59,7.4,9.6],[1,-68,5.2,11.5],[-8.6,-61,4.8,7.6],[-16,-54.6,4.3,6.2],[-22,-46,3.8,5]],     // doosri ungli sabse lambi
 dadi:[[14,-57,8.6,10],[1.4,-61,5.6,8.6],[-8.2,-58,5.2,7.6],[-16.6,-52.4,4.8,6.6],[-20.5,-40,6.6,4.2]],     // baayin chhoti ungli andar mudi hui
 bada:[[14,-59,9,10],[1,-63,6,8.6],[-9.4,-60,5.4,7.6],[-18,-54,5,6.6],[-21.5,-41,7,4.4]]};UNGLI.guddu=UNGLI.munni;
const PAIRP=k=>{const C1=k==='munni'||k==='guddu'?1.06:k==='meenu'?.92:1.04;return `<g transform="scale(${C1},1)"><path d="${DHAAR}"/>${UNGLI[k].map(([x,y,a,b],i)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${(i-1)*-6+(k==='dadi'||k==='bada')*(i===4)*-34} ${x} ${y})"/>`).join('')}</g>`};
window.PAIRP=PAIRP;
// har zameen par nishaan: [gehra, kinara, andar ki chamak]
const NISH={paala:['#3c4a55','#eef6fb','#26323c'],raakh:['#5e5957','#eef1f2','#3f3936'],farsh:['#dfe5e9','#c3ccd3','#eef2f4'],geela:['#33261b','#5a4632','#201710']};
const NIS=window.NIS={};window.pairLao=async()=>{for(const k of ['munni','meenu','dadi','guddu','bada'])for(const n in NISH){if(NIS[k+n])continue;const [a,b,c]=NISH[n],id='pr'+(++uid);NIS[k+n]=n==='farsh'?await bake(BL(`<g fill="${a}" opacity=".78">${PAIRP(k)}</g>`,'b0')+`<clipPath id="${id}">${PAIRP(k).replace(/<g[^>]*>|<\/g>/g,'')}</clipPath><g clip-path="url(#${id})">${[...Array(260)].map(()=>C(rr(-30,30),rr(-78,56),rr(.4,1.5),rnd()>.5?c:'#8a7a68',`opacity="${rr(.3,.9).toFixed(2)}"`)).join('')}</g>`+[...Array(90)].map(()=>{const q=rr(0,6.28),r=rr(.9,1.35);return C(Math.cos(q)*26*r,Math.sin(q)*62*r-6,rr(.4,1.2),a,`opacity="${rr(.2,.6).toFixed(2)}"`)}).join(''),[-45,-85,90,150],3.2)
  :await bake(BL(`<g fill="${b}" opacity=".95" transform="translate(-1.5,-2.5) scale(1.16,1.1)">${PAIRP(k)}</g>`,'b2')+BL(`<g fill="${a}">${PAIRP(k)}</g>`,'b0')+`<clipPath id="${id}">${PAIRP(k).replace(/<g[^>]*>|<\/g>/g,'')}</clipPath><g clip-path="url(#${id})">${BL(`<g fill="${c}" transform="translate(-4,-5)">${PAIRP(k)}</g>`,'b2')}${[...Array(130)].map(()=>C(rr(-30,30),rr(-78,56),rr(.4,1.6),rnd()>.45?b:c,`opacity="${rr(.2,.7).toFixed(2)}"`)).join('')}</g>`,[-45,-85,90,150],3.2)}};
// ek nishaan: rot 0 = panja door (upar) ki taraf, 90 = daayin (ghar), -90 = baayin (nadi), 180 = hamari taraf. m 1 = baayan pair
window.nishaan=(g,C,k,mitti,x,d,rot,m=1,{o=1,u=1,s=1}={})=>{const z=NIS[k+mitti];if(!C.upar&&!C.kamra&&(d<1.6||D1/d*C.dz>.95))return;const M=ZM(C,x,d),L=DUNIYA.pair[k]*s/118;g.setTransform(...M);if(Math.abs(M[0])*L*118<2.2)return;g.rotate(-rot*Math.PI/180);g.scale(L*m,-L);g.globalAlpha=o;if(u<1){/* pehle panja tikta hai, phir edi: u 0..1 */const h=150*clamp(u*1.25);g.globalAlpha=o*Math.min(1,u*2.4);g.drawImage(z.b,0,0,z.b.width,z.b.height*h/150,-45,-85,90,h)}else g.drawImage(z.b,-45,-85,90,150);g.globalAlpha=1;poora(g)};
// poori kataar: bindu [[x,d],..] ke saath chalti hui. teda = kitna ladkhadata. Lautata hai [{x,d,rot,m}]
window.kataar=(k,P,{kadam=DUNIYA.kadam[k],teda=0,beej=1,ch=.055}={})=>{const o=[];let i=0,bacha=0,n=0;for(;i+1<P.length;i++){const [a,b]=[P[i],P[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),R=Math.atan2(b[0]-a[0],b[1]-a[1]);for(let s=bacha;s<l;s+=kadam){const w=(hash(n*3.1+beej)-.5)*teda,m=n%2?1:-1,u=s/l,q=R+w*.9;o.push({x:a[0]+(b[0]-a[0])*u-Math.cos(R)*m*ch+w*.12,d:a[1]+(b[1]-a[1])*u+Math.sin(R)*m*ch+w*.1,rot:q*180/Math.PI-m*7,m});n++}bacha=(bacha+Math.ceil((l-bacha)/kadam)*kadam)-l}return o};
}
