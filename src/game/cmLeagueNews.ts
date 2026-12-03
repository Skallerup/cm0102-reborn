// Ligaernes statusnyhed som originalen (type 0xc): League::update_table_positions 0x684cd0 (cmBoardGame.ts updateTablePositions) sætter en ny
// status for en klub (+0x37) → vt+0x40 0x686670 (League::club_status_changed):
//   - 0x5c6710(turneringen) ≠ 0 (venskabsturnering) → ingen nyhed; ligaens vt+0x44 (England 0x576c50, ellers 0x686940; argumentet +0x44 = 0xff:
//     Staff_Records, cmMedia.ts) returnerer 0 og rører ikke udsendelsesbyten → nyheden sendes altid.
//   - NewsItem 0x77bbe0(0xc, 0): pladserne 0 klub, 1 turnering, 2 ligaens +0x44 (0xff), 3 status, 4 +0x3a, 5 vt+0x44's retur (0).
//   - udsendelsen efter status: 5 mester → divisionen (0x7862d0), men landets managere (0x7863f0, turneringens +0x5d), når ligaen ikke har en
//     division over sig (+0x1c = −1); 0 oprykning → divisionen og divisionen over (+0x1c); 1/2 play-off → divisionen; 3 nedrykning → divisionen og
//     divisionen under (+0x20); 6/7/0xfe → klubbens manager (0x7861e0).
// Teksten: visningen 0x77de82 → ligaens vt+0x48. De engelske ligaer: Premier (vtable 0x969d1c) 0x48c6d0, First/Second/Third (0x969c68/0x969dd0/
// 0x969e84) 0x5785b0, som med plads 2 = 0xff går videre til 0x48c6d0. 0x48c6d0 (plads 5 = 0 → ligagrenen; a9 = 1 brødtekst med turneringens lange
// navn +4, a9 = 0 overskrift med det korte +0x38): 5 0x98acec/0x989da4, 0 0x99b744/0x99b710, 1 0x99b698/0x99b664, 2 0x99b5e8/0x99b5b0,
// 3 0x99b540/0x99b510, ellers "ERROR: No league fate yet" (0x99b4ec – nås ikke: ligaernes +0xd9 = 3 giver kun 5/0/1/2/3).
// De andre landes ligaklasser har ofte egne vt+0x44/vt+0x48 (~60 klasser, fx Argentina 0x406aa0's gennemsnitsnedrykning) – ikke afkodet endnu,
// så nyheden gives kun for de engelske ligaer (CM_LEAGUE_NEWS); de andre beholder de gamle nyheder ved sæsonslut.
import type { GameState } from './types';
import { addNews } from './state';
import { forEachHuman } from './humans';

/** ligaerne, hvis vt+0x48 er porteret (navnet i databasen) */
const CM_LEAGUE_NEWS = new Set(['English Premier Division', 'English First Division', 'English Second Division', 'English Third Division']);

/** får ligaen originalens statusnyheder (sæsonen sat op med 0x684cd0's status – cmRecSt – og ligaklassens tekst porteret)? Så sendes de opfundne
 *  "champions"/"promoted"/"relegated"/"avoid relegation"/"fail to win promotion"-nyheder ved sæsonslut ikke. */
export function cmLeagueNewsOn(g: GameState, lid: string | undefined): boolean {
  return !!lid && !!g.cmRecSt?.[lid] && CM_LEAGUE_NEWS.has(g.leagues[lid]?.name ?? '');
}

/** +0x1c / +0x20: divisionen over / under (samme land, niveau ∓ 1) */
function neighbour(g: GameState, lid: string, d: -1 | 1): string | null {
  const L = g.leagues[lid];
  if (!L) return null;
  for (const [id, x] of Object.entries(g.leagues)) if (!x.hidden && x.nation === L.nation && x.tier === L.tier + d && g.comps[id]) return id;
  return null;
}

const STATUS_KEY: Record<number, [string, string]> = {
  5: ['cmlg.s5', 'cmlg.b.98acec'], 0: ['cmlg.s0', 'cmlg.b.99b744'], 1: ['cmlg.s1', 'cmlg.b.99b698'], 2: ['cmlg.s2', 'cmlg.b.99b5e8'], 3: ['cmlg.s3', 'cmlg.b.99b540'],
};

/** 0x686670 for ligaen `lid`: klubben har fået status `s` */
export function cmLeagueStatusNews(g: GameState, lid: string, club: number, s: number): void {
  if (!cmLeagueNewsOn(g, lid)) return;
  const k = STATUS_KEY[s];
  const comp = g.comps[lid];
  if (!k || !comp) return;
  const divs = [lid];
  let nation = false;
  if (s === 5) { if (neighbour(g, lid, -1) === null) nation = true; }
  else if (s === 0) { const u = neighbour(g, lid, -1); if (u) divs.push(u); }
  else if (s === 3) { const b = neighbour(g, lid, 1); if (b) divs.push(b); }
  const ln = g.leagues[lid]?.nation;
  const c = g.clubs[club];
  forEachHuman(() => {
    const me = g.clubs[g.userClub];
    // 0x7863f0: menneskets klub eller landshold i landet; 0x7862d0: menneskets klub i divisionen
    const to = nation ? (!!me && me.nation === ln) || g.manager.national?.nation === ln : !!me && divs.includes(me.league);
    if (!to) return;
    addNews({ cat: 'general', key: k[0], params: { club: c?.short ?? c?.name ?? '', fc: comp.name, body: k[1] }, link: { kind: 'comp', id: comp.id } });
  });
}
