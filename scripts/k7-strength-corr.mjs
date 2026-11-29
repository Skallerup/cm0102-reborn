// Styrke -> resultat: hvor tydeligt vinder den staerkeste trup? Laeser JSON fra scripts/k7-goals.ts (JSON=...; sider = [vores, oraklet]).
//   node scripts/k7-strength-corr.mjs <k7-goals.json>[,<json>...] [saeson = 2001]
// Styrke = klubbens gns. CA for de 11 bedste, middel over sæsonens billeder (hver 14. dag). Pr. division og samlet (z-score inden for division):
// korrelation/haeldning styrke -> point, std af point, point for top-3 styrke, andel kampe vundet af den staerkeste side pr. styrkeforskel
// (alle / hjemme-staerkeste / ude-staerkeste). Oraklet = side med label 'oraklet'; alt andet = vores (frø).
import { readFileSync } from 'node:fs';
const files = (process.argv[2] ?? '').split(',').filter(Boolean);
const SEASON = Number(process.argv[3] ?? 2001);
const DIVS = ['English Premier Division', 'English First Division', 'English Second Division', 'English Third Division'];
const mean = (a) => a.reduce((t, x) => t + x, 0) / (a.length || 1);
const sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };
const corr = (x, y) => { const mx = mean(x), my = mean(y); let n = 0, a = 0, b = 0; for (let i = 0; i < x.length; i++) { n += (x[i] - mx) * (y[i] - my); a += (x[i] - mx) ** 2; b += (y[i] - my) ** 2; } return n / Math.sqrt(a * b); };
const slope = (x, y) => { const mx = mean(x), my = mean(y); let n = 0, a = 0; for (let i = 0; i < x.length; i++) { n += (x[i] - mx) * (y[i] - my); a += (x[i] - mx) ** 2; } return n / a; };

