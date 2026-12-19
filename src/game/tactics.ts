import { fitFactor, roleScore, slotFit, slotRole } from './attributes';
import { benchSize } from './rules';
import { DEFAULT_PRESETS, PRESET_TACTICS } from './engine/grid/presetTactics';
import type { Player, PlayerInstructions, PosKey, Side, Slot, Tactic, TeamInstructions } from './types';

type S = [PosKey, Side, number, number];

// x: 0 = eget mål, 100 = modstanderens. y: 0 = venstre kant.
/** CM Reborns egne formationer (ikke i CM 01/02's "Set To Default") – kun til moderne/udvidet tilstand (draft, bots, onboarding, calibrate) */
const EXTRA: Record<string, S[]> = {
  '4-2-3-1': [['GK', 'C', 4, 50], ['D', 'L', 24, 12], ['D', 'C', 20, 38], ['D', 'C', 20, 62], ['D', 'R', 24, 88], ['DM', 'C', 38, 38], ['DM', 'C', 38, 62], ['AM', 'L', 64, 14], ['AM', 'C', 62, 50], ['AM', 'R', 64, 86], ['ST', 'C', 80, 50]],
  '4-1-4-1': [['GK', 'C', 4, 50], ['D', 'L', 24, 12], ['D', 'C', 20, 38], ['D', 'C', 20, 62], ['D', 'R', 24, 88], ['DM', 'C', 36, 50], ['M', 'L', 54, 12], ['M', 'C', 52, 38], ['M', 'C', 52, 62], ['M', 'R', 54, 88], ['ST', 'C', 78, 50]],
  '5-4-1': [['GK', 'C', 4, 50], ['WB', 'L', 28, 8], ['D', 'C', 18, 30], ['D', 'C', 16, 50], ['D', 'C', 18, 70], ['WB', 'R', 28, 92], ['M', 'L', 48, 16], ['M', 'C', 44, 40], ['M', 'C', 44, 60], ['M', 'R', 48, 84], ['ST', 'C', 74, 50]],
  '4-3-1-2': [['GK', 'C', 4, 50], ['D', 'L', 24, 12], ['D', 'C', 20, 38], ['D', 'C', 20, 62], ['D', 'R', 24, 88], ['M', 'C', 46, 28], ['DM', 'C', 40, 50], ['M', 'C', 46, 72], ['AM', 'C', 62, 50], ['ST', 'C', 78, 40], ['ST', 'C', 78, 60]],
};

/** CM 01/02's faste pladser på banen: rækkerne SW, D, DM, M, AM, ST × venstre, venstre-centralt, centralt, højre-centralt, højre */
export const GRID_X = [12, 22, 35, 50, 66, 82];
export const GRID_Y = [12, 37, 50, 63, 88];
const VB = [0x2, 0x4, 0x8, 0x10, 0x20, 0x40], HB = [0x80, 0x100, 0x200, 0x400, 0x800];
/** originalens maske (formation.cpp: række SW..F | kolonne L..R, GK = 0x1) → den faste plads (række/kolonne som 0x5b73a0) */
export function maskSlot(mask: number): Slot {
  if (mask & 0x1) return { pos: 'GK', side: 'C', x: 4, y: 50 };
  const r = Math.max(0, VB.findIndex((b) => mask & b)), c = Math.max(0, HB.findIndex((b) => mask & b));
  return snapSlot(GRID_X[r], GRID_Y[c]);
}
/** CM 01/02's 17 "Set To Default"-taktikker (Data/*.pct, indlæst af Tactics::Tactics 0x893dc0 → [0xde1d08] indeks 0..16): navne og
 *  rækkefølge som menuen, pladserne i filens rækkefølge (GK, DR, DL …) på de faste pladser (masks), løbepilene = masks2 ≠ masks */
const ORIG: Record<string, S[]> = Object.fromEntries(PRESET_TACTICS.slice(0, DEFAULT_PRESETS).map((p) =>
  [p.name, p.masks.map((m) => { const s = maskSlot(m); return [s.pos, s.side, s.x, s.y] as S; })]));
const F: Record<string, S[]> = { ...ORIG, ...EXTRA };

/** originalens "Set To Default"-menu (klassisk og al originallogik) */
export const FORMATIONS = Object.keys(ORIG);
/** alle formationer inkl. CM Reborns egne (kun moderne/udvidet tilstand; gamle gemte spil kan stadig have dem) */
export const ALL_FORMATIONS = Object.keys(F);
/** forudindstillingens løbepile (masks2 ≠ masks): pladsens run som gitterpunkt, ellers undefined */
function presetRuns(name: string): ({ x: number; y: number } | undefined)[] | null {
  const p = PRESET_TACTICS.slice(0, DEFAULT_PRESETS).find((t) => t.name === name);
  if (!p) return null;
  return p.masks.map((m, i) => { if (p.masks2[i] === m) return undefined; const s = maskSlot(p.masks2[i]); return { x: s.x, y: s.y }; });
}

