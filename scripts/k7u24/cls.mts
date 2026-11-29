// mål efter tvungen trupplan: u24-udløbere efter fortegn(+0x3d)/status(+0x4f>>4) og spillerens gruppe; ORACLE=1 <json> <dato> | <json> (ours: CM_SEED/WORLD/D)
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const J = JSON.parse(readFileSync(process.argv[2], 'utf8')) as { res: { club: string; g: string; slots: { f: number; h: number; g: number; role: number }[] }[] };
const s8 = (v: number) => (v << 24) >> 24;
const yi = (x: string, y: string) => { const [a1, b1, c1] = x.split('-').map(Number), [a2, b2, c2] = y.split('-').map(Number); let n = a2 - a1; if (b2 < b1 || (b2 === b1 && c2 < c1)) n--; return n; };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const T: Record<string, number> = {}; let all = 0;
const inc = (k: string) => { T[k] = (T[k] ?? 0) + 1; };
const LST: string[] = [];
if (process.env.ORACLE) {
  const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
  const { G, getContract } = await import(R + 'src/game/cmMem');
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!; const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === process.argv[3])!) as any;
  const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  const S = m.u32(G.STAFF), C = m.u32(G.CLUBS);
  for (const r of J.res) for (const s of r.slots) {
    if (s.role !== 0xb || s.f < 0 || s.f === s.h) continue; all++;
    const st = S + 0x6e * s.f, k = getContract(m, st); if (!k) { inc('ingen kontrakt'); continue; }
    const kc = m.s32(k + 4); const eng = kc >= 0 && str(m.u32(C + 0x245 * kc + 0x53) + 4) === 'England';
    const exp = dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12)) || `${m.s16(st + 0x18)}-07-01`;
    const u24x = eng && exp && exp <= '2002-06-30' && yi(dob, exp) < 24;
    if (!u24x) { inc('andre'); continue; }
    const slm = m.u32(m.u32(0xde1f54) + 0x856), bse = m.u32(m.u32(slm + 0xdc) + 9 * (r as any).cix), old = bse && m.s32(bse + 0x25 * (s as any).i + 0xf) === s.f;
    const k2 = `u24x ${s8(m.u8(k + 0x3d)) < 0 ? 'neg' : 'pos'}${s.g & 1 ? 'L' : 'T'} st=${m.u8(k + 0x4f) >> 4} ${old ? 'gl' : 'ny'}`; inc(k2);
    LST.push(`${k2} ${str(m.u32(st + 4))} ${str(m.u32(st + 8))} (${str(m.u32(C + 0x245 * kc + 4))}) -> ${r.club}`);
  }
} else {
  const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
  const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
  const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: process.env.D!, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
  const eng = g.nations.findIndex((x: any) => x.name === 'England');
  for (const r of J.res) for (const s of r.slots) {
    if (s.role !== 0xb || s.f < 0 || s.f === s.h) continue; all++;
    const p = g.players[s.f]; if (!p || !p.contract) { inc('ingen kontrakt'); continue; }
    const exp = p.contract.expires.slice(0, 10);
    const u24x = g.clubs[p.club]?.nation === eng && exp <= '2002-06-30' && yi(p.dob.slice(0, 10), exp) < 24;
    if (!u24x) { inc('andre'); continue; }
    const { fromRow } = await import(R + 'src/game/cmSquadPlanGame'); const cid = Object.values(g.clubs).find((c: any) => c.name === r.club) as any;
    const old = cid && g.cmPlan?.[cid.id] && fromRow(g.cmPlan[cid.id].s[(s as any).i]).f === s.f;
    const k2 = `u24x ${(p.cmContract?.b3d ?? 0) < 0 ? 'neg' : 'pos'}${s.g & 1 ? 'L' : 'T'} st=${(p.cmContract?.b4f ?? 0) >> 4} ${old ? 'gl' : 'ny'}`; inc(k2);
    LST.push(`${k2} ${p.first} ${p.last} (${g.clubs[p.club]?.name}) -> ${r.club}`);
  }
}
console.log('mål i alt', all, JSON.stringify(Object.fromEntries(Object.entries(T).sort())));
if (process.env.LIST) for (const l of LST.sort()) console.log(l);
// SC=1: kandidaterne ved 0x84013e (score) for u24-udløbere efter kategori: antal, andel −10000, andel over grænserne
if (process.env.SC) {
  const A: Record<string, { n: number; neg: number; pass: number }> = {};
  const catOf = new Map<string, string>();
  if (process.env.ORACLE) {
    const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
    const { G, getContract } = await import(R + 'src/game/cmMem');
    const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!; const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === process.argv[3])!) as any;
    const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
    const S = m.u32(G.STAFF), C = m.u32(G.CLUBS), nS = m.s32(G.STAFF_COUNT) + 30000;
    for (let id = 0; id < nS; id++) {
      const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue; const k = getContract(m, st); if (!k) continue;
      const kc = m.s32(k + 4); if (kc < 0) continue; const cl = C + 0x245 * kc; if (str(m.u32(cl + 0x53) + 4) !== 'England') continue;
      const exp = dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12)) || `${m.s16(st + 0x18)}-07-01`;
      const u = exp && exp <= '2002-06-30' && yi(dob, exp) < 24;
      if (u) (((globalThis as any).CA ??= {})[`${s8(m.u8(k + 0x3d)) < 0 ? 'neg' : 'pos'} st=${m.u8(k + 0x4f) >> 4}`] ??= []).push(m.s16(m.u32(st + 0x61) + 5));
      catOf.set(`${(str(m.u32(st + 4)) + ' ' + str(m.u32(st + 8))).trim()}|${str(cl + 4)}`, u ? `${s8(m.u8(k + 0x3d)) < 0 ? 'neg' : 'pos'} st=${m.u8(k + 0x4f) >> 4}` : 'andre');
    }
  } else {
    const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
    const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
    const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: process.env.D!, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
    const eng = g.nations.findIndex((x: any) => x.name === 'England');
    for (const p of Object.values(g.players) as any[]) {
      if (!p.contract || g.clubs[p.club]?.nation !== eng) continue; const exp = p.contract.expires.slice(0, 10);
      const u = exp <= '2002-06-30' && yi(p.dob.slice(0, 10), exp) < 24;
      if (u) (((globalThis as any).CA ??= {})[`${(p.cmContract?.b3d ?? 0) < 0 ? 'neg' : 'pos'} st=${(p.cmContract?.b4f ?? 0) >> 4}`] ??= []).push(p.ca);
      catOf.set(`${p.first} ${p.last}|${g.clubs[p.club].name}`, u ? `${(p.cmContract?.b3d ?? 0) < 0 ? 'neg' : 'pos'} st=${(p.cmContract?.b4f ?? 0) >> 4}` : 'andre');
    }
  }
  for (const x of (J as any).sc) {
    const c = catOf.get(`${x.name}|${x.club}`) ?? 'ukendt'; const a = A[c] ??= { n: 0, neg: 0, pass: 0 };
    if (x.sc !== -10000) ((globalThis as any).R2 ??= {} as Record<string, number[]>)[c] = [...(((globalThis as any).R2[c]) ?? []), x.sc / Math.max(1, x.thr)];
    a.n++; if (x.sc === -10000) a.neg++; if (x.sc >= x.thr && x.sc >= x.best - 10000) a.pass++;
  }
  for (const [k, a] of Object.entries(A).sort()) console.log(k.padEnd(12), 'n', a.n, '−10000', (a.neg / a.n).toFixed(3), 'over', a.pass, (a.pass / a.n).toFixed(4));
  // viljen 0x846920 for dem, der nåede 0x840642
  const W: Record<string, number[]> = {};
  for (const x of (J as any).who) { const c = catOf.get(`${x.name}|${x.club}`) ?? 'ukendt'; (W[c] ??= []).push(x.w); }
  const q = (a: number[], p: number) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(p * (s.length - 1))]; };
  for (const [k, a] of Object.entries(W).sort()) console.log('vilje', k.padEnd(12), 'n', a.length, '=0', a.filter((v) => v === 0).length, '≥3.15', a.filter((v) => v >= 3.15).length, 'p50/p90', q(a, 0.5)?.toFixed(2), q(a, 0.9)?.toFixed(2));
  for (const [k, a] of Object.entries((globalThis as any).CA ?? {}).sort() as [string, number[]][]) console.log('pulje CA', k.padEnd(12), 'n', a.length, 'p25/50/75/90', [0.25, 0.5, 0.75, 0.9].map((p) => q(a, p)).join('/'));
  for (const [k, a] of Object.entries((globalThis as any).R2 ?? {}).sort() as [string, number[]][]) console.log('sc/grænse', k.padEnd(12), 'n', a.length, 'p25/50/75/90/97', [0.25, 0.5, 0.75, 0.9, 0.97].map((p) => q(a, p).toFixed(2)).join('/'));
}
