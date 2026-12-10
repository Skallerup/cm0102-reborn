// Shortlist_Manager's positionslister (cmShortlistGame.ts buildPositionLists): 0x839e60 bygger kun ved spilstarten og når dagen i året % 30 = 0
// (0x5cda25); de andre dage sorterer 0x83a780 gårsdagens lister med dagens værdier. Kontrol: vores liste = den mekanisk oversatte 0x83a780
// (cmGen/f_83a780.ts) kørt på samme hukommelse med gårsdagens lister.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { addDays } from '../src/game/dates';
import { buildSlMem, POSLIST_PRE } from '../src/game/cmShortlistGame';
import { slCall } from '../src/game/cmShortlist';

describe('positionslisterne 0x839e60/0x83a780', { timeout: 900_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const ars = world.clubs.find((c) => c[1] === 'Arsenal')![0];

  it('bæres fra dag til dag og sorteres som den oversatte 0x83a780', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: ars, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    POSLIST_PRE.on = true;
    try {
      buildSlMem(g);
      const d1 = g.cmPosLists!;
      expect(d1.d).toBe(g.date);
      // næste dag, der ikke er en byggedag (dagen i året % 30 ≠ 0)
      let next = addDays(g.date, 1);
      const doy = (d: string) => Math.round((Date.parse(d) - Date.parse(`${d.slice(0, 4)}-01-01`)) / 864e5);
      while (doy(next) % 30 === 0) next = addDays(next, 1);
      g.date = next;
      const S = buildSlMem(g);
      expect(POSLIST_PRE.built).toBe(false);
      const { m, slm } = S;
      // samme personer som i går (gårsdagens rækkefølge)
      const keys = (flat: number[]) => { const r: number[] = []; for (let i = 0; i < flat.length; i += 3) r.push(flat[i]); return r.sort((x, y) => x - y); };
      for (let pos = 0; pos < 16; pos++) expect(keys(g.cmPosLists!.a[pos])).toEqual(keys(d1.a[pos]));
      // vores sorterede lister
      const read = (L: number, n: number) => Array.from({ length: 3 * n }, (_, i) => m.s32(L + 4 * i));
      const ours: number[][] = [];
      for (let pos = 0; pos < 16; pos++) { const n = m.s32(slm + 0x98 + 4 * pos); ours.push(read(m.u32(slm + 0x18 + 4 * pos), n), read(m.u32(slm + 0x58 + 4 * pos), n)); }
      // gårsdagens lister tilbage i hukommelsen, så den oversatte 0x83a780
      for (let pos = 0; pos < 16; pos++) for (const [L, x] of [[m.u32(slm + 0x18 + 4 * pos), POSLIST_PRE.a![pos]], [m.u32(slm + 0x58 + 4 * pos), POSLIST_PRE.b![pos]]] as const) {
        for (let j = 0; j < x.I.length; j++) { m.w32(L + 12 * j, x.I[j]); m.w32(L + 12 * j + 4, x.N[j]); m.w32(L + 12 * j + 8, x.V[j]); }
      }
      slCall(S.c, 0x83a780, slm);
      let total = 0;
      for (let pos = 0; pos < 16; pos++) {
        const n = m.s32(slm + 0x98 + 4 * pos);
        total += n;
        expect(read(m.u32(slm + 0x18 + 4 * pos), n)).toEqual(ours[2 * pos]);
        expect(read(m.u32(slm + 0x58 + 4 * pos), n)).toEqual(ours[2 * pos + 1]);
      }
      expect(total).toBeGreaterThan(1000);
    } finally { POSLIST_PRE.on = false; }
  });
});
