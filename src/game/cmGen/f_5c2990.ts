// 0x5c2990 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c2990(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c2990;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c2990:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5c2990: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 5c2994: push esi
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5c2995: mov esi, dword ptr [ecx + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c2998: xor eax, eax
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5c299a: cmp edx, esi
        R.esi = (R.pop()) | 0; // 5c299c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5c299d: sete al
        return R.ret(1); // 5c29a0: ret 4
      default: throw new Error(`f_5c2990: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
