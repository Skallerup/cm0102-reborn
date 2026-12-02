// check_retirement 0x7a7310's inddata for spillere 33+ i engelsk klub – oraklet (dagsbillederne) mod vores spil på samme datoer.
// Pr. spiller: alder, T, CA/PA, omdømmet pr.cur (+0xb), kontraktens +0x3d (plan) / +0x3e / +0x45 / +0x4f, og den gren reglen tager
// (uden rand: AMB-grenen tælles som 'amb?'). Udskriver fordelingerne pr. CA-gruppe og JSON (OUT=fil) til parvis sammenligning (id).
//   npx tsx scripts/k7-age33-inputs.ts o [datoer]                (oraklet, ORSEED=1..3)
//   CM_SEED=1 WORLD=<world-dbs2> node scripts/measure.mjs -- npx tsx scripts/k7-age33-inputs.ts u [datoer]
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';

interface R { id: number; age: number; gk: number; f: number; am: number; ca: number; pa: number; cur: number; sc: boolean; plan: number; b3e: number; b45: number; b4f: number;
  wage: number; expY: number; year: number; days: number; loy: number; amb: number; np: boolean; br?: string }
const side = process.argv[2] ?? 'o';
const DATES = (process.argv[3] ?? '2002-07-14,2003-03-09').split(',');
const ORSEED = Number(process.env.ORSEED ?? 1);

/** 0x7a7310 for en spiller med klub i en indlæst division (England) – uden rand */
function branch(r: R): string {
  let T = r.gk >= 15 ? 34 : r.f < 15 && r.am < 15 ? 31 : 30;
  if (r.age <= T) return 'age<=T';
  if (r.age > 33) { if (!r.sc) T--; else if (r.b45 && (r.f === 20 || r.am === 20 || (r.b4f & 0xf0) === 0x70)) T--; }
  if (r.sc && r.wage > 750 * (r.loy + 10) && r.expY > r.year) { T--; if (r.loy < 6) T--; }
  const v = (Math.trunc((1 - (r.age - T) * 0.075) * r.cur) << 16) >> 16;
  if (r.age > 45) return 'age>45';
  if (r.age > T + 2 && r.age > 31 && r.sc && r.b3e > 5) return 'b3e>5';
  if (r.age > T + 3 && r.sc && r.days < 300 && r.plan < 50) {
    if (r.np) return 'np';
    if (r.pa * 0.85 > r.ca) return 'amb?';
  }
  if (v > 5500) return 'v>5500';
  if (r.ca > 100) return 'ca>100';
  if (r.ca < 10 || v < 1500) return 'v<1500';
  return r.plan < 0 ? 'plan<0' : 'stay';
}