/** Den nærmeste faste plads (klassisk: en spiller trukket rundt lander altid på én af dem) */
export function snapSlot(x: number, y: number): Slot {
  const near = (a: number[], v: number) => a.reduce((b, c) => (Math.abs(c - v) < Math.abs(b - v) ? c : b));
  const gx = near(GRID_X, x), gy = near(GRID_Y, y);
  const side: Side = gy < 30 ? 'L' : gy > 70 ? 'R' : 'C';
  const row = GRID_X.indexOf(gx);
  const pos: PosKey = row === 0 ? (side === 'C' ? 'SW' : 'D') : row === 1 ? 'D' : row === 2 ? (side === 'C' ? 'DM' : 'WB') : row === 3 ? 'M' : row === 4 ? 'AM' : 'ST';
  return { pos, side, x: gx, y: gy };
}
/**
 * Løbepilen som i CM 01/02: slippet snappes til det nærmeste punkt i pladsgitteret (også skråt). Lander det på spillerens egen
 * plads, men trækket var tydeligt, går pilen ét trin i trækkets hovedretning; et meget kort træk fjerner pilen (null).
 */
export function runTarget(s: Slot, x: number, y: number): { x: number; y: number } | null {
  const dx = x - s.x, dy = y - s.y;
  if (Math.hypot(dx, dy * 0.68) < 4) return null;
  const near = (a: number[], v: number) => a.reduce((b, c) => (Math.abs(c - v) < Math.abs(b - v) ? c : b));
  let gx = near(GRID_X, x), gy = near(GRID_Y, y);
  const sx = near(GRID_X, s.x), sy = near(GRID_Y, s.y);
  if (gx === sx && gy === sy) {
    const step = (a: number[], v: number, d: number) => a[Math.max(0, Math.min(a.length - 1, a.indexOf(v) + d))];
    if (Math.abs(dx) >= Math.abs(dy * 0.68)) gx = step(GRID_X, sx, Math.sign(dx)); else gy = step(GRID_Y, sy, Math.sign(dy));
    if (gx === sx && gy === sy) return null;
  }
  return { x: gx, y: gy };
}

/** Løbepilens slutpunkt som tegnet: gitterskridtet fra pladsens nærmeste gitterpunkt lagt oven i selve pladsen (CM 01/02: lige frem = lodret) */
export function runEnd(s: Slot, r: { x: number; y: number }): { x: number; y: number } {
  const near = (a: number[], v: number) => a.reduce((b, c) => (Math.abs(c - v) < Math.abs(b - v) ? c : b));
  return { x: s.x + (r.x - near(GRID_X, s.x)), y: s.y + (r.y - near(GRID_Y, s.y)) };
}

/** Navn til en egen formation ud fra pladserne, fx "4-1-2-3*" (CM 01/02: "*" = ændret) */
export function shapeName(slots: Slot[]): string {
  const n = { d: 0, dm: 0, m: 0, am: 0, st: 0 };
  for (const s of slots) {
    if (s.pos === 'GK') continue;
    if (s.pos === 'D' || s.pos === 'SW' || (s.pos === 'WB' && s.x < 36)) n.d++;
    else if (s.pos === 'DM') n.dm++;
    else if (s.pos === 'M' || s.pos === 'WB') n.m++;
    else if (s.pos === 'AM') n.am++;
    else n.st++;
  }
  return `${[n.d, n.dm, n.m, n.am, n.st].filter((x) => x > 0).join('-')}*`;
}

/** Står en anden spiller allerede på den faste plads? */
export function slotTaken(slots: Slot[], i: number, s: Slot, skip?: readonly number[]): boolean {
  return slots.some((o, j) => j !== i && !skip?.includes(j) && o.pos !== 'GK' && Math.abs(o.x - s.x) < 5 && Math.abs(o.y - s.y) < 6);
}

/** Pladser, hvis spiller er udvist/ude af banen (opstillingen bevarer hans plads, men den er ledig – CM 01/02: holdet kan omorganiseres med 10) */
export function vacatedSlots(lineup: number[], onPitch: number[]): number[] {
  return lineup.map((id, i) => (onPitch.includes(id) ? -1 : i)).filter((i) => i >= 0);
}

/**
 * Som snapSlot – men er den nærmeste faste plads optaget, lander spilleren på den ledige plads i samme række, der er nærmest slippet
 * (fx tre midterforsvarere: slippes den tredje mellem/oven i de to andre, går han på den ledige midterplads). null = rækken er fuld.
 */
