// Originalens forhold mellem personer og klubber (cm0102.exe 3.9.68, afkodet 12/11-2026 – noten ~/cm0102-engine/notes/relations.md):
//
//   staff+0x65 (præferenceposten, én pr. person):  +4/+8/+0xc   klubber   (0x547d60 – "yndlingsklubber"; databasens første tripel)
//                                                  +0x10..+0x18 klubber   (0x547d30 – "uvenklubber")
//                                                  +0x1c..+0x24 personer  (0x547810 – yndlingspersoner)
//                                                  +0x28..+0x30 personer  (0x547840 – uvenner)
//   club +0x9b/+0x9f/+0xa3 personer (0x547790)  og  +0xa7/+0xab/+0xaf personer (0x5477d0)
//
// Startværdierne er databasens: staff.dat +97..+144 (originaludgavens 157-bytes post) og club.dat +155..+178 – personer/klubber, der ikke er
// indlæst, bliver 0 på deres plads (kontrolleret mod oraklet: kampsporets RP-linjer ls20 = databasens præferencer for de indlæste, 148/180
// spillere plads for plads; resten har en person uden for spillet eller én af spillets hændelser). Skriverne i spillet:
//   game_update_squad_relationships 0x5d6d10 (dagligt fra 0x5cccd0, efter 0x5ce2d0/0x5ce0b0 – IKKE i forkørslen 0x5cc850): 10 forsøg pr. dag
//     (en tilfældig klub, to tilfældige af dens 50 pladser; rand(Professionalism) = 0 → uven fjernes / rand(3) = 0 ny uven / rand(3) = 0 ny
//     yndling / ellers yndlingen fjernes); dag i året % 50 = 0: trunc(klubber/100) klubber gennem 0x5d7190, ellers personløkken 0x5d6f15;
//   udviklingsblokken i 0x5ce2d0 (cmDevelop.ts): personligheden 0x5d3b43 (Loyalty 20 → 0x547d90, Loyalty 1 → 0x547f50) og falmningen 0x547f90;
//   0x867700 (kontraktens klage sættes, cmPlayerData.ts cmFlagSet): managerens uven 0x547af0 (0x867835–0x867915);
// Ikke porteret (systemer, spillet ikke har, eller som er de andre porteringers): formanden (club +0xbf – findes ikke hos os: 0x5cf1fe,
// 0x867918, 0x8c9a3e), mediehistorierne (0x72c1f0, 0x735870, 0x736c00, 0x741020, 0x744240, 0x755340, 0x75a340), skadernes nyheder 0x630ee0,
// bøderne 0x5a5980, transfers 0x842320/0x8c1290/0x8c18c0, AWOL 0x419840, tvister 0x569ed0/0x56a100, kontrakterne 0x4ce4e0 og 0x5ce2d0's
// kontraktgrene 0x5d1a47/0x5d1e45 (managerens/klubbens uven ved klager), kampens hændelser 0x6b74a0/0x6b79a0, regens 0x7abac0,
// Staff_Records 0x86dc30 og 0x7a3a10/0x7a6f10/0x69ba50/0x444930/0x448760/0x4e06e0. Primitiverne nedenfor er alle porteret, så de kan kobles på.
//
// Den originale database i ægte tilstand og nye 2026/27-spil i ægte tilstand (cmMediaOn). Tilfældighederne trækkes af egne talrækker (cmRand) – spillets rng røres ikke.
import type { Club, GameState, Player, Staff } from './types';
import { ATTRS } from './attributes';
import { cmLogic, cmMediaOn, cmRand, setRelFlagHook } from './cmPlayerData';
import { ageCm } from './dates';
import { asOwner, isHumanClub } from './humans';
import { addNews } from './state';

export type Person = Player | Staff;
const s8 = (v: number) => (v << 24) >> 24;
const dayNum = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);
const doyOf = (iso: string) => { const d = new Date(`${iso}T00:00:00Z`), y = d.getUTCFullYear(); return Math.round((d.getTime() - Date.UTC(y, 0, 1)) / 86400000); };

