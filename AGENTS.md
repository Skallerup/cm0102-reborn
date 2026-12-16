# AGENTS.md – CM Reborn

Projektets regler, udgivelse, arkitektur og faldgruber står i **[CLAUDE.md](CLAUDE.md)** – de gælder uændret for alle kodeassistenter.
Læs den først. Svar ejeren på dansk.

## To assistenter side om side (ejerens ønske 16/12)
Claude Code og Codex arbejder begge på projektet på samme Mac mini. For at de ikke træder hinanden over tæerne:
- **Opgavetavle:** `scripts/claim.sh list` før du starter; `scripts/claim.sh add <claude|codex> <slug> "<hvad>" "<område>"`, når du går i
  gang; `scripts/claim.sh done <slug> "<resultat>"`, når det er udgivet/opgivet. Rør ikke filer i et område, den anden har taget.
- **Arbejd i egen worktree/gren**, ikke direkte i hovedmappen `~/cm0102` (den er main = udgivelseskøens arbejdsmappe).
  Rør aldrig den andens worktrees (`.claude/worktrees/agent-*` = Claudes agenter) eller grene (`codex/*` = Codex).
- **Udgivelse kun via `scripts/shipq.sh add …` + `scripts/shipq.sh run`** (seriel kø med lås – begge bruger den samme). Kører en
  `shipq.sh run` allerede, så læg blot dit punkt i køen. `shipq.sh run` venter selv på grøn CI for main (`scripts/ci-gate.mjs`: kun de hurtige job, ~25 min – de to lange sæsonforløb
  blokerer ikke) og stopper, hvis CI er rød.
  Admin → Development ("Set live") fletter Codex-grene via GitHub; start ikke `shipq.sh run`, mens en "Set live" er i gang, og omvendt.
- **Fejlloggen og community** (`/api/admin?op=errors`, `/api/community?list=new`): Claude står for de faste tjek (kl. ~8/13/18/23)
  og sletter kendte fejl. Codex sletter kun fejl, den selv har rettet og udgivet.
- **RAM:** maskinen deles – tjek `node scripts/ram-budget.mjs` før tunge kørsler; tunge målinger altid via `node scripts/measure.mjs`
  (fælles kø og cache for begge).

## Forskelle for andre assistenter end Claude Code
- Agenttyperne i `.claude/agents/` (`port`, `ui`, `maaling`) findes kun i Claude Code; deres faste regler (RAM, `scripts/measure.mjs`,
  NOTES.md i worktree'en, rapportformat) gælder stadig som arbejdsregler.
- Ejerens beslutninger, nuværende status og åbne opgaver står i det private repo `Skallerup/cm0102-engine`: `HANDOFF-CODEX.md`
  og hukommelsen i `claude-memory/`.
