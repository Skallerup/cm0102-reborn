// Blokporte for kampdagens efterkamp (exact-postmatch 12/12): organernes kortregler (RulingBody vtbl+8, kaldt af 0x7e7ff0 for hver kampspiller) –
// spillets cmDiscipline.ts (englandCards/europeCards) mod den oversatte funktion (exact-phase --phase 6b4360 --port <pc>).
//  0x7dd487–0x7dd4cf  Europa 0x7dd450: esi = kampposten (+0 spiller-id, +0x2c gule, +0x2d rødt), ecx = organet; tælleren 0x7e82e0(id, 1) +4.
//                     Ud: bl = kampe, [esp+0xb] = grund, [esp+0x38] = antal; (kun med kort: 0x7dd47a/0x7dd481).
//  0x7dd0c9–0x7dd1fd  England 0x7dd010: Date(1, 2, år + 1) → [esp+0x24] (0x7dd0da) og tælleren 0x7e82e0(id, 1) med ecx = edi = organet, ebp = kampen (+0x28/+0x2a dato, +0x2c år),
//                     koderne +0x2e/+0x2f. Ud: bl = kampe, [esp+0x13] = grund, [esp+0x64] = antal, edi = tælleren; tællerne +4/+5.
//                     Spillet tager året fra g.season – her kampens +0x2c (som originalen), datoen fra kampen.
import type { CmCtx } from '../../src/game/cmMem';
import { TRACE, type X86 } from '../../src/game/cmGen/x86';
import type { GameState, Player, Fixture } from '../../src/game/types';
import { cmCardRules } from '../../src/game/cmDiscipline';
import { cmRoundPrize } from '../../src/game/cmFinance';
import type { Club } from '../../src/game/types';
import type { BlockPort } from './blockAdapters';
import type { PortAd } from './portAdapters';

/** kampposten → spillets PlayerMatchLine (cy = +0x2c, red = +0x2d, cw = +0x2e/+0x2f) → cardOf */
const card = (m: CmCtx['m'], esi: number) => cmCardRules.cardOf({ cy: m.u8(esi + 0x2c), red: m.u8(esi + 0x2d) !== 0, cw: [m.u8(esi + 0x2e), m.u8(esi + 0x2f)] } as never);
/** DISCSAB=1: kontrollen – én kamp mere i hver karantæne skal fanges */
const SAB = process.env.DISCSAB === '1';
export const DISC_STATS = { eur: 0, eng: 0, bans: 0, shEq: 0, shNe: 0 };
process.on('exit', () => { if (DISC_STATS.eur || DISC_STATS.eng) console.log(`DISC europa ${DISC_STATS.eur} england ${DISC_STATS.eng} karantæner ${DISC_STATS.bans}` + (SH ? ` skygge ens ${DISC_STATS.shEq} afv ${DISC_STATS.shNe}` : '')); });
/** DISCSHADOW=1: blokken regner spillets svar uden at skrive, den oversatte kører, og ved blokkens slut sammenlignes bl/grund/antal/tællerne */
const SH = process.env.DISCSHADOW === '1';
let pend: { end: number; ent: number; bl: number; why: number; n: number; whyA: number; nA: number; e: [number, number] } | null = null;
let wrapped = false;
function shadowEnd() {
  if (wrapped) return; wrapped = true;
  const orig = TRACE.f!;
  TRACE.f = (pc: number, R: X86) => {
    if (pend && pc === pend.end) {
      const P = pend, m = memRef!; pend = null;
      const bl = R.ebx & 0xff, esp = R.esp >>> 0;
      const got = [bl, bl ? m.u8(esp + P.whyA) : -1, bl ? m.u8(esp + P.nA) : -1, m.u8(P.ent + 4), m.u8(P.ent + 5)].join();
      const want = [P.bl, P.bl ? P.why : -1, P.bl ? P.n : -1, P.e[0], P.e[1]].join();
      if (got === want) DISC_STATS.shEq++; else { DISC_STATS.shNe++; console.log(`DISC afv ${pc.toString(16)}: oversat ${got} spillet ${want}`); }
    }
    return orig(pc, R);
  };
}
let memRef: CmCtx['m'] | null = null;
const iso = (day: number, year: number) => new Date(Date.UTC(year, 0, 1) + day * 86400000).toISOString().slice(0, 10);
const fakeG = (pid: number, rb: number, e: [number, number], season: number, date: string) =>
  ({ season, date, cmDisc: { bans: {}, ent: { [pid]: { [rb]: e } }, appeals: [], clubAp: {} } }) as unknown as GameState;

function eurBlock(c: CmCtx, R: X86): number {
  const m = c.m, esp = R.esp >>> 0, esi = R.esi >>> 0;
  const yel = m.u8(esi + 0x2c), red = m.u8(esi + 0x2d);
  if (!yel && !red) return 0x7dd58a;
  const pid = m.s32(esi), ent = c.call(0x7e82e0, R.ecx >>> 0, pid, 1) >>> 0;
  R.eax = ent | 0;
  const e: [number, number] = [m.u8(ent + 4), m.u8(ent + 5)];
  const g = fakeG(pid, 1, e, 0, '2001-01-01');
  const ban = cmCardRules.europeCards(g, { id: pid } as Player, card(m, esi));
  DISC_STATS.eur++;
  if (SH) { memRef = m; shadowEnd(); pend = { end: 0x7dd4cf, ent, bl: ((ban?.m ?? 0) + (ban && SAB ? 1 : 0)) & 0xff, why: (ban?.why ?? 0xff) & 0xff, n: (ban?.n ?? 0) & 0xff, whyA: 0xb, nA: 0x38, e }; return 0; }
  m.w8(ent + 4, e[0]); m.w8(ent + 5, e[1]);
  R.ebx = (R.ebx & ~0xff) | (((ban?.m ?? 0) + (ban && SAB ? 1 : 0)) & 0xff);
  if (ban) { DISC_STATS.bans++; m.w8(esp + 0xb, ban.why); m.w8(esp + 0x38, ban.n); }
  return 0x7dd4cf;
}

