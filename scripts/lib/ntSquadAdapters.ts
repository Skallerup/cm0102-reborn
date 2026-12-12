// Landsholdsudtagelsen 0x76c120 (select_squad, thiscall NationalTeams (nation, slot, dato, kamp)) i skygge (exact-phase --phase 76b100 --port 76c120):
// den oversatte kører uændret (= oraklet); under den fanges kandidatlisten til 0x6e2000 (arg0 staff[], arg1 n, arg2 pladsmasker, arg3 k, arg5 ud)
// og 0x5b7d20's positionsmaske pr. udtaget spiller. Pr. kald: land, slot, kandidater, pladser, udtagne efter maskefilteret (0x76d074–0x76d0b3 → +0xd7)
// og spillets naturalMask (cmIntlSquad playerMask) af spillerpostens +0xf..+0x19 mod 0x5b7d20. NTSQ=<navn> viser kandidaterne for det land.
// (scoren 0x6e2f20 og fordelingen 0x6e2000 er ens med spillets roleScore/assignSquad på 229-2001: --port 6e2f20,6e2000 --shadow, 12/12)
import type { CmCtx } from '../../src/game/cmMem';
import { implGet, implIsGen, registerImpl, FASTHOST, SHARED } from '../../src/game/cmGen/x86';
import { naturalMask } from '../../src/game/engine/grid/aiTacticChoice';
import type { PortAd } from './portAdapters';

type M = CmCtx['m'];
export const NTSQ_STATS = { calls: 0, lines: [] as string[], maskBad: 0, maskN: 0 };
process.on('exit', () => {
  if (!NTSQ_STATS.calls) return;
  console.log(`NTSQ 0x76c120: ${NTSQ_STATS.calls} kald, 0x5b7d20 ≠ naturalMask ${NTSQ_STATS.maskBad}/${NTSQ_STATS.maskN}`);
  for (const l of NTSQ_STATS.lines) console.log('  ' + l);
});
const str = (m: M, a: number) => { let t = ''; for (let i = 0; i < 40 && m.u8(a + i); i++) t += String.fromCharCode(m.u8(a + i)); return t; };
function hook(adr: number, f: (orig: (c: CmCtx, e: number, a: number[]) => number, c: CmCtx, e: number, a: number[]) => number): () => void {
  const orig = implGet(adr)!, gen = implIsGen(adr), fh = FASTHOST.f.get(adr);
  FASTHOST.f.delete(adr);
  registerImpl(adr, (c, e, a) => f(orig, c, e, a), false);
  return () => { registerImpl(adr, orig, gen); if (fh) FASTHOST.f.set(adr, fh); };
}
function shadow(cp: CmCtx, ecx: number, ar: number[]): number {
  const m = cp.m, nat = ar[0] >>> 0, slot = ar[1] & 0xff, fx = ar[3] >>> 0;
  NTSQ_STATS.calls++;
  let cand: number[] = [], k = 0, outA = 0, masksA = 0;
  const exeMask = new Map<number, number>();
  const un = [
    hook(0x6e2000, (o, c, e, a) => {
      const n = (a[1] << 24) >> 24;
      cand = Array.from({ length: Math.max(n, 0) }, (_, i) => m.u32((a[0] >>> 0) + 4 * i) >>> 0);
      masksA = a[2] >>> 0; k = (a[3] << 24) >> 24; outA = a[5] >>> 0;
      return o(c, e, a);
    }),
    hook(0x5b7d20, (o, c, e, a) => {
      const v = o(c, e, a), post = a[0] >>> 0;
      const rec = Array.from({ length: 11 }, (_, i) => m.u8(post + 0xf + i));
      NTSQ_STATS.maskN++; exeMask.set(post, v & 0xffff);
      if ((naturalMask(rec) & 0xffff) !== (v & 0xffff)) { NTSQ_STATS.maskBad++; if (NTSQ_STATS.maskBad < 6) NTSQ_STATS.lines.push(`maske ${rec.join(',')}: exe ${(v & 0xffff).toString(16)} spil ${naturalMask(rec).toString(16)}`); }
      return v;
    }),
  ];
  // delt ramme (GENF) går uden om IMPL – slået fra under kaldet, så krogene ser 0x6e2000/0x5b7d20
  const sh = SHARED.on; SHARED.on = false;
  let v: number;
  try { v = cp.call(0x76c120, ecx >>> 0, ...ar); } finally { for (const u of un) u(); SHARED.on = sh; }
  const name = str(m, nat + 4), out = outA ? Array.from({ length: k }, (_, j) => m.u32(outA + 4 * j) >>> 0) : [];
  let kept = 0;
  let keptX = 0;
  out.forEach((s, j) => {
    if (!s) return;
    const post = m.u32(s + 0x61) >>> 0, rec = Array.from({ length: 11 }, (_, i) => m.u8(post + 0xf + i)), slotM = m.u16(masksA + 2 * j), ex = exeMask.get(post);
    if (naturalMask(rec) & slotM) kept++;
    if (ex !== undefined && ex & slotM) keptX++;
    if (ex !== undefined && (ex & slotM) !== (naturalMask(rec) & slotM)) NTSQ_STATS.lines.push(`  udtaget staff ${m.s32(s)} plads ${slotM.toString(16)} post ${rec.join(',')}: 0x5b7d20 ${ex.toString(16)} naturalMask ${naturalMask(rec).toString(16)}`);
  });
  NTSQ_STATS.lines.push(`${name} slot ${slot} ${fx ? 'kamp' : 'uden kamp'}: kandidater ${cand.length}, pladser ${k}, udfyldt ${out.filter(Boolean).length}, maske ok exe ${keptX} spil ${kept}`);
  if (process.env.NTSQ && name.startsWith(process.env.NTSQ)) NTSQ_STATS.lines.push(`  kandidater ${cand.map((s) => m.s32(s)).join(' ')}`);
  return v;
}
export function ntSquadAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x76c120) ? [{ adr: 0x76c120, name: 'cmIntlSquad.selectSquad (skygge: kandidater/udtagne, ntSquadAdapters)', f: shadow }] : [];
}
