// Tid pr. trin (SLICE_STATS.phase / dayStep) pr. dag i et langt spil + hash af spillet hver dag (til optimeringer, der ikke må ændre noget).
//   [NATIONS=France,England (aktive lande; standard England)] [HASH=1|canon DAILY=1] [WORLD=public/data/world-original.json] [LOAD=gem.bin] [SAVE=gem.bin SAVE_AT=2002-12-26] [CLUB=Wrexham] [SEED=1] [SLOW=2000]
//   npx tsx scripts/day-phase-times.ts <slutdato>
// LOAD/SAVE: spillets eget gem (snapshot.ts) – kør til lige før vinduet én gang, og mål derefter kun vinduet.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { gs, setGame } from '../src/game/state';
import { rng } from '../src/game/rng';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { DAY_PROGRESS, SLICE_STATS } from '../src/game/dayProgress';
import { serializeState, deserializeState } from '../src/game/snapshot';
import { upgradeLoaded, ensureAllNumbers } from '../src/game/save';
import { captureCarry } from '../src/game/carry';
import { SL_OFFERED, FUT_PAGES, SL_LOANEND } from '../src/game/cmShortlistGame';
import { FAST842E10, LOOP842C00 } from '../src/game/cmGen/fast_842e10';
import { BSEARCH } from '../src/game/cmGen/x86';
import { MEMO84, MEMO868 } from '../src/game/cmGen/fast_84b6f0';

const until = process.argv[2] ?? '2003-01-20';
if (process.env.LOAD) {
  setGame(await deserializeState(new Blob([readFileSync(process.env.LOAD)]))); upgradeLoaded(); ensureAllNumbers();
} else {
  const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
  const eng = world.nations.findIndex((x) => x.name === 'England');
  createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === (process.env.CLUB ?? 'Wrexham'))![0], activeNations: process.env.NATIONS ? process.env.NATIONS.split(',').map((n) => world.nations.findIndex((x) => x.name === n)) : [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
  gs().options.engine = 'original';
}
const rep = function (this: unknown, k: string, v: unknown) { return this === gs() && k === 'id' ? 0 : v instanceof Map ? { __map: [...v] } : v instanceof Set ? { __set: [...v] } : v; };
// HASH=1: rå JSON af gs() – feltrækkefølgen og de gamle kopier g.rng/g.cmCarry (skrives kun ved gem) tæller med, så et indlæst gem giver en anden
// hash end et sammenhængende forløb, selv om spillet er ens (6/12: 12-27 45cdc85f mod 414eb975 – samme spil). Kun til on/off-sammenligning fra
// SAMME start. HASH=canon: sorterede felter uden g.rng/g.cmCarry + carry.ts' modultilstand – ens for sammenhængende og gemt/indlæst spil.
// (9/12) felterne springes over, når selve gs() sorteres: replaceren får den sorterede kopi som `this` for dens felter, ikke gs(), så en
// `this === gs()`-kontrol ramte aldrig – g.rng (talrækken, som kun gem/notify skriver ind) talte med, og et gem midt i forløbet gav en anden
// hash for et uændret spil (12-9: 56567e02 mod 24acc204, alle felter + carry ens).
const SKIP_TOP = new Set(['id', 'rng', 'cmCarry']);
const canon = function (this: unknown, _k: string, v: unknown) {
  if (v instanceof Map) return { __map: [...v] };
  if (v instanceof Set) return { __set: [...v] };
  if (!v || typeof v !== 'object' || Array.isArray(v) || ArrayBuffer.isView(v)) return v;
  const o = v as Record<string, unknown>, out: Record<string, unknown> = {}, top = v === gs();
  for (const key of Object.keys(o).sort()) if (!top || !SKIP_TOP.has(key)) out[key] = o[key];
  return out;
};
const CANON = process.env.HASH === 'canon';
const hash = () => CANON
  ? createHash('sha256').update(`${rng.state}\n`).update(JSON.stringify(gs(), canon)).update(JSON.stringify(captureCarry(), canon)).digest('hex').slice(0, 16)
  : createHash('sha256').update(`${rng.state}\n`).update(JSON.stringify(gs(), rep)).digest('hex').slice(0, 16);
