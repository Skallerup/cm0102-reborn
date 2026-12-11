// 0x6cc4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cc4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cc4e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cc4e0:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc4e0: movsx eax, byte ptr [esp + 4]
        R.ecx = (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc4e5: movsx ecx, byte ptr [esp + 0xc]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc4ea: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc4ec: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc4ed: mov ecx, eax
        R.eax = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc4ef: movsx eax, byte ptr [esp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc4f4: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc4f6: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc4f8: movsx edx, byte ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc4fd: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc4ff: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc500: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc502: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc504: test cl, cl
        if (R.cL) { pc = 0x6cc52a; continue; } // 6cc506: jl 0x6cc52a
        pc = 0x6cc508; continue;
      case 0x6cc508:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc508: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc52a; continue; } // 6cc50b: jg 0x6cc52a
        pc = 0x6cc50d; continue;
      case 0x6cc50d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc50d: test al, al
        if (R.cL) { pc = 0x6cc52a; continue; } // 6cc50f: jl 0x6cc52a
        pc = 0x6cc511; continue;
      case 0x6cc511:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc511: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc52a; continue; } // 6cc513: jg 0x6cc52a
        pc = 0x6cc515; continue;
      case 0x6cc515:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc515: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc518: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc51b: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc51e: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cc520: fld dword ptr [eax*4 + 0xa15e44]
        return R.ret(4); // 6cc527: ret 0x10
      case 0x6cc52a:
        R.fpush(1000.0); // 6cc52a: fld dword ptr [0x96d2dc]
        return R.ret(4); // 6cc530: ret 0x10
      default: throw new Error(`f_6cc4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
