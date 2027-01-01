#!/bin/bash
# bash video-3/jodo.sh ["jod number..."]   13 scene jodta hai -> full/raakh.mp4 . Tasveer dobara nahi dabti. Likhe hue jodon par (1 = Scene 1 aur 2 ke beech) peeche ka sound bhara jaata hai.
cd "$(dirname "$0")"; O="full/scenes-raakh"; L="$O/list.txt"; : > "$L"; I=(); F=""; P=""; k=0; T=0; J=()
exec 3> "$O/samay.txt"
for n in $(seq 1 13); do f="$O/scene-$n.mp4"; [ -s "$f" ] || { echo "scene $n nahi hai"; exit 1; }; echo "file 'scene-$n.mp4'" >> "$L"; c=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -d '\r,'); d=$(awk "BEGIN{printf \"%.6f\",$c/24}"); T=$(awk "BEGIN{printf \"%.6f\",$T+$d}"); case " $1 " in *" $n "*) J+=("$T");; esac; I+=(-i "$f"); F+="[$k:a]aresample=48000,apad=whole_dur=$d,atrim=0:$d,asetpts=N/SR/TB[a$k];"; P+="[a$k]"; k=$((k+1)); echo "$n $d" >&3; done
F+="${P}concat=n=13:v=0:a=1[a]"
ffmpeg -v error -y "${I[@]}" -filter_complex "$F" -map "[a]" -c:a pcm_f32le -rf64 never "$O/kaccha.wav" || exit 1; W="$O/kaccha.wav"
if [ ${#J[@]} -gt 0 ]; then uv run --offline --no-project --with numpy python ../video-2/jod-theek/bharo.py "$O/kaccha.wav" "$O/bhara.wav" "${J[@]}" || exit 1; W="$O/bhara.wav"; fi
# tasveerein kachchi h264 dhaara se jodi jaati hain: concat list se jod par ek tasveer ek pal zyada rukti thi (31 December 2026)
: > "$O/sab.h264"; for n in $(seq 1 13); do ffmpeg -v error -i "$O/scene-$n.mp4" -map 0:v -c copy -bsf:v h264_mp4toannexb -f h264 - >> "$O/sab.h264" || exit 1; done
ffmpeg -v error -y -r 24 -f h264 -i "$O/sab.h264" -i "$W" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart full/raakh.mp4 && rm "$O/sab.h264" && ffprobe -v error -show_entries format=duration,size -of csv=p=0 full/raakh.mp4
