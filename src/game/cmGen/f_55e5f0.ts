// 0x55e5f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55e5f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55e5f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x55e5f0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 55e5f0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 55e5f4: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 55e5f5: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 55e5f9: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 55e5fc: mov ecx, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 55e5ff: cmp eax, ecx
        if (R.zf) { pc = 0x55e607; continue; } // 55e601: je 0x55e607
        pc = 0x55e603; continue;
      case 0x55e603:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55e603: sub eax, ecx
        R.esi = (R.pop()) | 0; // 55e605: pop esi
        return R.ret(0); // 55e606: ret 
      case 0x55e607:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 55e607: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 55e609: cmp eax, -1
        if (R.zf) { pc = 0x55e619; continue; } // 55e60c: je 0x55e619
        pc = 0x55e60e; continue;
      case 0x55e60e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e60e: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 55e610: cmp ecx, -1
        if (R.zf) { pc = 0x55e619; continue; } // 55e613: je 0x55e619
        pc = 0x55e615; continue;
      case 0x55e615:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55e615: sub eax, ecx
        R.esi = (R.pop()) | 0; // 55e617: pop esi
        return R.ret(0); // 55e618: ret 
      case 0x55e619:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e619: xor eax, eax
        R.esi = (R.pop()) | 0; // 55e61b: pop esi
        return R.ret(0); // 55e61c: ret 
      default: throw new Error(`f_55e5f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
