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
// De andre landes ligaklasser (news-league2): turneringsglobalerne sættes efter databasens navn i 0x60efd0, fabrikken 0x830520 bygger klassen pr.
// global. Samme tekst som Premier League (vt+0x48 = 0x48c6d0, vt+0x44 = 0x686940 – eller Italien A/B 0x641dc0/0x646e70, Rusland 0x7ebc40, der
// med ligaens +0x44 = 0xff går direkte til 0x686940): se CM_LEAGUE_NEWS. +0xd9 skrives hverken i klassernes ctor eller vt+0x8c (kun |= 0x40 i
// Italien/Rusland/Kroatien, uden betydning for zonerne) → 3 som England; zonerne +0xbe..+0xc1 fra vt+0x8c = vores L.promo/playoff/relegation.
// Scottish Premier (vtable 0x96f608, vt+0x48 0x7f3080): status 1 (mesterskabsgruppen) formaterer 0x9b549c/0x9b54d0 (kort navn +0x38) med
// 0x66f4e0 i bufferen 0xde1f64, men kopierer den ikke ind i tekstobjektet (a10) med 0x4ae660, som 0x48c6d0 gør → nyheden har tom tekst
// (0x77bc80 opretter tekstobjektet tomt, 0x4ae590) – vi sender den ikke (en tom nyhed vises ikke); resten går til 0x48c6d0. Egne klasser, hvis hovedliga (+0x44 = 0xff) går til 0x48c6d0 – egne tekster kun for et slutspilstrin, som spillet ikke
// har: Scottish First 0x7ef7c0 (kun +0x44 = 0: "playoff group" 0xa7aea4/0xa7ae20, overskrifterne 0x987594/0x989c18/0x989d78/0x989d40), Dutch
// First 0x5f7110 (kun trin 4/5 – nacompetitie-grupperne), Norwegian First 0x791270 (egne overskrifter kun for status 1 med +0x44 = 0 eller vt+0x44's
// retur = 0x9cf6bc; vt+0x44 0x791080 giver 0 for hovedligaen; 0x4ae660 erstatter teksten, så brødteksten er 0x48c6d0's). Polen (vtable 0x96e360,
// vt+0x48 0x7ca320): hovedligaen (+0x44 = 0xff < 1) formaterer kun ved status 1 (0x9b549c/0x9b54d0 i 0xde1f64, uden 0x4ae660 som Skotland), alle
// andre statusser skriver intet – kun +0x44 = 1 går til 0x48c6d0 → alle Polens statusnyheder er tomme: ingen nyhed, og ingen opfundne
// sæsonslutnyheder. Slutspils-/konferenceklasser (statusser 6/0xfe – spillets ligaer giver kun 5/0/1/2/3, +0xd9 = 3): hovedligaen (+0x44 = 0xff)
// Japan 1 0x6640a0, Brasilien 1 0x42ac70 (status ≠ 6) og Argentina 2 0x408ec0 (vt+0x44 0x408cd0 → 0x686940, retur 0) → 0x48c6d0; Korea 0x66ae70
// har 0x48c6d0/0x686940 selv; Argentina 1 0x406aa0: status 3 brødtekst 0x987420 (det korte navn), resten 0x48c6d0 med plads 5 = 0; Australien
// 0x411a30 og USA 0x908360 skriver kun ved status 6 → ingen nyheder (som Polen). Ikke porteret: Swedish First 0x88f7f0, Italien C 0x654390,
// Spanien 2B 0x857e20, Nordirland 1 0x78c4f0 (skjulte i databasen); Østrig, Schweiz, Tjekkiet og Mexico (navnene findes ikke i 0x60efd0) og
// Kroatien (0x60efd0 sætter 0x9cf87c, men fabrikken 0x830520 bygger ingen klasse for den) – ingen ligaklasse i exe'en.
import type { GameState } from './types';
import { addNews } from './state';
import { forEachHuman } from './humans';

/** ligaerne, hvis vt+0x48 er porteret (navnet i databasen) */
const CM_LEAGUE_NEWS = new Set([
  'English Premier Division', 'English First Division', 'English Second Division', 'English Third Division',   // 0x969d1c / 0x5785b0-klassen
  'Scottish Premier Division', 'Scottish Second Division', 'Scottish Third Division',                         // 0x96f608 (0x7f3080), 0x96f6bc, 0x96f770
  'Italian Serie A', 'Italian Serie B', 'Spanish First Division', 'Spanish Second Division',                  // 0x96c3cc, 0x96c480, 0x96fa68, 0x96fbd0
  'German First Division', 'German Second Division', 'French First Division', 'French Second Division',      // 0x96b0e4, 0x96b304, 0x96aa24, 0x96ac2c
  'Dutch Premier Division', 'Portuguese Premier League', 'Portuguese Second League',                         // 0x96b920, 0x96e6f0, 0x96e7a4
  'Danish Premier Division', 'Danish First Division', 'Swedish Premier Division', 'Norwegian Premier Division', // 0x9696e4, 0x969630, 0x970198, 0x96ded4
  'Belgian First Division', 'Turkish Premier Division', 'Russian Premier Division', 'Greek National A Division', // 0x967940, 0x97052c, 0x96f278, 0x96b568
  'Scottish First Division', 'Dutch First Division', 'Norwegian First Division',                             // 0x96f4b4 (0x7ef7c0), 0x96b86c (0x5f7110), 0x96de20 (0x791270)
  'Polish First Division',                                                                                    // 0x96e360 (0x7ca320)
  'Korean League', 'Japanese J-League 1', 'Brazilian National First Division',                              // 0x96cdd0 (0x48c6d0), 0x96ca40 (0x6640a0), 0x967d98 (0x42ac70)
  'Argentine Premier Division', 'Argentine Second Division',                                                 // 0x967324 (0x406aa0), 0x9673d8 (0x408ec0)
  'Australian National Soccer League', 'American Major League',                                              // 0x967768 (0x411a30), 0x970844 (0x908360)
]);
/** ligaer, hvis vt+0x48 ikke lægger tekst i tekstobjektet for en status (null = alle statusser) → tom nyhed, sendes ikke */
const NO_TEXT: Record<string, ReadonlySet<number> | null> = {
  'Scottish Premier Division': new Set([1]),   // 0x7f3080: 0x9b549c/0x9b54d0 kun i 0xde1f64
  'Polish First Division': null,               // 0x7ca320: hovedligaen når aldrig 0x48c6d0/0x4ae660
  'Australian National Soccer League': null,   // 0x411a30: hovedligaen (+0x44 = 0xff) skriver kun ved status 6 (0x987c88 / 0x4b4590)
  'American Major League': null,               // 0x908360: +0x44 < 2 skriver kun ved status 6 (0xaa2064 / 0x4b4590)
};
/** egne brødtekster (a9 = 1) for hovedligaen: Argentine Premier 0x406aa0 status 3 → 0x987420 med det korte navn (+0x38) og 0x4ae660 */
const OWN_BODY: Record<string, Record<number, string>> = {
  'Argentine Premier Division': { 3: 'cmlg.b.987420' },
};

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
  const name = g.leagues[lid]?.name ?? '';
  if (name in NO_TEXT && (NO_TEXT[name] === null || NO_TEXT[name]!.has(s))) return;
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
    const body = OWN_BODY[name]?.[s] ?? k[1];
    addNews({ cat: 'general', key: k[0], params: { club: c?.short ?? c?.name ?? '', fc: comp.name, body }, link: { kind: 'comp', id: comp.id } });
  });
}