function engBlock(c: CmCtx, R: X86): number {
  const m = c.m, esp = R.esp >>> 0, esi = R.esi >>> 0, ebp = R.ebp >>> 0;
  const yel = m.u8(esi + 0x2c), red = m.u8(esi + 0x2d), pid = m.s32(esi);
  if (!SH) { c.call(0x549f70, esp + 0x24, 1, 2, (R.edx & ~0xffff) | ((m.u16(ebp + 0x2c) + 1) & 0xffff), -1); m.w8(esp + 0x58, 3); }
  const ent = c.call(0x7e82e0, R.edi >>> 0, pid, 1) >>> 0;
  if (!SH) { R.eax = ent | 0; R.edi = ent | 0; }
  const e: [number, number] = [m.u8(ent + 4), m.u8(ent + 5)];
  const date = iso(m.u16(ebp + 0x28), m.u16(ebp + 0x2a));
  const g = fakeG(pid, 9, e, m.s16(ebp + 0x2c), date);
  const ban = cmCardRules.englandCards(g, { id: pid } as Player, card(m, esi), { date } as Fixture);
  DISC_STATS.eng++;
  if (SH) { memRef = m; shadowEnd(); pend = { end: 0x7dd1fd, ent, bl: ((ban?.m ?? 0) + (ban && SAB ? 1 : 0)) & 0xff, why: (ban?.why ?? 0xff) & 0xff, n: (ban?.n ?? 0) & 0xff, whyA: 0x13, nA: 0x64, e }; return 0; }
  m.w8(ent + 4, e[0]); m.w8(ent + 5, e[1]);
  R.ebx = (R.ebx & ~0xff) | (((ban?.m ?? 0) + (ban && SAB ? 1 : 0)) & 0xff);
  if (ban) { DISC_STATS.bans++; m.w8(esp + 0x13, ban.why); m.w8(esp + 0x64, ban.n); }
  return 0x7dd1fd;
}

/** 0x522240 Cup::pay_round_prize_money(vinder, taber, runde, kamp), ecx = pokalen: spillets cmRoundPrize af billedet (puljen +0x28, antal runder +0x3c,
 *  rundeposten [+0xa3] + 0x68·runde: +0x60/+0x64 præmierne, +0x1a kampene). Svarer null (den oversatte kører); puljen efter kørslen sammenlignes
 *  ved afslutningen med spillets (kun gyldigt, når 0x522240 kaldes én gang pr. pokal i fasen). */
const PRIZE: { m: CmCtx['m']; cup: number; want: number; w: number; l: number }[] = [];
process.on('exit', () => { for (const P of PRIZE) { const got = P.m.s32(P.cup + 0x28); console.log(`PRIZE 0x522240 pokal ${P.cup.toString(16)}: præmier ${P.w}/${P.l}, puljen efter oversat ${got} spillet ${P.want} ${got === P.want ? 'ens' : 'AFV'}`); } });
function prizeAd(c: CmCtx, ecx: number, a: number[]): number | null {
  const m = c.m, cup = ecx >>> 0, round = (a[2] << 16) >> 16, ent = (m.u32(cup + 0xa3) >>> 0) + 0x68 * round;
  const g = {} as GameState;
  const w = cmRoundPrize(g, 'k', m.s32(cup + 0x28), m.s32(ent + 0x60), m.s32(ent + 0x64), m.s16(cup + 0x3c), round, m.s16(ent + 0x1a), { id: 0 } as Club, a[1] ? { id: 1 } as Club : undefined);
  const want = (g as unknown as { cmCupFund: Record<string, number> }).cmCupFund.k;
  PRIZE.push({ m, cup, want, w, l: m.s32(cup + 0x28) - want - w });
  return null;
}

export function discAdapters(closure: Set<number>): PortAd[] {
  const r: PortAd[] = [];
  if (closure.has(0x7dd450)) r.push({ adr: 0x7dd487, name: 'cmDiscipline.europeCards (blok 0x7dd487–0x7dd4cf i 0x7dd450)', blk: { pc: 0x7dd487, end: 0x7dd4cf, f: eurBlock, via: [0x7e82e0] }, f: () => 0 });
  if (closure.has(0x7dd010)) r.push({ adr: 0x7dd0c9, name: 'cmDiscipline.englandCards (blok 0x7dd0c9–0x7dd1fd i 0x7dd010)', blk: { pc: 0x7dd0c9, end: 0x7dd1fd, f: engBlock, via: [0x549f70, 0x7e82e0] }, f: () => 0 });
  if (closure.has(0x522240)) (r as PortAd[]).push({ adr: 0x522240, name: 'cmFinance.cmRoundPrize (0x522240 af billedet, puljen sammenlignes)', f: prizeAd as PortAd['f'] });
  return r;
}
