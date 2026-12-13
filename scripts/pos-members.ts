// Positionslisternes medlemmer: oraklets billede (ph-76b100-keep-snap post-76b100-229/264, slm-lister) mod spillets g.cmPosLists på samme dag (oraclekeep-verden, frø 1). N=0: kun opgørelse.  npx tsx scripts/pos-members.ts
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';
import { createGame } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { G } from '../src/game/cmMem';
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs() as any;
const nn = (i: number) => g.nations?.[i]?.name ?? i;
const R = `${process.env.HOME}/cm0102-engine/oracle/runs/ph-76b100-keep-snap`;
for (const [day, iso] of [[229, '2001-08-20'], [264, '2001-09-24']] as const) {
  while (g.date < iso || !g.dayDone || g.pendingFixture) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
  const m = loadSnap(`${R}/post-76b100-${day}-2001.bin`);
  const slm = m.u32(m.u32(0xde1f54) + 0x856) >>> 0, base = m.u32(G.STAFF) >>> 0;
  const str = (a: number) => { let s = ''; if (!a) return s; for (let i = 0; i < 60; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const orc = new Set<number>(); let on = 0;
  for (let pos = 0; pos < 16; pos++) { const n = m.s32(slm + 0x98 + 4 * pos), LA = m.u32(slm + 0x18 + 4 * pos) >>> 0; on += n; for (let j = 0; j < n; j++) orc.add(m.s32(LA + 12 * j)); }
  const byMem = new Map<number, any>(); for (const p of Object.values(g.players) as any[]) if (p.cmMemId !== undefined) byMem.set(p.cmMemId, p);
  const sById = new Map<number, any>(); for (const s of Object.values(g.staff) as any[]) if (s.cmMemId !== undefined) sById.set(s.cmMemId, s);
  const ours = new Set<number>(); let un = 0, our = 0;
  for (const L of g.cmPosLists.a as number[][]) for (let i = 0; i < L.length; i += 3) { our++; const k = L[i]; const p = k >= 0 ? g.players[k] : g.staff[-1 - k]; if (p?.cmMemId !== undefined) ours.add(p.cmMemId); else un++; }
  console.log(`dag ${day} (${m.s16(0xae2c90)}) spillets ${g.date} posLists.d ${g.cmPosLists.d}: poster orakel ${on} vi ${our}; personer orakel ${orc.size} vi ${ours.size} (uden cmMemId ${un})`);
  const desc = (id: number) => { const p = byMem.get(id) ?? sById.get(id); const st = base + 0x6e * id;
    const o = `orakel ${str(m.u32(st + 4))} ${str(m.u32(st + 8))} sp ${m.u32(st + 0x61) ? 1 : 0}`;
    if (!p) return `${id} ${o} | ikke hos os`;
    const c = p.club ? g.clubs[p.club] : undefined;
    return `${id} ${o} | ${p.first} ${p.last} nat ${nn(p.nation)} klub ${c ? c.name + '/' + nn(c.nation) : '-'} loan ${p.loan?.from ?? ''} cmMem ${p.cmMem} moves ${JSON.stringify((p.moves ?? []).slice(-1))} ret ${p.cmRetire ?? ''}`; };
  const onlyO = [...orc].filter((x) => !ours.has(x)), onlyU = [...ours].filter((x) => !orc.has(x));
  console.log(`kun orakel ${onlyO.length}, kun os ${onlyU.length}`);
  const cat = new Map<string, number>(); const exs = new Map<string, string[]>();
  for (const x of onlyO) {
    const st = base + 0x6e * x, p = byMem.get(x), s = sById.get(x);
    const k = `orakel ${m.u32(st + 0x61) ? 'sp' : 'np'} klub ${m.u32(st + 0x39) ? 'ja' : 'nej'} | os ${p ? 'spiller ' + (p.club ? (g.activeNations.includes(g.clubs[p.club]?.nation) ? 'klub-aktiv' : 'klub-ude') : 'fri') : s ? 'stab ' + (s.club ? 'klub' : 'fri') + ' ' + s.role : 'ingen'}`;
    cat.set(k, (cat.get(k) ?? 0) + 1); const e = exs.get(k) ?? exs.set(k, []).get(k)!; if (e.length < 3) e.push(desc(x));
  }
  for (const [k, v] of [...cat].sort((a, b) => b[1] - a[1])) { console.log(`  ${v}\t${k}`); for (const e of exs.get(k)!) console.log(`      ${e}`); }
  const pc: string[] = []; for (let pos = 0; pos < 16; pos++) pc.push(`${pos}:${m.s32(slm + 0x98 + 4 * pos)}/${(g.cmPosLists.a[pos] as number[]).length / 3}`);
  console.log('  pr. position orakel/os ' + pc.join(' '));
  if (process.env.N === '0') continue;
  for (const x of onlyO.slice(0, +(process.env.N ?? 25))) console.log('  O ' + desc(x));
  for (const x of onlyU.slice(0, +(process.env.N ?? 25))) console.log('  U ' + desc(x));
}
