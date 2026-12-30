// Europas tilmelding (staff +0x6d – Player.cmEuroReg) for computerklubberne, cm0102.exe 3.9.68 (disassembleret 10/12-2026):
//
// uefa_check_registration_deadlines 0x9058e0 (UefaSeeding 0x9035a0, dagligt): i dag = Date(4, august, år, fredag) → fase 1, Date(1, september,
//   år, fredag) → fase 2, Date(2, februar, år, tirsdag) → fase 3 (ikke i 2001) – 0x549f70 + 0x54a2d0 (cmCalendar.ts cmDate); år = [0xae2c92].
// SQUAD_MANAGER::process_euro_registration 0x85a9b0(fase): fase 1 nulstiller ALLE personers +0x6d (og SQUAD_MANAGER +0 = året); så for Champions
//   League [0x9cf6e8], UEFA Cup [0x9cf6f0] og Inter-Toto [0x9cf6f8] (i den rækkefølge) turneringens klubliste vt+0x58(&liste, fase) – CL 0x586660:
//   holdene med club +0x1db = turneringen (fase 1: og ikke status 7) – og for hver klub med +0x1db = turneringen: en menneskeklub (0x7875e0)
//   får nyheden 0x85b020 (euroSquad.ts), ellers select_euro_registered_players 0x85aae0(klub, fase, 0).
// 0x85aae0(klub, fase, flag): truppen 0x541f90(klub, liste, 0) (højst 50); kandidater = databasens personer (id < [0xae2364]) uden prøvekontrakt
//   (0x4cf5a0 +0x35 & 0x3f = 5), uden lejekontrakt (0x4cf6d0) og uden +0x6d & 0x18 (8/0x10) – i listens rækkefølge. Undervejs (ikke fase 1):
//   1 → 0, 4 → 2; de tilmeldte (2) tælles (T). Grænsen B = 14 udskiftere (fase 1 uden flag: 9). 0x6e2000(kandidaterne, n, maskerne, 11, B, ud,
//   0x5840, klub, 0 …) fordeler de 11 + B pladser (maskerne 1, 0x804, 0x84, 0x210, 0x204, 0x204, 0x810, 0x210, 0x240, 0x240, 0x90 | bænken 0x10,
//   1, 4, 0x40, 0x40, 0x10, 4, 0x40, 1, 4, 0x40, 0x40, 0x10, 4) med 0x6e2f20 (flag 0x4000 0x800 0x1000 0x40; bænken | 0x200).
//   Fase 3: højst 2 tilmeldte kandidater, der ikke er udvalgt, afmeldes (flag ? 4 : 0) og T = max(T − 1, 21) (sic).
//   Så de udvalgte (11 + B) i rækkefølge: fase 1 → flag ? 1 : 2 (T + 1); ellers – er han hverken 2 eller & 8, og T < 11 + B → flag ? 1 : 2, T + 1.
//   Ingen tilfældige tal.
// Overgangene: move_player_to_club 0x8c9720 @0x8c9f75 (salg) ≠ 0 → 8, hvis [0xb74350]0x7c1e30(spillerposten, 4, 1, 6,5) > 0 (kampe i Europa i
//   sæsonen – før statistikken arkiveres), ellers 0; handle_player_accepted_terms 0x8c2180 @0x8c2689 (lejens start, efter sign_loan_contract
//   0x4d01e0) 2 → 0x10; end_loan 0x4d07e0 @0x4d0b33 0x10 → 4; free_transfer_staff 0x8c1af0 @0x8c1df5 → 0.
// Nulstillingen ved sæsonslut: game_season_update_pass 0x5d5ae0, række 3 (dag 171 = 21/6) – alle +0x6d = 0 (cmEuroRegDaily).
// Læseren: EUROPE_RULES 0x5832e0 (cmEligibility.ts) – kun 2 må spille. (0x4a2ec0 og 0x51cb90 læser +0x6d i ANDRE strukturer: Comp_Stats-
// holdposten 0x76 bytes og en kamppost – ikke staff.)
// Menneskets klub: nyheden 0x85b020 (euroSquad.ts cmEuroRegHumanNews) og skærmen European Squad 0x475520/0x47a9e0 (EuroSquad.tsx), hvis Auto
// kalder 0x85aae0 med flag 1 (cmEuroRegAuto) – samme +0x6d som her.
import type { GameState } from './types';
import { clubSquadList } from './cmBTeam';
import { isHumanClub } from './humans';
import { cmDate } from './cmCalendar';
import { cmGeneratedNow, cmLogic } from './cmPlayerData';
import { euroFirstDate, euroResetDate, setReg } from './cmEuroRegMove';
import { cmEuroRegHumanNews, euroReqDone } from './euroSquad';
export { cmEuroRegMove, cmEuroRegistered } from './cmEuroRegMove';
import { cmClubEuroComp } from './cmFitnessGame';
import { cmEuroRoleScorer } from './cmSquadPlanGame';
import { assignSquad } from './engine/grid/pickTeam';
import { playerRecord } from './engine/grid/aiTeam';