const out: Record<string, R[]> = {};
if (side === 'o') {
  const E = `${homedir()}/cm0102-engine/oracle/daysnap/s${ORSEED}-3.9.60-y23-e14`;
  const ix = readDaySnapIndex(E)!;
  const str = (m: { u8(a: number): number }, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  for (const iso of DATES) {
    const e = ix.snaps.find((x) => x.iso === iso); if (!e) { console.log('mangler', iso); continue; }
    const m = loadDaySnap(ix, e);
    const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c), K = m.u32(m.u32(0xae1050));
    const day = m.s16(0xae2c90), year = m.s16(0xae2c92);
    const eng = new Set<number>();
    for (let i = 0; i < nc; i++) if (str(m, m.u32(C + 0x245 * i + 0x53) + 4, 51) === 'England') eng.add(i);
    const rows: R[] = [];
    for (let id = 0; id < n; id++) {
      const st = S + 0x6e * id, pr = m.u32(st + 0x61);
      if (!pr) continue;
      const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
      if (!eng.has(cix) || !m.u32(cadr + 0x57)) continue;
      const age = m.s8(st + 0x18); if (age < 33) continue;
      const row = m.u32(0xae2d0c) + 79 * id, ki = m.s32(row);
      const k = ki >= 0 ? K + 80 * ki : 0;
      const expD = k ? m.s16(k + 0x2d) : 0, expY = k ? m.s16(k + 0x2f) : 0;
      rows.push({ id, age, gk: m.u8(pr + 0xf), f: m.u8(pr + 0x15), am: m.u8(pr + 0x14), ca: m.s16(pr + 5), pa: m.s16(pr + 7), cur: m.s16(pr + 0xb), sc: !!k,
        plan: k ? m.s8(k + 0x3d) : -100, b3e: k ? m.s8(k + 0x3e) : 0, b45: k ? m.u32(k + 0x45) : 0, b4f: k ? m.u8(k + 0x4f) : 0, wage: k ? m.s32(k + 0xc) : 0,
        expY, year, days: (expY - year) * 365 + expD - day, loy: m.s8(st + 0x59), amb: m.s8(st + 0x57), np: !!m.u32(st + 0x69) });
    }
    out[iso] = rows;
  }
} else {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { gs } = await import('../src/game/state');
  const { prOf, npStaffOf, pairOf } = await import('../src/game/cmRetire');
  const { ageOn } = await import('../src/game/dates');
  const { ATTRS } = await import('../src/game/attributes');
  const IX = (k: string) => ATTRS.findIndex((a) => a.key === k);
  const A_AMB = IX('ambition'), A_LOY = IX('loyalty');
  const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  const user = w.clubs.find((c) => c[1] === 'Arsenal')![0] as number;
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
  gs().manager.holiday = {};
  const g: GameState = gs();
  const todo = [...DATES];
  let guard = 0;
  while (todo.length && guard++ < 100000) {
    const prev = new Date(Date.parse(todo[0]) - 86400000).toISOString().slice(0, 10);
    if (g.date >= prev && g.dayDone && !g.pendingFixture) {
      const iso = todo.shift()!;
      const rows: R[] = [];
      const today = pairOf(g.date);
      const D = (x: number) => Math.round(Date.UTC(Math.trunc(x / 1000), 0, 1) / 864e5) + (x % 1000);
      for (const p of Object.values(g.players)) {
        const c = p.club ? g.clubs[p.club] : undefined;
        if (p.virtual || !c || c.nation !== eng) continue;
        const age = ageOn(p.dob, g.date); if (age < 33) continue;
        const pr = prOf(p), k = p.cmContract, ct = p.contract;
        const at = (i: number) => Math.round(p.attrs[i] || 10);
        rows.push({ id: p.id, age, gk: pr.gk, f: pr.f, am: pr.am, ca: pr.ca, pa: pr.pa, cur: pr.cur, sc: !!ct, plan: ct && k ? (k.b3d << 24) >> 24 : ct ? 999 : -100,
          b3e: k ? (k.b3e << 24) >> 24 : 0, b45: k?.b45 ? 1 : 0, b4f: k?.b4f ?? 0, wage: ct ? Math.round(ct.wage * 0.86) : 0, expY: ct ? +ct.expires.slice(0, 4) : 0,
          year: +g.date.slice(0, 4), days: ct ? D(pairOf(ct.expires)) - D(today) : 0, loy: at(A_LOY), amb: at(A_AMB), np: !!npStaffOf(g, p) });
      }
      out[iso] = rows;
      continue;
    }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
  }
}
const band = (ca: number) => (ca < 80 ? 'CA<80' : ca < 110 ? 'CA80-109' : 'CA110+');
for (const [iso, rows] of Object.entries(out)) {
  for (const r of rows) r.br = branch(r);
  console.log(`== ${side} ${iso}: ${rows.length} spillere 33+ (engelsk klub)`);
  for (const b of ['CA<80', 'CA80-109', 'CA110+']) {
    const rs = rows.filter((r) => band(r.ca) === b); if (!rs.length) continue;
    const cnt = new Map<string, number>(); for (const r of rs) cnt.set(r.br!, (cnt.get(r.br!) ?? 0) + 1);
    const pct = (f: (r: R) => boolean) => ((100 * rs.filter(f).length) / rs.length).toFixed(0) + '%';
    const mean = (f: (r: R) => number) => (rs.reduce((s, r) => s + f(r), 0) / rs.length).toFixed(1);
    console.log(`${b} n=${rs.length} plan<0 ${pct((r) => r.plan < 0)} plan<50 ${pct((r) => r.plan < 50)} b3e>5 ${pct((r) => r.b3e > 5)} cur ${mean((r) => r.cur)} plan ${mean((r) => r.plan)} b3e ${mean((r) => r.b3e)} days<300 ${pct((r) => r.days < 300)} | ` +
      [...cnt].sort((a, c) => c[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(' '));
  }
}
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify(out));
