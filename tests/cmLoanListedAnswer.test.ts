// CM 01/02: sælgerens svar på menneskets lejebud – process_due_offer 0x8c63a0 @0x8c6545 → 0x84af00(sælger, staff, 0, 0, køber, −1, −1, 1).
// Lønandelen fra lejeskærmen indgår ikke (værdien er 0, ingen andel sendes med). Lejegrenen: lejelistet (kontrakt +0x4e & 2, 0x544590) → ja,
// når køberens omdømme (klub +0x80) · 1,25 [0x968928] > spillerens nuværende omdømme (spillerpost +0xb); ellers trupstatus Youngster/Not Needed
// (+0x4f & 0xf0 = 0x60/0x70): ja, når køberens omdømme > spillerens · 0,75 [0x969040], kontrakt +0x3d < −50 og sælgeren ikke er i Champions
// League ([0x9cf6e8]); ellers nej (2). Ejerens fejlmelding (Mansfield → Croissant, Sheffield Utd, lejelistet, 60 %/90 % af lønnen): originalen
// afviser også, fordi Croissants omdømme er over Mansfields · 1,25.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmLoanAnswerNow } from '../src/game/cmShortlistGame';

describe('lejebud på en lejelistet spiller (0x84af00, lejegrenen)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mt = world.clubs.find((c) => c[2] === 'Mansfield')![0], su = world.clubs.find((c) => c[2] === 'Sheff Utd')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId: mt, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs();
  const p = Object.values(g.players).find((x) => x.club === su && x.last === 'Croissant')!;

  it('Croissant er lejelistet af Sheffield Utd (+0x4e bit 2) – Mansfields omdømme · 1,25 er under hans: nej', () => {
    expect(p.cmContract!.b4e! & 2).toBe(2);
    expect(cmLoanAnswerNow(g, p.id, mt, su)).toBe(2);
  });
  it('grænsen er køberens omdømme · 1,25 > spillerens (+0xb = 3000): 2400 → nej, 2401 → ja', () => {
    g.cmClubRep = { ...(g.cmClubRep ?? {}), [mt]: 2400 };
    expect(cmLoanAnswerNow(g, p.id, mt, su)).toBe(2);
    g.cmClubRep[mt] = 2401;
    expect(cmLoanAnswerNow(g, p.id, mt, su)).toBe(0);
  });
});
