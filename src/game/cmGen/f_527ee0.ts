// 0x527ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_527ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x527ee0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x527ee0:
        R.eax = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 527ee0: mov eax, dword ptr [0xae23cc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 527ee5: test eax, eax
        if (R.zf) { pc = 0x527f18; continue; } // 527ee7: je 0x527f18
        pc = 0x527ee9; continue;
      case 0x527ee9:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 527ee9: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 527eef: push eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 527ef0: test ecx, ecx
        if (R.zf) { pc = 0x527efc; continue; } // 527ef2: je 0x527efc
        pc = 0x527ef4; continue;
      case 0x527ef4:
        R.api('kernel32.dll!GlobalFree'); // 527ef4: call dword ptr [0x9670f4]
        pc = 0x527f04; continue; // 527efa: jmp 0x527f04
      case 0x527efc:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 527efc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527f01: add esp, 4
        pc = 0x527f04; continue;
      case 0x527f04:
        R.m.w32(((0xae23cc) | 0) >>> 0, 0x0); // 527f04: mov dword ptr [0xae23cc], 0
        R.m.w32(((0xae2374) | 0) >>> 0, 0x0); // 527f0e: mov dword ptr [0xae2374], 0
        pc = 0x527f18; continue;
      case 0x527f18:
        return R.ret(0); // 527f18: ret 
      default: throw new Error(`f_527ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
