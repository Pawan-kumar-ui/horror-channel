#!/bin/bash
# bash short/r.sh "sc=1&at=2,5" <kahan> [limit]
cd "$(dirname "$0")/../.." && powershell -NoProfile -ExecutionPolicy Bypass -File video-tools/make.ps1 -Page "video-2/short/khada.html?$1" -OutDir "$2" -Limit "${3:-110}"
