#!/bin/bash
# kai kaam ek ke baad ek, peeche: bash kit/chup.sh <outdir> "n=3&..." "n=4&..."
O="$1"; shift; for q in "$@"; do bash "$(dirname "$0")/r.sh" "$q" "$O" ${LIM:-400}; done
