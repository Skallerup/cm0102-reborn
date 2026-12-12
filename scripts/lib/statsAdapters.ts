// exact-pmfx (12/12): efterkampens PlayerStats 0x7c0d70(fixture, resultat) (thiscall PlayerStats [0xb74350]) i skygge mod spillets
// cmPlayerData.recordPlayerMatch. Adapteren læser posterne før, lader den oversatte køre (cp.call på egen adresse = den oversatte, rand og
// lockstep som i grundkørslen), læser posterne efter og regner spillets svar af før-tilstanden. Kategorien tages af den oversattes udfald
// (kategorivalget – rand(9) for −2, turneringstype – sammenlignes ikke her). STATSSAB=1: spillets kampe +1 (kontrol).
// Hukommelsen (noten cm-player-data.md): indeks obj+0x30 à 39 B (seks slots s32 pr. kategori 1–6, form +0x24..+0x26, +0x20/+0x22 ligakampe/-mål
// som words), poster obj+4 à 32 B; spillerens indeks = u32([0xae23c4] + 70·post+4). Resultatposten à 0x49 B fra resultat +0x190 (+0x625 pr. hold).
import type { CmCtx } from '../../src/game/cmMem';
import type { GameState, Player } from '../../src/game/types';
import { recordPlayerMatch, ST, type StatLine, contractAfterMatch, contractNotPlayed, setCmPlayerCtx, contractBl } from '../../src/game/cmPlayerData';
import { ATTRS } from '../../src/game/attributes';
import { ageOn } from '../../src/game/dates';
import { implGet, implIsGen, registerImpl, FASTHOST } from '../../src/game/cmGen/x86';
import { memRand } from './memRand';
import type { PortAd } from './portAdapters';

type M = CmCtx['m'];
export const STATS_STATS = { calls: 0, players: 0, bad: 0, fields: new Map<string, number>(), ex: [] as string[], lg: [0, 0], k3b: [0, 0] };
process.on('exit', () => {
  if (!STATS_STATS.calls) return;
  console.log(`STATS 0x7c0d70: ${STATS_STATS.calls} kald, ${STATS_STATS.players} spillere, ${STATS_STATS.bad} afvigende (ligakampe/-mål +${STATS_STATS.lg.join('/')}; kontrakt +0x3b +${STATS_STATS.k3b[0]} i ${STATS_STATS.k3b[1]} kontrakter)` +
    (STATS_STATS.fields.size ? ` – felter ${[...STATS_STATS.fields].map(([k, v]) => `${k}:${v}`).join(' ')}` : ''));
  for (const e of STATS_STATS.ex.slice(0, 12)) console.log('  ' + e);
});
const s8 = (v: number) => (v << 24) >> 24;
function idxOf(m: M, post: number): number { return m.u32((m.u32(0xae23c4) + 70 * m.s32(post + 4)) >>> 0) >>> 0; }
function readCats(m: M, obj: number, ix: number): (number[] | null)[] {
  const ent = (m.u32(obj + 0x30) + 39 * ix) >>> 0, out: (number[] | null)[] = [null];
  for (let c = 1; c <= 6; c++) {
    const s = m.s32(ent + 4 * (c - 1));
    if (s <= -1) { out.push(null); continue; }
    const r = (m.u32(obj + 4) + 32 * s) >>> 0, e: number[] = [];
    for (let i = 0; i < 14; i++) e.push(m.u8(r + i));
    for (let i = 0; i < 7; i++) e.push(m.u16(r + 0xe + 2 * i));
    e.push(m.s32(r + 0x1c));
    out.push(e);
  }
  return out;
}
const formOf = (m: M, obj: number, ix: number) => { const ent = (m.u32(obj + 0x30) + 39 * ix) >>> 0; return m.u8(ent + 0x24) | (m.u8(ent + 0x25) << 8) | (m.u8(ent + 0x26) << 16); };
const NAMES = Object.fromEntries(Object.entries(ST).map(([k, v]) => [v, k])) as Record<number, string>;

