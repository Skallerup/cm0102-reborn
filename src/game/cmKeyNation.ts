// Originalens lande-nøgle-id'er [0x9cf200..0x9cf544] → databasens navn (cmKeyIds.KEY_NATION_GLOBALS, genereret fra exe + nation.dat).
// Porte, der i exe'en sammenligner med en global (fx `cmp eax, [0x9cf2dc]`), slår navnet op her i stedet for at stave det selv –
// "Republic Of Ireland" ≠ databasens "Republic of Ireland" ramte aldrig (0x59aca4, 0x538019, 0x6c6a82).
import { KEY_NATION_GLOBALS } from './cmKeyIds';

const BY_ADR = new Map<number, string>(KEY_NATION_GLOBALS);

/** navnet på landet i nøgle-id-globalen `adr` (fx 0x9cf2dc → 'Republic of Ireland') */
export function keyNation(adr: number): string {
  const n = BY_ADR.get(adr);
  if (n === undefined) throw new Error(`keyNation: ukendt nøgle-id 0x${adr.toString(16)}`);
  return n;
}
