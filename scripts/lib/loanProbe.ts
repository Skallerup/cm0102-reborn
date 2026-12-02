// fælles for k7-loan-84b6f0 (oraklet) og spillet: build_bid's to kald for en udlejet (0x84b6f0 med hovedkontrakten, 0x4cda70)
import type { CmCtx, SparseMem } from '../../src/game/cmMem';
import { slCall } from '../../src/game/cmShortlist';
const dIso = (m: SparseMem, a: number) => { const d = m.s16(a), y = m.u16(a + 2); return y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : `${d}/${y}`; };
type Offer = (c: CmCtx, self: number, staff: number, club: number, out: number, idx: number, f: number, mode: number) => number;
export function loanProbe(c: CmCtx, m: SparseMem, sid: number, club: number, log: string[], offer: Offer): string {
  const rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050)), S = m.u32(0xae23bc);
  const ki = m.s32(rows + 79 * sid), li = m.s32(rows + 79 * sid + 4);
  const k = K + 80 * ki, st = S + 0x6e * sid;
  const kd = (a: number) => `klub${m.s32(a + 4)} løn${m.s32(a + 0xc)} t35=${m.u8(a + 0x35).toString(16)} b49=${m.u8(a + 0x49)} b4e=${m.u8(a + 0x4e)} b4f=${m.u8(a + 0x4f).toString(16)} start=${dIso(m, a + 0x25)} slut=${dIso(m, a + 0x2d)} id=${m.s32(a)}`;
  const out: string[] = [`staff ${sid} job=${m.u8(st + 0x3d)} værdi52=${m.s32(st + 0x52)} klub39=${m.u32(st + 0x39)} | hoved[${ki}] ${kd(k)}`];
  if (li >= 0) out.push(`leje[${li}] ${kd(K + 80 * li)}`);
  // en post som Shortlist_Manager's (byte 0 = job 0xb, +3/+0xb lønnen – kun 0x84b6f0's sidste sammenligning læser dem)
  const POST = 0x7f000000, OUT = 0x7f000100;
  m.w8(POST, 0xb); m.w32(POST + 3, 0); m.w32(POST + 0xb, 0); m.w32(OUT, 0);
  log.length = 0;
  const r = c.call(0x84b6f0, POST, k, (m.u32(0xae23b4) + 0x245 * club) >>> 0, OUT);
  out.push(`0x84b6f0=${r} ud=${m.s32(OUT)} [${log.join(' ')}]`);
  log.length = 0;
  const r2 = c.call(0x8d0a70, m.u32(0xde1f54), st);
  out.push(`0x8d0a70(staff)=${r2} [${log.join(' ')}]`);
  log.length = 0;
  const OUT2 = 0x7f000200; m.w32(OUT2, 0);
  let r3: number | string;
  try { r3 = offer(c, m.u32(0xae1050), st, club, OUT2, -1, 1.0, 2); } catch (err) { r3 = `fejl ${String(err).slice(0, 80)}`; }
  out.push(`0x4cda70=${r3} [${log.slice(0, 40).join(' ')}]`);
  return out.join('\n  ');
}

/** alle ønskelistepladser (Shortlist_Manager [slm+0xdc] + 9·klub, 40 × 0x25) med en udlejet som mål (+0xf), hvis hovedkontrakt udløber i
 *  år `yEnd`: 0x84b6f0(pladsen, hovedkontrakten, klubben, &ud) som build_bid 0x8e636b – med pladsens +3/+0xb */
