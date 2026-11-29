// st5.mts <dato>: trupstatus (+0x4f>>4) for spillerne i engelske klubber efter alder/udløb/+0x3d – ORACLE=1 dagsbilledet, ellers vores (WORLD, CM_SEED)
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const D = process.argv[2];
const s8 = (v: number) => (v << 24) >> 24;
const T: Record<string, Record<number, number>> = {};
const add = (k: string, st: number) => { (T[k] ??= {})[st] = (T[k][st] ?? 0) + 1; };
const cat = (age: number, exp: string, b3d: number, st: number) => {
  add('alle', st);
  add(`alder ${age < 20 ? '<20' : age < 24 ? '20-23' : '24+'}`, st);
  if (age < 24 && exp <= '2002-06-30') add(`u24x ${b3d < 0 ? 'neg' : 'pos'}`, st);
};
if (process.env.ORACLE) {
  const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
  const { G, getContract } = await import(R + 'src/game/cmMem');
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!; const m = loadDaySnap(ix, ix.snaps.find((s: any) => s.iso === D)!) as any;
  const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
  const S = m.u32(G.STAFF), C = m.u32(G.CLUBS), nS = m.s32(G.STAFF_COUNT) + 30000;
  for (let id = 0; id < nS; id++) {
    const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue; const k = getContract(m, st); if (!k) continue;
    const kc = m.s32(k + 4); if (kc < 0) continue; if (str(m.u32(C + 0x245 * kc + 0x53) + 4) !== 'England') continue;
    if (m.u8(st + 0x3d) !== 0xb && m.u8(st + 0x3d) !== 0) { /* job */ }
    const age = 2001 - m.u16(st + 0x12) - (D.slice(5) < dayIso(m.s16(st + 0x10), m.u16(st + 0x12)).slice(5) ? 1 : 0);
    cat(age, dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), s8(m.u8(k + 0x3d)), m.u8(k + 0x4f) >> 4);
  }
} else {
  const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
  const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
  const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
  const eng = g.nations.findIndex((x: any) => x.name === 'England');
  for (const p of Object.values(g.players) as any[]) {
    if (!p.contract || g.clubs[p.club]?.nation !== eng) continue;
    const dob = p.dob.slice(0, 10); const age = Number(D.slice(0, 4)) - Number(dob.slice(0, 4)) - (D.slice(5) < dob.slice(5) ? 1 : 0);
    cat(age, p.contract.expires.slice(0, 10), p.cmContract?.b3d ?? 0, (p.cmContract?.b4f ?? 0) >> 4);
  }
}
for (const [k, v] of Object.entries(T).sort()) console.log(k.padEnd(12), Object.entries(v).map(([s, n]) => `${s}:${n}`).join(' '));
