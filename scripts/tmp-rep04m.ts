// dq-04: vores klub +0x80 – hver skrivning pr. kilde (stakkens første src/game-funktion), engelske klubber, pr. måned og ugedag
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import type { GameState } from '../src/game/types';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g: GameState = gs();
g.manager.holiday = {};
const engIds = new Set(Object.values(g.clubs).filter((c) => c.nation === eng && c.league && !g.leagues[c.league]?.hidden).map((c) => c.id));
const agg = new Map<string, number>(); const big: string[] = [];
const src = () => { const st = (new Error().stack ?? '').split('\n').slice(3); for (const l of st) { const m = /at (?:Object\.)?(\S+) \(.*\/src\/game\/([\w./]+)\.ts/.exec(l); if (m && !/setClubRep/.test(m[1])) return `${m[2]}.${m[1]}`; } return '?'; };
let raw: Record<number, number> | undefined;
const wrap = () => {
  if (g.cmClubRep === raw && raw) return;
  const target = g.cmClubRep!; raw = new Proxy(target, { set(t, k, v) {
    const id = Number(k); const old = t[id];
    if (engIds.has(id) && old !== undefined && v !== old) {
      const d = v - old; const wd = (new Date(g.date + 'T00:00:00Z').getUTCDay() + 6) % 7; const mo = g.date.slice(0, 7); const s = src();
      agg.set(`${mo} ${s}`, (agg.get(`${mo} ${s}`) ?? 0) + d); agg.set(`${mo} wd${wd}`, (agg.get(`${mo} wd${wd}`) ?? 0) + d); agg.set(`${mo} tot`, (agg.get(`${mo} tot`) ?? 0) + d);
      agg.set(`ALL ${s}`, (agg.get(`ALL ${s}`) ?? 0) + d);
      if (Math.abs(d) >= 300) big.push(`${g.date} ${g.clubs[id].name} ${d} ${s}`);
    }
    t[id] = v; return true; } });
  g.cmClubRep = raw;
};
const until = process.env.UNTIL ?? '2002-06-30';
wrap();
while (g.date < until) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); wrap(); }
const N = engIds.size; console.log('N', N);
for (const [k, v] of [...agg].sort()) console.log(k, (v / N).toFixed(2));
console.log('BIG\n' + big.join('\n'));
