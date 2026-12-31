# sh.sh <scene> <each|sheet=..> <a1> <b1> <a2> <b2> cols name : do hisse saath-saath
cd /d/Horror/video-3
n=$1; e=$2; c=$7; o=$8
(bash kit/s.sh "n=$n&each=$e&from=$3&to=$4&cols=$c&name=${o}a" "" 150 | grep -E "fail|Error|at " | cut -c1-300)& (bash kit/s.sh "n=$n&each=$e&from=$5&to=$6&cols=$c&name=${o}b" "" 150 | grep -E "fail|Error|at "| cut -c1-300)& wait
ffmpeg -v error -y -i kit/out/${o}a.jpg -i kit/out/${o}b.jpg -filter_complex vstack kit/out/$o.jpg
