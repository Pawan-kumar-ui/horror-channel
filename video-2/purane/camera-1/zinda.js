
// Baithe hue log zinda: dhad, sir aur haath alag tasveerein, palak aur nazar bhi. baithe.js ke baad load karo (chup.js bhi, dare hue band honth ke liye).
//   HISSE[kaun](ex)      -> {peeche, dhad, sir, aage, haath}  : sab ek ke upar ek = wahi baitha hua pose
//   aankh({dx,dy,khuli}, fn) : fn ke andar bani har aankh ki nazar aur palak. khuli 1 = khuli, .45 = aadhi, 0 = band
//   HARKAT = har kisi ki palak, nazar, sir ke mod, saans (second mein). Bhaap = saans chhodne ke waqt. Nakli Meenu ki bhaap nahi.
let AANKH={dx:0,dy:0,khuli:1};
{const e0=eye3;const milao=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
 eye3=function(x,y,s,o={}){const {dx,dy,khuli}=AANKH;if(khuli>.1)return e0(x,y,s,{...o,lx:(o.lx??4)+dx,ly:(o.ly??1)+dy,open:(o.open??1)*khuli});
  const l=o.lid||'#8E5228',op=o.open??1,lash=o.lash||'#170b07',id='bk'+(++uid);
  return `<g transform="translate(${x},${y}) scale(${s},${s*op})">`+BL(P(EYE,'#4f2710','transform="scale(1.2)" opacity=".5"'),'b4')+lg(id,[[0,milao(l,'#2a1208',.35)],[.55,l],[1,milao(l,'#ffcf98',.28)]])+P(EYE,`url(#${id})`)+
   P('M-29,3 C-20,25 20,27 30,2 C20,20 -18,19 -29,3Z',lash)+(o.lashes?P('M27,8 L37,13 L28,3Z M22,14 L31,21 L25,10Z',lash):'')+L('M-20,-13 Q1,-25 22,-14',milao(l,'#2a1208',.5),1.8,'opacity=".6"')+(o.arch===false?'':P(quad([-25,-27],[2,-44],[29,-25],2.6),l))+`</g>`}}
const aankh=(o,fn)=>{const p=AANKH;AANKH={dx:0,dy:0,khuli:1,...o};try{return fn()}finally{AANKH=p}};
// kuch hisse chhod kar banao: naam wale function thodi der ke liye khaali
const bina=(naam,fn)=>{const old={};for(const n of naam){old[n]=eval(n);eval(n+"=()=>''")}try{return fn()}finally{for(const n of naam){window.__z=old[n];eval(n+'=window.__z')}}};
const HISSE={
 dadi:()=>{const bt=butiS(BB,-150,160,-170,360,40);return {dhad:bina(['dadi3','palla','haath2'],()=>dadiB({})),peeche:palla({peeche:1}),sir:dadi3('love')+palla({c:BHURI,bd:'#7d2a1e',gd:'#E2BE82',w:93,t:-101,buti:bt}),haath:haath2(SKN.d)}},
 maa:()=>{const bt=butiS(['#d9a9c8','#fbe6ea'],-160,170,-170,380,46);return {dhad:bina(['maa3','palla'],()=>maaB({})),peeche:TR0(.86,palla({peeche:1,w:88,t:-100})),sir:TR0(.86,maa3({ex:'normal',lx:3,ly:3})+palla({c:JAM,bd:'#2f1a3a',gd:'#E9B9A0',w:88,t:-100,buti:bt})),haath:''}},
 guddu:ex=>({dhad:bina(['bandarTopi','haath2'],()=>gudduB({})),sir:bandarTopi(guddu3({ex:ex||'normal',lx:6,ly:2})),haath:haath2(SKN.g,{y:214,x:42,s:1})}),
 meenu:ex=>({dhad:bina(['meenu3','haath2'],()=>meenuB({})),sir:meenu3({ex:ex||'normal',lx:3,ly:2}),haath:haath2(SKN.m,{y:212,x:42,s:1,cuff:'#4b0c12'})}),
 babuji:()=>{const k=SKN.n,o=h=>()=>babujiB({haath:'taap',hissa:h});return {dhad:bina(['babujiKHead'],o('peeche')),aage:bina(['babujiKHead','haath2'],o('aage')),sir:TR0(.88,babujiKHead({ex:'stone',lx:0,ly:2})),haath:haath2(k,{y:230,x:50,s:1.2,cuff:COAT[1]})}}};
