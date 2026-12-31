const kh=(x,d,k)=>KHADA(x,d,k),C1=CAM(960,540,1,1),PK_=(x,o={})=>({pose:'khade',jagah:x,...o});
{const f=SET.khet.nishaan;SET.khet.nishaan=(g,C,t)=>{for(const q of kataar('meenu',[[4,6.2],[-7,6.2]],{teda:.2}))nishaan(g,C,'meenu','paala',q.x,q.d,q.rot,q.m);for(const q of kataar('munni',[[4,5.75],[-1.2,5.75]],{teda:.3,beej:4}))nishaan(g,C,'munni','paala',q.x,q.d,q.rot,q.m)}}
SET.chaukhat.nishaan=(g,C,t)=>{[[-.12,.12,184,1],[.04,.48,176,-1],[-.1,.86,182,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'munni',x,d,r,m))};
SET.farsh3.nishaan=(g,C,t)=>{const on=(x,d)=>Math.abs(x-.62)<.44&&d<.45;for(const q of kataar('munni',[[.62,.1],[.55,.8],[.5,1.5],[1.0,1.9],[2.2,1.8],[3.0,1.3],[3.2,.9]].map(([x,d])=>[x,-d]),{teda:.8,beej:5}))nishaan(g,C,'munni',on(q.x,-q.d)?'raakh':'farsh',q.x,q.d,q.rot,q.m,{o:on(q.x,-q.d)?1:.7})};
SET.kamra3.nishaan=(g,C,t)=>{};
const SAB=[
 {set:'kamra3',cam:RUKA(C1),du:{},log:{}},
 {set:'kamra3',cam:RUKA(C1),du:{laltein:0,subah:1},log:{}},
 {set:'farsh3',cam:RUKA(SET.farsh3.CAM(2.75,1.55,345)),du:{soye:['meenu','guddu','dadi']},log:{}},
 {set:'chaukhat',cam:RUKA(C1),du:{lakeer:5},log:{}},
 {set:'chulha',cam:RUKA(C1),du:{kaal:0},log:{dadi:{},guddu:{}}},
 {set:'aangan3',cam:RUKA(CAMM(-.3,8,.75,1.05,{sy:560,H:.2})),du:{kaal:.6,gate:1},log:{meenu:PK_(kh(.2,9),{nazar:'neeche'})}},
 {set:'khet',cam:RUKA(CAMM(-.6,7,1,1.05,{sy:600,H:.55})),du:{laltein:[.55,6.9,.6]},log:{dadi:PK_(kh(.1,7)),guddu:PK_(kh(1.2,7.1))}},
 {set:'nadi',cam:RUKA(CAMM(-.2,10,1,1,{sy:600,H:.5})),du:{kaal:1,naav:[-1.6,8.4,.18,-3],rassi:1},log:{meenu:PK_(kh(2.6,8.6),{nazar:'neeche'}),guddu:PK_(kh(3.3,8.2))}},
 {set:'nadi',cam:RUKA(CAMM(-1,12,1,.95,{sy:600,H:.5})),du:{naav:[-3,15,.1,0],laltein:[2.45,7.2,.6]},log:{meenu:{pose:'baithe',...NAAVMEIN(-3,15,0,1),kapde:[[0,{haath:'shawl'}]]},dadi:PK_(kh(2.1,7.2)),guddu:PK_(kh(3,7.5))}},
 {set:'neeche',cam:RUKA(C1),du:{},log:{}},
 {set:'yaad',cam:RUKA(C1),du:{},log:{}},
 {set:'flat',cam:RUKA(C1),du:{},log:{}}
];
{const p=+(new URLSearchParams(location.search).get('hissa')||0);dekho(SAB.slice(p*6,p*6+6))}
