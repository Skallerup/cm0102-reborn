// exact-pmfx (12/12): efterkampens PlayerStats 0x7c0d70(fixture, resultat) (thiscall PlayerStats [0xb74350]) i skygge mod spillets
// cmPlayerData.recordPlayerMatch. Adapteren læser posterne før, lader den oversatte køre (cp.call på egen adresse = den oversatte, rand og
// lockstep som i grundkørslen), læser posterne efter og regner spillets svar af før-tilstanden. Kategorien tages af den oversattes udfald
// (kategorivalget – rand(9) for −2, turneringstype – sammenlignes ikke her). STATSSAB=1: spillets kampe +1 (kontrol).
// Hukommelsen (noten cm-player-data.md): indeks obj+0x30 à 39 B (seks slots s32 pr. kategori 1–6, form +0x24..+0x26, +0x20/+0x22 ligakampe/-mål
// som words), poster obj+4 à 32 B; spillerens indeks = u32([0xae23c4] + 70·post+4). Resultatposten à 0x49 B fra resultat +0x190 (+0x625 pr. hold).
import type { CmCtx } from '../../src/game/cmMem';
import type { GameState, Player } from '../../src/game/types';
import { recordPlayerMatch, ST, type StatLine } from '../../src/game/cmPlayerData';
import type { PortAd } from './portAdapters';

type M = CmCtx['m'];
export const STATS_STATS = { calls: 0, players: 0, bad: 0, fields: new Map<string, number>(), ex: [] as string[] };
process.on('exit', () => {
  if (!STATS_STATS.calls) return;
  console.log(`STATS 0x7c0d70: ${STATS_STATS.calls} kald, ${STATS_STATS.players} spillere, ${STATS_STATS.bad} afvigende` +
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
  const before: { t: number; k: number; post: number; ix: number; cats: (number[] | null)[]; form: number }[] = [];
  for (let t = 0; t < 2; t++) for (let k = 0; k < 20; k++) {
    const post = (res + 0x190 + 0x625 * t + 0x49 * k) >>> 0;
    if (k > 10 && m.u8(post + 0x32) === 0xff) continue;
    if (m.s32(post) === -1 || m.s32(post + 4) === -1) continue;
    const st = (m.u32(0xae23bc) + 110 * m.s32(post)) >>> 0;
    if (st && m.s32(st) >= m.s32(0xae2364)) continue;   // genererede (0x7c1032)
    const ix = idxOf(m, post);
    before.push({ t, k, post, ix, cats: readCats(m, obj, ix), form: formOf(m, obj, ix) });
  }
  const avgA = quick ? 0x20 : 0x10, av0 = [m.f64(obj + avgA), m.f64(obj + avgA + 8)];
  const v = cp.call(0x7c0d70, obj, fx, res);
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
// indskiftet: +0x32 > −1 ? max(90 − +0x32, 0) : 0 – mod spillets cmAfterMatch (cmPlayerData.ts: starter rød/skadet ? linjens minutter (minutesOf:
// min(ud, rød, skadet) − ind) : 90; indskiftet max(0, minutesOf)). Skygge: den oversatte kører uændret; tæller poster, hvor bl ≠ spillets.
export const CK_STATS = { calls: 0, posts: 0, bad: 0, content: 0, ex: [] as string[] };
process.on('exit', () => {
  if (!CK_STATS.calls) return;
  console.log(`CK 0x4ca6d0: ${CK_STATS.calls} kald, ${CK_STATS.posts} poster, bl ≠ spillets ${CK_STATS.bad} (heraf over/under 30-grænsen ${CK_STATS.content})`);
  for (const e of CK_STATS.ex.slice(0, 10)) console.log('  ' + e);
});
export const exeBl = (k: number, off: number, on: number) => k < 11 ? (off > -1 ? off : 90) : on > -1 ? Math.max(90 - on, 0) : 0;
function ckShadow(cp: CmCtx, ecx: number, ar: number[]): number {
  const m = cp.m, fx = ar[0] >>> 0, res = ar[1] >>> 0;
  CK_STATS.calls++;
  if (fx && res && m.u8(fx + 0x40) && m.u8(fx + 0x41)) {
    const clock = m.s16(res + 0x4d);
    for (let t = 0; t < 2; t++) for (let k = 0; k < 20; k++) {
      const p = (res + 0x190 + 0x625 * t + 0x49 * k) >>> 0;
      if (m.s32(p) === -1) continue;
      const on = s8(m.u8(p + 0x32)), off = s8(m.u8(p + 0x30)), red = s8(m.u8(p + 0x34)), inj = s8(m.u8(p + 0x33));
      if (k > 10 && on === -1) continue;
      CK_STATS.posts++;
      const bl = exeBl(k, off, on);
      // spillets: minutesOf (slut = mindste af ud/rød/skadet, ellers kampens slut min(90, ur)) − ind
      const ends = [off, red, inj].filter((x) => x >= 0), start = k < 11 ? 0 : on;
      const mo = Math.max(0, (ends.length ? Math.max(Math.min(...ends), start) : Math.min(90, clock)) - start);
      const gm = k > 10 ? Math.max(0, mo) : red > -1 || inj > -1 || m.u8(p + 0x1f) ? mo : 90;
      if (gm !== bl) {
        CK_STATS.bad++; if ((gm > 30) !== (bl > 30) && k < 11) CK_STATS.content++;
        CK_STATS.ex.push(`staff ${m.s32(p)} k${k} ud ${off} ind ${on} rød ${red} skadet ${inj}/${m.u8(p + 0x1f)}: exe ${bl} spil ${gm}`);
      }
    }
  }
  return cp.call(0x4ca6d0, ecx >>> 0, fx, res);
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
