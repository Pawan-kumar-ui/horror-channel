// Gate sach mein khulta hai (do palle, baahar ka raasta), zinda bhains. 28 December 2026. jagahein2.js ke baad load.
// ---------- bhains ke tukde: poonchh, dhad, ghanti, sir, kaan ----------
async function bhainsLao(){const s=bhains3(),sab=await Promise.resolve(s);
 const tail=BL(L('M-178,-184 C-226,-214 -232,-262 -204,-292','#26252d',9)+P('M-206,-284 C-226,-300 -222,-334 -194,-346 C-200,-326 -184,-312 -190,-288Z','#17161c'),'lock'),
  ear=BL(P('M152,-268 C124,-284 96,-268 84,-244 C108,-232 138,-238 156,-250Z','#2b2a32')+P('M146,-262 C126,-270 108,-262 98,-248 C116,-244 134,-248 146,-254Z','#8a6a68','opacity=".6"'),'layer'),
  hornI=s.lastIndexOf('<g filter',s.indexOf('#54505c')),
  bell=BL(L('M118,-256 C150,-216 160,-190 154,-150','#b98a4a',9)+L('M118,-256 C150,-216 160,-190 154,-150','#6b4a20',2,'stroke-dasharray="5 5"')+P('M140,-158 C134,-138 136,-128 130,-120 H176 C170,-128 172,-138 166,-158Z','url(#brass3)')+C(153,-116,5,'#5a3519'),'lock');
 for(const [n,q] of [['poonchh',tail],['kaan',ear],['ghanti',bell]])if(!s.includes(q))throw Error('bhains: '+n);if(hornI<0)throw Error('bhains: seeng');
 let sir=s.slice(hornI).replace(ear,'').replace(bell,'').replace(P('M296,-206 C278,-196 262,-196 246,-202 C254,-180 284,-180 296,-206Z','#2c0a08'),'').replace(L('M322,-300 l26,-18 M330,-268 l34,-4 M300,-330 l14,-28','#ffe2b0',6,'opacity=".85"'),'');
 const palak=[[212,-262,24],[176,-268,21]].map(([x,y,r])=>E(x,y,r,r*.92,'#34333d')+E(x-2,y-6,r*.7,r*.4,'#4a4955','opacity=".6"')+L(`M${x-r*.8},${y+3} Q${x},${y+r*.62} ${x+r*.8},${y+3}`,'#0c0b10',4)+[-.5,0,.5].map(k=>L(`M${x+k*r},${y+r*(.36-.16*Math.abs(k)*2)} l${k*7},7`,'#0c0b10',2.6)).join('')).join('');
 const V=[-330,-420,640,500],b=x=>cheez(x,V,2.2,[-300,-60,520],1.25);
 return {poonchh:await b(tail),dhad:await b(s.slice(0,hornI).replace(tail,'')),ghanti:await b(bell),sir:await b(sir+palak),khuli:await b(sir+[[212,-262,23.6],[176,-268,20.6]].map(([x,y,r])=>P(`M${x-r},${y+2} A${r},${r} 0 0 1 ${x+r},${y+2} Q${x},${y+8} ${x-r},${y+2}Z`,'#34333d')+E(x-2,y-10,r*.62,r*.3,'#4a4955','opacity=".6"')+L(`M${x-r},${y+2} Q${x},${y+8} ${x+r},${y+2}`,'#0c0b10',3.6)+P(`M${x-r*.9},${y+10} Q${x},${y+17} ${x+r*.9},${y+10} L${x+r*.7},${y+r*.75} Q${x},${y+r*1.05} ${x-r*.7},${y+r*.75}Z`,'#2b2a32')).join('')),kaan:await b(ear)}}
