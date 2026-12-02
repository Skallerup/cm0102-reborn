// Pensioneringsmeldingen (staffState +0xb & 0x30 = 0x7a7eb0 / Player.cmRetire) for spillerne 33+ i engelsk klub 14/7-02, hver 14. dag
// gennem sæson 2 – oraklet mod vores spil: hvor mange bliver meldt, hvor mange af de meldte forsvinder, og hvor mange meldte bliver (aflyst).
//   ORSEED=1 npx tsx scripts/k7-age33-flag.ts o
//   CM_SEED=1 WORLD=<world-dbs2> node scripts/measure.mjs -- npx tsx scripts/k7-age33-flag.ts u
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';

const side = process.argv[2] ?? 'o';
const ORSEED = Number(process.env.ORSEED ?? 1);
const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/s${ORSEED}-3.9.60-y23-e14`)!;
const DATES = ix.snaps.map((e) => e.iso).filter((d, i, a) => a.indexOf(d) === i && d <= '2003-08-10').sort();
type Row = { ca: number; age: number; club: number; flag: number; loan?: boolean; dob: string };
const snaps: Map<number, Row>[] = [];
if (side === 'o') {
  const str = (m: { u8(a: number): number }, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  for (const iso of DATES) {
    const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === iso)!);
    const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
    const eng = new Set<number>();
    for (let i = 0; i < nc; i++) if (str(m, m.u32(C + 0x245 * i + 0x53) + 4, 51) === 'England') eng.add(i);
    const s = new Map<number, Row>();
    for (let id = 0; id < n; id++) {
      const st = S + 0x6e * id, pr = m.u32(st + 0x61);
      if (!pr || m.u8(st + 0x3d) === 16) continue;   // job 16 = pensioneret spiller (0x7aace0)
      const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
      const row = m.u32(0xae2d0c) + 79 * id;
      s.set(id, { ca: m.s16(pr + 5), age: m.s8(st + 0x18), club: eng.has(cix) ? cix : cix >= 0 ? -2 : -1, flag: (m.u8(row + 0xb) >> 4) & 3, loan: m.s32(row + 4) >= 0, dob: `${m.s16(st + 0x10)}/${m.u16(st + 0x12)}` });
    }
    snaps.push(s);
  }
} else {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { gs } = await import('../src/game/state');
  const { ageOn } = await import('../src/game/dates');
  const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  const user = w.clubs.find((c) => c[1] === 'Arsenal')![0] as number;
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
  gs().manager.holiday = {};
  const g: GameState = gs();
  const todo = [...DATES];
  let guard = 0;
  const listed = new Map<number, number>();   // id → antal billeder på listen (g.cmRet.list)
  while (todo.length && guard++ < 100000) {
    const prev = new Date(Date.parse(todo[0]) - 86400000).toISOString().slice(0, 10);
    if (g.date >= prev && g.dayDone && !g.pendingFixture) {
      todo.shift();
      const s = new Map<number, Row>();
      const onList = new Set((g.cmRet?.list ?? []).map((e) => e.id));
      for (const p of Object.values(g.players)) {
        if (p.virtual) continue;
        const c = p.club ? g.clubs[p.club] : undefined;
        s.set(p.id, { ca: p.ca, age: ageOn(p.dob, g.date), club: c ? (c.nation === eng ? c.id : -2) : -1, flag: (p.cmRetire ? 1 : 0) | (onList.has(p.id) ? 4 : 0), loan: !!p.loan, dob: p.dob });
      }
      snaps.push(s);
      continue;
    }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
  }
  // DETAIL=1: de meldte, der stadig er spillere ved slut – deres skifter (Player.moves) og kontrakt
  if (process.env.DETAIL) for (const p of Object.values(g.players)) {
    if (!p.cmRetire && !snaps.some((s) => (s.get(p.id)?.flag ?? 0) & 1)) continue;
    const r0 = snaps[0].get(p.id); if (!r0 || r0.age < 33 || r0.club < 0) continue;
    const fd = DATES[snaps.findIndex((s) => (s.get(p.id)?.flag ?? 0) & 1)];
    const e = [...(g.cmRet?.list ?? []), ...(g.cmRet?.ext ?? [])].find((x) => x.id === p.id);
    console.log(`DETAIL ${p.id} ${p.first} ${p.last} alder ${ageOn(p.dob, g.date)} CA ${p.ca} meldt ${fd} klub ${r0.club}→${p.club} kontrakt ${p.contract?.expires ?? '-'} joined ${p.joined} cmRetire ${!!p.cmRetire} liste ${e ? `a${e.a} r${e.r} club${e.club}` : '-'} moves ${JSON.stringify((p.moves ?? []).filter((m) => m.date >= '2002-07'))}`);
  }
}
// kohorte: 33+ i engelsk klub ved første billede
const first = snaps[0], last = snaps[snaps.length - 1];
const band = (ca: number) => (ca < 80 ? 'CA<80' : ca < 110 ? 'CA80-109' : 'CA110+');
const agg = new Map<string, number[]>();
const add = (k: string, i: number) => { const a = agg.get(k) ?? [0, 0, 0, 0, 0, 0]; a[i]++; agg.set(k, a); };
for (const [id, r] of first) {
  if (r.age < 33 || r.club < 0) continue;
  const same = (x: Row | undefined) => (x && x.dob === r.dob ? x : undefined);   // oraklets regen tager den pensioneredes post
  const fl = snaps.some((s) => (same(s.get(id))?.flag ?? 0) & 3);
  const L = same(last.get(id)), gone = !L || L.club === -1;   // klubløs ved slut (oraklet beholder de pensionerede i staff-tabellen)
  const moved = !gone && L!.club !== r.club;
  for (const k of [band(r.ca), `alder ${Math.min(r.age, 39)}`, 'alle']) {
    add(k, 0);
    if (fl) add(k, 1);
    if (fl && gone) add(k, 2);
    if (fl && !gone) add(k, 3);
    if (fl && moved) add(k, 4);
    if (!fl && gone) add(k, 5);
  }
}
console.log(`${side} frø ${side === 'o' ? ORSEED : process.env.CM_SEED ?? 1}: ${DATES[0]} → ${DATES[DATES.length - 1]}`);
console.log('gruppe n meldt meldt+væk meldt+bliver meldt+anden-klub umeldt+væk   (væk = pensioneret/klubløs ved slut)');
for (const [k, a] of [...agg].sort()) console.log(k, a.join(' '));
