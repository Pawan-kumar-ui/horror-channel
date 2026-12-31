// Scene 2: railgaadi. Teen shaam pehle: paanchon ki bhaap hai, asli Meenu ki bhi. Babuji ka chehra khula.
kahani(2,{lead:1.2,tail:2.9,gaps:{4:.5,6:.5,7:.5,8:.3,9:.4,10:.6,12:2,13:.5,14:.4,16:.5,17:.5}},S=>{const A=S.at,E=S.end;
 const gh=t=>t*2.5,R1=o=>t=>{const a=gh(t)+o;return [950+330*Math.cos(a),955+(Math.sin(a)>0?140:82)*Math.sin(a)]},U1=o=>t=>Math.sin(gh(t)+o)>0;
 const g=[1,2,3,4,5].map(k=>A(7,k)),dekha=A(8)+.5,khula=A(8,1)-1.1,gayab=A(13,1)-.9,D='dadi',M='maa',G='guddu',N='meenu',B='babuji';
 const log={dadi:{ex:[[0,'love'],[A(8),'stern'],[A(14)-.5,'love'],[A(16)-.4,'stern']],nazar:[[0,'aag'],[A(2,3),'maa'],[A(5),'guddu'],[A(7),'guddu'],[A(8),'aag'],[A(12),'guddu'],[E(12)+.4,'aag'],[A(14),'guddu'],[A(14,2),'aag'],[A(16),'meenu'],[A(18),'guddu'],[A(18,1)-.2,'neeche']],bhaapAur:[g[0]]},
  maa:{nazar:[[0,'aag'],[A(2,3),'dadi'],[A(5),'guddu'],[A(7),'aag'],[A(10),'guddu'],[A(12),'dadi'],[A(15),'meenu'],[A(16),'dadi']],bhaapAur:[g[1]],haath:'shawl'},
  guddu:{nazar:[[0,'aag'],[A(7),'dadi'],[g[1]-.3,'maa'],[g[2]-.3,'meenu'],[g[3]-.3,'babuji'],[A(8),'gate'],[A(10),'dadi'],[E(12),'aag'],[A(13)-.1,'gate'],[E(13)+.3,'dadi']],ex:[[0,'normal'],[dekha,'scared'],[A(14),'normal'],[A(16,1),'scared']],bhaapAur:[g[2]]},
  meenu:{nazar:[[0,'guddu'],[A(7),'guddu'],[A(8),'aag'],[A(10),'dadi'],[A(15),'dadi'],[A(17),'guddu'],[A(18),'dadi']],ex:[[0,'normal'],[A(12),'scared']],bhaapAur:[g[3]]},
  babuji:{muffler:'gale',neele:false,nazar:[[0,'aag'],[A(3),'guddu'],[A(7),'guddu'],[A(8),'aag'],[A(10),'dadi'],[A(12),'dadi'],[A(16),'aag']],ex:[[0,'normal'],[A(12),'stone']],bhaapAur:[g[4]]}};
 const saaf5={dadi:{bhaapBand:[[g[0]-1.6,99]]},maa:{bhaapBand:[[g[0]-1.6,99]]},guddu:{bhaapBand:[[g[0]-1.6,99]]},meenu:{bhaapBand:[[g[0]-1.6,99]]},babuji:{bhaapBand:[[g[0]-1.6,99]]}};for(const k in saaf5){saaf5[k].bhaapAur=[g[SAB5.indexOf(k)]]}
 const daud={guddu:{jagah:R1(0),ulta:U1(0),pose:daudPose(.56),ex:'laugh',nazar:'cam',saansPer:.62,bhaapZor:.9,bhaap:[...Array(40)].map((_,i)=>A(5)-1+i*.42),chhaya:true},meenu:{jagah:R1(1.25),ulta:U1(1.25),pose:daudPose(.6,3),ex:'laugh',nazar:'cam',bhaap:[...Array(40)].map((_,i)=>A(5)-.8+i*.5)}};
 const saayaKandha={saaya:{jagah:[1560,1330,1.45],p:1.42,fog:0,roshni:0,pose:'peethKhade',bhaap:false,chhaya:false,kad:1}};
 return {k:{g,dekha,khula,gayab},du:{aag:1.05,gate:[[0,0],[khula,.9,1.5],[A(14)-.3,.0,1.2]],hawa:[[A(3)+.4,1,2.6],[khula+.2,.9,1.8],[gayab-.35,1.7,1.6],[A(18,1)+.2,.9,2]],koi:[[0,0],[khula+.7,1,1.4],[gayab,0,.28]],gateKohra:[[0,0],[khula+.4,1,1.4],[gayab+.8,.6,1]]},log,
 parda:[[0,0,0,.7],[S.total,.9,0,0]],
 shots:[
  [0,{set:'gaon',cam:JAO(CAM(960,560,.4,1,{D:-30}),CAM(1040,600,.4,1.22,{D:30,dz:.1})),log:[]}],
  [A(1,1)-.3,{cam:JAO(CAM(300,560,.6,1.35,{sx:560,D:-150,dz:.1}),CAM(930,650,.8,1.1,{sy:560})),du:{aageKohra:1.6}}],
  [A(2,1)-.2,{cam:RAH([[0,CAM(930,650,.8,1.1,{sy:560})],[A(2,3)-.5,MUKH(D,1.75,{D:-90,sx:900}),1.5],[A(2,4)-.35,MUKH(M,1.75,{D:-40}),.95],[A(2,5)-.45,MUKH(B,1.75,{D:70,sx:1000}),1.15],[A(2,6)-.4,MUKH(N,1.75,{D:30}),1.0],[A(2,7)-.35,MUKH(G,1.9,{D:0}),1.2]])}],
  [A(3)-.25,{cam:JAO(MUKH(B,1.5,{sx:1230,sy:470,D:70}),MUKH(B,1.62,{sx:1120,sy:480,D:40}))}],
  [A(4)-.25,{cam:DHEERE(MUKH(G,2.5,{sx:1040,sy:560}),.05),log:{maa:{},guddu:{bhaap:[A(4,1)+.1,A(4,1)+.75,A(4,1)+1.4,A(4,2)+.1,A(4,2)+.7],bhaapZor:1.3,muh:[[A(4,1),A(4,1)+.4,1],[A(4,1)+.7,A(4,1)+1.1,1],[A(4,1)+1.4,A(4,1)+1.8,1],[A(4,2),A(4,2)+.9,1]],nazar:'meenu'},meenu:{ex:'laugh',nazar:'guddu'}}}],
  [A(5)-.5,{cam:JAO(CAM(930,790,.9,1.28,{D:-40,sy:560}),CAM(990,790,.9,1.36,{D:40,sy:560})),log:{dadi:{ex:'laugh'},maa:{ex:'laugh'},...daud,babuji:{}}}],
  [A(6)-.25,{cam:JAO(CAM(1010,760,.95,1.62,{D:20,sy:520}),CAM(930,760,.95,1.55,{D:-40,sy:520})),log:{dadi:{ex:'laugh'},maa:{ex:'laugh'},...daud,babuji:{}}}],
  [A(7)-.4,{cam:RAH([[0,CAM(930,640,.8,1.2,{sy:560})],[A(7)-.3,CAM(925,650,.8,1.08,{sy:565}),1.5]]),log:saaf5}],
  [A(8)-.3,{cam:RAH([[0,BICH([G,N],1.75,{sy:520,D:10})],[A(8,1)-1.0,CAM(1264,610,.32,1.62,{sx:1010,sy:520,D:62,dz:.12}),2.1]])}],
  [A(8,2)-.2,{set:'gateSe',cam:JAO(CAM(900,740,.7,1.08,{sx:860,sy:570,D:-40}),CAM(900,740,.7,1.17,{sx:840,sy:560,D:20})),log:{babuji:{},dadi:{},meenu:{pose:'peeth'},guddu:{},maa:{pose:'peeth'},...saayaKandha}}],
  [A(9)-.2,{cam:DHEERE(MUKH(G,2.6,{sy:560}),.04)}],
  [A(9,1)-.25,{cam:RUKA(CAM(1266,612,.33,2.5,{sy:520,D:62})),log:[],du:{saafKohra:.55}}],
  [A(10)-.4,{cam:DHEERE(BICH([G,M],1.9,{x:40}),.05)}],
  [A(11)-.2,{cam:JAO(MUKH(D,1.7,{sx:760,sy:420,D:-60}),MUKH(D,2.3,{sx:840,sy:260,D:-40})),log:{dadi:{sthir:.8,nazar:'aag'},maa:{}}}],
  [A(12)-.35,{cam:DHEERE(MUKH(D,2.7,{sx:920,sy:560,D:-40}),.06),log:{dadi:{}}}],
  [A(13)-.45,{cam:RAH([[0,MUKH(G,1.9,{sx:760,sy:560})],[gayab-1.5,CAM(1264,610,.32,1.75,{sx:980,sy:520,D:62,dz:.12}),1.3]])}],
  [A(14)-.4,{cam:RAH([[0,BICH([D,M],1.6,{sx:940,D:-60})],[A(14,2)-.3,MUKH(D,2.2,{sx:900,D:-40}),1.6]])}],
  [A(14,3)-.3,{cam:JAO(CAM(930,880,1,1.7,{sx:1200,sy:820,D:50}),CAM(700,790,.95,1.5,{sx:900,sy:600,D:-50}))}],
  [A(15)-.3,{cam:DHEERE(MUKH(N,2.4,{sx:1010,sy:560}),.05)}],
  [A(16)-.4,{cam:DHEERE(MUKH(D,3,{sx:940,sy:570,D:-40}),.07),log:{dadi:{}}}],
  [A(16,2)-.3,{set:'gateSe',cam:JAO(CAM(890,770,.75,1.05,{sy:570}),CAM(890,770,.75,1.3,{sy:560})),log:{babuji:{},dadi:{},meenu:{pose:'peeth'},guddu:{pose:'peeth'},maa:{pose:'peeth'}}}],
  [A(17)-.35,{cam:DHEERE(BICH([G,N],2.1,{sy:560,x:-60}),.05)}],
  [A(18)-.3,{cam:DHEERE(MUKH(D,2.1,{sx:880,sy:520,D:-50}),.05)}],
  [A(18,1)-.2,{cam:JAO(CAM(1262,620,.33,1.5,{sx:980,sy:530,D:40}),CAM(1266,612,.33,2.1,{sx:970,sy:520,D:62})),log:[],du:{gate:0,saafKohra:.35,koi:0,gateKohra:.5}}]
 ]}});