export function slotScan(c: CmCtx, m: SparseMem, nClubs: number, yEnd: number, log: string[], verbose = false): string {
  const rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050)), slm = m.u32(m.u32(0xde1f54) + 0x856);
  const tally = new Map<string, number>();
  const OUT = 0x7f000100;
  for (let cid = 0; cid < nClubs; cid++) {
    const base = m.u32(m.u32(slm + 0xdc) + 9 * cid); if (!base) continue;
    for (let i = 0; i < 40; i++) {
      const a = base + 0x25 * i; if (m.u8(a) !== 0xb) continue;
      const sid = m.s32(a + 0xf); if (sid < 0) continue;
      const ki = m.s32(rows + 79 * sid), li = m.s32(rows + 79 * sid + 4);
      if (ki < 0 || li < 0) continue;
      const k = K + 80 * ki; if (m.u16(k + 0x2f) !== yEnd) continue;
      if (m.s32(k + 4) === cid || m.s32(K + 80 * li + 4) === cid) continue;
      log.length = 0;
      const r = c.call(0x84b6f0, a, k, (m.u32(0xae23b4) + 0x245 * cid) >>> 0, OUT); // klubbens post (build_bid 0x8e6368: ebx-posten, ikke id'et)
      const g = log.find((s) => s.startsWith('0x867d30'))?.slice(9) ?? '-', f = log.find((s) => s.startsWith('0x868210'))?.slice(9) ?? '-';
      const key = `868210=${f} grp=${g} r=${r}`;
      tally.set(key, (tally.get(key) ?? 0) + 1);
      if (verbose) console.log(`  plads klub ${cid} staff ${sid} b3=${m.s32(a + 3)} b7=${m.s32(a + 7)} bb=${m.s32(a + 0xb)} b13=${m.s32(a + 0x13)} v52=${m.s32(m.u32(0xae23bc) + 0x6e * sid + 0x52)} v4d0c60=${c.call(0x4d0c60, 0, m.u32(0xae23bc) + 0x6e * sid, (m.u32(0xae23b4) + 0x245 * m.s32(k + 4)) >>> 0, 0, -1, 0) | 0} kl=${m.s32(k + 4)} f868=${slCall(c, 0x868210, k, (m.u32(0xae23b4) + 0x245 * cid) >>> 0, 0, 0)} f8d0a70=${slCall(c, 0x8d0a70, m.u32(0xde1f54), m.u32(0xae23bc) + 0x6e * sid)} c1=${slCall(c, 0x8d0780, m.u32(0xde1f54), m.u32(0xae23bc) + 0x6e * sid, (m.u32(0xae23b4) + 0x245 * cid) >>> 0, 1)} c0=${slCall(c, 0x8d0780, m.u32(0xde1f54), m.u32(0xae23bc) + 0x6e * sid, (m.u32(0xae23b4) + 0x245 * cid) >>> 0, 0)} k2f=${m.u16(k + 0x2f)} k2d=${m.s16(k + 0x2d)} k3d=${m.u8(k + 0x3d)} ud=${m.s32(OUT)} k35=${m.u8(k + 0x35).toString(16)} → ${key}`);
    }
  }
  return [...tally].sort().map(([k, v]) => `${k}: ${v}`).join(' | ');
}

/** udlejede (hoved- og lejekontrakt): histogram over hovedkontraktens +0x3d (s8) og lejekontraktens +0x3d */
export function k3dHist(m: SparseMem, only?: Set<number>): string {
  const rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050)), n = m.s32(0xae2364);
  const h = new Map<string, number>(); let N = 0;
  const cls = (a: number) => a === -100 ? '-100' : a === 0 ? '0' : a < 0 ? '<0' : '>0';
  for (let id = 0; id < n; id++) {
    const ki = m.s32(rows + 79 * id), li = m.s32(rows + 79 * id + 4);
    if (ki < 0 || li < 0 || (only && !only.has(id))) continue;
    N++;
    const a = (m.u8(K + 80 * ki + 0x3d) << 24) >> 24, b = (m.u8(K + 80 * li + 0x3d) << 24) >> 24;
    const key = `${cls(a)}/${cls(b)}`;
    h.set(key, (h.get(key) ?? 0) + 1);
  }
  return `n=${N} hoved/leje +0x3d: ` + [...h].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k}:${v}`).join(' ');
}
