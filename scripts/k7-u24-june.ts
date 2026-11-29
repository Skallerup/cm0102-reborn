// K7 u24 (før/efter-måling): ventende aftalte fremtidige skifter 18/5-02 (n<tidsnibble>[k = kontrakttilbud][$ = beløb], som k7-future-ours.ts /
// k7-future-oracle.ts) og juni-skifterne 1/6–1/7-02 til engelske klubber med beløb (alle / under 24 / på kontraktens udløbsdag). Arsenal på ferie.
//   WORLD=<world dbs2> CM_SEED=1 node scripts/measure.mjs -- npx tsx scripts/k7-u24-june.ts
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs } from '../src/game/state';

const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
gs().manager.holiday = {};
const yrs = (d: string, dob: string) => (Date.parse(d) - Date.parse(dob)) / (365.25 * 864e5);
const exp = new Map<number, string>();
let snapped = false, guard = 0;
const june = { fee: 0, u24: 0, u24exp: 0 };
while (gs().date < '2002-07-02' && guard++ < 20000) {
  const g = gs();
  if (!g.userClub) {
    const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
    if (offer) applyAction({ t: 'acceptJob', club: offer });
    else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
  }
  if (!snapped && g.date >= '2002-05-18') {
    snapped = true;
    const nib: Record<string, number> = {};
    for (const o of g.offers) if (o.cmAi && o.status === 'accepted' && o.cmFut) { const k = `n${o.cmTime ?? 0}${o.cmK ? 'k' : ''}${o.fee ? '$' : '0'}`; nib[k] = (nib[k] ?? 0) + 1; }
    console.log(g.date, 'ventende fremtidige', JSON.stringify(nib));
    // som k7-n4-who.ts: alder på kontraktens udløbsdag (u24 → 0x8d0780 giver beløb), sælgerens/køberens land; alle n4-kontrakttilbud pr. status
    const yi = (a: string, b: string) => { const [ya, ma, da] = a.split('-').map(Number), [yb, mb, db] = b.split('-').map(Number); let y = yb - ya; if (mb < ma || (mb === ma && db < da)) y--; return y; };
    const h: Record<string, number> = {}, all: Record<string, number> = {};
    for (const o of g.offers) {
      if (!o.cmAi || o.cmTime !== 4 || !o.cmK) continue;
      const p = g.players[o.player]; if (!p?.dob || !p.contract) continue;
      const a = yi(p.dob, p.contract.expires.slice(0, 10));
      const u = a < 24 ? 'u24' : 'o24';
      all[`${o.status}|${u}`] = (all[`${o.status}|${u}`] ?? 0) + 1;
      if (o.status !== 'accepted' || !o.cmFut) continue;
      const key = `${u}|${o.fee ? '$' : '0'}|s${g.clubs[o.seller]?.nation === eng ? 'E' : 'x'}|b${g.clubs[o.buyer]?.nation === eng ? 'E' : 'x'}`;
      h[key] = (h[key] ?? 0) + 1;
    }
    console.log('  n4k', JSON.stringify(Object.fromEntries(Object.entries(h).sort())), 'alle n4k-tilbud', JSON.stringify(Object.fromEntries(Object.entries(all).sort())));
  }
  if (snapped && process.env.STOP) break;
  if (g.date >= '2002-05-31') for (const p of Object.values(g.players)) if (p.contract) exp.set(p.id, p.contract.expires.slice(0, 10));
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
}
const g = gs();
for (const p of Object.values(g.players)) for (const mv of p.moves ?? []) {
  if (mv.loan || !mv.from || !mv.to || mv.fee <= 0 || mv.date < '2002-06-01' || mv.date > '2002-07-01') continue;
  if (g.clubs[mv.to]?.nation !== eng) continue;
  june.fee++;
  if (yrs(mv.date, p.dob) < 24) { june.u24++; if (exp.get(p.id) === mv.date) june.u24exp++; }
}
console.log('juni-køb (engelske købere, beløb)', JSON.stringify(june));
