// Hårdkodede landenavne i src/game skal staves som i databasen. "Republic Of Ireland" (databasen: "Republic of Ireland",
// nøgle-id [0x9cf2dc]) stod fem steder og ramte aldrig – UK-sættet 0x53d980, bestyrelsen, tv-pengene 0x59aca4, stabens
// lange bolde 0x538019 og kampmotorens nationsfaktor 0x6c6a82.
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { KEY_NATION_GLOBALS } from '../src/game/cmKeyIds';
import { keyNation } from '../src/game/cmKeyNation';
import { cmForeign } from '../src/game/cmNewsScope';
import type { GameState } from '../src/game/types';

const nations = (f: string): string[] => (JSON.parse(readFileSync(join('public/data', f), 'utf8')).nations as { name: string }[]).map((n) => n.name);
const ORIG = new Set(nations('world-original.json'));
const DB = new Set([...ORIG, ...nations('world.json')]);
const LOWER = new Map([...DB].map((n) => [n.toLowerCase(), n]));

// linjer med flere landenavne, hvor et andet ord ikke er et databaseland med vilje
const ALLOW = new Set([
  'Netherlands', // leagues.ts/strategy.ts: CM Reborns egen moderne verden (Transfermarkt-navne), ikke CM-databasen
  'KOREA', // cmNames.ts: navnefilens nøgle, ikke et land
  'Germany-low', // originalValue.ts: kurvenavn
]);

const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.ts') ? [join(d, e.name)] : []);

describe('landenavne i src/game', () => {
  it('nøgle-id-globalerne findes i den originale database', () => {
    for (const [, n] of KEY_NATION_GLOBALS) expect(ORIG.has(n), n).toBe(true);
    expect(keyNation(0x9cf2dc)).toBe('Republic of Ireland');
  });

  it('ingen hårdkodet stavning afviger fra databasen', () => {
    const bad: string[] = [];
    for (const f of walk('src/game')) {
      if (f.includes(`${join('src', 'game', 'data')}`)) continue;   // genererede tabeller (klub-/prisnavne)
      readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
        const l = line.replace(/(^|\s)\/\/.*$/, '');   // kommentarer tæller ikke
        const lits = [...l.matchAll(/['"]([A-Z][A-Za-z .&'-]{2,30})['"]/g)].map((m) => m[1]);
        const many = lits.filter((s) => DB.has(s)).length >= 2;
        for (const s of lits) {
          if (DB.has(s) || ALLOW.has(s)) continue;
          if (LOWER.has(s.toLowerCase()) || many) bad.push(`${f}:${i + 1} '${s}'`);
        }
      });
    }
    expect(bad).toEqual([]);
  });

  it('0x53d980 med den anden nationalitet +0x1e (Altafini: Brasilien/Italien)', () => {
    const names = ['Brazil', 'Italy', 'England', 'Republic of Ireland', 'Australia', 'New Zealand', 'Ukraine'];
    const g = { nations: names.map((name) => ({ name })) } as unknown as GameState;
    expect(cmForeign(g, 0, 1)).toBe(true);
    expect(cmForeign(g, 0, 1, 1)).toBe(false);              // 0x53d9b2: +0x1e = landet
    expect(cmForeign(g, 0, 3, 2)).toBe(false);              // 0x53da38: anden nationalitet britisk/irsk
    expect(cmForeign(g, 2, 3)).toBe(false);                 // England/Irland
    expect(cmForeign(g, 0, 5, 4)).toBe(true);               // Australien/NZ kun med den egen nation (0x53da6a)
    expect(cmForeign(g, 6, 1)).toBe(false);                 // Italien for en ukrainer
  });
});
