// tr-pool: spilstartens trupplan 0x83cb40 for én klub – vores inddata mod oraklets spor sq4.txt (SA/SP), parret på navn|fødselsdato via daysnap 14/7.
//   CLUB="Newcastle United" OCLUB=1403 WORLD=<dbs2> npx tsx scripts/_trpool-sqdump.ts   (kræver den midlertidige krog __sqDump i cmSquadPlanGame.ts)
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { readCalls } from './sq-trace-check';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const CLUB = process.env.CLUB ?? 'Newcastle United', OCLUB = Number(process.env.OCLUB ?? 1403);
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === '2001-07-14')!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364), oKey = new Map<number, string>();
for (let id = 0; id < n; id++) { const st = S + 0x6e * id; oKey.set(m.u32(st), `${str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`); }
const call = readCalls(process.env.SQ ?? `${homedir()}/cm0102-engine/oracle/runs/sq4.txt`, 400).find((c) => +c.sa[2] === OCLUB && c.sa[4] === '1')!;
console.log('O SA', call.sa.slice(0, 22).join(' '));
const O = new Map<string, string[]>();
for (const [h, ch, rh] of call.sp) { const t = h.split(' '); O.set(oKey.get(+t[1]) ?? t[1], [t.slice(2).join(' '), ch, rh]); }
const hex = (a: ArrayLike<number> | null) => (a ? Array.from(a, (x) => (x & 0xff).toString(16).padStart(2, '0')).join('') : '-');
const g0 = await import('../src/game/state');
const { createGame } = await import('../src/game/newgame');
(globalThis as any).__sqDump = (cid: number, ind: any, e: any) => {
  const g = g0.gs(); if (g.clubs[cid]?.name !== CLUB || !ind.first) return;
  const { squad, ...rest } = ind;
  console.log('U ind', JSON.stringify({ ...rest, today: undefined }));
  for (const p of squad) {
    const pl = g.players[p.id], key = pl ? `${pl.first} ${pl.last}|${pl.dob}` : `#${p.id}`;
    const c = p.contract;
    const u = `job ${p.job} age ${p.age} club ${p.clubId} 5a ${p.b5a} 5b ${p.b5b} val ${p.value} j ${p.joinedDay}:${p.joinedYear} inj ${p.injW2c ?? -999} rec ${p.recurring} ret ${+p.retiring} loan ${+p.loan} tr ${+p.inTransfer} bid ${+p.bid} d ${+p.deal1}${+p.deal2} gen ${+p.generated}`;
    const uc = c ? `3d ${c.b3d} 35 ${c.b35} 45 ${c.b45} 4e ${c.b4e} 4f ${c.b4f} end ${c.endDay}:${c.endYear}` : '-';
    const o = O.get(key); O.delete(key);
    console.log(`${key.padEnd(34)} U ${u} | ${uc}\n${''.padEnd(34)} O ${o ? o[0] : '-'} | ${o && o[1] !== '-' ? (() => { const b = o[1].match(/../g)!.map((x) => parseInt(x, 16)); const s8 = (v: number) => (v << 24) >> 24; return `3d ${s8(b[0x3d])} 35 ${b[0x35]} 45 ${(b[0x45] | (b[0x46] << 8) | (b[0x47] << 16) | (b[0x48] << 24)) >>> 0} 4e ${b[0x4e]} 4f ${b[0x4f]} end ${(b[0x2d] | (b[0x2e] << 8))}:${b[0x2f] | (b[0x30] << 8)}`; })() : '-'}`);
    if (o && hex(p.rec) !== o[2]) console.log(`${''.padEnd(34)} rec U ${hex(p.rec)}\n${''.padEnd(34)}     O ${o[2]}`);
  }
  for (const k of O.keys()) console.log(`kun O: ${k} ${O.get(k)![0]}`);
};
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
