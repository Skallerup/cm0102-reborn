// Adapterlagets rundtur (10/12, exact-adapter): spillets egen bro GameState → originalens hukommelse (cmShortlistGame.ts buildSlMem =
// cmWageGame buildWageMem + cmContractGame buildWantMem) mod oraklets dagsbillede SAMME dag, post for post og felt for felt.
//
//   WORLD=<world-dbs2-oraclekeep.json> npx tsx scripts/exact-adapter.ts [D=2001-07-14] [--ex 3] [--rec staff|player|row|contract|club|nation]
//
// Posterne parres på databasens id (staff +0, club +0, nation +0) – ikke på adressen (vores hukommelse nummererer selv, cmMemNumber).
// Pegere sammenlignes som målets id (club/nation/staff) eller som den udpegede post (player/pref/nonplayer/contract via rækken).
// Pr. felt: ens / afviger / kun-vi-0 (vi skriver 0, oraklet ikke) / kun-orakel-0. Klassifikationen (bro-fejl eller indlæser/starttilstand)
// sker ved at sammenligne feltet med spillets tilstand (--state), se NOTES.md.
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame } from '../src/game/newgame';
import { loadOrCreate } from './lib/snapshot';
import { gs } from '../src/game/state';
import { buildSlMem } from '../src/game/cmShortlistGame';
import { STAFF, PLAYER, NONPLAYER, PREF, ROW, CONTRACT, CLUB, NATION } from '../src/game/cmGen/schema';
import type { CmMem } from '../src/game/cmMem';

const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const D = args.find((a) => /^\d{4}-\d\d-\d\d$/.test(a)) ?? '2001-07-14';
const EX = +(opt('--ex') ?? 3);
const ONLY = opt('--rec');

const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const e = ix.snaps.find((s) => s.iso === D);
if (!e) throw new Error(`intet billede ${D}`);
const O = loadDaySnap(ix, e);
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
// senere dage: spillet spillet frem til D (scripts/lib/snapshot.ts – gemt pr. kode/dato); 14/7-01 = lige efter newgame
if (D === '2001-07-14') createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
else loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: 1, mode: 'authentic', managerName: 'Test Smoke' });
const g = gs();
if (g.date !== D) console.log(`(spillets dato ${g.date}, billedet ${D})`);
const S = buildSlMem(g);
const U: CmMem = S.m;
export const _g = g;

