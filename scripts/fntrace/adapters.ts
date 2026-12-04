// fnreplay's adaptere (docs/FNREPLAY.md): pr. funktionsadresse, hvordan et optaget kald i oraklet og et kald af vores port (src/game/fnProbe.ts
// FNP-meldinger) bliver til en sammenlignelig række { key, val }. Nøglen skal være den samme på begge sider (navne, ikke hukommelsesindeks).
// Ny funktion: meld fra porten med FNP.on?.(adr, {…spillets id'er…}) og tilføj en post her (oracle + ours) – typisk 10–20 linjer.
import type { CmMem } from '../../src/game/cmMem';
import type { GameState } from '../../src/game/types';
import { cstr, type FnCall } from './fnt';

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
  /** 0x83f3a0(plads, klub, udelukket) – kun stabspladserne (rolle 6/8/9/10): målet +0xf efter kaldet */
  0x83f3a0: {
    name: 'stabsmål 0x83f3a0',
    oracle: (c, m, post) => {
      const slot = c.args[0] >>> 0, role = m.u8(slot);
      if (!STAFF_SLOT.has(role)) return null;
      const tgt = post ? post.s32(slot + 0xf) : NaN;
      return { key: `${oClubName(m, c.args[1])}|r${role}|plads${slotIndex(m, slot, c.args[1])}`, val: post ? oStaffById(m, tgt) : '?',
        info: `T=${m.s32(slot + 3)} b7=${m.s32(slot + 7)}${c.args[2] > 0 ? ` udel=${oStaffName(m, c.args[2])}` : ''}` };
    },
    ours: (g, d) => ({ key: `${uClubName(g, d.club)}|r${d.job}|plads${d.slot}`, val: uStaffName(g, d.target), info: `T=${d.T} b7=${d.budget}` }),
  },
};
