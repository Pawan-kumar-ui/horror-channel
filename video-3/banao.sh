#!/bin/bash
# bash video-3/banao.sh            jo scene nahi bane ya purane hain
# bash video-3/banao.sh "4 7"      sirf yeh scene. Har scene full/scenes-raakh/scene-N.mp4
cd "$(dirname "$0")"; S="$1"; O="full/scenes-raakh"; mkdir -p "$O"
naya(){ [ ! -s "$O/scene-$1.mp4" ] && return 0; for f in kit/*.js scenes/s$1.js voiceover/muse/lines.json; do [ -f "$f" ] && [ "$f" -nt "$O/scene-$1.mp4" ] && return 0; done; return 1; }
for n in ${S:-1 2 3 4 5 6 7 8 9 10 11 12 13}; do [ -f scenes/s$n.js ] || continue; if [ -n "$S" ] || naya $n; then for k in 1 2; do echo "scene $n: $(date +%H:%M:%S)"; rm -f "$O/naya-$n.mp4"; bash kit/s.sh "n=$n&name=naya-$n" "$(cygpath -m "$PWD")/$O" 3000 | grep -v "^saved\|ready$" | cut -c1-400; if [ -s "$O/naya-$n.mp4" ]; then mv -f "$O/naya-$n.mp4" "$O/scene-$n.mp4"; break; fi; echo "scene $n nahi bana, dobara"; done; fi; done; echo "khatam: $(date +%H:%M:%S)"
