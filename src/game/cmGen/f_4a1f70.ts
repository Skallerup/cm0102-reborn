// 0x4a1f70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a1f70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a1f70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a1f70:
        R.push((R.esi >>> 0)); // 4a1f70: push esi
        R.push((R.edi >>> 0)); // 4a1f71: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4a1f72: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 4a1f76: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1f78: mov al, byte ptr [edi]
        R.edx = (((R.edi + 0x2) | 0)) | 0; // 4a1f7a: lea edx, [edi + 2]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a1f7d: mov byte ptr [esi], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1f7f: mov cl, byte ptr [edi + 1]
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a1f82: mov byte ptr [esi + 1], cl
        R.push((R.edx >>> 0)); // 4a1f85: push edx
        R.ecx = (((R.esi + 0x2) | 0)) | 0; // 4a1f86: lea ecx, [esi + 2]
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 4a1f89: call 0x448490
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 4a1f8e: mov eax, dword ptr [edi + 0x1a]
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 4a1f91: mov dword ptr [esi + 0x1a], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1f94: mov cx, word ptr [edi + 0x1e]
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a1f98: mov word ptr [esi + 0x1e], cx
        R.eax = ((R.esi >>> 0)) | 0; // 4a1f9c: mov eax, esi
        R.edi = (R.pop()) | 0; // 4a1f9e: pop edi
        R.esi = (R.pop()) | 0; // 4a1f9f: pop esi
        return R.ret(1); // 4a1fa0: ret 4
      default: throw new Error(`f_4a1f70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
