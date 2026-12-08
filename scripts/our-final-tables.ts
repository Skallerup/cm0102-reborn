// vores slutstillinger (England 1–4: point 1/2/4/10/-4/sidst, hjemmesejr, uafgjort, mål) som cm-day-lockstep.ts sætter spillet op (Arsenal på ferie). WORLD=… SEED=n [UNTIL=2002-05-25] npx tsx scripts/our-final-tables.ts (dq-18)
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs(); g.manager.holiday = {};
const until = process.env.UNTIL ?? '2002-05-25';
const res = new Map<string, { comp: string; home: number; away: number; hg: number; ag: number }>();
while (g.date < until) {
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
  for (const f of Object.values(g.fixtures)) if (f.result && g.clubs[f.home]?.nation === eng && g.clubs[f.home]?.league === f.comp && g.clubs[f.away]?.league === f.comp) res.set(f.id, { comp: f.comp, home: f.home, away: f.away, hg: f.result.hg, ag: f.result.ag });
}
const by = new Map<string, typeof res extends Map<string, infer V> ? V[] : never>();
for (const x of res.values()) (by.get(x.comp) ?? by.set(x.comp, []).get(x.comp)!).push(x);
for (const [comp, ms] of by) {
  if (ms.length < 300) continue;
  const t = new Map<number, number>(); let hw = 0, d = 0, gl = 0;
  for (const x of ms) { gl += x.hg + x.ag; hw += +(x.hg > x.ag); d += +(x.hg === x.ag); t.set(x.home, (t.get(x.home) ?? 0) + (x.hg > x.ag ? 3 : x.hg === x.ag ? 1 : 0)); t.set(x.away, (t.get(x.away) ?? 0) + (x.ag > x.hg ? 3 : x.hg === x.ag ? 1 : 0)); }
  const p = [...t.values()].sort((a, b) => b - a), n = ms.length;
  const top = [...t].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k, v]) => g.clubs[k].name + ' ' + v).join(', ');
  console.log(`frø ${process.env.SEED} ${String((g as any).competitions?.[comp]?.name ?? comp).padEnd(24)} kampe ${n} hold ${p.length} 1/2/4/10/-4/sidst ${[p[0], p[1], p[3], p[9], p.at(-4), p.at(-1)].join('/')} hjemmesejr ${(hw / n).toFixed(3)} uafgj ${(d / n).toFixed(3)} mål/k ${(gl / n).toFixed(2)} | ${top}`);
}
