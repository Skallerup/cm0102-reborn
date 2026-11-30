// Mediets historier (Media 0xb6b7c8 – type 2 formkritik → type 9 "Media question purchase of X") – TRIN 1 af porten
// (~/cm0102-engine/notes/media-morale.md, "Porteringsomfang for 2 → 9"): de mekanisk oversatte funktioner (cmGen/f_*.ts, tools/x86ts.py) og
// hukommelsen til historiekaldet 0x72c1f0(staff, klub, type, 0, 0) (this = mediet [0xb6b7c8]). INTET er koblet på spillet endnu: modulet
// importeres kun af kontrollen (tests/cmMediaGame.test.ts, scripts/cm-media-check.ts), og oversættelserne registreres kun, mens et kald
// kører (withMediaImpls) – resten af motoren ser dem ikke.
//
// Oversat (kæden fra 0x72c1f0): 0x757da0 Media::has_logged_story (+ bsearch 0x946464 med sammenligningen 0x757ee0), 0x757fa0, 0x547af0,
// 0x5481a0, 0x7dab90 (+0x54a3f0), 0x7e4750 (+0x4afa80), 0x7e4de0, 0x546ab0 (+0x7c1e30 PlayerStats med 0x7c2150/0x7c3920), 0x8d1da0
// (modtagerne), 0x72b940 (+0x4b02e0 → tabellen 0x4a4850 med sorteringen 0x4ad1a0/0x4a2ec0 og ligaens op-/nedrykning 0x684790/0x6847b0, 0x5480f0), NewsItem-konstruktøren 0x77bbe0 og pladserne 0x785790.
// Ikke porteret endnu (kaldet kaster MediaStop): 0x5470d0 (trin 2), 0x867700 (trin 2), 0x735870/0x736720 (trin 3), 0x741020/0x736c00 (trin 4),
// 0x733a60, 0x74b060, 0x757a50 (loggen), 0x7861e0 (leveringen → spillets addNews), 0x755340, 0x62c400, 0x5b2ae0, 0x8972c0/0x896660, 0x4a2e10.
//
// Mediets objekt (0x757da0): +0 loggens poster (0x17 bytes: +0 staff-id, +4 klub-id, +9 undertype (word), +0xb nyhedstype (dword), +0xf dato),
// +8 antallet (sorteret – bsearch). buildMediaMem lægger et tomt medie på spillets data (loggen skal leve i carry.ts, når kæden kobles på).
import type { GameState } from './types';
import type { CmCtx } from './cmMem';
import { buildWantMem, type WantMem } from './cmContractGame';
import { humanClub_600a50 } from './cmWageGame';
import { ensureImpls } from './cmGen/impls';
import { implGet, registerImpl, unregisterImpl, type Impl } from './cmGen/x86';
import { f_72c1f0 } from './cmGen/f_72c1f0';
import { f_757da0 } from './cmGen/f_757da0';
import { f_757ee0 } from './cmGen/f_757ee0';
import { f_757fa0 } from './cmGen/f_757fa0';
import { f_547af0 } from './cmGen/f_547af0';
import { f_5481a0 } from './cmGen/f_5481a0';
import { f_7dab90 } from './cmGen/f_7dab90';
import { f_54a3f0 } from './cmGen/f_54a3f0';
import { f_7e4750 } from './cmGen/f_7e4750';
import { f_4afa80 } from './cmGen/f_4afa80';
import { f_7e4de0 } from './cmGen/f_7e4de0';
import { f_546ab0 } from './cmGen/f_546ab0';
import { f_7c1e30 } from './cmGen/f_7c1e30';
import { f_7c2150 } from './cmGen/f_7c2150';
import { f_7c3920 } from './cmGen/f_7c3920';
import { f_8d1da0 } from './cmGen/f_8d1da0';
import { f_72b940 } from './cmGen/f_72b940';
import { f_4b02e0 } from './cmGen/f_4b02e0';
import { f_4a4850 } from './cmGen/f_4a4850';
import { f_5480f0 } from './cmGen/f_5480f0';
import { f_77bbe0 } from './cmGen/f_77bbe0';
import { f_785790 } from './cmGen/f_785790';
import { f_4ad1a0 } from './cmGen/f_4ad1a0';
import { f_4a2ec0 } from './cmGen/f_4a2ec0';
import { f_684790 } from './cmGen/f_684790';
import { f_6847b0 } from './cmGen/f_6847b0';