// bhains t par. g pehle se jagah par. aankhein zyada tar band (aadhi neend), kabhi kabhi khulti hain
function bhainsDikhao(g,B,t,R){const gh=(px,py,a,fn)=>{g.save();g.translate(px,py);g.rotate(a*Math.PI/180);g.translate(-px,-py);fn();g.restore()},phat=(per,off,d=.5)=>{const u=((t+off)%per)/d;return u<1?Math.sin(u*Math.PI)*Math.sin(u*Math.PI*3):0};
 const nod=1.6*Math.sin(t*.9)+1.1*Math.sin(t*.37+1),d=t%7.3,kh=false,sn=1+.012*Math.sin(t*1.75);
 gh(-180,-186,9*Math.sin(t*1.25)+13*phat(5.7,1.1,1.1),()=>chhaap(g,B.poonchh,R));
 g.save();g.translate(0,-74);g.scale(1,sn);g.translate(0,74);chhaap(g,B.dhad,R);g.restore();
 gh(150,-232,nod,()=>{chhaap(g,kh?B.khuli:B.sir,R);gh(152,-258,-5+4*Math.sin(t*.8)+26*phat(3.9,.4,.42),()=>chhaap(g,B.kaan,R))});
 gh(118,-256,nod*.5+3.2*Math.sin(t*2.3),()=>chhaap(g,B.ghanti,R))}
{const b0=SET.baada.banao;SET.baada.banao=async function(){if(this.L)return;await b0.call(this);this.L.jeev=await bhainsLao();this.L.saans=await chitra(bhaap3(300,330,1.25,-1,1,5),[0,0,460,420],1)}}
// ---------- main gate khulna ----------
{const G=SET.gatePaas,b0=G.banao;G.banao=async function(){if(this.L)return;await b0.call(this);const Q=this.L;seed3=913;
  const paanv=(x,y,s,d,r)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s*d},${s*.55})">`+E(0,8,15,26,'#2a2119')+E(-2,-30,18,17,'#2a2119')+[[-14,-54,5],[-3,-58,6],[8,-55,5]].map(a=>C(...a,'#2a2119')).join('')+'</g>';
  Q.bahar=await chitra(lg('bhr',[[0,'#2f4358'],[.4,'#5a7189'],[.66,'#8ea2b1'],[1,'#8497a4']])+R(380,120,1160,1160,'url(#bhr)')
   +BL([[520,770,1.1],[700,790,.7],[1290,770,1.2],[1420,790,.9],[1090,795,.6]].map(([x,y,s])=>`<g transform="translate(${x},${y}) scale(${s})">`+P('M-12,6 C-6,-90 -14,-170 -8,-230 L10,-230 C6,-170 14,-90 16,6Z','#3f5468')+[[-70,-250,76,52],[60,-260,80,58],[0,-320,96,66]].map(a=>E(...a,'#3f5468')).join('')+'</g>').join('')+P('M380,800 C600,772 1000,790 1540,768 V840 H380Z','#4b6072'),'b8')
   +kohra(191,{y:560,h:420,o:.85,c:[.62,.7,.77],x:380,w:1160})
   +BL(P('M380,836 C700,822 1100,828 1540,818 V1290 H380Z','#6b5a47')+P('M1010,832 C1000,900 900,1020 640,1290 H1310 C1240,1080 1150,930 1078,832Z','#8d7558')+[...Array(46)].map(()=>E(rr(400,1520),rr(850,1270),rr(8,46),rr(3,9),pick(['#54432f','#a08762','#4a3b2c'],rnd()),'opacity=".45"')).join(''),'b2')
   +[[930,1210,1.5,1,-8],[1035,1130,1.25,-1,2],[955,1060,1.05,1,-4],[1040,1000,.86,-1,4],[985,950,.7,1,0],[1042,910,.55,-1,3],[1012,880,.44,1,2]].map(([x,y,s,d,r])=>paanv(x,y,s,d,r)).join('')
   +BL([...Array(70)].map((_,i)=>{const z=i%2,x=z?rr(400,760):rr(1240,1520),y=rr(860,1200),h=20+(y-840)*.16;return L(`M${x},${y} q-4,${-h*.6} -9,${-h} M${x},${y} q3,${-h*.7} 5,${-h*1.1} M${x},${y} q6,${-h*.5} 14,${-h*.8}`,pick(['#3d4a3a','#52604a','#2f3a30'],rnd()),3)}).join(''),'b0'),[380,120,1160,1160],1.2,.9)};
 const p0=G.peeche;G.peeche=async function(g,C,t,door){const kh=kf(DU.khula,t,0);if(kh<=.001)return p0.call(this,g,C,t,door);const Q=this.L,k=kf(DU.kundi,t,1),X0=571,X1=1349,Y0=200;
  rakh(g,C,Q.sky);rakh(g,C,Q.deewar);
  lagao(g,C,1);g.save();g.beginPath();g.rect(X0-6,Y0-6,X1-X0+12,1010);g.clip();rakh(g,C,Q.bahar);rakhBaha(g,C,Q.koh,-t*20,{o:.55});lagao(g,C,1);g.restore();
  // palle: apne kabze par ghoomte hue andar ki taraf
  for(const d of [-1,1]){const hx=d<0?X0:X1,W=389,kx=Math.cos(kh*1.32),sn=Math.sin(kh*1.32),n=kh>.02?16:1;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,m=(a+b)/2,sy=1-.15*sn*m,q=v=>hx-d*v*W;lagao(g,C,1);g.save();g.translate(hx,700);g.scale(kx,sy);g.translate(-hx,-700);const xa=Math.min(q(a),q(b))-(n>1?.8:0),ww=W/n+(n>1?1.6:0);g.beginPath();g.rect(xa,Y0-2,ww,1040);g.clip();g.drawImage(Q.gate.b,...Q.gate.V);g.save();g.translate(960-118*(1-k),700);g.drawImage(Q.kundi.b,...Q.kundi.V);g.restore();g.drawImage(Q.ghar.b,...Q.ghar.V);g.fillStyle=`rgba(10,14,22,${.42*sn})`;g.fillRect(xa,Y0-20,ww,1060);g.restore()}}
  // chaukhat
  lagao(g,C,1);g.save();g.beginPath();g.rect(380,20,X0-380,1240);g.rect(X1,20,1540-X1,1240);g.rect(380,20,1160,Y0-20);g.clip();g.drawImage(Q.gate.b,...Q.gate.V);g.restore();
  const L0=this.L,kn=DU.kundiNahi2,khu=DU.khula;DU.kundiNahi2=true;DU.khula=0;const s0=L0.sky,s1=L0.deewar,s2=L0.gate,E0={b:G.khaali??=new OffscreenCanvas(2,2),V:[0,0,1,1],p:1,k:1};L0.sky=L0.deewar=L0.gate=E0;try{await p0.call(this,g,C,t,door)}finally{L0.sky=s0;L0.deewar=s1;L0.gate=s2;DU.kundiNahi2=kn;DU.khula=khu}}}
