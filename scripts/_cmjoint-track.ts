// Fælles 0x4cd230/0x4ce4e0 (fornyelse + bud): personer med både kontraktfasens fornyelse (g.cmCm.off) og forhandlede bud (g.offers, cmK) dag
// for dag – deres fælles beslutningsdag (g.cmCm.dec art 3 / respondBy) og udfaldet. Brug: npx tsx scripts/_cmjoint-track.ts <til> [frø] [id,…]
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { cmCmRenewal } from '../src/game/cmContractManager';

const until = process.argv[2] ?? '2001-10-01', seed = Number(process.argv[3] ?? 1);
const ids = new Set((process.argv[4] ?? '').split(',').filter(Boolean).map(Number));
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Wrexham')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
const iso = (d: number, y: number) => new Date(Date.UTC(y, 0, 1) + d * 86400000).toISOString().slice(0, 10);
let mixedDays = 0, mismatch = 0;
const prev = new Map<number, string>(), exp = new Map<number, string>();
const out = { renewalWon: 0, bidWon: 0, none: 0 };
while (gs().date < until) {
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
  const g = gs();
  const now = new Map<number, string>();
  const pids = new Set(g.offers.filter((o) => o.status === 'negotiating' && o.cmAi && o.cmK).map((o) => o.player));
  for (const pid of new Set([...pids, ...prev.keys(), ...ids])) {
    const p = g.players[pid];
    const ren = cmCmRenewal(g, pid);
    const bids = g.offers.filter((o) => o.player === pid && o.status === 'negotiating' && (o.cmAi || o.cmLoanH) && o.cmK);
    const dec = (g.cmCm?.dec ?? []).filter((d) => d[0] === pid && d[4] === 3).map((d) => iso(d[1], d[2]));
    if (ren && bids.length) {
      mixedDays++;
      if (bids.some((o) => !dec.includes(o.respondBy))) mismatch++;
      exp.set(pid, p?.contract?.expires ?? '');
      now.set(pid, `C(${dec.join(',') || '-'}) ` + bids.map((o) => `T${o.id}/kl${o.buyer}/${o.respondBy}`).join(' '));
    }
    const was = prev.get(pid);
    if (was && !now.has(pid)) {
      // udfaldet: fornyelsen er væk og klubben/kontrakten skiftet, eller et bud er aftalt/gennemført
      const won = g.offers.find((o) => o.player === pid && o.status === 'accepted');
      const kind = won || (p && was.includes(`kl${p.club}/`)) ? 'bidWon' : p?.contract?.expires !== exp.get(pid) ? 'renewalWon' : 'none';
      out[kind as keyof typeof out]++;
      console.log(`${g.date} ${pid} SLUT ${kind} (kl ${p?.club}, udl ${p?.contract?.expires}) var: ${was}`);
    } else if (now.has(pid) && (now.get(pid) !== was || ids.has(pid))) console.log(`${g.date} ${pid} ${now.get(pid)}`);
    else if (ids.has(pid)) console.log(`${g.date} ${pid} C=${ren ? 'ja' : 'nej'} dec=${dec.join(',')} bud=${bids.map((o) => `T${o.id}/${o.respondBy}`).join(' ')}`);
  }
  prev.clear(); for (const [k, v] of now) prev.set(k, v);
}
console.log(`blandede person-dage ${mixedDays}, bud med anden dag end personens post ${mismatch}; udfald ${JSON.stringify(out)}`);
