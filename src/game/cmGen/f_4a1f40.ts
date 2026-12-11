// 0x4a1f40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a1f40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a1f40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a1f40:
        R.push((R.esi >>> 0)); // 4a1f40: push esi
        R.push((R.edi >>> 0)); // 4a1f41: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4a1f42: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 4a1f46: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1f48: mov al, byte ptr [edi]
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 4a1f4a: lea ecx, [edi + 1]
        R.push((R.ecx >>> 0)); // 4a1f4d: push ecx
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 4a1f4e: lea ecx, [esi + 1]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a1f51: mov byte ptr [esi], al
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 4a1f53: call 0x448490
        R.edx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 4a1f58: mov edx, dword ptr [edi + 0x19]
        R.m.w32(((R.esi + 0x19) | 0) >>> 0, (R.edx >>> 0)); // 4a1f5b: mov dword ptr [esi + 0x19], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1f5e: mov ax, word ptr [edi + 0x1d]
        R.m.w16(((R.esi + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a1f62: mov word ptr [esi + 0x1d], ax
        R.eax = ((R.esi >>> 0)) | 0; // 4a1f66: mov eax, esi
        R.edi = (R.pop()) | 0; // 4a1f68: pop edi
        R.esi = (R.pop()) | 0; // 4a1f69: pop esi
        return R.ret(1); // 4a1f6a: ret 4
      default: throw new Error(`f_4a1f40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
