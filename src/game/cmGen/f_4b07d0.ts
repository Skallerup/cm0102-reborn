// 0x4b07d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b07d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b07d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4b07d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4b07d0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4b07d4: mov edx, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4b07d8: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4b07da: mov eax, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4b07dc: test ecx, ecx
        if (!R.zf) { pc = 0x4b07e8; continue; } // 4b07de: jne 0x4b07e8
        pc = 0x4b07e0; continue;
      case 0x4b07e0:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b07e0: test eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4b07e2: setne cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4b07e5: mov eax, ecx
        return R.ret(0); // 4b07e7: ret 
      case 0x4b07e8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b07e8: test eax, eax
        if (!R.zf) { pc = 0x4b07f0; continue; } // 4b07ea: jne 0x4b07f0
        pc = 0x4b07ec; continue;
      case 0x4b07ec:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4b07ec: or eax, 0xffffffff
        return R.ret(0); // 4b07ef: ret 
      case 0x4b07f0:
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b07f0: movsx eax, word ptr [eax + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b07f7: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4b07fe: sub eax, edx
        return R.ret(0); // 4b0800: ret 
      default: throw new Error(`f_4b07d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
