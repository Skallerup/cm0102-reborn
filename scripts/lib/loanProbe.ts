// fælles for k7-loan-84b6f0 (oraklet) og spillet: build_bid's to kald for en udlejet (0x84b6f0 med hovedkontrakten, 0x4cda70)
import type { CmCtx, SparseMem } from '../../src/game/cmMem';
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
  const r = c.call(0x84b6f0, POST, k, club, OUT);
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
