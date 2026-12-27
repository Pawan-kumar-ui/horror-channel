#!/bin/bash
# bash kit/r.sh "n=1&each=.2,.8&cols=4" [kahan] [limit]  : scene.html kholta hai
cd "$(dirname "$0")/../.." && powershell -NoProfile -ExecutionPolicy Bypass -File video-tools/make.ps1 -Page "video-2/kit/scene.html?$1" -OutDir "${2:-video-2/kit/out}" -Limit "${3:-110}" $4
