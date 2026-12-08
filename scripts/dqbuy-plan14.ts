// dq-buy r8: trupplanen 0x83cb40 ved spilstart (14/7) for engelske PL/D1-klubber – spillerpladserne (status, holder, åben, +0xb) én JSON-linje pr. klub.
//   oraklet: SIDE=o FNT=~/cm0102-engine/oracle/fntrace/sq0714g.fnt npx tsx scripts/dqbuy-plan14.ts > o.jsonl  (udgangen af 83cb40 = indgang + skrivninger)
//   vores:   SIDE=u WORLD=… SEED=1 [TO=2001-10-12] npx tsx scripts/dqbuy-plan14.ts > u.jsonl
import { readFileSync } from 'node:fs';
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1' };
type Sl = [number, number, string, number, number, number]; // [plads, status, holder, åben (f=-1), +0xb, +3 grænsen]
if (process.env.SIDE === 'o') {
  const { readCalls, cstr } = await import('./fntrace/fnt');
  const { oStaffById } = await import('./fntrace/adapters');
  const seen = new Set<string>();
  for (const c of readCalls(process.env.FNT!, { fns: new Set([0x83cb40]) })) {
    if (c.adr !== 0x83cb40 || !c.mem) continue;
    const m = c.mem, [entry, cl] = c.args;
    const nat = m.u32(cl + 0x53);
    if (!nat || cstr(m, nat + 4) !== 'England') continue;
    const dv = m.u32(cl + 0x57), div = TIER[dv ? cstr(m, dv + 4) : ''];
    const name = cstr(m, cl + 4, 50);
    if (!div || seen.has(name)) continue;
    seen.add(name);
    for (const [a, b] of c.writes ?? []) for (let i = 0; i < b.length; i++) m.w8(a + i, b[i]);
    const base = m.u32(entry), out: Sl[] = [];
    for (let i = 0; i < 0x28; i++) {
      const s = (base + 0x25 * i) >>> 0;
      if (m.u8(s) !== 0xb) continue;
      const f = m.s32(s + 0xf), h = m.s32(s + 0x13);
      if (h < 0 && f < 0 && m.u8(s + 0x24) === 0x1e) continue;
      out.push([i, (m.u8(s + 0x24) >> 1) & 0xf, h >= 0 ? oStaffById(m, h) : '-', f === -1 ? 1 : 0, m.s32(s + 0xb), m.s32(s + 3)]);
    }
    console.log(JSON.stringify([name, div, out]));
  }
} else {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { gs } = await import('../src/game/state');
  const { entryOf } = await import('../src/game/cmSquadPlanGame');
  const { FNP } = await import('../src/game/fnProbe');
  // vores udgang af 0x83cb40 (FNP-meldingen i cmSquadPlanGame.ts) – før 0x83b6e0/0x83f3a0 som oraklets optagelse; første kald pr. klub
  const snap = new Map<number, Sl[]>();
  if (!process.env.TO) FNP.on = (adr, d) => {
    if (adr !== 0x83cb40 || snap.has(d.club)) return;
    const g = d.g as unknown as ReturnType<typeof gs>;
    const nm = (i: number) => { const p = i > -1 ? g.players[i] : undefined; return p ? `${p.first} ${p.last}` : '-'; };
    const out: Sl[] = [];
    (d.e as unknown as { slots: import("../src/game/cmSquadPlan").PlanSlot[] }).slots.forEach((x, i) => {
      if (x.role !== 0xb || (x.f === -1 && x.s13 === -1 && x.b24 === 0x1e)) return;
      out.push([i, (x.b24 >> 1) & 0xf, nm(x.s13), x.f === -1 ? 1 : 0, x.bb ?? 0, x.b3 ?? 0]);
    });
    snap.set(d.club, out);
  };
  type W = Parameters<typeof createGame>[0];
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as W;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
  let g = gs(); g.manager.holiday = {};
  const TO = process.env.TO;
  while (TO && g.date.slice(0, 10) < TO) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); g = gs(); }
  for (const [id, cl] of Object.entries(g.clubs)) {
    const c = cl as { name: string; nation: number; league: number };
    if (g.nations[c.nation]?.name !== 'England') continue;
    const div = TIER[(g.comps as Record<number, { name?: string }>)[c.league]?.name ?? ''];
    if (!div || +id === g.userClub) continue;
    const nm = (i: number) => { const p = i > -1 ? g.players[i] : undefined; return p ? `${p.first} ${p.last}` : '-'; };
    if (snap.has(+id)) { console.log(JSON.stringify([c.name, div, snap.get(+id)])); continue; }
    const out: Sl[] = [];
    entryOf(g, +id).slots.forEach((x, i) => {
      if (x.role !== 0xb || (x.f === -1 && x.s13 === -1 && x.b24 === 0x1e)) return;
      out.push([i, (x.b24 >> 1) & 0xf, nm(x.s13), x.f === -1 ? 1 : 0, x.bb ?? 0, x.b3 ?? 0]);
    });
    console.log(JSON.stringify([c.name, div, out]));
  }
  process.exit(0);
}
