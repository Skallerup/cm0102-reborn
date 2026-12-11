// ORACLE_KEEP (målefilen world-dbs2, kun CM_DBSIZE=2): de personer, oraklet faktisk har i hukommelsen ved spilstart (første dagsbillede,
// staff-tabellen 0xae23bc × 0xae2364, post 0x6e = staff.dat's post) – parseCM0102 parrer dem med staff.dat (cm0102.ts oracleKeepIdx) og
// beholder præcis dem i stedet for 0x524d70's regler med den faste hash for rand(k).
// Pr. post: navnene (+4/+8/+0xc), fødselsdato (+0x10/+0x12), nation (+0x1a → +0), klubbens navn (+0x39 → +4) og spillerpostens +5/+7 (+0x61).
// Navne + dato er ikke nok: staff.dat har år 1900 (ukendt dato, trækkes ved indlæsningen) for mange navnebrødre i samme land (2× John Carroll),
// og indlæsningen giver nationen −2 et land (notes/524d70-trim-rand.md) – derfor parres der på alle felterne og i hukommelsens rækkefølge.
import { loadDaySnap, readDaySnapIndex } from '../oracle-days';
import type { OracleKeepRow } from '../../src/game/data/cm0102';

export function oracleKeepSet(dir: string): OracleKeepRow[] {
  const ix = readDaySnapIndex(dir);
  if (!ix || !ix.snaps.length) throw new Error(`ORACLE_KEEP: intet dagsbillede i ${dir}`);
  const m = loadDaySnap(ix, ix.snaps[0]);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364);
  const str = (a: number) => { let s = ''; if (!a) return s; for (let i = 0; i < 60; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const out: OracleKeepRow[] = [];
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, np = m.u32(st + 0x1a), cl = m.u32(st + 0x39), pl = m.u32(st + 0x61);
    out.push({ fn: str(m.u32(st + 4)).trim(), sn: str(m.u32(st + 8)).trim(), cn: str(m.u32(st + 0xc)).trim(), day: m.s16(st + 0x10), year: m.s16(st + 0x12),
      nat: np ? m.s32(np) : -1, club: cl ? str(cl + 4).trim() : '', p5: pl ? m.s16(pl + 5) : undefined, p7: pl ? m.s16(pl + 7) : undefined });
  }
  console.error(`ORACLE_KEEP: ${n} personer i hukommelsen ${ix.snaps[0].iso} (${dir})`);
  return out;
}
