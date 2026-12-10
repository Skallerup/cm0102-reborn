// 0x5e49f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e49f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e49f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e49f0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e49f0: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e49f5: test eax, eax
        if (!R.zf) { pc = 0x5e4a57; continue; } // 5e49f7: jne 0x5e4a57
        pc = 0x5e49f9; continue;
      case 0x5e49f9:
        R.push((R.esi >>> 0)); // 5e49f9: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e49fa: mov esi, dword ptr [esp + 0x18]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e49fe: test esi, esi
        R.push((R.edi >>> 0)); // 5e4a00: push edi
        if (!R.zf) { pc = 0x5e4a08; continue; } // 5e4a01: jne 0x5e4a08
        pc = 0x5e4a03; continue;
      case 0x5e4a03:
        R.esi = (0xae3158) | 0; // 5e4a03: mov esi, 0xae3158
        pc = 0x5e4a08; continue;
      case 0x5e4a08:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e4a08: mov ecx, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5e4a0c: mov edx, dword ptr [esi + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e4a0f: and ecx, 0xffff
        R.eax = ((R.edx >>> 0)) | 0; // 5e4a15: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e4a17: and eax, ecx
        R.edi = (((R.edx + 0x1) | 0)) | 0; // 5e4a19: lea edi, [edx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e4a1c: shl eax, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e4a1f: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e4a21: div edi
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e4a23: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e4a27: mov byte ptr [edx], al
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5e4a29: mov edx, dword ptr [esi + 0x14]
        R.eax = ((R.edx >>> 0)) | 0; // 5e4a2c: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e4a2e: and eax, ecx
        R.edi = (((R.edx + 0x1) | 0)) | 0; // 5e4a30: lea edi, [edx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e4a33: shl eax, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e4a36: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e4a38: div edi
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e4a3a: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 5e4a3e: pop edi
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e4a3f: mov byte ptr [edx], al
        R.esi = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5e4a41: mov esi, dword ptr [esi + 0x18]
        R.eax = ((R.esi >>> 0)) | 0; // 5e4a44: mov eax, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e4a46: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e4a48: and eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e4a4a: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e4a4e: shl eax, 8
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e4a51: inc esi
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e4a52: div esi
        R.esi = (R.pop()) | 0; // 5e4a54: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e4a55: mov byte ptr [ecx], al
        pc = 0x5e4a57; continue;
      case 0x5e4a57:
        return R.ret(0); // 5e4a57: ret 
      default: throw new Error(`f_5e49f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
