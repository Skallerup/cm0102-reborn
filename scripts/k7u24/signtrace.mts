// signtrace.mts <datoA> <datoB>: klubløse u24, der får klub A→B – stak + kontrakt efter dagen (WORLD, CM_SEED; kræver den midlertidige
// krog globalThis.__scHook i state.ts setClub)
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const { loadOrCreate, defaultAdvance } = await import(R + 'scripts/lib/snapshot');
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const [DA, DB] = process.argv.slice(2);
const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: DA, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
const age = (p: any) => { const d = new Date(g.date), b = new Date(p.dob); let a = d.getUTCFullYear() - b.getUTCFullYear(); if (d.getUTCMonth() * 40 + d.getUTCDate() < b.getUTCMonth() * 40 + b.getUTCDate()) a--; return a; };
const { cmAiTerms } = await import(R + 'src/game/cmContractGame');
const hits: any[] = [];
(globalThis as any).__scHook = (p: any, club: number) => {
  if (p.club || !club || age(p) >= 24) return;
  const st = (new Error().stack ?? '').split('\n').slice(2, 9).map((l) => l.trim().replace(/\(.*\/src\//, '(').replace(/^at /, '')).join(' < ');
  (globalThis as any).__dbg = 1; const a = cmAiTerms(g, p, club); (globalThis as any).__dbg = 0; const d = cmAiTerms(g, p, club, { desired: true });
  console.log('T', g.date, p.first, p.last, 'offer', a?.offered, a?.expires, 'desired', d?.expires, 'wage', a?.raw.wage, d?.raw.wage);
  hits.push({ p, club, date: g.date, st });
};
defaultAdvance(g, DB);
const T: Record<string, number> = {};
for (const h of hits) {
  const k = h.st.split(' < ').slice(0, 5).join(' < ');
  T[k] = (T[k] ?? 0) + 1;
  console.log(h.date, h.p.id, h.p.first, h.p.last, age(h.p), g.clubs[h.club]?.name, h.p.contract?.expires, h.p.contract?.cmStart ?? '');
}
for (const [k, n] of Object.entries(T)) console.log(n, k);
