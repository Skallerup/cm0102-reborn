// dq-buy r7: WILLLOG=1 – spillerens vilje 0x846920 faktor for faktor (dobbelten c = [esp+0xc] i rammen) + svaret ved 0x8407a2 ([esp+0x34] ≥ 3,15?).
// Bruges i TRACE.f på begge sider (fnreplay gen på oraklets hukommelse / dqbuy-cand.ts i vores spil). Ændrer intet.
type Rg = { st: number[]; esp: number; esi: number; ebx: number; f64: (a: number) => number; m: { s32: (a: number) => number } };
let wc = NaN, wp = 0;
export const WILLLOG = !!(typeof process !== 'undefined' && process.env.WILLLOG);
export function willTrace(pc: number, R: Rg, tag = ''): void {
  if (pc === 0x846920) { wc = NaN; wp = pc; console.log(`W> ${tag} staff=${(R.m.s32((R.esp + 4) >>> 0) >>> 0).toString(16)} klub=${(R.m.s32((R.esp + 8) >>> 0) >>> 0).toString(16)} a3=${R.m.s32((R.esp + 0xc) >>> 0)} a4=${R.m.s32((R.esp + 0x10) >>> 0)} a5=${R.m.s32((R.esp + 0x14) >>> 0)}`); return; }
  if (pc > 0x846920 && pc < 0x849c60) {
    if (pc === 0x847592) console.log(`W bl=${R.ebx & 0xff}`);
    if (pc === 0x849799) console.log(`W 849799 [5c]=${+R.f64((R.esp + 0x5c) >>> 0).toPrecision(6)} st0=${+(+R.st[0]).toPrecision(6)} st1=${+(+R.st[1]).toPrecision(6)}`);
    const c = R.f64((R.esp + 0xc) >>> 0);
    if (c !== wc && Number.isFinite(c) && Math.abs(c) < 1e12) { console.log(`W ${wp.toString(16)}>${pc.toString(16)} ${+wc.toPrecision(6)} -> ${+c.toPrecision(6)}${wc ? ` ×${+(c / wc).toPrecision(4)}` : ''}`); wc = c; }
    wp = pc; return;
  }
  if (pc === 0x8407a2) console.log(`W= ${tag} staff=${(R.esi >>> 0).toString(16)} vilje=${+R.f64((R.esp + 0x34) >>> 0).toPrecision(6)}`);
}
