// dq-07/10: klubbernes manager (klub+0xcf) og hans Judging (np+0x17/+0x18, vist 0x544410) i England 14/7 – oraklet mod vores SlMem.  WORLD=… npx tsx scripts/_dqfree-mgr.mts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
const R = new URL('..', import.meta.url).pathname;
const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const { shownAttr_544410 } = await import(R + 'src/game/cmValue');
const str = (m: any, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const pname = (m: any, st: number) => st ? (str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`) : '-';
function dump(m: any, names: Set<string>) {
  const C = m.u32(0xae23b4), out = new Map<string, string>();
  for (let i = 0; i < 20000; i++) {
    const c = C + 0x245 * i, nm = str(m, c + 4);
    if (!names.has(nm) || out.has(nm)) continue;
    const mg = m.u32(c + 0xcf), np = mg ? m.u32(mg + 0x69) : 0;
    out.set(nm, mg ? `${pname(m, mg)} ja${np ? shownAttr_544410(m, np, m.u8(np + 0x17)) : '-'} jp${np ? shownAttr_544410(m, np, m.u8(np + 0x18)) : '-'} ca${np ? m.s16(np + 4) : '-'}` : 'ingen');
  }
  return out;
}
const w = JSON.parse(readFileSync(process.env.WORLD ?? homedir() + '/.cache/cm-divergence/world-dbs2-keep.json', 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
const { createGame } = await import(R + 'src/game/newgame');
const { gs } = await import(R + 'src/game/state');
const { buildSlMem } = await import(R + 'src/game/cmShortlistGame');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' } as never);
const g = gs();
const names = new Set<string>(Object.values(g.clubs).filter((c: any) => g.leagues?.[c.league]?.nation === eng || c.nation === eng).map((c: any) => c.name));
const S = buildSlMem(g);
const ours = new Map<string, string>(), m = S.m;
for (const c of Object.values(g.clubs) as any[]) {
  if (!names.has(c.name) || ours.has(c.name)) continue;
  const ca = S.clubAdr(c.id); if (!ca) { ours.set(c.name, 'ingen adr'); continue; }
  const mg = m.u32(ca + 0xcf), np = mg ? m.u32(mg + 0x69) : 0;
  const st = mg ? (S.byMem.get(m.s32(mg)) as any) : null;
  const gm = Object.values(g.staff).find((x: any) => x.club === c.id && x.role === 'manager') as any;
  ours.set(c.name, mg ? `${pname(m, mg) || (st ? st.first + ' ' + st.last : '?' + m.s32(mg))} ja${np ? shownAttr_544410(m, np, m.u8(np + 0x17)) : '-'} jp${np ? shownAttr_544410(m, np, m.u8(np + 0x18)) : '-'} ca${np ? m.s16(np + 4) : '-'}` : 'ingen' + (gm ? '(' + gm.first + ' ' + gm.last + ')' : ''));
}
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const om = loadDaySnap(ix, ix.snaps.find((x: any) => x.iso === (process.env.DAY ?? '2001-07-14'))!);
const orc = dump(om, names);
let same = 0, diffMgr = 0, diffJ = 0, n = 0;
for (const [k, o] of orc) {
  const v = ours.get(k) ?? 'mangler'; n++;
  if (v === o) { same++; continue; }
  const on = o.split(' ja')[0], vn = v.split(' ja')[0];
  if (on !== vn) diffMgr++; else diffJ++;
  if (process.env.V || (diffMgr + diffJ) <= 25) console.log(k.padEnd(28), '| O', o.padEnd(40), '| V', v);
}
console.log(`klubber ${n} ens ${same} anden manager ${diffMgr} samme manager, andre tal ${diffJ}`);
const P = (s: string) => { const r = /ja(\d+) jp(\d+) ca(-?\d+)/.exec(s); return r ? [+r[1], +r[2], +r[3]] : null; };
const B = new Map<string, number[]>();
for (const [k, o] of orc) { const a = P(o), b = P(ours.get(k) ?? ''); if (!a || !b) continue; const band = a[2] >= 100 ? 'ca100+' : a[2] >= 50 ? 'ca50-99' : 'ca<50'; const x = B.get(band) ?? [0, 0, 0, 0, 0, 0]; x[0]++; x[1] += a[0]; x[2] += b[0]; x[3] += a[1]; x[4] += b[1]; x[5] += a[0] === b[0] && a[1] === b[1] ? 1 : 0; B.set(band, x); }
for (const [k, x] of B) console.log(k, 'n', x[0], 'JA O/V', (x[1] / x[0]).toFixed(2), (x[2] / x[0]).toFixed(2), 'JP O/V', (x[3] / x[0]).toFixed(2), (x[4] / x[0]).toFixed(2), 'ens', x[5]);
