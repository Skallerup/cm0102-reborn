// kb.mts <dato> "Navn" …: vores spillere (klub, kontrakt, historik, transfers) – WORLD, CM_SEED
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: process.argv[2], seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
const names = process.argv.slice(3);
for (const p of Object.values(g.players) as any[]) if (names.includes(`${p.first} ${p.last}`)) {
  console.log(p.first, p.last, p.id, g.clubs[p.club]?.name, JSON.stringify(p.contract), 'cmMem', p.cmMem, 'hist', JSON.stringify(p.history?.slice?.(-2) ?? p.career?.slice?.(-2)));
}
console.log(Object.keys(g).filter((k) => /transf|news|sign/i.test(k)).join(','));
const T = g.transfers ?? [];
for (const t of T) if (names.some((n) => JSON.stringify(t).includes(n.split(' ')[1]))) console.log(JSON.stringify(t).slice(0, 300));
