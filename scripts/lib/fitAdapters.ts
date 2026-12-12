// Omvendt adapter (exact-objports 10/12): billede → Player/FitCtx for spillets objektporte i cmFitness.ts (Injury-objektet [0xb63d28]),
// så exact-phase --port kan køre SPILLETS port (GameState/Player) i stedet for den oversatte funktion og sammenligne rand og kald med oraklet.
// Felter (noten ~/cm0102-engine/notes/cm-fitness.md): Injury this: [+0] 31-bytes poster pr. staff-id, [+4] 48-bytes skader.
//   post +0 Date (dag s16, år s16, skudår s32), +8 Fitness s16, +0xa kampkondition s16, +0xc træthed s16, +0xe skadeindeks s32 (−1),
//   +0x12 tilbagevendende type (0xff), +0x13 niveau, +0x1c, +0x1d seneste type (0xff), +0x1e træningsbelastning.
//   skade +0 type, +0x20 startdato, +0x28/+0x2a/+0x2c/+0x2e s16.
// Spilleren: staff +0x10 fødselsdato, +0x39 klub (→ club +0x53 nation → nation +0 id), +0x5b professionalisme, +0x24 landsholdets klub,
// +0x61 spillerpost (+0xf GK, +0x2d skadesbenægtelse, +0x34 naturlig form, +0x3c udholdenhed, +0x44 arbejdsrate); rækken [0xae2d0c] +0xa
// indkøringsbyten (Player.cmStaffState). Personer med id ≥ [0xae2364] er spillets virtuelle (fyldspillere/genererede) – ingen post.
// Portens resultat skrives tilbage i posten (dato, Fitness, kampkondition, træthed) og rækkens +0xa. Kald, hvor porten ville afslutte
// skaden (0x62e700 – helet), kører de oversatte instruktioner (null) og tælles i FIT_STATS.fallback.
import type { CmCtx } from '../../src/game/cmMem';
import type { GameState, Player } from '../../src/game/types';
import { ATTRS } from '../../src/game/attributes';
import { applyMatchEffects, updateFitness, recoverFatigue, chooseInjuryType, closeSeason, injuryStatus, currentInjury, fatigue, matchCondition, condition, dateGap, type CmFit, type FitCtx } from '../../src/game/cmFitness';
import type { PortAd } from './portAdapters';
import type { X86 } from '../../src/game/cmGen/x86';

type M = CmCtx['m'];
const leap = (y: number) => ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 1 : 0);
const dateOf = (day: number, year: number) => Math.round(Date.UTC(year, 0, 1) / 86400000) + day;
const rdDate = (m: M, a: number) => dateOf(m.s16(a), m.s16(a + 2));
function wrDate(m: M, a: number, dn: number) {
  const d = new Date(dn * 86400000), y = d.getUTCFullYear();
  m.w16(a, dn - dateOf(0, y)); m.w16(a + 2, y); m.w32(a + 4, leap(y));
}
const iso = (dn: number) => new Date(dn * 86400000).toISOString().slice(0, 10);
const AI = (k: string) => ATTRS.indexOf(k as never);
const STAFF_SZ = 0x6e, CLUB_SZ = 0x245, ROW_SZ = 79;

export const FIT_STATS = { calls: 0, fallback: 0, nul: 0, dbg: 0 };

