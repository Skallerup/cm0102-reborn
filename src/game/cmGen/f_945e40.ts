// 0x945e40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945e40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945e40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945e40:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 945e40: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 945e44: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 945e48: or ecx, eax
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 945e4a: mov ecx, dword ptr [esp + 0xc]
        if (!R.zf) { pc = 0x945e59; continue; } // 945e4e: jne 0x945e59
        pc = 0x945e50; continue;
      case 0x945e50:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 945e50: mov eax, dword ptr [esp + 4]
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 945e54: mul ecx
        return R.ret(4); // 945e56: ret 0x10
      case 0x945e59:
        R.push((R.ebx >>> 0)); // 945e59: push ebx
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 945e5a: mul ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 945e5c: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 945e5e: mov eax, dword ptr [esp + 8]
        { const p = BigInt(R.eax >>> 0) * BigInt(R.m.u32(((R.esp + 0x14) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 945e62: mul dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 945e66: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 945e68: mov eax, dword ptr [esp + 8]
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 945e6c: mul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 945e6e: add edx, ebx
        R.ebx = (R.pop()) | 0; // 945e70: pop ebx
        return R.ret(4); // 945e71: ret 0x10
      default: throw new Error(`f_945e40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
