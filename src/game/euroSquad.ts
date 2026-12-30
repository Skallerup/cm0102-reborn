// European Squad som i CM 01/02 (målt i originalen 9/11-2026, testspil 3.9.60, Man Utd): fredag 31/8 om aftenen kommer
// "Man Utd to register players for next phase" – "Man Utd may register 25 players to be eligible for the first group stage of the
// UEFA Champions League." med Respond → "Man Utd European Squad" (In/ud, "25 Players Selected", Auto = de 25 bedste, Clear) →
// Submit → "Submit the current European squad ?" → beskeden får "25 players were registered.". Kun tilmeldte spillere kan spille
// i turneringen. Senere faser åbner tilmeldingen igen (vi bruger 1/2, *estimeret*). Svarer manageren ikke, tilmelder assistenten
// de 25 bedste før første kamp (originalen holder Continue Game tilbage).
import { addNews, gs, squad } from './state';
import { forEachHuman } from './humans';
import { naturalRole } from './attributes';
import type { Competition } from './types';
import { cmClubEuroComp } from './cmFitnessGame';
import type { GameState, Player } from './types';
import { clubSquadList } from './cmBTeam';
import { cmGeneratedNow, cmLogic } from './cmPlayerData';
import { cmEuroRegActive, setReg } from './cmEuroRegMove';

export const EURO_MAX = 25;
const WINDOWS: Record<string, 'first' | 'next'> = { '08-31': 'first', '02-01': 'next' };

/** Klubbens europæiske turnering lige nu: kun en turnering, klubben stadig er med i (ikke kvalificeret eller slået ud → ingen anmodning) */
export function euroComp(cid: number): Competition | undefined {
  return cmClubEuroComp(gs(), cid) ?? undefined;
}

/** Venter klubben på at tilmelde sin europæiske trup? */
export const euroDue = (cid: number) => !!cid && gs().clubs[cid]?.euroDue === gs().season && !!euroComp(cid);

/** De tilmeldte spillere i år – null, hvis klubben ikke har tilmeldt nogen (så kan alle spille). Originalens logik (tilmeldingen i gang,
 *  cmEuroReg.ts): staff +0x6d = 2 i den samlede trup – samme kilde som motorens EUROPE_RULES (cmEligibility.ts) */
export function euroRegistered(cid: number): Set<number> | null {
  const g = gs();
  const e = g.clubs[cid]?.euroSquad;
  const old = e && e.season === g.season ? e.ids : null;
  if (cmLogic(g) && cmEuroRegActive(g)) {
    const ids = clubSquadList(g, cid).filter((p) => p.cmEuroReg === 2).map((p) => p.id);
    return new Set(old ? [...old, ...ids] : ids);
  }
  return old ? new Set(old) : null;
}

/** Auto (som originalens knap): de tre bedste målmænd og de 22 bedste markspillere */
export function autoEuroSquad(cid: number): number[] {
  const sq = squad(cid).sort((a, b) => b.ca - a.ca);
  const gk = sq.filter((p) => naturalRole(p) === 'GK').slice(0, 3);
  const out = sq.filter((p) => naturalRole(p) !== 'GK').slice(0, EURO_MAX - gk.length);
  return [...gk, ...out].map((p) => p.id);
}

/** Dagligt: beskeden 31/8 (og 1/2) – og den automatiske tilmelding, hvis klubben skal spille i Europa først */
export function euroSquadDaily() {
  const g = gs();
  if (cmLogic(g)) return; // originalens logik: nyheden 0x85b020 kommer fra cmEuroRegDaily (cmEuroRegHumanNews)
  forEachHuman(() => {
    const c = g.clubs[g.userClub];
    if (!c) return;
    const comp = euroComp(c.id);
    const phase = WINDOWS[g.date.slice(5)];
    if (comp && phase && c.euroDue !== g.season) {
      c.euroDue = g.season;
      addNews({ cat: 'general', key: 'eur.request', params: { club: c.short, comp: comp.name, n: EURO_MAX, phase } });
    }
    if (c.euroDue === g.season && !comp) { c.euroDue = undefined; return; } // ikke (længere) med i turneringen: ingen hængende anmodning
    if (c.euroDue === g.season && (g.manager.holiday || Object.values(g.fixtures).some((f) => f.date === g.date && g.comps[f.comp]?.type === 'continental' && (f.home === c.id || f.away === c.id)))) submitEuroSquad(c.id);
  });
}

/** Submit: de valgte spillere (højst 25) tilmeldes; uden liste tilmelder assistenten de 25 bedste */
export function submitEuroSquad(cid: number, ids?: number[]): 'ok' | 'error' {
  const g = gs();
  const c = g.clubs[cid];
  if (!c) return 'error';
  if (cmLogic(g) && ids) { // originalens logik (det moderne udseendes liste): som skærmens Submit på +0x6d
    const want = new Set(ids), reg = clubSquadList(g, cid).filter((p) => p.cmEuroReg === 2);
    return submitEuroSquadCm(g, cid, ids.filter((id) => g.players[id]?.cmEuroReg !== 2), reg.filter((p) => !want.has(p.id)).map((p) => p.id));
  }
  const mine = new Set(squad(cid).map((p) => p.id));
  const list = ids ?? autoEuroSquad(cid);
  if (list.length > EURO_MAX || new Set(list).size !== list.length || list.some((id) => !mine.has(id))) return 'error';
  c.euroSquad = { season: g.season, ids: list.slice() };
  if (c.euroDue !== undefined) {
    c.euroDue = undefined;
    for (const n of g.news) if (n.key === 'eur.request' && n.params.done === undefined) n.params = { ...n.params, done: list.length };
  }
  return 'ok';
}

