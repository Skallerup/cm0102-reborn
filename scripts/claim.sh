#!/bin/bash
# Fælles opgavetavle for flere kodeassistenter på samme maskine (16/12: Claude Code + Codex arbejder side om side).
# Før en opgave startes: `scripts/claim.sh list` – er området taget, så vælg noget andet. Tag det med `add`, og frigiv med `done`,
# når det er udgivet eller opgivet. Tavlen ligger uden for git (~/.cache/cm-work/claims), så den kræver ingen commits.
#
#   scripts/claim.sh list
#   scripts/claim.sh add <hvem: claude|codex|…> <slug> "<hvad>" "<område: filer/mapper/emne>"
#   scripts/claim.sh done <slug> ["<resultat>"]
#   scripts/claim.sh log [n]          seneste n afsluttede (standard 15)
#
# Krav (ingen undtagelser): ét område ad gangen pr. opgave, og to opgaver må ikke dele filer. Udgivelse går altid gennem scripts/shipq.sh
# (seriel kø med lås), aldrig direkte push til main. Påstande, der er over 24 timer gamle, vises som "forældet" og må overtages, efter at
# man har tjekket, at ingen proces/worktree bruger dem.
set -euo pipefail
DIR="${CM_WORK_DIR:-$HOME/.cache/cm-work}"
mkdir -p "$DIR/claims"
LOG="$DIR/done.log"
now() { date '+%Y-%m-%d %H:%M'; }

case "${1:-list}" in
  list)
    shopt -s nullglob
    files=("$DIR"/claims/*.txt)
    if [ ${#files[@]} -eq 0 ]; then echo "(ingen igangværende opgaver)"; exit 0; fi
    for f in "${files[@]}"; do
      age=$(( ( $(date +%s) - $(stat -f %m "$f") ) / 3600 ))
      flag=""; [ "$age" -ge 24 ] && flag=" [forældet: ${age} t]"
      echo "• $(basename "$f" .txt)$flag"; sed 's/^/    /' "$f"
    done;;
  add)
    [ $# -ge 5 ] || { echo "brug: claim.sh add <hvem> <slug> \"<hvad>\" \"<område>\""; exit 2; }
    f="$DIR/claims/$3.txt"
    [ -e "$f" ] && { echo "✗ '$3' er allerede taget:"; cat "$f"; exit 1; }
    printf 'hvem: %s\nhvad: %s\nområde: %s\nstartet: %s\n' "$2" "$4" "$5" "$(now)" > "$f"
    echo "✓ taget: $3";;
  done)
    [ $# -ge 2 ] || { echo "brug: claim.sh done <slug> [\"<resultat>\"]"; exit 2; }
    f="$DIR/claims/$2.txt"
    [ -e "$f" ] || { echo "✗ ingen opgave '$2'"; exit 1; }
    { echo "$(now) $2 ($(sed -n 's/^hvem: //p' "$f")): ${3:-færdig} – $(sed -n 's/^hvad: //p' "$f")"; } >> "$LOG"
    rm "$f"; echo "✓ frigivet: $2";;
  log)
    [ -f "$LOG" ] && tail -n "${2:-15}" "$LOG" || echo "(tom)";;
  *) echo "brug: claim.sh list|add|done|log"; exit 2;;
esac
