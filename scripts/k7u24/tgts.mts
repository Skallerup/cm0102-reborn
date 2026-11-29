// tgts.mts: mål (+0xf) på spillerpladser (rolle 0xb) efter den tvungne plan i o.json (orun.py) og u.json (k7-planrun-ours.ts):
// alder, klub, kontraktens udløb og om målet var nyt (i 'who') – oraklet slås op i dagsbilledet DATE, vores i SNAPF's hukommelse.
//   O=o.json U=u.json SNAPF=… DATE=2003-12-14 npx tsx scripts/k7u24/tgts.mts
import { join } from 'node:path'; import { homedir } from 'node:os'; import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { deserialize } from 'node:v8';
const R = new URL('../../', import.meta.url).pathname;
const { loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const { G, getContract } = await import(R + 'src/game/cmMem');
const D = process.env.DATE ?? '2003-12-14';
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const str = (m: any, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
function show(m: any, file: string, tag: string) {
  const d = JSON.parse(readFileSync(file, 'utf8')); const who = new Set(d.who.map((x: any) => x.id));
  const S = m.u32(G.STAFF), C = m.u32(0xae23b4); const agg: Record<string, number> = {};
  for (const r of d.res) for (const s of r.slots ?? []) {
    if (s.role !== 0xb || s.f < 0 || s.f === s.h) continue;
    const st = S + 0x6e * s.f, k = getContract(m, st), kc = k ? m.s32(k + 4) : -1;
    const exp = k ? dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)) : '';
    const age = (Date.parse(D) - Date.parse(dayIso(m.s16(st + 0x10), m.u16(st + 0x12)))) / 3.15576e10;
    const key = `${who.has(s.f) ? 'ny' : 'gammel'} ${kc < 0 ? 'fri' : 'kontr'} ${age < 24 ? 'u24' : '24+'} ${exp && exp <= '2004-06-30' ? 'udløb≤30/6-04' : ''}`;
    agg[key] = (agg[key] ?? 0) + 1;
    if (process.env.ROWS) console.log(' ', tag, r.club, '→', str(m, m.u32(st + 4) + 4), str(m, m.u32(st + 8) + 4), age.toFixed(1), kc >= 0 ? str(m, C + 0x245 * kc + 4) : '-', exp, who.has(s.f) ? 'ny' : 'gammel', 'b7', s.b7, 'g', s.g);
  }
  console.log(tag, JSON.stringify(agg));
}
const ix = readDaySnapIndex(join(homedir(), 'cm0102-engine/oracle/daysnap/s1-3.9.60-y23-e14'))!;
show(loadDaySnap(ix, ix.snaps.find((x: any) => x.iso === D)) as any, process.env.O!, 'oraklet');
const { setGame, restoreIndexes } = await import(R + 'src/game/state');
const { buildSlMem } = await import(R + 'src/game/cmShortlistGame');
const x = deserialize(gunzipSync(readFileSync(process.env.SNAPF!))) as any; setGame(x.g); restoreIndexes(x.idx);
show((buildSlMem(x.g) as any).m, process.env.U!, 'vores');
