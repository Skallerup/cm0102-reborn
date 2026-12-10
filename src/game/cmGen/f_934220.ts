// 0x934220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934220;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934220:
        R.sub(R.m.u16(((R.esp + 0xc) | 0) >>> 0), 0x0, 16); // 934220: cmp word ptr [esp + 0xc], 0
        if (R.zf) { pc = 0x934231; continue; } // 934226: je 0x934231
        pc = 0x934228; continue;
      case 0x934228:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 934228: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 93422c: mov ecx, dword ptr [eax + 0x18]
        pc = 0x934238; continue; // 93422f: jmp 0x934238
      case 0x934231:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 934231: mov ecx, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 934235: mov ecx, dword ptr [ecx + 0x1c]
        pc = 0x934238; continue;
      case 0x934238:
        R.edx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 934238: movsx edx, word ptr [esp + 0x14]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 93423d: lea eax, [ecx + edx*4]
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 934240: movsx edx, word ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 934245: mov ecx, dword ptr [ecx + edx*4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 934248: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 93424a: cmp edx, ecx
        if (R.cLE) { pc = 0x934250; continue; } // 93424c: jle 0x934250
        pc = 0x93424e; continue;
      case 0x93424e:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 93424e: mov dword ptr [eax], ecx
        pc = 0x934250; continue;
      case 0x934250:
        return R.ret(0); // 934250: ret 
      default: throw new Error(`f_934220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
