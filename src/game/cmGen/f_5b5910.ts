// 0x5b5910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b5910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b5910;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b5910:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5b5910: mov eax, dword ptr [esp + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b5914: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5b5916: cmp eax, edx
        if (R.zf) { pc = 0x5b5938; continue; } // 5b5918: je 0x5b5938
        pc = 0x5b591a; continue;
      case 0x5b591a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5b591a: mov eax, dword ptr [eax]
        R.push((R.esi >>> 0)); // 5b591c: push esi
        R.esi = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b591d: movsx esi, byte ptr [esp + 8]
        R.m.w32(((R.ecx + R.esi * 4 + 0x5bf) | 0) >>> 0, (R.eax >>> 0)); // 5b5922: mov dword ptr [ecx + esi*4 + 0x5bf], eax
        R.m.w32(((R.ecx + 0x187f) | 0) >>> 0, (R.edx >>> 0)); // 5b5929: mov dword ptr [ecx + 0x187f], edx
        R.eax = (0x1) | 0; // 5b592f: mov eax, 1
        R.esi = (R.pop()) | 0; // 5b5934: pop esi
        return R.ret(2); // 5b5935: ret 8
      case 0x5b5938:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b5938: movsx eax, byte ptr [esp + 4]
        R.m.w32(((R.ecx + R.eax * 4 + 0x5bf) | 0) >>> 0, 0xffffffff); // 5b593d: mov dword ptr [ecx + eax*4 + 0x5bf], 0xffffffff
        R.m.w32(((R.ecx + 0x187f) | 0) >>> 0, (R.edx >>> 0)); // 5b5948: mov dword ptr [ecx + 0x187f], edx
        R.eax = (0x1) | 0; // 5b594e: mov eax, 1
        return R.ret(2); // 5b5953: ret 8
      default: throw new Error(`f_5b5910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
