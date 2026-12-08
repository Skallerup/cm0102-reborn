// dq-36: fyringsovervejelsen 0x69aba0 kald for kald – oraklet (fntrace-optagelse med mem=69aba0) mod vores spil (FNP-meldingen i cmBoard.ts)
//   npx tsx scripts/dq36-cd-trace.ts oracle <fil.fnt> [fra] [til]
//   npx tsx scripts/dq36-cd-trace.ts ours <frø> [fra] [til]          (WORLD = world-fil, standard oraklets world-dbs2-oraclekeep.json)
// Uddata: pr. kald dato|klub|lost|w6 før|terninger (n:r …)|fyret; til sidst en optælling (kald, w6 ≤ 4275, med terninger, fyret).
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const [mode, a1, from = '2001-11-01', to = '2001-12-31'] = process.argv.slice(2);
interface Row { iso: string; club: string; lost: number; w6: number; draws: string; sack: number }
const rows: Row[] = [];

if (mode === 'oracle') {
  const { readCalls } = await import('./fntrace/fnt');
  for (const c of readCalls(a1, { fns: new Set([0x69aba0]), from, to })) {
    if (c.adr !== 0x69aba0 || !c.mem) continue;
    const m = c.mem;
    const C = m.u32(0xae23b4), cl = c.args[0], i = (cl - C) / 0x245;
    const rb = m.u32(m.u32(0xb67a44)) + 0x49 * i;
    let name = ''; for (let k = 0; k < 50; k++) { const b = m.u8(cl + 4 + k); if (!b) break; name += String.fromCharCode(b); }
    let sack = 0;
    for (const [ad, by] of c.writes ?? []) if (ad <= rb + 2 && rb + 2 < ad + by.length && (by[rb + 2 - ad] & 2) && !(m.u8(rb + 2) & 2)) sack = 1;
    rows.push({ iso: c.iso, club: name, lost: c.args[1] & 0xff, w6: m.s16(rb + 6), draws: c.rands.map((r) => `${r.n}:${r.r}`).join(' '), sack });
  }
} else {
  const { createGame } = await import('../src/game/newgame');
  const { gs } = await import('../src/game/state');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { FNP } = await import('../src/game/fnProbe');
  const w = JSON.parse(readFileSync(process.env.WORLD ?? join(homedir(), 'cm0102-engine/oracle/world-dbs2-oraclekeep.json'), 'utf8'));
  const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng],
    lang: 'en', masking: true, seed: +a1, mode: 'authentic' });
  let g = gs(); g.manager.holiday = {};
  let day = g.date.slice(0, 10);
  FNP.on = (adr, d) => {
    if (adr !== 0x69aba0 || day < from) return;
    const dr: string[] = []; for (let k = 0; k < Math.min(d.k, 12); k++) dr.push(`${d[`n${k}`]}:${d[`r${k}`]}`);
    rows.push({ iso: day, club: g.clubs[d.club]?.name ?? `#${d.club}`, lost: d.lost, w6: d.w6, draws: dr.join(' '), sack: d.sack });
  };
  while (g.date.slice(0, 10) <= to) { day = g.date.slice(0, 10); const r = continueGame(); if (r?.match) quickPlayUserMatch(); g = gs(); }
  FNP.on = null;
}
for (const r of rows) if (r.w6 <= 4275 || r.sack || process.env.ALL) console.log(`${r.iso}|${r.club}|${r.lost}|${r.w6}|${r.draws}|${r.sack ? 'FYRET' : ''}`);
const low = rows.filter((r) => r.w6 <= 4275);
console.log(`# kald ${rows.length}, w6≤4275 ${low.length} (lost ${low.filter((r) => r.lost).length}), med terninger ${rows.filter((r) => r.draws).length}, fyret ${rows.filter((r) => r.sack).length}`);
if (process.env.CNT) {
  // kald pr. klub og pr. (lost) – til sammenligning af kaldmængden
  const m = new Map<string, number>(); for (const r of rows) m.set(`${r.club}|${r.lost}`, (m.get(`${r.club}|${r.lost}`) ?? 0) + 1);
  for (const [k, v] of [...m].sort()) console.log(`CNT ${k}|${v}`);
  const dm = new Map<string, number>(); for (const r of rows) dm.set(r.iso, (dm.get(r.iso) ?? 0) + 1);
  for (const [k, v] of [...dm].sort()) console.log(`DAY ${k}|${v}`);
}
