// tr-pool: oraklets kontraktudløbsdage (kontrakt +0x2d/+0x2f) blandt klubspillere i ét dagsbillede, maj/juni pr. dag, øvrige pr. måned.
//   DIR=s1-3.9.60-y23-e14 DATE=2003-05-04 npx tsx scripts/k7-expiry-dist.ts
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/${process.env.DIR}`)!;
const e = ix.snaps.find((s) => s.iso === process.env.DATE)!;
const m = loadDaySnap(ix, e);
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const S = m.u32(0xae23bc), n = m.s32(0xae2364);
const h: Record<string, number> = {};
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id, pr = m.u32(st + 0x61);
  if (!pr || m.u8(st + 0x3d) === 16 || !m.u32(st + 0x39)) continue;
  const ci = m.s32(m.u32(0xae2d0c) + 79 * id);
  if (ci < 0) continue;
  const k = m.u32(m.u32(0xae1050)) + 80 * ci;
  const d = dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f));
  const key = /-0[56]-/.test(d) ? d : d.slice(0, 7);
  h[key] = (h[key] ?? 0) + 1;
}
console.log(Object.entries(h).sort().map(([a, b]) => `${a}=${b}`).join(' '));
