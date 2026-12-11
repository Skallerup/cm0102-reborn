// 0x583280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_583280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x583280;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x583280:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 583280: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 583284: mov edx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 583288: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 583289: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58328b: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 58328f: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 583290: mov eax, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 583294: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 583295: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 583299: push edx
        R.push((R.eax >>> 0)); // 58329a: push eax
        R.push((R.ecx >>> 0)); // 58329b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 58329c: mov ecx, esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 58329e: call 0x8e84a0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a188); // 5832a3: mov dword ptr [esi], 0x96a188
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x0); // 5832a9: mov byte ptr [esi + 8], 0
        R.eax = ((R.esi >>> 0)) | 0; // 5832ad: mov eax, esi
        R.esi = (R.pop()) | 0; // 5832af: pop esi
        return R.ret(5); // 5832b0: ret 0x14
      default: throw new Error(`f_583280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
