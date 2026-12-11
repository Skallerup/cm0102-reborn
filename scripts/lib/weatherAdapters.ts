// Omvendt adapter for vejrets håndport (exact-weather 11/12): billede → spillets vejrtilstand (GameState.cmWx.c: by → fire bytes), så
// exact-phase --port 922ee0 kører SPILLETS cmWxStep (cmWeather.ts, kaldt af cmWxUpdate) med oraklets rand-strøm i stedet for den oversatte
// 0x922ee0. Weather-objektet (thiscall, ecx = [0xde2f74]): +4 = byernes 4-byte-tabel (b0..b2 vind/nedbør/varme, b3 byens vind), antal
// byer [0xae2354]. Spillet fører kun byerne med klubber (egen cmRand pr. dag) – her alle byer i originalens rækkefølge (indeks 0..n−1).
import type { CmCtx } from '../../src/game/cmMem';
import { cmWxStep } from '../../src/game/cmWeather';
import type { PortAd } from './portAdapters';

export const WEATHER_STATS = { calls: 0, cities: 0 };

export function weatherAdapters(closure: Set<number>): PortAd[] {
  const out: PortAd[] = [];
  if (!closure.has(0x922ee0)) return out;
  out.push({
    adr: 0x922ee0, name: 'cmWeather.cmWxStep (weatherAdapters)',
    f: (cp: CmCtx, ecx: number) => {
      const m = cp.m, tab = m.u32((ecx + 4) >>> 0) >>> 0;
      WEATHER_STATS.calls++;
      if (!tab) return 0;                                                            // 0x922eea
      const n = m.s32(0xae2354);
      const ids: number[] = [], c: Record<number, number> = {};
      for (let i = 0; i < n; i++) { ids.push(i); c[i] = m.u32((tab + 4 * i) >>> 0) >>> 0; }
      cmWxStep(c, ids, (k) => cp.rand(k));
      for (let i = 0; i < n; i++) m.w32((tab + 4 * i) >>> 0, c[i] >>> 0);
      WEATHER_STATS.cities += Math.max(0, n);
      return 0;
    },
  });
  return out;
}
