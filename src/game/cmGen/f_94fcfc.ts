// 0x94fcfc – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94fcfc(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94fcfc;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94fcfc:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94fcfc: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 94fd00: push esi
        R.sub((R.eax >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94fd01: cmp eax, dword ptr [0xde43e0]
        R.push((R.edi >>> 0)); // 94fd07: push edi
        if (!R.cf) { pc = 0x94fd5c; continue; } // 94fd08: jae 0x94fd5c
        pc = 0x94fd0a; continue;
      case 0x94fd0a:
        R.ecx = ((R.eax >>> 0)) | 0; // 94fd0a: mov ecx, eax
        R.esi = ((R.eax >>> 0)) | 0; // 94fd0c: mov esi, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 94fd0e: sar ecx, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 94fd11: and esi, 0x1f
        R.edi = (((R.ecx * 4 + 0xde42e0) | 0)) | 0; // 94fd14: lea edi, [ecx*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94fd1b: shl esi, 3
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94fd1e: mov ecx, dword ptr [edi]
        R.sub(R.m.u32(((R.ecx + R.esi) | 0) >>> 0), 0xffffffff, 32); // 94fd20: cmp dword ptr [ecx + esi], -1
        if (!R.zf) { pc = 0x94fd5c; continue; } // 94fd24: jne 0x94fd5c
        pc = 0x94fd26; continue;
      case 0x94fd26:
        R.sub(R.m.u32(((0xad6c44) | 0) >>> 0), 0x1, 32); // 94fd26: cmp dword ptr [0xad6c44], 1
        R.push((R.ebx >>> 0)); // 94fd2d: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94fd2e: mov ebx, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x94fd52; continue; } // 94fd32: jne 0x94fd52
        pc = 0x94fd34; continue;
      case 0x94fd34:
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 94fd34: sub eax, 0
        if (R.zf) { pc = 0x94fd49; continue; } // 94fd37: je 0x94fd49
        pc = 0x94fd39; continue;
      case 0x94fd39:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94fd39: dec eax
        if (R.zf) { pc = 0x94fd44; continue; } // 94fd3a: je 0x94fd44
        pc = 0x94fd3c; continue;
      case 0x94fd3c:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94fd3c: dec eax
        if (!R.zf) { pc = 0x94fd52; continue; } // 94fd3d: jne 0x94fd52
        pc = 0x94fd3f; continue;
      case 0x94fd3f:
        R.push((R.ebx >>> 0)); // 94fd3f: push ebx
        R.push(0xfffffff4); // 94fd40: push -0xc
        pc = 0x94fd4c; continue; // 94fd42: jmp 0x94fd4c
      case 0x94fd44:
        R.push((R.ebx >>> 0)); // 94fd44: push ebx
        R.push(0xfffffff5); // 94fd45: push -0xb
        pc = 0x94fd4c; continue; // 94fd47: jmp 0x94fd4c
      case 0x94fd49:
        R.push((R.ebx >>> 0)); // 94fd49: push ebx
        R.push(0xfffffff6); // 94fd4a: push -0xa
        pc = 0x94fd4c; continue;
      case 0x94fd4c:
        R.api('kernel32.dll!SetStdHandle'); // 94fd4c: call dword ptr [0x967068]
        pc = 0x94fd52; continue;
      case 0x94fd52:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94fd52: mov eax, dword ptr [edi]
        R.m.w32(((R.eax + R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 94fd54: mov dword ptr [eax + esi], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94fd57: xor eax, eax
        R.ebx = (R.pop()) | 0; // 94fd59: pop ebx
        pc = 0x94fd70; continue; // 94fd5a: jmp 0x94fd70
      case 0x94fd5c:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94fd5c: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94fd63: mov dword ptr [0xde2f8c], 9
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94fd6d: or eax, 0xffffffff
        pc = 0x94fd70; continue;
      case 0x94fd70:
        R.edi = (R.pop()) | 0; // 94fd70: pop edi
        R.esi = (R.pop()) | 0; // 94fd71: pop esi
        return R.ret(0); // 94fd72: ret 
      default: throw new Error(`f_94fcfc: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
