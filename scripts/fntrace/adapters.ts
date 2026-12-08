// fnreplay's adaptere (docs/FNREPLAY.md): pr. funktionsadresse, hvordan et optaget kald i oraklet og et kald af vores port (src/game/fnProbe.ts
// FNP-meldinger) bliver til en sammenlignelig række { key, val }. Nøglen skal være den samme på begge sider (navne, ikke hukommelsesindeks).
// Ny funktion: meld fra porten med FNP.on?.(adr, {…spillets id'er…}) og tilføj en post her (oracle + ours) – typisk 10–20 linjer.
import type { CmMem } from '../../src/game/cmMem';
import type { GameState } from '../../src/game/types';
import { cstr, type FnCall } from './fnt';
import { slotSummary } from '../../src/game/cmShortlistGame';

export interface Row { key: string; val: string; info?: string }
export interface Adapter {
  name: string;
  /** oraklets kald → række (null = springes over). `m` = hukommelsen ved indgangen, `post` = efter udgangen (kun mem-funktioner, ellers null) */
  oracle(c: FnCall, m: CmMem, post: CmMem | null): Row | null;
  /** vores melding (FNP) → række */
  ours(g: GameState, d: Record<string, number>): Row | null;
}

// ---- navne i oraklets hukommelse
const S = (m: CmMem) => m.u32(0xae23bc), CL = (m: CmMem) => m.u32(0xae23b4);
export const oStaffName = (m: CmMem, st: number) => (st ? `${cstr(m, m.u32(st + 4))} ${cstr(m, m.u32(st + 8))}`.trim() : '-');
export const oStaffIdx = (m: CmMem, st: number) => (st - S(m)) / 0x6e;
export const oClubName = (m: CmMem, cl: number) => (cl ? cstr(m, cl + 4, 50) : '-');
export const oClubIdx = (m: CmMem, cl: number) => (cl - CL(m)) / 0x245;
export const oStaffById = (m: CmMem, i: number) => (i >= 0 ? oStaffName(m, S(m) + 0x6e * i) : '-');
// ---- navne i spillet
export const uStaffName = (g: GameState, id: number) => { const s = g.staff[id]; return s ? `${s.first} ${s.last}`.trim() : id < 0 ? '-' : `#${id}`; };
export const uClubName = (g: GameState, id: number) => g.clubs[id]?.name ?? `#${id}`;

const STAFF_SLOT = new Set([6, 8, 9, 10]);
/** 0x83f3a0's plads: [[[Shortlist_Manager]+0xdc] + 9·klub] + 0x25·i */
const slotIndex = (m: CmMem, slot: number, cl: number) => {
  const slm = m.u32(m.u32(0xde1f54) + 0x856);
  const at = m.u32(m.u32(slm + 0xdc) + 9 * oClubIdx(m, cl));
  return (slot - at) / 0x25;
};

