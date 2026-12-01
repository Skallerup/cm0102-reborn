// CM 01/02's pressehistorie (NewsItem 0xbd0) – del A af visningsteksten 0x72d270 (kaldt fra 0x781c29, når nyheden åbnes): historien pr.
// type (plads 9) og variant (plads 5), lavet af nyhedens pladser og spillets data ved VISNINGEN. Nøglerne er strengenes adresser i exe'en
// (en.ts "cmmn.<adr>"); tabellen nedenfor er kørt af i unicorn (hele exe'en, scripts/cm-media-emu.py på dagsbilledet k-2001-10-13) for hver
// type × variant 0..19 × lokal/udenlandsk – tests/cmMediaNews.test.ts.
//   lokal (0x72d746): seerens (menneskets) klubs land – eller hans nationalitet uden klub (staff +0x1a) – = historiens klubs land (+0x53).
//   medietypens navn (0x72d7a7–0x72da8c, buffer +0x4a8): lokal med medie-id (plads 0x1f) → medielistens navn (0x7dad20, [0xb74430]);
//   ellers plads 6 − 1 (switch 0x732b60): 1 national newspaper, 2 local newspaper, 3 radio station, 4 local radio station, 5 magazine,
//   6 sports paper, ellers website – lokalt det rene ord, ellers "<nationalitet> …" (0x6181d0 af klubbens land).
// Pladserne: 1–3 spillerens navn (fornavn/efternavn/kaldenavn → navnet og efternavnet), 4 klubben, 5 varianten, 6 medietypen, 9 typen,
// 0x18–0x1a klubbens managers navn, 0x1b rivalklubben (type 9), rivalens manager.
// Ikke porteret: del B (menneskets svar 0x730a12–) og del C (computermanagerens svar 0x731562–); typerne uden for udløseren 0x5d0829–0x5d0b38.
import type { GameState, NewsItem } from '../game/types';
import { cmNatAdj } from '../game/rules2001';
import { possessive } from '../i18n/boardPack';
import { compName, getLang, t } from '../i18n';
import { positionWord } from './cmScoutNews';

/** type → variant → [lokal, udenlandsk]; variant uden for listen (også negativ – ja-sammenligningen er uden fortegn) = den sidste (standardgrenen) */
export const CM_MEDIA_STORY: Record<number, [string, string][]> = {
  0x0: [['a1dbe0', 'a1db04'], ['a1da44', 'a1da44'], ['a1d98c', 'a1d98c'], ['a1d8c8', 'a1d8c8'], ['a1d838', 'a1d78c'], ['a1d690', 'a1d578'],
    ['a1d470', 'a1d34c'], ['a1d20c', 'a1d0a8'], ['a1cfd4', 'a1cfd4']],
  0x2: [['a1f0f8', 'a1f0f8']],
  0x4: [['a1e3a4', 'a1e3a4'], ['a1e504', 'a1e448'], ['a1e678', 'a1e5a4']],
  0x7: [['a1f1b0', 'a1f1b0'], ['a1f334', 'a1f268']],
  0x9: [['a213f4', 'a212ac'], ['a211e0', 'a211e0'], ['a21124', 'a21048'], ['a20f8c', 'a20f8c'], ['a20ec4', 'a20ddc'], ['a20d20', 'a20c48']],
  0xc: [['a21bdc', 'a21bdc']],
  0xd: [['a232c0', 'a232c0'], ['a233b0', 'a233b0'], ['a23474', 'a23474'], ['a23558', 'a23558']],
  0xe: [['a23b98', 'a23ad0'], ['a23a20', 'a2395c'], ['a2389c', 'a237bc'], ['a236ec', 'a236ec'], ['a23628', 'a23628']],
  0x1e: [['a1f4f0', 'a1f3e8'], ['a1f6d8', 'a1f5d8']],
  0x20: [['a1edf4', 'a1edf4'], ['a1efb4', 'a1eef0'], ['a1f058', 'a1f058']],
  0x21: [['a203d0', 'a203d0'], ['a20494', 'a20494'], ['a205dc', 'a205dc'], ['a2086c', 'a206e4']],
  0x22: [['a209d0', 'a209d0'], ['a20b08', 'a20b08']],
  // 0x23 (0x72da96; historien fra 0x5cff53 – reserven): variant 0 lokal/udenlandsk, 1, 2, ellers a23ffc (medietypen) – unicorn trin 5k
  0x23: [['a23d38', 'a23c40'], ['a23e0c', 'a23e0c'], ['a23efc', 'a23efc'], ['a23ffc', 'a23ffc']],
};

