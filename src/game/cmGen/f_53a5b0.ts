// 0x53a5b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53a5b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53a5b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53a5b0:
        R.eax = (R.m.u32(((0x9b59b4) | 0) >>> 0)) | 0; // 53a5b0: mov eax, dword ptr [0x9b59b4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 53a5b5: cmp eax, -1
        R.push((R.esi >>> 0)); // 53a5b8: push esi
        if (!R.zf) { pc = 0x53a5f1; continue; } // 53a5b9: jne 0x53a5f1
        pc = 0x53a5bb; continue;
      case 0x53a5bb:
        R.edx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 53a5bb: mov edx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53a5c1: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53a5c3: test edx, edx
        if (R.cLE) { pc = 0x53a5e8; continue; } // 53a5c5: jle 0x53a5e8
        pc = 0x53a5c7; continue;
      case 0x53a5c7:
        R.esi = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 53a5c7: mov esi, dword ptr [0xae23f8]
        R.ecx = ((R.esi >>> 0)) | 0; // 53a5cd: mov ecx, esi
        pc = 0x53a5cf; continue;
      case 0x53a5cf:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 53a5cf: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x53a5de; continue; } // 53a5d2: je 0x53a5de
        pc = 0x53a5d4; continue;
      case 0x53a5d4:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53a5d4: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 53a5d5: add ecx, 0x3c
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 53a5d8: cmp eax, edx
        if (R.cL) { pc = 0x53a5cf; continue; } // 53a5da: jl 0x53a5cf
        pc = 0x53a5dc; continue;
      case 0x53a5dc:
        pc = 0x53a5e8; continue; // 53a5dc: jmp 0x53a5e8
      case 0x53a5de:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 53a5de: cmp eax, -1
        R.m.w32(((0x9b59b4) | 0) >>> 0, (R.eax >>> 0)); // 53a5e1: mov dword ptr [0x9b59b4], eax
        if (!R.zf) { pc = 0x53a602; continue; } // 53a5e6: jne 0x53a602
        pc = 0x53a5e8; continue;
      case 0x53a5e8:
        R.push((R.edx >>> 0)); // 53a5e8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53a5e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53a5ee: add esp, 4
        pc = 0x53a5f1; continue;
      case 0x53a5f1:
        R.ecx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 53a5f1: mov ecx, dword ptr [0xae23f8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a5f7: lea eax, [eax + eax*2]
        R.esi = (R.pop()) | 0; // 53a5fa: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53a5fb: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 53a5fe: lea eax, [ecx + eax*4]
        return R.ret(0); // 53a601: ret 
      case 0x53a602:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a602: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 53a605: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 53a608: lea eax, [esi + edx*4]
        R.esi = (R.pop()) | 0; // 53a60b: pop esi
        return R.ret(0); // 53a60c: ret 
      default: throw new Error(`f_53a5b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
