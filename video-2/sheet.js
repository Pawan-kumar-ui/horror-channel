// node video-2/sheet.js : script + bhaav.txt se Muse wali voice sheet banata hai. Shabd hamesha script se aate hain.
const fs=require('fs'),d=__dirname+'/';
const K={'वाचक':['V','Vachak'],'दादी':['D','Dadi'],'गुड्डू':['G','Guddu'],'मीनू':['M','Meenu'],'ठंडी मीनू':['T','MeenuCold'],'माँ':['A','Maa'],'बाबूजी':['B','Babuji'],'बड़ा गुड्डू':['H','BadaGuddu'],'चौकीदार':['C','Chaukidar']};
const s=fs.readFileSync(d+'bhaap-script.md','utf8'),bh={};let n=0;
for(const l of fs.readFileSync(d+'bhaav.txt','utf8').split(/\r?\n/)){if(/^== /.test(l))bh[n=+l.slice(3)]=[];else if(l&&l[0]!=='#')bh[n].push(l.split('|').map(x=>x.trim()))}
let g=0,T='';const kul={};
for(const q of s.split(/^## SCENE /m).slice(1)){const i=parseInt(q),L=[...q.matchAll(/^> \*\*(.+?):\*\* (.+)$/gm)];if(L.length!==bh[i].length)throw Error(`scene ${i}: ${L.length} lines, ${bh[i].length} bhaav`);
 T+=`\n## Scene ${i}\n\n| File | Voice | Emotion | Line |\n|---|---|---|---|\n`;
 L.forEach(([,w,x],k)=>{const [c,e]=K[w];if(bh[i][k][0]!==c)throw Error(`scene ${i} line ${k+1}: script mein ${w}, bhaav mein ${bh[i][k][0]}`);g++;(kul[e]??=[0,0])[0]++;kul[e][1]+=x.length;T+=`| line${String(g).padStart(3,'0')}_scene${String(i).padStart(2,'0')}-${String(k+1).padStart(2,'0')}_${e}.wav | ${e} | ${bh[i][k][1]} | ${x} |\n`})}
const H=`# Voice sheet for Muse: "भाप" (${g} lines)

## Instructions (paste this whole file into Muse)
Make one separate WAV file for every row, with exactly the file name given. Hindi, natural village North Indian accent, spoken like a film, not like a news reader.

- Say every word exactly as written. Do not add, drop or change any word.
- Dry voice only: no music, no rain, no wind, no background sound, no room echo.
- "..." means a real pause of about one second. A full stop means a short pause.
- Leave about 0.2 seconds of silence at the start and end of each file.
- Use the same voices as in my first video "मुझे मत जगाना" for Vachak, Dadi, Guddu, Meenu, Maa and Babuji.

## Voices
| Voice | Who |
|---|---|
| Vachak | Man of 38 telling his own childhood story, deep, intimate |
| BadaGuddu | The same man as Vachak, speaking inside the scene |
| Dadi | Old village grandmother, warm, with her teeth in, so every "स" is clear |
| Guddu | Boy of 8 |
| Meenu | Girl of 11, lively |
| MeenuCold | **Exactly the same voice as Meenu**, but calm, flat, never shivering, and with **no breathing sound at all** |
| Maa | Village mother, about 32 |
| Babuji | Father, about 38, a quiet, gentle man. Normal soft voice in Scene 3 and 13; hoarse and frozen from the cold in Scene 5 to 12 |
| Chaukidar | New voice: friendly old watchman, about 60 |

It is a freezing night: Maa, Dadi, Babuji and Guddu shiver a little when they speak. MeenuCold never does.
`;
const C=`
## Extra sounds (no words, one WAV each)
| File | Sound |
|---|---|
| cue01_scene02_laugh-Guddu.wav | Guddu laughs, playing |
| cue02_scene02_laugh-Meenu.wav | Meenu laughs, playing |
| cue03_scene02_puff-kids.wav | Both children puffing out breath like a steam engine, 3 seconds |
| cue04_scene06_breath-Guddu.wav | Guddu, slow cold breathing, 4 seconds |
| cue05_scene07_breath-Guddu.wav | Guddu, scared fast breathing, 4 seconds |
| cue06_scene08_sob-Maa.wav | Maa, short muffled sob |
| cue07_scene09_gasp-Guddu.wav | Guddu, small sharp gasp |
| cue08_scene10_gasp-Maa.wav | Maa, horrified gasp |
| cue09_scene11_cry-MeenuCold.wav | MeenuCold crying, but with no breath intake, 4 seconds |
| cue10_scene11_cry-Guddu.wav | Guddu crying, 3 seconds |
| cue11_scene12_cry-Maa.wav | Maa crying with relief, 3 seconds |
| cue12_scene12_shiver-Meenu.wav | Meenu, teeth chattering, weak breath, 3 seconds |
| cue13_scene12_shiver-Babuji.wav | Babuji, shivering, exhausted breath, 3 seconds |
| cue14_scene13_sob-Guddu.wav | Guddu, one quiet held-back sob |
| cue15_scene14_breath-BadaGuddu.wav | Grown Guddu, one trembling breath out |
`;
fs.writeFileSync(d+'voice-sheet.md',H+T+C);console.log(g,'lines',JSON.stringify(kul));