/** medietypen (plads 6) → [lokalt ord, "<nationalitet> …"] (0x732b60, standard = website) */
const MEDIA: Record<number, [string, string]> = {
  1: ['a242cc', 'a24294'], 2: ['a24284', 'a24250'], 3: ['a24238', 'a24208'], 4: ['a241f4', 'a241bc'], 5: ['a241b0', 'a24184'], 6: ['a24174', 'a24144'],
};

/** {an}/{An}: den ubestemte artikel efter forbogstavet */
const art = (x: string, cap: boolean) => t(`cmmn.${cap ? 'An' : 'an'}.${/^[aeiou]/i.test(x) ? 'an' : 'a'}`, { x });

/** seerens land = historiens klubs land (0x72d746) */
export function cmMediaLocal(g: GameState, club: number): boolean {
  const c = g.clubs[club];
  if (!c) return false;
  const mine = g.userClub ? g.clubs[g.userClub]?.nation : g.manager?.nation;
  return mine !== undefined && mine === c.nation;
}

/** medietypens navn (buffer +0x4a8) */
export function cmMediaTypeName(g: GameState, kind: number, club: number, local: boolean, listName?: string): string {
  if (local && listName) return listName;
  const [l, n] = MEDIA[kind] ?? ['a2413c', 'a24110'];
  return local ? t(`cmmn.m.${l}`) : t(`cmmn.m.${n}`, { nat: cmNatAdj(g, g.clubs[club]?.nation) });
}

/** del A: historiens brødtekst (tom ved en type uden for tabellen) */
export function cmMediaStoryBody(g: GameState, n: NewsItem): string {
  const q = n.params ?? {};
  const tab = CM_MEDIA_STORY[Number(q.t)];
  if (!tab) return '';
  const club = Number(q.club), c = g.clubs[club];
  const local = cmMediaLocal(g, club);
  const v = Number(q.v) || 0;
  const key = tab[v >= 0 && v < tab.length ? v : tab.length - 1][local ? 0 : 1];
  const lang = getLang();
  const clubNm = c?.short || c?.name || '';
  const player = String(q.player ?? ''), nat = cmNatAdj(g, c?.nation);
  const media = cmMediaTypeName(g, Number(q.mk), club, local, q.mname === undefined ? undefined : String(q.mname));
  const rc = g.clubs[Number(q.rival)];
  return t(`cmmn.${key}`, {
    club: clubNm, clubS: possessive(lang, clubNm), AnClub: art(clubNm, true),
    player, playerS: possessive(lang, player), playerLast: String(q.playerLast ?? player), playerLastS: possessive(lang, String(q.playerLast ?? player)),
    mgr: String(q.mgr ?? ''), mgrS: possessive(lang, String(q.mgr ?? '')), mgrLast: String(q.mgrLast ?? q.mgr ?? ''),
    rival: rc?.short || rc?.name || '', rivalMgr: String(q.rivalMgr ?? ''),
    nation: g.nations[c?.nation ?? -1]?.name ?? '', nat, anNat: art(nat, false), AnNat: art(nat, true),
    media, anMedia: art(media, false), AnMedia: art(media, true),
  });
}

