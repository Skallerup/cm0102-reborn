# AGENTS.md – CM Reborn

Projektets regler, udgivelse, arkitektur og faldgruber står i **[CLAUDE.md](CLAUDE.md)** – de gælder uændret for alle kodeassistenter.
Læs den først. Svar ejeren på dansk.

Forskelle for andre assistenter end Claude Code:
- Agenttyperne i `.claude/agents/` (`port`, `ui`, `maaling`) findes kun i Claude Code; deres faste regler (RAM, `scripts/measure.mjs`,
  NOTES.md i worktree'en, rapportformat) gælder stadig som arbejdsregler.
- Ejerens beslutninger, nuværende status og åbne opgaver står i det private repo `Skallerup/cm0102-engine`: `HANDOFF-CODEX.md`
  og hukommelsen i `claude-memory/`.
- Udgiv kun via `scripts/shipq.sh add …` + `scripts/shipq.sh run`, og vent på grøn CI (`gh run list -w ci.yml`).
