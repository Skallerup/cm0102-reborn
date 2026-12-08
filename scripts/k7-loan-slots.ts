// dq-04: trupplanens lejepladser (rolle 0xb, +0x24 & 1) pr. køberliga – oraklet (første 0x84af00-kald med hukommelse i fnt) mod vores g.cmPlan (snapshot)
//   npx tsx scripts/k7-loan-slots.ts oracle <fil.fnt>   |   WORLD=… SNAP=2001-11-30 CM_SEED=1 npx tsx scripts/k7-loan-slots.ts ours
import { readFileSync } from 'node:fs';
const w = JSON.parse(readFileSync(process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`, 'utf8'));
const lg = new Map<string, string>((w.clubs as unknown[][]).map((x) => [x[1] as string, x[4] as string]));
const acc = new Map<string, number[]>(); // liga → [klubber med lejeplads, lejepladser, åbne (f −1), åbne med +0x17 = −1, klubber med plan]
const add = (name: string, rows: { role: number; b24: number; f: number; s17: number }[]) => {
  const L = lg.get(name) ?? '?'; const a = acc.get(L) ?? [0, 0, 0, 0, 0]; acc.set(L, a); a[4]++;
  const ls = rows.filter((s) => s.role === 0xb && (s.b24 & 1));
  if (ls.length) a[0]++; a[1] += ls.length; a[2] += ls.filter((s) => s.f === -1).length; a[3] += ls.filter((s) => s.f === -1 && s.s17 === -1).length;
};
async function oracle(file: string) {
  const { readCalls } = await import('./fntrace/fnt');
  for (const c of readCalls(file, { fns: new Set([0x84af00]) })) {
    if (c.adr !== 0x84af00 || !c.mem) continue;
    const m = c.mem; const CL = m.u32(0xae23b4); const slm = m.u32(m.u32(0xde1f54) + 0x856); const tab = m.u32(slm + 0xdc);
    console.log('orakel', c.iso, '#', c.seq);
    for (let cid = 0; cid < 3000; cid++) {
      const ent = tab + 9 * cid, base = m.u32(ent); if (!base) continue;
      let name = ''; for (let i = 0; i < 50; i++) { const ch = m.u8(CL + 0x245 * cid + 4 + i); if (!ch) break; name += String.fromCharCode(ch); }
      if (!lg.has(name.trim())) continue;
      add(name.trim(), Array.from({ length: 40 }, (_, i) => { const s = base + 37 * i; return { role: m.u8(s), b24: m.u8(s + 0x24), f: m.s32(s + 0xf), s17: m.s32(s + 0x17) }; }));
    }
    break;
  }
}
async function ours() {
  await import('../src/game/newgame'); const { gs } = await import('../src/game/state'); const { loadOrCreate } = await import('./lib/snapshot');
  const { entryOf } = await import('../src/game/cmSquadPlanGame');
  loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7b6f0', advance: () => { throw new Error('intet snapshot'); }, date: process.env.SNAP ?? '2001-11-30' } as never);
  const g = gs(); console.log('os', g.date);
  for (const k of Object.keys(g.cmPlan ?? {})) { const cid = Number(k); const e = entryOf(g, cid); add(g.clubs[cid].name, e.slots); }
}
(process.argv[2] === 'oracle' ? oracle(process.argv[3]) : ours()).then(() => {
  for (const [L, a] of [...acc].sort((x, y) => y[1][4] - x[1][4])) if (['CM7', 'CM8', 'CM9', 'CM10', 'HN60'].includes(L)) console.log(`${L}: planer ${a[4]}, klubber m. lejeplads ${a[0]}, lejepladser ${a[1]}, åbne ${a[2]}, åbne uden bud ${a[3]}`);
}).catch((e) => { console.error(e); process.exit(1); });
