const PJ=(k,P,o)=>kataar(k,P,o),raahPair=(x0,x1)=>{const m=PJ('meenu',[[x1,RAAHD+.12],[x0,RAAHD+.12]],{beej:4,teda:.12}),c=PJ('munni',[[x1,RAAHD-.2],[x0,RAAHD-.2]],{beej:9,teda:.4});return [m,c]};
SET.khet.nishaan=(g,C,t)=>{const r=DU.raah||'leti';if(r==='leti'){const [m,c]=raahPair(-9,9);for(const q of m)nishaan(g,C,'meenu','paala',q.x,q.d,q.rot,q.m);for(const q of c)if(q.x>(DU.khatam??-1e3))nishaan(g,C,'munni','paala',q.x,q.d,q.rot,q.m)}else for(const q of kataar('meenu',[[.15,1.5],[.15,60]],{beej:4,teda:.12}))nishaan(g,C,'meenu','paala',q.x,q.d,q.rot,q.m)};
const kh=(x,d,k)=>{const [X,y,s]=KHADA(x,d,k);return [X,y,s]};
dekho([
 {set:'khet',cam:RUKA(CAMM(0,14,.8,1.0,{sy:560,H:.5})),du:{laltein:[-.55,12,.6]},log:{dadi:{pose:'khade',jagah:kh(-.9,12),nazar:'gate',bhaap:false},guddu:{pose:'khade',jagah:kh(.2,12.2),bhaap:false}}},
 {set:'khet',cam:RUKA(CAMM(0,6.2,0,2,{sy:560,H:1.3})),du:{khatam:.1,laltein:[1.4,6,.6]}},
 {set:'khet',cam:RUKA(CAMM(0,6,.9,1,{sy:600,H:.35})),du:{raah:'khadi',laltein:[.62,7.2,.6]},log:{dadi:{pose:'khade',jagah:kh(.4,7.2),bhaap:false},guddu:{pose:'khade',jagah:kh(-.45,7),bhaap:false}}},
 {set:'khet',cam:RUKA({upar:300,x:0,d:RAAHD,Z:1,D:0,dz:0,cx:930,cy:560}),du:{khatam:.1,laltein:[1.4,6.2]}}
]);