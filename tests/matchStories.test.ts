// init_matchs historieløkke 0x6b8d2c–0x6b9745 (src/game/engine/grid/matchStories.ts) mod oraklets talrække før tik 0: sporets r-linjer før
// M-linjen (fixture klippet af ~/cm0102-engine/oracle/runs/ls20.txt – r-linjerne 0x6b8d2c–0x6b9760 og kampenes R/RS/RC/RP/MG/CL/DT/FX/CP/MV −1;
// kamp 0–6 beriget med MF/RQ/RK fra oracle/runs/ls7mf.txt: klubbens manager +0xcf og hans yndlinge (0x547810), spillerens yndlingsklubber
// (0x547d60) og kontraktens +0x40/+0x3f – samme frø og kampe). Én kamp ad gangen: læses flere kampe i ét gennemløb, tilskriver readMatches
// kampstartens MV −1-linjer (posA, 0x717450) forkert – det var kamp 6's afvigelse (5041), ikke manageren. Kamp 0/10/11/18 har ingen egen blok.
import { describe, expect, it } from 'vitest';
import { checkPreStories, readMatches } from '../scripts/lockstep';

describe('init_matchs historieløkke 0x6b8d2c (før tik 0)', () => {
  it('talrækken er bit for bit som oraklets (ls20, 16/16)', async () => {
    const res: (string | null)[] = [];
    for (let k = 0; k < 20; k++) res.push(checkPreStories((await readMatches('tests/fixtures/match-stories-ls20.txt.gz', [k]))[0]));
    const ok = res.map((d, k) => (d === null ? k : -1)).filter((k) => k >= 0);
    expect(ok).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 19]);
    for (const k of [0, 10, 11, 18]) expect(res[k]).toBe('sporet har ingen før-tik-0-blok');
  });
});
