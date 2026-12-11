// 0x527f20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_527f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x527f20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x527f20:
        R.eax = (R.m.u32(((0xae23e4) | 0) >>> 0)) | 0; // 527f20: mov eax, dword ptr [0xae23e4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 527f25: test eax, eax
        if (R.zf) { pc = 0x527f58; continue; } // 527f27: je 0x527f58
        pc = 0x527f29; continue;
      case 0x527f29:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 527f29: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 527f2f: push eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 527f30: test ecx, ecx
        if (R.zf) { pc = 0x527f3c; continue; } // 527f32: je 0x527f3c
        pc = 0x527f34; continue;
      case 0x527f34:
        R.api('kernel32.dll!GlobalFree'); // 527f34: call dword ptr [0x9670f4]
        pc = 0x527f44; continue; // 527f3a: jmp 0x527f44
      case 0x527f3c:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 527f3c: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527f41: add esp, 4
        pc = 0x527f44; continue;
      case 0x527f44:
        R.m.w32(((0xae23e4) | 0) >>> 0, 0x0); // 527f44: mov dword ptr [0xae23e4], 0
        R.m.w32(((0xae238c) | 0) >>> 0, 0x0); // 527f4e: mov dword ptr [0xae238c], 0
        pc = 0x527f58; continue;
      case 0x527f58:
        return R.ret(0); // 527f58: ret 
      default: throw new Error(`f_527f20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
