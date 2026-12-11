// 0x7103c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7103c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7103c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7103c0:
        R.eax = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 7103c0: mov eax, dword ptr [ecx + 0x19e]
        R.push((R.esi >>> 0)); // 7103c6: push esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7103c7: xor edx, edx
        R.esi = (R.m.u32(((R.eax + 0xf582) | 0) >>> 0)) | 0; // 7103c9: mov esi, dword ptr [eax + 0xf582]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 7103cf: cmp ecx, esi
        R.esi = (R.pop()) | 0; // 7103d1: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7103d2: sete dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7103d5: mov al, dl
        return R.ret(0); // 7103d7: ret 
      default: throw new Error(`f_7103c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
