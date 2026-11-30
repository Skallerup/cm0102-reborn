// Mediekæden (cmMediaGame.ts) på spillets egen hukommelse (buildMediaMem) mod originalens hukommelse samme dag: et nyt spil 14/7-2001
// (Arsenal, England aktiv, frø 1) og oraklets start-øjebliksbillede pre-194-2001.bin. De parrede engelske spillere (klubnavn + fødselsdato,
// som cm-want-diff.ts) får historiekaldet 0x72c1f0(staff, klub, type, 0, 0) på begge sider med samme rand-følge; sammenlignes: hvor kæden
// stopper, rand-kaldene, svaret og nyhedens modtagere (0x7861e0 køres ikke). Skrivningerne holdes i et kort (ingen af billederne røres).
//   npx tsx scripts/cm-media-game.ts [frø] [hver n'te spiller]
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadSnap } from './ct-snap';
import { G, getContract, type CmMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { buildMediaMem, mediaCtx, storyCall_72c1f0 } from '../src/game/cmMediaGame';
import { lcgRand } from '../tests/helpers/mediaLcg';
import { TRACE } from '../src/game/cmGen/x86';
// RA=1: rand-kaldets sted (sidste sporede blok) ved første forskel
let lastPc = 0;
if (process.env.RA) { TRACE.on = true; TRACE.f = (pc) => { lastPc = pc; }; }

const seed = +(process.argv[2] ?? 1), every = +(process.argv[3] ?? 3);
const om = loadSnap(`${homedir()}/cm0102-engine/work-r3/snap-start/pre-194-2001.bin`);
// WORLD: world-filen – oraklets start er 3.9.60 med databasestørrelse 2, så sammenlign med en world bygget med CM_DBSIZE=2 (cm-day-lockstep.ts);
// ORD=orig: klubtabellen efter oraklets (navnene i [0xae23b4]) i stedet for spillets beholdte klubber – adskiller trimmets forskelle fra kædens
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
const g = gs();
const str = (m: CmMem, a: number) => { let s = ''; for (let i = 0; i < 54; i++) { const ch = m.u8(a + i); if (!ch) break; s += String.fromCharCode(ch); } return s; };
const okey = new Map<string, number | null>();
for (let id = 0; id < om.s32(G.STAFF_COUNT); id++) {
  const st = (om.u32(G.STAFF) + 0x6e * id) >>> 0;
  if (om.u8(st + 0x3d) !== 0xb || !om.u32(st + 0x61) || !om.u32(st + 0x39) || !getContract(om, st)) continue;
  const k = `${str(om, om.u32(st + 0x39) + 4)}|${om.s16(st + 0x10)}|${om.u16(st + 0x12)}`;
  okey.set(k, okey.has(k) ? null : st);
}
const clubs = Object.values(g.clubs).filter((c) => c.nation === eng && !g.leagues[c.league]?.hidden).map((c) => c.id);
const nOrig = om.s32(0xae235c) - 2 * om.s32(0xae2350);
let order: number[] | undefined;
if (process.env.ORD === 'orig') {
  const byName = new Map(Object.values(g.clubs).map((c) => [c.name, c.id]));
  order = Array.from({ length: nOrig }, (_, i) => byName.get(str(om, om.u32(G.CLUBS) + 0x245 * i + 4)) ?? -1 - i);
}
const M = buildMediaMem(g, clubs, () => 0, order);
console.log(`klubtabellen: orig ${nOrig}, spil ${M.W.c.m.s32(0xae235c) - 2 * M.W.c.m.s32(0xae2350)}${order ? ' (ORD=orig)' : ''}`);
const gm = M.W.c.m;
// HID=orig: managernes skjulte egenskaber +0x56..+0x5d fra oraklet (klubberne parret efter navn; managerens fødselsdato +0x10 mangler i spillets post). Ikke-spilleres egenskaber uden for 1..20 i
// databasen trækkes ved indlæsningen (0x535ea4, rand) – spillet med cmRand pr. række, originalen med rand-følgen: ens kun hvor databasen har dem.
{
  const oByName = new Map<string, number>();
  for (let i = 0; i < nOrig; i++) { const a = (om.u32(G.CLUBS) + 0x245 * i) >>> 0; oByName.set(str(om, a + 4), a); }
  const diff = new Array(8).fill(0), npd = new Map<number, number>();
  let nm = 0;
  for (const c of Object.values(g.clubs)) {
    const oa = oByName.get(c.name), ga = M.W.W.clubOf(c.id);
    if (!oa || !ga) continue;
    const om_ = om.u32(oa + 0xcf), gm_ = M.W.c.m.u32(ga + 0xcf);
    if (!om_ || !gm_) continue; // (spillets managerposter har ingen fødselsdato +0x10 – parret efter klub alene)
    nm++;
    // NP=1: ikke-spillerposten +0x69 bytevis (de forskellige forskydninger tælles)
    if (process.env.NP) {
      const on = om.u32(om_ + 0x69), gn = M.W.c.m.u32(gm_ + 0x69);
      if (on && gn) for (let o = 0; o < 0x40; o++) if (om.u8(on + o) !== M.W.c.m.u8(gn + o)) npd.set(o, (npd.get(o) ?? 0) + 1);
      // NP=orig: +4..+0x22 (CA/PA, omdømmerne, egenskaberne) fra oraklet – de manglende egenskaber trækkes ved indlæsningen (egen talrække pr. staff-id)
      if (on && gn && process.env.NP === 'orig') for (let o = 4; o <= 0x22; o++) M.W.c.m.w8(gn + o, om.u8(on + o));
      if (process.env.NP === c.name) console.log(c.name, Array.from({ length: 0x40 }, (_, o) => `${o.toString(16)}:${om.u8(on + o)}/${M.W.c.m.u8(gn + o)}`).filter((x) => { const [a, b] = x.split(':')[1].split('/'); return a !== b; }).join(' '));
    }
    for (let k = 0; k < 8; k++) {
      if (om.u8(om_ + 0x56 + k) !== M.W.c.m.u8(gm_ + 0x56 + k)) diff[k]++;
      if (process.env.HID === 'orig') M.W.c.m.w8(gm_ + 0x56 + k, om.u8(om_ + 0x56 + k));
    }
  }
  console.log(`managere parret (klubnavn): ${nm}; forskellige +0x56..+0x5d: ${diff.join(',')}${process.env.HID === 'orig' ? ' (HID=orig: oraklets brugt)' : ''}${process.env.NP ? ` · NP-forskelle ${[...npd].sort((x, y) => x[0] - y[0]).map(([o, v]) => `+${o.toString(16)}:${v}`).join(' ')}` : ''}`);
}
const isoDay = (iso: string) => { const y = +iso.slice(0, 4); return [Math.round((Date.parse(iso.slice(0, 10) + 'T00:00:00Z') - Date.UTC(y, 0, 1)) / 86400000), y]; };

/** et skrivbart lag over hukommelsen (billedet røres ikke) */
function overlay(base: CmMem): CmMem {
  const wrote = new Map<number, number>();
  const u8 = (a: number) => { a >>>= 0; const v = wrote.get(a); return v ?? base.u8(a); };
  const w8 = (a: number, v: number) => { wrote.set(a >>> 0, v & 0xff); };
  const dv = new DataView(new ArrayBuffer(8));
  const m: CmMem = {
    u8, s8: (a) => (u8(a) << 24) >> 24, u16: (a) => u8(a) | (u8(a + 1) << 8), s16: (a) => ((u8(a) | (u8(a + 1) << 8)) << 16) >> 16,
    u32: (a) => (u8(a) | (u8(a + 1) << 8) | (u8(a + 2) << 16) | (u8(a + 3) << 24)) >>> 0,
    s32: (a) => u8(a) | (u8(a + 1) << 8) | (u8(a + 2) << 16) | (u8(a + 3) << 24),
    f32: (a) => { dv.setUint32(0, m.u32(a), true); return dv.getFloat32(0, true); },
    f64: (a) => { dv.setUint32(0, m.u32(a), true); dv.setUint32(4, m.u32(a + 4), true); return dv.getFloat64(0, true); },
    w8, w16: (a, v) => { w8(a, v); w8(a + 1, v >> 8); }, w32: (a, v) => { for (let i = 0; i < 4; i++) w8(a + i, v >>> (8 * i)); },
    wf32: (a, v) => { dv.setFloat32(0, v, true); m.w32(a, dv.getUint32(0, true)); },
    wf64: (a, v) => { dv.setFloat64(0, v, true); m.w32(a, dv.getUint32(0, true)); m.w32(a + 4, dv.getUint32(4, true)); },
  };
  return m;
}
type Out = { stop: string; ret: number | null; rands: number[]; deliv: number; ra?: number[] };
function run(base: CmMem, media: number, st: number, club: number, type: number, s: number): Out {
  const rands: number[] = [], ra: number[] = [];
  const rnd = lcgRand(s);
  let deliv = 0;
  const c = mediaCtx({ m: overlay(base), rand: (n) => { rands.push(n); ra.push(lastPc); return rnd(n); } }, (adr) => (adr === 0x7861e0 ? (deliv++, 0) : undefined));
  try {
    const r = storyCall_72c1f0(c, media, st, club, type);
    return { stop: r.stop ? r.stop.toString(16) : 'ret', ret: r.ret ?? null, rands, deliv, ...(process.env.RA ? { ra } : {}) };
  } catch (e) { return { stop: `fejl ${(e as Error).message.slice(0, 60)}`, ret: null, rands, deliv }; }
}

const omedia = om.u32(0xb6b7c8);
let n = 0, eq = 0, k = 0;
const stops = new Map<string, number>(), bad: string[] = [];
for (const p of Object.values(g.players)) {
  const home = p.loan?.from ?? p.club;
  if (!home || !clubs.includes(home) || !p.contract || p.regen) continue;
  const [d, y] = isoDay(p.dob);
  const ost = okey.get(`${g.clubs[home].name}|${d}|${y}`);
  const gst = ost ? M.W.W.staffOf(p) : 0;
  if (!ost || !gst || om.s16(om.u32(ost + 0x61) + 0xb) < 3500) continue;
  if (k++ % every) continue;
  const oclub = om.u32(ost + 0x39), gclub = M.W.W.clubOf(home);
  for (const type of [2, 0]) for (const s of [1, 2, 3]) {
    const a = run(om, omedia, ost, oclub, type, s + 7 * k), b = run(gm, M.media, gst, gclub, type, s + 7 * k);
    n++;
    const key = `${a.stop}/${b.stop}`;
    stops.set(key, (stops.get(key) ?? 0) + 1);
    const same = a.stop === b.stop && a.ret === b.ret && a.deliv === b.deliv && JSON.stringify(a.rands) === JSON.stringify(b.rands);
    if (same) eq++;
    else if (bad.length < 10) {
      let i = 0; while (i < a.rands.length && a.rands[i] === b.rands[i]) i++;
      bad.push(`${p.first} ${p.last} (${g.clubs[home].name}) t${type} s${s}: stop ${a.stop}/${b.stop} ret ${a.ret}/${b.ret} rand #${i} [${a.rands.slice(i, i + 5)}]/[${b.rands.slice(i, i + 5)}] modt. ${a.deliv}/${b.deliv}${a.ra ? ` sted ${a.ra.slice(Math.max(0, i - 2), i + 2).map((x) => x.toString(16))} / ${b.ra!.slice(Math.max(0, i - 2), i + 2).map((x) => x.toString(16))}` : ''}`);
    }
  }
}
console.log(`orig/spil ens: ${eq}/${n}`);
console.log([...stops].map(([x, v]) => `${x}: ${v}`).join(', '));
for (const b of bad) console.log('  ' + b);
