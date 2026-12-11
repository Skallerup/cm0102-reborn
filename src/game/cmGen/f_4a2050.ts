// 0x4a2050 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a2050(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a2050;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a2050:
        R.push((R.esi >>> 0)); // 4a2050: push esi
        R.push((R.edi >>> 0)); // 4a2051: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4a2052: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 4a2056: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4a2058: mov eax, dword ptr [edi]
        R.ecx = (((R.edi + 0x4) | 0)) | 0; // 4a205a: lea ecx, [edi + 4]
        R.push((R.ecx >>> 0)); // 4a205d: push ecx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 4a205e: lea ecx, [esi + 4]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4a2061: mov dword ptr [esi], eax
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 4a2063: call 0x448490
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2068: mov dl, byte ptr [edi + 0x1c]
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a206b: mov byte ptr [esi + 0x1c], dl
        R.eax = (R.m.u32(((R.edi + 0x1d) | 0) >>> 0)) | 0; // 4a206e: mov eax, dword ptr [edi + 0x1d]
        R.m.w32(((R.esi + 0x1d) | 0) >>> 0, (R.eax >>> 0)); // 4a2071: mov dword ptr [esi + 0x1d], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x21) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2074: mov cx, word ptr [edi + 0x21]
        R.m.w16(((R.esi + 0x21) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a2078: mov word ptr [esi + 0x21], cx
        R.eax = ((R.esi >>> 0)) | 0; // 4a207c: mov eax, esi
        R.edi = (R.pop()) | 0; // 4a207e: pop edi
        R.esi = (R.pop()) | 0; // 4a207f: pop esi
        return R.ret(1); // 4a2080: ret 4
      default: throw new Error(`f_4a2050: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
