// Spillernes klub ved spilstart mod oraklet (11/12, startclub): createGame (som exact-adapter.ts) mod oraklets dagsbillede 14/7-01.
// Pr. spiller (parret på efternavn + fødselsdato, ellers fornavn + efternavn + år): oraklets staff +0x39 (klub), kontrakten (række +0 → clubId)
// og lejekontrakten (række +4 → clubId) mod vores p.club / p.loan.from. Skriver én linje pr. afvigelse (TSV) til OUT.
//   WORLD=<world-dbs2-oraclekeep.json> [DAYSNAP=…] [SEED=1] [OUT=fil.tsv] npx tsx scripts/exact-startclub.ts [D=2001-07-14]
import { readFileSync, writeFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { buildSlMem } from '../src/game/cmShortlistGame';

const D = process.argv.slice(2).find((a) => /^\d{4}-\d\d-\d\d$/.test(a)) ?? '2001-07-14';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const e = ix.snaps.find((s) => s.iso === D) ?? ix.snaps[0];
const O = loadDaySnap(ix, e);
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const SM = buildSlMem(g), MEM = SM.memOf, U = SM.m, sbU = U.u32(0xae23bc);

const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = O.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const norm = (s: string) => s.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase();
const sb = O.u32(0xae23bc), cb = O.u32(0xae23b4), rb = O.u32(0xae2d0c), kb = O.u32(O.u32(0xae1050));
const nO = O.s32(0xae2364);
const clubName = (adr: number) => (adr ? str(O.u32(adr + 4) || 0) || str(adr + 4) : '');
// klubpost: +0 = databasens id, navnet: prøv peger og indlejret streng
const clubAtAdr = (adr: number) => (adr ? O.s32(adr) : -1);
const ourClub = new Map<number, string>(Object.values(g.clubs).filter(Boolean).map((c: any) => [c.id, c.name]));
const oClubName = new Map<number, string>();
for (let i = 0; i < 20000; i++) { const a = cb + 0x245 * i; const id = O.s32(a); if (id !== i) break; oClubName.set(id, str(a + 4)); }
const oName = (id: number) => (id < 0 ? '-' : oClubName.get(id) ?? `#${id}`);
const uName = (id: number) => (id <= 0 ? '-' : ourClub.get(id) ?? `#${id}`);

type OR = { idx: number; dbid: number; club: number; con: number; loan: number; first: string; last: string; common: string; dob: string };
const byCa = new Map<string, OR[]>(), byDob = new Map<string, OR[]>(), byYear = new Map<string, OR[]>(), byLY = new Map<string, OR[]>();
const add = (M: Map<string, OR[]>, k: string, r: OR) => (M.get(k) ?? M.set(k, []).get(k)!).push(r);
for (let id = 0; id < nO; id++) {
  const st = sb + 0x6e * id;
  if (!O.u32(st + 0x61)) continue;
  const row = rb + 79 * id, ci = O.s32(row), li = O.s32(row + 4);
  const r: OR = { idx: id, dbid: O.s32(st), club: clubAtAdr(O.u32(st + 0x39)), con: ci >= 0 ? O.s32(kb + 80 * ci + 4) : -1, loan: li >= 0 ? O.s32(kb + 80 * li + 4) : -1,
    first: str(O.u32(st + 4)), last: str(O.u32(st + 8)), common: str(O.u32(st + 0xc)), dob: dayIso(O.s16(st + 0x10), O.u16(st + 0x12)) };
  { const pr = O.u32(st + 0x61); add(byCa, `${r.dob.slice(0, 4)}|${norm(r.first)}|${norm(r.last)}|${O.s16(pr + 5)}|${O.s16(pr + 7)}`, r); }
  add(byDob, `${r.dob}|${norm(r.last)}`, r); add(byYear, `${r.dob.slice(0, 4)}|${norm(r.first)}|${norm(r.last)}`, r);
  if (r.common) add(byDob, `${r.dob}|${norm(r.common)}`, r);
  add(byLY, `${r.dob.slice(0, 4)}|${norm(r.common || r.last)}`, r);
}
let pair = 0, miss = 0, amb = 0, same = 0, nomem = 0;
const out: string[] = ['navn\tdob\tvores klub\tvores moderklub(leje)\toraklets staff.club\toraklets kontrakt\toraklets leje\tdb-klub\tdb-leje'];
const used = new Set<number>();
const wById = new Map<number, any>(); for (const p of w.players ?? []) wById.set(p.id ?? p[0], p);
const plist = Object.values(g.players) as any[];
const keyed = new Map<number, OR[] | undefined>();
const exact = (p: any) => {
  const hasMem = MEM.get(p.id) !== undefined;
  let c: OR[] | undefined;
  if (hasMem) { const st = sbU + 0x6e * MEM.get(p.id)!, pr = U.u32(st + 0x61); const k = (f: string, l: string) => `${p.dob.slice(0, 4)}|${norm(f)}|${norm(l)}|${U.s16(pr + 5)}|${U.s16(pr + 7)}`; c = byCa.get(k(p.first, p.last)); if (!c) c = byCa.get(k('', p.last)); }
  if (!c || c.length !== 1) c = byDob.get(`${p.dob.slice(0, 10)}|${norm(p.last)}`);
  return c && c.length === 1 ? c : undefined;
};
for (const p of plist) { const c = exact(p); if (c && !used.has(c[0].idx)) { used.add(c[0].idx); keyed.set(p.id, c); } }
for (const p of plist) {
  const hasMem = MEM.get(p.id) !== undefined; if (!hasMem) nomem++;
  let c = keyed.get(p.id);
  if (!c) {
    const free = (x?: OR[]) => x?.filter((r) => !used.has(r.idx));
    const oursConN = uName(p.loan ? p.loan.from : p.club);
    const pick = (x?: OR[]) => { const f = free(x); if (!f || f.length <= 1) return f; const s = f.filter((r) => oName(r.con) === oursConN); return s.length === 1 ? s : f; };
    c = pick(byYear.get(`${p.dob.slice(0, 4)}|${norm(p.first)}|${norm(p.last)}`));
    if (!c || c.length !== 1) c = pick(byLY.get(`${p.dob.slice(0, 4)}|${norm(p.last)}`));
    if (!c || !c.length) { miss++; continue; } if (c.length !== 1) { amb++; continue; }
    used.add(c[0].idx);
  }
  const r = c[0]; pair++;
  // vores: club = hvor han spiller; leje → loan.from = moderklub. Oraklets: kontrakt = moderklub, leje = lejeklub
  const oursCon = p.loan ? p.loan.from : p.club, oursLoan = p.loan ? p.club : -1;
  if (uName(oursCon) === oName(r.con) && uName(oursLoan) === oName(r.loan)) { same++; continue; }
  out.push([`${p.first} ${p.last}`, p.dob.slice(0, 10), uName(p.club), p.loan ? uName(p.loan.from) : '-', oName(r.club), oName(r.con), oName(r.loan), String(p.id) + '/' + r.dbid, hasMem ? 'mem' : '-'].join('\t'));
}
console.log(`dag ${e.iso}: parret ${pair} (ens ${same}, afviger ${out.length - 1}), uden modpart ${miss}, tvetydige ${amb}, uden post ${nomem}; oraklets spillere ${nO}`);
if (process.env.OUT) writeFileSync(process.env.OUT, out.join('\n') + '\n');
else console.log(out.slice(0, 30).join('\n'));
if (process.env.FIND) for (let id = 0; id < nO; id++) {
  const st = sb + 0x6e * id; const l = str(O.u32(st + 8));
  if (norm(l) === norm(process.env.FIND)) console.log('O', id, str(O.u32(st + 4)), '|', l, '|', str(O.u32(st + 0xc)), dayIso(O.s16(st + 0x10), O.u16(st + 0x12)), 'pl', O.u32(st + 0x61) ? 1 : 0, 'club', oName(clubAtAdr(O.u32(st + 0x39))));
}
if (process.env.OMISS) {
  const all = [...byDob.values()].flat(); const seen = new Set<number>(); let k = 0; const byClub = new Map<string, number>();
  for (const r of all) { if (seen.has(r.idx) || used.has(r.idx)) continue; seen.add(r.idx); k++; byClub.set(oName(r.con), (byClub.get(oName(r.con)) ?? 0) + 1); if (k <= +process.env.OMISS) console.log('omiss', r.first, '|', r.last, '|', r.common, r.dob, oName(r.con), oName(r.loan)); }
  console.log('oraklets uparrede', k, [...byClub].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([a, b]) => `${a}:${b}`).join(' '));
}
if (process.env.OURS) for (const p of plist) if (norm(p.last) === norm(process.env.OURS)) { const mid = MEM.get(p.id); console.log('U', p.id, p.first, p.last, p.dob, uName(p.club), 'mem', mid, mid !== undefined ? `ca ${U.s16(U.u32(sbU + 0x6e * mid + 0x61) + 5)} pa ${U.s16(U.u32(sbU + 0x6e * mid + 0x61) + 7)}` : ''); }
if (process.env.BTEAM) {
  const re = new RegExp(process.env.BTEAM);
  console.log('oraklets klubber', [...oClubName].filter(([, n]) => re.test(n)).map(([i, n]) => `${i}:${n}`).join(', '));
  const oc = new Map<string, number>(); for (const r of [...byDob.values()].flat()) if (re.test(oName(r.con))) oc.set(oName(r.con), (oc.get(oName(r.con)) ?? 0) + 1);
  const uc = new Map<string, number>(); for (const p of plist) if (re.test(uName(p.club))) uc.set(uName(p.club), (uc.get(uName(p.club)) ?? 0) + 1);
  console.log('oraklets spillere', [...oc].join(' '), '| vores', [...uc].join(' '));
}
if (process.env.CON) for (let id = 0; id < nO; id++) {
  const st = sb + 0x6e * id; if (norm(str(O.u32(st + 8))) !== norm(process.env.CON) && norm(str(O.u32(st + 0xc))) !== norm(process.env.CON)) continue;
  const row = rb + 79 * id, ci = O.s32(row); if (ci < 0) continue; const k = kb + 80 * ci;
  console.log('K', id, str(O.u32(st + 8)), dayIso(O.s16(st + 0x10), O.u16(st + 0x12)), 'club', oName(O.s32(k + 4)), 'start', dayIso(O.s16(k + 0x25), O.u16(k + 0x27)), 'end', dayIso(O.s16(k + 0x2d), O.u16(k + 0x2f)), 'type', O.u8(k + 0x35).toString(16), 'wage', O.s32(k + 0xc), 'joined', dayIso(O.s16(st + 0x3e), O.u16(st + 0x40)), 'cend', dayIso(O.s16(st + 0x46), O.u16(st + 0x48)), 'hist', [0, 1, 2, 3, 4].map((j) => `${oName(O.s32(row + 0xe + 5 * j))}/${O.u8(row + 0x12 + 5 * j)}`).join(','));
}
if (process.env.SQ) {
  const seen = new Set<number>(); const o: string[] = [];
  for (const r of [...byDob.values()].flat()) if (!seen.has(r.idx) && oName(r.con) === process.env.SQ) { seen.add(r.idx); o.push(`${r.common || r.last}${used.has(r.idx) ? '' : '*'}`); }
  console.log('O', o.length, o.join(', '));
  const u = plist.filter((p) => uName(p.club) === process.env.SQ).map((p) => `${p.last}${MEM.get(p.id) === undefined ? '#' : ''}`);
  console.log('U', u.length, u.join(', '));
}