/** de oversatte funktioner i mediekæden (adresse → oversættelse) */
export const MEDIA_GEN: Record<number, Impl> = {
  0x72c1f0: f_72c1f0, 0x757da0: f_757da0, 0x757ee0: f_757ee0, 0x757fa0: f_757fa0, 0x547af0: f_547af0, 0x5481a0: f_5481a0,
  0x7dab90: f_7dab90, 0x54a3f0: f_54a3f0, 0x7e4750: f_7e4750, 0x4afa80: f_4afa80, 0x7e4de0: f_7e4de0, 0x546ab0: f_546ab0,
  0x7c1e30: f_7c1e30, 0x7c2150: f_7c2150, 0x7c3920: f_7c3920, 0x8d1da0: f_8d1da0, 0x72b940: f_72b940, 0x4b02e0: f_4b02e0,
  0x4a4850: f_4a4850, 0x4ad1a0: f_4ad1a0, 0x4a2ec0: f_4a2ec0, 0x684790: f_684790, 0x6847b0: f_6847b0, 0x5480f0: f_5480f0, 0x77bbe0: f_77bbe0, 0x785790: f_785790,
};

/** et kald til en funktion, der endnu ikke er porteret (adr) – kæden stopper dér */
export class MediaStop extends Error {
  adr: number;
  constructor(adr: number) { super(`cmMedia: 0x${adr.toString(16)} er ikke porteret`); this.adr = adr; }
}

/** fejlboksene og statuslinjen (kun på fejlstier): intet */
const NOP = new Set([0x944cff, 0x90d130, 0x944c9f, 0x5e8290]);

/** kører f med mediekædens oversættelser registreret (de fjernes bagefter – ingen virkning på resten af motoren) */
export function withMediaImpls<T>(f: () => T): T {
  ensureImpls();
  const mine = Object.keys(MEDIA_GEN).map(Number).filter((a) => !implGet(a));
  for (const a of mine) registerImpl(a, MEDIA_GEN[a]);
  try { return f(); } finally { for (const a of mine) unregisterImpl(a); }
}

/** CmCtx for mediekæden: menneskets klub 0x600a50 (cmWageGame.ts), fejlboksene = 0, `extra` (spillets adapter) og ellers MediaStop */
export function mediaCtx(base: Pick<CmCtx, 'm' | 'rand'>, extra?: (adr: number, a: number[]) => number | undefined): CmCtx {
  const c: CmCtx = {
    m: base.m,
    rand: (n) => base.rand(n),
    call(adr, ...a) {
      const v = extra?.(adr, a);
      if (v !== undefined) return v;
      if (adr === 0x600a50) return humanClub_600a50(c, a[0] >>> 0, a[1]) ? 1 : 0;
      if (NOP.has(adr)) return 0;
      throw new MediaStop(adr);
    },
  };
  return c;
}

/** 0x72c1f0(staff, klub, type, 0, 0) med this = mediet: { ret } når kæden løb til ende, ellers { stop } = første ikke-porterede kald */
export function storyCall_72c1f0(c: CmCtx, media: number, staff: number, club: number, type: number): { ret?: number; stop?: number } {
  return withMediaImpls(() => {
    try { return { ret: f_72c1f0(c, media, [staff, club, type, 0, 0]) }; } catch (e) {
      if (e instanceof MediaStop) return { stop: e.adr };
      throw e;
    }
  });
}

/** mediets objekt i den byggede hukommelse (uden for alle poster – samme område som cmContractGame.ts's faste tabeller) */
export const MEDIA_OBJ = 0x7f100000;
const MEDIA_LOG = 0x7f101000;

export interface MediaMem { W: WantMem; c: CmCtx; media: number }

/** hukommelsen til historiekaldet på spillets data: originalens poster fra buildWantMem (personer, klubber, kontrakter, lande, divisioner) og
 *  et tomt medie ([0xb6b7c8] → objektet, loggen tom). rand = den givne funktion (kaldet trækker rand(n) i originalens rækkefølge). */
export function buildMediaMem(g: GameState, clubs: Iterable<number>, rand: (n: number) => number): MediaMem {
  const W = buildWantMem(g, clubs);
  const m = W.c.m;
  m.w32(0xb6b7c8, MEDIA_OBJ);
  m.w32(MEDIA_OBJ, MEDIA_LOG); m.w32(MEDIA_OBJ + 8, 0);
  const c = mediaCtx({ m, rand });
  return { W, c, media: MEDIA_OBJ };
}