function shadow(cp: CmCtx, ecx: number, ar: number[]): number {
  const m = cp.m, obj = ecx >>> 0, fx = ar[0] >>> 0, res = ar[1] >>> 0;
  STATS_STATS.calls++;
  if (!fx || !res) return cp.call(0x7c0d70, obj, fx, res);
  const quick = m.u8(res + 0x4c) !== 0;
  const before: { t: number; k: number; post: number; ix: number; cats: (number[] | null)[]; form: number; lg: number[] }[] = [];
  for (let t = 0; t < 2; t++) for (let k = 0; k < 20; k++) {
    const post = (res + 0x190 + 0x625 * t + 0x49 * k) >>> 0;
    if (k > 10 && m.u8(post + 0x32) === 0xff) continue;
    if (m.s32(post) === -1 || m.s32(post + 4) === -1) continue;
    const st = (m.u32(0xae23bc) + 110 * m.s32(post)) >>> 0;
    if (st && m.s32(st) >= m.s32(0xae2364)) continue;   // genererede (0x7c1032)
    const ix = idxOf(m, post);
    const ent = (m.u32(obj + 0x30) + 39 * ix) >>> 0;
    before.push({ t, k, post, ix, cats: readCats(m, obj, ix), form: formOf(m, obj, ix), lg: [m.u16(ent + 0x20), m.u16(ent + 0x22)] });
  }
  const avgA = quick ? 0x20 : 0x10, av0 = [m.f64(obj + avgA), m.f64(obj + avgA + 8)];
  // kontraktens +0x3b (0x7c12b7–0x7c12de: ikke udlejet 0x4cf6d0, hovedkontrakten 0x4cf5a0 → word +1): opslagene fanges under den oversatte
  const k3b = new Map<number, number>();
  const un = hook(0x4cf5a0, (o, c, e, a) => { const k = o(c, e, a) >>> 0; if (k && !k3b.has(k)) k3b.set(k, m.u16(k + 0x3b)); return k; });
  let v: number;
  try { v = cp.call(0x7c0d70, obj, fx, res); } finally { un(); }
  for (const [k, b0] of k3b) { const d = (m.u16(k + 0x3b) - b0) & 0xffff; if (d) { STATS_STATS.k3b[0] += d; STATS_STATS.k3b[1]++; } }
  const av1 = [m.f64(obj + avgA), m.f64(obj + avgA + 8)];
  const gAvg = [...av0];
  for (const b of before) {
    STATS_STATS.players++;
    const after = readCats(m, obj, b.ix), form1 = formOf(m, obj, b.ix);
    // kategorien = den, hvis kampe steg (ikke 6)
    let cat = 0;
    for (let c = 1; c <= 5; c++) if (after[c] && (after[c]![0] !== (b.cats[c]?.[0] ?? 0) || !b.cats[c])) { cat = c; break; }
    const p = b.post, sub = b.k > 10, r = m.u8(p + 0x35);
    const end = s8(m.u8(p + 0x34)) > -1 ? s8(m.u8(p + 0x34)) : s8(m.u8(p + 0x30)) > -1 ? s8(m.u8(p + 0x30)) : m.s16(res + 0x4d);
    const on = s8(m.u8(p + 0x32));
    const line: StatLine = {
      rating: r, goals: m.u8(p + 0x21), minutes: 0, sub, cmMin: !sub ? end : on < 0 ? 0 : end - on,
      passes: m.u8(p + 0x3e), passesOk: m.u8(p + 0x3f), tackles: m.u8(p + 0x42),
      cmr: [m.u8(p + 0x22), m.u8(p + 0x23), m.u8(p + 0x24), m.u8(p + 0x27), m.u8(p + 0x25), m.u8(p + 0x26), m.u8(p + 0x28), m.u8(p + 0x2c), m.u8(p + 0x2d)],
    };
    const gf = m.u8(res + 0x11f + 0x625 * b.t), ga = m.u8(res + 0x11f + 0x625 * (1 - b.t));
    const mom = m.s32(res + 0x3c) === m.s32(p + 4);
    const stats: Record<number, number[]> = {};
    for (let c = 1; c <= 6; c++) if (b.cats[c]) stats[c] = [...b.cats[c]!];
    const pl = { id: m.s32(p), cmStats: stats, cmForm: b.form, pos: [0] } as unknown as Player;
    const g = { cmRatingAvg: [...gAvg], cmRatingAvgQ: [...gAvg] } as unknown as GameState;
    if (cat) recordPlayerMatch(g, pl, cat, line, gf, ga, mom, true, quick);
    const ga2 = quick ? g.cmRatingAvgQ! : g.cmRatingAvg!; gAvg[0] = ga2[0]; gAvg[1] = ga2[1];
    if (process.env.STATSSAB === '1' && cat) pl.cmStats![cat][0]++;
    const diffs: string[] = [];
    if (!cat) diffs.push('kategori?');
    for (let c = 1; c <= 6; c++) {
      const a = after[c], gg = pl.cmStats?.[c];
      if (!a && !gg) continue;
      if (!a || !gg) { diffs.push(`kat${c}:${a ? 'kun oversat' : 'kun spil'}`); continue; }
      for (let i = 0; i < 22; i++) if ((a[i] | 0) !== (gg[i] | 0)) diffs.push(`kat${c}.${NAMES[i]}:${a[i]}/${gg[i]}`);
    }
    if ((pl.cmForm ?? 0) !== form1) diffs.push(`form:${form1.toString(16)}/${(pl.cmForm ?? 0).toString(16)}`);
    // indeks +0x20/+0x22 (0x7c127a–0x7c12a3: kategori 2 eller 0x4b0700(turnering) ≠ 0 → ligakampe +1, ligamål + resultat +0x21) mod spillets
    // p.stats.lgApps/lgGoals (sim.ts: kategori 2 → +1/+mål)
    { const ent = (m.u32(obj + 0x30) + 39 * b.ix) >>> 0, d0 = (m.u16(ent + 0x20) - b.lg[0]) & 0xffff, d1 = (m.u16(ent + 0x22) - b.lg[1]) & 0xffff;
      const g0 = cat === 2 ? 1 : 0, g1 = cat === 2 ? line.goals : 0;
      STATS_STATS.lg[0] += d0; STATS_STATS.lg[1] += d1;
      if (d0 !== g0) diffs.push(`lgApps:${d0}/${g0}`); if (d1 !== g1) diffs.push(`lgGoals:${d1}/${g1}`); }
    if (diffs.length) {
      STATS_STATS.bad++;
      for (const d of diffs) { const k = d.split(':')[0].replace(/^kat\d\./, ''); STATS_STATS.fields.set(k, (STATS_STATS.fields.get(k) ?? 0) + 1); }
      STATS_STATS.ex.push(`staff ${m.s32(p)} t${b.t} k${b.k} kat ${cat} quick ${+quick}: ${diffs.slice(0, 6).join(' ')} (oversat/spil)`);
    }
  }
  if (Math.abs(av1[0] - gAvg[0]) > 1e-9 || Math.abs(av1[1] - gAvg[1]) > 1e-9) {
    STATS_STATS.bad++; STATS_STATS.fields.set('snit', (STATS_STATS.fields.get('snit') ?? 0) + 1);
    STATS_STATS.ex.push(`snit +0x${avgA.toString(16)}: oversat ${av1.join('/')} spil ${gAvg.join('/')}`);
  }
  return v;
}

