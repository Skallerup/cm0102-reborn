#!/bin/bash
# Optag funktionskald i oraklet (docs/FNREPLAY.md). Kør fra cm0102-repoet:
#   bash scripts/fntrace/record.sh <navn> <fns> <mem> <fra-iso> <til-iso> [dage] [frø]
#   fx  bash scripts/fntrace/record.sh hull0714 83f3a0,69d1b0,844780 83f3a0 2001-07-14 2001-07-14
# → ~/cm0102-engine/oracle/fntrace/<navn>.fnt (England, Arsenal, 3.9.60 – samme opsætning som dagsbillederne s1-3.9.60-e1).
# Går gennem measure.mjs --oracle (samme kommando køres kun én gang). Aldrig mod ejerens gemte spil: kørslen har sin egen brugermappe.
set -euo pipefail
N=$1; FNS=$2; MEM=$3; FROM=$4; TO=$5; DAYS=${6:-}; SEED=${7:-1}
E="$HOME/cm0102-engine"; BIN="$E/.bosman-fn/build/cm0102_recomp"
[ -x "$BIN" ] || { echo "byg først: python3 -I scripts/fntrace/build.py"; exit 1; }
if [ -z "$DAYS" ]; then DAYS=$(( ( $(date -j -f %F "$TO" +%s) - $(date -j -f %F 2001-07-14 +%s) ) / 86400 + 2 )); fi
mkdir -p "$E/oracle/fntrace"
OUT="$E/oracle/fntrace/$N.fnt"
export PATH="$HOME/.local/share/node/bin:$PATH"
node scripts/measure.mjs --oracle -- env "RECOMP_FN_TRACE=out=$OUT fns=$FNS mem=$MEM from=$FROM to=$TO max=5000000 stk=32" \
  python3 -I "$E/.bosman-fn/run_fn.py" --seed "$SEED" --days "$DAYS" --database 3.9.60 --program "$BIN" --run "$E/oracle/runs/fn-$N"
ls -la "$OUT"
