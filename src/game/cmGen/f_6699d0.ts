// 0x6699d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6699d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6699d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6699d0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6699d0: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6699d4: push ebx
        R.ecx = (0xb63d60) | 0; // 6699d5: mov ecx, 0xb63d60
        pc = 0x6699da; continue;
      case 0x6699da:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6699da: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6699dc: test eax, eax
        if (R.zf) { pc = 0x6699ef; continue; } // 6699de: je 0x6699ef
        pc = 0x6699e0; continue;
      case 0x6699e0:
        R.sub(R.m.u32(((R.eax + 0x71) | 0) >>> 0), (R.edx >>> 0), 32); // 6699e0: cmp dword ptr [eax + 0x71], edx
        if (!R.zf) { pc = 0x6699ef; continue; } // 6699e3: jne 0x6699ef
        pc = 0x6699e5; continue;
      case 0x6699e5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6699e5: mov bl, byte ptr [eax + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6699eb: test bl, bl
        if (!R.zf) { pc = 0x6699fe; continue; } // 6699ed: jne 0x6699fe
        pc = 0x6699ef; continue;
      case 0x6699ef:
        R.ecx = (R.add((R.ecx >>> 0), 0x48, 32)) | 0; // 6699ef: add ecx, 0x48
        R.sub((R.ecx >>> 0), 0xb64738, 32); // 6699f2: cmp ecx, 0xb64738
        if (R.cL) { pc = 0x6699da; continue; } // 6699f8: jl 0x6699da
        pc = 0x6699fa; continue;
      case 0x6699fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6699fa: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6699fc: pop ebx
        return R.ret(0); // 6699fd: ret 
      case 0x6699fe:
        R.eax = (0x1) | 0; // 6699fe: mov eax, 1
        R.ebx = (R.pop()) | 0; // 669a03: pop ebx
        return R.ret(0); // 669a04: ret 
      default: throw new Error(`f_6699d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
