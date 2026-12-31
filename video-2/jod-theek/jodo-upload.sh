#!/bin/bash
# bash video-2/jod-theek/jodo-upload.sh   nayi copy: full/bhaap-upload.mp4 = purane 14 scene + badle hue shots (full/scenes-upload/) + 6 jod par bhara hua sound.
# Tasveer kahin dobara nahi dabti (har shot apni key picture se shuru hota hai). Purani lock wali video ko nahi chhuta.
cd "$(dirname "$0")/.."; P=full/scenes-bhaap; U=full/scenes-upload; O="$U/tukde"; mkdir -p "$O"; rm -f "$O"/*.h264; i=100
k(){ ffprobe -v error -select_streams v -show_entries packet=flags -of csv=p=0 "$1" | awk -v x=$2 'NR==x+1 && !/K/{print "GALTI: key nahi", x; }' | grep . && echo "$1"; i=$((i+1)); local ss=$(awk "BEGIN{printf \"%.4f\",$2/24+(${2}>0?0.004:0)}"); ffmpeg -v error -y -ss $ss -i "$1" -map 0:v -c copy -bsf:v h264_mp4toannexb -frames:v $(($3-$2)) -f h264 "$O/$i.h264"; echo "$i $(basename $1) $2-$3"; }
n(){ ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" | tr -d '\r,'; }
# s <scene> <kul> [file se tak]...   beech ke tukde purane scene se
s(){ local n=$1 end=$2 at=${S0:-0}; shift 2; while [ $# -gt 0 ]; do [ $2 -gt $at ] && k $P/scene-$n.mp4 $at $2; k $U/$1.mp4 $2 $3; at=$3; shift 3; done; [ $end -gt $at ] && k $P/scene-$n.mp4 $at $end; S0=0; }
c(){ n $P/scene-$1.mp4; }
s 1 $(c 1); s 2 $(c 2) narm-2 865 950 narm-2 1646 1783; s 3 $(c 3)
s 4 962 narm-4 132 308; k $U/s4-5.mp4 962 1123; S0=81; s 5 $(c 5)
s 6 $(c 6) narm-6 177 341 s6-theek 1083 1127
s 7 $(c 7) s7-theek 0 188 s7-theek 443 542 s7-theek 609 661 s7-theek 716 843
s 8 $(c 8) narm-8 324 360; s 9 $(c 9) narm-9 366 537 narm-9 878 932; s 10 $(c 10); s 11 $(c 11) narm-11 78 147
s 12 $(c 12) narm-12 69 109 narm-12 707 842 narm-12 1302 $(c 12); s 13 $(c 13) narm-13 136 314 narm-13 555 889; s 14 $(c 14) narm-14 595 736 narm-14 1124 1328
cat "$O"/*.h264 > "$U/sab.h264"; rm -f "$O"/*.h264; rmdir "$O"
# sound: purane scenes se, jaise jodo.sh karta hai, phir jod par bharai
I=(); F=""; Q=""; for s in $(seq 1 14); do f=$P/scene-$s.mp4; d=$(awk "BEGIN{printf \"%.6f\",$(n $f)/24}"); I+=(-i "$f"); F+="[$((s-1)):a]aresample=48000,apad=whole_dur=$d,atrim=0:$d,asetpts=N/SR/TB[a$s];"; Q+="[a$s]"; done
ffmpeg -v error -y "${I[@]}" -filter_complex "$F${Q}concat=n=14:v=0:a=1[a]" -map "[a]" -c:a pcm_f32le -rf64 never "$U/kaccha.wav"
uv run --no-project --with numpy python jod-theek/bharo.py "$U/kaccha.wav" "$U/bhara.wav" 219.125 278.583333 329.333333 364.458333 420.25:285:312:250 535.791667
ffmpeg -v error -y -r 24 -f h264 -i "$U/sab.h264" -i "$U/bhara.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart full/bhaap-upload.mp4 && rm "$U/sab.h264"
ffprobe -v error -count_packets -show_entries stream=codec_type,nb_read_packets,duration,r_frame_rate -show_entries format=duration,size,bit_rate -of csv=p=0 full/bhaap-upload.mp4
