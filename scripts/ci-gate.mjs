#!/usr/bin/env node
// (16/12, ejerens ønske) Før en ny udgivelse (scripts/shipq.sh run): CI for main's seneste commit skal være grøn – men kun de hurtige job
// (build, e2e og test-skårene uden de to lange sæsonforløb, ~25 min) skal være færdige. De lange skår (cmEurope/euroSquad, ~45 min) kører
// videre uden at blokere; fejler de, stopper næste udgivelse her, til fejlen er rettet.
//   node scripts/ci-gate.mjs            venter (højst 50 min) og afslutter 0 = grøn nok, 1 = rød, 2 = kunne ikke afgøre
//   SHIPQ_NO_CI_GATE=1                  springer kontrollen over (kun når ejeren beder om det)
import { execFileSync } from 'node:child_process';
import os from 'node:os';

if (process.env.SHIPQ_NO_CI_GATE) process.exit(0);
const GH = process.env.GH_BIN || `${os.homedir()}/.local/bin/gh`;
const LONG = new Set(['test (1)', 'test (2)']);
const gh = (...a) => JSON.parse(execFileSync(GH, ['api', ...a], { encoding: 'utf8', timeout: 20000, maxBuffer: 8 << 20 }));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now(), LIMIT = 50 * 60_000;
let said = '';
const say = (s) => { if (s !== said) { console.log(`[ci-gate] ${s}`); said = s; } };

for (;;) {
  let state;
  try {
    const sha = execFileSync('git', ['rev-parse', 'origin/main'], { encoding: 'utf8' }).trim();
    const runs = gh(`repos/{owner}/{repo}/actions/workflows/ci.yml/runs?branch=main&event=push&per_page=10`).workflow_runs;
    // seneste kørsel for main; mangler den for den nyeste commit (lige pushet), vent lidt på den
    const run = runs.find((r) => r.head_sha === sha) ?? (Date.now() - t0 < 4 * 60_000 ? null : runs[0]);
    if (!run) { say(`venter på at CI starter for ${sha.slice(0, 8)}`); await sleep(20_000); continue; }
    const jobs = gh(`repos/{owner}/{repo}/actions/runs/${run.id}/jobs?per_page=100`).jobs;
    const bad = jobs.filter((j) => j.status === 'completed' && !['success', 'skipped', 'neutral'].includes(j.conclusion));
    const open = jobs.filter((j) => j.status !== 'completed' && !LONG.has(j.name));
    if (bad.length) state = { code: 1, msg: `CI er rød for ${run.head_sha.slice(0, 8)}: ${bad.map((j) => j.name).join(', ')} – ret den først (${run.html_url})` };
    else if (!jobs.length || open.length) state = { code: -1, msg: `venter på ${open.length || 'alle'} hurtige CI-job (${run.head_sha.slice(0, 8)})` };
    else state = { code: 0, msg: `hurtige CI-job grønne for ${run.head_sha.slice(0, 8)}${jobs.some((j) => LONG.has(j.name) && j.status !== 'completed') ? ' (de lange sæsonforløb kører videre)' : ''}` };
  } catch (e) {
    state = { code: -2, msg: `GitHub svarer ikke (${String(e.message).slice(0, 80)})` };
  }
  if (state.code >= 0) { say(state.msg); process.exit(state.code); }
  if (Date.now() - t0 > LIMIT) { say(`${state.msg} – opgiver efter 50 min`); process.exit(2); }
  say(state.msg);
  await sleep(state.code === -2 ? 60_000 : 30_000);
}
