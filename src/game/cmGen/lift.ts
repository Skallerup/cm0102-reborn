// Køretid for de mekanisk oversatte funktioner af 2. generation (~/cm0102-engine/tools/x86lift.py, 4/12-2026): de dovne flag.
// Et flagsæt skriver kun sin art og sine operander (fk, fa, fb, fr) – flagene regnes først ud, når et hop/setcc læser dem, og kilden ikke
// kendes ved oversættelsen. Arter (fk = art + bredde, bredde 0/1/2 = 8/16/32 bit; 32 bit som int32, 8/16 bit uden fortegn):
//   0 SUB (cmp/sub/neg: fa − fb)   4 ADD (fa + fb = fr)   8 LOG (and/or/xor/test: fr; CF = OF = 0)
//   12 INC / 16 DEC (fr; CF = fb, uændret fra før)   20 RAW (fr = ZF | SF << 1 | CF << 2 | OF << 3, fra X86-objektet eller beregnet)
// Betingelserne har x86's numre: 0 o, 1 no, 2 b, 3 ae, 4 e, 5 ne, 6 be, 7 a, 8 s, 9 ns, 12 l, 13 ge, 14 le, 15 g.
import type { X86 } from './x86';

const BITS = [8, 16, 32];
/** flagene som bitmaske ZF 1, SF 2, CF 4, OF 8 */
export function FL(fk: number, fa: number, fb: number, fr: number): number {
  if (fk >= 20) return fr;
  const kind = fk & ~3, bits = BITS[fk & 3], M = bits === 32 ? 0xffffffff : (1 << bits) - 1, S = bits === 32 ? 0x80000000 : 1 << (bits - 1);
  let r: number, cf: boolean, of: boolean;
  if (kind === 0) {
    const a = (fa >>> 0) & M, b = (fb >>> 0) & M;
    r = ((a - b) >>> 0) & M; cf = a < b;
    const sa = (a & S) !== 0, sb = (b & S) !== 0, sr = (r & S) !== 0;
    of = sa !== sb && sr !== sa;
  } else if (kind === 4) {
    const a = (fa >>> 0) & M, b = (fb >>> 0) & M;
    r = (fr >>> 0) & M; cf = a + b > (bits === 32 ? 0xffffffff : M);
    const sa = (a & S) !== 0, sb = (b & S) !== 0, sr = (r & S) !== 0;
    of = sa === sb && sr !== sa;
  } else if (kind === 8) {
    r = (fr >>> 0) & M; cf = false; of = false;
  } else {
    r = (fr >>> 0) & M; cf = fb !== 0;
    of = kind === 12 ? r === S >>> 0 : r === ((S >>> 0) - 1);
  }
  return (r === 0 ? 1 : 0) | ((r & S) !== 0 ? 2 : 0) | (cf ? 4 : 0) | (of ? 8 : 0);
}
/** betingelse cc (x86's nummer) på de dovne flag */
export function CC(cc: number, fk: number, fa: number, fb: number, fr: number): boolean {
  const f = FL(fk, fa, fb, fr), zf = (f & 1) !== 0, sf = (f & 2) !== 0, cf = (f & 4) !== 0, of = (f & 8) !== 0;
  let v: boolean;
  switch (cc >> 1) {
    case 0: v = of; break;
    case 1: v = cf; break;
    case 2: v = zf; break;
    case 3: v = cf || zf; break;
    case 4: v = sf; break;
    case 6: v = sf !== of; break;
    case 7: v = zf || sf !== of; break;
    default: throw new Error(`CC ${cc}`);
  }
  return (cc & 1) === 0 ? v : !v;
}
/** de dovne flag ind i X86-objektet (før en genvej/strengoperation, der læser eller kan lade dem stå) */
export function SETF(R: X86, fk: number, fa: number, fb: number, fr: number): void {
  const f = FL(fk, fa, fb, fr);
  R.zf = (f & 1) !== 0; R.sf = (f & 2) !== 0; R.cf = (f & 4) !== 0; R.of = (f & 8) !== 0;
}
/** X86-objektets flag som RAW */
export function RAWF(R: X86): number { return (R.zf ? 1 : 0) | (R.sf ? 2 : 0) | (R.cf ? 4 : 0) | (R.of ? 8 : 0); }
