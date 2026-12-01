// K7 3 mod 3: vores frø 1–3 (k7-s<N>.json) mod oraklets frø 1–3 (theirs i k7-s1.json = frø 1, orc-2/orc-3.json = frø 2/3, ORSEED=2|3 ONLY_ORACLE=1).
// node scripts/k7-o3.mjs <mappe med k7-s1..3.json og orc-2/3.json> [antal]
import { readFileSync } from 'node:fs';
const D = process.argv[2], N = Number(process.argv[3] ?? 40);
const J = (f) => JSON.parse(readFileSync(`${D}/${f}`, 'utf8'));
const us = [1, 2, 3].map((s) => J(`k7-s${s}.json`).metrics);
const oraFiles = [us[0], J('orc-2.json').metrics, J('orc-3.json').metrics];
const key = (m) => `${m.area}|${m.name}`;
const rows = [];
us[0].forEach((m, mi) => {
  for (let si = 0; si < m.ours.length; si++) {
    const u = us.map((x) => x[mi].ours[si]).filter((v) => v !== null);
    const o = oraFiles.map((x) => x.find((y) => key(y) === key(m))?.theirs[si]).filter((v) => v !== null && v !== undefined);
    if (u.length < 3 || o.length < 3) continue;
    const mean = (a) => a.reduce((p, c) => p + c, 0) / a.length;
    const uMin = Math.min(...u), uMax = Math.max(...u), oMin = Math.min(...o), oMax = Math.max(...o);
    const gap = uMin > oMax ? uMin - oMax : uMax < oMin ? uMax - oMin : 0;
    const mo = mean(o), mu = mean(u);
    const spreadO = oMax - oMin;
    rows.push({ k: key(m), si, u, o, mu, mo, gap, rel: gap / Math.max(Math.abs(mo), 1e-9), relMean: (mu - mo) / Math.max(Math.abs(mo), 1e-9), spreadO, noise: spreadO / Math.max(Math.abs(mo), 1e-9), abs: Math.abs(mo) });
  }
});
const f = (a) => a.map((v) => (Math.abs(v) >= 100 ? Math.round(v) : +v.toFixed(2))).join('/');
const real = rows.filter((r) => r.gap > 0 && r.abs >= 5).sort((a, b) => b.rel - a.rel);
console.log(`| # | felt | sæson | vores 1/2/3 | oraklet 1/2/3 | afv. snit % | hul til nærmeste orakelfrø % | oraklets spredning % |\n|---|---|---|---|---|---|---|---|`);
real.slice(0, N).forEach((r, i) => console.log(`| ${i + 1} | ${r.k.replace(/CA-udvikling \(samme spiller start→slut, engelsk klub ved start\)/, 'ΔCA')} | s${r.si + 1} | ${f(r.u)} | ${f(r.o)} | ${(r.relMean * 100).toFixed(0)} | ${(r.rel * 100).toFixed(0)} | ${(r.noise * 100).toFixed(0)} |`));
console.log(`\nIalt ${rows.length} sammenlignelige, ${rows.filter((r) => r.gap === 0).length} overlapper oraklets spredning (støj), ${real.length} adskilt (|orakel|>=5).`);
// PICK=regex: alle rækker (også støj) hvis felt matcher
if (process.env.PICK) {
  const re = new RegExp(process.env.PICK, 'i');
  console.log('\n| felt | sæson | vores 1/2/3 | oraklet 1/2/3 | afv. snit % | status |\n|---|---|---|---|---|---|');
  for (const r of rows.filter((x) => re.test(x.k))) console.log(`| ${r.k.replace(/CA-udvikling \(.*\)/, 'ΔCA')} | s${r.si + 1} | ${f(r.u)} | ${f(r.o)} | ${(r.relMean * 100).toFixed(0)} | ${r.gap > 0 ? `ADSKILT ${(r.rel * 100).toFixed(0)} %` : 'støj (overlap)'} |`);
}