export function snapFreeSlot(slots: Slot[], i: number, x: number, y: number): Slot | null {
  const s = snapSlot(x, y);
  if (!slotTaken(slots, i, s)) return s;
  const alts = GRID_Y.filter((gy) => gy !== s.y).map((gy) => snapSlot(s.x, gy)).filter((t) => !slotTaken(slots, i, t)).sort((a, b) => Math.abs(a.y - y) - Math.abs(b.y - y));
  return alts[0] ?? null;
}

export function formationSlots(name: string): Slot[] {
  return (F[name] ?? F['4-4-2']).map(([pos, side, x, y]) => ({ pos, side, x, y }));
}

export function defaultTeamInstructions(mentality = 2): TeamInstructions {
  return { mentality, passing: 1, tempo: 1, width: 1, closingDown: 1, tackling: 1, marking: 'zonal', offside: false, counter: false };
}

export function defaultPlayerInstructions(slot: Slot): PlayerInstructions {
  const role = slotRole(slot);
  return {
    runs: role === 'ST' || role === 'W' || role === 'AM' ? 2 : role === 'CB' || role === 'GK' || role === 'DM' ? 0 : 1,
    runWithBall: role === 'W' || role === 'WM',
    longShots: role === 'AM' || role === 'CM' ? 1 : role === 'ST' ? 1 : 0,
    throughBalls: role === 'AM' || role === 'CM',
    crossing: role === 'W' || role === 'WM' || role === 'FB' ? 2 : 1,
    tightMarking: false,
    freeRole: false,
  };
}

/** CM 01/02: forudindstillingens løbepile (masks2) lagt på pladsernes instruktioner */
function withRuns(formation: string, ind: PlayerInstructions[]): PlayerInstructions[] {
  const r = presetRuns(formation);
  return r ? ind.map((pi, i) => (r[i] ? { ...pi, run: r[i] } : pi)) : ind;
}

export function newTactic(formation: string, mentality = 2): Tactic {
  const slots = formationSlots(formation);
  return {
    formation,
    slots,
    lineup: slots.map(() => 0),
    bench: [],
    team: defaultTeamInstructions(mentality),
    individual: withRuns(formation, slots.map(defaultPlayerInstructions)),
    captain: 0,
    penalties: 0,
    freeKicks: 0,
    corners: 0,
  };
}

export function changeFormation(t: Tactic, formation: string): Tactic {
  const slots = formationSlots(formation);
  return { ...t, formation, slots, individual: withRuns(formation, slots.map(defaultPlayerInstructions)), positions: undefined, cmFlags: undefined };
}

/** instruktioner uden egne valg – gittermotoren beholder pladsens værdier (tacticTable.ts instrOf) */
export const neutralPlayerInstructions = (): PlayerInstructions =>
  ({ runs: 1, runWithBall: false, longShots: 1, throughBalls: false, crossing: 1, tightMarking: false, freeRole: false });


/** Kan spilleren spille i dag? */
export function available(p: Player): boolean {
  return !p.injury && p.banned <= 0 && !p.reserves;
}

/** Spillerens værdi på en plads, inkl. kondition. Bruges af AI og assistenten. */
export function slotValue(p: Player, slot: Slot, considerCondition = true): number {
  const fit = slotFit(p, slot);
  let v = roleScore(p, slotRole(slot)) * fitFactor(fit);
  if (considerCondition) v *= 0.55 + 0.45 * Math.min(1, p.condition / 100);
  return v;
}

/** Grådig opstilling: bedste spiller-plads-par først. */
export function pickLineup(players: Player[], slots: Slot[], considerCondition = true, named: number = benchSize()): { lineup: number[]; bench: number[] } {
  const avail = players.filter(available);
  const pairs: [number, number, number][] = [];
  for (let s = 0; s < slots.length; s++) {
    for (let i = 0; i < avail.length; i++) {
      pairs.push([slotValue(avail[i], slots[s], considerCondition), i, s]);
    }
  }
  pairs.sort((a, b) => b[0] - a[0]);
  const lineup = slots.map(() => 0);
  const used = new Set<number>();
  let filled = 0;
  for (const [, i, s] of pairs) {
    if (filled === slots.length) break;
    if (lineup[s] || used.has(i)) continue;
    lineup[s] = avail[i].id;
    used.add(i);
    filled++;
  }
  // Bænk: reservemålmand + bedste rest efter alsidighed
  const rest = avail.filter((_, i) => !used.has(i));
  const bench: number[] = [];
  const gk = rest.filter((p) => p.pos[0] >= 15).sort((a, b) => b.ca - a.ca)[0];
  if (gk) bench.push(gk.id);
  const others = rest
    .filter((p) => p !== gk)
    .sort((a, b) => b.ca * (0.6 + 0.4 * b.condition / 100) - a.ca * (0.6 + 0.4 * a.condition / 100));
  // sørg for spredning: forsvar, midtbane, angreb
  const want = ['D', 'M', 'ST', 'AM', 'DM'];
  for (const w of want) {
    if (bench.length >= named) break;
    const idx = others.findIndex((p) => p.pos[['GK', 'SW', 'D', 'DM', 'M', 'AM', 'ST', 'WB'].indexOf(w)] >= 15);
    if (idx >= 0) bench.push(others.splice(idx, 1)[0].id);
  }
  while (bench.length < named && others.length) bench.push(others.shift()!.id);
  return { lineup, bench };
}