/** 0x85aae0's lokale ord-array (11 pladser + 14 udskiftere) */
export const EURO_REG_MASKS = [1, 0x804, 0x84, 0x210, 0x204, 0x204, 0x810, 0x210, 0x240, 0x240, 0x90,
  0x10, 1, 4, 0x40, 0x40, 0x10, 4, 0x40, 1, 4, 0x40, 0x40, 0x10, 4];
const FLAGS = 0x5840;
/** turneringerne i 0x85a9b0's løkke */
const COMPS = ['CL', 'UEFA', 'UIC'];

/** 0x5d5ae0's række 3 (0xb63d60 + 3·0x48, +0x15 = 171): dagen i året (0 = 1/1) er 171 */
export function cmEuroRegResetDay(date: string): boolean {
  const y = +date.slice(0, 4);
  return date.slice(0, 10) === euroResetDate(y);
}

/** 0x9058e0: dagens fase (0 = ingen) */
export function cmEuroRegStage(date: string): 0 | 1 | 2 | 3 {
  const y = +date.slice(0, 4);
  if (date === euroFirstDate(y)) return 1;
  if (date === cmDate(1, 8, y, 4)) return 2;
  if (date === cmDate(2, 1, y, 1) && y !== 2001) return 3;
  return 0;
}

/** Den ene klubs udvalg – 0x85aae0 uden for spillet: `cands` i listens rækkefølge, `score(i, maske, flag)` = 0x6e2f20, `gk(i)` = spillerpostens
 *  målmandsevne (+0xf). Returnerer de nye værdier pr. kandidat (indeks → +0x6d) og T. */
export function euroSelect(regs: number[], stage: number, flag: boolean, score: (i: number, mask: number, flags: number) => number, gk: (i: number) => number):
  { regs: number[]; count: number } {
  const out = regs.slice();
  const n = out.length;
  let T = 0, dropped = 0;
  for (let i = 0; i < n; i++) {
    const v = out[i];
    if (!v || stage === 1) continue;
    if (v === 1) out[i] = 0; else if (v === 4) out[i] = 2;
    if (out[i] === 2) T++;
  }
  const B = stage === 1 && !flag ? 9 : 14;
  const sel = assignSquad(n, 11, B, (j, i) => score(i, EURO_REG_MASKS[j], FLAGS), (j, i) => score(i, EURO_REG_MASKS[11 + j], FLAGS | 0x200), gk,
    (j) => (EURO_REG_MASKS[j] & 1) === 1);
  if (stage === 3) {
    const chosen = new Set(sel.filter((x): x is number => x !== null));
    for (let i = 0; i < n && dropped < 2; i++) {
      if (out[i] !== 2 || chosen.has(i)) continue;
      out[i] = flag ? 4 : 0;
      dropped++;
      T--;
      if (T <= 21) T = 21;
    }
  }
  const lim = 11 + B;
  for (let s = 0; s < lim; s++) {
    const i = sel[s];
    if (i === null || i === undefined) continue;
    if (stage === 1) { out[i] = flag ? 1 : 2; T++; continue; }
    const v = out[i];
    if (v === 2 || v & 8) continue;
    if (T < lim) { out[i] = flag ? 1 : 2; T++; }
  }
  return { regs: out, count: T };
}