export const ADAPTERS: Record<number, Adapter> = {
  /** 0x69d1b0(staff, klub, manager, job) → v: stabsjobvurderingen (cmBoard.ts scoreStaffForJob) */
  0x69d1b0: {
    name: 'stabsvurdering 0x69d1b0',
    oracle: (c, m) => ({ key: `${oClubName(m, c.args[1])}|j${c.args[3] & 0xff}|${oStaffName(m, c.args[0])}`, val: String(c.eax),
      info: `mgr=${oStaffName(m, c.args[2])}${c.parent ? ` fra 0x${c.parent.adr.toString(16)}` : ''}` }),
    ours: (g, d) => ({ key: `${uClubName(g, d.club)}|j${d.job}|${uStaffName(g, d.staff)}`, val: String(d.v), info: d.tail ? 'hale' : '' }),
  },
  /** 0x844780(staff, klub, a2, job, a4) → vilje (float): stabens vilje (cmStaffWill) – kun stabsjobbene */
  0x844780: {
    name: 'stabsvilje 0x844780',
    oracle: (c, m) => (STAFF_SLOT.has(c.args[3] & 0xff)
      ? { key: `${oClubName(m, c.args[1])}|j${c.args[3] & 0xff}|${oStaffName(m, c.args[0])}`, val: c.st0.toFixed(4) } : null),
    ours: (g, d) => ({ key: `${uClubName(g, d.club)}|j${d.job}|${uStaffName(g, d.staff)}`, val: d.will.toFixed(4) }),
  },
  /** 0x83b6e0(slm, klub) (dq-05f): spillerpladserne ved indgangen (idx/gruppe:T,b7,bb + F mål/H indehaver/B bud) */
  0x83b6e0: {
    name: 'pladser ved 0x83b6e0',
    oracle: (c, m) => {
      const slm = m.u32(m.u32(0xde1f54) + 0x856), base = m.u32(m.u32(slm + 0xdc) + 9 * oClubIdx(m, c.args[0]));
      return { key: oClubName(m, c.args[0]), val: slotSummary(m, base, (h) => (h > -1 ? cstr(m, m.u32(S(m) + 0x6e * h + 8)).replace(/ /g, '_') : String(h))) };
    },
    ours: (g, d) => ({ key: uClubName(g, d.club), val: String((d as unknown as { sum: string }).sum) }),
  },
  /** 0x83f3a0(plads, klub, udelukket) – kun stabspladserne (rolle 6/8/9/10): målet +0xf efter kaldet */
  0x83f3a0: {
    name: 'stabsmål 0x83f3a0',
    oracle: (c, m, post) => {
      const slot = c.args[0] >>> 0, role = m.u8(slot);
      if (!STAFF_SLOT.has(role)) {
        // dq-05c: spillerpladserne fra 0x83b6e0 (0x83babc)
        if (c.parent && c.parent.adr !== 0x83b6e0) return null;
        const src = c.parent ? 'b6' : 'rf';
        const tgt = post ? post.s32(slot + 0xf) : -9, st = tgt >= 0 ? S(m) + 0x6e * tgt : 0;
        const tv = tgt < 0 ? String(tgt) : `${oStaffName(m, st)}|${m.u16(st + 0x12)}|${(post ?? m).u32(st + 0x39) ? oClubName(m, (post ?? m).u32(st + 0x39)) : 'FRI'}`;
        return { key: `${oClubName(m, c.args[1])}|r${role}|plads${slotIndex(m, slot, c.args[1])}`, val: tv, info: `T=${m.s32(slot + 3)} b7=${m.s32(slot + 7)} ${src}` };
      }
      const tgt = post ? post.s32(slot + 0xf) : NaN;
      return { key: `${oClubName(m, c.args[1])}|r${role}|plads${slotIndex(m, slot, c.args[1])}`, val: post ? oStaffById(m, tgt) : '?',
        info: `T=${m.s32(slot + 3)} b7=${m.s32(slot + 7)}${c.args[2] > 0 ? ` udel=${oStaffName(m, c.args[2])}` : ''}` };
    },
    ours: (g, d) => {
      if (!d.pl) return ({ key: `${uClubName(g, d.club)}|r${d.job}|plads${d.slot}`, val: uStaffName(g, d.target), info: `T=${d.T} b7=${d.budget}` });
      if (STAFF_SLOT.has(d.job)) return null;
      const p = d.target >= 0 ? g.players[d.target] : undefined;
      const tv = !p ? String(d.target) : `${p.first} ${p.last}`.trim() + `|${p.dob?.slice(0, 4) ?? '?'}|${p.club >= 0 ? uClubName(g, p.club) : 'FRI'}`;
      return { key: `${uClubName(g, d.club)}|r${d.job}|plads${d.slot}`, val: tv, info: `T=${d.T} b7=${d.budget} ${d.src ? 'b6' : 'rf'}` };
    },
  },
  /** 0x6eecb0(p, flag) – MATCH_PLAYER (ecx): kamp-CA'en +0x3b efter kaldet (sub_6ec010 0x6eecb9) + inddata moral +0x17, motivation +0x100,
   *  formRoll +0x118, dårlig dag +0x119, spillerpostens CA (+0x6d → +5). Rækkerne nummereres pr. spiller (1. = afsparket). */
  0x6eecb0: {
    name: 'kamp-CA 0x6eecb0/0x6ec010',
    oracle: (c, m, post) => {
      const q = c.ecx >>> 0, pr = m.u32(q + 0x6d), z = post ?? m;
      // staffState: [0xae2d0c] + 79·[staff] + 0xa (0x6ec737: eax = [ecx], staff-id ved +0); engine [q+0x19e], side q+0x27 (0x6ec024/0x6ec027)
      const st = m.u32(q + 0x69), sid = m.s32(st), ind = sid < m.s32(0xae2364) ? 1 : 0, ss = ind ? m.u8(m.u32(0xae2d0c) + 79 * sid + 0xa) : 0;
      const eng = m.u32(q + 0x19e), side = m.u8(q + 0x27), fx = m.u32(eng + 0x4792);
      return { key: oStaffName(m, m.u32(q + 0x69)), val: post ? String(post.s16(q + 0x3b)) : '?',
        info: `mor=${z.s8(q + 0x17)} mot=${z.s8(q + 0x100)} fr=${z.s8(q + 0x118)} bd=${z.s8(q + 0x119)} ca=${pr ? m.s16(pr + 5) : 0} pm=${pr ? m.s8(pr + 0x45) : 0} ss=${ss} cr=${m.s8(eng + 0x1ad + side)} coh=${m.s16(eng + 0x1ce + 2 * side)} ind=${ind} side=${side} f=${c.args[0] & 0xff} fx0=${m.s32(fx)} st=${m.u32(fx + 0x18) === m.u32(m.u32(fx + 0x1c) + 0x69) ? 'H' : m.u32(fx + 0x18) === m.u32(m.u32(fx + 0x20) + 0x69) ? 'A' : 'N'} hc=${oClubName(m, m.u32(fx + 0x1c)).replace(/ /g, '_')} ac=${oClubName(m, m.u32(fx + 0x20)).replace(/ /g, '_')} eng=${eng.toString(16)} fxp=${fx.toString(16)} q=${q.toString(16)}` };
    },
    ours: (g, d) => {
      const p = g.players[d.player];
      return { key: p ? `${p.first} ${p.last}`.trim() : `#${d.player}`, val: String(d.mca), info: `mor=${d.mor} mot=${d.mot} fr=${d.fr} bd=${d.bd} ca=${d.ca} ss=${d.ss} cr=${d.crowd} coh=${d.coh} c18=${(+d.c18).toFixed(3)} n1c=${(+d.n1c).toFixed(3)} cap=${d.cap} ind=${d.ind} side=${d.side} pm=${p?.morale} cl=${p ? uClubName(g, p.club).replace(/ /g, "_") : "-"}` };
    },
  },
  /** 0x6d1cc0(engine) – kamprapporten efter slutfløjtet (rep-avg 11): pr. spiller (side, i < 20) MATCH_PLAYER engine+0x4796+0x1be·(20·side+i):
   *  karakter +0x35, vist +0x1b, moral +0x17, kamp-CA +0x3b, plads +0x19, indskiftet +0x1f, tællerne +0x1..+0x16. val = JSON. */
  0x6d1cc0: {
    name: 'kamprapport 0x6d1cc0',
    oracle: (c, m) => {
      const e = c.args[0] >>> 0, fx = m.u32(e + 0x4792);
      const P: unknown[] = [];
      for (let side = 0; side < 2; side++) for (let i = 0; i < 20; i++) {
        const q = e + 0x4796 + 0x1be * (20 * side + i), st = m.u32(q + 0x69);
        if (!st || !m.u32(q + 0x6d)) continue;
        P.push({ side, i, n: oStaffName(m, st), slot: m.s8(q + 0x19), r: m.s16(q + 0x35), rb: m.s8(q + 0x1b), mor: m.s8(q + 0x17), mca: m.s16(q + 0x3b), on: m.s8(q + 0x1f),
          c: Array.from({ length: 22 }, (_, k) => m.u8(q + 1 + k)) });
      }
      return { key: `${oClubName(m, m.u32(fx + 0x1c))}|${oClubName(m, m.u32(fx + 0x20))}`,
        val: JSON.stringify({ gh: m.u8(e + 0xf5bd), ga: m.u8(e + 0xf5f3), quick: m.u8(e), clock: m.s16(e + 0x8ed0), P }) };
    },
    ours: (g, d) => {
      const x = d as unknown as { home: number; away: number; gh: number; ga: number; quick: number; clock: number; P: { id: number }[] };
      return { key: `${uClubName(g, x.home)}|${uClubName(g, x.away)}`,
        val: JSON.stringify({ lg: [g.clubs[x.home]?.league, g.clubs[x.away]?.league], gh: x.gh, ga: x.ga, quick: x.quick, clock: x.clock, P: x.P.map((p) => ({ ...p, n: (() => { const q = g.players[p.id]; return q ? `${q.first} ${q.last}`.trim() : `#${p.id}`; })() })) }) };
    },
  },
};