interface Built { p: Player; c: FitCtx; id: number; rec: number; st: number }
/** spilleren og konteksten af billedet: ecx = Injury-objektet, st = personens post (0x62c680-familien) eller id (0x62c2f0) */
function build(cp: CmCtx, inj: number, id: number, stP?: number): Built {
  const m = cp.m;
  // 0x62c680-familien: posten findes af personens +0 (id), ikke af pegerens plads i tabellen (0x62c73e)
  const st = stP !== undefined ? stP >>> 0 : (m.u32(0xae23bc) + STAFF_SZ * id) >>> 0, pr = m.u32(st + 0x61) >>> 0;
  const rec = (m.u32(inj) + 31 * id) >>> 0;
  const today = dateOf(m.s16(0xae2c90), m.s16(0xae2c92));
  const attrs = new Array(ATTRS.length).fill(10);
  if (pr) for (const [k, o] of [['naturalFitness', 0x34], ['injuryProneness', 0x2d], ['stamina', 0x3c], ['workRate', 0x44]] as const) attrs[AI(k)] = m.s8(pr + o);
  attrs[AI('professionalism')] = m.s8(st + 0x5b);
  const clubP = m.u32(st + 0x39) >>> 0, clubs: Record<number, { nation: number }> = {};
  let club: number | undefined;
  if (clubP) {
    club = Math.round((clubP - (m.u32(0xae23b4) >>> 0)) / CLUB_SZ) + 1;   // +1: spillets klub-id'er er ≠ 0 (p.club ? …)
    const np = m.u32(clubP + 0x53) >>> 0;
    clubs[club] = { nation: np ? m.s32(np) : -1 };
  }
  const virtual = id >= m.s32(0xae2364);
  const ix = m.s32(rec + 0xe), ia = (m.u32(inj + 4) + 48 * ix) >>> 0;
  const u8f = (a: number) => { const v = m.u8(a); return v === 0xff ? -1 : v; };
  const fit: CmFit = {
    d: rdDate(m, rec), f: m.s16(rec + 8), mc: m.s16(rec + 0xa), fat: m.s16(rec + 0xc),
    inj: ix >= 0 ? { t: m.u8(ia), d: rdDate(m, ia + 0x20), w28: m.s16(ia + 0x28), w2a: m.s16(ia + 0x2a), w2c: m.s16(ia + 0x2c), w2e: m.s16(ia + 0x2e) } : null,
    rt: u8f(rec + 0x12), rl: m.u8(rec + 0x13), b1c: m.u8(rec + 0x1c), lt: u8f(rec + 0x1d), load: m.u8(rec + 0x1e),
  };
  const dob = m.s16(st + 0x12) > 0 ? iso(rdDate(m, st + 0x10)) : '';
  const p = {
    id, dob, attrs, pos: [pr ? m.s8(pr + 0xf) : 1], club, virtual, regen: false,
    cmFit: virtual ? undefined : fit, cmStaffState: m.u8((m.u32(0xae2d0c) + ROW_SZ * id + 0xa) >>> 0),
  } as unknown as Player;
  const g = { clubs, date: iso(today) } as unknown as GameState;
  // 0x62c8c0–0x62c937: staff +0x24 ≠ 0 og 0x76e040's dato efter i dag (de oversatte funktioner via cp.call, thiscall [0xb74318])
  const onDuty = () => {
    const ic = m.u32(st + 0x24) >>> 0;
    if (!ic) return false;
    const al = cp.call(0x76d780, ic, m.u8(st + 0x5e) & 8) & 0xff;
    const dp = cp.call(0x76e040, m.u32(0xb74318), m.u32(ic + 0x53), al) >>> 0;
    const y = m.u16(dp + 2), ty = m.u16(0xae2c92);
    return y > ty ? true : y < ty ? false : m.s16(dp) > m.s16(0xae2c90);
  };
  // club +0x1db ≠ −1: klubben er med i en europæisk turnering (0x62cf00) – kun personens egen klub kendes
  const inEurope = (cl: number) => cl === club && !!clubP && m.s32(clubP + 0x1db) !== -1;
  const c = { g, today, rand: (n: number) => cp.rand(n), onDuty, inEurope, job: () => m.u8(st + 0x3d) } as unknown as FitCtx;
  return { p, c, id, rec, st };
}
function writeBack(cp: CmCtx, b: Built) {
  const m = cp.m, r = b.p.cmFit;
  if (r) { wrDate(m, b.rec, r.d); m.w16(b.rec + 8, r.f); m.w16(b.rec + 0xa, r.mc); m.w16(b.rec + 0xc, r.fat); }
  m.w8((m.u32(0xae2d0c) + ROW_SZ * b.id + 0xa) >>> 0, (b.p.cmStaffState ?? 0) & 0xff);
}
/** 0x62c680's helede gren (D ≥ +0x28) kalder 0x62e700 (endInjury: historikfil, nyhed, frigivelse af skaden) – ikke i adapteren */
const healed = (b: Built) => { const r = b.p.cmFit; return !!r?.inj && r.d !== b.c.today && dateGap(b.c.today, r.inj.d) >= r.inj.w28; };

