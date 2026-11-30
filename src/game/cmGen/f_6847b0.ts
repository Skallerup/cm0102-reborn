// 0x6847b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x6847b0]);
const CH = new Uint8Array([0]);
function f_6847b0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 6847b0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6847b0: mov dl, byte ptr [ecx + 0xc1]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6847b6: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6847b8: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6847ba: setne al
        R.rv = R.ret(0); return -1; // 6847bd: ret 
      default: return pc;
    }
  }
}
export function f_6847b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 1) throw new Error(`f_6847b0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_6847b0_0(R, pc); break;
      default: throw new Error(`f_6847b0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_6847b0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_6847b0.shared = true;
