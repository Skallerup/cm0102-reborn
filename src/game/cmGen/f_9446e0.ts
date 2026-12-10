// 0x9446e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9446e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9446e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9446e0:
        R.push((R.ebx >>> 0)); // 9446e0: push ebx
        R.push((R.esi >>> 0)); // 9446e1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9446e2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 9446e6: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9446e7: test esi, esi
        if (!R.cL) { pc = 0x9446ff; continue; } // 9446e9: jge 0x9446ff
        pc = 0x9446eb; continue;
      case 0x9446eb:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9446eb: mov edx, dword ptr [esp + 0x14]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 9446ef: or ebx, 0xffffffff
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 9446f2: neg esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9446f4: test edx, edx
        if (!R.cL) { pc = 0x944711; continue; } // 9446f6: jge 0x944711
        pc = 0x9446f8; continue;
      case 0x9446f8:
        R.ebx = (0x1) | 0; // 9446f8: mov ebx, 1
        pc = 0x94470f; continue; // 9446fd: jmp 0x94470f
      case 0x9446ff:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9446ff: mov edx, dword ptr [esp + 0x14]
        R.ebx = (0x1) | 0; // 944703: mov ebx, 1
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 944708: test edx, edx
        if (!R.cL) { pc = 0x944711; continue; } // 94470a: jge 0x944711
        pc = 0x94470c; continue;
      case 0x94470c:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 94470c: or ebx, 0xffffffff
        pc = 0x94470f; continue;
      case 0x94470f:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 94470f: neg edx
        pc = 0x944711; continue;
      case 0x944711:
        R.eax = ((R.edx >>> 0)) | 0; // 944711: mov eax, edx
        R.ecx = ((R.esi >>> 0)) | 0; // 944713: mov ecx, esi
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 944715: sar eax, 0x10
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 944718: and esi, 0xffff
        R.edi = ((R.eax >>> 0)) | 0; // 94471e: mov edi, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x10, 32)) | 0; // 944720: sar ecx, 0x10
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 944723: and edx, 0xffff
        R.eax = ((R.esi >>> 0)) | 0; // 944729: mov eax, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 94472b: and ecx, 0xffff
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 944731: imul eax, edx
        R.edi = (R.logic((R.edi >>> 0) & 0xffff, 32)) | 0; // 944734: and edi, 0xffff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 94473a: imul edx, ecx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 94473d: imul esi, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 944740: imul ecx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x10, 32)) | 0; // 944743: shr eax, 0x10
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 944746: add eax, edx
        R.edi = (R.pop()) | 0; // 944748: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 944749: add eax, esi
        R.esi = (R.pop()) | 0; // 94474b: pop esi
        R.ecx = (R.shl((R.ecx >>> 0), 0x10, 32)) | 0; // 94474c: shl ecx, 0x10
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94474f: add eax, ecx
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 944751: imul eax, ebx
        R.ebx = (R.pop()) | 0; // 944754: pop ebx
        return R.ret(0); // 944755: ret 
      default: throw new Error(`f_9446e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
