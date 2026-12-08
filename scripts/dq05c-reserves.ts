// dq-05c: 0x52638a-reservepersonerne – antal, nationalitet, CA/PA, klubløse – oraklet (dagsbillede s1) og vores (createGame/dagen)
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const DAY = process.env.DAY ?? '2001-07-14';
const q = (a: number[]) => { const s = a.slice().sort((x, y) => x - y); return [0.1, 0.5, 0.9].map((f) => s[Math.floor(f * (s.length - 1))] ?? 0).join('/'); };
const top = (a: string[]) => { const c = new Map<string, number>(); for (const x of a) c.set(x, (c.get(x) ?? 0) + 1); return [...c].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([k, v]) => `${k}:${v}`).join(' '); };
if (process.argv[2] === 'oracle') {
  const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/${process.env.SNAP ?? 's1-3.9.60-e1'}`)!;
  const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === DAY)!);
  const str = (a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), R0 = +(process.env.R0 ?? 8718);
  const rs: { nat: string; ca: number; pa: number; free: boolean; yob: number }[] = [];
  for (let id = R0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61); if (!pr) continue;
    rs.push({ nat: str(m.u32(st + 0x1a) + 4), ca: m.s16(pr + 5), pa: m.s16(pr + 7), free: !m.u32(st + 0x39), yob: m.u16(st + 0x12) });
  }
  out(rs);
} else {
  const { createGame } = await import('../src/game/newgame');
  const { gs } = await import('../src/game/state');
  const w = JSON.parse(readFileSync(process.env.WORLD ?? `${homedir()}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`, 'utf8'));
  const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
  const g = gs();
  const rs = Object.values(g.players).filter((p) => p.id >= 8_900_000 && p.id < 8_901_000).map((p) => ({ nat: g.nations?.[p.nation]?.name ?? String(p.nation), ca: p.ca, pa: (p as any).pa ?? -1, free: !p.club, yob: +p.dob.slice(0, 4) }));
  out(rs);
}
function out(rs: { nat: string; ca: number; pa: number; free: boolean; yob: number }[]) {
  console.log(`${DAY}: reserver ${rs.length}, klubløse ${rs.filter((r) => r.free).length}, f. ${top(rs.map((r) => String(r.yob)))}`);
  console.log(`  nat: ${top(rs.map((r) => r.nat))}`);
  console.log(`  CA ${q(rs.map((r) => r.ca))}  PA ${q(rs.map((r) => r.pa))}`);
}
