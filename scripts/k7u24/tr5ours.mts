// tr5ours.mts <datoA> <datoB>: vores u24-udløbere (engelske klubber) med status 5 på datoA – hvad de er på datoB (WORLD, CM_SEED); LIST=1 viser dem
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const load = (D: string) => loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
const ageOf = (dob: string, D: string) => Number(D.slice(0, 4)) - Number(dob.slice(0, 4)) - (D.slice(5) < dob.slice(5, 10) ? 1 : 0);
const [DA, DB] = process.argv.slice(2);
const ga = load(DA);
const eng = ga.nations.findIndex((x: any) => x.name === 'England');
const sel = (Object.values(ga.players) as any[]).filter((p) => p.contract && ga.clubs[p.club]?.nation === eng && ageOf(p.dob, DA) < 24
  && p.contract.expires.slice(0, 10) <= '2002-06-30' && (process.env.ST ? ((p.cmContract?.b4f ?? 0) >> 4) === +process.env.ST : true))
  .map((p) => ({ st: (p.cmContract?.b4f ?? 0) >> 4, id: p.id, nm: `${p.first} ${p.last}`, club: ga.clubs[p.club].name, exp: p.contract.expires.slice(0, 10), b3d: p.cmContract?.b3d, ca: p.ca, pa: p.pa, start: p.contract.start ?? p.contract.signed }));
const gb = load(DB);
const T: Record<string, number> = {};
for (const a of sel) {
  const b = gb.players[a.id];
  const bexp = b?.contract?.expires?.slice(0, 10) ?? '-', bst = (b?.cmContract?.b4f ?? 0) >> 4, bb = b?.cmContract?.b3d ?? 0;
  const k = process.env.REV ? `fra st${bst} ${gb.clubs[b?.club]?.name === a.club ? 'samme' : 'anden'}` : `st${a.st} ${!b?.contract ? 'væk' : gb.clubs[b.club]?.name !== a.club ? 'ny klub' : bexp > '2002-06-30' ? 'forlænget' : 'udløber'}`;
  T[k] = (T[k] ?? 0) + 1;
  if (process.env.LIST) console.log(a.nm, a.club, a.exp, a.b3d, a.ca, a.pa, a.start, '->', b?.contract ? `${gb.clubs[b.club]?.name} ${bexp} st${bst} ${bb}` : '-');
}
console.log(sel.length, JSON.stringify(T));
