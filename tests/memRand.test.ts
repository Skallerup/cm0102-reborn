// memRand (scripts/lib/memRand.ts) mod den mekanisk oversatte 0x90cfc0 + CRT rand() 0x946a04 (x86ts) på en syntetisk hukommelse:
// tilfældige puljeord (IKKE originalens pulje – den kopieres ikke ind i repoet), pegeren tæt på slutningen (ombrydningen med ny forskydning
// af CRT-frøet), små, negative og store n (> 0xffff: skaleringen med [0x970a70] og rekursionen). Mod oraklet: scripts/exact-contract.ts (a).
import { describe, expect, it } from 'vitest';
import { SparseMem, type CmCtx } from '../src/game/cmMem';
import { f_90cfc0 } from '../src/game/cmGen/f_90cfc0';
import { f_946a04 } from '../src/game/cmGen/f_946a04';
import { memRand, POOL } from '../scripts/lib/memRand';

function world(seed: number): SparseMem {
  const m = new SparseMem();
  let s = seed >>> 0;
  const nxt = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s; };
  const WORDS = 64;
  for (let i = 0; i < WORDS; i++) m.w32(POOL + 4 * i, nxt() % 65535);
  m.w32(0xde2798, POOL + 4 * (WORDS - 1));      // sidste gyldige ord
  m.w32(0xde1f60, POOL + 4 * (WORDS - 6));      // tæt på slutningen
  m.w32(0xde1f5c, 1234);
  m.w32(0xad6c30, nxt());
  m.wf64(0x970a70, 1 / 65535);
  return m;
}

describe('memRand = oversat 0x90cfc0', () => {
  it('samme tal og samme tilstand gennem ombrydningen', () => {
    const NS = [1, 2, 5, 28, 100, 0xffff, -7, 0, 70000, 1_000_000, 3, 0x10000, 2_000_000_000, 9];
    for (const seed of [1, 2, 3]) {
      const a = world(seed), b = world(seed), r = memRand(a);
      const c: CmCtx = {
        m: b,
        rand: (n) => f_90cfc0(c, 0, [n]),
        call: (adr) => { if (adr === 0x946a04) return f_946a04(c, 0, []); throw new Error(`kald 0x${adr.toString(16)}`); },
      };
      for (let k = 0; k < 200; k++) {
        const n = NS[k % NS.length];
        expect(r(n), `frø ${seed} træk ${k} n=${n}`).toBe(f_90cfc0(c, 0, [n]));
      }
      for (const ad of [0xde1f60, 0xde1f5c, 0xad6c30]) expect(a.u32(ad)).toBe(b.u32(ad));
    }
  });
});