/** pladserne i præferenceposten (Player.cmRel/Staff.cmRel): +4, +0x10, +0x1c, +0x28 */
export const FAV_CLUB = 0, DIS_CLUB = 3, FAV_PERSON = 6, DIS_PERSON = 9;

const isPlayer = (s: Person): s is Player => 'pos' in s;
/** personens nøgle (hukommelsens peger): databasens person-id – stab uden for databasen får en nøgle uden for id-rummet */
export function personKey(s: Person | null | undefined): number {
  if (!s) return 0;
  if (isPlayer(s)) return s.id;
  return s.cmId ?? 1_000_000_000 + s.id;
}
/** staffpostens skjulte egenskab (+0x56 Adaptability … +0x5d Temperament) som byte */
const HID = ['adaptability', 'ambition', 'determination', 'loyalty', 'pressure', 'professionalism', 'sportsmanship', 'temperament'] as const;
export function hidOf(s: Person, k: (typeof HID)[number]): number {
  if (isPlayer(s)) return s8(Math.round(s.attrs[ATTRS.indexOf(k as never)] || 10));
  return s8(s.cmHid?.[HID.indexOf(k)] ?? 10);
}
/** præferenceposten (oprettes ved første skrivning – alle databasens personer har en i originalen) */
const blk = (s: Person): number[] => (s.cmRel ??= Array(12).fill(0));
const has3 = (b: number[] | undefined, at: number, x: number) => !!b && !!x && (b[at] === x || b[at + 1] === x || b[at + 2] === x);
/** (hastighed) has3 på en allerede hentet præferencepost (Person.cmRel) – favoursClub/dislikesClub uden personobjektet */
export const relHas = has3;

// ---------------------------------------------------------------- læserne

/** 0x547810(t, o): o's yndlingspersoner (+0x1c..+0x24) rummer t */
export const favoursPerson = (o: Person | null | undefined, t: number) => !!o && has3(o.cmRel, FAV_PERSON, t);
/** 0x547840(t, o): o's uvenner (+0x28..+0x30) rummer t */
export const dislikesPerson = (o: Person | null | undefined, t: number) => !!o && has3(o.cmRel, DIS_PERSON, t);
/** 0x547d60(o, klub): +4..+0xc rummer klubben */
export const favoursClub = (o: Person | null | undefined, club: number) => !!o && has3(o.cmRel, FAV_CLUB, club);
/** 0x547d30(o, klub): +0x10..+0x18 rummer klubben */
export const dislikesClub = (o: Person | null | undefined, club: number) => !!o && has3(o.cmRel, DIS_CLUB, club);
/** 0x547790(t, klub): club +0x9b/+0x9f/+0xa3 rummer t */
export const clubFavours = (c: Club | null | undefined, t: number) => !!c && has3(c.cmPrefs, 0, t);
/** 0x5477d0(t, klub): club +0xa7/+0xab/+0xaf rummer t */
export const clubDislikes = (c: Club | null | undefined, t: number) => !!c && has3(c.cmPrefs, 3, t);

// ---------------------------------------------------------------- skriverne (0x547870–0x548082)

/** fælles mønster for 0x547a10/0x547af0/0x547d90/0x547e70/0x547870/0x547940: findes x i "add"-tripellen → intet; i "mod"-tripellen → den første
 *  plads ryddes; ellers den første tomme plads i "add"-tripellen; alle optaget og flag → rand(3) vælger pladsen (0/1/2) */