function analyse(side) {
  const res = {};
  const strOf = {};   // div -> club -> styrke
  for (const k of Object.keys(side.str)) { const [s, div] = k.split('|'); if (+s !== SEASON) continue; strOf[div] = Object.fromEntries(Object.entries(side.str[k]).map(([c, v]) => [c, mean(v)])); }
  for (const div of DIVS) {
    const st = strOf[div] ?? {}, pts = {}, gp = {};
    const ms = side.matches.filter((m) => m.s === SEASON && m.div === div && st[m.h] !== undefined && st[m.a] !== undefined);
    for (const c of Object.keys(st)) { pts[c] = 0; gp[c] = 0; }
    const rows = [];   // pr. kamp: styrkeforskel (staerkeste − svageste), staerkeste hjemme?, udfald for staerkeste (1/0.5/0)
    for (const m of ms) {
      const hp = m.hg > m.ag ? 3 : m.hg === m.ag ? 1 : 0, ap = m.ag > m.hg ? 3 : m.hg === m.ag ? 1 : 0;
      pts[m.h] += hp; pts[m.a] += ap; gp[m.h]++; gp[m.a]++;
      const d = st[m.h] - st[m.a], homeStrong = d >= 0;
      rows.push({ d: Math.abs(d), homeStrong, strongPts: homeStrong ? hp : ap, win: (homeStrong ? m.hg > m.ag : m.ag > m.hg) ? 1 : 0, draw: m.hg === m.ag ? 1 : 0, loss: (homeStrong ? m.hg < m.ag : m.ag < m.hg) ? 1 : 0, gd: homeStrong ? m.hg - m.ag : m.ag - m.hg });
    }
    const clubs = Object.keys(st).filter((c) => gp[c] > 0);
    // normaliser til point pr. kamp (oraklet kan have faerre kampe i et ufuldstaendigt udtraek)
    const ppg = clubs.map((c) => pts[c] / gp[c]), S = clubs.map((c) => st[c]);
    const rank = [...clubs].sort((a, b) => pts[b] / gp[b] - pts[a] / gp[a]);
    const byStr = [...clubs].sort((a, b) => st[b] - st[a]);
    const top3 = byStr.slice(0, 3);
    const champ = rank[0];
    res[div] = { n: clubs.length, games: ms.length, corr: corr(S, ppg), slope10: slope(S, ppg) * 10, sdStr: sd(S), sdPts38: sd(ppg) * (div === DIVS[0] ? 38 : 46), top3ppg: mean(top3.map((c) => pts[c] / gp[c])), top3rank: mean(top3.map((c) => rank.indexOf(c) + 1)), champStrRank: byStr.indexOf(champ) + 1, champPpg: pts[champ] / gp[champ], rows, st, ppg: Object.fromEntries(clubs.map((c) => [c, pts[c] / gp[c]])) };
  }
  return res;
}
const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : '-');
const sides = {};
for (const f of files) for (const s of JSON.parse(readFileSync(f, 'utf8'))) (sides[s.label.startsWith('frø') ? s.label : s.label] ??= []).push(analyse(s));
const oracle = (sides['oraklet'] ?? [])[0];
const ours = Object.entries(sides).filter(([k]) => k !== 'oraklet');
console.log(`Saeson ${SEASON}/${String(SEASON + 1).slice(2)} – styrke (gns. CA, 11 bedste) mod point pr. kamp`);
const line = (label, r, div) => `${label.padEnd(10)} ${fmt(r[div].corr)}  ${fmt(r[div].slope10)}   ${fmt(r[div].sdPts38, 1)}  ${fmt(r[div].top3ppg)}  ${fmt(r[div].top3rank, 1)}  ${r[div].champStrRank}  ${fmt(r[div].champPpg)}`;
for (const div of DIVS) {
  console.log(`\n${div} (n=${oracle?.[div].n}, kampe ${oracle?.[div].games})\n           corr  ppg/10CA  std(pt)  top3ppg  top3plac  mesterensStyrkeplac  mesterppg`);
  if (oracle) console.log(line('oraklet', oracle, div));
  for (const [k, [r]] of ours.map(([k, v]) => [k, v])) console.log(line(k, r, div));
}
// samlet: z-score inden for division, tre afdelinger
const pool = (r) => { const z = [], p = []; for (const div of DIVS) { const o = r[div]; const cs = Object.keys(o.st); const m = mean(cs.map((c) => o.st[c])), s = o.sdStr; for (const c of cs) { if (o.ppg[c] === undefined) continue; z.push((o.st[c] - m) / s); p.push(o.ppg[c]); } } return { corr: corr(z, p), slope: slope(z, p) }; };
console.log('\nSamlet (4 divisioner, z-score af styrke i divisionen): corr / ppg pr. 1 std styrke');
if (oracle) console.log('oraklet'.padEnd(10), fmt(pool(oracle).corr), fmt(pool(oracle).slope, 3));
for (const [k, [r]] of ours) console.log(k.padEnd(10), fmt(pool(r).corr), fmt(pool(r).slope, 3));
// kamp-niveau: styrkeforskel-spande (CA-point)
const BINS = [[0, 5], [5, 10], [10, 20], [20, 40], [40, 999]];
function binTable(label, r, filter) {
  const out = [];
  for (const [lo, hi] of BINS) {
    const rows = DIVS.flatMap((d) => r[d].rows).filter((x) => x.d >= lo && x.d < hi && filter(x));
    out.push({ n: rows.length, win: mean(rows.map((x) => x.win)), draw: mean(rows.map((x) => x.draw)), loss: mean(rows.map((x) => x.loss)), ppg: mean(rows.map((x) => x.strongPts)), gd: mean(rows.map((x) => x.gd)) });
  }
  return out;
}
for (const [name, flt] of [['alle kampe', () => true], ['staerkeste hjemme', (x) => x.homeStrong], ['staerkeste ude', (x) => !x.homeStrong]]) {
  console.log(`\nKamp-niveau, ${name}: CA-forskel (staerkeste − svageste) -> staerkestes sejr% / uafgjort% / tab% / point / maalforskel`);
  console.log('forskel     ' + ['oraklet', ...ours.map(([k]) => k)].map((l) => l.padEnd(34)).join(''));
  const tabs = [oracle, ...ours.map(([, [r]]) => r)].filter(Boolean).map((r) => binTable('', r, flt));
  BINS.forEach(([lo, hi], i) => console.log(`${String(lo).padStart(3)}–${String(hi === 999 ? '+' : hi).padEnd(4)}   ` + tabs.map((t) => `n=${String(t[i].n).padStart(4)} ${(t[i].win * 100).toFixed(0)}/${(t[i].draw * 100).toFixed(0)}/${(t[i].loss * 100).toFixed(0)} ${fmt(t[i].ppg)}pt ${fmt(t[i].gd)}`.padEnd(34)).join('')));
}
