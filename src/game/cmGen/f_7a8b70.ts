// 0x7a8b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a8b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a8b70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a8b70:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7a8b70: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7a8b74: sub esp, 8
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a8b77: add eax, 4
        R.edx = (((R.esp) | 0)) | 0; // 7a8b7a: lea edx, [esp]
        R.push((R.esi >>> 0)); // 7a8b7e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a8b7f: mov esi, ecx
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 7a8b81: mov ecx, dword ptr [eax - 4]
        R.push((R.eax >>> 0)); // 7a8b84: push eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 7a8b85: mov dword ptr [esi], ecx
        R.push((R.edx >>> 0)); // 7a8b87: push edx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 7a8b88: lea ecx, [esi + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a8b8b: call 0x417c10
        R.eax = ((R.esi >>> 0)) | 0; // 7a8b90: mov eax, esi
        R.esi = (R.pop()) | 0; // 7a8b92: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a8b93: add esp, 8
        return R.ret(1); // 7a8b96: ret 4
      default: throw new Error(`f_7a8b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