export function statsAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x7c0d70) ? [{ adr: 0x7c0d70, name: 'cmPlayerData.recordPlayerMatch (skygge, statsAdapters)', f: shadow }] : [];
}

// 0x4ca6d0 CONTRACT_MANAGER::update_after_match (thiscall, fixture, resultat): minutterne bl (0x4ca9e4–0x4caa0d) – starter: +0x30 (ud) > −1 ? +0x30 : 90;
// indskiftet: +0x32 > −1 ? max(90 − +0x32, 0) : 0 – mod spillets cmAfterMatch (line.cmBl = contractBl fra adapter.ts, også hurtigkampe; ellers reserveformlen (minutesOf:
// min(ud, rød, skadet) − ind) : 90; indskiftet max(0, minutesOf)). Skygge: den oversatte kører uændret; tæller poster, hvor bl ≠ spillets.
export const CK_STATS = { calls: 0, posts: 0, bad: 0, content: 0, ex: [] as string[] };
process.on('exit', () => {
  if (!CK_STATS.calls) return;
  console.log(`CK 0x4ca6d0: ${CK_STATS.calls} kald, ${CK_STATS.posts} poster, bl ≠ spillets ${CK_STATS.bad} (heraf over/under 30-grænsen ${CK_STATS.content})`);
  for (const e of CK_STATS.ex.slice(0, 10)) console.log('  ' + e);
});
// exe-siden (0x4ca9e4–0x4caa0d) læst direkte af bytes – med vilje ikke spillets contractBl, så skyggen sammenligner to uafhængige formler
export const exeBl = (k: number, off: number, on: number) => k < 11 ? (off > -1 ? off : 90) : on > -1 ? Math.max(90 - on, 0) : 0;
function ckShadow(cp: CmCtx, ecx: number, ar: number[]): number {
  const m = cp.m, fx = ar[0] >>> 0, res = ar[1] >>> 0;
  CK_STATS.calls++;
  if (fx && res && m.u8(fx + 0x40) && m.u8(fx + 0x41)) {
    for (let t = 0; t < 2; t++) for (let k = 0; k < 20; k++) {
      const p = (res + 0x190 + 0x625 * t + 0x49 * k) >>> 0;
      if (m.s32(p) === -1) continue;
      const on = s8(m.u8(p + 0x32)), off = s8(m.u8(p + 0x30)), red = s8(m.u8(p + 0x34)), inj = s8(m.u8(p + 0x33));
      if (k > 10 && on === -1) continue;
      CK_STATS.posts++;
      const bl = exeBl(k, off, on);
      // spillets cmAfterMatch: line.cmBl fra gittermotoren (adapter.ts) – hel kamp contractBl(sub, ud, ind) af motorens ud/ind-minutter,
      // hurtigkampen (+0x4c ≠ 0, quickDone) contractBl(sub, −1, −1). (Før 12/12 regnede skyggen den gamle reserveformel → «exe 73, spil 90» for
      // udskiftede startere; hurtigkampens skadede starter gav spillet linjens minutter – rettet i adapter.ts)
      const gm = m.u8(res + 0x4c) ? contractBl(k > 10, -1, -1) : contractBl(k > 10, off, on);
      if (gm !== bl) {
        CK_STATS.bad++; if ((gm > 30) !== (bl > 30) && k < 11) CK_STATS.content++;
        CK_STATS.ex.push(`staff ${m.s32(p)} k${k} ud ${off} ind ${on} rød ${red} skadet ${inj}/${m.u8(p + 0x1f)}: exe ${bl} spil ${gm}`);
      }
    }
  }
  if (!(fx && res && m.u8(fx + 0x40) && m.u8(fx + 0x41)) || process.env.CKHAPPY === '0') return cp.call(0x4ca6d0, ecx >>> 0, fx, res);
  return happyShadow(cp, ecx, fx, res);
}

