// Afgjorte pokalopgør som originalen (src/game/cmCupNews.ts): skabelonvalget 0x4b0b80 (data/cmCupNews.ts – unicorn-kørsel af exe'en),
// adjektivklassen 0x4b0890 og overskriften 0x4b4420. Teksterne er exe-strengene (cmcup.b.<adr>).
import { describe, expect, it } from 'vitest';
import { cmCupAdj, cmCupBodyKey, cmCupRoundClass } from '../src/game/cmCupNews';
import { en } from '../src/i18n/en';
import { da } from '../src/i18n/da';

const P = { club: 'Arsenal', opp: 'Chelsea', x: 2, y: 1, fix: 'FA Cup Fourth Round', round: 'Fifth Round', comp: 'FA Cup', stad: 'Highbury, London' };
const fill = (s: string) => s.replace(/\{(\w+)\}/g, (_, k: string) => String((P as Record<string, string | number>)[k]));
const text = (k: string) => fill(en[k]);

describe('0x4b0890 adjektivklassen (ingen tilfældighed)', () => {
  it('sejre: stor sejr (≥ 5) 1, overraskelse 6 mod et klart bedre hold, excellent/fine ved 1 måls sejr', () => {
    expect(cmCupAdj(true, 5000, 5000, 6, 0)).toBe(1);
    expect(cmCupAdj(true, 1000, 7000, 1, 0)).toBe(6);        // hjemme: T < O − 8 (2 < 14 − 8)
    expect(cmCupAdj(true, 5000, 7500, 1, 0)).toBe(2);        // T < O − 3 (10 < 15 − 3)
    expect(cmCupAdj(true, 5000, 6000, 1, 0)).toBe(3);        // T < O
    expect(cmCupAdj(true, 6000, 5000, 1, 0)).toBe(4);
    expect(cmCupAdj(false, 1000, 7000, 0, 1)).toBe(4);       // ude: tærsklen er 13 (2 vs 14 – ingen "shock")
    expect(cmCupAdj(false, 8000, 1000, 0, 1)).toBe(6);       // ude: A < C − 13
  });
  it('nederlag: overraskelse mod et klart dårligere hold, ellers skuffende/meget skuffende ved 1 mål', () => {
    expect(cmCupAdj(true, 9000, 1000, 0, 1)).toBe(6);        // O < T − 7
    expect(cmCupAdj(true, 6000, 3500, 0, 1)).toBe(5);        // T − 2 > O (12 − 2 > 7), men ikke T − 6 > O
    expect(cmCupAdj(true, 6000, 2600, 0, 1)).toBe(7);        // T − 6 > O (12 − 6 > 5), O = T − 7 (ikke "shock")
    expect(cmCupAdj(true, 5000, 5000, 0, 3)).toBe(4);
  });
});

describe('0x4b0b80 brødteksten', () => {
  const R = cmCupRoundClass(55, 40, 0);
  it('videre (rundeklasse R) og ude – modstanderens navn, rundens navn, stadion', () => {
    expect(R).toBe('R');
    expect(text(cmCupBodyKey(R, 0, true, false, true, 4))).toBe('Arsenal are through to the Fifth Round with a 2-1 win over Chelsea at Highbury, London.');
    expect(text(cmCupBodyKey(R, 0, false, false, false, 4))).toBe('Arsenal have lost in the FA Cup Fourth Round with a 2-1 defeat by Chelsea.');
    expect(text(cmCupBodyKey(R, 0, false, false, false, 6))).toBe('Arsenal were shocked in the FA Cup Fourth Round with a surprising 2-1 defeat at the hands of Chelsea.');
  });
  it('finalesejr (F: +0x30 = 150, etape 0, ingen næste runde) – "have won the <Competition>"', () => {
    const F = cmCupRoundClass(-1, 150, 0);
    expect(F).toBe('F');
    expect(text(cmCupBodyKey(F, 0, true, false, false, 4))).toBe('Arsenal have won the FA Cup with a 2-1 win over Chelsea.');
    expect(cmCupRoundClass(-1, 130, 0)).toBe('X');
  });
  it('golden goal: forlænget spilletid skriver +0x3d = 3 (0x686219) – ingen skriver kode 7, så teksten er "after extra time"', () => {
    expect(text(cmCupBodyKey(R, 3, true, false, false, 4))).toBe('Arsenal are through to the Fifth Round with a 2-1 win after extra time against Chelsea.');
    // exe'ens golden goal-gren (kode 7) findes i tabellen
    expect(text(cmCupBodyKey(R, 7, true, false, false, 4))).toBe('Arsenal are through to the Fifth Round on the golden goals rule after a 2-1 draw with Chelsea.');
  });
  it('straffe (4) og shootout (5) – også taberens tekst', () => {
    expect(text(cmCupBodyKey(R, 4, true, false, false, 4))).toBe('Arsenal are through to the Fifth Round on penalties after a 2-1 draw with Chelsea.');
    expect(text(cmCupBodyKey(R, 4, false, false, true, 4))).toBe('Arsenal have lost in the FA Cup Fourth Round on penalties after a 2-1 draw with Chelsea at Highbury, London.');
    expect(text(cmCupBodyKey(R, 5, true, false, false, 4))).toBe('Arsenal are through to the Fifth Round on shootouts after a 2-1 draw with Chelsea.');
  });
  it('udebanemål (6): ingen stadionvariant; taberen får finalegrenens tekst', () => {
    expect(text(cmCupBodyKey(R, 6, true, true, true, 4))).toBe('Arsenal are through to the Fifth Round on away goals after a 2-1 aggregate draw with Chelsea.');
    expect(text(cmCupBodyKey(R, 6, false, true, true, 4))).toBe('Arsenal have lost in the FA Cup Fourth Round on away goals after a 2-1 aggregate draw with Chelsea.');
  });
  it('alle skabeloner findes på engelsk og dansk med samme pladsholdere', () => {
    const keys = Object.keys(en).filter((k) => k.startsWith('cmcup.'));
    expect(keys.length).toBe(129); // + gruppens status cmcup.g6 + 0x9a3ed4 (cmEuroGroupNews.test.ts) + lodtrækningen 0x14 (5) + 'draw today' 0x27 (3)
    for (const k of keys) {
      expect(da[k], k).toBeTruthy();
      const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
      expect(ph(da[k]), k).toBe(ph(en[k]));
    }
  });
});

describe('0x14 lodtrækningen (0x77e6f4)', () => {
  it('overskriften a6776c og brødteksterne a67958 + a67854/a678cc/a677a8/a677f8 er exe-strengene', () => {
    const head = '{club} will play {opp} in the {fixB}.\n\n';
    expect(en['cmcup.draw']).toBe('{fixS} draw');
    // 0x77f20c (type 0x27): a67414 / a674f4 / a67458
    expect(en['cmcup.today']).toBe('{fixS} draw today');
    expect(en['cmcup.today.a']).toBe('The draw for the {fix} is made today.');
    expect(en['cmcup.today.b']).toBe('{club} have been entered into the draw for the {fix} which is decided today.');
    expect(en['cmcup.draw.s1']).toBe(`${head}The game will be played at {stad} on {date}.`);
    expect(en['cmcup.draw.s2']).toBe(`${head}The first leg will be played at {stad} on {date}.`);
    expect(en['cmcup.draw.n1']).toBe(`${head}The game will be played on {date}.`);
    expect(en['cmcup.draw.n2']).toBe(`${head}The first leg will be played on {date}.`);
  });
});