// ── NewsItem 0xbdd (0x744240 – den positive historie): visningsteksten 0x744f80 (kaldt fra 0x781bdd) for type 0x2b ──
// Pladserne (cmStoriesGame.ts deliverBdd): 0 spillerens staff-id (s0), 4 klubben (c4 = hukommelsens indeks), 5 typen, 8 varianten, 9 klubbens
// manager (own = seeren er ham), 0xd svaret (0x735870; 0 = menneskets klub uden ferie – menneskets svar-dialog er ikke porteret), 0xe
// kvaliteterne F (0x546ab0), 0xf positionsmasken m, 0x20/0x21 medietypen/medie-id, 0x22 alderen, 0x23 spiller-manager (pm). Strengvalget er
// kørt af i unicorn (hele exe'en på dagsbilledet k-2001-10-13: 440 brødtekst-, 396 overskrifts- og 320 svarkald – alle lig modellen) –
// tests/cmMediaNews.test.ts. Divisionen (plads 0x10, [klub+0x57]) = klubbens liga. Andre typer (0x29–0x34) end 0x2b: ikke porteret.

/** 0x5465a0 (spillerens beskrivelse ud fra kvaliteterne F): ordets adresse, eller '' (bufferen urørt → positionsordet 0x5461b0 står) */
export function cmPlayerDesc(sid: number, m: number, F: number, age: number, b22: number): string {
  if (F & 0x40) {
    if ((F & 0x2c0000) === 0x2c0000) return '9b7f20';
    if ((F & 0x240000) === 0x240000) return (sid + F) % 3 === 1 ? '9b7f10' : '9b7efc';
    if ((F & 0xc0000) === 0xc0000) return '9b7ef0';
    if ((F & 0x40000) === 0x40000) return (sid + F) % 4 === 1 ? '9b7ee8' : '9b7ed4';
    if ((F & 0x102000) === 0x102000) return '9b7ec4';
    if ((F & 0x200800) === 0x200800) return '9b7eb0';
    if (F & 0x800) return '9b7e9c';
    if ((F & 0x1200) === 0x1200) return '9b7e88';
    if (F & 0x10000) return '9b7e74';
    if (F & 0x1000) return '9b7e60';
    return '';
  }
  if (m & 0x10) {
    // 0x54683f skriver 'inspirational midfielder' og falder igennem til 'free-scoring midfielder' (sic)
    if (F & 0x40000) return '9b7e2c';
    if (F & 0x200 && !(m & 0x800) && !(m & 0x80)) return '9b7e20';
    if (F & 0x800000) return '9b7e14';
    if ((F & 0x102100) === 0x102100) return '9b7e00';
    if (F & 0x2000) return '9b7de8';
    if (F & 0x8000) return '9b7dd4';
    if (F & 0x200000) return '9b7dc0';
    return '';
  }
  if (F & 2 && !(F & 4)) return F & 0x200000 ? '9b7db0' : F & 0x10000 ? '9b7d9c' : '';
  if (F & 4) return F & 0x200000 ? '9b7d8c' : (F & 0x1200) === 0x1200 ? '9b7d78' : '';
  if (sid <= -1) return '';
  if (!(F & 1) && age > 0x21 + (sid % 3)) return '9b7d70';
  if ((sid + F) % 3 === 0 && !(F & 1) && age < 0x12 + (sid % 3) && !b22) return '9b7d68';
  return '';
}

/** brødteksten for type 0x2b (0x74948e–0x749b63): [strengens adresse, beskrivelsen 0x5465a0 er skrevet i bufferen] */
export function cmBddPick(v: number, F: number, local: boolean, club4: number): [string, boolean] {
  let desc = false;
  for (;;) {
    if (v === 0) return [F & 0x1000000 ? 'a3c754' : local ? 'a3c654' : 'a3c538', desc];
    if (v === 1) return [local ? 'a3c480' : 'a3c3c8', desc];
    if (v === 2) return [local ? 'a3c300' : 'a3c240', desc];
    if (v === 3) return ['a3c164', desc];
    const r = v % 4;
    const M: [number, string, string][] = [[0x2c0040, 'a3c030', 'a3c030'], [0x240040, 'a3bee0', 'a3bee0'], [0xc0040, 'a3bdf4', 'a3bcfc'],
      [0x40040, 'a3bc10', 'a3bc10'], [0x102040, 'a3bb60', 'a3ba90'], [0x200840, 'a3b9e0', 'a3b910'], [0x840, 'a3b7d0', 'a3b7d0']];
    for (const [mk, l, f] of M) if ((F & mk) === mk && r) return [local ? l : f, desc];
    desc = true;
    if (F & 0x1000000) return [local ? 'a3b6cc' : 'a3b5a8', desc];
    v = club4 % 4;
  }
}

