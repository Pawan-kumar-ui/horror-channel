#!/bin/bash
# bash jaanch/harkat.sh <video>   jhatke (ek frame mein achanak badlav), ruki tasveer, kaala hissa
f="$1"
ffmpeg -v error -i "$f" -an -vf "scale=160:90,format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - | tr -d '\r' | awk '/pts_time/{split($0,a,"pts_time:");t=a[2]+0}/YAVG/{split($0,b,"=");v[n]=b[2]+0;T[n]=t;n++}END{for(i=2;i<n-2;i++){m=(v[i-2]+v[i-1]+v[i+1]+v[i+2])/4;if(v[i]>3&&v[i]>5*m+1)printf "%.2f(%.0f) ",T[i],v[i]}print ""}' | sed 's/^/badlav: /'
ffmpeg -hide_banner -i "$f" -an -vf "scale=320:180,freezedetect=n=0.0005:d=1.2,blackdetect=d=0.4:pic_th=.97" -f null - 2>&1 | grep -o "freeze_start: [0-9.]*\|freeze_duration: [0-9.]*\|black_start.*" | tr '\n' ' '; echo
