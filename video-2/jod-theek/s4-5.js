// Scene 4 ka aakhri shot aur Scene 5 ka pehla shot, ek lagatar shot mein (3:35.8 se 3:42.5). scenes/s4.js padhta hai, badalta nahi.
// bash kit/r.sh "n=x/../../jod-theek/s4-5&name=s4-5"   shuru ke 40.08 s kaale hote hain, sirf uske baad ka hissa kaam ka hai
{const asli=kahani,J=43+10/24,LAMBA=3.375; // J = Scene 4 ka ant, LAMBA = Scene 5 ke pehle shot ki lambai
window.kahani=(n,opt,build)=>asli(n,opt,S=>{const q=build(S),[t0,z]=q.shots.at(-1),k=J+.8,g=z.log,d=q.du; // gate hawa se dheere band, phir k par charr se khulta hai. k = gate khulne ka samay (Scene 5: khul)
 const aur=(naam,kism,...x)=>{const v=g[naam][kism]??q.log[naam][kism]??'normal';g[naam]={...g[naam],[kism]:[...(Array.isArray(v)&&Array.isArray(v[0])?v:[[0,v]]),...x]}};
 g.guddu.nazar=[[0,'meenu'],[t0+.08,'neeche'],...g.guddu.nazar.slice(1)];g.meenu.nazar=[[0,'guddu'],[t0+1.3,'aag']]; // nazar bhi pichhle shot se judi
 aur('guddu','nazar',[k+.3,'gate']);aur('dadi','nazar',[k+.5,'gate']);aur('maa','nazar',[k+.4,'gate']);aur('guddu','ex',[k+.3,'scared']);aur('maa','ex',[k+.5,'scared']);
 d.gate.push([t0+.2,0,2.6],[k,.92,1.2]);d.gateKohra.push([t0+.4,.3,2.6],[k,1,1]);d.aag.push([J,.72,1.5]);d.hawaKam.push([J,.2,1]);d.hawa.push([k-.1,1.2,2.2]);d.aageKohra.push([J,1.3,3]);
 // camera: theek wahin se jahan pichhla shot khatam hota hai (3:35.8 par bhi cut nahi), phir ek hi narm mod mein peeche
 const P=q.shots.at(-2)[1].cam.at(-1)[1],C=CAM(1050,690,.82,1.27,{sy:560,D:34});
 z.cam=u=>camBich(P,C,u*u*(3-2*u));
 return {...q,end:J+LAMBA,parda:undefined,shots:[[0,{saaf:true,draw:g=>{g.fillStyle='#000';g.fillRect(0,0,1920,1080)}}],[t0,z]]}});
const s=document.createElement('script');s.src='../scenes/s4.js';document.body.append(s)}
