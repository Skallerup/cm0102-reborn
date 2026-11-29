// K7k: kontraktlængde på nye AI-kontrakter, 2026/27 ægte tilstand, fra start til dato. npx tsx scripts/k7u24/len2026.mts <frø> [til-dato] [klub]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../../src/game/sim';
import { gs } from '../../src/game/state';
import { cmGbp } from '../../src/game/cmMoney';
import { isHumanClub } from '../../src/game/humans';

const seed = Number(process.argv[2] ?? 1);
const until = process.argv[3] ?? '2027-01-01';
const name = process.argv[4] ?? 'Brentford';
const w = JSON.parse(readFileSync('public/data/world.json', 'utf8')) as WorldData;
Object.assign(w, JSON.parse(readFileSync('public/data/world-cm.json', 'utf8')));
const nat = ['England', 'Denmark'].map((n) => w.nations.findIndex((x) => x.name === n));
const club = w.clubs.find((c) => c[1] === name || c[2] === name)![0] as number;
createGame(w, { managerName: 'Test Smoke', managerNation: nat[0], clubId: club, activeNations: nat, lang: 'en', masking: true, seed, mode: 'authentic' });
const g = gs();
const snap = () => { const m = new Map<number, { club: number; exp: string | null }>(); for (const p of Object.values(g.players)) m.set(p.id, { club: p.club, exp: p.contract?.expires ?? null }); return m; };
let prev = snap();
const dayN = (a: string, b: string) => Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
type K = 'free' | 'transfer' | 'renew';
const L: Record<K, Record<string, number>> = { free: {}, transfer: {}, renew: {} };
const W: Record<K, { n: number; gbp: number }> = { free: { n: 0, gbp: 0 }, transfer: { n: 0, gbp: 0 }, renew: { n: 0, gbp: 0 } };
let crash = '', days = 0, zero = 0, total = 0;
const t0 = performance.now();
try {
  while (g.date < until && days++ < 420) {
    const r = continueGame();
    if (r.match !== undefined) quickPlayUserMatch();
    for (const p of Object.values(g.players)) {
      const a = prev.get(p.id);
      if (!a || !p.club || !p.contract || isHumanClub(p.club)) continue;
      let k: K | null = null;
      if (p.club !== a.club) k = a.club ? 'transfer' : 'free';
      else if (a.exp && p.contract.expires > a.exp) k = 'renew';
      if (!k) continue;
      const yrs = dayN(p.contract.expires, g.date) / 365.25;
      const b = yrs <= 0 ? '0' : String(Math.max(1, Math.round(yrs)));
      if (yrs <= 0) zero++;
      total++;
      L[k][b] = (L[k][b] ?? 0) + 1; W[k].n++; W[k].gbp += p.contract.wage * cmGbp(g, p.club);
    }
    prev = snap();
  }
} catch (e) { crash = String((e as Error).stack ?? e).split('\n').slice(0, 6).join('\n'); }
console.log(`seed ${seed} slut ${g.date} (${Math.round((performance.now() - t0) / 1000)} s, ${days} dage)${crash ? '\nNEDBRUD ' + crash : ''}`);
for (const k of ['free', 'transfer', 'renew'] as K[]) {
  const e = Object.entries(L[k]).sort((x, y) => +x[0] - +y[0]).map(([y, n]) => `${y}å:${n}`).join(' ');
  console.log(`${k}: n=${W[k].n} lønsnit £${Math.round(W[k].gbp / Math.max(1, W[k].n))}/uge | ${e}`);
}
console.log(`nul-års: ${zero} af ${total}`);
