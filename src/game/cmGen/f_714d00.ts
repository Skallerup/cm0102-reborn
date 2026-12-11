// 0x714d00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_714d00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x714d00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x714d00:
        R.sub(R.m.u8(((R.ecx + 0x27) | 0) >>> 0), 0x1, 8); // 714d00: cmp byte ptr [ecx + 0x27], 1
        if (!R.zf) { pc = 0x714d1b; continue; } // 714d04: jne 0x714d1b
        pc = 0x714d06; continue;
      case 0x714d06:
        R.eax = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 714d06: mov eax, dword ptr [ecx + 0x19e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 714d0c: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0), 0x6, 8); // 714d0e: cmp byte ptr [eax + 0x8ea8], 6
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 714d15: setge cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 714d18: mov al, cl
        return R.ret(0); // 714d1a: ret 
      case 0x714d1b:
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 714d1b: mov edx, dword ptr [ecx + 0x19e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 714d21: xor eax, eax
        R.sub(R.m.u8(((R.edx + 0x8ea8) | 0) >>> 0), 0x6, 8); // 714d23: cmp byte ptr [edx + 0x8ea8], 6
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 714d2a: setl al
        return R.ret(0); // 714d2d: ret 
      default: throw new Error(`f_714d00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
