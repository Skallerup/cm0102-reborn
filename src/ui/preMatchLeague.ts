import type { Competition, Fixture, GameState, TableRow } from '../game/types';

// playDayGen har allerede registreret de andre resultater, men på den
// klassiske kampdag starter ligaens kampe samtidig med managerens kamp.
export function pendingLeagueDate(g: GameState, comp: Competition): string | undefined {
  const f = g.pendingFixture != null ? g.fixtures[g.pendingFixture] : undefined;
  return comp.type === 'league' && f && !f.result && f.comp === comp.id && f.date === g.date ? f.date : undefined;
}

/** Træk kun de skjulte resultater fra visningens tal. Bevar fx pointfradrag
 * og halverede point i splitgrupper. Hverken kampe eller motortabel ændres. */
export function preMatchLeague(comp: Competition, today: Fixture[]): Competition {
  const table = comp.table.map(r => ({ ...r }));
  const groups = comp.groups && Object.fromEntries(Object.entries(comp.groups).map(([k, rows]) => [k, rows.map(r => ({ ...r }))]));
  const undo = (rows: TableRow[], club: number, gf: number, ga: number) => {
    const r = rows.find(row => row.club === club);
    if (!r) return;
    r.p--; r.gf -= gf; r.ga -= ga;
    if (gf > ga) { r.w--; r.pts -= 3; } else if (gf === ga) { r.d--; r.pts--; } else r.l--;
  };
  for (const f of today) {
    if (f.comp !== comp.id || !f.result || f.pp) continue;
    const { hg, ag } = f.result;
    const group = f.stage && groups?.[f.stage];
    for (const rows of group ? [table, group] : [table]) {
      undo(rows, f.home, hg, ag);
      undo(rows, f.away, ag, hg);
    }
  }
  return { ...comp, table, groups };
}
