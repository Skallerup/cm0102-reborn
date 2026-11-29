// K7k top-6: klubber, som originalens rotation i pick_team 0x6dbc50 (0x6dbdc4–0x6dc59f) kan ramme – omdømme club +0x80 ≥ 6000 –
// i oraklets dagsbillede (standard 2001-09-08), og (med IN=k7-devx-json) kat. 6-kampenes andel pr. alder for dem og for resten.
//   [ISO=2001-09-08] [IN=<k7-devx.json>] npx tsx scripts/k7-rot-clubs.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';

const ISO = process.env.ISO ?? '2001-09-08';
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === ISO)!);
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const big = new Map<string, number>();
for (let i = 0; i < nc; i++) {
  const a = C + 0x245 * i, rep = m.s16(a + 0x80);
  const nat = str(m, m.u32(a + 0x53) + 4, 51);
  if (rep >= 6000 && nat === 'England') big.set(str(m, a + 4, 51), rep);
}
console.log(`engelske klubber med omdømme ≥ 6000: ${big.size}`);
console.log([...big].sort((x, y) => y[1] - x[1]).map(([n, r]) => `${n} ${r}`).join(', '));
if (process.env.IN) {
  type R = { club: string; age: number; div: string; st6?: [number, number] };
  const J = JSON.parse(readFileSync(process.env.IN, 'utf8')) as { o: Record<string, R[]>; u: Record<string, R[]> };
  for (const d of Object.keys(J.o)) {
    const tier = new Set(J.o[d].filter((r) => /^English (Premier|First|Second|Third) Division$/.test(r.div)).map((r) => r.club));
    const line: string[] = [];
    for (const s of ['o', 'u'] as const) for (const grp of ['stor', 'rest']) {
      const rows = J[s][d].filter((r) => tier.has(r.club) && (grp === 'stor') === big.has(r.club));
      const tot = rows.reduce((a, r) => a + (r.st6?.[0] ?? 0), 0) || 1;
      const sh = (lo: number, hi: number) => (100 * rows.filter((r) => r.age >= lo && r.age < hi).reduce((a, r) => a + (r.st6?.[0] ?? 0), 0) / tot).toFixed(1);
      line.push(`${s} ${grp}: n ${tot} <21 ${sh(0, 21)} 21–26 ${sh(21, 27)} 27–29 ${sh(27, 30)} 30+ ${sh(30, 60)}`);
    }
    console.log(`${d}\n  ${line.join('\n  ')}`);
  }
}
