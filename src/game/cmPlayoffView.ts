// Klassisk ligaskærm (CM 01/02 "Stages"-fanen): ligaens play-off som rækker med samlet resultat over to kampe (billede 4/12: "Playoff Semi Final" –
// divisionsmærke, samlet antal mål (gult), hjemmehold, den sidst spillede kamps resultat (cyan, "e" = forlænget spilletid), udehold, samlet mål, mærke).
import type { Competition, Fixture, GameState, Tie } from './types';
import { LEAGUE_RULES } from './leagues';

/** Ligaens play-off-turnering (oprettes, når ligaen er slut) */
export function playoffOf(g: GameState, league: Competition): Competition | undefined {
  return Object.values(g.comps).find((c) => c.type === 'playoff' && (c.id === `PO-${league.id}` || (c.meta?.spec as { seeds?: [string, number][] } | undefined)?.seeds?.[0]?.[0] === league.id));
}
/** Har ligaen et play-off (så hedder første fane Stages i stedet for Table)? */
export function hasPlayoff(g: GameState, league: Competition): boolean {
  return league.type === 'league' && (!!playoffOf(g, league) || !!LEAGUE_RULES[league.id]?.playoff);
}
/** Rundernes nøgler i Round-menuen: semifinale og finale */
export function playoffRounds(po: Competition): string[] {
  return po.meta?.cmPo ? ['SF', 'F'] : [...new Set(po.ties.map((x) => x.stage))];
}
/** Runden, skærmen åbner på: den første, hvor ikke alle opgør er afgjort (ellers den første) */
export function defaultPlayoffRound(po: Competition): string {
  const rounds = playoffRounds(po);
  return rounds.find((r) => { const ts = po.ties.filter((x) => x.stage === r); return ts.length > 0 && ts.some((x) => !x.winner); }) ?? rounds[0] ?? '';
}
export interface PlayoffRow { tie: Tie; fixture?: Fixture; home: number; away: number; homeAgg?: number; awayAgg?: number; et: boolean; pens: boolean }
/** Rækkerne for en runde: den sidst spillede kamp (ellers første ben) bestemmer hjemme/ude og resultatet; samlet = summen af de spillede ben */
export function playoffRows(g: GameState, po: Competition, round: string): PlayoffRow[] {
  return po.ties.filter((x) => x.stage === round).map((tie) => {
    const fx = Object.values(g.fixtures).filter((f) => f.comp === po.id && f.tieId === tie.id).sort((a, b) => (a.leg ?? 1) - (b.leg ?? 1) || a.date.localeCompare(b.date));
    const played = fx.filter((f) => f.result);
    const fixture = played[played.length - 1] ?? fx[0];
    const home = fixture?.home ?? tie.a, away = fixture?.away ?? tie.b;
    const agg = (c: number) => played.reduce((s, f) => s + (f.home === c ? f.result!.hg : f.result!.ag), 0);
    return { tie, fixture, home, away, homeAgg: played.length ? agg(home) : undefined, awayAgg: played.length ? agg(away) : undefined, et: !!fixture?.result?.et, pens: !!fixture?.result?.pens };
  });
}
