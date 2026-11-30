// Medielisten PunditList [0xb74430] (cmPundits.ts, 0x7da190/0x7da6e0 fra Data/pundit.cfg) mod oraklets liste 14/7-2001 (pre-194-2001.bin):
// 10 landsdækkende (id, navn, type, nation) og 104 lokale – på en world bygget med CM_DBSIZE=2 er begge lister ens post for post
// (scripts/cm-pundit-dump.ts). Her med en lille stub-verden: rækkefølgen, typerne, nationen og at lokale medier uden klub/by springes over uden id.
import { describe, expect, it } from 'vitest';
import { SparseMem } from '../src/game/cmMem';
import { punditList, writePunditMem } from '../src/game/cmPundits';
import type { GameState } from '../src/game/types';

const g = {
  nations: [{ name: 'England' }, { name: 'Scotland' }],
  clubs: { 7: { id: 7, name: 'Arsenal', short: 'Arsenal' } },
  cmCrowd: { 7: [0, 0, 0, 3, 1010, 0, -1, -1, -1] },
  cmCityNames: {},
} as unknown as GameState;

describe('PunditList (0x7da6e0) på spillets data', () => {
  it('landsdækkende medier i filens rækkefølge, lokale kun med klub/by', () => {
    const r = punditList(g, [7], 0);
    const nat = r.filter((x) => !x.local);
    expect(nat.slice(0, 6).map((x) => [x.id, x.name, x.type, x.nation])).toEqual([
      [0, 'Observer article', 7, 0], [1, 'Sunday Mirror article', 7, 0], [2, 'Sunday Telegraph article', 7, 0], [3, 'People article', 7, 0],
      [4, 'Herald', 1, 1], [5, 'Guardian article', 1, 0],
    ]);
    expect(nat).toHaveLength(10);
    const loc = r.filter((x) => x.local);
    expect(loc.every((x) => x.city === 1010)).toBe(true);
    expect(loc[0]).toMatchObject({ id: 8, name: "London's Evening Standard article", type: 2 });
    // de lokale uden fundet klub tæller ikke id op (oraklet: 114 poster i alt med hele databasen)
    expect(r.map((x) => x.id)).toEqual(r.map((_, i) => i));
  });
  it('hukommelsen: objektet, de to kædede lister og posterne (0x68d1b0 følger +6)', () => {
    const m = new SparseMem();
    const r = punditList(g, [7], 0);
    writePunditMem(m, r, 0x7f400000);
    const P = m.u32(0xb74430);
    expect(m.u16(P + 8)).toBe(r.length);
    const walk = (L: number) => { const out: number[] = []; for (let nd = m.u32(L + 2); nd; nd = m.u32(nd + 6)) out.push(m.u16(m.u32(nd))); return out; };
    expect(m.s16(m.u32(P))).toBe(10);
    expect(walk(m.u32(P))).toEqual(r.filter((x) => !x.local).map((x) => x.id));
    expect(walk(m.u32(P + 4))).toEqual(r.filter((x) => x.local).map((x) => x.id));
    const rec = m.u32(m.u32(m.u32(P + 4) + 2));
    expect([m.u8(rec + 0xca), m.s32(rec + 0xcb), m.s32(rec + 0xcf)]).toEqual([2, 1010, 0]);
  });
});
