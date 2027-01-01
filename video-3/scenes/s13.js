// Scene 13: sirf andar aate hue. Aaj ka flat, adhoori lori, "Phir?", aur chaukhat par Dadi ke nishaan.
const DU13={x:.02,d:-.085};
kahani(13,{lead:1.4,tail:11.6,gaps:{1:.6,2:.7,3:1.2,6:.9,7:.5,8:4.9,9:.5}},S=>{const A=S.at,E_=S.end;
 const p2=A(2)-.4,p2b=A(2,2)-.3,g3=A(3)-.35,g3b=A(3,2)-.35,g4=A(4)-.3,ruk=Math.ceil(E_(4)-.15)+.02,gh=ruk-1.35,chup_=ruk+.75,phir=A(5),l6=A(6)-.35,l7=A(7)-.45,sub=A(7,1)-.35,ung=A(7,2)-.3,l8=A(8)-.5,kaala=E_(8)+1.1,ant=kaala+3.05;
 const BJ=[600,838,1.0],du={lamp:.62,raakh:0,ghadi:[2,40],ghadiBand:ruk};
 const bada={pose:'palang',jagah:BJ,bhaap:false,ex:[[0,'normal'],[A(2,1),'sad'],[g4,'sad'],[phir+.12,'sad'],[phir+1.5,'half']],nazar:[[0,[-3,7,-1,0,3]],[A(2,1)+.4,[-6,3,-3,0,0]],[p2b+.1,[8,-4,4,2,-4]],[g4+.8,[2,8,1,0,5]],[chup_,[0,6,0,0,3]],[phir+.18,[0,-1,0,0,-2]],[phir+.9,[0,0,0,0,0]]],khul:[[0,1],[phir+.1,1],[phir+.2,1],[phir+.85,1],[phir+1.35,0,.5]],aansu:[[0,0],[g4+1.0,0],[g4+1.8,1,.8]]};
 const log={bada},DN=[['dadi',-.12,.12,184,1],['dadiD',.05,.48,176,-1],['dadi',-.1,.86,182,1]];
 SET.chaukhat26.nishaan=(g,C,t)=>{if(DU.dadiNish)for(const [k,x,d,r,m] of DN)chkNishaan(g,C,k,x,d,r,m)};
 return {parda:[[l7-.02,.4,.12,.45],[sub,.25,.1,.4],[kaala,.05,2.95,.7]],
 tracks:len=>AW3(S,len,{jheengur:[[0,0]],tr:[[ghadiSun(len,ruk),[[0,.22],[p2,.16],[g3,.12],[gh-.1,.2],[gh,.42],[ruk,.42]],.12],[shaharSun(len),[[0,.6],[gh-.2,.5],[gh,.3],[ruk,0],[l6,0],[l6+1,.22],[l7,.22],[sub,0]]],
  [loriSun(len,[[1,A(3)-.05,E_(3,1)+.3],[2,A(3,2)-.05,E_(3)+.5]]),.05,.4],[raakhKanSun(len,l7+.4,sub-.1),[[0,0],[l7,.22],[sub-.3,.22],[sub,0]],.12],
  [chidiyaSun(len,sub+.1,S.total-1.5,.8),[[0,0],[sub,0],[sub+.6,.09],[ung,.08],[l8,.07],[kaala-.05,.07],[kaala,0],[ant,0],[ant+1,.13],[S.total-2.5,.13],[S.total-.2,0]],.3]],
  dhun:{bich:[[0,0],[.8,.045],[g3-.3,.045],[g3+.4,0]],chup:[[g3+.6,S.total]]}}),
 shots:[
  [0,{set:'flat',du,log:{},cam:(u,T)=>camBich(CAM(1604,372,1,3.7),CAM(902,356,1,3.0),naram(T,1.2,A(1)+2.1))}],
  [p2,{set:'flat',du,log,cam:JAO(CAM(960,560,1,1.06),CAM(860,585,1,1.3))}],
  [p2b,{set:'flat',du,log,cam:JAO(CAM(730,560,1,2.0),CAM(760,520,1,2.15))}],
  [g3,{set:'flat',du,log,cam:DHEERE(CAM(630,570,1,2.9),.06)}],
  [g3b,{set:'flat',du,log,cam:JAO(CAM(760,470,1,2.4),CAM(850,400,1,2.7))}],
  [g4,{set:'flat',du,log,cam:DHEERE(CAM(604,556,1,4.1),.06)}],
  [gh,{set:'flat',du,log:{},cam:DHEERE(CAM(1250,250,1,6.2),.03)}],
  [chup_,{set:'flat',du:{...du,lamp:.42},log,cam:DHEERE(CAM(563,575,1,4.0),.05)}],
  [l6,{set:'flat',du:{...du,lamp:.5},log,cam:(u,T)=>camBich(CAM(690,620,1,1.85),CAM(902,356,1,3.4),naram(T,A(6,1)-.3,A(6,1)+1.6))}],
  [l7,{lao:async()=>({bg:await dhundhla(CAM(960,880,1,1.9),0,S,{set:'chaukhat26',du:{khula:0,raat:1,raakh:0}}),h:await cheez(mutthiBada(),[-900,-900,1500,1300],1.3,[500,200,700],1.1),dh:await chitra(raakhDher(),[-340,-90,680,180],2),ag:await chitra(agarbatti(),[-50,-110,100,130],7)}),draw:async(g,t,T,sh)=>{const L=sh.L,x=720+t*74,y=450+Math.sin(T*2.1)*5;bichhao(g,L.bg,t,{z:1.12,x:-t*7});poora(g);g.drawImage(L.dh.b,230,850,x+200-230,205);g.drawImage(L.ag.b,1360,610,360,468);rakhCheez(g,L.h,T,{x:x-20,y:y-60,s:1.42,R:.9});raakhDhaar(g,T,x+44,y+122,400,{n:260,w:46,s:4});golaRoshni(g,900,560,1350,.98)}}],
  [sub,{set:'chaukhat26',du:{khula:1,raakh:1,dadiNish:1,dhoop:[[0,0],[sub,.15],[sub+3,.55,3]]},log:{},cam:JAO(CAM(930,880,1,2.0),CAM(950,925,1,2.35))}],
  [ung,{set:'upar5',du:{kism:'khuli',dhoop5:.55,andhera5:0,nish5:[['dadi',0,0,180,1]]},log:{},cam:JAO(UP5(2900,0,-.02),UP5(5000,DU13.x,DU13.d))}],
  [l8,{set:'chaukhat26',du:{khula:1,raakh:1,dadiNish:1,dhoop:.5},log:{},cam:JAO(CAM(945,655,1,1.36),CAM(935,645,1,1.46))}],
  [ant-.1,{set:'chaukhat26',du:{khula:1,raakh:1,dadiNish:1,dhoop:[[0,.55],[ant,.55],[S.total-3,1,14]]},log:{},cam:JAO(CAM(1240,612,1,1.12),CAM(1270,622,1,1.17))}]
 ]}});
