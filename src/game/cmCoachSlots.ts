// Klubbens trænerpladser som i originalens klubpost: assistenten +0xd3 og de fem trænere +0x19f (5 × staff-pointer). Både udviklingen
// (0x5d4384: "tom plads – den forrige tæller igen") og træningen (0x8b2880 update_coaches) læser pladserne direkte, så både hvem der står dér
// og rækkefølgen betyder noget.
//  - spilstarten (0x524d70/0x527240): databasens folk i personens id-orden (oraklet 14/7-01 Leicester: Andrews, Hamilton, Parker, Sims, Flowers),
//    inkl. de spillende trænere (job 15) og den spillende assistent (job 13), som i vores model er Staff Search-personer (cmExtra, club = 0,
//    cmClub = klubben); 0x527240's genererede trænere fylder de tomme pladser bagefter
//  - senere: en, der forlader klubben, efterlader en tom plads (ingen sammenpakning); en ny træner går på første tomme plads
// Kun i nye spil (g.cmCoachSlot sat i newgame.ts med stabens hukommelse) – ellers den gamle udvælgelse (de første fem trænere i staff-orden).
import type { GameState, Staff } from './types';

const inMem = (g: GameState, s: Staff) => !g.cmStaffMem || !!s.cmMem;
/** personen kan stå på klubbens trænerplads (+0x19f) */
export function isSlotCoach(g: GameState, s: Staff | undefined, cid: number): s is Staff {
  if (!s || !cid) return false;
  if (s.cmExtra) return s.cmJob === 15 && s.cmClub === cid;
  return s.club === cid && s.role === 'coach' && inMem(g, s);
}
/** personen kan stå på klubbens assistentplads (+0xd3) */
export function isSlotAsst(g: GameState, s: Staff | undefined, cid: number): s is Staff {
  if (!s || !cid) return false;
  if (s.cmExtra) return s.cmJob === 13 && s.cmClub === cid;
  return s.club === cid && s.role === 'assistant' && inMem(g, s);
}
/** spilstartens rækkefølge: databasens personer efter person-id, de genererede (uden cmId) bagefter i oprettelsesorden */
const byDbId = (a: Staff, b: Staff) => (a.cmId ?? 1e9 + a.id) - (b.cmId ?? 1e9 + b.id);

/** spilstarten: alle klubbernes pladser (newgame.ts efter stabens oprettelse). dbSlots = club.dat's +0xd3/+0x19f (staff-id'er, cmRaw.slots):
 *  klubposten har databasens pladser direkte, og en person uden for hukommelsen (0x524d70) efterlader et hul på sin plads (oraklet 14/7-01
 *  Anderlecht: Vercauteren / – / – / Munaron / Renders, databasens De Temmerman og Deleu er ikke indlæst); 0x527240's genererede trænere går på
 *  første tomme plads (0x527576–0x52758a). Uden dbSlots (ældre world-filer): databasens folk i person-id-orden. */
export function initCoachSlots(g: GameState, dbSlots?: Record<number, number[]>): void {
  const co = new Map<number, Staff[]>(), as = new Map<number, Staff[]>();
  const byCm = new Map<number, Staff>();
  const push = (m: Map<number, Staff[]>, c: number, s: Staff) => { const l = m.get(c); if (l) l.push(s); else m.set(c, [s]); };
  for (const s of Object.values(g.staff)) {
    const cid = s.cmExtra ? s.cmClub ?? 0 : s.club;
    if (!g.clubs[cid]) continue;
    if (dbSlots && s.cmId !== undefined) { byCm.set(s.cmId, s); continue; }
    if (isSlotCoach(g, s, cid)) push(co, cid, s);
    else if (isSlotAsst(g, s, cid)) push(as, cid, s);
  }
  const slots: Record<number, number[]> = {};
  for (const c of Object.values(g.clubs)) {
    const a = (as.get(c.id) ?? []).sort(byDbId), k = (co.get(c.id) ?? []).sort(byDbId);
    if (!dbSlots) { slots[c.id] = [a[0]?.id ?? 0, ...[0, 1, 2, 3, 4].map((i) => k[i]?.id ?? 0)]; continue; }
    const db = dbSlots[c.id] ?? [];
    const at = (i: number) => byCm.get(db[i] ?? -1);
    const s0 = at(0);
    const cur = [isSlotAsst(g, s0, c.id) ? s0.id : 0, ...[1, 2, 3, 4, 5].map((i) => { const s = at(i); return isSlotCoach(g, s, c.id) ? s.id : 0; })];
    if (!cur[0] && a[0]) cur[0] = a[0].id;
    for (const s of k) { const f = cur.indexOf(0, 1); if (f < 0) break; cur[f] = s.id; }
    slots[c.id] = cur;
  }
  g.cmCoachSlot = slots;
}

