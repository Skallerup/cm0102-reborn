// 0x7a8780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a8780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a8780;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a8780:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7a8780: sub esp, 8
        R.push((R.esi >>> 0)); // 7a8783: push esi
        R.push((R.edi >>> 0)); // 7a8784: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a8785: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 7a8789: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a878b: mov eax, dword ptr [edi]
        R.edx = (((R.edi + 0x8) | 0)) | 0; // 7a878d: lea edx, [edi + 8]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 7a8790: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7a8792: mov ecx, dword ptr [edi + 4]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7a8795: lea eax, [esp + 8]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7a8799: mov dword ptr [esi + 4], ecx
        R.push((R.edx >>> 0)); // 7a879c: push edx
        R.push((R.eax >>> 0)); // 7a879d: push eax
        R.ecx = (((R.esi + 0x8) | 0)) | 0; // 7a879e: lea ecx, [esi + 8]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a87a1: call 0x417c10
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 7a87a6: lea ecx, [edi + 0x10]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7a87a9: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 7a87ad: push ecx
        R.push((R.edx >>> 0)); // 7a87ae: push edx
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 7a87af: lea ecx, [esi + 0x10]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a87b2: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a87b7: mov al, byte ptr [edi + 0x18]
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a87ba: mov byte ptr [esi + 0x18], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a87bd: mov cl, byte ptr [edi + 0x19]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a87c0: mov byte ptr [esi + 0x19], cl
        R.eax = ((R.esi >>> 0)) | 0; // 7a87c3: mov eax, esi
        R.edi = (R.pop()) | 0; // 7a87c5: pop edi
        R.esi = (R.pop()) | 0; // 7a87c6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a87c7: add esp, 8
        return R.ret(1); // 7a87ca: ret 4
      default: throw new Error(`f_7a8780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