function addTo(b: number[], add: number, mod: number, x: number, flag: boolean, rand: (n: number) => number): void {
  if (b[add] === x || b[add + 1] === x || b[add + 2] === x) return;
  for (let k = 0; k < 3; k++) if (b[mod + k] === x) { b[mod + k] = 0; return; }
  for (let k = 0; k < 3; k++) if (!b[add + k]) { b[add + k] = x; return; }
  if (!flag) return;
  const r = rand(3);
  if (r >= 0 && r <= 2) b[add + r] = x;
}
/** første plads med x ryddes (0x547c10/0x547c50/0x547bd0/0x547f50) */
function clear3(b: number[] | undefined, at: number, x: number): void {
  if (!b || !x) return;
  for (let k = 0; k < 3; k++) if (b[at + k] === x) { b[at + k] = 0; return; }
}

/** 0x547a10(o, t, flag): o får t som yndling (en uven t fjernes i stedet) */
export function addFavPerson(o: Person | null | undefined, t: number, flag: boolean, rand: (n: number) => number): void {
  if (!o || !t) return;
  addTo(blk(o), FAV_PERSON, DIS_PERSON, t, flag, rand);
}
/** 0x547af0(o, t, flag): o får t som uven (en yndling t fjernes i stedet); ikke sig selv */
export function addDisPerson(o: Person | null | undefined, t: number, flag: boolean, rand: (n: number) => number): void {
  if (!o || !t || personKey(o) === t) return;
  addTo(blk(o), DIS_PERSON, FAV_PERSON, t, flag, rand);
}
/** 0x547c10(o, t) */
export const removeFavPerson = (o: Person | null | undefined, t: number) => { if (o) clear3(o.cmRel, FAV_PERSON, t); };
/** 0x547c50(o, t) */
export const removeDisPerson = (o: Person | null | undefined, t: number) => { if (o) clear3(o.cmRel, DIS_PERSON, t); };
/** 0x547d90(o, klub, flag): klubben ind i +4..+0xc (fra +0x10.. fjernes den i stedet) – intet, hvis klubben har o i +0x9b.. */
export function addFavClub(g: GameState, o: Person | null | undefined, club: number, flag: boolean, rand: (n: number) => number): void {
  if (!o || !club || clubFavours(g.clubs[club], personKey(o))) return;
  addTo(blk(o), FAV_CLUB, DIS_CLUB, club, flag, rand);
}
/** 0x547e70(o, klub, flag): klubben ind i +0x10..+0x18 (fra +4.. fjernes den i stedet) – intet, hvis klubben har o i +0xa7.. */
export function addDisClub(g: GameState, o: Person | null | undefined, club: number, flag: boolean, rand: (n: number) => number): void {
  if (!o || !club || clubDislikes(g.clubs[club], personKey(o))) return;
  addTo(blk(o), DIS_CLUB, FAV_CLUB, club, flag, rand);
}
/** 0x547f50(o, klub) */
export const removeFavClub = (o: Person | null | undefined, club: number) => { if (o) clear3(o.cmRel, FAV_CLUB, club); };
/** 0x547870(klub, t, flag): t ind i club +0x9b.. (fra +0xa7.. fjernes han i stedet) */
export function clubAddFav(c: Club | null | undefined, t: number, flag: boolean, rand: (n: number) => number): void {
  if (!c || !t) return;
  addTo(c.cmPrefs ??= Array(6).fill(0), 0, 3, t, flag, rand);
}
/** 0x547940(klub, t, flag): t ind i club +0xa7.. (fra +0x9b.. fjernes han i stedet) */
export function clubAddDis(c: Club | null | undefined, t: number, flag: boolean, rand: (n: number) => number): void {
  if (!c || !t) return;
  addTo(c.cmPrefs ??= Array(6).fill(0), 3, 0, t, flag, rand);
}
/** formanden (club +0xbf): databasens staff-id g.cmChairId[klub] (nye spil fra v0.48.133 – ældre spil uden det: null, som før). Med stabens
 *  hukommelse (cmStaffMem) kun, når han er indlæst (cmExtra-personen med samme cmId – ellers er +0xbf NULL); s = personen (+0x56..+0x5d) eller
 *  null uden stabens hukommelse. Hans præferencepost +0x65 er g.cmChairPrefs[klub] (databasens id'er; den, 0x587600/§15 læser). */