/** pladserne i dag [assistent, træner 0..4] – den gemte tabel efter afgange (tom plads) og ansættelser (første tomme plads, staff-id-orden).
 *  write = gem resultatet (den daglige opdatering); uden skrives intet (skærmene). */
export function coachSlots(g: GameState, cid: number, write = false, pool?: readonly Staff[]): (Staff | null)[] {
  const tab = g.cmCoachSlot!;
  const cur = (tab[cid] ?? [0, 0, 0, 0, 0, 0]).slice();
  if (!isSlotAsst(g, g.staff[cur[0]], cid)) cur[0] = 0;
  for (let i = 1; i < 6; i++) if (!isSlotCoach(g, g.staff[cur[i]], cid)) cur[i] = 0;
  const on = new Set(cur);
  let freeA = !cur[0], free = cur.indexOf(0, 1);
  if (freeA || free > 0) for (const s of pool ?? Object.values(g.staff)) {
    if (on.has(s.id) || (s.cmExtra ? s.cmClub : s.club) !== cid) continue;
    if (freeA && isSlotAsst(g, s, cid)) { cur[0] = s.id; freeA = false; }
    else if (free > 0 && isSlotCoach(g, s, cid)) { cur[free] = s.id; free = cur.indexOf(0, free + 1); }
    if (!freeA && free < 0) break;
  }
  if (write) tab[cid] = cur;
  return cur.map((id) => (id ? g.staff[id] : null));
}
/** den daglige opdatering (cmDevDaily): alle klubbers pladser gemmes efter dagens afgange/ansættelser */
export function syncCoachSlots(g: GameState): Map<number, Staff[]> | null {
  if (!g.cmCoachSlot) return null;
  const pool = new Map<number, Staff[]>();
  for (const s of Object.values(g.staff)) {
    const cid = s.cmExtra ? s.cmClub ?? 0 : s.club;
    if (cid) { const l = pool.get(cid); if (l) l.push(s); else pool.set(cid, [s]); }
  }
  for (const c of Object.values(g.clubs)) coachSlots(g, c.id, true, pool.get(c.id) ?? []);
  return pool;
}
/** klubpostens pladser som adresser til hukommelsesbillederne (cmWageGame/cmSlMem): staff-id → +0xd3 (assistenten) / +0x19f + 4k (træner k).
 *  pool = klubbens personer i billedet (ansættelser siden sidste daglige opdatering går på første tomme plads); en plads, hvis indehaver ikke er
 *  i billedet (spillende trænere/assistenter – cmExtra), står tom. null = ingen pladser (ældre spil: den gamle udvælgelse). */
export function coachSlotOffsets(g: GameState, cid: number, pool: readonly Staff[]): Map<number, number> | null {
  if (!g.cmCoachSlot) return null;
  const out = new Map<number, number>();
  coachSlots(g, cid, false, pool).forEach((s, i) => { if (s) out.set(s.id, i === 0 ? 0xd3 : 0x19f + 4 * (i - 1)); });
  return out;
}
