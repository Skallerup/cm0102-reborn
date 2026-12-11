// 0x70a890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70a890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70a890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70a890:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70a890: mov ax, word ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 70a895: cmp ax, 0xc8
        R.m.w16(((R.ecx + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 70a899: mov word ptr [ecx + 0x19c], ax
        if (R.cLE) { pc = 0x70a8ae; continue; } // 70a8a0: jle 0x70a8ae
        pc = 0x70a8a2; continue;
      case 0x70a8a2:
        R.m.w16(((R.ecx + 0x19c) | 0) >>> 0, 0xc8); // 70a8a2: mov word ptr [ecx + 0x19c], 0xc8
        return R.ret(1); // 70a8ab: ret 4
      case 0x70a8ae:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 70a8ae: cmp ax, 0xff38
        if (!R.cL) { pc = 0x70a8bd; continue; } // 70a8b2: jge 0x70a8bd
        pc = 0x70a8b4; continue;
      case 0x70a8b4:
        R.m.w16(((R.ecx + 0x19c) | 0) >>> 0, 0xff38); // 70a8b4: mov word ptr [ecx + 0x19c], 0xff38
        pc = 0x70a8bd; continue;
      case 0x70a8bd:
        return R.ret(1); // 70a8bd: ret 4
      default: throw new Error(`f_70a890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