const chairIdx = new WeakMap<GameState, Map<number, Staff>>();
export function chairOf(g: GameState, club: number): { id: number; s: Staff | null } | null {
  const id = g.cmChairId?.[club];
  if (!id) return null;
  let m = chairIdx.get(g);
  if (!m) {
    m = new Map();
    for (const s of Object.values(g.staff)) if (s.cmExtra && s.cmId !== undefined) m.set(s.cmId, s);
    chairIdx.set(g, m);
  }
  const s = m.get(id) ?? null;
  if (g.cmStaffMem && !s) return null;
  return { id, s };
}
/** 0x547810(t, formand) / 0x547840(t, formand): formandens yndlinge +0x1c.. / uvenner +0x28.. rummer t */
export const chairFavours = (g: GameState, club: number, t: number) => !!chairOf(g, club) && has3(g.cmChairPrefs?.[club], FAV_PERSON, t);
export const chairDislikes = (g: GameState, club: number, t: number) => !!chairOf(g, club) && has3(g.cmChairPrefs?.[club], DIS_PERSON, t);
/** 0x547af0(formand, t, flag): formanden får t som uven (en yndling t fjernes i stedet); ikke sig selv. Posten oprettes ved første skrivning
 *  (alle databasens personer har en i originalen) */
export function chairAddDis(g: GameState, club: number, t: number, flag: boolean, rand: (n: number) => number): void {
  const ch = chairOf(g, club);
  if (!ch || !t || ch.id === t) return;
  addTo((g.cmChairPrefs ??= {})[club] ??= Array(12).fill(0), DIS_PERSON, FAV_PERSON, t, flag, rand);
}
/** 0x547a10(formand, t, flag): formanden får t som yndling (en uven t fjernes i stedet) – 0x7acf11 (regens) */
export function chairAddFav(g: GameState, club: number, t: number, flag: boolean, rand: (n: number) => number): void {
  if (!chairOf(g, club) || !t) return;
  addTo((g.cmChairPrefs ??= {})[club] ??= Array(12).fill(0), FAV_PERSON, DIS_PERSON, t, flag, rand);
}
/** 0x547bd0(klub, t) */
export const clubRemoveFav = (c: Club | null | undefined, t: number) => { if (c) clear3(c.cmPrefs, 0, t); };

/** 0x7abac0 genbruger den pensioneredes staff-plads: pegerne TIL pladsen (club +0x9b..+0xaf, formændenes og – med persons – alle personers
 *  +0x1c..+0x30) røres ikke og peger bagefter på regen'en. Hos os er nøglen Player.id, så de flyttes fra den pensioneredes nøgle til regen'ens
 *  (skygge scripts/regen-shadow.ts REFS=1, ph-7abac0-keep-snap 82-2002: 1/1 bevaret; ingen ryddes ved pensioneringen 0x7a59e0 eller i 0x7abac0) */
export function movePersonRefs(g: GameState, mv: Map<number, number>, persons: boolean): void {
  if (!mv.size) return;
  const re = (b: number[] | undefined, from: number) => { if (b) for (let k = from; k < b.length; k++) { const t = b[k] && mv.get(b[k]); if (t) b[k] = t; } };
  for (const c of Object.values(g.clubs)) re(c.cmPrefs, 0);
  if (g.cmChairPrefs) for (const b of Object.values(g.cmChairPrefs)) re(b, FAV_PERSON);
  if (!persons) return;
  for (const p of Object.values(g.players)) re(p.cmRel, FAV_PERSON);
  for (const s of Object.values(g.staff)) re(s.cmRel, FAV_PERSON);
}

