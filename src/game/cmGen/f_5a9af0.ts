// 0x5a9af0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5, 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a9af0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a9af0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a9af0:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 5a9af0: sub esp, 0x64
        R.push((R.esi >>> 0)); // 5a9af3: push esi
        R.push(0x0); // 5a9af4: push 0
        R.esi = ((R.ecx >>> 0)) | 0; // 5a9af6: mov esi, ecx
        R.push(0xae2c90); // 5a9af8: push 0xae2c90
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 5a9afd: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9b02: test eax, eax
        if (!R.zf) { pc = 0x5a9b52; continue; } // 5a9b04: jne 0x5a9b52
        pc = 0x5a9b06; continue;
      case 0x5a9b06:
        R.push((R.edi >>> 0)); // 5a9b06: push edi
        R.edi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5a9b07: mov edi, dword ptr [esp + 0x78]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a9b0b: test edi, edi
        if (R.zf) { pc = 0x5a9b3b; continue; } // 5a9b0d: je 0x5a9b3b
        pc = 0x5a9b0f; continue;
      case 0x5a9b0f:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5a9b0f: mov ecx, dword ptr [esi + 0xa]
        R.push(0x2); // 5a9b12: push 2
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5a9b14: lea eax, [esp + 0xc]
        R.push(0x64); // 5a9b18: push 0x64
        R.push((R.eax >>> 0)); // 5a9b1a: push eax
        R.push((R.ecx >>> 0)); // 5a9b1b: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 5a9b1c: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5a9b21: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5a9b24: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 5a9b28: push edx
        R.push(0x64); // 5a9b29: push 0x64
        R.push(0x64); // 5a9b2b: push 0x64
        R.push(0x987d38); // 5a9b2d: push 0x987d38
        R.push((R.edi >>> 0)); // 5a9b32: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5a9b33: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a9b38: add esp, 0x14
        pc = 0x5a9b3b; continue;
      case 0x5a9b3b:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5a9b3b: mov eax, dword ptr [esp + 0x7c]
        R.edi = (R.pop()) | 0; // 5a9b3f: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9b40: test eax, eax
        if (R.zf) { pc = 0x5a9b49; continue; } // 5a9b42: je 0x5a9b49
        pc = 0x5a9b44; continue;
      case 0x5a9b44:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 5a9b44: mov word ptr [eax], 9
        pc = 0x5a9b49; continue;
      case 0x5a9b49:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9b49: xor eax, eax
        R.esi = (R.pop()) | 0; // 5a9b4b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5a9b4c: add esp, 0x64
        return R.ret(4); // 5a9b4f: ret 0x10
      case 0x5a9b52:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5a9b52: mov eax, dword ptr [esp + 0x6c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9b56: test eax, eax
        if (R.zf) { pc = 0x5a9b89; continue; } // 5a9b58: je 0x5a9b89
        pc = 0x5a9b5a; continue;
      case 0x5a9b5a:
        R.push(0x0); // 5a9b5a: push 0
        R.push(0x0); // 5a9b5c: push 0
        R.push(0x1); // 5a9b5e: push 1
        R.push(0x1); // 5a9b60: push 1
        R.push((R.eax >>> 0)); // 5a9b62: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5a9b63: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a9b68: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9b6b: test eax, eax
        if (!R.zf) { pc = 0x5a9b89; continue; } // 5a9b6d: jne 0x5a9b89
        pc = 0x5a9b6f; continue;
      case 0x5a9b6f:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5a9b6f: mov eax, dword ptr [0xae2c90]
        R.sub(((R.eax >>> 0) & 0xffff), 0x12c, 16); // 5a9b74: cmp ax, 0x12c
        if (!R.cLE) { pc = 0x5a9b80; continue; } // 5a9b78: jg 0x5a9b80
        pc = 0x5a9b7a; continue;
      case 0x5a9b7a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5a, 16); // 5a9b7a: cmp ax, 0x5a
        if (!R.cL) { pc = 0x5a9b89; continue; } // 5a9b7e: jge 0x5a9b89
        pc = 0x5a9b80; continue;
      case 0x5a9b80:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9b80: xor eax, eax
        R.esi = (R.pop()) | 0; // 5a9b82: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5a9b83: add esp, 0x64
        return R.ret(4); // 5a9b86: ret 0x10
      case 0x5a9b89:
        R.eax = (0x1) | 0; // 5a9b89: mov eax, 1
        R.esi = (R.pop()) | 0; // 5a9b8e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5a9b8f: add esp, 0x64
        return R.ret(4); // 5a9b92: ret 0x10
      default: throw new Error(`f_5a9af0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