/** 0x85aae0(klub, fase, 0) på vores spil */
export function cmEuroRegClub(g: GameState, cid: number, stage: number): number {
  // 0x85ab0a: 0x541f90(klub, liste, 0) – med B-hold også dets spillere (de udlejede falder fra på 0x4cf6d0)
  const cands = clubSquadList(g, cid).filter((p) =>
    !cmGeneratedNow(p) && p.contract?.cmType !== 5 && !p.loan && !((p.cmEuroReg ?? 0) & 0x18));
  const sc = cmEuroRoleScorer(g, cid);
  const r = euroSelect(cands.map((p) => p.cmEuroReg ?? 0), stage, false, (i, m, f) => sc(cands[i], m, f),
    (i) => ((playerRecord(cands[i])[0xf] ?? 0) << 24) >> 24);
  cands.forEach((p, i) => setReg(p, r.regs[i]));
  return r.count;
}


/** European Squad's Auto (0x47a9e0 0x47b182): 1 → 0 i listen, så 0x85aae0(klub, fase, 1) på skærmens værdier `vals` (id → +0x6d) –
 *  returnerer de nye værdier (kandidaterne som i cmEuroRegClub; skærmens øvrige spillere uændrede) */
export function cmEuroRegAuto(g: GameState, cid: number, stage: number, vals: Map<number, number>): Map<number, number> {
  const out = new Map(vals);
  for (const [id, v] of out) if (v === 1) out.set(id, 0);
  const cands = clubSquadList(g, cid).filter((p) =>
    !cmGeneratedNow(p) && p.contract?.cmType !== 5 && !p.loan && !((out.get(p.id) ?? p.cmEuroReg ?? 0) & 0x18));
  const sc = cmEuroRoleScorer(g, cid);
  const r = euroSelect(cands.map((p) => out.get(p.id) ?? p.cmEuroReg ?? 0), stage, true, (i, m, f) => sc(cands[i], m, f),
    (i) => ((playerRecord(cands[i])[0xf] ?? 0) << 24) >> 24);
  cands.forEach((p, i) => out.set(p.id, r.regs[i]));
  return out;
}

/** Turneringens klubliste vt+0x58(&liste, fase) i originalens format (meta.cmEuro):
 *  - CL 0x586660 (vt 0x96a1d0): holdposterne comp +0x14 (6 bytes: klub, status +4); fase 1 uden status 7. Status 7 skriver holdlistens opsætning
 *    0x584fa0 (0x5850af) for klubberne med +0x1df = 1 – de 16 direkte i 1. gruppespil (meta.entry.G1; 2 → 8, 3 → 0xd, 4 → 0 = kvalifikationen).
 *    Fase 3 (0x5867f9): comp +0x30 = 0xb → holdposterne med +0x1db = turneringen (0x586891); ellers basen 0x48e1c0: forenings-
 *    mængden af turneringens og del-turneringernes (+0xc[−1..+0x30]) hold (+0xa7, ligatype +0x43 = 2: tabellen +0xb1), uden dubletter, højst
 *    200 – samme klubber som holdposterne (alle CL's hold er med i en del-turnering), kun rækkefølgen er en anden, og 0x85aae0 er pr. klub
 *    uafhængig af rækkefølgen. Her: alle hold.
 *  - UEFA Cup 0x903120 (vt 0x970790): fase 1/2/3 = holdene i runden +0x3c − 8/7/4 (kvalifikationen/1./4. runde – med og uden playoff-runden 160)
 *    – dobbeltkampenes to hold i rækkefølge; uden kampe i runden ingen.
 *  - Inter-Toto 0x633f70 (vt 0x96bb8c): fase ≠ 0 → holdposterne +0xa7 (6 bytes: klub, seed +4, skæbne +5) med skæbnen ∈ {0, 1}; skæbnen
 *    sættes 0 ved opsætningen (0x6338cf/0x633e30/0x634962) og 255, når klubben er slået ud (oraklet 4/8-01: 6 hold 0, 54 hold 255) – her de
 *    hold, der ikke har tabt deres sidste dobbeltkamp. */
