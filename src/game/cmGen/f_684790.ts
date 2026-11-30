// 0x684790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x684790, 0x68479a, 0x6847a3, 0x6847a9]);
const CH = new Uint8Array([0, 0, 0, 0]);
function f_684790_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 684790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684790: mov al, byte ptr [ecx + 0xbe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 684796: test al, al
        if (R.zf) { pc = 3; continue; } // 684798: je 0x6847a9
        pc = 1; continue;
      case 1: // 68479a
        R.logic(R.m.u8(((R.ecx + 0xd9) | 0) >>> 0) & 0x2, 8); // 68479a: test byte ptr [ecx + 0xd9], 2
        if (R.zf) { pc = 3; continue; } // 6847a1: je 0x6847a9
        pc = 2; continue;
      case 2: // 6847a3
        R.eax = (0x1) | 0; // 6847a3: mov eax, 1
        R.rv = R.ret(0); return -1; // 6847a8: ret 
      case 3: // 6847a9
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6847a9: xor eax, eax
        R.rv = R.ret(0); return -1; // 6847ab: ret 
      default: return pc;
    }
  }
}
export function f_684790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 4) throw new Error(`f_684790: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_684790_0(R, pc); break;
      default: throw new Error(`f_684790: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_684790: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_684790.shared = true;
