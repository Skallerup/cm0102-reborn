// freesign.mts <datoA> <datoB>: spillere UDEN kontrakt på datoA med kontrakt i en engelsk klub på datoB, efter alder og udløbsår –
// ORACLE=1 dagsbillederne (staff-id), ellers vores (WORLD, CM_SEED; player-id)
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const [DA, DB] = process.argv.slice(2);
type I = { has: boolean; eng: boolean; age: number; exp: string; club: string; nm: string };
const T: Record<string, number> = {};
const L: string[] = [];
const tally = (A: Map<number, I>, B: Map<number, I>) => {
  for (const [id, b] of B) {
    const a = A.get(id);
    if (!b.has || !b.eng || (a && a.has)) continue;
    const k = `${b.age < 24 ? 'u24' : '24+'} udl ${b.exp.slice(0, 4)}`; T[k] = (T[k] ?? 0) + 1;
    if (b.age < 24) L.push(`${b.nm} ${b.age} ${b.club} ${b.exp}`);
  }
};
if (process.env.ORACLE) {
  const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
  const { G, getContract } = await import(R + 'src/game/cmMem');
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
  const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
  const info = (D: string) => {
    const m = loadDaySnap(ix, ix.snaps.find((s: any) => s.iso === D)!) as any;
    const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
    const S = m.u32(G.STAFF), C = m.u32(G.CLUBS), nS = m.s32(G.STAFF_COUNT);
    const out = new Map<number, I>();
    for (let id = 0; id < nS; id++) {
      const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue; const k = getContract(m, st);
      const kc = k ? m.s32(k + 4) : -1;
      const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
      out.set(id, { has: !!k && kc >= 0, eng: kc >= 0 && str(m.u32(C + 0x245 * kc + 0x53) + 4) === 'England', age: 2001 - m.u16(st + 0x12) - (D.slice(5) < dob.slice(5) ? 1 : 0),
        exp: k ? dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)) : '', club: kc >= 0 ? str(m.u32(C + 0x245 * kc + 4)) : '-', nm: `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`.trim() });
    }
    return out;
  };
  tally(info(DA), info(DB));
} else {
  const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
  const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
  const info = (D: string) => {
    const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
    const eng = g.nations.findIndex((x: any) => x.name === 'England');
    const out = new Map<number, I>();
    for (const p of Object.values(g.players) as any[]) {
      const dob = p.dob.slice(0, 10);
      out.set(p.id, { has: !!p.contract && !!g.clubs[p.club], eng: g.clubs[p.club]?.nation === eng, age: Number(D.slice(0, 4)) - Number(dob.slice(0, 4)) - (D.slice(5) < dob.slice(5) ? 1 : 0),
        exp: p.contract?.expires?.slice(0, 10) ?? '', club: g.clubs[p.club]?.name ?? '-', nm: `${p.first} ${p.last}` });
    }
    return out;
  };
  tally(info(DA), info(DB));
}
console.log(JSON.stringify(Object.fromEntries(Object.entries(T).sort())));
if (process.env.LIST) for (const l of L.slice(0, 30)) console.log(l);
