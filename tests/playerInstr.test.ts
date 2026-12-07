import { describe, expect, it } from 'vitest';
import { newTactic } from '../src/game/tactics';
import { INSTR_DEFAULT, PI_ROWS, TACTIC_BYTE_DEFAULT, cmLoadPreset, instrOf, mapTactic, piIsSet, piSet, slotCmInstr, tbOf } from '../src/game/engine/grid/tacticTable';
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
});
