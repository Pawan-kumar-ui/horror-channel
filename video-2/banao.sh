#!/bin/bash
# bash video-2/banao.sh                 jo scene nahi bane ya purane hain, unhe banata hai, phir jodta hai
# bash video-2/banao.sh "" "4 7"         sirf yeh scene dobara, phir jod
# bash video-2/banao.sh "sub" "" jaanch   kaam-chalau likhai ke saath (naam bhaap-jaanch.mp4)
cd "$(dirname "$0")"; Q="$1"; S="$2"; N="${3:-bhaap}"; O="full/scenes-$N"; mkdir -p "$O"
naya(){ [ ! -s "$O/scene-$1.mp4" ] && return 0; for f in kit/*.js scenes/s$1.js scenes/awaaz.js voiceover/muse/lines.json voiceover/muse/cue.json; do [ -f "$f" ] && [ "$f" -nt "$O/scene-$1.mp4" ] && return 0; done; return 1; }
for n in ${S:-1 2 3 4 5 6 7 8 9 10 11 12 13 14}; do if [ -n "$S" ] || naya $n; then for k in 1 2; do echo "scene $n: $(date +%H:%M:%S)"; bash kit/r.sh "n=$n&name=naya-$n${Q:+&$Q}" "$(cygpath -m "$PWD")/$O" 3000 | grep -v "^saved\|ready$" | cut -c1-500; if [ -s "$O/naya-$n.mp4" ]; then mv -f "$O/naya-$n.mp4" "$O/scene-$n.mp4"; break; fi; echo "scene $n nahi bana, dobara"; done; fi; done
bash jodo.sh "$N"