// +0x3d/+0x3e/+0x3f/+0x44/+0x45 (pmfx-happy 12/12): under den oversatte 0x4ca6d0 fanges hvert kontraktopslag 0x4cf5f0(staff, klub) – kontrakten
// før, randtilstanden i hukommelsen (memRand: [0xde1f60]/[0xde1f5c]/[0xad6c30]) – og svarene fra 0x62c400 (skade) og 0x4cbb60 (placering).
// Bagefter køres spillets contractAfterMatch (spillede/ubrugte udskiftere) hhv. contractNotPlayed (resten af truppen) pr. opslag på en kopi
// af kontrakten med randtilstanden fra opslaget (samme rand-række som den oversatte), og kontraktens bytes sammenlignes. Randtilstanden og
// hukommelsen sættes tilbage bagefter (den oversatte = oraklet).
export const HAPPY_STATS = { posts: 0, bad: 0, fields: new Map<string, number>(), ex: [] as string[], age: 0, err: 0 };
process.on('exit', () => {
  if (!HAPPY_STATS.posts) return;
  console.log(`HAPPY 0x4ca6d0: ${HAPPY_STATS.posts} kontrakter, ${HAPPY_STATS.bad} afvigende${HAPPY_STATS.fields.size ? ' – ' + [...HAPPY_STATS.fields].map(([k, v]) => `${k}:${v}`).join(' ') : ''} (alder≠+0x18 ${HAPPY_STATS.age}, fejl ${HAPPY_STATS.err})`);
  for (const e of HAPPY_STATS.ex.slice(0, +(process.env.HAPPYN ?? 14))) console.log('  ' + e);
});
const isoAt = (m: M, a: number): string => new Date(Date.UTC(m.s16(a + 2), 0, 1 + m.s16(a))).toISOString().slice(0, 10);
const RS = [0xde1f60, 0xde1f5c, 0xad6c30];
const KB = (m: M, k: number) => ({ b3d: m.u8(k + 0x3d), b3e: m.u8(k + 0x3e), b3f: m.u8(k + 0x3f), b44: m.u8(k + 0x44), b45: m.u16(k + 0x45), b4e: m.u8(k + 0x4e), b4f: m.u8(k + 0x4f) });
function hook(adr: number, f: (orig: (c: CmCtx, e: number, a: number[]) => number, c: CmCtx, e: number, a: number[]) => number): () => void {
  // uden FASTHOST/delt ramme (GENF): kaldet går gennem IMPL med argumenterne læst af stakken
  const orig = implGet(adr)!, gen = implIsGen(adr), fh = FASTHOST.f.get(adr);
  FASTHOST.f.delete(adr);
  registerImpl(adr, (c, e, a) => f(orig, c, e, a), false);
  return () => { registerImpl(adr, orig, gen); if (fh) FASTHOST.f.set(adr, fh); };
}
function happyShadow(cp: CmCtx, ecx: number, fx: number, res: number): number {
  const m = cp.m;
  type Rec = { st: number; club: number; k: number; rs: number[]; before: ReturnType<typeof KB> };
  const recs: Rec[] = [], inj = new Map<number, number>(), place = new Map<number, number>(), ban = new Map<number, number>(), nat = new Map<number, number>();
  const un = [
    hook(0x4cf5f0, (o, c, e, a) => { const k = o(c, e, a) >>> 0; if (k && a[0]) recs.push({ st: a[0] >>> 0, club: a[1] >>> 0, k, rs: RS.map((x) => m.u32(x)), before: KB(m, k) }); return k; }),
    hook(0x62c400, (o, c, e, a) => { const v = o(c, e, a); inj.set(a[0] >>> 0, v & 0xff); return v; }),
    hook(0x4cbb60, (o, c, e, a) => { const v = o(c, e, a); place.set(a[0] >>> 0, v); return v; }),
    hook(0x55d270, (o, c, e, a) => { const v = o(c, e, a); ban.set(a[0] >>> 0, v); return v; }),
    hook(0x7757d0, (o, c, e, a) => {
      const v = o(c, e, a); nat.set(a[0] >>> 0, v);
      // NTDBG=1: hvorfor 0x7757d0 ≠ 0 – staff +0x24 (holdet), +0x5e, listen [this] (+0 hold, +4 turnering, +8 dato, +0x10 slettedag)
      if (process.env.NTDBG && v) {
        const st = a[0] >>> 0, nt = m.u32(st + 0x24) >>> 0, L = m.u32(e >>> 0) >>> 0, items: string[] = [];
        if (L) for (let n = m.u32(L + 2) >>> 0, k = 0; n && k < 400; n = m.u32(n + 6) >>> 0, k++) {   // knude +0 data, +6 næste (0x68d1b0)
          const d = m.u32(n) >>> 0; if (!d) continue;
          items.push(`${m.s32(d)}/${m.s32(m.u32(d + 4))}/${isoAt(m, d + 8)}/${m.s16(d + 0x10)}`);
        }
        const nm = (b: number) => { let t = ''; for (let i = 0; i < 50 && m.u8(b + i); i++) t += String.fromCharCode(m.u8(b + i)); return t; };
        console.log(`NTDBG ${nt ? nm(nt + 4) : ''} staff ${m.s32(st)} v ${v === nt ? 'hold' : v.toString(16)} hold ${nt ? m.s32(nt) : 0} 5e ${m.u8(st + 0x5e)} dato ${isoAt(m, a[1] >>> 0)} liste ${items.join(' ')}`);
      }
      return v;
    }),
  ];
  let v: number;
  try { v = cp.call(0x4ca6d0, ecx >>> 0, fx, res); } finally { for (const u of un) u(); }
  const after = recs.map((r) => KB(m, r.k)), rs1 = RS.map((x) => m.u32(x));
  // resultatposterne pr. staff
  const posts = new Map<number, { t: number; k: number; p: number }>();
  for (let t = 0; t < 2; t++) for (let k = 0; k < 20; k++) {
    const p = (res + 0x190 + 0x625 * t + 0x49 * k) >>> 0;
    if (m.s32(p) === -1) continue;
    posts.set(m.s32(p), { t, k, p });
  }
  const date = isoAt(m, 0xae2c90), ai = (k: string) => ATTRS.indexOf(k as never);
  const clubs: Record<number, unknown> = {};
  const seen = new Set<number>();
  recs.forEach((r, i) => {
    // samme kontrakt slås op igen under behandlingen (0x4cbb60/0x4cbd20 …): kun det første opslag pr. staff
    if (seen.has(r.st)) return; seen.add(r.st);
    // 0x4caf00–0x4caf71: ikke spillede med 0x62c400 ≠ 0 (skadet/genoptræner) springes over efter opslaget (spillets notPlayedCounts)
    // (0x4caf00 udelukket 0x55d270, 0x4caf3f–0x4caf77 udlejet – spillet: banned/loan; 0x4caf21–0x4caf39 landsholdet 0x7757d0 – spillet:
    // notPlayedCounts → intlHooks.ntAway (cmIntl.ts, porteret; spillets tilstand findes ikke i billedet – prøvet med scripts/nt-probe.ts) → springes over som i exe'en)
    const ln = m.s32(r.st) < m.s32(0xae2364) ? m.s32(m.u32(0xae2d0c) + 79 * m.s32(r.st) + 4) : -1;
    if (!posts.has(m.s32(r.st)) && ((inj.get(r.st) ?? 0) & 0xff || ban.get(r.st) || nat.get(r.st) || ln >= 0)) return;
    const m2 = m, st = r.st, id = m2.s32(st), pr = m2.u32(st + 0x61) >>> 0, club = r.club, cid = club ? m2.s32(club) : 0;
    const attrs: number[] = new Array(ATTRS.length).fill(10);
    for (const [k, o] of [['ambition', 0x57], ['loyalty', 0x59], ['pressure', 0x5a], ['professionalism', 0x5b], ['sportsmanship', 0x5c], ['temperament', 0x5d]] as const) attrs[ai(k)] = s8(m2.u8(st + o));
    const pl = place.get(st);
    clubs[cid] = { manager: 0, nation: -1 };
    const p = {
      id, attrs, dob: isoAt(m2, st + 0x10), club: cid, joined: isoAt(m2, st + 0x3e), caps: m2.u8(st + 0x22), nation: -2,
      cmRepMem: [0, pr ? m2.s16(pr + 0xb) / 50 : 0, pr ? m2.s16(pr + 0xd) / 50 : 0], cmPlace: pl,
      cmContract: { ...r.before }, contract: { cmB49: m2.u8(r.k + 0x49) }, injury: 0, banned: 0,
    } as unknown as Player;
    if (ageOn(p.dob, date) !== s8(m2.u8(st + 0x18))) HAPPY_STATS.age++;
    if (process.env.HAPPYID && +process.env.HAPPYID === id) console.log('HAPPYID', JSON.stringify({ age: s8(m2.u8(st + 0x18)), amb: attrs[ai('ambition')], loy: attrs[ai('loyalty')], caps: m2.u8(st + 0x22),
      rep: p.cmRepMem, clubRep: club ? m2.s16(club + 0x80) : 0, joined: p.joined, k2d: isoAt(m2, r.k + 0x2d), k25: isoAt(m2, r.k + 0x25), date, status: r.before.b4f >> 4, place: pl, b49: m2.u8(r.k + 0x49) }));
    const natp = m2.u32(st + 0x1a) >>> 0, nationRep = natp ? m2.s16(natp + 0x8e) : 0, clubRep = club ? m2.s16(club + 0x80) : 0;
    const g = { date, seed: 0, clubs: pl ? clubs : {}, nations: {}, players: {} } as unknown as GameState;
    setCmPlayerCtx({ injury: (q) => inj.get(st) ?? (q.injury ? 2 : 0), inSeason: () => process.env.CKINSEASON !== '0' });
    RS.forEach((x, j) => m.w32(x, r.rs[j]));
    const rand = memRand(m);
    const ps = posts.get(id);
    let err = '';
    try {
      if (ps) {
        const t = ps.t, q = ps.p, gf = m2.u8(res + 0x11f + 0x625 * t), ga = m2.u8(res + 0x11f + 0x625 * (1 - t));
        const on = s8(m2.u8(q + 0x32)), unused = ps.k > 10 && on === -1;
        contractAfterMatch(g, p, { starter: ps.k < 11, minutes: unused ? 0 : exeBl(ps.k, s8(m2.u8(q + 0x30)), on), injured: !!m2.u8(q + 0x1f), condition: m2.u8(q + 0x20),
          won: gf > ga, lost: gf < ga, clubRep, nationRep, seed: 0, rand, club: cid });
      } else contractNotPlayed(g, p, clubRep, nationRep, cid, 0, rand);
    } catch (e) { HAPPY_STATS.err++; err = String(e).slice(0, 80); }
    HAPPY_STATS.posts++;
    const A = after[i], G = p.cmContract!, d: string[] = [];
    for (const f of ['b3d', 'b3e', 'b3f', 'b44', 'b45'] as const) {
      const gv = f === 'b45' ? (G[f] ?? 0) & 0xffff : (G[f] ?? 0) & 0xff;
      if (gv !== A[f]) d.push(`${f}:${A[f]}/${gv}`);
    }
    if (d.length || err) {
      HAPPY_STATS.bad++;
      for (const x of d) { const k = x.split(':')[0]; HAPPY_STATS.fields.set(k, (HAPPY_STATS.fields.get(k) ?? 0) + 1); }
      const B = r.before;
      HAPPY_STATS.ex.push(`staff ${id} ${ps ? `k${ps.k}` : 'ikke spillet'} før 3d ${s8(B.b3d)} 3e ${B.b3e} 3f ${B.b3f} 44 ${s8(B.b44)} 45 ${B.b45.toString(16)} plac ${pl} skade ${inj.get(st)} udel ${ban.get(st)} landshold ${nat.get(st)} lejet ${m.s32(m.u32(0xae2d0c) + 79 * id + 4)}: ${d.join(' ')} (oversat/spil)${err ? ' FEJL ' + err : ''}`);
    }
  });
  RS.forEach((x, j) => m.w32(x, rs1[j]));
  setCmPlayerCtx({});
  return v;
}
export function ckAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x4ca6d0) ? [{ adr: 0x4ca6d0, name: 'cmPlayerData.contractAfterMatch-minutter (skygge, statsAdapters)', f: ckShadow }] : [];
}

