// Ejerens melding 30/11 (fyret med det stærkeste FCK): styrke → point i Superligaen mod Premier League i samme kørsel, og FCK's startellever.
//   WORLD=<world.json> npx tsx scripts/dk-strength.ts <ai|holiday> [frø = 1] [slutdato = 2002-06-30]
//   ai = FCK computerklub (mennesket styrer Wrexham), holiday = mennesket styrer FCK på ferie (quickPlayUserMatch).
// Uddata: én JSON-linje pr. liga (corr/hældning ppg mod top-11-CA, XI/top-11 pr. klub) + FCK's kampe (DIAG=1 på stderr).
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { labHooks, continueGame, quickPlayUserMatch } from '../src/game/sim';

const variant = process.argv[2] ?? 'ai', seed = Number(process.argv[3] ?? 1), until = process.argv[4] ?? '2002-06-30';
const world = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
const eng = nat('England'), den = nat('Denmark');
const fck = world.clubs.find((c) => c[2] === 'FC København')![0];
const user = variant === 'ai' ? world.clubs.find((c) => c[1] === 'Wrexham')![0] : fck;
createGame(world, { managerName: 'Lab', managerNation: den, clubId: user, activeNations: [den, eng], lang: 'en', masking: true, seed, mode: 'authentic' });
const g = gs();
g.options.engine = 'original';
const t0 = Date.now();
const top = (c: number, n: number) => squad(c).map((p) => p.ca).sort((a, b) => b - a).slice(0, n);
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / (a.length || 1);
const top1 = (c: string) => Object.values(g.comps).find((x) => x.type === 'league' && x.tier === 1 && g.nations[x.nation]?.name === c)!;
const L = { dk: top1('Denmark').id, en: top1('England').id };
// pr. liga: klub → [top11, top14, xi] pr. kamp
const S: Record<string, Record<number, number[][]>> = { [L.dk]: {}, [L.en]: {} };
const fckLog: unknown[] = [];
labHooks.report = (f, rep) => {
  const inL = f.comp in S;
  if (!inL && f.home !== fck && f.away !== fck) return;
  for (const side of [0, 1]) {
    const c = side ? f.away : f.home;
    const xiIds = rep.players.filter((l) => l.team === side && !l.sub).map((l) => l.id);
    const xi = xiIds.map((id) => g.players[id]?.ca ?? 0);
    const t11 = top(c, 11), t14 = top(c, 14);
    if (inL) ((S[f.comp][c] ??= [])).push([mean(t11), mean(t14), mean(xi)]);
    if (c === fck) {
      const best = squad(c).slice().sort((a, b) => b.ca - a.ca).slice(0, 11);
      const out = best.filter((p) => !xiIds.includes(p.id)).map((p) => `${p.last}:${p.ca}${p.injury ? 'I' : ''}${p.banned > 0 ? 'B' : ''}c${Math.round(p.condition)}`);
      const r = f.result ?? (rep as unknown as { hg: number; ag: number });
      fckLog.push({ d: g.date, comp: g.comps[f.comp]?.name ?? 'venskab', home: side === 0, opp: g.clubs[side ? f.home : f.away]?.short, xi: +mean(xi).toFixed(1), top11: +mean(t11).toFixed(1), out: out.join(' '), score: `${(rep as any).score ?? ''}` });
    }
  }
};
while (g.date < until) { const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); }
const corr = (x: number[], y: number[]) => { const mx = mean(x), my = mean(y); let n = 0, a = 0, b = 0; for (let i = 0; i < x.length; i++) { n += (x[i] - mx) * (y[i] - my); a += (x[i] - mx) ** 2; b += (y[i] - my) ** 2; } return n / Math.sqrt(a * b); };
const slope = (x: number[], y: number[]) => { const mx = mean(x), my = mean(y); let n = 0, a = 0; for (let i = 0; i < x.length; i++) { n += (x[i] - mx) * (y[i] - my); a += (x[i] - mx) ** 2; } return n / a; };
const out: Record<string, unknown> = { variant, seed, s: Math.round((Date.now() - t0) / 1000), stillFck: variant === 'ai' || g.userClub === fck };
for (const [k, id] of Object.entries(L)) {
  const T: Record<number, { pts: number; gp: number; gd: number }> = {};
  for (const f of Object.values(g.fixtures)) {
    if (f.comp !== id || !f.result) continue;
    const r = f.result;
    for (const [c, gf, ga] of [[f.home, r.hg, r.ag], [f.away, r.ag, r.hg]]) { const t = (T[c] ??= { pts: 0, gp: 0, gd: 0 }); t.gp++; t.gd += gf - ga; t.pts += gf > ga ? 3 : gf === ga ? 1 : 0; }
  }
  const clubs = Object.keys(T).map(Number);
  const rank = [...clubs].sort((a, b) => T[b].pts - T[a].pts || T[b].gd - T[a].gd);
  const st11 = clubs.map((c) => mean((S[id][c] ?? []).map((x) => x[0]))), st14 = clubs.map((c) => mean((S[id][c] ?? []).map((x) => x[1])));
  const xi = clubs.map((c) => mean((S[id][c] ?? []).map((x) => x[2])));
  const ppg = clubs.map((c) => T[c].pts / T[c].gp);
  const z = (a: number[]) => { const m = mean(a), s = Math.sqrt(mean(a.map((x) => (x - m) ** 2))); return a.map((x) => (x - m) / s); };
  out[k] = { n: clubs.length, games: mean(clubs.map((c) => T[c].gp)), corr11: +corr(st11, ppg).toFixed(2), corr14: +corr(st14, ppg).toFixed(2), corrXi: +corr(xi, ppg).toFixed(2),
    slope10: +(slope(st11, ppg) * 10).toFixed(2), slopeZ: +slope(z(st11), ppg).toFixed(3),
    table: rank.map((c, i) => { const j = clubs.indexOf(c); return `${i + 1}.${g.clubs[c]?.short} ${T[c].pts}p t11=${st11[j].toFixed(0)} xi=${xi[j].toFixed(0)}`; }) };
}
console.log(JSON.stringify(out));
if (process.env.DIAG) for (const l of fckLog) console.error(JSON.stringify(l));
