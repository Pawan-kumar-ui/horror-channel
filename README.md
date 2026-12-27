# भाप (Bhaap): Hindi horror cartoon, 13 min 8 s

The picture, sound effects and music are finished. **Only the voices are missing.**

## For Muse: please make the voices

1. Open [`video-2/voice-sheet.md`](video-2/voice-sheet.md). It is the only file you need: 142 lines and 15 extra sounds, each with file name, voice, emotion and exact Hindi words.
2. Make **one separate WAV per row**, with **exactly the file name in the table**.
3. Say every word exactly as written. The script is locked: do not add, drop or change a word.
4. Voice only: no music, no background sound, no echo. The video already has its own sound and music.
5. Speak at a natural pace. **Do not match the timing of the video:** its timing is a guess and will be set to your recordings.
6. Give back one zip with all the WAV files (or put them into `video-2/voiceover/muse/`).

To see the mood of a scene: `video-2/full/bhaap-phone.mp4` (256 MB, no voices). To read the whole story: [`video-2/bhaap-script.md`](video-2/bhaap-script.md). Do not use anything in `video-2/purane/`: those are old versions.

## Kahan kya hai

| Kya | Kahan |
|---|---|
| Final script (lock hai) | `video-2/bhaap-script.md` |
| Awaaz ki list, Muse ke liye | `video-2/voice-sheet.md` |
| Video, bina awaaz | `video-2/full/bhaap-phone.mp4` |
| CC file (samay abhi andaze se, awaaz ke baad dobara banegi) | `video-2/full/bhaap-hindi.srt` |
| Director plan aur nakshe | `video-2/plan/` |
| 14 scenes ka code | `video-2/scenes/`, auzaar `video-2/kit/` |
| Kirdaar, aangan, camera ke namoone | `video-2/kirdaar/`, `video-2/jagah/` |
| Thumbnail | `thumbnail/bhaap-a.jpg` |
| Title, description, tags | `upload/bhaap.md` |
| Drawings jo video ko chahiye | `characters/`, `backgrounds/`, `video-tools/` |
| Purane version, kaam ke nahi | `video-2/purane/` |

Badi video (828 MB) yahan nahi hai.

## Awaaz aane ke baad

1. WAV files `video-2/voiceover/muse/` mein daalo
2. `node video-2/awaaz-jodo.js`
3. `bash video-2/banao.sh`
4. `node video-2/cc.js`
