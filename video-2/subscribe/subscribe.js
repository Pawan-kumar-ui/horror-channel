// Subscribe ki patti (mele mein latakta lakdi ka board) aur aakhir ka QR card. ?p=patti | aakhir | youtube
// Akshar aur logo brand/ se aate hain, brand ki koi file badli nahi jaati.
{
const PP=new URLSearchParams(location.search).get('p')||'patti';
const rr=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const rassi=(x,y0,y1)=>L(`M${x},${y0} L${x},${y1}`,'#1a0f08',13)+L(`M${x},${y0} L${x},${y1}`,'#b98d55',8)+L(`M${x},${y0} L${x},${y1}`,'#7b5730',8,'stroke-dasharray="4 9" stroke-linecap="butt"');
// lakdi ka board, (0,0) = upar baayan kona
function board(w,h,oonchi){const i='bd'+(++uid);let o=rassi(70,-oonchi-360,14)+rassi(w-70,-oonchi-360,14);
 o+=rr(-7,-7,w+14,h+14,24,'#120a06')+`<clipPath id="${i}">${rr(0,0,w,h,18,'#fff')}</clipPath><g clip-path="url(#${i})">`;
 const n=3;for(let k=0;k<n;k++){const y=k*h/n;o+=rr(0,y,w,h/n-3,0,['#7a4a25','#6d4020','#75451f'][k]);for(let j=0;j<4;j++)o+=L(`M0,${y+12+j*h/n/4.4} C${w*.3},${y+4+j*h/n/4} ${w*.6},${y+24+j*h/n/4.6} ${w},${y+10+j*h/n/4.4}`,'#472811',2,'opacity=".55"')}
 o+=rr(0,0,w,6,0,'#b57a45','opacity=".8"')+`</g>`;
 for(const [x,y] of [[70,22],[w-70,22]])o+=C(x,y,10,'#2b2a30')+C(x-2,y-3,4,'#b9b4bd');return o}
function logoGol(cx,cy,r){const i='lg'+(++uid);return C(cx,cy,r+9,'#120a06')+C(cx,cy,r+5,'#ffdf1f')+`<clipPath id="${i}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><image href="../../brand/final/logo.png" x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" clip-path="url(#${i})"/>`}
const naam1=(x,y,s)=>naam('SCARY',x,y,s,{c:'#ff3a26',a2:'#8c0f0a'})+naam('GUNGUN',x+(naamW('SCARY')+46)*s,y,s,{});
const naam1W=s=>(naamW('SCARY')+46+naamW('GUNGUN'))*s;
const beech=(cx,y,s,t,c)=>`<text x="${cx}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
function patti(){const w=850,h=230,s=.42,x=250;return `<g filter="url(#chh)">`+board(w,h,140)+logoGol(122,122,88)+naam1(x,44,s)+
 rr(x-2,130,naam1W(s)+4,78,39,'#120a06')+rr(x+3,134,naam1W(s)-6,68,34,'#e3221b')+rr(x+20,139,naam1W(s)-40,10,5,'#ff7d6d','opacity=".7"')+beech(x+naam1W(s)/2,185,46,'सब्सक्राइब कर लो','#fff')+`</g>`}
// Akela QR UPI (paise) jaisa lagta hai, isliye upar logo ke saath bada "सब्सक्राइब करो" (user, 27 December 2026)
function qrCard(c){const n=QR_K.length,q=4*c,w=n*c+2*q,H=112,F=78,h=H+w+F;let d='';QR_K.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='1')d+=`M${q+x*c},${H+q+y*c}h${c}v${c}h-${c}z`}));
 return `<g filter="url(#chh)">`+rassi(150,-340,10)+rassi(w-60,-340,10)+rr(-8,-8,w+16,h+16,22,'#120a06')+rr(0,0,w,h,15,'#f7eed8')+`<path d="${d}" fill="#0d0a10" shape-rendering="crispEdges"/>`+
 `<path d="M0,${H} V15 Q0,0 15,0 H${w-15} Q${w},0 ${w},15 V${H}Z" fill="#e3221b"/><path d="M0,${H+w} H${w} V${h-15} Q${w},${h} ${w-15},${h} H15 Q0,${h} 0,${h-15}Z" fill="#2a1a10"/>`+
 beech(w/2+58,76,58,'सब्सक्राइब करो','#fff')+beech(w/2,H+w+52,38,'स्कैन करो, चैनल खुल जाएगा','#ffdf1f')+logoGol(62,58,62)+[[150,13],[w-60,13]].map(([x,y])=>C(x,y,9,'#2b2a30')+C(x-2,y-3,4,'#b9b4bd')).join('')+`</g>`}
const dibba=(x,y,w,h,r,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" fill-opacity=".08" stroke="#8cf3ff" stroke-width="4" stroke-dasharray="16 12"/>`+t.map((l,i)=>beech(x+w/2,y+h/2+(i-(t.length-1)/2)*46+12,36,l,'#c9fbff')).join('');
const D=`<filter id="chh" x="-20%" y="-60%" width="140%" height="220%"><feDropShadow dx="0" dy="10" stdDeviation="11" flood-color="#000" flood-opacity=".6"/></filter>`;
const SAAF={board:()=>`<g transform="translate(40,520)">${patti()}</g>`,qr:()=>`<g transform="translate(40,360)">${qrCard(13)}</g>`,naam:()=>naam1(40,60,.72)};
let IN=SAAF[PP]?SAAF[PP]():PP==='patti'?`<image href="_mela.png" width="1920" height="1080"/><g transform="translate(1025,66) rotate(1.2 425 -100)">${patti()}</g>`
 :`<image href="_aakhir.png" width="1920" height="1080"/><g transform="translate(130,34)">${qrCard(13)}</g><g transform="translate(${740+(1070-naam1W(.72))/2},56)">${naam1(0,0,.72)}</g>`+
 (PP==='youtube'?dibba(740,212,780,439,8,['यहाँ YouTube का बटन:','पिछली वीडियो'])+dibba(1560,312,240,240,120,['Subscribe','बटन']):'');
document.getElementById('stage').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs>${DEFS3}${SK_G}${SK_D}${SK_X}${BGDEFS}${GG_DEFS}${D}</defs>${IN}</svg>`;
}
