// namoona/raakh.js (lock) se kit/raakh5.js banata hai: wahi shot, par samay scene ke hisaab se. Chalao: node video-3/kit/bana-raakh5.js
const fs=require('fs'),p='D:/Horror/video-3/';let s=fs.readFileSync(p+'namoona/raakh.js','utf8');
const rep=(a,b,all)=>{if(!s.includes(a))throw Error('nahi mila: '+a.slice(0,80));s=all?s.split(a).join(b):s.replace(a,()=>b)};
s=s.slice(0,s.indexOf('// ---------- awaaz'));
rep("const KUL=12,PHENK=2.75,TIKI=3.0,DADIBOL=7.3,MUD=8.6,CHHUA=5.95,JHAD=10.55;","let KUL=12,PHENK=2.75,TIKI=3.0,DADIBOL=7.3,MUD=8.6,CHHUA=5.95,JHAD=10.55,KHULI=4.55,JAAGI=0,BOLI=[],HB=[3.02,3.85],HC=[3.3,4.35],HD=[3.35,4.6],HH=[3.7,4.9];");
// raakh kahan kab tikti hai
rep("baal:B(TIKI+.02,TIKI+.85)","baal:B(...HB)");rep("chehra:B(TIKI+.3,TIKI+1.35)","chehra:B(...HC)");rep("dhad:B(TIKI+.35,TIKI+1.6)","dhad:B(...HD)");rep("haath:B(TIKI+.7,TIKI+1.9)","haath:B(...HH)");
rep("te=TIKI+.05+clamp((p[1]+120)/560)*1.0+hash(i+.9)*.55","te=(R=>lerp(R[0]+.05,R[1],hash(i+.9)))(p[3]==='dhad'?HD:p[3]==='chehra'?HC:p[3].startsWith('baazu')?HH:HB)");
rep("ts=PHENK+hash(i+.7)*.1","ts=Math.max(PHENK+hash(i+.7)*.1,te-3.6)");
rep("P0[0],X,e)","ts>PHENK+.2?X-260-200*hash(i+.13):P0[0],X,e)");rep("lerp(P0[1],Y,u*u*.65+u*.35)","lerp(ts>PHENK+.2?Y-130-220*hash(i+.14):P0[1],Y,u*u*.65+u*.35)");rep("g.globalAlpha=.95;g.fillRect(lerp(","g.globalAlpha=.95*(ts>PHENK+.2?ss(0,.25,u):1);g.fillRect(lerp(");
// URTI ka samay PHENK ke saath
rep("t:PHENK+hash(i+.3)*.16","t:hash(i+.3)*.16");rep("const dt=t-p.t;if(dt<0)continue;let","const dt=t-PHENK-p.t;if(dt<0)continue;let");
rep("if(t>PHENK&&t<8.5)","if(t>PHENK&&t<PHENK+6.5)");rep("if(t>PHENK&&t<9)","if(t>PHENK&&t<PHENK+6.5)");
// Guddu
for(const [a,b] of [['TIKI+1.55','KHULI'],['TIKI+1.5,','KHULI-.05,'],['TIKI+1.72','KHULI+.17'],['TIKI+1.8','KHULI+.25'],['TIKI+2.6','KHULI+1.05'],['TIKI+2.75','KHULI+1.2'],['TIKI+1.6','KHULI+.05'],['TIKI+1?','KHULI?'],['[12,','[1e4,']])rep(a,b,1);
rep("((t>7.35&&t<7.48)||(t>9.9&&t<10.0))","(t%4.3>4.16)");
// Munni ka dhoondhna
rep("mudna=kf2([[0,-.28],[5.4,-.28],[6.6,.12],[7.8,-.34]","mudna=.16*Math.sin(t*.9)*(t<MUD?1-ss(MUD-.8,MUD,t):0)+kf2([[0,-.28],[CHHUA-.55,-.28],[CHHUA+.65,.12],[Math.max(CHHUA+.7,MUD-.8),-.34]");
rep("jhuk=kf2([[0,-3],[5.4,-3],[6.6,3],[7.8,-4]","jhuk=kf2([[0,-3],[CHHUA-.55,-3],[CHHUA+.65,3],[Math.max(CHHUA+.7,MUD-.8),-4]");
rep("dhd=kf2([[0,0],[5,0],[5.9,1],[6.9,-.6],[7.9,.8]","dhd=kf2([[0,0],[CHHUA-.95,0],[CHHUA-.05,1],[CHHUA+.95,-.6],[Math.max(CHHUA+1,MUD-.7),.8]");
rep("t>5?.93","t>CHHUA?.93");
// Dadi: aankh band, jab tak bolne wali na ho. muh asli bol ke saath
rep("const dk=(t%4.7>4.35&&t%4.7<4.5)?1:0;const bol=t>DADIBOL&&t<DADIBOL+1.45&&","const dk=t<JAAGI||(t%4.7>4.35&&t%4.7<4.5)?1:0;const bol=BOLI.some(([a,b])=>t>a&&t<b)&&");
rep("if(n.t!=null){a=ss(n.t,n.t+.34,t);if(a<=0)continue}","");rep("if(n.t!=null&&t<n.t+.9)","if(false)");
// audit 7: Guddu, Dadi (aur soyi Meenu) aas-paas ke shots jitne ujle
rep('900,.98)','900,1.38)');rep('760,.92)','760,1.55)',1);
s=s.replace(/^\/\/.*\n/,'');
fs.writeFileSync(p+'kit/raakh5.js','// bana-raakh5.js ne namoona/raakh.js se banayi (wahi manzoor shot, samay khula). Yahan haath se mat badlo.\nconst R5=(()=>{\n'+s+`
let L5=null;return {lao:async()=>L5??=await banao(),chitra:(g,T)=>chitra5(g,L5,T),lagi:()=>L5.lagi,
 samay:o=>{for(const k in o)switch(k){case 'PHENK':PHENK=o[k];break;case 'TIKI':TIKI=o[k];break;case 'DADIBOL':DADIBOL=o[k];break;case 'MUD':MUD=o[k];break;case 'CHHUA':CHHUA=o[k];break;case 'JHAD':JHAD=o[k];break;case 'KHULI':KHULI=o[k];break;case 'JAAGI':JAAGI=o[k];break;case 'BOLI':BOLI=o[k];break;case 'HB':HB=o[k];break;case 'HC':HC=o[k];break;case 'HD':HD=o[k];break;case 'HH':HH=o[k];break;default:throw Error('R5 samay: '+k)}}}})();
// chehra paas se (5.6): wahi Munni, baareek naap mein
const MUNNI_BADI=(()=>{const N=3.3,f=(0,eval)('('+munniBanao.toString().replace('async function munniBanao()','async function()').replace('for(const k in MUNNI){',"for(const k in MUNNI){if(k==='baazu'){si++;continue}").split('MSC').join(N).split('CHARAN').join('6').replace('nz(i/26,j/22,si)','nz(i/57,j/48,si)').replace('nz(i/8,j/8,si+5)','nz(i/18,j/18,si+5)').split('/1.9)').join('/1.9)')+')'),c=(0,eval)('('+munniChalao.toString().replace('function munniChalao','function').split('CHARAN').join('6').replace(/do_\\('baazu'[^;]*;do_\\('baazu'.*$/s,'}')+')');let M=null;return {lao:async()=>M??=await f(),chalao:(g,h)=>c(g,M,h),M:()=>M}})();
`);console.log('bana');
