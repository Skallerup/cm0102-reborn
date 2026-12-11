// 0x7df180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7e7760=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7df180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7df180;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7df180:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7df180: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 7df184: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7df185: mov esi, ecx
        R.push((R.eax >>> 0)); // 7df187: push eax
        R.call(0x7e7760, { n: 1, thisEcx: true, calleeClean: true }); // 7df188: call 0x7e7760
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7df18d: or eax, 0xffffffff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7df190: xor cl, cl
        R.m.w32(((R.esi + 0x17) | 0) >>> 0, (R.eax >>> 0)); // 7df192: mov dword ptr [esi + 0x17], eax
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 7df195: mov dword ptr [esi + 0x1b], eax
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7df198: mov byte ptr [esi + 0x1f], al
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7df19b: mov byte ptr [esi + 0x20], al
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7df19e: mov byte ptr [esi + 0x21], al
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ec34); // 7df1a1: mov dword ptr [esi], 0x96ec34
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x3); // 7df1a7: mov byte ptr [esi + 4], 3
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7df1ab: mov byte ptr [esi + 5], cl
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, 0xa); // 7df1ae: mov byte ptr [esi + 6], 0xa
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7df1b2: mov byte ptr [esi + 0x22], cl
        R.eax = ((R.esi >>> 0)) | 0; // 7df1b5: mov eax, esi
        R.esi = (R.pop()) | 0; // 7df1b7: pop esi
        return R.ret(1); // 7df1b8: ret 4
      default: throw new Error(`f_7df180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