// ---- Originalens logik (cmLogic): European Squad på staff +0x6d (Player.cmEuroReg), som computerens klubber (cmEuroReg.ts) ----
// Værdierne: 0 ikke tilmeldt, 1 "In" (valgt på skærmen, ikke sendt), 2 tilmeldt, 4 "Out" (afmeldt på skærmen, ikke sendt), 8/0x10 "Ine".

/** 0x85b020(klub, turnering, fase) – menneskeklubbens nyhed på fasedagen (0x85a9b0): de tilmeldte i den samlede trup 0x541f90(klub, liste, 0)
 *  (id < [0xae2364], +0x6d ≠ 0 og ikke & 0x18); 25 tilmeldte uden for fase 3 → ingen nyhed; max = fase 3 ? min(tilmeldte + 2, 25) : 25;
 *  Inter-Toto [0x9cf6f8] vises som UEFA Cup [0x9cf6f0]. Nyheden 0x19's parametre: 0 klub, 1 turnering, 2 fase, 3 svaret, 4 max, 5 tilmeldte,
 *  6 nye (teksten 0x85b190, common.tsx) */
export function cmEuroRegHumanNews(g: GameState, cid: number, stage: number, compId: string): void {
  const c = g.clubs[cid];
  if (!c) return;
  let cnt = 0;
  for (const p of clubSquadList(g, cid)) if (!cmGeneratedNow(p) && p.cmEuroReg && !(p.cmEuroReg & 0x18)) cnt++;
  if (cnt === EURO_MAX && stage !== 3) return;
  const max = stage === 3 ? Math.min(cnt + 2, EURO_MAX) : EURO_MAX;
  const comp = compId === 'UIC' ? 'UEFA' : compId;
  c.euroDue = g.season;
  c.euroReq = { season: g.season, stage, max, cnt };
  forEachHuman(() => {
    if (g.userClub !== cid) return;
    addNews({ cat: 'general', key: 'eur.cmReq', params: { club: c.short, comp: g.comps[comp]?.name ?? comp, cl: comp === 'CL' ? 1 : 0, stage, n: max, cnt } });
  });
}

/** Den aktuelle anmodning (0x4752b0's skærmparametre) */
export function euroReqNow(cid: number): GameState['clubs'][number]['euroReq'] | undefined {
  const g = gs();
  const r = g.clubs[cid]?.euroReq;
  return r && r.season === g.season && g.clubs[cid]?.euroDue === g.season ? r : undefined;
}

/** 0x475520 (tilstand 2, 0x4758c2–0x475913): skærmens liste – den samlede trup 0x541f90(klub, liste, 0) uden lejekontrakt (0x4cf6d0) og
 *  uden prøvekontrakt (0x4cf5a0 +0x35 & 0x3f = 5) */
export function euroScreenList(g: GameState, cid: number): Player[] {
  return clubSquadList(g, cid).filter((p) => !p.loan && p.contract?.cmType !== 5);
}

/** 0x47a9e0 widget 0xa: klik i Eur-feltet */
export const euroToggle = (v: number): number => (v === 1 ? 0 : v === 2 ? 4 : v === 4 ? 2 : 1);

/** 0x475520 (0x478e88–0x479017): må Eur-feltet klikkes? (n = slot 13 + nye − afmeldte, fase = slot 11, out = afmeldte) */
export function euroClickable(v: number, n: number, max: number, stage: number, out: number): boolean {
  if (v === 1) return true;
  if (v === 2) return stage === 3 && out < 2;
  if (v === 4) return n < max;
  if (v === 8 || v === 0x10) return false;
  return n < max;
}

/** 0x47a9e0 widget 0xc (Submit, tilstand 2, 0x47be79–0x47bf18): null = bekræft ("Submit the current European squad ?"), ellers fejlteksten */
export function euroSubmitCheck(n: number, rows: number, stage: number, cnt: number): null | 'notAll' | 'min20' {
  if (n >= Math.min(rows, 20)) return null;
  if (stage !== 1 && cnt !== 0) return null;
  return rows < 20 ? 'notAll' : 'min20';
}

/** 0x47a9e0 svaret Ja (0x47ad16–0x47ae47): nyheden får param 3 = 1 og param 6 = de nye (slot 14); i den samlede trup 1 → 2 og 4 → 0
 *  (id < [0xae2364]) */
export function submitEuroSquadCm(g: GameState, cid: number, adds: number[], removes: number[]): 'ok' | 'error' {
  const c = g.clubs[cid];
  if (!c || !cmLogic(g)) return 'error';
  const a = new Set(adds), r = new Set(removes);
  for (const p of clubSquadList(g, cid)) {
    if (cmGeneratedNow(p)) continue;
    if (a.has(p.id) && (p.cmEuroReg ?? 0) !== 2 && !((p.cmEuroReg ?? 0) & 0x18)) setReg(p, 2);
    else if (r.has(p.id) && p.cmEuroReg === 2) setReg(p, 0);
  }
  euroReqDone(g, cid, adds.length);
  return 'ok';
}

/** anmodningen er besvaret: nyhedens param 3/6 */
export function euroReqDone(g: GameState, cid: number, added: number): void {
  const c = g.clubs[cid];
  if (!c) return;
  c.euroDue = undefined;
  for (const n of g.news) if (n.key === 'eur.cmReq' && n.params.done === undefined && n.params.club === c.short) n.params = { ...n.params, done: added };
}
