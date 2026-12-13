// Skygge (exact-regenclean, 13/12): hvad der stadig peger på de pensioneredes staff-pladser, når 0x7abac0 genbruger dem (fasen 0x7a65d0 før/efter).
//   npx tsx scripts/regen-cleanup-shadow.ts <snap-mappe> <dag> <år>        (ph-7abac0-keep-snap: 264 2001, 16 2002, 82 2002)
// Dagens regens = kø-posterne PLAYER_REGEN [0xb7434c] +0x10/+0x14 (12 B, +0 staff-nr.), der er væk efter fasen.
// Ønskelisten: Shortlist_Manager [[0xde1f54]+0x856] +0 parrene (8 B: staff-nr., klub), +0x10 antal; trupplanen [slm+0xdc] + 9·klub → 40 pladser à 0x25
// (+0xf mål, +0x13 indehaver). Rækkerne [0xae2d0c] + 79·nr. (+0 kontrakt, +4 anden kontrakt, +0xb).
import { join } from 'node:path';
import { loadSnap } from './ct-snap';

const [dir, day, year] = process.argv.slice(2);
const tag = `7a65d0-${day}-${year}`;
const m = loadSnap(join(dir, `pre-${tag}.bin`)), mp = loadSnap(join(dir, `post-${tag}.bin`));
type M = typeof m;
const queue = (x: M) => { const PR = x.u32(0xb7434c), Q = x.u32(PR + 0x10), n = x.s32(PR + 0x14); return Array.from({ length: n }, (_, i) => x.s32(Q + 12 * i)); };
const after = new Set(queue(mp));
const regens = queue(m).filter((id) => !after.has(id));
// RETIRED=1: i stedet dagens pensionerede (rækkens +0xb bit 0x20 ny i efter-billedet; 0x7a59e0 kører i samme fase) – plus klubbens tæller
const NST = m.s32(0xae2364), RW = m.u32(0xae2d0c), RWp = mp.u32(0xae2d0c);
const retired = Array.from({ length: NST }, (_, i) => i).filter((i) => !(m.u8(RW + 79 * i + 0xb) & 0x20) && (mp.u8(RWp + 79 * i + 0xb) & 0x20));
const want = new Set(process.env.RETIRED ? retired : regens);
if (process.env.RETIRED) {
  const S0 = m.u32(0xae23bc), cnt = (x: M, c: number) => x.u8(x.u32(x.u32(x.u32(x.u32(0xde1f54) + 0x856) + 0xdc) + 9 * c + 8));
  const CL = m.u32(0xae23b4), clubIdx = (x: M, id: number) => { const a = x.u32(x.u32(0xae23bc) + 0x6e * id + 0x39); return a ? (a - x.u32(0xae23b4)) / 0x245 : -1; };
  console.log(`pensionerede ${retired.length}: ` + retired.slice(0, 12).map((id) => { const c = clubIdx(m, id); return `${id}(klub ${c} ${c >= 0 ? cnt(m, c) + '→' + cnt(mp, c) : ''} efter ${clubIdx(mp, id)})`; }).join(' '));
  void S0; void CL;
}
const NN = m.s32(0xae2350), NCL = m.s32(0xae235c) - 2 * NN;
function scan(x: M) {
  const slm = x.u32(x.u32(0xde1f54) + 0x856);
  const A = x.u32(slm), n = x.s32(slm + 0x10);
  const pairs: string[] = [];
  for (let i = 0; i < n; i++) { const p = x.s32(A + 8 * i); if (want.has(p)) pairs.push(`${p}@${x.s32(A + 8 * i + 4)}`); }
  const tgt: string[] = [], hold: string[] = [];
  const ents = x.u32(slm + 0xdc);
  let nt = 0;
  for (let c = 0; c < NCL; c++) { const b = x.u32(ents + 9 * c); if (b) for (let s = 0; s < 40; s++) if (x.s32(b + 0x25 * s + 0xf) > -1) nt++; }
  console.log(`  (i alt: par ${n}, mål ${nt})`);
  for (let c = 0; c < NCL; c++) {
    const base = x.u32(ents + 9 * c);
    if (!base) continue;
    for (let s = 0; s < 40; s++) {
      const a = base + 0x25 * s;
      if (want.has(x.s32(a + 0xf))) tgt.push(`${x.s32(a + 0xf)}@${c}/${s} b17=${x.s32(a + 0x17)}`);
      if (want.has(x.s32(a + 0x13))) hold.push(`${x.s32(a + 0x13)}@${c}/${s}`);
    }
  }
  const R = x.u32(0xae2d0c);
  const rows = regens.map((id) => `${id}:k${x.s32(R + 79 * id)}/${x.s32(R + 79 * id + 4)} b${x.u8(R + 79 * id + 0xb).toString(16)}`);
  return { pairs, tgt, hold, rows };
}
const a = scan(m), b = scan(mp);
console.log(`${tag}: regens ${regens.length}`);
for (const k of ['pairs', 'tgt', 'hold'] as const)
  console.log(`  ${k}: før ${a[k].length} → efter ${b[k].length}  ${a[k].slice(0, 6).join(' ')} | ${b[k].slice(0, 6).join(' ')}`);
if (process.env.ROWS) console.log(`  rækker før: ${a.rows.slice(0, 8).join(' ')}\n  efter: ${b.rows.slice(0, 8).join(' ')}`);
