// 0x6cbbb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cbbb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cbbb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cbbb0:
        R.push((R.esi >>> 0)); // 6cbbb0: push esi
        R.esi = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbbb1: movsx esi, byte ptr [esp + 8]
        R.push((R.edi >>> 0)); // 6cbbb6: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbbb7: xor al, al
        R.edx = (((R.esi * 8) | 0)) | 0; // 6cbbb9: lea edx, [esi*8]
        R.edi = (0x14) | 0; // 6cbbc0: mov edi, 0x14
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6cbbc5: sub edx, esi
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6cbbc7: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6cbbca: sub edx, esi
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6cbbcc: lea edx, [edx + edx*4]
        R.edx = (((R.ecx + R.edx * 8 + 0x4796) | 0)) | 0; // 6cbbcf: lea edx, [ecx + edx*8 + 0x4796]
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 6cbbd6: add edx, 0x19
        pc = 0x6cbbd9; continue;
      case 0x6cbbd9:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 6cbbd9: cmp byte ptr [edx], 0
        if (R.cL) { pc = 0x6cbbe0; continue; } // 6cbbdc: jl 0x6cbbe0
        pc = 0x6cbbde; continue;
      case 0x6cbbde:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cbbde: inc al
        pc = 0x6cbbe0; continue;
      case 0x6cbbe0:
        R.edx = (R.add((R.edx >>> 0), 0x1be, 32)) | 0; // 6cbbe0: add edx, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6cbbe6: dec edi
        if (!R.zf) { pc = 0x6cbbd9; continue; } // 6cbbe7: jne 0x6cbbd9
        pc = 0x6cbbe9; continue;
      case 0x6cbbe9:
        R.m.w8(((R.esi + R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cbbe9: mov byte ptr [esi + ecx + 4], al
        R.edi = (R.pop()) | 0; // 6cbbed: pop edi
        R.esi = (R.pop()) | 0; // 6cbbee: pop esi
        return R.ret(1); // 6cbbef: ret 4
      default: throw new Error(`f_6cbbb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
