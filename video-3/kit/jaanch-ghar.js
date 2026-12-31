const C1=CAM(960,540,1,1),FC=SET.farsh3.CAM;
SET.farsh3.nishaan=(g,C,t)=>{const seedha=DU.kiske==='seedha',P1=seedha?[[.62,.12],[.75,.6],[1.0,1.0]]:[[.62,.1],[.55,.8],[.2,1.5],[.9,1.75],[1.6,1.45],[2.6,1.7],[3.1,1.1],[2.7,.7]];const on=(x,d)=>Math.abs(x-.62)<.44&&d<.45;for(const q of kataar('munni',P1.map(([x,d])=>[x,-d]),{teda:seedha?.1:.8,beej:5}))nishaan(g,C,'munni',on(q.x,-q.d)?'raakh':'farsh',q.x,q.d,q.rot,q.m,{o:on(q.x,-q.d)?1:.7});if(DU.dono)for(const q of kataar('meenu',[[1.4,-1.4],[.8,-1.1],[.7,-.1]],{teda:.2}))nishaan(g,C,'meenu',on(q.x,-q.d)?'raakh':'farsh',q.x,q.d,q.rot,q.m,{o:.8})};
SET.chaukhat.nishaan=(g,C,t)=>{const w=DU.kiske||'andar';if(w==='andar')[[-.12,.12,184,1],[.04,.48,176,-1],[-.1,.86,182,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'munni',x,d,r,m));else{[[-.28,.9,4,1],[-.1,.5,-3,-1],[-.27,.1,2,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'meenu',x,d,r,m));[[.12,.86,8,1],[.26,.5,-6,-1],[.13,.14,4,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'munni',x,d,r,m))}};
dekho([
 {set:'aangan3',cam:RUKA(CAMM(-.3,8,.75,1.05,{sy:560,H:.2})),du:{kaal:.6,gate:1},log:{meenu:{pose:'khade',jagah:KHADA(-.5,9),nazar:'neeche'}}},
 {set:'aangan3',cam:RUKA(CAMM(-.3,8,.75,1.05,{sy:560,H:.2})),du:{kaal:0,gate:.0,laltein:[.2,7,.6]},log:{dadi:{pose:'khade',jagah:KHADA(-.2,7)},guddu:{pose:'khade',jagah:KHADA(.9,7.2)}}},
 {set:'chaukhat',cam:RUKA(C1),du:{lakeer:5},log:{guddu:{pose:'khade',jagah:[560,1010,1.05],p:1,bhaap:false},meenu:{pose:'khade',jagah:[1370,1010,1.1],p:1,bhaap:false}}},
 {set:'chulha',cam:RUKA(C1),du:{kaal:1},log:{dadi:{},guddu:{}}},
 {set:'farsh3',cam:RUKA(FC(2.75,1.55,345)),du:{soye:['meenu','guddu','dadi']},log:{}},
 {set:'farsh3',cam:RUKA(FC(1.75,.95,560)),du:{laltein:0,subah:1,ghera:1,kiske:'seedha',dono:1,soye:['guddu','khaali']},log:{}}
]);
