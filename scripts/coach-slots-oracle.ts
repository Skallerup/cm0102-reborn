// Klubbernes trænerpladser (+0xd3 assistent, +0x19f ×5 trænere) ved spilstarten 14/7-01 mod oraklet (daysnap s1-3.9.60-e1, frø 1, England).
//   WORLD=<world-dbs2.json> [SEED=1] npx tsx scripts/coach-slots-oracle.ts
// Sammenligner pr. klub (navn) i begge: hvem der står på pladserne (navn), og om rækkefølgen er ens.
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { coachSlots } from '../src/game/cmCoachSlots';

const str = (m: ReturnType<typeof loadDaySnap>, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === '2001-07-14')!);
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const nm = (st: number) => { if (!st) return ''; const c = str(m, m.u32(st + 0xc)); return c || `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`; };
const oracle = new Map<string, string[]>();
for (let i = 0; i < nc; i++) {
  const c = C + 0x245 * i;
  oracle.set(str(m, c + 4, 51), [nm(m.u32(c + 0xd3)), ...[0, 1, 2, 3, 4].map((k) => nm(m.u32(c + 0x19f + 4 * k)))]);
}
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
if (process.env.OLD) delete g.cmCoachSlot;
const sn = (s: { first: string; last: string } | null | undefined) => (s ? `${s.first} ${s.last}`.trim() : '');
let clubs = 0, same = 0, sameSet = 0, oN = 0, uN = 0, hit = 0, aSame = 0, oA = 0, uA = 0;
const bad: string[] = [];
for (const c of Object.values(g.clubs)) {
  const o = oracle.get(c.name);
  if (!o || (process.env.NAT && g.nations[c.nation]?.name !== process.env.NAT) || (process.env.XNAT && g.nations[c.nation]?.name === process.env.XNAT)) continue;
  // uden pladsmodellen: cmDevelop.ts clubOf's gamle udvælgelse (klubbens stab i hukommelsen, assistenten + de første fem trænere)
  const old = () => { const st = Object.values(g.staff).filter((s) => s.club === c.id && (!g.cmStaffMem || s.cmMem));
    return [sn(st.find((s) => s.role === 'assistant')), ...st.filter((s) => s.role === 'coach').slice(0, 5).map(sn)]; };
  const u = g.cmCoachSlot ? coachSlots(g, c.id).map(sn) : old();
  while (u.length < 6) u.push('');
  if (o.slice(1).every((x) => !x) && u.slice(1).every((x) => !x)) continue;
  clubs++;
  if (o.join('|') === u.join('|')) same++;
  const os = o.slice(1).filter(Boolean), us = u.slice(1).filter(Boolean);
  if (os.slice().sort().join('|') === us.slice().sort().join('|')) sameSet++;
  oN += os.length; uN += us.length; hit += us.filter((x) => os.includes(x)).length;
  if (o[0]) oA++; if (u[0]) uA++; if (o[0] && o[0] === u[0]) aSame++;
  if (o.join('|') !== u.join('|') && bad.length < +(process.env.SHOW ?? 12)) bad.push(`${c.name}\n  orakel ${o.join(' / ')}\n  vores  ${u.join(' / ')}`);
}
console.log(`klubber med trænere: ${clubs}; alle 6 pladser ens ${same}; samme trænere (uden orden) ${sameSet}; trænere orakel ${oN} vores ${uN}, fælles ${hit}; assistent orakel ${oA} vores ${uA}, ens ${aSame}`);
console.log(bad.join('\n'));
