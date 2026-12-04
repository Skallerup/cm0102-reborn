// Approach To Sign som originalen (Action-menuen 0x870650 @0x872b30 – cmApproachSign.ts): ejerens fund 4/12 – Mansfield 17/8-2003 kunne ikke
// tilbyde Abram Raselemane (Supersport United, kontrakt til 12/2-2004) kontrakt, mens FC Twente kunne (computerens tilbud, cmTime 4 til udløbet).
// Originalen viser punktet, når kontrakten udløber senest i dag + 182 dage (get_expiry_band 0x867d30) – intet januar–juni-krav.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { act } from '../src/game/actions';
import { canPreContract, preContractBlock } from '../src/game/transfers';
import { cmApproachToSign, cmContractProtected, cmExpiryBandOn } from '../src/game/cmApproachSign';
import { cmCompletionDate } from '../src/game/cmOfferCheck';
import { cmTalksDemand } from '../src/game/cmTransferTalks';
import { cmBoardWageAllow } from '../src/game/cmBudget';
import type { TransferOffer } from '../src/game/types';

describe('Approach To Sign (0x870650) – Raselemane 17/8-2003', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const en = world.nations.findIndex((n) => n.name === 'England');
  const mansfield = world.clubs.find((c) => c[1] === 'Mansfield Town')![0];
  createGame(world, { managerName: 'M S', managerNation: en, clubId: mansfield, activeNations: [en], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const p = Object.values(g.players).find((x) => x.last === 'Raselemane')!;
  g.date = '2003-08-17';
  p.contract!.expires = '2004-02-12';
  p.contract!.futureClub = undefined;

  it('menupunktet findes 179 dage før udløbet (august) – ikke kun januar–juni', () => {
    // databasen 2001/02: Santos (Sydafrika) – i ejerens spil Supersport United (Sydafrika); begge computerklubber
    expect(g.nations[g.clubs[p.club].nation].name).toBe('South Africa');
    expect(cmExpiryBandOn(g, p)).toBe(true);
    expect(cmApproachToSign(g, p)).toBe(true);
    expect(canPreContract(p)).toBe(true);
    expect(preContractBlock(p)).toBe('ok');
  });

  it('mere end 182 dage til udløbet (og beskyttet kontrakt): intet menupunkt', () => {
    const exp = p.contract!.expires;
    p.contract!.expires = '2004-02-16';   // 183 dage
    expect(cmExpiryBandOn(g, p)).toBe(false);
    expect(cmContractProtected(g, p)).toBe(true);   // databasens kontrakt startede før 31/8-2001 ([0xae2330])
    expect(canPreContract(p)).toBe(false);
    expect(preContractBlock(p)).toBe('notExpiring');
    p.contract!.expires = '2004-02-14';   // 181 dage
    expect(canPreContract(p)).toBe(true);
    p.contract!.expires = exp;
  });

  it('FIFA-perioden 0x868210: en kontrakt fra efter 31/8-2001, 3 hele år under 28 (2 år fra 28) → fri at kontakte', () => {
    const q = Object.values(g.players).find((x) => x.club && x.club !== mansfield && x.contract && !x.loan && x.contract.expires > '2006-01-01')!;
    const save = { ...q.contract! }, dob = q.dob;
    q.dob = '1980-01-01';
    q.contract!.cmStart = '2001-09-10';
    expect(cmContractProtected(g, q)).toBe(true);    // 1 år 341 dage
    g.date = '2004-09-10';
    expect(cmContractProtected(g, q)).toBe(false);   // 3 hele år
    expect(cmApproachToSign(g, q)).toBe(true);
    g.date = '2004-09-09';   // skudår: dag 252 i året = startens dag 252 (0x54cc30 sammenligner dagen i året) → 3 år
    expect(cmContractProtected(g, q)).toBe(false);
    g.date = '2004-09-08';
    expect(cmContractProtected(g, q)).toBe(true);
    q.dob = '1970-01-01';                              // 31 ved starten: 2 år
    g.date = '2003-09-10';
    expect(cmContractProtected(g, q)).toBe(false);
    q.contract = save; q.dob = dob; g.date = '2003-08-17';
  });

  it('forkontrakten: tidsnibble 3/4 med udløbet 12/2-2004 som dato; skiftet sker på udløbsdagen/første dag i vinduet', () => {
    const o = act({ t: 'preContract', pid: p.id }) as TransferOffer;
    expect(o.preContract).toBe(true);
    expect(act({ t: 'cmOfferRole', pid: p.id, role: 'rotation' })).toBe('ok');
    const w = cmTalksDemand(o)!;
    expect(act({ t: 'negotiate', pid: p.id, wage: Math.min(w.wage, Math.floor(cmBoardWageAllow(g, p, mansfield, 'rotation')!)), years: 2 })).toBe('cmSent');
    expect(o.cmUntil).toBe('2004-02-12');
    // 0x4e5192–0x4e526b: nibble 3 med udløbet; kan Mansfield skrive under med ham den dag (0x8ced40 = 0) – England har intet vindue i
    // 2001/02-reglerne – bliver den 3: skiftet sker dagen efter udløbet midt i sæsonen (0x8cee70), som FC Twentes
    expect(o.cmTime).toBe(3);
    expect(cmCompletionDate(g, o)).toBe('2004-02-13');
  });
});