/** 0x547f90(o): falmningen (udviklingsblokkens slutning 0x5d5778): hver yndling med rand(Loyalty + 15) = 0, hver uven med
 *  rand(35 − Temperament) = 0 forsvinder */
export function fadeRelations(o: Person, rand: (n: number) => number): void {
  const b = o.cmRel;
  if (!b) return;
  for (let k = FAV_PERSON; k < FAV_PERSON + 3; k++) if (b[k] && rand(hidOf(o, 'loyalty') + 0xf) === 0) b[k] = 0;
  for (let k = DIS_PERSON; k < DIS_PERSON + 3; k++) if (b[k] && rand(0x23 - hidOf(o, 'temperament')) === 0) b[k] = 0;
}

// ---------------------------------------------------------------- nyt spil

/** de indlæste personer pr. databasens id (spillere, databasens stab og de øvrige ikke-spillere i hukommelsen) */
export function personIndex(g: GameState): Map<number, Person> {
  const m = new Map<number, Person>();
  for (const p of Object.values(g.players)) if (!p.regen) m.set(p.id, p);
  for (const s of Object.values(g.staff)) if (s.cmId !== undefined && !s.cmExtra) m.set(s.cmId, s);
  // de øvrige ikke-spillere i hukommelsen (cmExtra – Staff Search) har også deres præferencepost (0x524d70/0x5267c0)
  for (const s of Object.values(g.staff)) if (s.cmId !== undefined && s.cmExtra && !m.has(s.cmId)) m.set(s.cmId, s);
  return m;
}

/** Spilstarten: præferenceposterne og klubbernes personer fra databasen; et id, der ikke er indlæst (personen eller klubben findes ikke i
 *  spillet), bliver 0 på sin plads (originalens indlæsning slår id'et op i hukommelsens tabel) */
export function cmRelNewGame(g: GameState, prefs: Record<number, number[]> | undefined, clubPrefs: Record<number, number[]> | undefined): void {
  // databasens præferencer gælder også 2026/27 i ægte tilstand (cmLogic – gittermotorens kampforhold); den daglige 0x5d6d10 er 2001-verdenens
  if (!cmLogic(g) || !prefs) return;
  const persons = personIndex(g);
  const club = (id: number) => (id && g.clubs[id] ? id : 0);
  const person = (id: number) => (id && persons.has(id) ? id : 0);
  for (const [k, v] of Object.entries(prefs)) {
    const o = persons.get(Number(k));
    if (!o) continue;
    const b = [...v.slice(0, 6).map(club), ...v.slice(6, 12).map(person)];
    if (b.some(Boolean)) o.cmRel = b;
  }
  for (const [k, v] of Object.entries(clubPrefs ?? {})) {
    const c = g.clubs[Number(k)];
    if (!c) continue;
    const b = v.map(person);
    if (b.some(Boolean)) c.cmPrefs = b;
  }
}

// ---------------------------------------------------------------- den daglige 0x5d6d10

/** klubbens 50 pladser (club +0xd7) – spillets trup i spillets rækkefølge, tomme pladser derefter */
type SquadOf = (club: number) => Player[];

/** 0x5d7190(klub): for hver spiller med kontrakt i klubben og en præferencepost – den første holdkammerat på pladserne, han ikke kan lide; er
 *  (dag % 14) + staff-id = 0 (sic: kun person 0 på hver 14. dag) → nyheden 0x587c60(spiller, holdkammerat, 2) og kontraktklagen 0x2000 (manageren
 *  +0xcf), 0x1000 (assistenten +0xd3) eller 0x800 (en anden) via 0x867700 */
function squadFallouts(club: number, squadOf: SquadOf, doy: number, rand: (n: number) => number, onFlag: (p: Player, flag: number) => void): void {
  const sq = squadOf(club).slice(0, 50);
  for (const p of sq) {
    if (!p.contract || p.club !== club || !p.cmRel) continue;
    const mate = sq.find((m) => m !== p && dislikesPerson(p, m.id));
    if (!mate) continue;
    if ((doy % 14) + p.id !== 0) continue;
    falloutNews(p, mate, rand);                                                // spillerne er aldrig klubbens manager/assistent (Staff) → art 2
    onFlag(p, 0x800);
  }
}

