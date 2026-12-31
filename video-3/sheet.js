// node video-3/sheet.js : script + bhaav.txt se Muse wali voice sheet, aur lori ki dhun (lori-dhun.wav). Shabd hamesha script se aate hain.
const fs=require('fs'),d=__dirname+'/';
const K={'वाचक':['V','Vachak'],'दादी':['D','Dadi'],'गुड्डू':['G','Guddu'],'मीनू':['M','Meenu'],'मुन्नी':['N','Munni'],'बड़ा गुड्डू':['H','BadaGuddu']};
const s=fs.readFileSync(d+'raakh-script.md','utf8'),bh={};let n=0;
for(const l of fs.readFileSync(d+'bhaav.txt','utf8').split(/\r?\n/)){if(/^== /.test(l))bh[n=+l.slice(3)]=[];else if(l&&l[0]!=='#')bh[n].push(l.split('|').map(x=>x.trim()))}
let g=0,T='';const kul={};
for(const q of s.split(/^## SCENE /m).slice(1)){const i=parseInt(q),L=[...q.matchAll(/^> \*\*(.+?):\*\* (.+)$/gm)];if(L.length!==bh[i].length)throw Error(`scene ${i}: ${L.length} lines, ${bh[i].length} bhaav`);
 T+=`\n## Scene ${i}\n\n| File | Voice | Emotion | Line |\n|---|---|---|---|\n`;
 L.forEach(([,w,x],k)=>{const [c,e]=K[w];if(bh[i][k][0]!==c)throw Error(`scene ${i} line ${k+1}: script mein ${w}, bhaav mein ${bh[i][k][0]}`);g++;(kul[e]??=[0,0])[0]++;kul[e][1]+=x.length;T+=`| line${String(g).padStart(3,'0')}_scene${String(i).padStart(2,'0')}-${String(k+1).padStart(2,'0')}_${e}.wav | ${e} | ${bh[i][k][1]} | ${x.trim()} |\n`})}
const H=`# Voice sheet for Muse: "राख" (${g} lines)

## Instructions (paste this whole file into Muse)
Make one separate WAV file for every row, with exactly the file name given. Hindi, natural village North Indian accent, spoken like a film, not like a news reader.

- Say every word exactly as written. Do not add, drop or change any word.
- Dry voice only: no music, no wind, no water, no background sound, no room echo.
- "..." means a real pause of about one second. A full stop means a short pause.
- Leave about 0.2 seconds of silence at the start and end of each file.
- "Whisper" means very quiet, but with a real voice in it. No airy, hoarse or breathy sound: every word must be understood on a phone speaker.
- Natural speaking speed. Slow only where the emotion says so.
- Use the same voices as in my videos "मुझे मत जगाना" and "भाप" for Vachak, Dadi, Guddu and Meenu. Munni is a new voice.

## Voices
| Voice | Who |
|---|---|
| Vachak | Man of 38 telling his own childhood story, deep, intimate |
| BadaGuddu | The same man as Vachak, alone in his flat at night, singing half aloud |
| Dadi | Old village grandmother, 64, warm. **Scene 3 and 6: teeth in, as in "भाप". All other scenes: no teeth, as in "मुझे मत जगाना", softer and rounder, but every word clear** |
| Guddu | Boy of 7, a little younger than in "भाप" |
| Meenu | Girl of 10, clever and lively, the same as in "भाप". **In Scene 7, 10 and the first line of Scene 11 her eyes are closed: the same voice, but calm and dreamy, as if telling a dream** |
| Munni | **New voice.** Girl of 6. Slow, sleepy, sweet, trusting. She is a ghost, but she does not know it. **Never evil, never whispery-creepy, no monster effect.** No audible breathing. The fear comes from how gentle she is |

## The story, so the feeling is right
Dadi and her little sister Munni crossed a river by boat at night, 53 years ago. Munni was afraid of the water, so Dadi said: close your eyes, open them when the lullaby is finished. The boat went down before the last line. Munni still keeps her eyes shut and waits for that line. That is why she keeps asking "फिर?" (and then?). In Scene 11 Dadi finally sings the last line and Munni opens her eyes.

## The lullaby
Slow, half sung and half spoken, like a tired grandmother at a bedside. **The same tune every time, whoever sings it** (Dadi, Meenu, BadaGuddu), in any comfortable pitch. The tune is in \`lori-dhun.wav\`. If you cannot follow a tune, speak the words slowly and softly in rhythm instead of making up another tune.

| Line | Notes |
|---|---|
| आँख मूँद ले, बिटिया रानी | A A G F, G A F D |
| नींद की नैया, ठंडा पानी | F F E D, E F D |
| चाँद है माझी, रात पुरानी | A Bb A G, A C A G |
| पार उतर जा, मेरी रानी | F E F G, F E D |

"पास मेरे आ... मेरी रानी" (Scene 6) uses the tune of the last line.

## Words that must be perfectly clear
- **पास** (Scene 6, 9) and **पार** (Scene 7, 9, 11): the whole story turns on this one letter.
- **फिर?** One soft question, about half a second, always the same way. In Scene 13 Dadi asks it just the way Munni did.
- **जीजी** = elder sister. **माझी** = boatman. **मूँद** = shut (eyes). **तिरपन** = 53. **छियानवे** = 96.
- Scene 7, lines 10 and 11: Meenu and Munni say "पार।" at the same moment, so both files need the same speed and length.
`;
const C=`
## Extra sounds (no words, one WAV each)
| File | Sound |
|---|---|
| cue01_scene02_breath-Guddu.wav | Guddu under his blanket, small frightened breaths, trying to be silent, 5 seconds |
| cue02_scene03_laugh-Meenu.wav | Meenu giggling, her foot is being tickled, 2 seconds |
| cue03_scene03_laugh-Guddu.wav | Guddu laughing, playful, 2 seconds |
| cue04_scene04_breath-Dadi.wav | Dadi, one long trembling breath out, holding back tears |
| cue05_scene05_breath-Guddu.wav | Guddu, fast scared breathing, 5 seconds, then he suddenly holds his breath |
| cue06_scene05_gasp-Guddu.wav | Guddu, small sharp gasp |
| cue07_scene08_breath-Guddu.wav | Guddu, waking up, breathing faster and faster, 4 seconds |
| cue08_scene09_breath-Dadi.wav | Dadi walking fast in the cold, old and out of breath, 6 seconds |
| cue09_scene09_breath-Guddu.wav | Guddu half running, out of breath, 5 seconds |
| cue10_scene10_pull-Guddu.wav | Guddu pulling a rope with all his strength, straining, 4 seconds |
| cue11_scene10_cold-Dadi.wav | Dadi stepping into ice cold water: one sharp breath in, then shivering breath, 4 seconds |
| cue12_scene11_cry-Dadi.wav | Dadi crying very quietly, almost silent, relief and pain together, 5 seconds |
| cue13_scene11_gasp-Meenu.wav | Meenu waking up as if from a deep sleep, one breath in |
| cue14_scene11_laugh-Munni.wav | Munni, one tiny happy laugh, 1 to 2 seconds |
| cue15_scene12_hum-Dadi.wav | Dadi humming the last two lines of the lullaby, no words, 8 seconds |
| cue16_scene13_hum-BadaGuddu.wav | BadaGuddu humming the first line of the lullaby, no words, 5 seconds |
| cue17_scene13_breath-BadaGuddu.wav | BadaGuddu, one slow trembling breath in and out |

One more with words, whispered very low (it runs under the narrator):

| File | Voice | Emotion | Line |
|---|---|---|---|
| cue18_scene08_count-Guddu.wav | Guddu | whispering numbers to stay awake, sleepier and slower each time | एक सौ एक... एक सौ दो... एक सौ तीन... एक सौ चार... एक सौ पाँच... |
`;
fs.writeFileSync(d+'voice-sheet.md',H+T+C);console.log(g,'lines',JSON.stringify(kul));
// lori ki dhun: wahi sur jo video ke background mein hain (LORI3, kit/awaaz3.js)
const src=fs.readFileSync(d+'kit/awaaz3.js','utf8'),SUR=eval('('+src.match(/LSUR=(\{.*?\})/)[1]+')'),LORI=eval(src.match(/LORI3=(\[\[\[.*?\]\]\])/)[1]);
const R=44100,B=.62,ek=8.2*B,len=Math.ceil((LORI.length*ek+1.2)*R),o=new Float32Array(len);
LORI.forEach((N,i)=>N.forEach(([k,x])=>{const f=SUR[k]/2,t=.3+i*ek+x*B;for(const [m,a] of [[1,.5],[2,.18],[3,.05]])for(let j=0,z=Math.round(t*R);j<R*1.6&&z+j<len;j++){const u=j/R;o[z+j]+=a*Math.min(1,u/.03)*Math.exp(-u*2.2)*Math.sin(2*Math.PI*f*m*u)}}));
let m=0;for(const v of o)m=Math.max(m,Math.abs(v));const b=Buffer.alloc(44+len*2);b.write('RIFF',0);b.writeUInt32LE(36+len*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(R,24);b.writeUInt32LE(R*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(len*2,40);o.forEach((v,i)=>b.writeInt16LE(Math.round(v/m*.7*32767),44+i*2));fs.writeFileSync(d+'lori-dhun.wav',b);console.log('lori-dhun.wav',(len/R).toFixed(1),'s');
