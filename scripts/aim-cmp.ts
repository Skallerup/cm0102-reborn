// Kondition/taktik: computerens kamptilstand 0x6df460 (tilstand 1..5) i spillets PL-kampe mod oraklets ls20-aimode.txt (samme 20 kampe på navn).
// Kræver den midlertidige cmAimTap i gridMatch.ts (aiRetune). Udskriver tilstandsfordelingen og de første kalds inddata side om side.
//   WORLD=<w.json> npx tsx scripts/aim-cmp.ts [slutdato = 2001-08-26] [frø = 1]
import { readFileSync } from 'node:fs';
const until = process.argv[2] ?? '2001-08-26', SEED = Number(process.argv[3] ?? 1);
const R = `${process.env.HOME}/cm0102-engine/oracle/runs`;
const names = readFileSync(process.env.NAMES!, 'utf8').trim().split('\n').map((l) => l.split('|'));
// oraklet: D-linjer pr. par (id) → [inMatch, side, clock, mode, felter]
const orc = new Map<string, string[][]>();
{ let key = '';
  for (const l of readFileSync(`${R}/ls20-aimode.txt`, 'utf8').split('\n')) {
    if (l.startsWith('M ')) { const f = l.split(' '); key = `${f[1]} ${f[2]}`; continue; }
    if (l.startsWith('D ')) { const f = l.trim().split(/\s+/); (orc.get(key) ?? orc.set(key, []).get(key)!).push(f); }
  } }
const { createGame } = await import('../src/game/newgame');
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { gs } = await import('../src/game/state');
const { getGridFactory, setGridFactory } = await import('../src/game/engine/liveSim');
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
const user = w.clubs.find((c: unknown[]) => c[1] === 'Wrexham')[0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: SEED, mode: 'authentic' });
const g = gs();
let cur = { h: -1, a: -1, comp: '' };
type Call = { inp: Record<string, unknown>; mode: number; r: number; flags: number };
const calls = new Map<string, Call[]>();
let wrapped = false;
(globalThis as { cmAimTap?: unknown }).cmAimTap = (inp: Record<string, unknown>, r: { mode: number; r: number }, flags: number) => {
  if (cur.comp !== 'CM7') return;
  const k = `${g.clubs[cur.h].name}|${g.clubs[cur.a].name}`;
  (calls.get(k) ?? calls.set(k, []).get(k)!).push({ inp, mode: r.mode, r: r.r, flags });
};
while (g.date < until) {
  const f0 = getGridFactory();
  if (f0 && !wrapped) { wrapped = true; setGridFactory((h, a, o, r) => { const f = o.fixtureId !== undefined ? g.fixtures[o.fixtureId] : undefined; cur = { h: h.club, a: a.club, comp: f?.comp ?? '' }; return f0(h, a, o, r); }); }
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
}
// tilstandsfordeling (kald) – vores alle PL-kampe og de 20 par
const dist = (xs: number[]) => { const c = [0, 0, 0, 0, 0, 0]; for (const x of xs) c[x]++; return c.slice(1).map((v) => (100 * v / Math.max(1, xs.length)).toFixed(1)).join(' / '); };
console.log(`vores PL-kampe ${calls.size}, kald ${[...calls.values()].flat().length}: tilstand 1..5 % ${dist([...calls.values()].flat().map((c) => c.mode))}`);
const firsts: number[] = [];
for (const c of calls.values()) for (const s of [0, 1]) { const x = c.find((y) => y.inp.side === s); if (x) firsts.push(x.mode); }
console.log(`vores første kald pr. side: ${dist(firsts)}`);
const oAll: number[] = [], oFirst: number[] = [], uAll: number[] = [], uFirst: number[] = [];
for (const [hid, aid, hn, an] of names) {
  const o = (orc.get(`${hid} ${aid}`) ?? []).filter((f) => f[2] === '1');
  const u = calls.get(`${hn}|${an}`) ?? [];
  oAll.push(...o.map((f) => +f[36])); uAll.push(...u.map((c) => c.mode));
  console.log(`\n${hn} – ${an}: orakel ${o.length} kald, vores ${u.length}`);
  for (const s of [0, 1]) {
    const of = o.find((f) => +f[1] === s), uc = u.find((c) => c.inp.side === s);
    if (of) oFirst.push(+of[36]); if (uc) uFirst.push(uc.mode);
    const lg = uc?.inp.league as { own?: { pos: number }; opp?: { pos: number }; teams?: number; compRep?: number } | null | undefined;
    console.log(` s${s} orakel: mode ${of?.[36]} r ${of?.[37]} rep ${of?.[10]} sums ${of?.[13]} crowd ${of?.[8]},${of?.[9]} kind ${of?.[15]} fl ${of?.[17]} sd/cl ${of?.[18]}/${of?.[19]} lg ${of?.[20]},${of?.[21]},${of?.[22]},${of?.[23]} att ${of?.[24]} riv ${of?.[25]} rows ${of?.[31]} ${of?.[32]}`);
    if (uc) { const st = uc.inp.strength as number[], rp = uc.inp.rep as number[];
      console.log(` s${s} vores : mode ${uc.mode} r ${uc.r.toFixed(4)} rep ${s ? `${rp[1]},${rp[0]}` : rp.join()} str ${st.join()} (orakel ${of ? of[13].split(',').map((x) => Math.trunc(50 * +x / 11)).join() : '-'}) crowd ${(uc.inp.crowd as number[]).join()} kind ${uc.inp.fixtureKind} fl ${uc.inp.fixtureFlags} sd/cl ${uc.inp.sameDivision}/${uc.inp.compLink} lg ${lg ? `${lg.teams},${lg.compRep} own ${JSON.stringify(lg.own)} opp ${JSON.stringify(lg.opp)}` : 'null'} att ${uc.inp.mgrAttacking} riv ${uc.inp.rivals}`); }
  }
}
console.log(`\n20 par: orakel alle kald ${oAll.length}: ${dist(oAll)} | første ${dist(oFirst)}`);
console.log(`20 par: vores  alle kald ${uAll.length}: ${dist(uAll)} | første ${dist(uFirst)}`);
