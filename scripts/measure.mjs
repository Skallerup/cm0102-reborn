#!/usr/bin/env node
// Fælles måleværktøj for tunge målinger (sæsoner, soak, oraklet). Se CLAUDE.md "Målinger".
//   node scripts/measure.mjs [flag] -- <kommando …>
// Flag:
//   --oracle    resultatet afhænger ikke af vores kode (originalen/Bosman med fast frø): gemmes for altid på kommandoen alene
//   --light     kør uden for køen (korte målinger, < 1 min)
//   --force     kør igen, selvom resultatet findes
//   --list      vis gemte resultater   ·   --show <nøgle>  vis et gemt resultat
// Nøglen er kommandoen + kodens tilstand (modulgrafen for kommandoens script, ellers HEAD's træ for src/ scripts/ public/data/ +
// ikke-committede ændringer dér), så samme
// måling på samme kode – i en hvilken som helst worktree – kun køres én gang. Tunge målinger kører én ad gangen på hele maskinen.
// Mislykkede kørsler gemmes ikke.
import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ramBudget } from './ram-budget.mjs';
import { depFiles, hashFiles } from './lib/depKey.mjs';

const DIR = process.env.CM_MEASURE_DIR || path.join(os.homedir(), '.cache', 'cm-measure');
const LOCK = path.join(DIR, 'lock');
fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });

const argv = process.argv.slice(2);
const sep = argv.indexOf('--');
const flags = new Set(sep < 0 ? argv : argv.slice(0, sep));
const cmd = sep < 0 ? [] : argv.slice(sep + 1);
const sha = (s) => createHash('sha256').update(s).digest('hex');

if (flags.has('--list')) {
  const rows = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')));
  rows.sort((a, b) => a.at.localeCompare(b.at));
  for (const r of rows) console.log(`${r.key.slice(0, 12)}  ${r.at.slice(0, 16)}  ${r.oracle ? 'orakel' : r.head.slice(0, 8) + (r.dirty ? '+' : ' ')}  ${Math.round(r.ms / 1000)} s  ${r.cmd}`);
  process.exit(0);
}
const showIdx = argv.indexOf('--show');
if (showIdx >= 0) {
  const k = argv[showIdx + 1];
  const f = fs.readdirSync(DIR).find((x) => x.startsWith(k) && x.endsWith('.out'));
  if (!f) { console.error('ukendt nøgle'); process.exit(1); }
  process.stdout.write(fs.readFileSync(path.join(DIR, f)));
  process.exit(0);
}
if (!cmd.length) { console.error('brug: node scripts/measure.mjs [--oracle|--light|--force] -- <kommando …>'); process.exit(2); }

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
const cmdText = cmd.join(' ');
// miljøvariabler, der styrer målingerne (MODE=, GRID_JSON=, CM_SL=, SL_ON …), hører med til nøglen
const envKey = Object.keys(process.env).filter((k) => /^(MODE|GRID_|CM_|SL_|ADVANCE|SUBS|OLDTAC|RECOMP_|E2E_)/.test(k)).sort().map((k) => `${k}=${process.env[k]}`).join('\n');
// Øvrige miljøvariabler (SEED=, WORLD=, UNTIL=, FIT_TRACE= …) hører også med – før gav `SEED=2 node scripts/measure.mjs …` frø 1's gemte
// resultat (fundet 29/11). Kun skal-/terminal-/agentvariabler udelades; uden ekstra variabler er nøglen den samme som før (gamle cache-poster gælder).
const SKIP_ENV = /^(PATH|HOME|USER|LOGNAME|SHELL|SHLVL|PWD|OLDPWD|TMPDIR|LANG|LC_.*|TERM.*|COLORTERM|TMUX.*|SSH_.*|CLAUDE.*|AI_AGENT|BROWSER|VERCEL_.*|VSCODE_.*|GIT_.*|HOMEBREW_.*|INFOPATH|MANPATH|FPATH|ZDOTDIR|USER_ZDOTDIR|COREPACK_.*|OVSX_.*|NoDefaultCurrentDirectoryInExePath|SECURITYSESSIONID|XPC_.*|__CF.*|COMMAND_MODE|MEASURE_SLOTS|NODE_OPTIONS|EDITOR|PAGER|LESS.*|NVM_.*|OTEL_.*|ANTHROPIC_.*|MallocNanoZone|OSLogRateLimit|_)$/;
// Målinger er normalt uafhængige af OpenCode. Udelad sessionsdata både i nøglen
// og i måleprocessen, medmindre kommandoen udtrykkeligt beder om dem.
const childEnv = { ...process.env };
if (!cmdText.includes('OPENCODE')) {
  for (const k of ['OPENCODE', 'OPENCODE_SESSION_ID', 'OPENCODE_TERMINAL']) delete childEnv[k];
}
const extraEnv = Object.keys(childEnv).filter((k) => /^[A-Z_][A-Z0-9_]*$/.test(k) && !SKIP_ENV.test(k) && !/^(MODE|GRID_|CM_|SL_|ADVANCE|SUBS|OLDTAC|RECOMP_|E2E_)/.test(k)).sort().map((k) => `${k}=${childEnv[k]}`).join('\n');
let head = '', dirty = false, codeKey = '', keyKind = 'tree';
if (!flags.has('--oracle')) {
  head = git('rev-parse', 'HEAD');
}
// (16/12) Nøgle efter modulgraf: er kommandoens script (første .ts/.mts/.mjs-fil, der findes) og alt, det importerer, uændret, genbruges
// resultatet, selvom andre filer i src/ og scripts/ er ændret. Starter scriptet andre processer/arbejdere eller importerer med variable
// stier (depKey.mjs: null), bruges den gamle nøgle (hele src/ scripts/ public/data/). Datafilerne i public/data tæller altid.
const entry = flags.has('--oracle') ? null : cmd.find((a) => /\.(m?ts|mjs|js)$/.test(a) && fs.existsSync(a));
const graph = entry ? await depFiles(process.cwd(), [entry]) : null;
if (graph) {
  keyKind = 'graph';
  // datafiler, scripts læser med fs (world-filer, scripts/data/*.json), følger ikke grafen – de tæller altid
  const dataTree = git('rev-parse', 'HEAD:public/data', 'HEAD:scripts/data');
  const dataDiff = git('diff', 'HEAD', '--', 'public/data', 'scripts/data');
  dirty = !!git('status', '--porcelain', '--', ...graph);
  codeKey = 'graf-v1\n' + hashFiles(process.cwd(), graph) + '\n' + dataTree + '\n' + sha(dataDiff);
} else if (!flags.has('--oracle')) {
  const paths = ['src', 'scripts', 'public/data'];
  const tree = git('rev-parse', ...paths.map((p) => `HEAD:${p}`));
  const diff = git('diff', 'HEAD', '--', ...paths);
  const untracked = git('ls-files', '--others', '--exclude-standard', '--', ...paths).split('\n').filter(Boolean)
    .map((f) => f + ':' + sha(fs.readFileSync(f))).join('\n');
  dirty = !!(diff || untracked);
  codeKey = tree + '\n' + sha(diff) + '\n' + sha(untracked);
}
// 11/12: run_season_ct.py beholder nu originalens fejl som standard (RECOMP_ORIGINAL_FAULTS=keep:…) – nyt orakelnøgle-trin, så gamle Bosman-rettede resultater ikke genbruges
const oracleTag = process.env.ORACLE_BOSMAN_FIXES ? 'oracle' : 'oracle-v2-original-faults';
const key = sha([flags.has('--oracle') ? oracleTag : 'code', cmdText, envKey, codeKey, ...(extraEnv ? [extraEnv] : [])].join('\n\0'));
const out = path.join(DIR, key + '.out'), meta = path.join(DIR, key + '.json');

