// Skygge for 0x83a780 sort_position_lists (exact-pos, 13/12): spillets håndport (cmShortlistGame.sortPosLists_83a780 + posHelpers_83a780 – præcis
// den kode, buildPositionLists kører hver dag) køres på oraklets billede lige før 0x5cda56 og sammenlignes liste for liste med oraklets billede efter.
//
//   npx tsx scripts/pos-shadow.ts <før.bin> <efter.bin>
//   fx  ph-76b100-keep-snap/post-76b100-229-2001.bin (0x5cda4b: = før 0x83a780 på dage med dag % 30 ≠ 0) og ph-4190d0-keep-snap/pre-4190d0-229-2001.bin
//   (0x5cdaef – faserne imellem rører ikke listerne: den oversatte 0x83a780 giver 0 afvigelser i de 32 lister, exact-phase --phase 83a780).
// Kontrol: SABOTAGE=1 lægger 1 til liste A's værdier for pos 0 (skal give afvigelser).
import { loadSnap } from './ct-snap';
import type { CmCtx } from '../src/game/cmMem';
import { G } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl } from '../src/game/cmGen/x86';
import { buildLists_839e60, posHelpers_83a780, sortPosLists_83a780 } from '../src/game/cmShortlistGame';

const [preF, postF] = process.argv.slice(2);
const m = loadSnap(preF), mp = loadSnap(postF);
const missing = new Map<number, number>();
const c = { m, rand: () => { throw new Error('rand i 0x83a780 (fasen har 0 rand)'); }, call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } as unknown as CmCtx;
for (const [k, g] of Object.entries({ ...GEN, ...GEN_CT })) registerImpl(+k, g as Parameters<typeof registerImpl>[1], true);

const slm = m.u32(m.u32(0xde1f54) + 0x856) >>> 0, base = m.u32(G.STAFF) >>> 0;
console.log(`dag ${m.s16(0xae2c90)}-${m.s16(0xae2c92)} slm ${slm.toString(16)} (dag % 30 = ${m.s16(0xae2c90) % 30})`);
const H = posHelpers_83a780(c);
if (process.env.BUILD) {
  // BUILD=1: 0x839e60 (dag % 30 = 0 og spilstarten) – den oversatte f_839e60(slm, 0) på billedet mod håndporten buildLists_839e60 (alle i hukommelsen)
  const m2 = loadSnap(preF), c2 = { ...c, m: m2 } as CmCtx;
  (GEN as Record<number, (c: CmCtx, e: number, a: number[]) => number>)[0x839e60](c2, slm, [0]);
  const hp = buildLists_839e60(c, m.s32(G.STAFF_COUNT), base, posHelpers_83a780(c).human, () => true);
  let bad = 0, tot = 0;
  for (let pos = 0; pos < 16; pos++) {
    const n = m2.s32(slm + 0x98 + 4 * pos);
    for (const [nm, off, L] of [['A', 0x18, hp.A[pos]], ['B', 0x58, hp.B[pos]]] as const) {
      const b = m2.u32(slm + off + 4 * pos) >>> 0;
      let first = -1;
      for (let j = 0; j < Math.max(n, L.I.length); j++) if (m2.s32(b + 12 * j) !== L.I[j] || m2.s32(b + 12 * j + 4) !== L.N[j] || m2.s32(b + 12 * j + 8) !== L.V[j]) { first = j; break; }
      tot += n;
      if (first >= 0 || n !== L.I.length) { bad++; console.log(`bygning pos ${pos} ${nm}: antal exe ${n} håndport ${L.I.length}; første afvigelse post ${first}: exe ${[0, 4, 8].map((k) => m2.s32(b + 12 * first + k)).join('/')} håndport ${L.I[first]}/${L.N[first]}/${L.V[first]}`); }
    }
  }
  console.log(`0x839e60: ${tot} poster i 32 lister (kap. exe ${m2.s32(slm + 0xd8)} håndport ${hp.cap}), lister med afvigelse ${bad}; c.call ${[...missing].map(([a, n]) => `${a.toString(16)}×${n}`).join(' ') || '-'}`);
  process.exit(0);
}
const rd = (L: number, n: number) => {
  const I = new Int32Array(n), N = new Int32Array(n), V = new Int32Array(n);
  for (let j = 0; j < n; j++) { I[j] = m.s32(L + 12 * j); N[j] = m.s32(L + 12 * j + 4); V[j] = m.s32(L + 12 * j + 8); }
  return { I, N, V };
};
let tot = 0, bad = 0, moved = 0;
for (let pos = 0; pos < 16; pos++) {
  const n = m.s32(slm + 0x98 + 4 * pos), LA = m.u32(slm + 0x18 + 4 * pos) >>> 0, LB = m.u32(slm + 0x58 + 4 * pos) >>> 0;
  if (n !== mp.s32(slm + 0x98 + 4 * pos)) { console.log(`pos ${pos}: antal ${n} ≠ oraklet ${mp.s32(slm + 0x98 + 4 * pos)}`); bad++; continue; }
  const a = rd(LA, n), b = rd(LB, n);
  if (process.env.SABOTAGE && pos === 0) for (let j = 0; j < n; j++) m.w32(base + 0x6e * a.I[j] + 0x52, m.s32(base + 0x6e * a.I[j] + 0x52) + 1);
  for (const L of [LA, LB]) for (let i = 0; i < 12 * n; i += 4) if (m.s32(L + i) !== mp.s32(L + i)) moved++;
  sortPosLists_83a780(m, base, pos, LA, LB, a.I, a.N, a.V, b.I, b.N, b.V, H);
  for (const [nm, L] of [['A', LA], ['B', LB]] as const) {
    let d = 0, first = -1;
    for (let i = 0; i < 12 * n; i += 4) if (m.s32(L + i) !== mp.s32(L + i)) { d++; if (first < 0) first = i - i % 12; }
    tot += n;
    if (d) { bad++; console.log(`pos ${pos} ${nm}: ${d} ord afviger; første post ${first / 12} vi ${[0, 4, 8].map((k) => m.s32(L + first + k)).join('/')} oraklet ${[0, 4, 8].map((k) => mp.s32(L + first + k)).join('/')}`); }
  }
}
console.log(`håndporten: ${tot} poster i 32 lister, ord ændret før→oraklet ${moved}, lister med afvigelse ${bad}; c.call ${[...missing].map(([a, n]) => `${a.toString(16)}×${n}`).join(' ') || '-'}`);
