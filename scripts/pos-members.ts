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
const R = `${process.env.HOME}/cm0102-engine/oracle/runs/${process.env.RUN ?? 'ph-76b100-keep-snap'}`, PH = process.env.PH ?? '76b100';
const DAYS: [number, string, number, string?, string?][] = process.env.DAYS ? JSON.parse(process.env.DAYS) : [[229, '2001-08-20', 2001], [264, '2001-09-24', 2001]];
for (const [day, iso, yr, run, ph] of DAYS) {
  while (g.date < iso || !g.dayDone || g.pendingFixture) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
  const m = loadSnap(run ? `${process.env.HOME}/cm0102-engine/oracle/runs/${run}/post-${ph}-${day}-${yr}.bin` : `${R}/post-${PH}-${day}-${yr}.bin`);
  const slm = m.u32(m.u32(0xde1f54) + 0x856) >>> 0, base = m.u32(G.STAFF) >>> 0;
  const str = (a: number) => { let s = ''; if (!a) return s; for (let i = 0; i < 60; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const orc = new Set<number>(); let on = 0;
  for (let pos = 0; pos < 16; pos++) { const n = m.s32(slm + 0x98 + 4 * pos), LA = m.u32(slm + 0x18 + 4 * pos) >>> 0; on += n; for (let j = 0; j < n; j++) orc.add(m.s32(LA + 12 * j)); }
  // (de pensionerede i regen-køen – CmRegenQ.p: personposten bliver til regen'en)
  const RET = new Map<number, any>(); for (const q of g.cmRegenQ ?? []) if (q.p && !q.st) RET.set(q.p.id, q.p);
  const byMem = new Map<number, any>(); for (const p of [...Object.values(g.players), ...RET.values()] as any[]) if (p.cmMemId !== undefined) byMem.set(p.cmMemId, p);
  const sById = new Map<number, any>(); for (const s of Object.values(g.staff) as any[]) if (s.cmMemId !== undefined) sById.set(s.cmMemId, s);
  const ours = new Set<number>(); let un = 0, our = 0;
  for (const L of g.cmPosLists.a as number[][]) for (let i = 0; i < L.length; i += 3) { our++; const k = L[i]; const p = k >= 0 ? g.players[k] ?? RET.get(k) : g.staff[-1 - k]; if (p?.cmMemId !== undefined) ours.add(p.cmMemId); else { un++; if (un <= 5) console.log(`  uden cmMemId: key ${k} ${p ? `${p.first} ${p.last} club ${g.clubs[p.club]?.name ?? '-'} role ${p.role ?? ''} cmClub ${p.cmClub ?? ''} cmMem ${p.cmMem} regen ${p.regen ?? ''} born ${p.born ?? p.dob ?? ''} retired ${p.retired ?? ''} keys ${Object.keys(p).join(',')}` : 'FINDES IKKE'}`); } }
  console.log(`dag ${day} (${m.s16(0xae2c90)}) spillets ${g.date} posLists.d ${g.cmPosLists.d}: poster orakel ${on} vi ${our}; personer orakel ${orc.size} vi ${ours.size} (uden cmMemId ${un})`);
  const desc = (id: number) => { const p = byMem.get(id) ?? sById.get(id); const st = base + 0x6e * id;
    const r61 = m.u32(st + 0x61), o = `orakel ${str(m.u32(st + 4))} ${str(m.u32(st + 8))} sp ${r61 ? 1 : 0}${r61 ? ' [' + Array.from({ length: 11 }, (_, i) => (m.u8(r61 + 0xf + i) << 24) >> 24) + ']' : ''} lister ${Array.from({ length: 16 }, (_, q) => q).filter((q) => { const n = m.s32(slm + 0x98 + 4 * q), LA = m.u32(slm + 0x18 + 4 * q) >>> 0; for (let j = 0; j < n; j++) if (m.s32(LA + 12 * j) === id) return true; return false; })}`;
    if (!p) return `${id} ${o} | ikke hos os`;
    const c = p.club ? g.clubs[p.club] : undefined;
    return `${id} ${o} | ${p.first} ${p.last} ${p.pos ? '[' + [...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1]] + '] ' : ''}nat ${nn(p.nation)} klub ${c ? c.name + '/' + nn(c.nation) : '-'} loan ${p.loan?.from ?? ''} cmMem ${p.cmMem} moves ${JSON.stringify((p.moves ?? []).slice(-1))} ret ${p.cmRetire ?? ''}`; };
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
  if (process.env.POSDIFF) {
    // pr. position 0–14: hvem der kun er på oraklets/vores liste, med spillerpostens +0xf..+0x19 i oraklet mod spillets p.pos/p.side (+0x17 = side[2], +0x18 = side[0], +0x19 = side[1])
    const tally = new Map<string, number>(); let shown = 0;
    for (let pos = +(process.env.P0 ?? 0); pos < +(process.env.P1 ?? 15); pos++) {
      const n = m.s32(slm + 0x98 + 4 * pos), LA = m.u32(slm + 0x18 + 4 * pos) >>> 0, o = new Set<number>(), u = new Set<number>();
      for (let j = 0; j < n; j++) o.add(m.s32(LA + 12 * j));
      const L = g.cmPosLists.a[pos] as number[]; for (let i = 0; i < L.length; i += 3) { const k = L[i]; const p = k >= 0 ? g.players[k] ?? RET.get(k) : g.staff[-1 - k]; if (p?.cmMemId !== undefined) u.add(p.cmMemId); }
      for (const [side, A, B] of [['O', o, u], ['U', u, o]] as const) for (const id of A) if (!B.has(id)) {
        const st = base + 0x6e * id, r = m.u32(st + 0x61), p = byMem.get(id);
        const ob = r ? Array.from({ length: 11 }, (_, i) => (m.u8(r + 0xf + i) << 24) >> 24) : [];
        const ub = p ? [...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1]] : [];
        const same = ob.join(',') === ub.join(',');
        const key = `${same ? 'bytes ens' : 'bytes forskellige'}`; tally.set(key, (tally.get(key) ?? 0) + 1);
        if (shown++ < +(process.env.POSDIFF)) console.log(`  pos ${pos} ${side} ${id} ${str(m.u32(st + 8))} np ${m.u32(st + 0x69) ? 1 : 0} os ${p ? 'spiller' : sById.get(id) ? 'stab ' + sById.get(id).role + ' klub ' + (sById.get(id).club ?? '') + ' cmClub ' + (sById.get(id).cmClub ?? '') : '-'} orakel [${ob}] os [${ub}] ${p ? 'ca ' + p.ca + ' klub ' + (g.clubs[p.club]?.name ?? '-') : 'ikke spiller'}`);
      }
    }
    console.log('  ' + [...tally].map(([k, v]) => `${k}: ${v}`).join(', '));
    { // alle spillere: oraklets +0xf..+0x19 mod spillets – hvor mange er ens, og fordeling af de forskellige på id-område/byte
      let eq = 0, ne = 0; const byOff = new Array(11).fill(0), hi: number[] = [];
      for (const [id, p] of byMem) { const r = m.u32(base + 0x6e * id + 0x61); if (!r) continue;
        const ub = [...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1]]; let d = false;
        for (let i = 0; i < 11; i++) if (((m.u8(r + 0xf + i) << 24) >> 24) !== ub[i]) { byOff[i]++; d = true; }
        if (d) { ne++; hi.push(id); } else eq++; }
      hi.sort((x, y) => x - y);
      for (const id of hi.slice(0, +(process.env.EX ?? 0))) { const p = byMem.get(id), r = m.u32(base + 0x6e * id + 0x61); console.log(`   ${id} ${p.first} ${p.last} orakel [${Array.from({ length: 11 }, (_, i) => (m.u8(r + 0xf + i) << 24) >> 24)}] os [${[...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1]]}] pos.len ${p.pos.length} side ${JSON.stringify(p.side)} ca ${p.ca}`); }
      console.log(`  alle spillere: bytes ens ${eq}, forskellige ${ne} pr. byte ${byOff}; id'er ${hi.slice(0, 15)} … ${hi.slice(-5)}`);
    }
    continue;
  }
  if (process.env.N === '0') continue;
  for (const x of onlyO.slice(0, +(process.env.N ?? 25))) console.log('  O ' + desc(x));
  for (const x of onlyU.slice(0, +(process.env.N ?? 25))) console.log('  U ' + desc(x));
}
