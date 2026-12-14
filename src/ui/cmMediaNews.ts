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
// Del B (seerens svar, 0x72fbe1 – cmMediaReplyKey) og del C (en anden klubs managers svar 0x731421 – cmMediaMgrReplyKey) er porteret;
// ikke porteret: typerne uden for udløseren 0x5d0829–0x5d0b38.
import type { GameState, NewsItem } from '../game/types';
import { cmNatAdj } from '../game/rules2001';
import { possessive } from '../i18n/boardPack';
import { compName, getLang, natName, t } from '../i18n';
import { cmFixtureName, cmFixtureNameInText } from '../game/cmRoundName';
import { positionWord } from './cmScoutNews';

/** type → variant → [lokal, udenlandsk]; variant uden for listen (også negativ – ja-sammenligningen er uden fortegn) = den sidste (standardgrenen) */
export const CM_MEDIA_STORY: Record<number, [string, string][]> = {
  0x0: [['a1dbe0', 'a1db04'], ['a1da44', 'a1da44'], ['a1d98c', 'a1d98c'], ['a1d8c8', 'a1d8c8'], ['a1d838', 'a1d78c'], ['a1d690', 'a1d578'],
    ['a1d470', 'a1d34c'], ['a1d20c', 'a1d0a8'], ['a1cfd4', 'a1cfd4']],
  0x2: [['a1f0f8', 'a1f0f8']],
  0x4: [['a1e3a4', 'a1e3a4'], ['a1e504', 'a1e448'], ['a1e678', 'a1e5a4']],
  0x7: [['a1f1b0', 'a1f1b0'], ['a1f334', 'a1f268']],
  // 0x72f0fe (0x4190d0 @0x4194e0 – igen for sent til træning): variant 0 en ekspert (lokal a20244 / udenlandsk a20174 'in <nation>'), ellers medietypen
  0x8: [['a20244', 'a20174'], ['a202f8', 'a202f8']],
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
export function cmMediaTypeName(g: GameState, kind: number, club: number, local: boolean, listName?: string, nation?: number): string {
  if (local && listName) return listName;
  const [l, n] = MEDIA[kind] ?? ['a2413c', 'a24110'];
  return local ? t(`cmmn.m.${l}`) : t(`cmmn.m.${n}`, { nat: cmNatAdj(g, nation ?? g.clubs[club]?.nation) });
}

// ── del B (0x72fbe1): svaret under historien, når plads 0x17 (klubben) er seerens klub ([0xb74c26]) – teksten "%s\n\n%s" (0x991948) ──
// Svaret (plads 0xa): 1 → 0x730dbe, 2 → 0x730a0e, 3 → a1ba14, ellers den tomme streng (ad9c64). Navnet er bufferen +0x134: kaldenavnet (plads 3),
// ellers efternavnet (plads 2) – "Di Canio" og "Nicholas Anelka" i strengene er samme buffer (unicorn, tools/media/run72d270h.py).
/** kvalitetsmasken (plads 0x12) har en af kombinationerne 0x730dd8–0x730e99 (0x730a26–0x730ad1) */
function maskA(f: number): boolean {
  if (f & 1) return true;
  for (const m of [0x400200, 0x102200, 0x104200, 0x100200, 0x480, 0x500, 0x20820, 0x1020, 0x20810, 0x10001]) if ((f & m) === m) return true;
  return false;
}
/** "coping fine"-grenen: bit 8 (0xa ⊂ 8), eller bit 2 og lokal ([esp+0x24], 0x72d746) */
const maskB = (f: number, local: boolean) => (f & 8) !== 0 || ((f & 2) !== 0 && local);

/** type 0, svar 1 (0x730dcb/0x73112f): plads 0x10 − 1 (0..5) gennem 0x732be8/0x732c00/0x732c18, alderen (plads 0x11) og variantens paritet */
function type0Ans1(v: number, f: number, s10: number, age: number, local: boolean): string {
  if (v > 7) { if (!maskA(f) && maskB(f, local)) return 'a1afa4'; }
  else if (v === 3) return 'a1ab6c';
  const i = (s10 - 1) >>> 0;
  if (i <= 2) return 'a1af60';
  if (i === 4) return 'a1aefc';
  if (i === 5) return 'a1ae98';
  if (i > 5) return 'a1b0d0';
  if (age > 0x1a) return f & 0x800000 ? 'a1b14c' : v % 2 !== 0 ? 'a1b0d0' : 'a1b074';
  return age > 0x17 ? 'a1b008' : 'a1aefc';
}

const ANS1: Record<number, string> = { 2: 'a1a77c', 9: 'a1a77c', 4: 'a1a920', 7: 'a1a81c', 8: 'a1ab14', 0xc: 'a1a6ac', 0xd: 'a1a6ac', 0xe: 'a1ac38',
  0x1e: 'a1a7e0', 0x20: 'a1a7e0', 0x21: 'a1a714', 0x22: 'a1a714', 0x23: 'a1ae44' };
const ANS2: Record<number, string> = { 2: 'a1b1fc', 9: 'a1b1fc', 7: 'a1b2dc', 8: 'a1b674', 0xc: 'a1b18c', 0xd: 'a1b18c', 0xe: 'a1b81c',
  0x1e: 'a1b268', 0x20: 'a1b268', 0x21: 'a1b6ec', 0x22: 'a1b6ec', 0x23: 'a1b8e4' };

/** del B: strengens adresse for seerens svar (type, svar, variant, plads 0x12/0x10/0x11/0xe, lokal) – '' = intet svar */
export function cmMediaReplyKey(t: number, ans: number, v: number, f: number, s10: number, age: number, s0e: number, local: boolean): string {
  if (ans === 3) return 'a1ba14';
  if (ans === 1) return t === 0 ? type0Ans1(v, f, s10, age, local) : ANS1[t] ?? '';
  if (ans === 2) {
    if (t === 0) return v > 7 && !maskA(f) && maskB(f, local) ? 'a1b958' : 'a1b9b4';
    if (t === 4) return s0e !== 0 ? 'a1b4c0' : 'a1b414';
    return ANS2[t] ?? '';
  }
  return '';
}

// ── del C (0x731421): seeren er IKKE historiens klub (plads 0x17 ≠ [0xb74c26]) – klubbens managers svar (plads 0xa fra 0x735870):
// 1 → 0x73185c, 2 → 0x731445, ellers den tomme streng (0x72fc21; intet "ignore"). Bufrene: +0x1c0 managerens navn ({mgr}), +0x6b0 hans
// kaldenavn/efternavn ({mgrLast}), +0x134 spillerens ({playerLast}), klubben = plads 4. Type 0 svar 1: maskerne som del B, plads 0x10 − 1
// gennem 0x732c30/0x732c48/0x732c60 (samme mål), alderen (plads 0x11) og variantens paritet.
function type0Mgr1(v: number, f: number, s10: number, age: number, local: boolean): string {
  if (v > 7) { if (!maskA(f) && maskB(f, local)) return 'a199ec'; }
  else if (v === 3) return 'a19644';
  const i = (s10 - 1) >>> 0;
  if (i === 0) return 'a19c1c';
  if (i <= 2) return 'a19b94';
  if (i === 4) return 'a1984c';
  if (i === 5) return 'a197c4';
  if (i > 5) return 'a19a70';
  if (age > 0x1a) return f & 0x800000 ? 'a19b10' : v % 2 !== 0 ? 'a19a70' : 'a1996c';
  return age > 0x17 ? 'a198d8' : 'a1984c';
}
const MGR1: Record<number, string> = { 2: 'a18f70', 9: 'a18f70', 4: 'a191e4', 7: 'a19060', 8: 'a195e0', 0xc: 'a18e44', 0xd: 'a18e44', 0xe: 'a1975c',
  0x1e: 'a18ffc', 0x20: 'a18ffc', 0x21: 'a18eec', 0x22: 'a18eec' };
const MGR2: Record<number, string> = { 2: 'a1a65c', 9: 'a1a65c', 4: 'a1a014', 7: 'a19e80', 8: 'a1a440', 0xc: 'a19ca0', 0xd: 'a19ca0', 0xe: 'a1a580',
  0x1e: 'a19e14', 0x20: 'a19e14', 0x21: 'a19d2c', 0x22: 'a19d2c' };

/** del C: strengens adresse for den anden klubs managers svar (type, svar, variant, plads 0x12/0x10/0x11, lokal) – '' = intet svar */
export function cmMediaMgrReplyKey(t: number, ans: number, v: number, f: number, s10: number, age: number, local: boolean): string {
  if (ans === 1) return t === 0 ? type0Mgr1(v, f, s10, age, local) : MGR1[t] ?? '';
  if (ans === 2) return t === 0 ? (v > 7 && !maskA(f) && maskB(f, local) ? 'a1a5ec' : 'a1a65c') : MGR2[t] ?? '';
  return '';
}

/** del B (seerens klub = historiens klub) / del C (en anden klub) for nyheden – kun g.cmStories */
export function cmMediaReply(g: GameState, n: NewsItem): string {
  const q = n.params ?? {};
  const club = Number(q.club);
  if (!g.cmStories || !g.userClub) return '';
  const local = cmMediaLocal(g, club);
  const own = g.userClub === club;
  const r = own
    ? cmMediaReplyKey(Number(q.t), Number(q.ans) | 0, Number(q.v) | 0, Number(q.f) | 0, Number(q.s10) | 0, Number(q.s11) | 0,
      q.s0e === undefined ? -1 : Number(q.s0e) | 0, local)
    : cmMediaMgrReplyKey(Number(q.t), Number(q.ans) | 0, Number(q.v) | 0, Number(q.f) | 0, Number(q.s10) | 0, Number(q.s11) | 0, local);
  if (!r) return '';
  const name = String(q.playerLast || q.player || ''), c = g.clubs[club];
  const clubNm = c?.short || c?.name || '';
  const lang = getLang();
  return t(`cmmn.${r}`, { playerLast: name, playerLastS: possessive(lang, name), club: clubNm,
    mgr: String(q.mgr ?? ''), mgrLast: String(q.mgrLast || q.mgr || '') });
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
  const body = t(`cmmn.${key}`, {
    club: clubNm, clubS: possessive(lang, clubNm), AnClub: art(clubNm, true),
    player, playerS: possessive(lang, player), playerLast: String(q.playerLast ?? player), playerLastS: possessive(lang, String(q.playerLast ?? player)),
    mgr: String(q.mgr ?? ''), mgrS: possessive(lang, String(q.mgr ?? '')), mgrLast: String(q.mgrLast ?? q.mgr ?? ''),
    rival: rc?.short || rc?.name || '', rivalMgr: String(q.rivalMgr ?? ''),
    nation: g.nations[c?.nation ?? -1]?.name ?? '', nat, anNat: art(nat, false), AnNat: art(nat, true),
    media, anMedia: art(media, false), AnMedia: art(media, true),
  });
  const r = cmMediaReply(g, n);
  return r ? `${body}\n\n${r}` : body;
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
  // 0x34: klubben (plads 4) er landsholdet; turneringen (plads 0x10) med det korte navn (+0x38)
  if (Number(q.t) === 0x34) return { club: team34(g, q.club, q.cnat, false), pos, playerLast: String(q.playerLast ?? q.player ?? ''), comp: compName(String(q.compS ?? '')) };
  // 0x33: "Praise for <landsholdet> <position>" / "<X> tipped to shine on world stage"
  if (Number(q.t) === 0x33) return { club: natName(g.nations[Number(q.nat)]?.name ?? ''), pos, playerLast: String(q.playerLast ?? q.player ?? '') };
  return { club: clubNm, pos, playerLast: String(q.playerLast ?? q.player ?? '') };
}

/** brødteksten (type 0x2b) + svaret */
export function cmBddBody(g: GameState, n: NewsItem): string {
  const { q, club, c, lang, clubNm, pos } = bddCommon(g, n);
  if (Number(q.t) === 0x34) return cmBdd34Body(g, n);
  if (Number(q.t) === 0x33) return cmBdd33Body(g, n);
  if (Number(q.t) === 0x2f || Number(q.t) === 0x31) return cmBdd2f31Body(g, n);
  if (Number(q.t) === 0x2a) return cmBdd2aBody(g, n);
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

// ── NewsItem 0xbdd type 0x2a (den unge spiller, 0x744240 @0x744660: alder < 22, +0x22 = 0, ikke 0x2e/0x29; varianten rand(4)) – tabellen
// 0x74ad2c[1] = 0x746851, derefter svaret 0x749d35 (som 0x2b). Kørt af i unicorn (tests/fixtures/cm-bdd2a-744f80.json) ──
/** brødtekstens streng: varianten 0 → a406d0 (medietypen), 1 → a408c0/a407e4 (nationaliteten), 2 → a40aa0/a40978, ellers a40cdc/a40bb0
 *  (lokal/udenlandsk klub som 0x2b). Beskrivelsen 0x5465a0 kun for variant ≥ 2 */
export const cmBdd2aPick = (v: number, local: boolean): string =>
  v === 0 ? 'a406d0' : v === 1 ? (local ? 'a408c0' : 'a407e4') : v === 2 ? (local ? 'a40aa0' : 'a40978') : local ? 'a40cdc' : 'a40bb0';

function cmBdd2aBody(g: GameState, n: NewsItem): string {
  const { q, club, c, lang, clubNm, pos } = bddCommon(g, n);
  const v = Number(q.v) | 0, F = Number(q.F) | 0, local = cmMediaLocal(g, club);
  const d = v >= 2 ? cmPlayerDesc(Number(q.s0), Number(q.m), F, Number(q.a18), Number(q.b22)) : '';
  const ptype = d ? t(`cmbw.${d}`) : pos;
  const player = String(q.player ?? ''), last = String(q.playerLast ?? player);
  const nation = g.nations[c?.nation ?? -1]?.name ?? '';
  const media = cmMediaTypeName(g, Number(q.mk), club, local, q.mname === undefined ? undefined : String(q.mname));
  const body = t(`cmbb.${cmBdd2aPick(v, local)}`, {
    club: clubNm, clubS: possessive(lang, clubNm), player, ptype, Ptype: ptype.charAt(0).toUpperCase() + ptype.slice(1),
    nation, nationS: possessive(lang, nation), nat: cmNatAdj(g, c?.nation), media, AnMedia: art(media, true),
  });
  const r = cmBddReply(Number(q.own) === 1, Number(q.s13) | 0, Number(q.age) | 0, Number(q.pm) > 0);
  return r ? `${body}\n\n${t(`cmbp.${r}`, { mgr: String(q.mgr ?? ''), playerLast: last, playerLastS: possessive(lang, last) })}` : body;
}

// ── NewsItem 0xbdd type 0x2f (0x749b63) og 0x31 (0x745ed9) – tabellen 0x74ad2c; klubben = plads 4, derefter svaret 0x749d35 (som 0x2b) ──
/** brødtekstens streng: 0x2f varianten 0 → a3b378, ellers a3b48c. 0x31 varianten 0/1: stjernen (plads 0x17) > −1 og hans klub (0x1f) > −1 →
 *  a41f78/a42268 (klub, job, navn); stjernen > −1 og (plads 4 + stjernen + staff-id) % 11 < 6 → a41e78/a42158 (tidligere landsholdsstjerne);
 *  ellers a41d94/a42084; andre varianter a42384. Kørt af i unicorn (tests/fixtures/cm-bdd2f31-744f80.json) */
export function cmBdd2f31Pick(t: number, v: number, star: number, sc: number, c4: number, s0: number): string {
  if (t === 0x2f) return v === 0 ? 'a3b378' : 'a3b48c';
  if (v !== 0 && v !== 1) return 'a42384';
  const k = star <= -1 ? 2 : sc > -1 ? 0 : (c4 + star + s0) % 11 < 6 ? 1 : 2;
  return (v === 0 ? ['a41f78', 'a41e78', 'a41d94'] : ['a42268', 'a42158', 'a42084'])[k];
}

/** brødteksten for type 0x2f/0x31 + svaret. Spillertypen: 0x2f og 0x31 variant 0 kalder 0x5465a0 (beskrivelsen, ellers positionsordet) */
function cmBdd2f31Body(g: GameState, n: NewsItem): string {
  const { q, lang, clubNm, pos } = bddCommon(g, n);
  const tp = Number(q.t), v = Number(q.v) | 0, s0 = Number(q.s0) | 0, F = Number(q.F) | 0;
  const key = cmBdd2f31Pick(tp, v, Number(q.st17 ?? -1) | 0, Number(q.s1f ?? -1) | 0, Number(q.c4) | 0, s0);
  const d = tp === 0x2f || v === 0 ? cmPlayerDesc(s0, Number(q.m), F, Number(q.a18), Number(q.b22)) : '';
  const ptype = d ? t(`cmbw.${d}`) : pos;
  const player = String(q.player ?? ''), last = String(q.playerLast ?? player);
  const sc = Number(q.sc), sj = Number(q.sj), job = t(`cmret.jl.${sj}`);
  const steam = g.clubs[sc]?.short || g.clubs[sc]?.name || '';
  const body = t(`cmbb.${key}`, {
    club: clubNm, clubS: possessive(lang, clubNm), player, playerS: possessive(lang, player), playerLast: last, playerLastS: possessive(lang, last),
    ptype, ptypeS: possessive(lang, ptype), star: String(q.star ?? ''), snat: natName(g.nations[Number(q.snat)]?.name ?? ''), steam,
    sjob: job === `cmret.jl.${sj}` ? '' : job,
  });
  const r = cmBddReply(Number(q.own) === 1, Number(q.s13) | 0, Number(q.age) | 0, Number(q.pm) > 0);
  return r ? `${body}\n\n${t(`cmbp.${r}`, { mgr: String(q.mgr ?? ''), playerLast: last, playerLastS: possessive(lang, last) })}` : body;
}

// ── NewsItem 0xbdd type 0x34 (spilleren stråler ved en slutrunde, 0x744f80 → 0x746bd1–0x7483d2, tabellen 0x74ad2c[0xb]) ──
// Plads 0x11 ≠ 0 → 0x7e4fa0 læser kampens post fra 0x12–0x1c (0x12/0x13 dato, 0x14 turneringen, 0x15/0x16 etape/runde, 0x17 banen, 0x18/0x19
// holdene, 0x1a/0x1b målene som byte: egne/modstanderens), derefter 0x1d klubben (> −1), 0x1e skiftet, 0x1f/0x20 skiftedatoen, 0x21 interessen,
// 0x22 den tidligere stjerne, 0x28 straffesparkene (1–4). Plads 8 = varianten (0, 1, 2, ellers standardgrenen). Strengvalget er kørt af i
// unicorn (hele exe'en på k-2001-10-13, base34.json: 720 brødtekst- og 81 overskriftskald – alle lig modellen) – tests/cmMediaNews.test.ts.

/** 0x748354/0x747567/0x7478f9/0x747d8a: straffesparkskonkurrencen (plads 0x28) efter uafgjort/nederlag */
const PEN34: Record<number, string> = { 1: 'a21e0c', 2: 'a21684', 3: 'a21dc0', 4: 'a21d74' };

/** 0x744f80's fælles del 0x745332–0x74539c (alle 0xbdd-typer, før tabellen 0x74ad2c): uden skifte og interesse skjules spillerens klub, når
 *  staff-id % 4 ≠ 0 og klubbens land er menneskets – hans klubs land (+0x39 → +0x53), eller uden klub hans nationalitet (+0x1a, 0x745386).
 *  Kørt af i unicorn for 0x33 og 0x34 (tests/fixtures/cm-bdd33-744f80.json, cm-bdd34-744f80.json "hide") */
export const cmBddHideClub = (sign: number, it: number, s0: number, clubLocal: boolean): boolean => !sign && it === 0 && s0 % 4 !== 0 && clubLocal;

/** brødteksten for type 0x34: strengene i rækkefølge (den anden og straffesparkene lægges efter den første) */
export function cmBdd34Pick(v: number, own: number, opp: number, club: number, sign: number, int: number, pen: number): string[] {
  const win = own > opp, c = club > -1, pn = PEN34[pen] ? [PEN34[pen]] : [];
  if (v === 0) {
    if (win) return c ? ['a3eb20', sign ? 'a3ea64' : int ? 'a3e980' : 'a3e8c8'] : ['a3e77c'];
    return [...(c ? ['a3e6b4', sign ? 'a3e5f4' : int ? 'a3e54c' : 'a3e8c8'] : ['a3e400']), ...pn];
  }
  if (v === 1) {
    if (win) return [c ? (sign ? 'a3f5f8' : int ? 'a3f420' : 'a3f2d0') : 'a3f1a4'];
    return [c ? (sign ? 'a3f050' : int ? 'a3ee64' : 'a3ed14') : 'a3ebe4', ...pn];
  }
  if (v === 2) {
    if (win) return [c ? (sign ? 'a3fd7c' : 'a3fc3c') : 'a3fb20'];
    return [c ? (sign ? 'a3f9a8' : 'a3f868') : 'a3f74c', ...pn];
  }
  if (win) return ['a40290', ...(c ? [sign ? 'a40214' : int ? 'a40168' : 'a400e8'] : [])];
  return ['a3ff94', ...(c ? [sign ? 'a40214' : int ? 'a3fef0' : 'a400e8'] : []), ...pn];
}

/** 0x7456ad: plads 0x22 ≤ −1 → (variant + staff-id) % 4 – Charlton, Maradona, Pelé, ellers (også negativ) Cruyff */
export const cmBdd34Star = (v: number, s0: number): string => ['a434f0', 'a43500', 'a43510'][(v + s0) % 4] ?? 'a43518';

/** 0x54bef0(…, 0xff): "Saturday 10th February" (ugedag, dag og måned – uden år) */
export function cmDayMonth(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`), loc = t('cl.locale');
  if (!loc.startsWith('en')) return d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  const n = d.getUTCDate(), suf = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th';
  return `${d.toLocaleDateString(loc, { weekday: 'long', timeZone: 'UTC' })} ${n}${suf} ${d.toLocaleDateString(loc, { month: 'long', timeZone: 'UTC' })}`;
}

/** 0x54ba20(…, 0xff): "Wednesday 31st October 2001" (ugedag, dag, måned og år – lodtrækningens nyhed 0x14) */
export function cmFullDate(iso: string): string {
  const loc = t('cl.locale');
  if (!loc.startsWith('en')) return new Date(`${iso}T12:00:00Z`).toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return `${cmDayMonth(iso)} ${iso.slice(0, 4)}`;
}

/** et hold i 0x34-nyheden: spillets klub (id ≥ 0) eller landsholdet (nat: nationens navn) – kort (+0x38) eller langt (+4) navn */
function team34(g: GameState, id: unknown, nat: unknown, long: boolean): string {
  if (typeof nat === 'string' && nat) return natName(nat);
  const c = g.clubs[Number(id)];
  return (long ? c?.name || c?.short : c?.short || c?.name) ?? '';
}

/** brødteksten for type 0x34 */
export function cmBdd34Body(g: GameState, n: NewsItem): string {
  const q = n.params ?? {}, lang = getLang();
  const s0 = Number(q.s0) | 0, v = Number(q.v) | 0, F = Number(q.F) | 0, m = Number(q.m) | 0;
  const sg = Number(q.sg) | 0, it = Number(q.it) | 0, mine = g.userClub ? g.clubs[g.userClub]?.nation : g.manager?.nation;
  const clubLocal = mine !== undefined && mine === g.clubs[Number(q.cl)]?.nation;
  const keys = cmBdd34Pick(v, Number(q.g0) | 0, Number(q.g1) | 0, Number(q.hc) && !cmBddHideClub(sg, it, s0, clubLocal) ? 0 : -1, sg, it, Number(q.pen) | 0);
  // 0x746c7b: 0x5465a0 skriver altid (beskrivelsen, ellers står positionsordet/'player-manager' fra 0x745404)
  const d = cmPlayerDesc(s0, m, F, Number(q.a18), Number(q.b22));
  const ptype = d ? t(`cmbw.${d}`) : Number(q.pm) === 2 ? t('cmbw.a242e0') : positionWord(m);
  const nat = team34(g, q.club, q.cnat, false), club = team34(g, q.cl, q.clnat, false), opp = team34(g, q.opp, q.onat, true);
  const player = String(q.player ?? ''), last = String(q.playerLast ?? player);
  const fix = cmFixtureNameInText(cmFixtureName(q.comp === undefined ? undefined : String(q.comp), Number(q.st) | 0, Number(q.rd) | 0, 1, compName));
  const cn = g.clubs[Number(q.cl)]?.nation;
  const star = typeof q.star === 'string' ? q.star : t(`cmbw.${cmBdd34Star(v, s0)}`);
  const P = {
    player, playerLast: last, playerLastS: possessive(lang, last), nat, natS: possessive(lang, nat), club, clubS: possessive(lang, club), opp,
    score: `${Math.max(Number(q.g0) | 0, Number(q.g1) | 0)}-${Math.min(Number(q.g0) | 0, Number(q.g1) | 0)}`, fix,
    ptype, Ptype: ptype.charAt(0).toUpperCase() + ptype.slice(1), ptypeS: possessive(lang, ptype),
    cnat: natName(g.nations[cn ?? -1]?.name ?? ''), date: typeof q.date === 'string' ? cmDayMonth(q.date) : '', star,
  };
  return keys.map((k) => t(`cmbb.${k}`, P)).join('');
}

// ── NewsItem 0xbdd type 0x33 (landsholdsspilleren før en slutrunde, 0x744f80 → 0x7483d2–0x74948e, tabellen 0x74ad2c[0xa]) ──
// Ingen 0x11-forskydning: 0x12 klubben, 0x13 skiftet (0x14/0x15 datoen), 0x16 interessen, 0x17 den tidligere stjerne, 0x1b/0x1c værterne, 0x1f stjernens
// klub (job 0x1e), 0x20 medietypen. Plads 8 = varianten: 0 medierne, 1 "has predicted", 2 "has tipped", ellers "is being tipped". Strengvalget er kørt
// af i unicorn (hele exe'en på k-2001-10-13, base33 = Brasiliens spiller 8248, menneskets Everton/England: 2472 brødtekst- og 56 overskriftskald – alle
// lig modellen) – tests/cmMediaNews.test.ts.

/** brødtekstens strenge: own = landsholdets land, h1/h2 værterne (−1 ingen), star 0x17, sj = stjernens klub > −1, club 0x12, sign 0x13, it 0x16,
 *  s0 staff-id, local = menneskets (klubs) land er landsholdets ([esp+0x20] 0x7453d1), clubLocal = menneskets (klubs) land er spillerklubbens */
export function cmBdd33Pick(v: number, own: number, h1: number, h2: number, star: number, sj: boolean, club: number, sign: number, it: number, s0: number,
  local: boolean, clubLocal: boolean): string[] {
  const home = h1 === own || h2 === own, two = h1 > -1 && h2 > -1;
  const k = v === 0 ? (home ? (local ? 'a3c97c' : 'a3ca9c') : two ? (local ? 'a3ce7c' : 'a3cfdc') : local ? 'a3cbe4' : 'a3cd1c')
    : v === 1 ? (home ? (sj ? 'a3d25c' : 'a3d164') : two ? (sj ? 'a3d6d8' : 'a3d5a4') : sj ? 'a3d47c' : 'a3d370')
    : v === 2 ? (star === -1 ? 'a3e034' : home ? (sj ? 'a3d970' : 'a3d828') : two ? (sj ? 'a3dec0' : 'a3dd50') : sj ? 'a3dc04' : 'a3dabc')
    : home ? 'a3e120' : two ? 'a3e2e8' : 'a3e1f8';
  // 0x74932c: skiftet → a3c860, ellers plads 0x17 % 3 ≠ 0 → a3c8f0
  const cl = cmBddHideClub(sign, it, s0, clubLocal) ? -1 : club;
  return cl > -1 ? [k, ...(sign ? ['a3c860'] : star % 3 !== 0 ? ['a3c8f0'] : [])] : [k];
}

/** brødteksten for type 0x33 */
export function cmBdd33Body(g: GameState, n: NewsItem): string {
  const q = n.params ?? {}, lang = getLang();
  const s0 = Number(q.s0) | 0, v = Number(q.v) | 0, F = Number(q.F) | 0, m = Number(q.m) | 0, nat = Number(q.nat), club = Number(q.club);
  const mine = g.userClub ? g.clubs[g.userClub]?.nation : g.manager?.nation;
  const local = mine !== undefined && mine === nat, clubLocal = mine !== undefined && mine === g.clubs[club]?.nation;
  const star17 = Number(q.st17) | 0, sc = Number(q.sc), sj = Number(q.sj);
  const keys = cmBdd33Pick(v, nat, Number(q.h1), Number(q.h2), star17, sc > -1, club > 0 ? club : -1, Number(q.sg) | 0, Number(q.it) | 0, s0, local, clubLocal);
  const d = cmPlayerDesc(s0, m, F, Number(q.a18), Number(q.b22));
  const ptype = d ? t(`cmbw.${d}`) : Number(q.pm) === 2 ? t('cmbw.a242e0') : positionWord(m);
  const natNm = natName(g.nations[nat]?.name ?? ''), player = String(q.player ?? ''), last = String(q.playerLast ?? player);
  const host = (h: unknown) => natName(g.nations[Number(h)]?.name ?? '');
  const cn = (id: number) => g.clubs[id]?.short || g.clubs[id]?.name || '';
  const media = cmMediaTypeName(g, Number(q.mk), -1, local, q.mname === undefined ? undefined : String(q.mname), nat);
  const job = t(`cmret.jl.${sj}`);
  const P = {
    natAdj: cmNatAdj(g, nat), ptype, Ptype: ptype.charAt(0).toUpperCase() + ptype.slice(1), player, playerLast: last, comp: compName(String(q.compS ?? '')),
    host1: host(q.h1), host2: host(q.h2), star: typeof q.star === 'string' ? q.star : t(`cmbw.${cmBdd34Star(v, s0)}`),
    nat: natNm, natS: possessive(lang, natNm), snat: natName(g.nations[Number(q.snat)]?.name ?? ''), sclub: cn(sc), sjob: job === `cmret.jl.${sj}` ? '' : job,
    AnMedia: art(media, true), club: cn(club), date: typeof q.date === 'string' ? cmDayMonth(q.date) : '',
  };
  return keys.map((k) => t(`cmbb.${k}`, P)).join('');
}

// ── NewsItem 0xbe5 (0x75b6e0, stjernekøbet) / 0xbe4 (0x75cfc0, salget) fra 0x758200 – visningsteksterne 0x75b9c0 (0x781ea6) / 0x75d210 (0x781e80) ──
// Kørt af i unicorn (memu.py på k-2001-10-13; art × variant × stor klub × lokal/udenlandsk). 0xbe5 (0x75bea5): art 1 → klubbens +0x80 > 7250
// a58b9c, ellers variant 0 a588cc / ≠ 0 a58a78; art 2 → stor: variant 0 a58fe4 / ≠ 0 a59144, ellers 0 a58d0c / ≠ 0 a58df0. Medietypen (kun
// a588cc) som 0x72d270 (lokal = seerens land; listens navn, plads 7). 0xbe4 (0x75d705): variant 0 a59e14, 1 a59f70, 2 a5a080, ellers a5a1ec;
// GL = sælgeren (+4 navnet, +0x38 kortnavnet), NY = køberen.
export function cmSaleBody(g: GameState, n: NewsItem): string {
  const q = n.params ?? {}, lang = getLang();
  const nm = (id: unknown) => { const c = g.clubs[Number(id)]; return [c?.name || c?.short || '', c?.short || c?.name || '', c?.stadium ?? ''] as const; };
  const player = String(q.player ?? ''), tName = String(q.tName ?? ''), mgr = String(q.mgr ?? ''), v = Number(q.v) | 0;
  if (Number(q.w) === 0xbe5) {
    const club = Number(q.club), [full, short, stadium] = nm(club), big = Number(q.big) === 1, kind = Number(q.kind);
    const key = kind === 2 ? (big ? (v ? 'a59144' : 'a58fe4') : v ? 'a58df0' : 'a58d0c') : big ? 'a58b9c' : v ? 'a58a78' : 'a588cc';
    const media = cmMediaTypeName(g, Number(q.mk), club, cmMediaLocal(g, club), q.mname === undefined ? undefined : String(q.mname));
    return t(`cmbe.${key}`, { club: full, clubS: possessive(lang, full), clubShort: short, clubShortS: possessive(lang, short), stadium,
      player, tName, mgr, pos: positionWord(Number(q.pm)), AnMedia: art(media, true) });
  }
  const [sell, sellShort] = nm(q.sell), [buy, buyShort] = nm(q.buy);
  const key = v === 0 ? 'a59e14' : v === 1 ? 'a59f70' : v === 2 ? 'a5a080' : 'a5a1ec';
  const mgrLast = String(q.mgrLast ?? mgr);
  return t(`cmbe.${key}`, { sell, sellShort, buy, buyS: possessive(lang, buy), buyShort, player, tName, mgr, mgrS: possessive(lang, mgr),
    mgrLast, mgrLastS: possessive(lang, mgrLast) });
}