// ---------------------------------------------------------------- forholdsfasens nyheder (0x587c60 / 0x5888a0)

const fullName = (p: Player) => `${p.first} ${p.last}`.trim();                 // 0x53e140 art 1
const lastName = (p: Player) => p.last || fullName(p);                          // 0x53e140 art 5
const attrB = (p: Player, k: (typeof ATTRS)[number]) => s8(Math.round(p.attrs[ATTRS.indexOf(k)] || 10));
/** 0x587c60's brødtekster (0x587e90, art 2) efter plads 9 */
export const FALLOUT_BODY = ['cmrel.9c5a3c', 'cmrel.9c59a4', 'cmrel.9c592c', 'cmrel.9c58a8', 'cmrel.9c5800', 'cmrel.9c577c'] as const;

/** 0x587c60(a, b, art 2): NewsItem 0xbc7 til a's klub (0x7861e0 – kun en menneskelig manager: a +0x39 → 0x7875e0; uden menneske intet, heller
 *  ingen tilfældige tal). Plads 9 (art 2, 0x587e04): a's Professionalism (+0x5b) > 15 → b's Professionalism < 5: 0; b's spillerpost +0x44
 *  (Work Rate) < 5: 1; +0x3f (Teamwork) < 5: 2; ellers rand(3) + 3 (spillets tal, 0x90cfc0). Art 0/1 (b er manager/assistent) findes ikke hos
 *  os. Teksten 0x587e90: overskriften plads 9 = 1–3 "{a} voices concern" (0x9c54b8), ellers "Dressing room unrest reported" (0x9c54ec);
 *  brødteksten efter plads 9 (FALLOUT_BODY). */
export function falloutNews(a: Player, b: Player, rand: (n: number) => number): void {
  if (!a.club || !isHumanClub(a.club)) return;
  let s9: number;
  if (hidOf(a, 'professionalism') > 15) {
    if (hidOf(b, 'professionalism') < 5) s9 = 0;
    else if (attrB(b, 'workRate') < 5) s9 = 1;
    else if (attrB(b, 'teamwork') < 5) s9 = 2;
    else s9 = rand(3) + 3;
  } else s9 = rand(3) + 3;
  const key = s9 >= 1 && s9 <= 3 ? 'cmrel.9c54b8' : 'cmrel.9c54ec';
  const params = { aLast: lastName(a), a: fullName(a), b: fullName(b), body: FALLOUT_BODY[s9], k: 2, s9 };
  asOwner(a.club, () => addNews({ cat: 'general', key, params, link: { kind: 'player', id: a.id } }));
}

/** 0x5888a0(a, b): NewsItem 0xbca "settle differences" til a's klub (0x7861e0 – kun en menneskelig manager, a +0x39 → 0x7875e0); ingen
 *  tilfældige tal. Teksten 0x5889e0: overskriften 0x9c5d28 (efternavnene, 0x53e140 art 5), brødteksten 0x9c5d8c (hele navnene, art 1). */
export function settleNews(a: Player, b: Player): void {
  if (!a.club || !isHumanClub(a.club)) return;
  const params = { aLast: lastName(a), bLast: lastName(b), a: fullName(a), b: fullName(b), body: 'cmrel.9c5d8c' };
  asOwner(a.club, () => addNews({ cat: 'general', key: 'cmrel.9c5d28', params, link: { kind: 'player', id: a.id } }));
}

