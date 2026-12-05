import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { newGamePhaseGroups } from '../src/game/newgame';

// (30/11) spilstarten i browserens arbejdere (overdragelse som struktureret kopi eller gzip-bytes) skal give præcis det spil, tsx-målingerne regner
// med (createGame). Ønskelisternes sidste portion og 'rest' SKAL køre i samme arbejder: en overdragelse lige før 'rest' bygger cmWageGame.ts
// scanOf's gennemløb forfra, så cmSetupLoans' nye lejeaftaler kom med – 41 lejede spilleres værdi og 4 frikøbsklausuler blev anderledes.
describe('nyt spil: overdragelse mellem arbejderne', () => {
  it('opdelingen: base, fitness, plan hver for sig; sidste ønskeliste-portion sammen med rest', () => {
    for (const n of [1, 2, 12, 24]) {
      const g = newGamePhaseGroups(n);
      expect(g.slice(0, 3)).toEqual([['base'], ['fitness'], ['plan']]);
      expect(g.length).toBe(3 + n);
      expect(g[g.length - 1]).toEqual([`shortlists:${n - 1}/${n}`, 'rest']);
      expect(g.flat().filter((p) => p === 'rest').length).toBe(1);
    }
  });
  it('(5/12) desktop ≥ 8 GB: alt efter base i én arbejder', () => {
    expect(newGamePhaseGroups(0)).toEqual([['base'], ['fitness', 'plan', 'shortlists:0/1', 'rest']]);
  });
  it('desktop-opdelingen (én arbejder efter base) == createGame (normal database, bit for bit)', () => {
    const out = execFileSync(process.execPath, ['--import', 'tsx', 'scripts/newgame-bytes-check.ts', 'public/data/world-original-normal.json'],
      { env: { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'CM_SL')), PARTS: '0', SEED: '2' }, encoding: 'utf8' });
    const h = out.trim().split('\n').slice(0, 4).map((l) => l.split(' ')[1]);
    expect(h.length, out).toBe(4);
    expect(new Set(h).size, out).toBe(1);
  }, 240_000);
  it('createGame == trinene uden overdragelse == struktureret kopi == gzip-bytes (normal database, bit for bit)', () => {
    const out = execFileSync(process.execPath, ['--import', 'tsx', 'scripts/newgame-bytes-check.ts', 'public/data/world-original-normal.json'],
      { env: { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'CM_SL')), PARTS: '3', SEED: '2' }, encoding: 'utf8' });
    const h = out.trim().split('\n').slice(0, 4).map((l) => l.split(' ')[1]);
    expect(h.length, out).toBe(4);
    expect(new Set(h).size, out).toBe(1);
  }, 240_000);
});
