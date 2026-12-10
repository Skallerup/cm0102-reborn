// 0x54cfe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54cfe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54cfe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54cfe0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54cfe0: mov ecx, dword ptr [esp + 4]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 54cfe4: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 54cfea: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 54cfec: and eax, 0x80000001
        if (!R.sf) { pc = 0x54cff8; continue; } // 54cff1: jns 0x54cff8
        pc = 0x54cff3; continue;
      case 0x54cff3:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54cff3: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 54cff4: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54cff7: inc eax
        pc = 0x54cff8; continue;
      case 0x54cff8:
        R.sub((R.eax >>> 0), 0x1, 32); // 54cff8: cmp eax, 1
        if (R.zf) { pc = 0x54d032; continue; } // 54cffb: je 0x54d032
        pc = 0x54cffd; continue;
      case 0x54cffd:
        R.edx = ((R.ecx >>> 0)) | 0; // 54cffd: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 54cfff: and edx, 0x80000003
        if (!R.sf) { pc = 0x54d00c; continue; } // 54d005: jns 0x54d00c
        pc = 0x54d007; continue;
      case 0x54d007:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54d007: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 54d008: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54d00b: inc edx
        pc = 0x54d00c; continue;
      case 0x54d00c:
        if (!R.zf) { pc = 0x54d032; continue; } // 54d00c: jne 0x54d032
        pc = 0x54d00e; continue;
      case 0x54d00e:
        R.eax = ((R.ecx >>> 0)) | 0; // 54d00e: mov eax, ecx
        R.push((R.esi >>> 0)); // 54d010: push esi
        R.edx = R.eax < 0 ? -1 : 0; // 54d011: cdq 
        R.esi = (0x64) | 0; // 54d012: mov esi, 0x64
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54d017: idiv esi
        R.esi = (R.pop()) | 0; // 54d019: pop esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54d01a: test edx, edx
        if (!R.zf) { pc = 0x54d02c; continue; } // 54d01c: jne 0x54d02c
        pc = 0x54d01e; continue;
      case 0x54d01e:
        R.eax = ((R.ecx >>> 0)) | 0; // 54d01e: mov eax, ecx
        R.ecx = (0x190) | 0; // 54d020: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54d025: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54d026: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54d028: test edx, edx
        if (!R.zf) { pc = 0x54d032; continue; } // 54d02a: jne 0x54d032
        pc = 0x54d02c; continue;
      case 0x54d02c:
        R.eax = (0x1) | 0; // 54d02c: mov eax, 1
        return R.ret(0); // 54d031: ret 
      case 0x54d032:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54d032: xor eax, eax
        return R.ret(0); // 54d034: ret 
      default: throw new Error(`f_54cfe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
