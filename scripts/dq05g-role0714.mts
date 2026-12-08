// dq-05g: vores 0x6e2f20 (trupplanens 0x6e2000) og 0x6e86d0 pr. (spiller, maske) ved spilstarten 14/7 for én klub (FNP) – mod oraklets 6e2f20-optagelse.
//   npx tsx scripts/dq05g-role0714.mts "Kidderminster Harriers" > ours.txt
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
const R = new URL('..', import.meta.url).pathname;
const { createGame } = await import(R + 'src/game/newgame');
const { gs } = await import(R + 'src/game/state');
const { FNP } = await import(R + 'src/game/fnProbe');
const w = JSON.parse(readFileSync(process.env.WORLD ?? homedir() + '/cm0102-engine/oracle/world-dbs2-oraclekeep.json', 'utf8'));
const cn = process.argv[2] ?? 'Kidderminster Harriers';
const cid = w.clubs.find((c: unknown[]) => c[1] === cn)[0];
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
// OVR=<oraklets dq05g-oracle-ca-uddata>: oraklets id/CA/PA (efternavn) + managerens id (MGR) i 0x6e86d0 for klubbens spillere
if (process.env.OVR) {
  const { JUDGE_OVR } = await import(R + 'src/game/engine/grid/aiTeam');
  const mp = new Map(readFileSync(process.env.OVR, 'utf8').trim().split('\n').map((l) => { const t = l.split(' '); return [t[0], { id: +t[1], ca: +t[3], pa: +t[5] }]; }));
  JUDGE_OVR.f = (p) => { const o = p.club === cid ? mp.get(p.last) : undefined; return o ? { ...o, ca: process.env.OVR_CA ? o.ca : p.ca, pa: process.env.OVR_CA ? o.pa : p.pa, judgeId: +(process.env.MGR ?? 3122) } : null; };
}
const rows: string[] = []; let pend: string[] = [];
FNP.on = (adr, d) => {
  if (adr === 0x6e2f20) { if (d.club === cid) rows.push(`R ${d.id} m=${d.mask.toString(16)} f=${d.flags.toString(16)} ret=${d.ret}`, ...pend); pend = []; }
  else if (adr === 0x6e86d0) pend.push(`  J ${d.id} k=${d.kind} h=${d.hint} ret=${d.ret} in=${JSON.stringify(d)}`);
  else pend = [];
};
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' } as never);
FNP.on = null;
const g = gs();
const nm = (id: number) => { const p = g.players[id]; return p ? `${p.last}#${id}/${p.cmMemId}` : `#${id}`; };
for (const r of rows) console.log(r.replace(/^(R|  J) (\d+)/, (_, t, id) => `${t} ${nm(+id)}`));
