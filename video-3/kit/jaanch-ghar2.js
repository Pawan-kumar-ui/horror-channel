const C1=CAM(960,540,1,1),FC=SET.farsh3.CAM;
SET.chaukhat.nishaan=(g,C,t)=>{[[-.12,.12,184,1],[.04,.48,176,-1],[-.1,.86,182,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'munni',x,d,r,m));[[.4,.9,4,1],[.62,.5,-3,-1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'meenu',x,d,r,m));[[-.7,.7,184,1]].forEach(([x,d,r,m])=>chkNishaan(g,C,'bada',x,d,r,m))};
SET.farsh3.nishaan=(g,C,t)=>{for(const q of kataar('munni',[[.62,-.12],[.75,-.6],[1.0,-1.0]],{teda:.1,beej:5}))nishaan(g,C,'munni',q.x>1?'farsh':'raakh',q.x,q.d,q.rot,q.m)};
dekho([
 {set:'aangan3',cam:RUKA(CAMM(-.3,8,.75,1.05,{sy:560,H:.2})),du:{kaal:.6,gate:1},log:{meenu:{pose:'khade',jagah:KHADA(.2,9),nazar:'neeche'}}},
 {set:'chaukhat',cam:RUKA(C1),du:{lakeer:5},log:{}},
 {set:'chaukhat',cam:RUKA(CAM(960,900,1,2.4)),du:{lakeer:5},log:{}},
 {set:'farsh3',cam:RUKA(FC(1.75,.95,560)),du:{laltein:0,subah:1,ghera:1,soye:['guddu','khaali']},log:{}},
 {set:'chulha',cam:RUKA(C1),du:{kaal:0},log:{dadi:{},meenu:{pose:'lipti'},maa:{},babuji:{kapde:[[0,{haath:'taap',jhola:false}]]}}},
 {set:'kamra3',cam:RUKA(C1),du:{laltein:0,subah:1,meenuSoyi:0},log:{guddu:{pose:'khade',jagah:[800,1040,.98],p:1,bhaap:false}}}
]);
