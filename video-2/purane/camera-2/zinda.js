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
// ungliyan f se phaili (0.2 judi, 1 aam, 1.6 khuli)
const phaila=(f,fn)=>{const p=HFAIL;HFAIL=f;try{return fn()}finally{HFAIL=p}};
const HISSE={
 dadi:()=>{const bt=butiS(BB,-150,160,-170,360,40);return {dhad:bina(['dadi3','palla','haath2'],()=>dadiB({})),peeche:palla({peeche:1}),sir:dadi3('love')+palla({c:BHURI,bd:'#7d2a1e',gd:'#E2BE82',w:93,t:-101,buti:bt}),haath:haath2(SKN.d)}},
 maa:()=>{const bt=butiS(['#d9a9c8','#fbe6ea'],-160,170,-170,380,46);return {dhad:bina(['maa3','palla'],()=>maaB({haath:'khaali'})),peeche:TR0(.86,palla({peeche:1,w:88,t:-100})),sir:TR0(.86,maa3({ex:'normal',lx:3,ly:3})+palla({c:JAM,bd:'#2f1a3a',gd:'#E9B9A0',w:88,t:-100,buti:bt})),haath:fistAt([-26,200],-14,1,'m',.56)}},
 guddu:ex=>({dhad:bina(['bandarTopi','haath2'],()=>gudduB({})),sir:bandarTopi(guddu3({ex:ex||'normal',lx:6,ly:2})),haath:haath2(SKN.g,{y:214,x:42,s:1})}),
 meenu:ex=>({dhad:bina(['meenu3','haath2'],()=>meenuB({})),sir:meenu3({ex:ex||'normal',lx:3,ly:2}),haath:haath2(SKN.m,{y:212,x:42,s:1,cuff:'#4b0c12'})}),
 babuji:()=>{const k=SKN.n,o=h=>()=>babujiB({haath:'taap',hissa:h});return {dhad:bina(['babujiKHead'],o('peeche')),aage:bina(['babujiKHead','haath2'],o('aage')),sir:TR0(.88,babujiKHead({ex:'stone',lx:0,ly:2})),haath:haath2(k,{y:230,x:50,s:1.2,cuff:COAT[1]})}}};

// ---------- chehra aur dhad ghumana: tasveer ko gol cheez ki tarah modna. ghum -.3..+.3 (baayein/daayein), jhuk neeche ---------
// beech ka hissa (aankh, naak) zyada khisakta hai, kinara wahin rehta hai: isse muh sach mein mudta lagta hai
const MOD=(()=>{const c=document.createElement('canvas');c.width=1100;c.height=1300;const gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)throw Error('webgl nahi');
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){q=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 q;uniform sampler2D t;uniform vec4 V;uniform vec4 E;uniform vec3 M;uniform vec3 N;uniform vec3 L;
 void main(){vec2 p=V.xy+q*V.zw;vec2 e=(p-E.xy)/E.zw;float w=pow(max(0.,1.-dot(e,e)),1.15);vec2 d=M.xy*E.zw*w;
  vec2 n=p-N.xy-d;d+=M.xy*vec2(1.,.6)*N.z*exp(-dot(n,n)/560.);
  float b=max(0.,p.y-L.x);d.x+=b*L.y+sin(p.y*.035+L.z)*b*.012;
  vec2 u=(p-d-V.xy)/V.zw;gl_FragColor=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(t,u);}`));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 const U=n=>gl.getUniformLocation(pr,n),u={V:U('V'),E:U('E'),M:U('M'),N:U('N'),L:U('L')};
 // l = {c,V}; W = V sir ke naap mein [x,y,w,h]; E = gola [cx,cy,rx,ry]; naak = [x,y,kitni]; latak = [y kahan se, tirchha, lehar]
 return (l,W,E,ghum,jhuk,naak=[0,0,0],latak=[9999,0,0])=>{const w=l.c.width,h=l.c.height;if(w>c.width||h>c.height){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h)}
  if(!l.tex){l.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,l.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,l.c);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)}else gl.bindTexture(gl.TEXTURE_2D,l.tex);
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(u.V,...W);gl.uniform4f(u.E,...E);gl.uniform3f(u.M,ghum,jhuk,0);gl.uniform3f(u.N,...naak);gl.uniform3f(u.L,...latak);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return [c,0,c.height-h,w,h]}})();
