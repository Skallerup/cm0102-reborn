import { describe, expect, it } from 'vitest';
import { newTactic } from '../src/game/tactics';
import { INSTR_DEFAULT, PI_ROWS, TACTIC_BYTE_DEFAULT, cmLoadPreset, instrOf, mapTactic, piIsSet, piSet, piSetMark, slotCmInstr, tbOf, applyPlayerInstr } from '../src/game/engine/grid/tacticTable';
import { neutralPlayerInstructions } from '../src/game/tactics';

const row = (k: string) => PI_ROWS.find((r) => r.k === k)!;
const bit = (k: string, o: string) => row(k).opts.find(([l]) => l === o)![1];

describe('spillerinstruktionerne (CM 01/02 0x8a5330)', () => {
  it('standardordet viser originalens standardvalg (0x5b27c0: 0x15552221 / 0xa, byte 0x12)', () => {
    const v = { ...INSTR_DEFAULT, tb: TACTIC_BYTE_DEFAULT };
    const on = PI_ROWS.map((r) => r.opts.filter(([, b]) => piIsSet(v, r, b)).map(([l]) => l).join('/'));
    expect(on).toEqual(['team', 'team', 'team', 'rlc', 'normal', 'normal', 'no', 'no', 'no', 'no', 'no', 'no', 'no', 'zonal']);
  });
  it('et klik rydder rækkens gruppe (sub_5b5290 / 0x5b57d0)', () => {
    let v = { ...INSTR_DEFAULT, tb: TACTIC_BYTE_DEFAULT };
    v = piSet(v, row('passing'), bit('passing', 'direct'));
    v = piSet(v, row('spA'), bit('spA', 'back'));
    v = piSet(v, row('spD'), bit('spD', 'forward'));
    v = piSet(v, row('through'), bit('through', 'yes'));
    v = piSet(v, row('marking'), bit('marking', 'man'));
    expect(v.lo & 0x1f).toBe(0x8);
    expect((v.lo & 0x40030000) >>> 0).toBe(0x40000000);
    expect((v.lo & 0x800c0000) >>> 0).toBe(0x80000000);
    expect(v.hi & 0x3).toBe(0x1);
    expect(v.tb).toBe(0x14);
  });
  it('motoren får dialogens ord uændret; uden det pladsens værdi som før', () => {
    const t = newTactic('4-4-2');
    const map = mapTactic(t.slots, t.formation), ps = map.slotOf[3];
    const base = { lo: map.lo[ps], hi: map.hi[ps] };
    expect(slotCmInstr(t, 3)).toEqual({ ...instrOf(t.individual[3], base), tb: map.tb[ps] });
    const cm = { lo: 0x15552221 ^ 0x30000000, hi: 0x9, tb: 0x14 };
    expect(instrOf({ ...t.individual[3], cm }, base)).toEqual({ lo: cm.lo >>> 0, hi: 0x9 });
    expect(tbOf({ cm }, 0x12)).toBe(0x14);
    expect(tbOf(undefined, 0x11)).toBe(0x11);
  });
  it('Set To Default (cmLoadPreset) nulstiller dialogens valg', () => {
    const t = newTactic('4-4-2');
    t.individual[2] = { ...t.individual[2], cm: { lo: 1, hi: 1, tb: 1 } };
    expect(cmLoadPreset(t, neutralPlayerInstructions).individual[2].cm).toBeUndefined();
  });
  it('Marking Man → Opposition-menuen (0x8a73a7): modstander = bit 8 + +0x5bf, "Opposition" = bit 0x10 og ingen mand', () => {
    let v = piSet({ ...INSTR_DEFAULT, tb: TACTIC_BYTE_DEFAULT }, row('marking'), bit('marking', 'man'));
    expect(v.tb).toBe(0x14);                                   // standardbyten 0x12 har allerede 0x10 (modstanderen over for)
    v = piSetMark(v, 1234);
    expect(v.tb).toBe(0x0c); expect(v.mark).toBe(1234);
    v = piSet(v, row('passing'), bit('passing', 'long'));      // et andet valg bevarer manden
    expect(v.mark).toBe(1234); expect(v.tb).toBe(0x0c);
    v = piSetMark(v, undefined);
    expect(v.tb).toBe(0x14); expect(v.mark).toBeUndefined();
  });
  it('View-kolonnens valg skriver i dialogens ord og bevarer de andre valg (kontrol 0x1a → 0x5b5290)', () => {
    const t = newTactic('4-4-2');
    const a = applyPlayerInstr(t, new Map([[5, piSet(slotCmInstr(t, 5), row('passTo'), bit('passTo', 'left'))]]));
    const b = applyPlayerInstr(a, new Map([[5, piSet(slotCmInstr(a, 5), row('runs'), bit('runs', 'yes'))]]));
    const v = slotCmInstr(b, 5);
    expect(piIsSet(v, row('passTo'), bit('passTo', 'left'))).toBe(true);
    expect(piIsSet(v, row('runs'), bit('runs', 'yes'))).toBe(true);
  });
});
