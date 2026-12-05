// tr-target r7: spillernes værdi (staff +0x52 / Player.value) pr. engelsk division – oraklets dagsbillede mod vores snapshot (k7third, 13/7-02)
//   npx tsx scripts/k7-s2-values.ts o <daysnap-mappe> <iso>        |   WORLD=<world> npx tsx scripts/k7-s2-values.ts u <frø>
import { readFileSync } from 'node:fs';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { G as GA, getContract, type SparseMem } from '../src/game/cmMem';
import { oStaffName } from './fntrace/adapters';

const TIER: Record<string, string> = { 'English Premier Division': 'P', 'English First Division': '1', 'English Second Division': '2', 'English Third Division': '3' };
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const q = (a: number[]) => { const s = [...a].sort((x, y) => x - y); const p = (f: number) => (s.length ? Math.round(s[Math.floor(f * (s.length - 1))] / 1000) : 0); return `n ${s.length} p50 ${p(0.5)}k p75 ${p(0.75)}k p90 ${p(0.9)}k p97 ${p(0.97)}k`; };
const out = (who: string, iso: string, V: Record<string, number[]>) => console.log(who, iso, Object.entries(V).sort().map(([k, a]) => `${k}: ${q(a)}`).join(' | '));
if (process.argv[2] === 'o') {
  const ix = readDaySnapIndex(process.argv[3])!; const e = ix.snaps.find((s) => s.iso >= process.argv[4])!; const m = loadDaySnap(ix, e);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c), S = m.u32(0xae23bc), ns = m.s32(GA.STAFF_COUNT);
  const grp = (cix: number) => { if (cix < 0 || cix >= nc) return '-'; const a = C + 0x245 * cix; if (str(m, m.u32(a + 0x53) + 4) !== 'England') return 'X'; const dv = m.u32(a + 0x57); return TIER[dv ? str(m, dv + 4) : ''] ?? 'X'; };
  const V: Record<string, number[]> = {};
  for (let i = 0; i < ns; i++) {
    const st = S + 0x6e * i, k = getContract(m as never, st); if (!k) continue;
    const g = grp(m.s32(k + 4)); if (g === 'X' || g === '-') continue;
    const v = m.s32(st + 0x52); if (v > 0) (V[g] ??= []).push(v);
  }
  out('O', e.iso, V);
  if (process.env.NAMES) { const want = new Set(readFileSync(process.env.NAMES, 'utf8').trim().split('\n').map((l) => l.split(' ')[0]));
    for (let i = 0; i < ns; i++) { const st = S + 0x6e * i, nm = oStaffName(m as never, st).replace(/ /g, '_'); if (want.has(nm)) console.log(nm, 'O', m.s32(st + 0x52)); } }
} else {
  (async () => {
    const { gs } = await import('../src/game/state');
    const { loadOrCreate } = await import('./lib/snapshot');
    const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
    loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.argv[3]), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7third', advance: () => { throw new Error('intet snapshot'); }, date: process.env.SNAPD ?? '2002-07-13' });
    const { cmGbp } = await import('../src/game/cmMoney');
    const g = gs(); const V: Record<string, number[]> = {};
    // Player.value er i € (cmValuesApply: +0x52 / cmGbp) – oraklets +0x52 er £ (r8: uden omregningen ser vores værdier 1/0,86 = 1,16× for høje ud)
    for (const p of Object.values(g.players) as any[]) {
      const c = g.clubs[p.club]; if (!c || p.virtual) continue;
      const t = TIER[g.comps[c.league]?.name ?? g.leagues[c.league]?.name ?? '']; if (!t) continue;
      if (p.value > 0) (V[t] ??= []).push(p.value * cmGbp(g, p.club));
    }
    out('U', g.date.slice(0, 10), V);
    if (process.env.NAMES) for (const l of readFileSync(process.env.NAMES, 'utf8').trim().split('\n')) {
      const [nm, ov, ofee] = l.split(' '); const ps = (Object.values(g.players) as any[]).filter((p) => `${p.first}_${p.last}`.replace(/ /g, '_') === nm);
      for (const p of ps) { const c = g.clubs[p.club]; console.log(nm, 'O', ov, ofee, '| U', p.value, 'ca', p.ca, 'pa', p.pa, c ? (TIER[g.comps[c.league]?.name ?? g.leagues[c.league]?.name ?? ''] ?? 'X') + ':' + c.name : '-'); }
    }
  })();
}
