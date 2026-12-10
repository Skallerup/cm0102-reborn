// 0x94ed10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94ed10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94ed10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94ed10:
        R.push((R.ebx >>> 0)); // 94ed10: push ebx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94ed11: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) | (R.eax >>> 0), 32)) | 0; // 94ed15: or eax, eax
        if (!R.zf) { pc = 0x94ed31; continue; } // 94ed17: jne 0x94ed31
        pc = 0x94ed19; continue;
      case 0x94ed19:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 94ed19: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94ed1d: mov eax, dword ptr [esp + 0xc]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94ed21: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 94ed23: div ecx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94ed25: mov eax, dword ptr [esp + 8]
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 94ed29: div ecx
        R.eax = ((R.edx >>> 0)) | 0; // 94ed2b: mov eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94ed2d: xor edx, edx
        pc = 0x94ed81; continue; // 94ed2f: jmp 0x94ed81
      case 0x94ed31:
        R.ecx = ((R.eax >>> 0)) | 0; // 94ed31: mov ecx, eax
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 94ed33: mov ebx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94ed37: mov edx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94ed3b: mov eax, dword ptr [esp + 8]
        pc = 0x94ed3f; continue;
      case 0x94ed3f:
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 94ed3f: shr ecx, 1
        { const v = (R.ebx >>> 0); const c = v & 1; R.ebx = (((R.cf ? 0x80000000 : 0) | (v >>> 1))) | 0; R.cf = c === 1; } // 94ed41: rcr ebx, 1
        R.edx = (R.shr((R.edx >>> 0), 0x1, 32)) | 0; // 94ed43: shr edx, 1
        { const v = (R.eax >>> 0); const c = v & 1; R.eax = (((R.cf ? 0x80000000 : 0) | (v >>> 1))) | 0; R.cf = c === 1; } // 94ed45: rcr eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 94ed47: or ecx, ecx
        if (!R.zf) { pc = 0x94ed3f; continue; } // 94ed49: jne 0x94ed3f
        pc = 0x94ed4b; continue;
      case 0x94ed4b:
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 94ed4b: div ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 94ed4d: mov ecx, eax
        { const p = BigInt(R.eax >>> 0) * BigInt(R.m.u32(((R.esp + 0x14) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 94ed4f: mul dword ptr [esp + 0x14]
        { const t = (R.ecx >>> 0); R.ecx = ((R.eax >>> 0)) | 0; R.eax = (t) | 0; } // 94ed53: xchg ecx, eax
        { const p = BigInt(R.eax >>> 0) * BigInt(R.m.u32(((R.esp + 0x10) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 94ed54: mul dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 94ed58: add edx, ecx
        if (R.cf) { pc = 0x94ed6a; continue; } // 94ed5a: jb 0x94ed6a
        pc = 0x94ed5c; continue;
      case 0x94ed5c:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0xc) | 0) >>> 0), 32); // 94ed5c: cmp edx, dword ptr [esp + 0xc]
        if (!R.cBE) { pc = 0x94ed6a; continue; } // 94ed60: ja 0x94ed6a
        pc = 0x94ed62; continue;
      case 0x94ed62:
        if (R.cf) { pc = 0x94ed72; continue; } // 94ed62: jb 0x94ed72
        pc = 0x94ed64; continue;
      case 0x94ed64:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x8) | 0) >>> 0), 32); // 94ed64: cmp eax, dword ptr [esp + 8]
        if (R.cBE) { pc = 0x94ed72; continue; } // 94ed68: jbe 0x94ed72
        pc = 0x94ed6a; continue;
      case 0x94ed6a:
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32)) | 0; // 94ed6a: sub eax, dword ptr [esp + 0x10]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32, R.cf ? 1 : 0)) | 0; // 94ed6e: sbb edx, dword ptr [esp + 0x14]
        pc = 0x94ed72; continue;
      case 0x94ed72:
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x8) | 0) >>> 0), 32)) | 0; // 94ed72: sub eax, dword ptr [esp + 8]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0xc) | 0) >>> 0), 32, R.cf ? 1 : 0)) | 0; // 94ed76: sbb edx, dword ptr [esp + 0xc]
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 94ed7a: neg edx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 94ed7c: neg eax
        R.edx = (R.sub((R.edx >>> 0), 0x0, 32, R.cf ? 1 : 0)) | 0; // 94ed7e: sbb edx, 0
        pc = 0x94ed81; continue;
      case 0x94ed81:
        R.ebx = (R.pop()) | 0; // 94ed81: pop ebx
        return R.ret(4); // 94ed82: ret 0x10
      default: throw new Error(`f_94ed10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
