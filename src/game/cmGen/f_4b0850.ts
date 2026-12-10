// 0x4b0850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b0850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b0850;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4b0850:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4b0850: mov eax, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), 0x3e8, 32); // 4b0854: cmp eax, 0x3e8
        if (!R.cL) { pc = 0x4b0866; continue; } // 4b0859: jge 0x4b0866
        pc = 0x4b085b; continue;
      case 0x4b085b:
        R.edx = R.eax < 0 ? -1 : 0; // 4b085b: cdq 
        R.ecx = (0xa) | 0; // 4b085c: mov ecx, 0xa
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4b0861: idiv ecx
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4b0863: mov al, dl
        return R.ret(0); // 4b0865: ret 
      case 0x4b0866:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4b0866: xor al, al
        return R.ret(0); // 4b0868: ret 
      default: throw new Error(`f_4b0850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
