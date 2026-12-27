#!/bin/bash
# bash video-2/jodo.sh [naam]   14 scene jodta hai. Tasveer jaisi hai waisi (dobara nahi dabti), awaaz har jod par bilkul barabar.
cd "$(dirname "$0")"; N="${1:-bhaap}"; O="full/scenes-$N"; L="$O/list.txt"; : > "$L"; I=(); F=""; k=0
for n in $(seq 1 14); do f="$O/scene-$n.mp4"; [ -s "$f" ] || { echo "scene $n nahi hai"; exit 1; }; echo "file 'scene-$n.mp4'" >> "$L"; c=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -d '\r,'); d=$(node -e "console.log(($c/24).toFixed(6))"); I+=(-i "$f"); F+="[$k:a]aresample=48000,apad=whole_dur=$d,atrim=0:$d,asetpts=N/SR/TB[a$k];"; P+="[a$k]"; k=$((k+1)); echo "$n $d"; done > "$O/samay.txt"
F+="${P}concat=n=14:v=0:a=1[a]"
ffmpeg -v error -y "${I[@]}" -filter_complex "$F" -map "[a]" -c:a pcm_s16le "$O/awaaz.wav" && ffmpeg -v error -y -f concat -safe 0 -i "$L" -i "$O/awaaz.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart "full/$N.mp4" && rm "$O/awaaz.wav" && ffprobe -v error -show_entries format=duration,size -of csv=p=0 "full/$N.mp4"
