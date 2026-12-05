// tr-target/sel: kontraktspillere pr. PL-klub fordelt på kategorier – oraklets dagsbilleder mod spillet (GameState) ved samme datoer.
// Kategorier (i rækkefølge): udl (udlejet: lejekontrakt hos anden klub), ny (navnet fandtes ikke ved 14/7-01 – regens/ungdom), ung (≤ 18 år),
// f (staff +0x5e = 2 førsteholdet / cmPlace 2), r (resten). Plus strømme mellem datoerne: PL-kontrakter, der forsvandt (til hvem/hvad).
//   WORLD=<world-dbs2.json> SEED=n [ONLY_ORACLE=1] node scripts/measure.mjs -- npx tsx scripts/k7-squad-cats.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, getLoanContract, type SparseMem } from '../src/game/cmMem';

const SEED = Number(process.env.SEED ?? 1);
const E = `${homedir()}/cm0102-engine/oracle/daysnap`;
const DATES = (process.env.DATES ?? '2001-07-14,2002-01-01,2002-07-13').split(',');
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
type Rec = { club: string; pl: boolean; cat: string; age: number };
type Side = Map<string, Rec>[];   // pr. dato: navn → kontraktklub
const CATS = ['udl', 'ny', 'ung', 'f', 'r'];

function oracleDir(iso: string) {
  if (iso >= '2002-07-01') return `${E}/s${SEED}-3.9.60-y23-e14`;
  return SEED === 1 ? `${E}/s1-3.9.60-e1` : `${E}/s${SEED}-3.9.60-e14`;
}
function oracleAt(iso: string, start: Set<string> | null): Map<string, Rec> {
  const ix = readDaySnapIndex(oracleDir(iso))!;
  const e = ix.snaps.filter((x) => x.iso >= iso).sort((a, b) => a.iso.localeCompare(b.iso))[0] ?? ix.snaps[ix.snaps.length - 1];
  console.error(`orakel ${iso} → ${e.iso}`);
  const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4);
  const out = new Map<string, Rec>();
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue;
    const k = getContract(m, st); if (!k) continue;
    const cid = m.s32(k + 4); if (cid < 0) continue;
    const club = C + 0x245 * cid, dv = m.u32(club + 0x57);
    const pl = (dv ? str(m, dv + 4) : '') === 'English Premier Division';
    const nm = str(m, m.u32(st + 0xc)) || `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`;
    const lk = getLoanContract(m, st);
    const age = m.u8(st + 0x18);
    const cat = lk && m.s32(lk + 4) !== cid ? 'udl' : start && !start.has(nm) ? 'ny' : age <= 18 ? 'ung' : (m.u8(st + 0x5e) & 3) === 2 ? 'f' : 'r';
    out.set(nm + '|' + id, { club: str(m, club + 4), pl, cat, age });
  }
  return out;
}
const nameOf = (k: string) => k.slice(0, k.lastIndexOf('|'));
function summary(tag: string, iso: string, snap: Map<string, Rec>) {
  const clubs = new Map<string, Record<string, number>>();
  for (const r of snap.values()) if (r.pl) { const o = clubs.get(r.club) ?? Object.fromEntries(CATS.map((c) => [c, 0])); o[r.cat]++; clubs.set(r.club, o); }
  const nc = clubs.size || 1, tot = Object.fromEntries(CATS.map((c) => [c, 0]));
  for (const o of clubs.values()) for (const c of CATS) tot[c] += o[c];
  const all = CATS.reduce((s, c) => s + tot[c], 0);
  console.log(`${tag} ${iso} klubber ${clubs.size} pr. klub ${(all / nc).toFixed(1)} | ` + CATS.map((c) => `${c} ${(tot[c] / nc).toFixed(1)}`).join(' '));
}
// strømme: PL-kontrakter ved a, der ikke er i samme PL-klub ved b
function flows(tag: string, a: Map<string, Rec>, b: Map<string, Rec>) {
  const bn = new Map<string, Rec>(); for (const [k, r] of b) bn.set(nameOf(k), r);
  const an = new Map<string, Rec>(); for (const [k, r] of a) an.set(nameOf(k), r);
  const out: Record<string, number> = {}, inn: Record<string, number> = {};
  const bump = (o: Record<string, number>, k: string) => { o[k] = (o[k] ?? 0) + 1; };
  for (const [k, r] of a) { if (!r.pl) continue; const x = bn.get(nameOf(k));
    if (!x) bump(out, r.age >= 33 ? 'væk≥33' : 'væk<33'); else if (x.club !== r.club) bump(out, x.pl ? 'tilPL' : 'tilAndet'); }
  for (const [k, r] of b) { if (!r.pl) continue; const x = an.get(nameOf(k));
    if (!x) bump(inn, r.age <= 18 ? 'nyUng' : 'nyÆldre'); else if (x.club !== r.club) bump(inn, x.pl ? 'fraPL' : 'fraAndet'); }
  const f = (o: Record<string, number>) => Object.entries(o).sort().map(([k, v]) => `${k} ${(v / 20).toFixed(1)}`).join(' ');
  console.log(`${tag}   ud: ${f(out)} | ind: ${f(inn)}  (pr. klub)`);
}

(async () => {
  const O: Side = [];
  let startSet: Set<string> | null = null;
  for (const d of DATES) { const s = oracleAt(d, startSet); if (!startSet) startSet = new Set([...s.keys()].map(nameOf)); O.push(s); }
  // startens 'ny' giver ingen mening – genberegn startdatoen uden mængden er gjort ovenfor (null)
  DATES.forEach((d, i) => summary(`O s${SEED}`, d, O[i]));
  for (let i = 1; i < DATES.length; i++) flows(`O ${DATES[i - 1]}→${DATES[i]}`, O[i - 1], O[i]);
  if (process.env.ONLY_ORACLE) return;
  const { createGame } = await import('../src/game/newgame');
  const { gs } = await import('../src/game/state');
  const { defaultAdvance } = await import('./lib/snapshot');
  const { ageOn } = await import('../src/game/dates');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: SEED, mode: 'authentic' });
  const g = gs();
  const U: Side = [];
  let uStart: Set<string> | null = null;
  for (const d of DATES) {
    defaultAdvance(g, d);
    const out = new Map<string, Rec>();
    for (const p of Object.values(g.players)) {
      if (!p.contract || p.virtual || !p.club) continue;
      const home = p.loan?.from ?? p.club, hc = g.clubs[home]; if (!hc) continue;
      const lg = g.comps?.[hc.league as unknown as string]?.name ?? (g as unknown as { leagues?: Record<string, { name: string }> }).leagues?.[hc.league as unknown as string]?.name ?? '';
      const nm = `${p.first} ${p.last}`.trim(), age = ageOn(p.dob, g.date.slice(0, 10));
      const cat = p.loan ? 'udl' : uStart && !uStart.has(nm) ? 'ny' : age <= 18 ? 'ung' : p.cmPlace === 2 ? 'f' : 'r';
      out.set(nm + '|' + p.id, { club: hc.name, pl: lg === 'English Premier Division', cat, age });
    }
    if (!uStart) uStart = new Set([...out.keys()].map(nameOf));
    U.push(out);
    summary(`U s${SEED}`, g.date.slice(0, 10), out);
  }
  for (let i = 1; i < DATES.length; i++) flows(`U ${DATES[i - 1]}→${DATES[i]}`, U[i - 1], U[i]);
})();
