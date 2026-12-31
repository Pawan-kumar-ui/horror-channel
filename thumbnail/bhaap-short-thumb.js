// "भाप" ke Short ka thumbnail, 1080x1920, saaye ke saath. bhaap-short-thumb.html?p=a,b  Hisse bhaap-thumb.js ke hi hain (wo file nahi badalti).
(async()=>{let s=await (await fetch('/thumbnail/bhaap-thumb.js')).text();const r=(a,b)=>{if(!s.includes(a))throw Error('nahi mila: '+a);s=s.split(a).join(b)};
r('R(-60,-60,2040,1200','R(-60,-60,2040,2040');r("'h,i,j,k,l'","'a,b'");r('width="1920" height="1080" viewBox="0 0 1920 1080"','width="1080" height="1920" viewBox="0 0 1080 1920"');r("R(0,0,1920,1080,'#000'","R(0,0,1080,1920,'#000'");
r('c.width=1920;c.height=1080','c.width=1080;c.height=1920');r("`bhaap-${'hijkl'.indexOf(k)+1}.jpg`",'`short-${k}.jpg`');
r('sh.width=1320;sh.height=Math.ceil(L.length/2)*380','sh.width=L.length*560+160;sh.height=970');r("const X=10+(i%2)*655,Y=10+Math.floor(i/2)*378;g.drawImage(c,X,Y,645,363);","const X=10+i*550,Y=0;g.drawImage(c,X,Y,540,960);g.drawImage(c,L.length*550+20,i*250+10,124,220);");
r('X+610,Y+328','X+500,Y+920');r('X+610,Y+343','X+500,Y+935');
r('const T={',`const beech=(y,sz,t,c)=>line(540,y,sz,t,c).replaceAll('<text ','<text text-anchor="middle" ');const T={
 a:()=>\`<g filter="url(#b4)">\${TR(-2060,-560,2.05,aanganPeeche({}))}</g>\`+INK(TR(690,1385,2.5,\`<g>\${faatak3({khula:1})}</g>\`))+R(-60,1370,1200,600,'#101a2c','opacity=".55"')+neela(.7)+raat(540,900,1350,[[0,'#e6fbff'],[.3,'#93bfdc'],[.6,'#3a5792'],[1,'#0e1640']])+R(400,645,580,745,'#0c5f7a','opacity=".55"')+lo(690,1000,740,'#2fd2f5',.85)+
  saaya(690,1440,1.32)+kohra(44,{y:1270,h:420,o:.45,c:[.5,.72,.85]})+gehra(540,120,900,.85)+lo(420,1800,900,'#ff8f3a',.5)+INK(TR(290,1580,2.45,gudduB({ex:'khula',lx:8,ly:-6})))+saans(290,1727,2.7,-1,3)+
  beech(215,205,'हम 5 थे...',SF)+beech(440,215,'भाप 4 की!',PL),
 b:()=>\`<g filter="url(#b8)">\${TR(-2060,-560,2.05,aanganPeeche({}))}</g>\`+neela(.75)+raat(540,1000,1400,[[0,'#cfeefb'],[.3,'#6f9cc0'],[.6,'#2c477f'],[1,'#0b1234']])+lo(700,1000,900,'#2fd2f5',.85)+
  saaya(700,2190,2.35)+kohra(44,{y:1200,h:500,o:.35,c:[.5,.72,.85]})+gehra(540,120,900,.85)+lo(420,1850,900,'#ff8f3a',.5)+INK(TR(320,1560,2.8,gudduB({ex:'khula',lx:8,ly:-6})))+saans(320,1726,3,-1,3)+
  beech(215,205,'हम 5 थे...',SF)+beech(440,215,'भाप 4 की!',PL),`);
const e=document.createElement('script');e.textContent=s;document.body.append(e)})().catch(e=>fetch('/fail',{method:'POST',body:String(e)}));
