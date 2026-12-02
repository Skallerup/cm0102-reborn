// CM 01/02's taktikbane (Overview): skærmpunktet for en plads, 0x8ad780(mask, l, t, r, b, &x, &y, wide) i banens rektangel.
//  Rækker fra egen baglinje (H = banens højde): GK 10 px, SW H/12 + 15, D H/6 + 20, DM H/3 + 10, M H/2, AM 2H/3, F 5H/6 – målt i
//  originalens billeder (32–44.png) som andel af banens linjer: 4,1 / 13,6 / 23,2 / 37,3 / 51,4 / 68,0 / 84,8 %.
//  Kolonner (W = bredden): L, LC, C, RC, R = 1/8, 3/8, 1/2, 5/8, 7/8 – eller 1/10, 3/10, 1/2, 7/10, 9/10 (wide), når rækken har en
//  central plads (0x5b2e80: en af de 11 masker i samme række med kolonnebit 0x200). Pladserne står derfor altid på lige linjer.
import { GRID_X, GRID_Y } from '../../game/tactics';

type Pt = { pos?: string; x: number; y: number };
const ROW = [13.6, 23.2, 37.3, 51.4, 68.0, 84.8];
const GK_ROW = 4.1;
const COL = [12.5, 37.5, 50, 62.5, 87.5], COL_WIDE = [10, 30, 50, 70, 90];
const near = (a: number[], v: number) => a.reduce((b, c, i) => (Math.abs(c - v) < Math.abs(a[b] - v) ? i : b), 0);
const rowOf = (s: Pt) => near(GRID_X, s.x), colOf = (s: Pt) => near(GRID_Y, s.y);

/** banens linjer i den tegnede svg (viewBox 68 × 100: rektanglet 1..67 × 1..99) */
const toL = (f: number) => (1 + (f * 66) / 100) / 0.68;
const toT = (f: number) => 99 - f * 0.98;

/** Pladsens punkt i procent af banefeltet (left, top) – `slots` = holdets pladser (rækkens centrale plads afgør bredden) */
export function pitchPoint(s: Pt, slots: Pt[]): { l: number; t: number } {
  if (s.pos === 'GK') return { l: toL(50), t: toT(GK_ROW) };
  const r = rowOf(s), c = colOf(s);
  const wide = slots.some((o) => o.pos !== 'GK' && rowOf(o) === r && colOf(o) === 2);
  return { l: toL((wide ? COL_WIDE : COL)[c]), t: toT(ROW[r]) };
}

/** Omvendt: et punkt på banen (procent) → spillets koordinater (x dybde 0..100, y side 0..100), stykkevis lineært mellem rækkerne */
export function fromPitch(l: number, tp: number): { x: number; y: number } {
  const f = (99 - tp) / 0.98;
  const xs = [GK_ROW, ...ROW], gx = [4, ...GRID_X];
  let x: number;
  if (f <= xs[0]) x = gx[0];
  else if (f >= xs[xs.length - 1]) x = gx[gx.length - 1] + (f - xs[xs.length - 1]);
  else { let i = 0; while (f > xs[i + 1]) i++; x = gx[i] + ((f - xs[i]) / (xs[i + 1] - xs[i])) * (gx[i + 1] - gx[i]); }
  const y = ((l * 0.68 - 1) * 100) / 66;
  return { x: Math.max(10, Math.min(90, x)), y: Math.max(4, Math.min(96, y)) };
}
