// 0x7e29e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7e7760=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e29e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e29e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e29e0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7e29e0: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 7e29e4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e29e5: mov esi, ecx
        R.push((R.eax >>> 0)); // 7e29e7: push eax
        R.call(0x7e7760, { n: 1, thisEcx: true, calleeClean: true }); // 7e29e8: call 0x7e7760
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7e29ed: mov cl, 2
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7e29ef: or eax, 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ee34); // 7e29f2: mov dword ptr [esi], 0x96ee34
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e29f8: mov byte ptr [esi + 4], cl
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e29fb: mov byte ptr [esi + 5], cl
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, 0xa); // 7e29fe: mov byte ptr [esi + 6], 0xa
        R.m.w32(((R.esi + 0x17) | 0) >>> 0, (R.eax >>> 0)); // 7e2a02: mov dword ptr [esi + 0x17], eax
        R.edx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 7e2a05: mov edx, dword ptr [0x9cfa1c]
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e2a0b: mov byte ptr [esi + 0x1f], al
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e2a0e: mov byte ptr [esi + 0x20], al
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 7e2a11: mov dword ptr [esi + 0x1b], edx
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e2a14: mov byte ptr [esi + 0x21], cl
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x0); // 7e2a17: mov byte ptr [esi + 0x22], 0
        R.eax = ((R.esi >>> 0)) | 0; // 7e2a1b: mov eax, esi
        R.esi = (R.pop()) | 0; // 7e2a1d: pop esi
        return R.ret(1); // 7e2a1e: ret 4
      default: throw new Error(`f_7e29e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
