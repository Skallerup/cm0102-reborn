// B-holdene og reserveholdet som i CM 01/02 (0x540a50, 0x541e60, 0x542740, 0x4cbb60, 0x4cbd20, managermenuen 0x75db00 – cmBTeam.ts).
// Den originale database i ægte tilstand.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, loanedOut, squad } from '../src/game/state';
import '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { bTeamOf, clubSquadList, clubStatsSquadList, cmMatchName, financeClub, trainingSquadList, hasReserveTeam, linkedClub, squadMoveOption } from '../src/game/cmBTeam';
import { updateWageBill } from '../src/game/cmFinance';
import type { GameState } from '../src/game/types';

describe('B-holdene som CM 01/02 (original DB, ægte tilstand)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const spa = world.nations.findIndex((x) => x.name === 'Spain');
  const eng = world.nations.findIndex((x) => x.name === 'England');
  const barca = world.clubs.find((c) => c[1] === 'F.C. Barcelona')![0];
  const barcaB = world.clubs.find((c) => c[1] === 'F.C. Barcelona B')![0];
  createGame(world, { managerName: 'T', managerNation: spa, clubId: barca, activeNations: [spa, eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs() as GameState;

  it('parrene (0x6146b0/0x540a50): Barcelona ↔ Barcelona B, Real Madrid ↔ Real Madrid B; engelske klubber har intet B-hold', () => {
    expect(linkedClub(g, barca)).toEqual({ other: barcaB, first: true });
    expect(linkedClub(g, barcaB)).toEqual({ other: barca, first: false });
    expect(bTeamOf(g, barca)).toBe(barcaB);
    expect(bTeamOf(g, barcaB)).toBeNull();
    const rm = world.clubs.find((c) => c[1] === 'Real Madrid C.F.')![0];
    expect(bTeamOf(g, rm)).toBe(world.clubs.find((c) => c[1] === 'Real Madrid C.F. B')![0]);
    const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
    expect(linkedClub(g, mu)).toBeNull();
    expect(financeClub(g, barcaB)).toBe(barca);
    expect(financeClub(g, barca)).toBe(barca);
  });

  it('reserveholdet (0x542740): ikke i Spanien eller for B-hold – Man Utd har et; ingen spanske klubber har reserver ved start', () => {
    const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
    expect(hasReserveTeam(g, mu)).toBe(true);
    expect(hasReserveTeam(g, barca)).toBe(false);
    expect(hasReserveTeam(g, barcaB)).toBe(false);
    for (const c of Object.values(g.clubs)) if (g.nations[c.nation]?.name === 'Spain') for (const p of squad(c.id)) expect(p.reserves).toBeFalsy();
  });

  it('create_game 0x541e60: moderklub + B-hold højst 48 spillere på listen +0xd7 (club.dat-pladserne, world cmRaw.squadOrd)', () => {
    // kun spillerne på klubbens pladsliste tæller – en spiller med klubben i +0x39 uden plads bliver (oraklet frø 1: Real Oviedo C.F. B m.fl.)
    const ord = (world as unknown as { cmRaw: { squadOrd: Record<number, number[]> } }).cmRaw.squadOrd;
    const onList = (cid: number) => { const s = new Set(ord[cid] ?? []); return squad(cid).filter((p) => !p.virtual && s.has(p.id)).length; };
    let n = 0;
    for (const c of Object.values(g.clubs)) {
      const b = bTeamOf(g, c.id);
      if (b !== null) { n++; expect(onList(c.id) + onList(b)).toBeLessThanOrEqual(48); }
    }
    expect(n).toBeGreaterThan(20);
  });

  it('spilstarten: B-holdsspillerens kontrakt er moderklubbens (0x85e960 0x85ea42); trupplanen 0x83cb40 rykker dem op (0x541f90, 0x4cc0b0)', () => {
    // oraklet (dbs2, frø 1): Roberto (Celta B, intet kontraktudløb) har kontrakten hos Celta efter indlæsningen og står i Celta 14/7-01
    const wf = (world as unknown as { playerFields: string[] }).playerFields;
    const dbClub = new Map(world.players.map((r) => [r[wf.indexOf('id')] as number, r[wf.indexOf('club')] as number]));
    let inB = 0, conB = 0, up = 0;
    for (const p of Object.values(g.players)) {
      if (!p.club || p.virtual || p.loan || !p.contract) continue;
      const l = linkedClub(g, p.club);
      if (l && !l.first) { inB++; if (p.cmCon === l.other) conB++; }
      if (p.cmCon !== undefined) expect(linkedClub(g, p.club)?.other).toBe(p.cmCon);
      if (l?.first && p.cmCon === undefined && dbClub.get(p.id) === l.other) up++;
    }
    console.log('B-hold ved start: i B-hold', inB, 'kontrakt hos moderklubben', conB, 'rykket op', up);
    expect(conB).toBe(inB);
  });

  it('0x541f90: den samlede trup – egne (også udlejede) først, så partnerens rigtige spillere, højst 50 (flag 0) / 100 (flag 1); uden partner klubbens egne', () => {
    const own = squad(barca).concat(loanedOut(g, barca)).filter((p) => !p.virtual && !p.regen);
    const bOwn = squad(barcaB).concat(loanedOut(g, barcaB)).filter((p) => !p.virtual && !p.regen);
    const l0 = clubSquadList(g, barca), l1 = clubSquadList(g, barca, 1);
    expect(l0.length).toBe(Math.min(50, own.length + bOwn.length));
    expect(l1.length).toBe(Math.min(100, own.length + bOwn.length));
    expect(l1.slice(0, own.length).map((p) => p.id)).toEqual(own.map((p) => p.id));
    expect(l1.some((p) => p.club === barcaB)).toBe(true);
    // B-holdet ser også moderklubbens spillere (0x540a50 begge veje)
    expect(clubSquadList(g, barcaB, 1).some((p) => p.club === barca)).toBe(true);
    const eng1 = Object.values(g.clubs).find((c) => c.nation === eng && squad(c.id).length > 0)!.id;
    expect(clubSquadList(g, eng1).map((p) => p.id)).toEqual(squad(eng1).concat(loanedOut(g, eng1)).slice(0, 50).map((p) => p.id));
  });

  it('0x8b3410/0x487840/0x6db2d0: træningen (egne + B-holdet, ikke udlejede), Stats (samlet trup, 50) og navnefæller i kampoversigten', () => {
    const tr = trainingSquadList(g, barca);
    expect(tr.some((p) => p.club === barcaB)).toBe(true);
    expect(tr.every((p) => p.club === barca || p.club === barcaB)).toBe(true);
    expect(tr.length).toBeLessThanOrEqual(50);
    expect(clubStatsSquadList(g, barca).map((p) => p.id)).toEqual(clubSquadList(g, barca, 1).slice(0, 50).filter((p) => !p.virtual).map((p) => p.id));
    // navnefælle: en Barcelona B-spiller får samme efternavn som en Barcelona-spiller → "F.Efternavn" i Barcelonas kamp
    const a = squad(barca).find((p) => !p.virtual && p.first && p.last)!;
    const b = squad(barcaB).find((p) => !p.virtual && p.first && p.last && p.last !== a.last)!;
    const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
    const saved = b.last;
    expect(cmMatchName(g, barca, mu, a)).toBe(a.last);
    b.last = a.last.toUpperCase();
    expect(cmMatchName(g, barca, mu, a)).toBe(`${a.first.charAt(0)}.${a.last}`);
    expect(cmMatchName(g, mu, barca, a, 1)).toBe(`${a.first} ${a.last}`);
    b.last = saved;
  });

  it("Relegate To 'B' Team / Promote To 'A' Team (0x4cbb60/0x4cbd20): kontrakten og lønnen bliver hos Barcelona", () => {
    const p = squad(barca).filter((x) => !x.virtual && x.contract).sort((a, b) => a.ca - b.ca)[0];
    expect(squadMoveOption(g, p, barca)).toBe(4);
    expect(applyAction({ t: 'reserves', pid: p.id, on: true })).toBe('error');   // ingen reserver i Spanien
    const r = g.cmFin?.[barca];
    let before = 0;
    if (r) { updateWageBill(g, g.clubs[barca], r); before = r.wb; }
    const contract = p.contract;
    g.tactic!.lineup = g.tactic!.lineup.map((id, i) => (i === 0 ? p.id : id));
    expect(applyAction({ t: 'bTeam', pid: p.id })).toBe('ok');
    expect(p.club).toBe(barcaB);
    expect(p.contract).toBe(contract);
    expect(p.cmCon).toBe(barca);
    expect(g.tactic!.lineup).not.toContain(p.id);
    if (r) { updateWageBill(g, g.clubs[barca], r); expect(r.wb).toBe(before); }
    expect(squadMoveOption(g, p, barca)).toBe(3);
    expect(applyAction({ t: 'bTeam', pid: p.id })).toBe('ok');
    expect(p.club).toBe(barca);
    expect(p.cmCon).toBeUndefined();
  });

  it('Control Reserve Team (HUMAN_MANAGER +0x9a05) gemmes på manageren', () => {
    expect(g.manager.ctrlRes).toBeFalsy();
    applyAction({ t: 'ctrlRes', on: true });
    expect(g.manager.ctrlRes).toBe(true);
    applyAction({ t: 'ctrlRes', on: false });
    expect(g.manager.ctrlRes).toBeFalsy();
  });
});
