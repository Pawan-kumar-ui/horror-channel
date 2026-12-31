// Naye pose dekho: s.sh "n=pose&sheet=.1,1.1,.."
const L0=[406,790,1],LD=[1344,790,1];
const PQ=[
 [{laltein:1,meenuSoyi:0,daant:0},{meenu:{pose:'leti',jagah:L0,aankhBand:[[0,99]]},guddu:{pose:'leta',jagah:L0,nazar:[-7,4,0,0,0],ex:'scared',kram:1e4},dadi:{pose:'baithe',haath:'shawl',nazar:[-9,3,-2,0,0]}}],
 [{laltein:1,meenuSoyi:0,daant:0},{meenu:{pose:'khaat',nazar:'guddu'},guddu:{pose:'khaat',haath:'kambal',nazar:'meenu',ex:'scared'},dadi:{pose:'soyiPeeth',jagah:LD}}],
 [{laltein:1,meenuSoyi:0},{meenu:{pose:'peethJod',jagah:[694,803,.88],nazar:[6,1,1,0,0]},guddu:{pose:'peethJod',ulta:true,jagah:[540,803,.86],nazar:[6,1,1,0,0],ex:'scared'},dadi:{pose:'soyiPeeth',jagah:LD}}],
 [{laltein:1,meenuSoyi:0},{meenu:{pose:'khaat',haath:'pakda',nazar:'guddu'},guddu:{pose:'khaat',haath:'pakda',nazar:'meenu'},dadi:{pose:'raakh',haath:'dur',jagah:[470,1010,.95],nazar:'neeche'}}]];
{const S={n:0,L:[],total:PQ.length+1,kaunBola:()=>''};(async()=>{try{const shots=PQ.map(([du,log],i)=>({a:i,b:i+1,L:{},make:async()=>{await SET.kamra3.banao();await bhaapLao();KINARA??=await VIG();return {}},draw:async function(g,_,t,T){SHOT=this;DU=du;const q={set:'kamra3',cam:RUKA(CAM(960,540,1,1)),du};if(!this.log){this.log={};for(const k in log)this.log[k]=taiyarKaun(k,{p:1,bhaap:false,jagah:SET.kamra3.seat[k],...log[k]},9,S)}await dikhao(g,q,t,T,this,S)}}));start({rate:8e6,defs:DEFS_SAB(),shots,subs:[]})}catch(e){say(e.stack,'fail')}})()}
