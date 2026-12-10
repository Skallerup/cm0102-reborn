// 0x4b0870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b0870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b0870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4b0870:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4b0870: mov ecx, dword ptr [esp + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b0874: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3e8, 16); // 4b0876: cmp cx, 0x3e8
        if (!R.cL) { pc = 0x4b088a; continue; } // 4b087b: jge 0x4b088a
        pc = 0x4b087d; continue;
      case 0x4b087d:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b087d: movsx eax, cx
        R.push((R.esi >>> 0)); // 4b0880: push esi
        R.esi = (0xa) | 0; // 4b0881: mov esi, 0xa
        R.edx = R.eax < 0 ? -1 : 0; // 4b0886: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4b0887: idiv esi
        R.esi = (R.pop()) | 0; // 4b0889: pop esi
        pc = 0x4b088a; continue;
      case 0x4b088a:
        R.eax = ((R.ecx >>> 0)) | 0; // 4b088a: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4b088c: sub eax, edx
        return R.ret(0); // 4b088e: ret 
      default: throw new Error(`f_4b0870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
