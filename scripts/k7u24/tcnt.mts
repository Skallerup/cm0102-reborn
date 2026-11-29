// tcnt.mts: trupplanens tæller +8 (dage siden planen) for de 92 ligaklubber, i spande à 14 dage – oraklets dagsbilleder mod vores snapshots.
//   S1=<snap 2003-11-30> S2=<snap 2003-12-14> npx tsx scripts/k7u24/tcnt.mts
import { join } from 'node:path'; import { homedir } from 'node:os'; import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { deserialize } from 'node:v8';
const R = new URL('../../', import.meta.url).pathname;
const { loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const str = (m: any, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(join(homedir(), 'cm0102-engine/oracle/daysnap/s1-3.9.60-y23-e14'))!;
for (const [iso, f] of [[process.env.D1 ?? '2003-11-30', process.env.S1!], [process.env.D2 ?? '2003-12-14', process.env.S2!]]) {
  const LG = new Set<string>();
  const x = deserialize(gunzipSync(readFileSync(f))) as any; const g = x.g;
  const eng = g.nations.findIndex((n: any) => n.name === 'England');
  const uc: number[] = [];
  for (const [cid, st] of Object.entries(g.cmPlan ?? {}) as any) {
    const c = g.clubs[cid]; const ln = g.comps?.[c.league]?.name ?? '';
    if (c.nation !== eng || !/^English (Premier|First|Second|Third) Division$/.test(ln)) continue;
    LG.add(c.name); uc.push(st.c);
  }
  const m = loadDaySnap(ix, ix.snaps.find((s: any) => s.iso === iso)) as any;
  const slm = m.u32(m.u32(0xde1f54) + 0x856), C = m.u32(0xae23b4); const oc: number[] = [];
  for (let c = 0; c < 6000; c++) { const ca = C + 0x245 * c; if (!LG.has(str(m, ca + 4))) continue; oc.push(m.u8(m.u32(slm + 0xdc) + 9 * c + 8)); }
  const h = (xs: number[]) => { const b = new Array(11).fill(0); for (const v of xs) b[Math.min(10, Math.floor(v / 14))]++; return b.join(' '); };
  console.log(iso, 'tæller/14 dage: oraklet', oc.length, h(oc), '| vores', uc.length, h(uc));
}
