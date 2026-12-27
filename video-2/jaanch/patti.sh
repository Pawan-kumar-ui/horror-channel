#!/bin/bash
# bash jaanch/patti.sh <scene no> [naam]  har shot ki shuru, beech, aakhri tasveer ek panne par (bani hui video se)
cd "$(dirname "$0")/.."; n=$1; N="${2:-bhaap}"; f="full/scenes-$N/scene-$n.mp4"; o="${3:-kit/out}"; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f" | tr -d '\r')
# har 1.6 s par ek tasveer, 8 ki kataar
ffmpeg -v error -y -i "$f" -vf "fps=1/1.6:round=down,scale=320:-1,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='%{pts\:flt}':x=6:y=6:fontsize=16:fontcolor=white:box=1:boxcolor=black@.5,tile=6x$(node -e "console.log(Math.ceil($d/1.6/6))")" -frames:v 1 "$o/v$n.jpg" && echo "$n: $d s"
