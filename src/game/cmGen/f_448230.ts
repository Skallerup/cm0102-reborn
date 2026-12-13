// 0x448230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448230:
        R.push((R.esi >>> 0)); // 448230: push esi
        R.push((R.edi >>> 0)); // 448231: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 448232: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 448236: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 448238: mov eax, dword ptr [edi]
        R.ecx = (((R.edi + 0x4) | 0)) | 0; // 44823a: lea ecx, [edi + 4]
        R.push((R.ecx >>> 0)); // 44823d: push ecx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 44823e: lea ecx, [esi + 4]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 448241: mov dword ptr [esi], eax
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 448243: call 0x448490
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 448248: mov dl, byte ptr [edi + 0x1c]
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 44824b: mov byte ptr [esi + 0x1c], dl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44824e: mov ax, word ptr [edi + 0x1d]
        R.m.w16(((R.esi + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 448252: mov word ptr [esi + 0x1d], ax
        R.eax = ((R.esi >>> 0)) | 0; // 448256: mov eax, esi
        R.edi = (R.pop()) | 0; // 448258: pop edi
        R.esi = (R.pop()) | 0; // 448259: pop esi
        return R.ret(1); // 44825a: ret 4
      default: throw new Error(`f_448230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
