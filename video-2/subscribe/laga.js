// Subscribe ka board (Scene 3) aur QR card (Scene 14) chalti tasveer par. Tasveerein: board.png, qr.png, naam.png (namoona.html?p=board|qr|naam).
// Dono rassi par latakte hain: upar se girte hain, thoda jhoolte hain.
const SUBT={};const subT=async n=>SUBT[n]??=await createImageBitmap(await (await fetch('/video-2/subscribe/'+n+'.png')).blob());
// t = aane ke baad ke second. girna: upar se neeche, halka sa uchhaal; jhool: dheere dheere shaant
const subGir=t=>t<=0?1:t<.42?1-(t/.42)**2:-.07*Math.exp(-(t-.42)*5)*Math.abs(Math.sin((t-.42)*8.5));
const subJhool=(t,k)=>t<.3?0:k*Math.exp(-(t-.3)*.85)*Math.sin((t-.3)*4.2);
async function subBoard(g,T,aaya,gaya){const t=T-aaya,j=T-gaya;if(t<0||j>.5)return;const b=await subT('board'),up=subGir(t)*-420-(j>0?420*(j/.45)**2:0);
 g.save();g.setTransform(1,0,0,1,0,0);g.translate(1450,-260);g.rotate((1.1*Math.min(1,t/.6)+subJhool(t,2.2))*Math.PI/180);g.translate(-1450,260+up);g.drawImage(b,1025-40,66-520);g.restore()}
async function subQR(g,T,aaya){const t=T-aaya;if(t<0)return;const b=await subT('qr'),n=await subT('naam');
 g.save();g.setTransform(1,0,0,1,0,0);g.save();g.translate(397,-320);g.rotate(subJhool(t,1.1)*Math.PI/180);g.translate(-397,320+subGir(t)*-800);g.drawImage(b,130-40,34-360);g.restore();
 const a=Math.max(0,Math.min(1,(t-.7)/.7));if(a>0){g.globalAlpha=a*a*(3-2*a);g.drawImage(n,786-40,-4-(1-a)*14)}g.restore()}
