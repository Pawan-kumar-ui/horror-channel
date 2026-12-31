#!/bin/bash
# bash video-3/kit/s.sh "n=2&each=.2,.8&cols=4&name=s2" [kahan] [limit]
cd "$(dirname "$0")/../.." && powershell -NoProfile -ExecutionPolicy Bypass -File video-tools/make.ps1 -Page "video-3/kit/scene.html?$1" -OutDir "${2:-video-3/kit/out}" -Limit "${3:-110}" $4
