const kataarK=(k,P,o)=>kataar(k,P,o);
SET.kamra3.nishaan=(g,C,t)=>{if(DU.pairNahi)return;const L=[[.7,.45],[.8,1.15],[1.25,1.5],[2,1.75],[2.7,1.9]];for(const q of kataar('munni',L.map(([x,d])=>[x,3.2-(3.2-d)]),{teda:.7,beej:3}))nishaan(g,C,'munni',q.x<1.05&&q.d<.95?'raakh':'farsh',q.x,q.d,180-q.rot,q.m,{o:q.x<1.05&&q.d<.95?1:.62})};
SET.chaukhat.nishaan=(g,C,t)=>{const w=DU.kiske||'andar';if(w==='andar')[[-.12,.12,184,1],[.04,.48,176,-1],[-.1,.86,182,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'munni',x,d,r,m));else{[[-.28,.9,4,1],[-.1,.5,-3,-1],[-.27,.1,2,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'meenu',x,d,r,m));[[.12,.86,8,1],[.26,.5,-6,-1],[.13,.14,4,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'munni',x,d,r,m))}};
const C1=CAM(960,540,1,1);
dekho([
 {set:'kamra3',cam:RUKA(C1),du:{laltein:1},log:{}},
 {set:'kamra3',cam:RUKA(C1),du:{laltein:.0},log:{}},
 {set:'kamra3',cam:RUKA(C1),du:{laltein:0,subah:1,meenuSoyi:0,pairNahi:0},log:{guddu:{pose:'khade',jagah:[800,1040,.98],p:1,bhaap:false},dadi:{pose:'khade',jagah:[1130,1040,.98],p:1,bhaap:false}}},
 {set:'chaukhat',cam:RUKA(C1),du:{lakeer:5},log:{guddu:{pose:'khade',jagah:[560,1010,1.05],p:1,bhaap:false},meenu:{pose:'khade',jagah:[1370,1010,1.1],p:1,bhaap:false}}},
 {set:'chaukhat',cam:RUKA(C1),du:{kiske:'bahar',lakeer:5},log:{}},
 {set:'chaukhat',cam:RUKA(C1),du:{khula:0,laltein:1,raakh:0},log:{}}
]);