/** game_update_squad_relationships 0x5d6d10 (dagligt, 0x5cdb0a). onFlag(spiller, klage) = 0x867700 på spillerens kontrakt. */
export function cmRelDaily(g: GameState, squadOf: SquadOf, onFlag: (p: Player, flag: number) => void): void {
  if (!cmMediaOn(g) || g.draft) return;
  const day = dayNum(g.date), doy = doyOf(g.date);
  const rand = cmRand(g.seed ?? 0, day, 0x5d6d10);
  const clubs = Object.keys(g.clubs).map(Number).sort((a, b) => a - b);          // [0xae23b4]: klubberne i databasens rækkefølge
  const n = clubs.length;
  const squads = new Map<number, Player[]>();
  const sq = (c: number) => { let s = squads.get(c); if (!s) { s = squadOf(c).slice(0, 50); squads.set(c, s); } return s; };
  for (let k = 0; k < 10; k++) {
    const c = clubs[rand(n)];
    const s = sq(c);
    const a = s[rand(0x32)] ?? null, b = s[rand(0x32)] ?? null;
    if (!a || !b || a === b) continue;
    if (rand(hidOf(a, 'professionalism')) !== 0) continue;
    if (dislikesPerson(a, b.id)) {
      removeDisPerson(a, b.id);
      // 0x5d6da8–0x5d6e89: samme kontraktklub (0x4cf5a0 → +4) og a's kontrakt +0x45 & 0x800 (klagen "holdkammerat") → nyheden 0x5888a0
      if (a.contract && b.contract && a.club && a.club === b.club && ((a.cmContract?.b45 ?? 0) & 0x800)) settleNews(a, b);
      continue;
    }
    if (rand(3) === 0) addDisPerson(a, b.id, true, rand);
    else if (rand(3) === 0) addFavPerson(a, b.id, true, rand);
    else removeFavPerson(a, b.id);
  }
  if (doy % 0x32 === 0) {
    for (let i = 0; i < Math.trunc(n / 100); i++) squadFallouts(clubs[rand(n)], squadOf, doy, rand, onFlag);
    return;
  }
  // personløkken 0x5d6f15–0x5d711e: dens eneste virkning (0x5d70bb: (dag % 14) + staff-id = 0 → nyhed og klage) kan kun ramme person 0 – de
  // tilfældige tal før den er spillerens egne (egen talrække pr. spiller), så løkken over de andre ændrer intet og springes over
  const p0 = g.players[0];
  if (p0 && doy % 14 === 0) personLoop(g, p0, squadOf, day, doy, onFlag);
}

/** 0x5d6f15–0x5d711e for én spiller (kun person 0 kan få en virkning – se cmRelDaily) */
function personLoop(g: GameState, p: Player, squadOf: SquadOf, day: number, doy: number, onFlag: (p: Player, flag: number) => void): void {
  if (!p.cmRel || !p.club || !p.contract) return;
  const club = g.clubs[p.club];
  if (!club) return;
  const sq = squadOf(p.club).slice(0, 50);
  // ebx = 0x4cf5f0([klub+0xff], klub): kontrakten for spilleren på klubbens 11. plads (+0xd7 + 4·10 – sic)
  const slot10 = sq[10];
  const k10 = slot10 && slot10.club === p.club && slot10.contract ? slot10.cmContract : undefined;
  if (!k10) return;
  const rand = cmRand(g.seed ?? 0, p.id, day, 0x5d6f15);
  if (rand(hidOf(p, 'professionalism') + 5) !== 0 && rand(hidOf(p, 'temperament') + 5) !== 0 && rand(hidOf(p, 'pressure') + 5) !== 0) return;
  let edi = hidOf(p, 'sportsmanship') + s8(ageCm(p.dob, g.date)) + hidOf(p, 'loyalty') + hidOf(p, 'pressure') + hidOf(p, 'professionalism');
  if (rand(hidOf(p, 'loyalty')) === 0) edi -= 3;
  if (rand(hidOf(p, 'pressure')) === 0) edi -= 5;
  if (k10.b45 !== 0 || rand(100) === 0) {
    if (rand(hidOf(p, 'professionalism')) === 0) edi -= 15;
    if (rand(hidOf(p, 'temperament')) === 0) edi -= 15;
  }
  const rep = (p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2])[0] * 50;
  if (Math.round(rep) > 4500 && Math.round(rep) > (g.cmClubRep?.[p.club] ?? 0)) edi -= 5;
  if (rand(edi) >= 1) return;
  const mate = sq.find((m) => m !== p && dislikesPerson(p, m.id));
  if (!mate || (doy % 14) + p.id !== 0) return;
  void k10;
  falloutNews(p, mate, rand);                                                  // 0x5d70fd: 0x587c60(person, holdkammerat, 2)
  onFlag(p, 0x800);                                                            // (sic: originalen sætter klagen på 11.-pladsens kontrakt)
}

