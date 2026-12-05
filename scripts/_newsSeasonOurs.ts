// midlertidig: vores nyheder pr. nøgle over en sæson for menneskeklubben (samme opsætning som cm-day-lockstep)
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { ANSWER_STATS } from '../src/game/cmContractManager';
import { storyStats } from '../src/game/cmStoriesGame';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const CLUB = process.env.CLUB ?? 'Arsenal';
const user = w.clubs.find((c) => c[1] === CLUB)![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic', cmStories: process.env.STORIES !== '0' });
const g = gs();
const t0 = Date.now(), d0 = Date.parse(g.date);
// oraklet: Arsenal på ferie (oracle/README.md – assistenten styrer); HOLIDAY=0 slår det fra
if (process.env.HOLIDAY !== '0') g.manager.holiday = {};
const end = process.env.END ?? '2002-06-30';
const seen = new Map<number, string>(); const dts = new Map<number, string>();
const kOf = (n: { key: string; params: Record<string, unknown> }) => n.key === 'board.cm' ? `board.cm(${String(n.params.k ?? n.params.bd ?? '').slice(0, 12)})` : n.key;
let last = '';
const DP = process.env.DUMPP ? new RegExp(process.env.DUMPP) : null;
while (g.date < end) {
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
  if (g.date !== last) { last = g.date; for (const n of g.news ?? []) if (!seen.has(n.id)) { seen.set(n.id, kOf(n)); dts.set(n.id, n.date.slice(0, 10));
    if (DP && DP.test(n.key)) console.log(`P\t${n.date.slice(0, 10)}\t${n.key}\t${JSON.stringify(n.params)}`); }
    if (DP && g.date.endsWith('-01')) { const sq = Object.values(g.players).filter((p) => p.club === user && !p.loan);
      console.log(`L\t${g.date}\tlisted ${sq.filter((p) => (p.cmContract?.b4e ?? 0) & 1).length} loanL ${sq.filter((p) => (p.cmContract?.b4e ?? 0) & 2).length} offers ${g.offers.filter((o) => o.seller === user).map((o) => `${o.loan ? 'L' : 'T'}:${o.status}`).join(',')}`); } }
}
for (const n of g.news ?? []) if (!seen.has(n.id)) seen.set(n.id, kOf(n));
const by = new Map<string, number>();
for (const k of seen.values()) by.set(k, (by.get(k) ?? 0) + 1);
console.log(`${CLUB} frø ${process.env.SEED ?? 1}: ${seen.size} nyheder til ${g.date} · cmStories ${g.cmStories ?? '-'} · ${((Date.now() - t0) / ((Date.parse(g.date) - d0) / 864e5)).toFixed(0)} ms/dag`);
console.log(`0x4d49a0 ${JSON.stringify(ANSWER_STATS)}`);
{ const { bdd34: _a, bdd33: _b, pre: _c, ...ss } = storyStats; console.log(`stories ${JSON.stringify(ss)}`); }
for (const [k, n] of [...by].sort((a, b) => b[1] - a[1])) console.log(`${n}\t${k}`);
if (process.env.DUMP) for (const [id, k] of seen) console.log(`D\t${dts.get(id) ?? ''}\t${k}`);
