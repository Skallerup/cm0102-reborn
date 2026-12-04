// Bud på transferlistede (kontrakt +0x4e & 1) mod ikke-listede spillere i TRANSFER_MANAGER-tabellen [0xde1f54] (+8 køber, +0xc spiller) – oraklets
// dagsbilleder (SIDE=o) hvert STEP. dag. Tæller pr. spiller med spillerdata (+0x61) og klub: listede/ikke-listede, og hvor mange der har ≥ 1 bud
// (forskellige bud = køber+spiller+oprettelsesdato), opdelt i værdibånd (+0x52, £). Alle bud (også lukkede) i tabellen tæller.
//   [SEED=1] [DIR=<daysnap>] [STEP=7] npx tsx scripts/tm-listed-bids.ts
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { G, getContract, type CmMem } from '../src/game/cmMem';
const SEED = +(process.env.SEED ?? 1), STEP = +(process.env.STEP ?? 7), UNTIL = process.env.UNTIL ?? '2002-06-30';
const ix = readDaySnapIndex(process.env.DIR ?? `${homedir()}/cm0102-engine/oracle/daysnap/s${SEED}-3.9.60-e1`)!;
const band = (v: number) => (v < 250e3 ? 'a<250k' : v < 1e6 ? 'b<1M' : v < 4e6 ? 'c<4M' : 'd4M+');
const listedSeen = new Map<number, string>(), bidOn = new Map<number, Set<string>>(), allSeen = new Map<number, string>();
let k = 0;
for (const e of ix.snaps) {
  if (e.iso > UNTIL || k++ % STEP) continue;
  const m = loadDaySnap(ix, e) as unknown as CmMem;
  const n = m.s32(G.STAFF_COUNT), base = m.u32(G.STAFF);
  for (let id = 0; id < n; id++) {
    const st = (base + 0x6e * id) >>> 0;
    if (!m.u32(st + 0x61) || !m.u32(st + 0x39)) continue;
    const kk = getContract(m, st); if (!kk) continue;
    const b = band(m.s32(st + 0x52));
    if (m.u8(kk + 0x4e) & 1) listedSeen.set(id, b); else if (!listedSeen.has(id)) allSeen.set(id, b);
  }
  const tm = m.u32(0xde1f54), tab = m.u32(tm), size = m.s32(tm + 4);
  for (let i = 0; i < size; i++) {
    const o = m.u32(tab + 4 * i); if (!o) continue;
    const pid = m.s32(o + 0xc), key = `${m.s32(o + 8)}:${m.u16(o + 0x14)}:${m.s16(o + 0x12)}`;
    (bidOn.get(pid) ?? bidOn.set(pid, new Set()).get(pid)!).add(key);
  }
}
for (const id of listedSeen.keys()) allSeen.delete(id);
const row = (tag: string, s: Map<number, string>) => {
  const by: Record<string, [number, number, number]> = {};
  for (const [id, b] of s) { const r = (by[b] ??= [0, 0, 0]); r[0]++; const n = bidOn.get(id)?.size ?? 0; if (n) r[1]++; r[2] += n; }
  console.log(tag, Object.keys(by).sort().map((b) => `${b}: ${by[b][0]} spillere, ${by[b][1]} med bud (${(100 * by[b][1] / by[b][0]).toFixed(1)} %), ${(by[b][2] / by[b][0]).toFixed(2)} bud/spiller`).join(' | '));
};
row(`frø ${SEED} listet`, listedSeen); row(`frø ${SEED} ikke-listet`, allSeen);
