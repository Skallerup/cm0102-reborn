// ourexp.mts: vores startkontrakters udløbsår for engelske spillere uden dato i databasen (WORLD, D, CM_SEED) – mod 0x4c7560 (år + rand(6) + 1)
import { readFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
const { loadOrCreate } = await import(R + 'scripts/lib/snapshot');
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const F: string[] = w.playerFields; const iC = F.indexOf('contract'), iId = F.indexOf('id');
const noDb = new Set<number>(w.players.filter((r: any[]) => !r[iC]).map((r: any[]) => r[iId]));
const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: process.env.D ?? '2001-07-14', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke' }) as any;
const eng = g.nations.findIndex((x: any) => x.name === 'England');
const T: Record<string, number> = {}, U: Record<string, number> = {};
for (const p of Object.values(g.players) as any[]) {
  if (!p.contract || g.clubs[p.club]?.nation !== eng) continue;
  const y = p.contract.expires.slice(0, 4);
  if (noDb.has(p.id)) T[y] = (T[y] ?? 0) + 1; else U[y] = (U[y] ?? 0) + 1;
  if (process.env.NAMES?.split(',').includes(`${p.first} ${p.last}`)) console.log(p.first, p.last, p.id, p.contract.expires, p.contractEnd);
}
console.log('uden dato i db', JSON.stringify(T)); console.log('med dato', JSON.stringify(U));
