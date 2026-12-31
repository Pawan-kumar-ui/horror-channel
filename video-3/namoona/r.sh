#!/bin/bash
# bash namoona/r.sh "sheet=1,3,5&cols=3&name=a" [kahan] [limit]
cd "$(dirname "$0")/../.." && powershell -NoProfile -ExecutionPolicy Bypass -File video-tools/make.ps1 -Page "video-3/namoona/raakh.html?$1" -OutDir "${2:-video-3/namoona/out}" -Limit "${3:-100}" $4
