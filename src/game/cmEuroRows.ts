// Europas rundetabeller (create_round_table) pr. turnering – UEFA Cup'en med semifinalisternes playoff (UefaCup +0xb2 > 0, 0x9025c0).
import { CM_EURO_ROUNDS } from './data/cmEuroTables';

/** rundetabellen (felterne som CM_EURO_ROUNDS). UEFA Cup'en med `po` playoff-hold (+0xb2 = klubberne med kode ≥ 10, 0x902b90): runde 160 først
 *  (hold/nye = po, kampe = po/2), de øvrige med idx + 1; kvalifikationsrunden har stadig 82 hold – nye 82 − po/2 fra plads po – og de senere
 *  rundes første plads rykker po/2 (1. runde 83, 3. runde 138 ved ét par). */
export function cmEuroRows(key: string, po = 0): number[][] | undefined {
  const R = CM_EURO_ROUNDS[key];
  if (key !== 'UEFA' || po <= 0 || !R) return R;
  const P = CM_EURO_ROUNDS.UEFAP[0].slice();
  P[9] = po; P[10] = po >> 1; P[11] = po;
  return [P, ...R.map((r, i) => {
    const x = r.slice();
    x[2] = r[2] + 1;
    if (i === 0) { x[11] = r[11] - (po >> 1); x[12] = po; } else if (x[12]) x[12] += po >> 1;
    return x;
  })];
}