/** En tom liste er et fravalg. Ældre taktikker har kun én straffeskytte. */
export function penaltyOrder(t: Tactic): number[] {
  return t.penOrder ?? (t.penalties ? [t.penalties] : []);
}

/** Enkeltvalget i kampens Rediger-menu flytter spilleren forrest i en evt.
 * liste. De øvrige skytter beholder rækkefølgen, også ved en udskiftning. */
export function withPenaltyTaker(t: Tactic, id: number): Tactic {
  const penOrder = id ? [id, ...(t.penOrder ?? []).filter(x => x !== id)].slice(0, 50) : [];
  return { ...t, penalties: id, penOrder };
}

/** Udfyld en taktik med opstilling, kaptajn og dødboldsskytter */
export function autoSelect(t: Tactic, players: Player[], considerCondition = true, named: number = benchSize()): Tactic {
  const { lineup, bench } = pickLineup(players, t.slots, considerCondition, named);
  const byId = new Map(players.map((p) => [p.id, p]));
  const xi = lineup.map((id) => byId.get(id)).filter(Boolean) as Player[];
  const best = (f: (p: Player) => number) => xi.slice().sort((a, b) => f(b) - f(a))[0]?.id ?? 0;
  return {
    ...t,
    lineup,
    bench,
    captain: best((p) => p.attrs[21] * 2 + p.ca / 20),
    penalties: best((p) => p.attrs[8] + p.attrs[2] * 0.3),
    freeKicks: best((p) => p.attrs[10]),
    corners: best((p) => p.attrs[11]),
  };
}

/** Roller i egen trup. Bevar rækkefølgen af straffeskytterne og de fire faste pladser til andetvalg. */
function keepRoles(t: Tactic, keep: (id: number) => boolean): Tactic {
  const ok = (id: number | undefined) => (id && keep(id) ? id : 0);
  const r: Tactic = { ...t, captain: ok(t.captain), penalties: ok(t.penalties), freeKicks: ok(t.freeKicks), corners: ok(t.corners) };
  if (t.freeKicksR !== undefined) r.freeKicksR = ok(t.freeKicksR);
  if (t.cornersR !== undefined) r.cornersR = ok(t.cornersR);
  if (t.takers2) r.takers2 = t.takers2.map(ok);
  if (t.penOrder) {
    r.penOrder = t.penOrder.filter(keep);
    if (t.penalties && !r.penalties) r.penalties = r.penOrder[0] ?? 0;
  }
  if (t.team.playmaker && !keep(t.team.playmaker)) r.team = { ...r.team, playmaker: undefined };
  if (t.team.targetMan && !keep(t.team.targetMan)) r.team = { ...r.team, targetMan: undefined };
  return r;
}

/** Ved en afgang er resten af taktikken, også instruktioner mod næste modstander, stadig gyldig. */
export function dropFromSquad(t: Tactic, pid: number): Tactic {
  const keep = (id: number) => id !== pid;
  return { ...keepRoles(t, keep), lineup: t.lineup.map(id => id === pid ? 0 : id), bench: t.bench.filter(keep) };
}

/** Jobskifte og indlæsning: nulstil også instruktioner mod den tidligere modstander. */
export function dropForeignRoles(t: Tactic, squadIds: Set<number>): Tactic {
  const r = keepRoles(t, id => squadIds.has(id));
  if (t.opp) r.opp = undefined;
  return r;
}

/** Rens taktik for spillere der ikke længere er tilgængelige */
export function validateTactic(t: Tactic, players: Player[]): Tactic {
  const ids = new Set(players.filter(available).map((p) => p.id));
  const lineup = t.lineup.map((id) => (ids.has(id) ? id : 0));
  const bench = t.bench.filter((id) => ids.has(id) && !lineup.includes(id));
  return { ...t, lineup, bench };
}

export function lineupComplete(t: Tactic): boolean {
  return t.lineup.every((id) => id > 0) && new Set(t.lineup).size === t.lineup.length;
}