// 0x62c080's skadegren 0x62c1db–0x62c28f: exe'en går kun i knocklisten (Injury +0x28: knude +0 data, +6 næste; data +0 id, +4 kategori, +5 sværhed),
// når resultatposten +0x1f ≠ 0 (båret ud skadet); spillets applyMatchEffects bruger i stedet «knockens flettede sværhed > 50». Skygge på 0x62c080
// (thiscall Injury, fixture, resultat): pr. post sammenlignes +0x1f med spillets betingelse; den oversatte kører uændret.
export const INJ_STATS = { calls: 0, posts: 0, knocks: 0, carried: 0, bad: 0, ex: [] as string[] };
process.on('exit', () => {
  if (!INJ_STATS.calls) return;
  console.log(`INJ 0x62c1db: ${INJ_STATS.calls} kald, ${INJ_STATS.posts} poster, ${INJ_STATS.knocks} med knock, ${INJ_STATS.carried} båret ud (+0x1f), +0x1f ≠ spillets (sværhed > 50) ${INJ_STATS.bad}`);
  for (const e of INJ_STATS.ex.slice(0, 10)) console.log('  ' + e);
});
function injShadow(cp: CmCtx, ecx: number, ar: number[]): number {
  const m = cp.m, inj = ecx >>> 0, res = ar[1] >>> 0;
  INJ_STATS.calls++;
  const list = m.u32(inj + 0x28) >>> 0, ks = new Map<number, { cat: number; sev: number; n: number }[]>();
  if (list) for (let nd = m.u32(list + 2) >>> 0, g = 0; nd && g < 10000; nd = m.u32(nd + 6) >>> 0, g++) {
    const d = m.u32(nd) >>> 0; if (!d) continue;
    const id = m.s32(d), a = ks.get(id) ?? []; a.push({ cat: s8(m.u8(d + 4)), sev: s8(m.u8(d + 5)), n: a.length }); ks.set(id, a);
  }
  if (res) for (let t = 0; t < 2; t++) for (let k = 0; k < 20; k++) {
    const p = (res + 0x190 + 0x625 * t + 0x49 * k) >>> 0, id = m.s32(p);
    if (id === -1) continue;
    INJ_STATS.posts++;
    const kn = ks.get(id), carried = m.u8(p + 0x1f) !== 0;
    if (kn) INJ_STATS.knocks++;
    if (carried) INJ_STATS.carried++;
    const game = !!kn && kn.some((x) => x.sev > 50), virt = id >= m.s32(0xae2364);   // spillets real(p): virtuelle (fyldspillere) springes over
    if (!virt && (game !== carried || (kn && kn.length > 1))) {
      if (game !== carried) INJ_STATS.bad++;
      INJ_STATS.ex.push(`staff ${id} t${t} k${k}: +0x1f ${m.u8(p + 0x1f)} knocks ${(kn ?? []).map((x) => `${x.cat}/${x.sev}`).join(',') || '-'}`);
    }
  }
  return cp.call(0x62c080, inj, ...ar.slice(0, 2));
}
export function injAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x62c080) ? [{ adr: 0x62c080, name: 'cmFitness.applyMatchEffects-skadegren (skygge, statsAdapters)', f: injShadow }] : [];
}
