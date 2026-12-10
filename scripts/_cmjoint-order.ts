// Punkt 3: kan rækkefølgen (afgørelsen i transferfasen før 0x4c7ac0, originalen i 0x4cd9c0 efter personløkken) ændre et udfald samme dag?
// Tæller person-dage, hvor personens post forfaldt (bud/menneskets tilbud/fornyelse), og hvor kontraktfasen SAMME dag gav ham et nyt
// fornyelsestilbud (+0x51 = i dag) – i originalen flytter det tilbud (0x4cd230) posten, før 0x4cd9c0 kører. Brug: <til> [frø]
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';

const until = process.argv[2] ?? '2001-10-01', seed = Number(process.argv[3] ?? 1);
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Wrexham')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
const iso = (d: number, y: number) => new Date(Date.UTC(y, 0, 1) + d * 86400000).toISOString().slice(0, 10);
const add1 = (s: string) => new Date(Date.parse(s + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);
const hb = (h: string, i: number) => parseInt(h.slice(2 * i, 2 * i + 2), 16);
let due = 0, clash = 0;
while (gs().date < until) {
  const g0 = gs(), next = add1(g0.date.slice(0, 10));
  const bidDue = new Set(g0.offers.filter((o) => o.status === 'negotiating' && ((o.cmAi || o.cmLoanH) && o.cmK ? o.respondBy <= next : o.cmTalks?.state === 1 && !!o.cmTalks.due && o.cmTalks.due <= next)).map((o) => o.player));
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
  const g = gs(), today = g.date.slice(0, 10);
  due += bidDue.size;
  for (const [pid, h] of g.cmCm?.off ?? []) {
    if (!bidDue.has(pid)) continue;
    const d = hb(h, 0x51) | (hb(h, 0x52) << 8), y = hb(h, 0x53) | (hb(h, 0x54) << 8);
    if (iso(d, y) === today && (hb(h, 0x59) & hb(h, 0x5a) & hb(h, 0x5b) & hb(h, 0x5c)) === 0xff) { clash++; console.log(`${today} ${pid} nyt fornyelsestilbud samme dag som budbeslutningen`); }
  }
}
console.log(`person-dage med forfalden budbeslutning ${due}, heraf nyt fornyelsestilbud samme dag ${clash}`);
