// Liga Cup'ens holdudtagelse hos os (pick_team 0x6dbc50, FNP-meldingen i gridMatch.ts) – til sammenligning med oraklets PICK_TRACE
// (RECOMP_MATCH_TRACE_COMP=352, scripts/lc-pick-oracle.py). Spillet startes som cm-day-lockstep.ts (England, Arsenal, ferie).
//   WORLD=<world-dbs2.json> SEED=1 npx tsx scripts/lc-pick-ours.ts <ud.json> [til-dato = 2001-12-12]
// Ud: pr. LC-udtagelse dato, klub, modstander, omdømme, flag, hold +0x1a (rotation), kandidater, de 11's CA og truppens 11 bedste CA, resultatet.
import { readFileSync, writeFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs, squad } from '../src/game/state';
import { FNP } from '../src/game/fnProbe';

const [out, until = '2001-12-12'] = process.argv.slice(2);
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === (process.env.CLUB ?? 'Arsenal'))![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: ['England'].map((n) => w.nations.findIndex((x) => x.name === n)), lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
type Rec = Record<string, number | string>;
const picks: { date: string; d: Record<string, number>; xiCa: number[]; top11: number; ages: number[] }[] = [];
FNP.on = (adr, d) => {
  if (adr !== 0x6dbc50) return;
  const xi = Array.from({ length: 11 }, (_, i) => d[`x${i}`]).filter((x) => x);
  const cas = squad(d.club).map((p) => p.ca).sort((a, b) => b - a);
  const dob = (id: number) => g.players[id]?.dob;
  picks.push({ date: g.date, d, xiCa: xi.map((id) => g.players[id]?.ca ?? 0), top11: cas.slice(0, 11).reduce((a, b) => a + b, 0) / 11,
    ages: xi.map((id) => (dob(id) ? Math.floor((Date.parse(g.date) - Date.parse(dob(id)!)) / 31557600000) : 0)) });
};
const lc = new Map<number, Rec>();
const grab = () => {
  for (const f of Object.values(g.fixtures)) if (f.comp.startsWith('LC-') && f.result) lc.set(f.id, { date: f.date, stage: f.stage ?? '', home: f.home, away: f.away, hg: f.result.hg, ag: f.result.ag, pens: f.result.pens ? f.result.pens.join('-') : '' });
};
let last = '';
while (g.date < until || !g.dayDone || g.pendingFixture) {
  const r = continueGame();
  if (r?.match) quickPlayUserMatch();
  if (g.date !== last) { grab(); last = g.date; }
}
grab();
const rows: Rec[] = [];
for (const p of picks) {
  const f = [...lc.values()].find((x) => x.date === p.date && (x.home === p.d.club || x.away === p.d.club));
  if (!f) continue;
  const opp = (f.home === p.d.club ? f.away : f.home) as number;
  rows.push({ date: p.date, stage: f.stage, club: g.clubs[p.d.club]?.name ?? '', opp: g.clubs[opp]?.name ?? '', home: f.home === p.d.club ? 1 : 0,
    score: `${f.hg}-${f.ag}${f.pens ? ` p${f.pens}` : ''}`, rep: p.d.rep, oppRep: p.d.opp, flags: p.d.flags.toString(16), b1a: p.d.b1a, b16: p.d.b16, n: p.d.n,
    xiCa: Math.round(p.xiCa.reduce((a, b) => a + b, 0) / Math.max(1, p.xiCa.length)), top11: Math.round(p.top11), age: +(p.ages.reduce((a, b) => a + b, 0) / Math.max(1, p.ages.length)).toFixed(1) });
}
writeFileSync(out, JSON.stringify(rows));
console.log(`${rows.length} LC-udtagelser → ${out} (spillets dato ${g.date})`);
