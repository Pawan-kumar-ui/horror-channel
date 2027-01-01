// video 2 ke bol.js aur kahani.js se video 3 ki apni nakal (bol3.js, kahani3.js). Chalao: node video-3/kit/bana-dhaancha.js . Purani files nahi badalti.
const fs=require('fs'),p='D:/Horror/video-2/kit/',o='D:/Horror/video-3/kit/';
const bad=(s,L)=>{for(const [a,b] of L){if(!s.includes(a))throw Error('nahi mila: '+a.slice(0,80));s=s.split(a).join(b)}return s};
let b=bad(fs.readFileSync(p+'bol.js','utf8'),[
 ['/video-2/bhaap-script.md','/video-3/raakh-script.md'],['/video-2/voiceover/','/video-3/voiceover/'],
 ["'चौकीदार':'chauk'}","'चौकीदार':'chauk','मुन्नी':'munni'}"],["'chauk':[-19,.08,.55]}","'chauk':[-19,.08,.55],'munni':[-19,.08,.5]}"],
 // chuppi: script mein likhi "[2 second चुप्पी]" -> CHUP[scene][line] = second
 ["o[n]=[...s.matchAll(/^> \\*\\*(.+?):\\*\\* (.+)$/gm)].map(m=>[m[1],m[2].trim()])","o[n]=[...s.matchAll(/^> \\*\\*(.+?):\\*\\* (.+)$/gm)].map(m=>[m[1],m[2].trim()]);CHUP[n]={};let k=0;for(const l of s.split('\\n')){if(/^> \\*\\*(.+?):\\*\\* /.test(l))k++;const m=l.match(/^\\*\\*\\[(\\d+) second चुप्पी/);if(m)CHUP[n][k]=+m[1]}"],
 ["cues.push({at,b:await new OfflineAudioContext(2,SR,SR).decodeAudioData(await r.arrayBuffer())","const kb=await new OfflineAudioContext(2,SR,SR).decodeAudioData(await r.arrayBuffer());/* kato: cue ka sirf pehla hissa */if(c.kato)for(let q=0;q<kb.numberOfChannels;q++){const d=kb.getChannelData(q),K=c.kato*SR,F=.12*SR;for(let i=0;i<d.length;i++)d[i]*=Math.max(0,Math.min(1,(K-i)/F))}cues.push({at,b:kb"],
 ["const DABI=[];","const DABI=[],CHUP={};"],["return {script,","return {CHUP,script,"]]);
fs.writeFileSync(o+'bol3.js','// bana-dhaancha.js ne video-2/kit/bol.js se banayi. Yahan haath se mat badlo.\n'+b);
let k=bad(fs.readFileSync(p+'kahani.js','utf8'),[
 ["'चौकीदार':12.5}","'चौकीदार':12.5,'मुन्नी':9}"],["'चौकीदार':'chauk'}","'चौकीदार':'chauk','मुन्नी':'munni'}"],
 ["const UJ_SET={kamra:.42,bagal:.42,gatePaas:.3,baada:.24}","const UJ_SET={kamra3:.34,chaukhat:.12,farsh3:.36,aangan3:.2,chulha:.2,kamra:.3}"],
 ["const tm=timeline(ls,opt,BOL.line)","{const c=BOL.CHUP[n]||{},g=opt.gap??.45;opt={...opt,gaps:{...(opt.gaps||{})}};for(const i in c)opt.gaps[i]=c[i]-g+(opt.gaps[i]||0)}const tm=timeline(ls,opt,BOL.line)"],
 // do awaazein ek saath: opt.saath={11:10} = line 11 usi waqt shuru jab line 10
 ["L=tm.L,S={n,","L=saathKaro(tm,opt.saath),S={n,"],["const UJ_SET=","const saathKaro=(tm,sa={})=>{const L=tm.L;for(const i in sa){const a=L[i-1],b=L[sa[i]-1],hil=(l,d)=>{l.a+=d;l.b+=d;l.ph=l.ph.map(([p,q,...z])=>[p+d,q+d,...z])},d=b.a-a.a,e0=a.b;hil(a,d);const e=Math.max(a.b,b.b)-e0;L.slice(+i).forEach(l=>hil(l,e));tm.total+=e}return L};\nconst UJ_SET="],
 ["m={...base,...(z.set&&z.set!=='aangan'?{jagah:undefined}:{}),...o}","m={...(set.pSab?{p:set.pSab}:{}),...(set.bhaapNahi?{bhaap:false}:{}),...base,...(z.jagahSab||!base.jagahSet||base.jagahSet===z.set?{}:{jagah:undefined}),...o}"],
 ["defs:DEFS_SAB()","defs:DEFS_SAB()+(window.DEFS3K||'')"]]);
fs.writeFileSync(o+'kahani3.js','// bana-dhaancha.js ne video-2/kit/kahani.js se banayi. Yahan haath se mat badlo.\n'+k);fs.writeFileSync(o+'kaato3.html',bad(fs.readFileSync(p+'kaato.html','utf8'),[['src="engine.js"','src="../../video-2/kit/engine.js"'],['src="bol.js"','src="bol3.js"']]));console.log('bane');
