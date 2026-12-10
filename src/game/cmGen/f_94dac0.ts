// 0x94dac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94dac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94dac0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94dac0:
        R.push((R.ebx >>> 0)); // 94dac0: push ebx
        R.push((R.esi >>> 0)); // 94dac1: push esi
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 94dac2: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) | (R.eax >>> 0), 32)) | 0; // 94dac6: or eax, eax
        if (!R.zf) { pc = 0x94dae2; continue; } // 94dac8: jne 0x94dae2
        pc = 0x94daca; continue;
      case 0x94daca:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94daca: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 94dace: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94dad2: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 94dad4: div ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 94dad6: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94dad8: mov eax, dword ptr [esp + 0xc]
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 94dadc: div ecx
        R.edx = ((R.ebx >>> 0)) | 0; // 94dade: mov edx, ebx
        pc = 0x94db23; continue; // 94dae0: jmp 0x94db23
      case 0x94dae2:
        R.ecx = ((R.eax >>> 0)) | 0; // 94dae2: mov ecx, eax
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94dae4: mov ebx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 94dae8: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94daec: mov eax, dword ptr [esp + 0xc]
        pc = 0x94daf0; continue;
      case 0x94daf0:
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 94daf0: shr ecx, 1
        { const v = (R.ebx >>> 0); const c = v & 1; R.ebx = (((R.cf ? 0x80000000 : 0) | (v >>> 1))) | 0; R.cf = c === 1; } // 94daf2: rcr ebx, 1
        R.edx = (R.shr((R.edx >>> 0), 0x1, 32)) | 0; // 94daf4: shr edx, 1
        { const v = (R.eax >>> 0); const c = v & 1; R.eax = (((R.cf ? 0x80000000 : 0) | (v >>> 1))) | 0; R.cf = c === 1; } // 94daf6: rcr eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 94daf8: or ecx, ecx
        if (!R.zf) { pc = 0x94daf0; continue; } // 94dafa: jne 0x94daf0
        pc = 0x94dafc; continue;
      case 0x94dafc:
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 94dafc: div ebx
        R.esi = ((R.eax >>> 0)) | 0; // 94dafe: mov esi, eax
        { const p = BigInt(R.eax >>> 0) * BigInt(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 94db00: mul dword ptr [esp + 0x18]
        R.ecx = ((R.eax >>> 0)) | 0; // 94db04: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94db06: mov eax, dword ptr [esp + 0x14]
        { const p = BigInt(R.eax >>> 0) * BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 94db0a: mul esi
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 94db0c: add edx, ecx
        if (R.cf) { pc = 0x94db1e; continue; } // 94db0e: jb 0x94db1e
        pc = 0x94db10; continue;
      case 0x94db10:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 94db10: cmp edx, dword ptr [esp + 0x10]
        if (!R.cBE) { pc = 0x94db1e; continue; } // 94db14: ja 0x94db1e
        pc = 0x94db16; continue;
      case 0x94db16:
        if (R.cf) { pc = 0x94db1f; continue; } // 94db16: jb 0x94db1f
        pc = 0x94db18; continue;
      case 0x94db18:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0xc) | 0) >>> 0), 32); // 94db18: cmp eax, dword ptr [esp + 0xc]
        if (R.cBE) { pc = 0x94db1f; continue; } // 94db1c: jbe 0x94db1f
        pc = 0x94db1e; continue;
      case 0x94db1e:
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 94db1e: dec esi
        pc = 0x94db1f; continue;
      case 0x94db1f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94db1f: xor edx, edx
        R.eax = ((R.esi >>> 0)) | 0; // 94db21: mov eax, esi
        pc = 0x94db23; continue;
      case 0x94db23:
        R.esi = (R.pop()) | 0; // 94db23: pop esi
        R.ebx = (R.pop()) | 0; // 94db24: pop ebx
        return R.ret(4); // 94db25: ret 0x10
      default: throw new Error(`f_94dac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
