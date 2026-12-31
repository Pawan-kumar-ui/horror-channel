#!/bin/bash
# "भाप" Short ke tukde (khada.html se, 24 fps) jodna. Awaaz seedhe full/bhaap-upload.mp4 se, sirf kaati hui.  bash short/jodo.sh <h264 wala folder>
cd "$(dirname "$0")/.."; D="$1"; O=${2:-short/bhaap-short.mp4}
# naam, badi video mein shuru, tasveer ginti. h = 5:02.8 wali chuppi, aakhri likhai ke neeche
T=("a 1.5 339" "b 18.875 96" "c 85.583 87" "d 120.166 149" "e 129 155" "f 298.5 98" "g 304.791 58" "h 302.783 39")
IN=();F="";V="";i=0;n=${#T[@]}
for t in "${T[@]}";do set -- $t;L=$(node -p "($3/24).toFixed(5)");IN+=(-framerate 24 -i "$D/$1.h264" -ss $2 -t $L -i full/bhaap-upload.mp4);v=$((i*2));a=$((i*2+1));o=0.05;[ $1 = h ]&&o=0.5
F+="[$v:v]setpts=N/24/TB,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709,format=yuv420p[v$i];[$a:a]aresample=48000,asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=$(node -p "($3/24-$o).toFixed(5)"):d=$o,apad,atrim=0:$L[a$i];";V+="[v$i][a$i]";i=$((i+1));done
ffmpeg -v error -y "${IN[@]}" -filter_complex "$F${V}concat=n=$n:v=1:a=1[v][a]" -map "[v]" -map "[a]" -r 24 -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart "$O"