// ---- parring: oraklets poster på navn + fødselsdato (staff +4/+8/+0xc, +0x10) og klubnavn (+4); vores via S.memOf/S.clubAdr ----
const str = (m: CmMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const norm = (s: string) => s.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase();
const sbO = O.u32(0xae23bc), sbU = U.u32(0xae23bc);
const pairs: [number, number, string][] = [];   // [oraklets adr, vores adr, hvem]
const staffPairs: [number, number, string][] = [];
{
  const n = O.s32(0xae2364); const byKey = new Map<string, number[]>(), byKeyNP = new Map<string, number[]>();
  for (let id = 0; id < n; id++) {
    const st = sbO + 0x6e * id, M = O.u32(st + 0x61) ? byKey : byKeyNP;
    const k = `${dayIso(O.s16(st + 0x10), O.u16(st + 0x12))}|${norm(str(O, O.u32(st + 8)))}`;
    (M.get(k) ?? M.set(k, []).get(k)!).push(st);
  }
  let amb = 0, miss = 0;
  for (const p of Object.values(g.players)) {
    const mid = S.memOf.get(p.id); if (mid === undefined) continue;
    const c = byKey.get(`${p.dob.slice(0, 10)}|${norm(p.last)}`);
    if (!c) { miss++; continue; } if (c.length !== 1) { amb++; continue; }
    pairs.push([c[0], sbU + 0x6e * mid, `${p.first} ${p.last}`]);
  }
  console.log(`spillere: parret ${pairs.length}, uden modpart ${miss}, tvetydige ${amb}`);
  // ikke-spillere: buildSlMem nummererer stabens poster selv pr. klub (cmSlMem.ts staffIds) – parres via staffMemId(Staff.id) på fornavn + efternavn
  // + fødselsåret (databasen har for de fleste kun året – 0x524d70 og newgame trækker hver sin dag i året, så hele datoen parrer kun ~40 %);
  // tvetydige: også hele datoen. Uden post hos os: tælles efter oraklets klub (+0x39) for at skille 'mangler i byggeren' fra 'klubløs'.
  const byFLY = new Map<string, number[]>();
  for (const L of byKeyNP.values()) for (const st of L) {
    const k = `${norm(str(O, O.u32(st + 4)))}|${norm(str(O, O.u32(st + 8)))}|${O.u16(st + 0x12)}`;
    (byFLY.get(k) ?? byFLY.set(k, []).get(k)!).push(st);
  }
  const smi = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
  let smiss = 0, samb = 0, snomem = 0; const noMem = { oClub: 0, oFree: 0, none: 0, ourClub: 0 };
  if (smi) for (const s of Object.values(g.staff)) {
    if (g.cmStaffMem && !s.cmMem) continue;
    let c = byFLY.get(`${norm(s.first ?? '')}|${norm(s.last)}|${(s.dob ?? '').slice(0, 4)}`);
    if (c && c.length > 1) c = c.filter((st) => dayIso(O.s16(st + 0x10), O.u16(st + 0x12)) === (s.dob ?? '').slice(0, 10));
    const mid = smi(s.id);
    if (mid === undefined) { snomem++; if (s.club) noMem.ourClub++; if (!c || c.length !== 1) noMem.none++; else if (O.u32(c[0] + 0x39)) noMem.oClub++; else noMem.oFree++; continue; }
    if (!c || !c.length) { smiss++; continue; } if (c.length !== 1) { samb++; continue; }
    staffPairs.push([c[0], sbU + 0x6e * mid, `${s.first} ${s.last} (stab)`]);
  }
  console.log('stab uden post hos os (cmMem):', JSON.stringify(noMem));
  console.log(`stab: parret ${staffPairs.length}, uden modpart ${smiss}, tvetydige ${samb}, uden post hos os ${snomem}`);
}
const clubPairs: [number, number, string][] = [];
{
  const C = O.u32(0xae23b4), nc = O.s32(0xae235c); const byName = new Map<string, number>();
  for (let i = 0; i < nc; i++) { const nm = str(O, C + 0x245 * i + 4, 51); if (nm && !byName.has(nm)) byName.set(nm, C + 0x245 * i); }
  for (const [cid, c] of Object.entries(g.clubs)) { const ao = byName.get(c.name); const au = S.clubAdr(+cid); if (ao && au) clubPairs.push([ao, au, c.name]); }
  console.log(`klubber: parret ${clubPairs.length} af ${Object.keys(g.clubs).length}`);
}
// ---- feltnavne ----
type Rec = { name: string; size: number; [k: string]: number | string };
function names(r: Rec): Map<number, string> {
  const out = new Map<number, string>();
  for (const [k, v] of Object.entries(r)) if (typeof v === 'number' && k !== 'size') out.set(v, k);
  return out;
}
// pegerfelter pr. post: forskydning → slags (id = målets s32 +0; rec = post, der sammenlignes selv; skip)
const PTR: Record<string, Record<number, string>> = {
  staff: { 0x1a: 'id', 0x1e: 'id', 0x24: 'id', 0x39: 'id', 0x61: 'rec:player', 0x65: 'rec:pref', 0x69: 'rec:nonplayer' },
  club: { 0x53: 'id', 0x69: 'skip', 0xb3: 'id', 0xb7: 'id', 0xbb: 'id', 0xcf: 'id' },
  pref: { 0x04: 'id', 0x08: 'id', 0x0c: 'id', 0x10: 'id', 0x14: 'id', 0x18: 'id', 0x1c: 'id', 0x20: 'id', 0x24: 'id', 0x28: 'id', 0x2c: 'id', 0x30: 'id' },
};
/** pegerfelter fundet af oraklets værdier: ≥ 60 % af de ikke-nul u32 ved +off peger ind i bunken (0x70000000+) → sammenlignes som mål */
function autoPtr(rec: string, size: number, addrs: number[]) {
  const t = (PTR[rec] ??= {});
  for (let off = 0; off + 4 <= size; off++) {
    if (t[off] || t[off - 1] || t[off - 2] || t[off - 3]) continue;
    let nz = 0, hp = 0;
    for (const a of addrs) { const v = O.u32(a + off); if (v && v !== 0xffffffff) { nz++; if (v >= 0x70000000 && v < 0x7c000000) hp++; } }
    if (nz >= 20 && hp >= 0.6 * nz) { t[off] = 'id'; off += 3; }
  }
}
type Stat = { same: number; diff: number; u0: number; o0: number; ex: string[] };
const stats = new Map<string, Stat>();
function st(k: string): Stat { let s = stats.get(k); if (!s) stats.set(k, s = { same: 0, diff: 0, u0: 0, o0: 0, ex: [] }); return s; }
const isPtr = (v: number) => v >= 0x100000;
let PFX = '';   // 'S:' for stabens poster (ikke-spillere), så de tælles for sig
function tally(key: string, ov: number | string, uv: number | string, who: string) {
  const s = st(PFX + key);
  if (ov === uv) { s.same++; return; }
  s.diff++;
  if (uv === 0 || uv === 'null') s.u0++; else if (ov === 0 || ov === 'null') s.o0++;
  if (s.ex.length < EX) s.ex.push(`${who}: o=${typeof ov === 'number' ? ov.toString(16) : ov} u=${typeof uv === 'number' ? uv.toString(16) : uv}`);
}
const labO = new Map<number, string>(), labU = new Map<number, string>();
for (const [ao, au, w] of [...pairs, ...staffPairs]) { labO.set(ao, 'P:' + w); labU.set(au, 'P:' + w); }
for (const [ao, au, w] of clubPairs) { labO.set(ao, 'C:' + w); labU.set(au, 'C:' + w); }
/** pegerens mål: parret post (navn) ellers målets s32 +0 (landene: samme indeks på begge sider) */
const pid = (m: CmMem, p: number) => (p ? ((m === O ? labO : labU).get(p) ?? `#${m.s32(p)}`) : 'null') as number | string;

/** sammenlign posten byte for byte; navngivne felter med deres bredde, resten pr. byte */
function cmpRec(r: Rec, ao: number, au: number, who: string, ptr: Record<number, string> = {}) {
  if (ONLY && ONLY !== r.name && !(ONLY === 'player' && r.name === 'staff')) { /* fortsæt for at nå underposter */ }
  const nm = names(r);
  const sizes: Record<string, number> = {};
  for (let off = 0; off < r.size;) {
    const pk = ptr[off];
    const name = `${r.name}.${nm.get(off) ?? '+0x' + off.toString(16)}`;
    if (pk) {
      const po = O.u32(ao + off), pu = U.u32(au + off);
      if (pk === 'skip') { off += 4; continue; }
      if (pk === 'id') tally(name, pid(O, po), pid(U, pu), who);
      else {
        const sub = pk.slice(4);
        tally(name + '(null?)', po ? 1 : 0, pu ? 1 : 0, who);
        if (po && pu) {
          const R = ({ player: PLAYER, pref: PREF, nonplayer: NONPLAYER } as Record<string, Rec>)[sub];
          cmpRec(R, po, pu, who, PTR[sub] ?? {});
        }
      }
      off += 4; continue;
    }
    // ukendte/ikke-peger-felter: s32 hvis navngivet s32/date, ellers byte
    const w = /value|wage|bonus|clauseFee|b45|b4a|crowd|euro|staffId|clubId|contract|loan|^id$/.test(nm.get(off) ?? '') ? 4 : /^(ca|pa|rep|w8e)/.test(nm.get(off) ?? '') ? 2 : 1;
    const rd = (m: CmMem, a: number) => (w === 4 ? m.s32(a) : w === 2 ? m.s16(a) : m.u8(a));
    tally(name, rd(O, ao + off), rd(U, au + off), who);
    sizes[name] = w; off += w;
  }
}

autoPtr('staff', 0x6e, pairs.map((x) => x[0]));
autoPtr('club', 0x245, clubPairs.map((x) => x[0]));
console.log('pegere staff:', Object.keys(PTR.staff).map((k) => (+k).toString(16)).join(' '), '| club:', Object.keys(PTR.club).map((k) => (+k).toString(16)).join(' '));
// ---- staff (+ spiller/pref/ikke-spiller) og rækker/kontrakter ----
const cmo = O.u32(O.u32(0xae1050)), cmu = U.u32(U.u32(0xae1050));
const rowsO = O.u32(0xae2d0c), rowsU = U.u32(0xae2d0c);
const nStaff = pairs.length + staffPairs.length;
for (const [ao, au, who] of [...pairs, ...staffPairs]) {
  PFX = who.endsWith('(stab)') ? 'S:' : '';
  cmpRec(STAFF as unknown as Rec, ao, au, who, PTR.staff);
  const ro = rowsO + 79 * ((ao - sbO) / 0x6e), ru = rowsU + 79 * ((au - sbU) / 0x6e);
  cmpRec(ROW as unknown as Rec, ro, ru, who, { 0: 'skip', 4: 'skip' });
  for (const [k, off] of [['contract', 0], ['loan', 4]] as const) {
    const io = O.s32(ro + off), iu = U.s32(ru + off);
    tally(`row.${k}(finnes)`, io >= 0 ? 1 : 0, iu >= 0 ? 1 : 0, who);
    if (io >= 0 && iu >= 0) cmpRec(CONTRACT as unknown as Rec, cmo + 80 * io, cmu + 80 * iu, who + ' ' + k, { 0x00: 'skip', 0x04: 'skip' });
  }
}
PFX = '';
// ---- klubbens manager +0xcf: samme person (navn) i oraklet og i spillet (GameState → +0xcf) ----
{
  let same = 0, diff = 0, uNull = 0, oNull = 0; const ex: string[] = [];
  for (const [ao, au, nm] of clubPairs) {
    const om = O.u32(ao + 0xcf), um = U.u32(au + 0xcf);
    const cid = Object.values(g.clubs).find((c) => c.name === nm)!;
    const gm = g.staff[cid.manager ?? -1];
    const on = om ? norm(str(O, O.u32(om + 8))) : '', gn = gm ? norm(gm.last) : '';
    if (!om && !um) { same++; continue; }
    if (!um) uNull++; else if (!om) oNull++;
    if (on === gn && !!om === !!um) same++; else { diff++; if (ex.length < EX * 3) ex.push(`${nm}: o=${on || '-'} spil=${gn || '-'}${um ? '' : ' (vi null)'}`); }
  }
  console.log(`club.manager(navn)        ens ${same} afv ${diff} (vi null ${uNull}, orakel null ${oNull})  ${ex.join(' | ')}`);
}
// ---- klubber ----
for (const [ao, au, nm] of clubPairs) {
  cmpRec(CLUB as unknown as Rec, ao, au, nm, PTR.club);
  const no = O.u32(ao + 0x53), nu = U.u32(au + 0x53);
  if (no && nu && O.s32(no) === U.s32(nu)) cmpRec(NATION as unknown as Rec, no, nu, `nation ${O.s32(no)} (${nm})`, { 0x71: 'skip' });
}
console.log(`sammenlignet: staff ${nStaff}`);
const rows = [...stats].filter(([k]) => !ONLY || k.replace(/^S:/, '').startsWith(ONLY));
// nation tælles flere gange (pr. klub) – vises dog
rows.sort((a, b) => b[1].diff - a[1].diff);
for (const [k, s] of rows) {
  if (!s.diff) continue;
  console.log(`${k.padEnd(28)} ens ${String(s.same).padStart(6)} afv ${String(s.diff).padStart(6)} (vi0 ${s.u0}, o0 ${s.o0})  ${s.ex.join(' | ')}`);
}
const tot = (p: string) => rows.filter(([k]) => k.startsWith(p)).reduce((a, [, s]) => [a[0] + s.same, a[1] + s.diff], [0, 0]);
for (const p of ['staff.', 'player.', 'pref.', 'nonplayer.', 'row.', 'contract.', 'club.', 'nation.', 'S:staff.', 'S:nonplayer.', 'S:row.', 'S:contract.']) {
  const [a, b] = tot(p); const fe = rows.filter(([k, s]) => k.startsWith(p) && s.diff === 0).length, fa = rows.filter(([k, s]) => k.startsWith(p) && s.diff > 0).length;
  console.log(`# ${p.padEnd(11)} værdier ens ${a} afv ${b}; felter ens ${fe} afv ${fa}`);
}
if (process.env.XCORR) {
  // kryds: oraklets byte ved +a mod vores ved +b (felter forskudt?)
  const [lo, hi] = process.env.XCORR.split('-').map((x) => parseInt(x, 16));
  for (let a = lo; a <= hi; a++) {
    const row: string[] = [];
    for (let b = lo; b <= hi; b++) { let s = 0; for (const [ao, au] of pairs) if (O.u8(ao + a) === U.u8(au + b)) s++; row.push(String(Math.round(100 * s / pairs.length)).padStart(4)); }
    console.log(`o+${a.toString(16)}: ${row.join('')}`);
  }
}
if (process.env.READS) {
  // læseprofil: spillets egne faser (én spilledag fra D) på SparseMem – læsninger pr. (post, forskydning) i vores områder (cmWageGame STAFF0 …)
  const { SparseMem } = await import('../src/game/cmMem');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const NM = g.cmMemN ?? 20000;
  const AREAS: [string, number, number, number][] = [['staff', 0x10000000, 0x6e, NM], ['player', 0x20000000, 0x46, NM], ['club', 0x30000000, 0x245, 20000], ['nation', 0x38000000, 0x200, 300], ['contract', 0x50000000, 80, 3 * NM], ['row', 0x58000000, 79, NM], ['nonplayer', 0x2c000000, 0x30, NM]];
  const cnt = new Map<string, number>();
  // stabens hukommelses-id'er → 'S:' (alle med post hos os – også de uparrede; READS_PAIRED=1: kun de parrede)
  const smi2 = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
  const SIDS = new Set<number>(process.env.READS_PAIRED ? staffPairs.map(([, au]) => (au - sbU) / 0x6e) : Object.values(g.staff).map((s) => smi2?.(s.id)).filter((x): x is number => x !== undefined));
  const PIDS = new Set<number>(Object.values(g.players).map((p) => S.memOf.get(p.id)).filter((x): x is number => x !== undefined));   // spillernes poster; 'X:' = staff-område uden post hos os (fx menneskets manager, de 16 sidste)
  const RIDS = new Map<string, Set<number>>();   // (felt) → forskellige poster læst
  const P = SparseMem.prototype as unknown as Record<string, (a: number) => number>;
  for (const k of ['u8', 'u16', 'u32', 'f32', 'f64']) {
    const f = P[k];
    P[k] = function (this: unknown, a: number) {
      const x = a >>> 0;
      for (const [nm, b, sz, n] of AREAS) if (x >= b && x < b + sz * n) { const ix = Math.floor((x - b) / sz), key = `${nm === 'club' || nm === 'nation' ? '' : SIDS.has(ix) ? 'S:' : nm === 'staff' && !PIDS.has(ix) ? 'X:' : ''}${nm}.${((x - b) % sz).toString(16)}`; cnt.set(key, (cnt.get(key) ?? 0) + 1); if (key[1] === ':') (RIDS.get(key) ?? RIDS.set(key, new Set()).get(key)!).add(ix); break; }
      return f.call(this, a);
    };
  }
  const d0 = g.date;
  while (g.date === d0 || !g.dayDone) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); if (g.date > addD(d0, 1)) break; }
  const byOff = new Map<string, Stat>();
  for (const [k, s] of stats) { const [r, f] = k.split('.'); const nm = names(({ staff: STAFF, player: PLAYER, contract: CONTRACT, club: CLUB, nation: NATION, row: ROW } as Record<string, Rec>)[r.replace(/^S:/, '')] ?? ({ name: r, size: 0 } as Rec)); const off = [...nm].find(([, v]) => v === f.replace(/\(.*$/, ''))?.[0] ?? parseInt(f.replace('+0x', ''), 16); byOff.set(`${r}.${off.toString(16)}`, s); }
  const top = [...cnt].filter(([k]) => !process.env.READS_S || k.startsWith('S:') || k.startsWith('X:')).sort((a, b) => b[1] - a[1]).slice(0, +(process.env.READS) || 60);
  console.log(`\n== læsninger ${g.date} (post.forskydning: antal | rundtur ens/afv)`);
  for (const [k, n] of top) { const s = byOff.get(k); console.log(`${k.padEnd(14)} ${String(n).padStart(9)} poster ${String(RIDS.get(k)?.size ?? '-').padStart(5)}  ${s ? `ens ${s.same} afv ${s.diff}` : '(ikke sammenlignet/ingen afv-post)'}`); }
}
function addD(iso: string, n: number) { return new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10); }