/** svaret efter teksten (0x749d35, type 0x2b): seeren er klubbens manager (plads 9) → "You have …", ellers "Manager X …"; plads 0xd = 1/2/3 */
export function cmBddReply(own: boolean, s13: number, age: number, pm: boolean): string {
  const ageK = age > (pm ? 0x24 : 0x22) ? 2 : age >= 0x18 ? 1 : 0;
  if (s13 === 1) return own ? 'a3a754' : 'a39ac4';
  if (s13 === 2) return own ? ['a3ad04', 'a3aba4', 'a3ac40'][ageK] : ['a3a238', 'a3a08c', 'a3a14c'][ageK];
  if (s13 === 3 && own) return 'a3b0e0';
  return '';
}

/** overskriften (0x74a33f): varianten % 8 = staff-id % 7 → "Praise for <klub> <position>", ellers typens (0x2b: "<X> praised") */
export const cmBddHeadKey = (v: number, s0: number): string => (v % 8 === s0 % 7 ? 'a39a70' : 'a39708');

function bddCommon(g: GameState, n: NewsItem) {
  const q = n.params ?? {};
  const club = Number(q.club), c = g.clubs[club];
  const clubNm = c?.short || c?.name || '';
  // 0x745404: plads 0x23 = spillerens egen post → 'player-manager', ellers positionsordet 0x5461b0 (plads 0xf)
  const pos = Number(q.pm) === 2 ? t('cmbw.a242e0') : positionWord(Number(q.m));
  return { q, club, c, lang: getLang(), clubNm, pos };
}

/** overskriftens pladser (nøglen cmbh.<adr>) */
export function cmBddHeadParams(g: GameState, n: NewsItem): Record<string, string> {
  const { q, clubNm, pos } = bddCommon(g, n);
  return { club: clubNm, pos, playerLast: String(q.playerLast ?? q.player ?? '') };
}

/** brødteksten (type 0x2b) + svaret */
export function cmBddBody(g: GameState, n: NewsItem): string {
  const { q, club, c, lang, clubNm, pos } = bddCommon(g, n);
  if (Number(q.t) !== 0x2b) return '';
  const local = cmMediaLocal(g, club);
  const F = Number(q.F) | 0;
  const [key, desc] = cmBddPick(Number(q.v) | 0, F, local, Number(q.c4) | 0);
  const d = desc ? cmPlayerDesc(Number(q.s0), Number(q.m), F, Number(q.a18), Number(q.b22)) : '';
  const ptype = d ? t(`cmbw.${d}`) : pos;
  const player = String(q.player ?? ''), last = String(q.playerLast ?? player), nat = cmNatAdj(g, c?.nation);
  const media = cmMediaTypeName(g, Number(q.mk), club, local, q.mname === undefined ? undefined : String(q.mname));
  const comp = compName(g.leagues?.[c?.league ?? '']?.name ?? '');
  const body = t(`cmbb.${key}`, {
    club: clubNm, clubS: possessive(lang, clubNm), player, playerLast: last, playerLastS: possessive(lang, last), ptype,
    nation: g.nations[c?.nation ?? -1]?.name ?? '', nat, anNat: art(nat, false), AnNat: art(nat, true), media, AnMedia: art(media, true), comp,
  });
  const r = cmBddReply(Number(q.own) === 1, Number(q.s13) | 0, Number(q.age) | 0, Number(q.pm) > 0);
  return r ? `${body}\n\n${t(`cmbp.${r}`, { mgr: String(q.mgr ?? ''), playerLast: last, playerLastS: possessive(lang, last) })}` : body;
}
