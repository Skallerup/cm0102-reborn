// ORACLE_KEEP (målefilen world-dbs2, kun CM_DBSIZE=2): de personer, oraklet faktisk har i hukommelsen ved spilstart (første dagsbillede,
// staff-tabellen 0xae23bc × 0xae2364, post 0x6e = staff.dat's post) – bruges af parseCM0102 i stedet for den faste hash for 0x524d70's rand(k).
// Nøglen er staff.dat-postens navne (+4/+8/+0xc), fødselsdato (+0x10/+0x12) og nation (+0x1a), som hukommelsen har dem efter indlæsningen.
import { loadDaySnap, readDaySnapIndex } from '../oracle-days';
import { oracleKeyOf } from '../../src/game/data/cm0102';

export function oracleKeepSet(dir: string): Set<string> {
  const ix = readDaySnapIndex(dir);
  if (!ix || !ix.snaps.length) throw new Error(`ORACLE_KEEP: intet dagsbillede i ${dir}`);
  const m = loadDaySnap(ix, ix.snaps[0]);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364);
  const str = (a: number) => { let s = ''; if (!a) return s; for (let i = 0; i < 60; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const out = new Set<string>();
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, np = m.u32(st + 0x1a);
    const fn = str(m.u32(st + 4)), sn = str(m.u32(st + 8)), cn = str(m.u32(st + 0xc)), nat = np ? m.s32(np) : -1;
    out.add(oracleKeyOf(fn, sn, cn, m.s16(st + 0x10), m.s16(st + 0x12), nat));
    out.add(oracleKeyOf(fn, sn, cn, 0, 1900, nat));   // staff.dat uden fødselsdato (år 1900): datoen trækkes ved indlæsningen
  }
  console.error(`ORACLE_KEEP: ${n} personer i hukommelsen ${ix.snaps[0].iso} (${dir})`);
  return out;
}
