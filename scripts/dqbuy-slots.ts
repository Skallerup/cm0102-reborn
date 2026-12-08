// dq-buy r7: en klubs 40 ønskelistepladser (0x25 bytes: rolle +0, mål +0xf, +0x13, +0x24 = bit 0 leje + (>>1)&0xf ønsket trupstatus → 0x846920's a4)
// oraklet: SIDE=o FNT=<fil> CLUB="Manchester City" [MAX=1] (ved indgangen til 0x83f3a0-kald for klubben)
// vores:   SIDE=u CLUB="Manchester City" DATES=2001-10-08,2001-10-12 [SEED=1]
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import type { CmMem } from '../src/game/cmMem';
const CLUB = process.env.CLUB ?? 'Manchester City';
const hx = (b: number[]) => b.map((x) => x.toString(16).padStart(2, '0')).join('');
function dump(m: CmMem, self: number, cid: number, name: (id: number) => string, tag: string) {
  const base = m.u32((m.u32(self + 0xdc) + 9 * cid) >>> 0);
  const cnt: Record<string, number> = {};
  for (let i = 0; i < 0x28; i++) {
    const sl = (base + 0x25 * i) >>> 0, role = m.u8(sl), b24 = m.u8(sl + 0x24);
    const id = m.s32(sl + 0xf), id13 = m.s32(sl + 0x13);
    if (role === 0 && id === -1 && id13 === -1 && !b24) continue;
    const k = `r${role}/st${(b24 >> 1) & 0xf}${b24 & 1 ? 'L' : ''}`; cnt[k] = (cnt[k] ?? 0) + 1;
    const raw: number[] = []; for (let j = 0; j < 0x25; j++) raw.push(m.u8(sl + j));
    console.log(`${tag} plads${i} rolle ${role} st ${(b24 >> 1) & 0xf}${b24 & 1 ? ' leje' : ''} mål ${id >= 0 ? name(id) : id} +13 ${id13 >= 0 ? name(id13) : id13} | ${hx(raw)}`);
  }
  console.log(`${tag} SUM ${Object.entries(cnt).sort().map(([k, v]) => `${k}:${v}`).join(' ')}`);
}
if (process.env.SIDE === 'o') {
  const { readCalls } = await import('./fntrace/fnt');
  const { oClubName, oStaffById } = await import('./fntrace/adapters');
  let n = 0;
  for (const c of readCalls(process.env.FNT!, { fns: new Set([0x83f3a0]) })) {
    if (c.adr !== 0x83f3a0 || !c.mem) continue;
    const m = c.mem as unknown as CmMem, cl = c.args[1] >>> 0;
    if (oClubName(m, cl) !== CLUB) continue;
    dump(m, c.ecx >>> 0, m.s32(cl), (id) => oStaffById(m, id), `O ${c.iso.slice(0, 10)} #${c.seq}`);
    if (++n >= +(process.env.MAX ?? 1)) break;
  }
} else {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { gs } = await import('../src/game/state');
  const { SL_DIAG } = await import('../src/game/cmShortlistGame');
  type W = Parameters<typeof createGame>[0];
  const w = JSON.parse(readFileSync(process.env.WORLD ?? join(homedir(), 'cm0102-engine/oracle/world-dbs2-oraclekeep.json'), 'utf8')) as W;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
  const dates = new Set((process.env.DATES ?? '2001-10-08').split(','));
  let S: Parameters<NonNullable<typeof SL_DIAG.after>>[0] | null = null;
  SL_DIAG.after = (x) => { S = x; };
  let g = gs(); g.manager.holiday = {};
  const last = [...dates].sort().pop()!;
  while (g.date.slice(0, 10) <= last) {
    const d = g.date.slice(0, 10);
    if (dates.has(d)) {
      const { entryOf } = await import('../src/game/cmSquadPlanGame');
      const cid = +Object.entries(g.clubs).find(([, c]) => (c as { name: string }).name === CLUB)![0];
      const nm = (id: number) => { const p = id > -1 ? g.players[id] : undefined; return p ? `${p.first} ${p.last}` : String(id); };
      const cnt: Record<string, number> = {};
      entryOf(g, cid).slots.forEach((x, i) => {
        if (x.role === 0xb && x.f === -1 && x.s13 === -1 && x.b24 === 0x1e) return;
        const k = `r${x.role}/st${(x.b24 >> 1) & 0xf}${x.b24 & 1 ? 'L' : ''}`; cnt[k] = (cnt[k] ?? 0) + 1;
        console.log(`U ${d} plads${i} rolle ${x.role} st ${(x.b24 >> 1) & 0xf}${x.b24 & 1 ? ' leje' : ''} mål ${nm(x.f)} +13 ${nm(x.s13)} b3 ${x.b3} b7 ${x.b7} bb ${x.bb} s17 ${x.s17} dag ${x.day}/${x.year}`);
      });
      console.log(`U ${d} SUM ${Object.entries(cnt).sort().map(([k, v]) => `${k}:${v}`).join(' ')}`);
      dates.delete(d);
    }
    const r = continueGame(); if (r?.match) quickPlayUserMatch(); g = gs();
  }
}
process.exit(0);