if (!flags.has('--force') && fs.existsSync(out) && fs.existsSync(meta)) {
  const m = JSON.parse(fs.readFileSync(meta, 'utf8'));
  console.error(`[measure] gemt resultat ${key.slice(0, 12)} fra ${m.at.slice(0, 16)} (${Math.round(m.ms / 1000)} s sparet)`);
  process.stdout.write(fs.readFileSync(out));
  process.exit(0);
}

const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
// Højst SLOTS tunge kørsler ad gangen på hele maskinen (~1,5 GB hver): MEASURE_SLOTS=n, ellers scripts/ram-budget.mjs – 2, og 3, når Chrome er
// lukket og der er ≥ 6 GB ledig (ejerens ønske 17/11: Chrome bruger 3–4 GB). Tælles igen ved hvert forsøg i køen.
const slotCount = () => Math.max(1, Number(process.env.MEASURE_SLOTS) || ramBudget().heavySlots);
const slotDir = (i) => (i === 0 ? LOCK : `${LOCK}${i + 1}`);
let held = null;
async function lock() {
  let said = false;
  for (;;) {
    const SLOTS = slotCount();
    for (let i = 0; i < SLOTS; i++) {
      const d = slotDir(i);
      try { fs.mkdirSync(d); fs.writeFileSync(path.join(d, 'owner'), JSON.stringify({ pid: process.pid, cmd: cmdText, at: new Date().toISOString() })); held = d; return; }
      catch {
        let o = null; try { o = JSON.parse(fs.readFileSync(path.join(d, 'owner'), 'utf8')); } catch {}
        if (o && !alive(o.pid)) fs.rmSync(d, { recursive: true, force: true });
      }
    }
    if (!said) { console.error(`[measure] venter i kø (${SLOTS} pladser optaget)`); said = true; }
    await new Promise((r) => setTimeout(r, 5000));
  }
}
const unlock = () => { if (!held) return; try { const o = JSON.parse(fs.readFileSync(path.join(held, 'owner'), 'utf8')); if (o.pid === process.pid) fs.rmSync(held, { recursive: true, force: true }); } catch {} held = null; };

const heavy = !flags.has('--light');
if (heavy) { await lock(); for (const s of ['SIGINT', 'SIGTERM', 'exit']) process.on(s, () => { unlock(); if (s !== 'exit') process.exit(130); }); }
const t0 = Date.now();
const chunks = [];
const child = spawn(cmd[0], cmd.slice(1), { stdio: ['ignore', 'pipe', 'inherit'], env: childEnv });
child.stdout.on('data', (d) => { chunks.push(d); process.stdout.write(d); });
const code = await new Promise((r) => child.on('close', r));
if (heavy) unlock();
if (code !== 0) { console.error(`[measure] kommandoen fejlede (kode ${code}) – ikke gemt`); process.exit(code ?? 1); }
const buf = Buffer.concat(chunks);
fs.writeFileSync(out, buf, { mode: 0o600 });
fs.writeFileSync(meta, JSON.stringify({ key, keyKind, cmd: cmdText, env: extraEnv ? `${envKey}\n${extraEnv}` : envKey, oracle: flags.has('--oracle'), head, dirty, at: new Date().toISOString(), ms: Date.now() - t0, outSha: sha(buf) }), { mode: 0o600 });
console.error(`[measure] gemt som ${key.slice(0, 12)} (uddata-sha ${sha(buf).slice(0, 12)})`);
