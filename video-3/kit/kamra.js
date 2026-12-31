// Dadi ka kamra, video 3 (raat, January 1996). Lock wali bg3.js ke hisse yahan sirf use hote hain, badle nahi jaate.
// Baayin se: darwaza + raakh, bachchon ki khaat, laltein, Dadi ki khaat, khidki.
const JAGAH3={darwaza:[214,852],patti:[222,898],khaatG:[392,800,430],khaatD:[1330,800,560],laltein:[1238,972],khidki:[1600,338]};
const calJan=eval('('+calendar3.toString().replace('calendar3','calJan').replace('const k=i+4','const k=i').replace('अगस्त 1997','जनवरी 1996')+')');
// band darwaza: do palle, kundi, takhton ke beech se chaandni. (0,0) = chaukhat ka beech, zameen par
function darwaza3({chaand=1}={}){let s=BL(R(-172,-640,344,646,'#050308','opacity=".55"'),'b8');
 for(const d of [-1,1]){const x0=d<0?-132:2,cols=['#5b3a22','#6b4629','#543520','#634026'];for(let i=0;i<4;i++){const x=x0+i*32.6;s+=R(x,-600,31,598,cols[(i+(d>0?1:0))%4])+R(x+1,-600,3,598,'#b07b48','opacity=".28"')+[...Array(7)].map(()=>{const y=rr(-590,-40),h=rr(40,150);return L(`M${x+rr(6,26)},${y} q${rr(-4,4)},${h/2} ${rr(-3,3)},${h}`,rnd()>.4?'#2c190d':'#9a6a3e',1.5,'opacity=".5"')}).join('')}
  for(const y of [-520,-318,-104])s+=BL(R(x0-1,y,132,36,'#4a2d19')+R(x0-1,y,132,4,'#c08a54','opacity=".4"')+[16,64,112].map(k=>C(x0+k,y+18,5,'#1f1a17')+C(x0+k-1.4,y+16.4,1.8,'#a89c8c')).join(''),'lock')}
 s+=[-99.6,-67,-34.4,34.6,67.2,99.8].map((x,i)=>R(x-1.1,-596,i%2?1.6:2.4,592,'#a9d0f5',`opacity="${(.34*chaand).toFixed(2)}"`)).join('')+BL(R(-1.6,-598,4,594,'#cfe6ff',`opacity="${.75*chaand}"`),'b2')+R(-.6,-598,2,594,'#eaf5ff',`opacity="${.8*chaand}"`)+
  // neeche ki jhiri
  R(-130,-7,262,7,'#bcdcfb',`opacity="${.75*chaand}"`)+BL(R(-130,-12,262,14,'#9cc8f2',`opacity="${.6*chaand}"`),'b4')+
  // chaukhat
  BL(P('M-172,-644 H172 V-598 H-172Z','url(#wood3)')+P('M-172,-644 H-132 V6 H-172Z M134,-644 H172 V6 H134Z','url(#woodV)')+L('M-168,-640 H168','#d9a064',3,'opacity=".5"')+L('M-152,-590 C-156,-400 -148,-200 -152,-10 M153,-590 C149,-400 157,-200 153,-10','#2a170b',2,'opacity=".6"'),'layer');
 // kundi: lagi hui
 s+=BL([-74,62].map(x=>R(x,-374,18,44,'#23262a','rx="4"')+R(x+3,-371,4,38,'#8b949c','rx="2" opacity=".7"')).join('')+L('M-92,-352 H88','#15181b',19)+L('M-92,-352 H88','#59626b',13)+L('M-90,-356 H86','#dfe8ef',3,'opacity=".8"')+L('M-60,-352 V-326','#59626b',10)+C(-60,-320,8,'#59626b')+C(-62,-322,3,'#dfe8ef'),'lock');
 return s}
// raakh ki patti: chaukhat ke andar, farsh par
function patti3(w=344,h=72){const id='pt'+(++uid);const e=(k,f,o)=>{let d='';const N=46;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a),x=Math.sign(c)*Math.pow(Math.abs(c),.55)*w/2*k,y=Math.sign(s)*Math.pow(Math.abs(s),.7)*h/2*k;d+=(i?'L':'M')+(x+rr(-7,7)).toFixed(1)+','+(y+rr(-3,3)).toFixed(1)+' '}return P(d+'Z',f,o)};
 return BL(e(1.1,'#8d9298','opacity=".5"'),'b8')+BL(e(1,'#7d8288'),'b2')+BL(e(.97,'#c6cacd','transform="translate(0,-3)"')+e(.86,'#dfe2e3','transform="translate(6,-6)" opacity=".8"'),'b2')+[...Array(360)].map(()=>{const a=rnd()*6.283,r=Math.sqrt(rnd())*1.12;return C(Math.cos(a)*r*w/2,Math.sin(a)*r*h/2,rr(.8,2.6),rnd()>.45?'#eceeee':'#6f757b',`opacity="${rr(.35,.9).toFixed(2)}"`)}).join('')}
// ek nanha pair, upar se dekha hua. m = baayan/daayan. panja +y (hamari taraf) agar rot 180
const pairD=m=>`<g transform="scale(${m},1)"><path d="M-9,26 C-15,16 -11,4 -10,-6 C-10,-19 -3,-26 6,-25 C15,-24 17,-14 14,-3 C12,6 11,14 9,24 C7,35 -5,36 -9,26Z"/><ellipse cx="13" cy="-34" rx="5.6" ry="7"/><ellipse cx="4" cy="-36" rx="4" ry="5.2"/><ellipse cx="-3.4" cy="-33.4" rx="3.5" ry="4.6"/><ellipse cx="-9.4" cy="-28.6" rx="3.1" ry="4"/><ellipse cx="-14" cy="-22.6" rx="2.8" ry="3.4"/></g>`;
const chhapa=(x,y,rot,m,s,col,o)=>`<g transform="translate(${x},${y}) scale(${s},${s*.5}) rotate(${rot})" fill="${col}" opacity="${o}">${pairD(m)}</g>`;
// saada kambal
const KAMBAL=['#2b211b','#5a463a','#8d745e'];
const kambalDhaari=[...Array(9)].map((_,i)=>R(-700,-400+i*92,1400,9,'#c9b08a','opacity=".28"')).join('')+kp('sut');
// Meenu soyi hui, karwat par, muh hamari taraf. (0,0) = khaat ki patti, takiye ka baayan sira
function meenuSoyi(w=400){return BL(P('M-4,2 C-16,-34 6,-58 56,-56 C104,-60 132,-40 126,2Z','#cfc3a8')+L('M4,-8 C40,-2 90,-2 122,-8','#8A2F22',3,'opacity=".6"'),'layer')+`<g transform="translate(74,-86) scale(.82) rotate(-74)">${aankh({khuli:0},()=>meenu3({ex:'half',braids:false}))}</g>`+
 cloth3(`M96,4 C92,-60 122,-116 186,-122 C250,-136 300,-104 ${w-60},-92 C${w-10},-84 ${w},-40 ${w+4},4Z`,KAMBAL,[[170,-116,150,-60,168,4,18],[240,-122,236,-60,250,4,20],[318,-98,310,-50,322,4,16]],`<g transform="rotate(84)">${kambalDhaari}</g>`,96,w+4)}
