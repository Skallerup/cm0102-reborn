// tr-target r7: vores build_bid 0x8e5d60-kald fra make_club_bids 0x84a020 (retur 0x84a713) i samme format som oraklets bid_trace.c
// (RECOMP_BID_TRACE: "B <dag> <år> <ret> <this> <staff> <klub> <post> <+0> <+7> <+f> <+13> <+17> <a3> <a4> <a5> <a6>" / "= <eax> <+8> <+c> <+1b> <+2f> <+30> <+2c>").
//   WORLD=<world-dbs2-oraclekeep.json> CM_SEED=1 FROM=2002-08-01 TO=2002-09-30 OUT=<fil> npx tsx scripts/k7-bidtrace-s2-ours.ts
// Rapport (begge sider): npx tsx scripts/k7-bidtrace-s2-ours.ts --report <orakel.txt> <vores.txt>
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';

const DBGC = new Map<number, number>();
const TIER: Record<string, string> = { 'English Premier Division': 'P', 'English First Division': '1', 'English Second Division': '2', 'English Third Division': '3' };

async function run() {
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { SL_DIAG } = await import('../src/game/cmShortlistGame');
  const { TRACE } = await import('../src/game/cmGen/x86');
  const { getContract } = await import('../src/game/cmMem');
  const { oStaffName } = await import('./fntrace/adapters');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const FROM = process.env.FROM ?? '2002-08-01', TO = process.env.TO ?? '2002-09-30', OUT = process.env.OUT!;
  writeFileSync(OUT, '');
  const advance = (g: GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
        for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  let g: GameState = loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7third', advance, date: process.env.SNAPD ?? '2002-07-13' });
  g = gs();
  advance(g, FROM); g = gs();
  const stack: { th: number; head: string; esp: number }[] = [], stA: number[] = [];
  let buf: string[] = [];
  SL_DIAG.after = () => {
    TRACE.on = true;
    TRACE.f = (pc, R) => {
      const m = R.m;
      if (process.env.DBG && pc >= 0x84a020 && pc < 0x84ac00) DBGC.set(pc, (DBGC.get(pc) ?? 0) + 1);
      if (process.env.DBG && pc >= 0x8e5d60 && pc < 0x8e5e00) DBGC.set(pc, (DBGC.get(pc) ?? 0) + 1);
      if (pc === 0x8e5d60) {
        const ret = m.u32(R.esp) >>> 0;
        const a: number[] = []; for (let i = 0; i < 7; i++) a.push(m.u32(R.esp + 4 + 4 * i) >>> 0);
        const sid = a[0] ? m.s32(a[0]) : -1, cid = a[1] ? m.s32(a[1]) : -1, post = a[2];
        const d = new Date(gs().date.slice(0, 10) + 'T00:00:00Z'); const day = Math.round((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86400000);
        let s = `B ${day} ${d.getUTCFullYear()} ${ret.toString(16)} ${(R.ecx >>> 0).toString(16)} ${sid} ${cid} ${post.toString(16)}`;
        s += post ? ` ${m.u8(post).toString(16)} ${m.s32(post + 7)} ${m.s32(post + 0xf)} ${m.s32(post + 0x13)} ${m.s32(post + 0x17)}` : ' - - - - -';
        s += ` ${a[3].toString(16)} ${a[4].toString(16)} ${a[5].toString(16)} ${a[6].toString(16)}`;
        stack.push({ th: R.ecx >>> 0, head: s, esp: R.esp >>> 0 }); stA.push(a[0]);
      } else if (pc >= 0x84a020 && pc < 0x84ac00 && stack.length && (R.esp >>> 0) > stack[stack.length - 1].esp) {
        const { th, head } = stack.pop()!;
        const G = gs(), cidN = +head.split(' ')[6], a0 = parseInt(head.split(' ')[9 + 8] ?? '0', 16);
        void a0;
        const st = stA.pop() ?? 0, k = st ? getContract(m as never, st) : 0, scix = k ? m.s32(k + 4) : -1;
        const sClub = scix >= 0 ? m.s32(m.u32(0xae23b4) + 0x245 * scix) : -1;
        const dv = (id: number) => { const c = G.clubs[id]; if (!c) return '-'; return TIER[G.comps[c.league]?.name ?? G.leagues[c.league]?.name ?? ''] ?? 'X'; };
        buf.push(head, `I ${dv(cidN)} ${dv(sClub)} ${st ? m.s32(st + 0x52) : -1} ${oStaffName(m as never, st).replace(/ /g, '_')}`, `= ${(R.eax >>> 0).toString(16)} ${m.s32(th + 8)} ${m.s32(th + 0xc)} ${m.s32(th + 0x1b)} ${m.u8(th + 0x2f).toString(16)} ${m.u8(th + 0x30).toString(16)} ${m.u8(th + 0x2c).toString(16)}`);
      }
    };
  };
  SL_DIAG.end = () => { TRACE.on = false; stack.length = 0; if (buf.length) appendFileSync(OUT, buf.join('\n') + '\n'); buf = []; };
  for (let t = Date.parse(FROM); ; t += 86400000) {
    const iso = new Date(t).toISOString().slice(0, 10); if (iso > TO) break;
    advance(g, iso); g = gs();
  }
  // klubbernes division til rapporten
  const div: Record<number, string> = {};
  for (const c of Object.values(g.clubs)) { const nm = g.comps[c.league]?.name ?? g.leagues[c.league]?.name ?? ''; div[c.id] = TIER[nm] ?? 'X'; }
  writeFileSync(OUT + '.div.json', JSON.stringify(div));
  console.log('ok', OUT); if (process.env.DBG) console.log([...DBGC].sort((a,b)=>a[0]-b[0]).map(([a,n])=>a.toString(16)+':'+n).join(' '));
}

function report(files: string[]) {
  for (const f of files) {
    const xs: { sid: number; cid: number; budget: number; bg: string; sg: string; v: number; nm: string; eax: number; fee: number }[] = [];
    let cur: string[] | null = null, inf: string[] = [];
    for (const l of readFileSync(f, 'utf8').split('\n')) {
      if (l.startsWith('B ')) { cur = l.split(' '); inf = []; }
      else if (l.startsWith('I ')) inf = l.split(' ');
      else if (l.startsWith('= ') && cur) {
        const r = l.split(' ');
        if (cur[8] === 'b') xs.push({ sid: +cur[5], cid: +cur[6], budget: +cur[9], bg: inf[1], sg: inf[2], v: +inf[3], nm: inf[4] ?? '', eax: parseInt(r[1], 16), fee: +r[4] });
        cur = null;
      }
    }
    const P = xs.filter((x) => x.bg === 'P');
    const ok = P.filter((x) => x.eax), q = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
    const bySg: Record<string, string> = {};
    for (const sg of ['P', '1', '2', '3', 'X', '-']) { const a = ok.filter((x) => x.sg === sg); bySg[sg] = `${a.length}/${a.filter((x) => x.fee >= 3e6).length}`; }
    const buyers = new Map<number, Set<number>>(); for (const x of ok) (buyers.get(x.sid) ?? buyers.set(x.sid, new Set()).get(x.sid)!).add(x.cid);
    const multi = [...buyers.values()].filter((s) => s.size > 1).length;
    console.log(`${f.split('/').pop()}: PL-kald ${P.length} bud ${ok.length} ≥3M ${ok.filter((x) => x.fee >= 3e6).length} | sælger P/1/2/3/X/- (bud/≥3M) ${Object.entries(bySg).map(([k, v]) => k + ' ' + v).join(', ')} | værdi-median ${q(ok.map((x) => x.v))} bud-median ${q(ok.map((x) => x.fee))} budget≥3M ${P.filter((x) => x.budget >= 3e6).length} | mål ${buyers.size} flere PL-bydere ${multi} | fejl ${P.length - ok.length}`);
    if (process.env.LIST) for (const x of P) console.log('   ', x.sg, x.v, x.budget, x.fee, x.eax, x.nm, x.cid);
  }
}

if (process.argv[2] === '--report') report(process.argv.slice(3));
else run();