// ---------------------------------------------------------------- 0x867700's manager (cmPlayerData.ts cmFlagSet)

/** klubbens manager (club +0xcf) som Staff – computerens klubber (menneskets manager har ingen staffpost hos os) */
export function managerStaff(g: GameState, club: number): Staff | null {
  const c = g.clubs[club];
  return c?.manager !== undefined ? g.staff[c.manager] ?? null : null;
}

/** 0x867820–0x867915: en ny klage (bit i 0x16288) hos en spiller i en computerklub – managerens uven: rand(Temperament) = 0, ellers
 *  rand(np +0x14) > rand(trunc(+0x44/15) + 10) → 0x547af0(manager, spiller, 1). Menneskets klub (0x600a50): managerens Loyalty −1 ved rand(5) = 0
 *  (hans staffpost findes ikke hos os). Formanden (club +0xbf, 0x867918–0x867965) findes ikke hos os. */
export function cmRelOnFlag(g: GameState, p: Player, flag: number, b44: number, rand: (n: number) => number): void {
  if (!cmMediaOn(g) || !p.club || !(flag & 0x16288)) return;
  if (isHumanClub(p.club)) return;
  const m = managerStaff(g, p.club);
  if (!m?.cmNp) return;
  let dislike = rand(hidOf(m, 'temperament')) === 0;
  if (!dislike) {
    const r1 = rand(Math.trunc(s8(b44) / 15) + 10);
    dislike = rand(s8(m.cmNp[0x14 - 0x0e])) > r1;
  }
  if (dislike) addDisPerson(m, p.id, true, rand);
}
setRelFlagHook(cmRelOnFlag);

// ---------------------------------------------------------------- kampens læsere

/** sub_6ec010's forhold (0x6ee745–0x6eebaa) for spilleren mod de to klubber og managerne (anføreren sættes af limen – captainRel) */
export function matchRelOf(g: GameState, p: Player, own: number, opp: number) {
  const om = personKey(managerStaff(g, opp)), mm = personKey(managerStaff(g, own));
  return {
    dislikesOpp: dislikesClub(p, opp), favoursOpp: favoursClub(p, opp),
    oppMgrDislikes: dislikesPerson(p, om), oppMgrFavours: favoursPerson(p, om),
    favoursOwn: favoursClub(p, own), dislikesOwn: dislikesClub(p, own),
    ownMgrDislikes: dislikesPerson(p, mm), ownMgrFavours: favoursPerson(p, mm),
    capDislikes: false, capFavours: false,
  };
}
/** 0x6eeae4/0x6eebaa: spilleren og anføreren */
export const captainRel = (p: Player, cap: Player | null | undefined) =>
  ({ capDislikes: !!cap && dislikesPerson(p, cap.id), capFavours: !!cap && favoursPerson(p, cap.id) });
/** afleveringsmulighederne 0x6c82e0/0x6c82fe: yndlingspersoner og uvenner (person-id'er) */
export const relPersons = (p: Player, at: number) => (p.cmRel ? p.cmRel.slice(at, at + 3).filter((x) => x > 0) : []);