export function cmEuroRegList(c: GameState['comps'][string], stage: number): number[] {
  const m = c.meta as { cmEuro?: string; cmAdd?: number[]; entry?: Record<string, number[]> } | undefined;
  const all = [...c.clubs, ...(m?.cmAdd ?? [])];
  if (!m?.cmEuro) return all;
  if (m.cmEuro === 'CL' && stage === 1) {
    const g1 = new Set(m.entry?.G1 ?? []);
    return all.filter((cid) => !g1.has(cid));
  }
  if (m.cmEuro === 'UEFA') {
    const key = stage === 1 ? 'Q' : stage === 2 ? 'R1' : 'R4';
    return c.ties.filter((t) => t.stage === key).flatMap((t) => [t.a, t.b]);
  }
  if (m.cmEuro === 'UIC' && stage) {
    const out = new Set<number>();
    for (const t of c.ties) for (const cid of [t.a, t.b]) if (t.winner !== undefined && t.winner !== cid) out.add(cid);
    // skæbnen 255 = den SIDSTE dobbeltkamp tabt (en klub spiller kun videre efter en sejr)
    return all.filter((cid) => !out.has(cid));
  }
  return all;
}

/** 0x9058e0 → 0x85a9b0 (dagligt, kun spil med originalens logik) */
export function cmEuroRegDaily(g: GameState): void {
  if (!cmLogic(g)) return;
  // game_season_update_pass 0x5d5ae0 (tidspunkt 2, efter UefaSeeding): nøglelandstabellens række 3 (uden land, +0x15 = dag 171 i året – 21/6, i et
  // skudår 20/6) nulstiller på sin dag ALLE personers +0x6d (0x5d5c5b–0x5d5c83, uanset årstjekket); oraklet frø 1: billedet 21/6-02 har 776
  // tilmeldte, 22/6 ingen
  if (cmEuroRegResetDay(g.date)) {
    delete g.cmEuroRegOn;
    for (const p of Object.values(g.players)) if (p.cmEuroReg) delete p.cmEuroReg;
  }
  cmEuroRegHumanFallback(g);
  const stage = cmEuroRegStage(g.date);
  if (!stage || (stage > 1 && !g.cmEuroRegOn)) return;
  if (stage === 1) {
    for (const p of Object.values(g.players)) if (p.cmEuroReg) delete p.cmEuroReg;
    g.cmEuroRegOn = true;
  }
  for (const id of COMPS) {
    const c = g.comps[id];
    if (!c) continue;
    const seen = new Set<number>();
    for (const cid of cmEuroRegList(c, stage)) {
      if (seen.has(cid)) continue;
      seen.add(cid);
      if (cmClubEuroComp(g, cid)?.id !== id) continue;                   // club +0x1db = turneringen
      if (isHumanClub(cid)) { cmEuroRegHumanNews(g, cid, stage, id); continue; } // 0x85b020 (euroSquad.ts)
      cmEuroRegClub(g, cid, stage);
    }
  }
}

/** CM Reborns nødløsning (ikke originalen – dér holder nyheden Continue Game tilbage): har menneskets klub ikke svaret, når den er på ferie
 *  eller skal spille i Europa i dag, tilmelder assistenten som computerens klubber (0x85aae0(klub, fase, 0)) */
function cmEuroRegHumanFallback(g: GameState): void {
  for (const c of Object.values(g.clubs ?? {})) {
    const r = c.euroReq;
    if (!r || c.euroDue !== g.season || r.season !== g.season || !isHumanClub(c.id)) continue;
    const comp = cmClubEuroComp(g, c.id);
    if (!comp) { c.euroDue = undefined; continue; }
    const today = Object.values(g.fixtures).some((f) => f.date === g.date && g.comps[f.comp]?.type === 'continental' && (f.home === c.id || f.away === c.id));
    if (!g.manager.holiday && !today) continue;
    const before = new Set(clubSquadList(g, c.id).filter((p) => p.cmEuroReg === 2).map((p) => p.id));
    cmEuroRegClub(g, c.id, r.stage);
    euroReqDone(g, c.id, clubSquadList(g, c.id).filter((p) => p.cmEuroReg === 2 && !before.has(p.id)).length);
  }
}