const HASH = process.env.HASH === '1' || CANON;
const all = createHash('sha256');
let cur = '', t = 0;
const times = new Map<string, number>();
const flip = () => { const now = performance.now(); if (cur) times.set(cur, (times.get(cur) ?? 0) + now - t); t = now; cur = SLICE_STATS.phase; };
DAY_PROGRESS.cb = () => flip();
DAY_PROGRESS.step = () => flip();
const SLOW = +(process.env.SLOW ?? 2000);
// STRETCH=1: længste stræk uden yield (tid pr. generator-next() – yield* gennem hele kæden; fase = SLICE_STATS.phase ved start) pr. dag
const STRETCH: { ms: number; ph: string } = { ms: 0, ph: '' };
const BYPH = new Map<string, number>();
if (process.env.STRETCH) {
  const GP = Object.getPrototypeOf(function* () { /* */ }).prototype as { next: (...a: unknown[]) => unknown };
  const orig = GP.next;
  // STRETCH=3: den inderste generator, hvis eget next() (uden indre next()-kald) tog > 80 ms: kaldestedet (yield*-linjen) ved starten
  const IN: number[] = [];
  GP.next = function (this: unknown, ...a: unknown[]) {
    const t1 = performance.now(), ph = SLICE_STATS.phase;
    const at = process.env.STRETCH === '3' ? (new Error().stack ?? '').split('\n').slice(2, 6).map((l) => l.trim().replace(/.*\/(src\/[^)]*)\)?/, '$1')).join(' < ') : '';
    if (at) IN.push(0);
    try { return orig.apply(this, a); } finally {
      if (at) { const d0 = performance.now() - t1, kids = IN.pop()!; if (IN.length) IN[IN.length - 1] = Math.max(IN[IN.length - 1], d0); if (d0 > 80 && kids < d0 / 2) console.log(`  inderst ${Math.round(d0)} ms (børn ${Math.round(kids)}) ${ph} → ${SLICE_STATS.phase} @ ${at}`); } const d = performance.now() - t1; if (d > (BYPH.get(ph) ?? 0)) BYPH.set(ph, d); if (d > STRETCH.ms) { STRETCH.ms = d; STRETCH.ph = `${ph} → ${SLICE_STATS.phase}${process.env.STRETCH === '2' ? ` @ ${(new Error().stack ?? '').split('\n').slice(2, 9).map((l) => l.trim().replace(/\(.*\/(src\/[^)]*)\)/, '$1')).join(' < ')}` : ''}`; } }
  };
}
const tAll = performance.now();
while (gs().date < until) {
  // SAVE_AT=d1,d2,…: flere gem (SAVE med {d} i navnet giver ét pr. dato, ellers overskrives SAVE)
  if (process.env.SAVE && (process.env.SAVE_AT ?? '').split(',').includes(gs().date)) { writeFileSync(process.env.SAVE.replace('{d}', gs().date), Buffer.from(await (await serializeState(gs())).arrayBuffer())); console.log(`gemt ${gs().date}`); }
  const st0 = [SL_OFFERED.calls, FAST842E10.calls, FAST842E10.quick];
  const d = gs().date; times.clear(); cur = ''; t = performance.now();
  const t0 = t;
  STRETCH.ms = 0; const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
  flip();
  const ms = performance.now() - t0;
  if (process.env.STRETCH) { console.log(`${d} stræk ${Math.round(STRETCH.ms)} ms (${STRETCH.ph}) dag ${Math.round(ms)} ms lejeopbygninger ${SL_LOANEND.builds}; pr. fase: ${[...BYPH].sort((a, b) => b[1] - a[1]).slice(0, 9).map(([k, v]) => `${k} ${Math.round(v)}`).join(', ')}`); BYPH.clear(); }
  if (HASH) { const h = hash(); all.update(h); if (process.env.DAILY) console.log(`${d} ${h}`); }
  if (ms > SLOW) console.log(`${d} ${Math.round(ms)} ms [842c00 ${SL_OFFERED.calls - st0[0]}, 842e10 ${FAST842E10.calls - st0[1]} (hurtige ${FAST842E10.quick - st0[2]}) 84b6f0-genbrug ${MEMO84.hits}${MEMO84.bad ? ` AFVIGELSER ${MEMO84.bad}` : ''} 868210-genbrug ${MEMO868.hits}${MEMO868.bad ? ` AFV868 ${MEMO868.bad}` : ''} fut-sider ${FUT_PAGES.lazy}/${FUT_PAGES.all} bsearch ${BSEARCH.n}${BSEARCH.bad ? ` AFVBS ${BSEARCH.bad}/${BSEARCH.why}` : ''} 842c00-løkke ${LOOP842C00.skipped}]: ${[...times].sort((a, b) => b[1] - a[1]).slice(0, 9).map(([k, v]) => `${k} ${Math.round(v)}`).join(', ')}`);
}
console.log(`færdig ${gs().date} ${Math.round((performance.now() - tAll) / 1000)} s${HASH ? ` samlet ${all.digest('hex').slice(0, 16)}` : ''}`);