/** spillerposten-familien (thiscall Injury, arg0 = staff-peger) – svaret af porten (r) og efter skrivningen */
function viaStaff(name: string, run: (b: Built) => number | undefined): PortAd['f'] {
  return (cp, ecx, ar) => {
    FIT_STATS.calls++;
    if (!ar[0]) { FIT_STATS.nul++; return null as unknown as number; }   // staff = NULL: de oversatte instruktioner (originalens tidlige udgang)
    const b = build(cp, ecx >>> 0, cp.m.s32(ar[0] >>> 0), ar[0]);
    if (healed(b)) { FIT_STATS.fallback++; return null as unknown as number; }
    seasonCache(cp, b);
    let nr = 0; const ns: number[] = []; const r0 = b.c.rand; b.c.rand = (n) => { nr++; ns.push(n); return r0(n); };
    const st0 = b.p.cmStaffState, d0 = b.p.cmFit?.d, nr0 = (globalThis as unknown as { __nr?: () => number }).__nr?.();
    const v = run(b); writeBack(cp, b);
    if (process.env.FITDBG && ns.some((n) => n !== 2) && FIT_STATS.dbg++ < 80) console.log(`FITDBG #${nr0} ${name} id ${b.id} klub ${b.p.club} nation ${b.c.g.clubs[b.p.club!]?.nation} i dag ${b.c.today} post ${d0} rand ${ns.join(',')} staffState ${st0}→${b.p.cmStaffState} prof ${b.p.attrs[AI('professionalism')]} duty ${b.c.onDuty?.(b.p)} 669bd0 ${dbgSeason(cp, b.id)}`);
    return v;
  };
}
function dbgSeason(cp: CmCtx, id: number) {
  const m = cp.m, st = (m.u32(0xae23bc) + STAFF_SZ * id) >>> 0;
  const v = cp.call(0x669bd0, m.u32(st + 0x39), 0xb63d18, 0xb63d20);
  return `i sæson ${v} start ${m.s16(0xb63d18)}/${m.s16(0xb63d1a)} slut ${m.s16(0xb63d20)}/${m.s16(0xb63d22)} i dag ${m.s16(0xae2c90)}/${m.s16(0xae2c92)}`;
}
/** 0x62c937–0x62c9a4: Injury-objektets sæsoncache (klub [0xb63d2c], dato [0xb63d08], i sommerpausen [0xb63d30], start/slut [0xb63d18]/[0xb63d20]) –
 *  spillets port har ingen cache (clubSeason er ren), men de oversatte 0x62c680-kald senere i fasen læser den: den føres som i originalen
 *  (0x669bd0 kaldes på samme betingelse: ny dag, ingen skade, klub, ikke på landsholdsophold, cachen gælder en anden klub/dato) */
function seasonCache(cp: CmCtx, b: Built) {
  const m = cp.m, r = b.p.cmFit;
  if (!r || r.d === b.c.today || r.inj || b.p.club === undefined) return;
  if (b.c.onDuty?.(b.p)) return;
  const club = m.u32(b.st + 0x39) >>> 0;
  if (club === m.u32(0xb63d2c) >>> 0 && m.u16(0xb63d0a) === m.u16(0xae2c92) && m.u16(0xb63d08) === m.u16(0xae2c90)) return;
  const v = cp.call(0x669bd0, club, 0xb63d18, 0xb63d20);
  m.w32(0xb63d30, v ? 0 : 1); m.w32(0xb63d2c, club);
  m.w32(0xb63d08, m.u32(0xae2c90)); m.w32(0xb63d0c, m.u32(0xae2c94));
}

// exact-postmatch3 (12/12): Injury::apply_match_effects 0x62c080 – blokporten 0x62c0df–0x62c1db (pr. kamptrupspiller: minutterne af resultatposten,
// trætheden og 0x62bd10) → spillets applyMatchEffects med én post (ingen knocks i adapterens proces: skadegrenen 0x62c1db– kører oversat).
// Registre ved blokken: edx = post +0x30 (posten à 0x49 bytes fra resultat +0x190, +0x625 pr. hold), cl = pladsen k, esi = staff, edi = resultatet
// (+0x4c engine+0, +0x4d kampens længde), ebp = Injury, [esp+0x34] = fixture (+0x40 hjemmesidens førsteholdsflag). Ud: edi = post +0x30, ebx = fixture.
// Minutterne (0x62c0df–0x62c127) er adapterens del (spillets svar er MatchLine.minutes fra kampmotoren); PMSAB=1: trætheden +1 (kontrol).
export const PM_STATS = { n: 0, minutes: new Map<number, number>() };
process.on('exit', () => { if (PM_STATS.n) console.log(`PM 0x62c0df: ${PM_STATS.n} spillere, minutter ${[...PM_STATS.minutes].sort((a, b) => a[0] - b[0]).map(([k, v]) => `${k}:${v}`).join(' ')}`); });
const s8b = (v: number) => (v << 24) >> 24;
function matchEffectsBlock(cp: CmCtx, R: X86): number {
  const m = cp.m, r30 = R.edx >>> 0, k = s8b(R.ecx & 0xff), res = R.edi >>> 0, st = R.esi >>> 0, fx = m.u32((R.esp + 0x34) >>> 0) >>> 0;
  if (process.env.PMDBG) console.log(`PMDBG rec ${(m.u32(R.ebp >>> 0) >>> 0).toString(16)} k ${k} st ${st.toString(16)} id ${m.s32(st)} r30 ${r30.toString(16)} esp ${(R.esp>>>0).toString(16)} fx ${fx.toString(16)} ebp ${(R.ebp>>>0).toString(16)}`);
  if (!st) return 0;
  const played = () => s8b(m.u8(r30 + 4)) > -1 ? m.u8(r30 + 4) : s8b(m.u8(r30)) > -1 ? m.u8(r30) : m.u8(res + 0x4d);
  let bl: number;
  if (k < 11) bl = m.u8(res + 0x4c) ? 0x5a : played();
  else { const al = m.u8(r30 + 2); bl = al === 0xff ? 0 : (played() - al) & 0xff; }
  const b = build(cp, R.ebp >>> 0, m.s32(st), st);
  (b.c.g as { cmFitStart?: string }).cmFitStart = iso(rdDate(m, 0xdd6ec8));
  applyMatchEffects(b.c, [{ p: b.p, starter: k < 11, minutes: s8b(bl), cond: m.s16(r30 + 6), hurt: false }], m.u8(fx + 0x40) !== 0, -1);
  if (process.env.PMSAB === '1' && b.p.cmFit) b.p.cmFit.fat += 1;
  writeBack(cp, b);
  PM_STATS.n++; PM_STATS.minutes.set(s8b(bl), (PM_STATS.minutes.get(s8b(bl)) ?? 0) + 1);
  R.edi = r30 | 0; R.ebx = fx | 0; R.ecx = R.ebp;
  // 0x62c1db–0x62c1e0 (ikke en egen etiket i den oversatte): mov al, [edi − 0x11] (resultat +0x1f, båret ud skadet); je 0x62c29f
  R.eax = (R.eax & 0xffffff00) | m.u8(r30 - 0x11);
  return m.u8(r30 - 0x11) ? 0x62c1e6 : 0x62c29f;
}

