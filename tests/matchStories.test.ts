// init_matchs historieløkke 0x6b8d2c–0x6b9745 (src/game/engine/grid/matchStories.ts) mod oraklets talrække før tik 0: sporets r-linjer før
// M-linjen (fixture klippet af ~/cm0102-engine/oracle/runs/ls20.txt – r-linjerne 0x6b8d2c–0x6b9760 og kampenes R/RS/RC/RP/MG/CL/DT/FX/CP/MV −1).
// Kamp 6 (1256–674) afviger kun for staff 5041 i blok 1: originalen trækker ikke rand(30) (porten s = 10) – det kræver 0x547810 (klubbens
// manager +0xcf blandt hans yndlinge) eller 0x547d60, som sporet ikke har. Kamp 0/10/11/18 har ingen egen blok i sporet.
import { describe, expect, it } from 'vitest';
import { checkPreStories, readMatches } from '../scripts/lockstep';

describe('init_matchs historieløkke 0x6b8d2c (før tik 0)', () => {
  it('talrækken er bit for bit som oraklets (ls20)', async () => {
    const ms = await readMatches('tests/fixtures/match-stories-ls20.txt.gz', Array.from({ length: 20 }, (_, i) => i));
    const res = ms.map((tr) => checkPreStories(tr));
    const ok = res.map((d, k) => (d === null ? k : -1)).filter((k) => k >= 0);
    expect(ok).toEqual([1, 2, 3, 4, 5, 7, 8, 9, 12, 13, 14, 15, 16, 17, 19]);
    expect(res[6]).toMatch(/^nr\. 37: rand\(30\)/);
    for (const k of [0, 10, 11, 18]) expect(res[k]).toBe('sporet har ingen før-tik-0-blok');
  });
});
