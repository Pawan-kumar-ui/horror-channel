// Paas ke naye haath (24 December 2026). Jo page yeh file load kare, wahan reachBig3 / wrapBig3 / pinchBig3 naye haath dete hain; poses.js khud nahi badli.
// Load order: characters.js, v3.js, v3-dadi.js, v3-log.js, bg3.js, poses.js, poses2.js, haath.js
// Fark: ungliyan jod par mudti hain aur aage patli hoti hain, hatheli unse judi hui hai, kalai patli hai.
const HaathN=(()=>{
 const rad=a=>a*Math.PI/180,f1=v=>v.map(z=>z.toFixed(1)).join(',');
 // beech ki lakeer: jodon se guzarti naram rekha. [[x,y,angle],..]
 function rekha(p,n=8){const o=[],q=[[2*p[0][0]-p[1][0],2*p[0][1]-p[1][1]],...p,[2*p.at(-1)[0]-p.at(-2)[0],2*p.at(-1)[1]-p.at(-2)[1]]];
  for(let i=1;i<q.length-2;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[q[i-1],q[i],q[i+1],q[i+2]],g=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([g(0),g(1)])}
  o.push(p.at(-1));return o.map((v,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)];return [...v,Math.atan2(b[1]-a[1],b[0]-a[0])]})}
 // chaudai: jad se nok tak patli, jodon par zara phooli
 const chaud=(u,w0,w1,j)=>w0+(w1-w0)*u+(j||[]).reduce((s,x)=>s+w0*.055*Math.exp(-(((u-x)/.07)**2)),0);
 function khol(l,w0,w1,j){const n=l.length-1,A=[],B=[];l.forEach(([x,y,a],i)=>{const w=chaud(i/n,w0,w1,j)/2;A.push([x+Math.sin(a)*w,y-Math.cos(a)*w]);B.push([x-Math.sin(a)*w,y+Math.cos(a)*w])});
  const [x,y,a]=l[n],r=w1/2,tip=[];for(let k=1;k<8;k++){const t=a-Math.PI/2+k*Math.PI/8;tip.push([x+Math.cos(t)*r*1.12*(1-.12*Math.abs(Math.sin(t-a))),y+Math.sin(t)*r])}
  return 'M'+[...A,...tip,...B.reverse()].map(f1).join(' L')+'Z'}
 const off=(l,d)=>'M'+l.map(([x,y,a])=>f1([x+Math.sin(a)*d,y-Math.cos(a)*d])).join(' L');
 // ek ungli: p = jad, a = disha (degree, + neeche), len = 3 haddi, b = har jod par mudna, nail: 0 nahi, 1 upar se, -1 side se
 function ungli(p,a,len,b,w0,w1,c,{nail=1,F='lock',dim=0}={}){const P0=[p];let t=a;len.forEach((d,i)=>{const q=P0.at(-1);if(i)t+=b[i-1];P0.push([q[0]+Math.cos(rad(t))*d,q[1]+Math.sin(rad(t))*d])});
  const l=rekha(P0),L0=len.reduce((x,y)=>x+y),j=[len[0]/L0,(len[0]+len[1])/L0],d=khol(l,w0,w1,j),up=Math.cos(rad(a+(b[0]||0)))>=0?1:-1,at=u=>l[Math.round(u*(l.length-1))],mod=(u,k,o)=>{const [x,y,r]=at(u),w=chaud(u,w0,w1,j)*.36;return P(quad([x+Math.sin(r)*w*up,y-Math.cos(r)*w*up],[x+Math.cos(r)*w*.35,y+Math.sin(r)*w*.35],[x-Math.sin(r)*w*.5*up,y+Math.cos(r)*w*.5*up],k),c[0],`opacity="${o}"`)};
  const [tx,ty,tr]=l.at(-1),deg=tr*180/Math.PI,nw=w1*.6;
  const nk=nail?`<g transform="translate(${f1([tx+Math.sin(tr)*w1*.12*up-Math.cos(tr)*w1*.02,ty-Math.cos(tr)*w1*.12*up-Math.sin(tr)*w1*.02])}) rotate(${deg.toFixed(1)}) scale(1,${nail<0?.62:1})">`+P(`M${-nw*.5},${-nw*.42} C${nw*.1},${-nw*.56} ${nw*.66},${-nw*.44} ${nw*.7},0 C${nw*.66},${nw*.44} ${nw*.1},${nw*.56} ${-nw*.5},${nw*.42} C${-nw*.66},${nw*.2} ${-nw*.66},${-nw*.2} ${-nw*.5},${-nw*.42}Z`,mixc(c[2],'#F3C6A4',.55))+L(`M${-nw*.5},${-nw*.42} C${-nw*.68},${-nw*.2} ${-nw*.68},${nw*.2} ${-nw*.5},${nw*.42}`,c[0],1.5,'opacity=".45"')+L(`M${nw*.5},${-nw*.36} C${nw*.74},${-nw*.16} ${nw*.74},${nw*.16} ${nw*.5},${nw*.36}`,'#fff0dc',2,'opacity=".75"')+E(-nw*.05,-nw*.16,nw*.3,nw*.1,'#fff','opacity=".28"')+`</g>`:'';
  return BL(P(d,dim?mixc(c[1],c[0],dim):c[1])+CL(d,BL(L(off(l,-w0*.42*up),c[0],w0*.36,'opacity=".75"')+L(off(l,w0*.3*up),c[2],w0*.2,'opacity=".8"')+C(tx,ty,w1*.45,'#D9825A','opacity=".22"'),'b4')+mod(j[0]-.02,2.4,.5)+mod(j[0]+.045,1.8,.32)+mod(j[1],2.2,.42))+nk,F)}
 // hatheli aur baazu ek hi tukde mein
 const mans=(D,c,id,extra)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-66" x2="14" y2="66"><stop offset="0" stop-color="${c[2]}"/><stop offset=".34" stop-color="${c[1]}"/><stop offset=".72" stop-color="${mixc(c[1],c[0],.3)}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`+BL(P(D,`url(#${id})`)+CL(D,extra),'b0');
 const mansP=(D,c,extra)=>BL(P(D,c[1])+CL(D,extra),'lock');
 const gaanth=(l,c)=>BL(l.map(([x,y,r=1])=>E(x,y,12*r,8*r,c[2],'opacity=".7"')+E(x-3,y+9*r,13*r,6*r,c[0],'opacity=".35"')).join(''),'b4');
 const nas=(l,c)=>BL(l.map(([a,b,d])=>L(`M${f1(a)} Q${f1(b)} ${f1(d)}`,c[2],4,'opacity=".28"')).join(''),'b2');

 // badhta hua haath, daayin taraf. curl 0 = khula, 1 = sikuda hua; khaali jagah wahi jo reachBig3 ki thi
 function badhta(who='g',{curl=0,baazu=-560}={}){const c=SKN[who],id='hb'+(++uid),k=curl*16;
  const D=`M${baazu},-46 C-360,-50 -230,-42 -150,-34 C-110,-32 -72,-44 -34,-58 C-6,-68 34,-68 56,-54 C80,-40 92,-18 90,4 C88,24 76,36 58,40 C30,46 -10,50 -44,48 C-82,46 -112,38 -150,38 C-240,46 -380,62 ${baazu},70Z`;
  return BL(E(-10,54,120,16,'#050308','opacity=".28"'),'b8')+ungli([-52,18],33,[78,42,31],[-15,-14+k*.6],50,31,c,{nail:-1,dim:.06})+ungli([22,-46],-24+k*.3,[52,30,23],[14+k,16+k],34,24,c,{dim:.3})+ungli([46,-38],-11+k*.3,[54,36,26],[12+k,14+k],38,27,c,{dim:.18})+ungli([60,-18],1+k*.3,[58,40,28],[11+k,13+k],40,29,c,{dim:.06})+ungli([56,10],8+k*.3,[54,36,27],[10+k,12+k],41,29,c)+
   mans(D,c,id,gaanth([[34,-50,.8],[56,-36],[70,-14],[66,12]],c)+nas([[[-90,-26],[-30,-44],[30,-46]],[[-90,-16],[-20,-28],[50,-32]],[[-90,-4],[-20,-8],[58,-10]]],c)+BL(E(-150,-8,34,40,c[0],'opacity=".28"')+E(-10,46,90,16,c[0],'opacity=".5"')+E(-158,-24,12,8,c[2],'opacity=".6"'),'b8')+[[-132,-30],[-122,-27]].map(([x,y],i)=>L(`M${x},${y} q7,${28-i*4} 1,${54-i*8}`,c[0],2,`opacity="${.34-i*.12}"`)).join('')+BL(L('M-96,34 C-50,30 -14,40 16,34',c[2],7,'opacity=".3"'),'b4'))}

 // kalai pakadta hua haath, baazu upar daayin se aata hai. (0,0) = pakdi hui kalai ka beech
 function pakad(who='m',{to=[330,-470],zor=1}={}){const c=SKN[who],id='hp'+(++uid),q=5*zor,ang=Math.atan2(to[1]+96,to[0]-30),nx=-Math.sin(ang),ny=Math.cos(ang),e=(p,w)=>[p[0]+nx*w,p[1]+ny*w],a1=e([64,-150],34),a2=e([64,-150],-34),t1=e(to,46),t2=e(to,-46);
  const D=`M${f1(t2)} L${f1(a2)} C30,-140 -34,-132 -62,-104 C-84,-80 -86,-50 -74,-28 C-40,-12 34,-6 70,-16 C92,-34 104,-66 104,-92 C108,-112 ${f1([a1[0]+4,a1[1]+26])} ${f1(a1)} L${f1(t1)}Z`;
  // angootha doosri taraf se aata hai: sirf nok dikhti hai
  const bz=[[lerp(to[0],64,-.05),lerp(to[1],-150,-.05)],[64,-150],[34,-96]],bl=(o,s,w,p)=>L('M'+bz.map(v=>f1([v[0]+nx*o,v[1]+ny*o])).join(' L'),s,w,`opacity="${p}"`);
  return ungli([-66,-34],118,[36,30,20],[-34,-28],38,28,c,{nail:0,dim:.45})+BL(E(6,52,84,16,'#050308','opacity=".45"'),'b8')+ungli([64,-28],84,[40,34,22],[q+6,q+10],33,25,c,{dim:.16})+ungli([30,-20],88,[48,38,25],[q+3,q+8],38,28,c,{dim:.08})+ungli([-8,-20],92,[50,40,26],[q,q+6],39,29,c)+ungli([-46,-28],96,[48,38,25],[q-2,q+4],39,29,c)+
   mansP(D,c,BL(bl(-30,c[0],30,.7)+bl(24,c[2],20,.75),'b8')+gaanth([[-50,-34],[-10,-26],[30,-26],[66,-34,.85]],c)+nas([[[-44,-44],[-24,-80],[20,-118]],[[-8,-40],[4,-76],[34,-122]],[[28,-40],[36,-76],[48,-124]]],c)+BL(E(-70,-80,26,44,c[0],'opacity=".5"')+E(94,-76,18,40,c[0],'opacity=".45"')+E(14,-78,40,26,c[2],'opacity=".45"'),'b8'))}
 // pakad ke neeche daba hua chamda (neeche wale haath par rakho)
 const daba=()=>BL([[-50,66],[-10,76],[30,74],[62,56]].map(([x,y])=>E(x-2,y,20,9,'#1c0a05','opacity=".5"')).join(''),'b4');

 // chutki: angootha aur tarjani, baaki ungliyan mudi hui. on = jo pakda hai (178,14 ke paas)
 function chutki(who='g',{on=''}={}){const c=SKN[who],id='hc'+(++uid),D=`M-560,-44 C-360,-48 -230,-42 -150,-34 C-108,-34 -70,-50 -34,-60 C0,-68 38,-66 60,-52 C82,-36 90,-12 84,12 C76,36 50,48 18,50 C-20,52 -50,48 -84,42 C-110,38 -130,36 -150,38 C-240,46 -380,60 -560,68Z`;
  return ungli([14,22],44,[40,24,14],[74,66],37,29,c,{nail:0,dim:.5})+ungli([38,16],34,[42,25,15],[76,66],39,30,c,{nail:0,dim:.36})+ungli([54,4],24,[46,27,16],[78,66],41,31,c,{nail:0,dim:.2})+on+ungli([-46,18],20,[104,64,42],[-9,-15],50,32,c,{nail:-1,dim:.05})+ungli([58,-26],-20,[62,44,32],[26,34],41,28,c)+
   mans(D,c,id,gaanth([[62,-30],[74,-4],[58,22,.9]],c)+nas([[[-90,-24],[-20,-42],[42,-40]],[[-90,-8],[-20,-16],[54,-12]]],c)+BL(E(-150,-8,34,40,c[0],'opacity=".28"')+E(0,48,80,14,c[0],'opacity=".5"'),'b8'))}
 // upar se rakha/pakda hua haath: ungliyan seedhi neeche. naap purane wrapBig3 jaisa hi. angutha: 1 = daayin taraf dikhta angootha
 function dabao(who='m',{to=[150,-430],w=86,len=[92,104,100,80],sleeve=null,angutha=0}={}){const c=SKN[who],X=[-54,-19,17,50],ang=Math.atan2(to[1]+110,to[0]-4),nx=-Math.sin(ang),ny=Math.cos(ang),e=(p,h)=>[p[0]+nx*h,p[1]+ny*h],L0=Math.hypot(to[0]-4,to[1]+110),K=[4+Math.cos(ang)*46,-128+Math.sin(ang)*46],B=[4+Math.cos(ang)*Math.min(L0*.55,240),-128+Math.sin(ang)*Math.min(L0*.55,240)],kw=w*.36,k1=e(K,kw),k2=e(K,-kw),b1=e(B,w*.52),b2=e(B,-w*.52),t1=e(to,w*.55),t2=e(to,-w*.55);
  const D=`M${f1(t2)} L${f1(b2)} Q${f1(e([(K[0]+B[0])/2,(K[1]+B[1])/2],-w*.4))} ${f1(k2)} C-34,-150 -62,-132 -72,-104 C-82,-78 -80,-50 -73,-30 C-40,-14 38,-14 71,-28 C82,-56 82,-84 72,-108 C62,-132 42,-148 ${f1(k1)} Q${f1(e([(K[0]+B[0])/2,(K[1]+B[1])/2],w*.4))} ${f1(b1)} L${f1(t1)}Z`;
  const mid=[to[0]*.62,to[1]*.62-20],bz=[to,B,K,[4,-90]],bl=(o,s,h,p)=>L('M'+bz.map(v=>f1([v[0]+nx*o,v[1]+ny*o])).join(' L'),s,h,`opacity="${p}"`),r=nx>0?1:-1;
  return (angutha?ungli([56,-74],58,[46,34,24],[14,10],40,28,c,{nail:-1,dim:.1}):'')+BL(E(-4,Math.max(...len)*.5,78,14,'#050308','opacity=".22"'),'b8')+
   [3,2,1,0].map(i=>{const n=len[i]-4;return ungli([X[i],-30],90-(X[i]/54)*4,[n*.5,n*.38,n*.26],[(i-1.5)*3,(i-1.5)*3],i===3?33:38,i===3?25:29,c,{dim:i*.05})}).join('')+
   mansP(D,c,BL(bl(-r*w*.34,c[0],w*.34,.7)+bl(r*w*.28,c[2],w*.22,.75),'b8')+BL(E(-66,-76,22,46,c[0],'opacity=".55"')+E(26,-84,34,34,c[2],'opacity=".42"'),'b8')+gaanth(X.map((x,i)=>[x+2,-36,i===3?.85:1]),c)+nas([[[-50,-48],[-34,-84],[-10,-126]],[[-17,-46],[-9,-82],[2,-128]],[[18,-46],[16,-82],[12,-128]]],c))+(sleeve?tubeC(to,mid,w*1.9,w*1.55,sleeve,'#8A2F22'):'')}

 // khuli hatheli upar ki taraf, on = us par rakhi cheez
 function hatheli(who='g',{on='',curl=0}={}){const c=SKN[who],h=[c[0],'#D59A64','#F0BE8C'],id='hh'+(++uid),k=curl*.8;
  const D='M-560,-44 C-360,-48 -230,-42 -150,-36 C-108,-38 -74,-54 -34,-62 C6,-68 50,-66 80,-52 C104,-36 110,-8 106,16 C100,44 78,58 44,60 C4,64 -40,60 -84,50 C-112,42 -130,40 -150,42 C-240,50 -380,64 -560,72Z';
  const U=(p,a,l,w0,w1,d)=>ungli(p,a-k,l,[-k*.9,-k*.9],w0,w1,h,{nail:0,dim:d});
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-66" x2="0" y2="72"><stop offset="0" stop-color="#F0BE8C"/><stop offset=".5" stop-color="#D99C66"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`+U([70,-44],-16,[50,34,26],34,25,.12)+U([88,-24],-6,[62,42,30],38,28,.06)+U([92,2],3,[66,45,32],40,29,0)+U([84,28],12,[60,42,31],41,30,0)+ungli([-70,26],40,[72,46,33],[-24,-24-k*.4],50,31,h,{nail:0})+
   BL(P(D,`url(#${id})`)+CL(D,BL(E(30,-8,58,28,'#F9D3A8','opacity=".55"')+E(-40,44,70,20,c[0],'opacity=".45"')+[[78,-40],[92,-18],[94,6],[84,30]].map(([x,y])=>E(x,y,14,11,'#F8CFA4','opacity=".6"')).join('')+E(-150,0,30,42,c[0],'opacity=".22"'),'b8')+P(quad([-30,-46],[26,-20],[14,50],3),c[0],'opacity=".5"')+P(quad([20,-54],[52,-22],[104,-24],2.6),c[0],'opacity=".42"')+P(quad([14,-26],[56,0],[104,0],2.4),c[0],'opacity=".36"')+[[-132,-30],[-122,-27]].map(([x,y],i)=>L(`M${x},${y} q7,${28-i*4} 1,${56-i*8}`,c[0],2,`opacity="${.34-i*.12}"`)).join('')),'lock')+on}
 return {ungli,badhta,pakad,daba,chutki,dabao,hatheli}})();
reachBig3=(who='g',o={})=>o.palm?HaathN.hatheli(who,o):HaathN.badhta(who,{curl:Math.max(-.6,Math.min(1,(o.curl||0)/16))});
wrapBig3=(who='m',o={})=>HaathN.dabao(who,o);
pinchBig3=(who='g',o={})=>HaathN.chutki(who,o);
