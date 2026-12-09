// dq-divcheck: vores divisionsgyldighed (cmSlMem: COMP0-tabelpost kun for CM<n>-ligaer med leagueOf) pr. land:division ved spilstart
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { leagueOf } from '../src/game/cmContractInit';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'T', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const leagueClub = new Map<number, number>();
for (const c of Object.values(g.clubs)) { const lm = /^CM(\d+)$/.exec(c.league ?? ''); if (lm && !leagueClub.has(+lm[1])) leagueClub.set(+lm[1], c.id); }
const ok = new Set<number>(); for (const [id, cid] of leagueClub) if (leagueOf(g, cid)) ok.add(id);
console.log('gyldige div-id', [...ok].sort((a, b) => a - b).join(','));
const by = new Map<string, [number, number, string]>();
for (const c of Object.values(g.clubs)) { const lm = /^CM(\d+)$/.exec(c.league ?? ''); const di = lm ? +lm[1] : g.cmFinRaw?.[c.id]?.[0] ?? -1; const k = `${g.nations[c.nation]?.name}:${di}`; const r = by.get(k) ?? [0, 0, c.name]; r[0]++; if (ok.has(di)) r[1]++; by.set(k, r); }
let tot = 0; for (const [k, r] of by) { if (r[1]) { tot += r[1]; console.log(k, r[0], 'gyldig', r[1], r[2]); } } console.log('gyldig i alt', tot);
// rep (+0x80) mod oraklets 14/7 (frø 1) for de 92 engelske ligaklubber
import { clubRepMem } from '../src/game/cmPlayerData';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
{
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!; const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso >= '2001-07-14')!);
  const C = m.u32(0xae23b4), n = m.s32(0xae236c);
  const str = (a: number) => { let s = ''; for (let k = 0; k < 60; k++) { const ch = m.u8(a + k); if (!ch) break; s += String.fromCharCode(ch); } return s; };
  const orep = new Map<string, number>(); for (let i = 0; i < n; i++) { const a = C + 0x245 * i; if (m.s32(a) < 2000 && m.u32(a + 0x57)) orep.set(str(a + 4), m.s16(a + 0x80)); }
  let diff = 0, flip = 0; const ex: string[] = [];
  for (const c of Object.values(g.clubs)) { if (!/^CM(7|8|9|10)$/.test(c.league ?? '')) continue; const o = orep.get(c.name), v = clubRepMem(g, c.id); if (o !== v) { diff++; if (ex.length < 12) ex.push(`${c.name} ${v}/${o}`); } if (o !== undefined && (o > 0x128e) !== (v > 0x128e)) flip++; }
  console.log('rep forskellig', diff, 'rep>4750 vendt', flip, ex.join('; '));
}
