// 0x9341e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9341e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9341e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9341e0:
        R.sub(R.m.u16(((R.esp + 0xc) | 0) >>> 0), 0x0, 16); // 9341e0: cmp word ptr [esp + 0xc], 0
        if (R.zf) { pc = 0x9341f1; continue; } // 9341e6: je 0x9341f1
        pc = 0x9341e8; continue;
      case 0x9341e8:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9341e8: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 9341ec: mov ecx, dword ptr [eax + 0x18]
        pc = 0x9341f8; continue; // 9341ef: jmp 0x9341f8
      case 0x9341f1:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9341f1: mov ecx, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 9341f5: mov ecx, dword ptr [ecx + 0x1c]
        pc = 0x9341f8; continue;
      case 0x9341f8:
        R.edx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 9341f8: movsx edx, word ptr [esp + 0x14]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 9341fd: lea eax, [ecx + edx*4]
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 934200: movsx edx, word ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 934205: mov ecx, dword ptr [ecx + edx*4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 934208: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 93420a: cmp edx, ecx
        if (!R.cL) { pc = 0x934210; continue; } // 93420c: jge 0x934210
        pc = 0x93420e; continue;
      case 0x93420e:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 93420e: mov dword ptr [eax], ecx
        pc = 0x934210; continue;
      case 0x934210:
        return R.ret(0); // 934210: ret 
      default: throw new Error(`f_9341e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