export function fitAdapters(closure: Set<number>): PortAd[] {
  const out: PortAd[] = [];
  const add = (adr: number, name: string, f: PortAd['f']) => { if (closure.has(adr)) out.push({ adr, name: `cmFitness.${name} (fitAdapters)`, f }); };
  add(0x62c680, 'updateFitness', viaStaff('updateFitness', (b) => { updateFitness(b.c, b.p); return undefined; }));
  add(0x62c400, 'injuryStatus', viaStaff('injuryStatus', (b) => injuryStatus(b.c, b.p)));
  add(0x62c510, 'matchCondition', viaStaff('matchCondition', (b) => matchCondition(b.c, b.p)));
  add(0x62c590, 'condition', (cp, ecx, ar) => viaStaff('condition', (b) => condition(b.c, b.p, !!ar[1]))(cp, ecx, ar));
  add(0x62c3d0, 'fatigue', (cp, ecx, ar) => { FIT_STATS.calls++; const b = build(cp, ecx >>> 0, ar[0]); /* 0x62c3d0(id) – staff-id'et, ikke pegeren */ return fatigue(b.p); });
  add(0x62ed70, 'currentInjury', (cp, ecx, ar) => viaStaff('currentInjury', (b) => {
    const e = currentInjury(b.c, b.p);
    return e ? (cp.m.u32(((ecx >>> 0) + 4) >>> 0) + 48 * cp.m.s32(b.rec + 0xe)) >>> 0 : 0;
  })(cp, ecx, ar));
  // 0x62c2f0(id) – arg0 er staff-id'et, ikke pegeren
  add(0x62c2f0, 'recoverFatigue', (cp, ecx, ar) => { FIT_STATS.calls++; const b = build(cp, ecx >>> 0, ar[0]); recoverFatigue(b.c, b.p); writeBack(cp, b); return undefined; });
  // exact-injury (10/12): 0x62d140(kategori, sværhed, staff) – Injury::choose_injury_type (thiscall), svaret er typen (al; −1 = 0xff)
  add(0x62d140, 'chooseInjuryType', (cp, ecx, ar) => { FIT_STATS.calls++;
    const b = build(cp, ecx >>> 0, cp.m.s32(ar[2] >>> 0), ar[2]);
    if (healed(b)) { FIT_STATS.fallback++; return null as unknown as number; }
    seasonCache(cp, b);   // 0x62d140 → 0x62ed70 → 0x62c680 fører sæsoncachen
    const v = chooseInjuryType(b.c, (ar[0] << 24) >> 24, ar[1] | 0, b.p); writeBack(cp, b); return v & 0xff; });
  // 0x62ce30(staff) – sommerpausen inden for 40 dage efter sæsonens slut (closeSeason)
  add(0x62ce30, 'closeSeason', (cp, ecx, ar) => { FIT_STATS.calls++;
    if (!ar[0]) { FIT_STATS.nul++; return null as unknown as number; }
    const b = build(cp, ecx >>> 0, cp.m.s32(ar[0] >>> 0), ar[0]); return closeSeason(b.c, b.p) ? 1 : 0; });
  if (closure.has(0x62c080)) out.push({ adr: 0x62c0df, name: 'cmFitness.applyMatchEffects (blok 0x62c0df–0x62c1db i 0x62c080)', blk: { pc: 0x62c0df, end: 0x62c1dc, f: matchEffectsBlock }, f: () => 0 } as PortAd);
  return out;
}
