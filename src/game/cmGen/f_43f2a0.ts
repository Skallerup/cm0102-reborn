// 0x43f2a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_43f2a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x43f2a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x43f2a0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 43f2a0: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 43f2a4: push edi
        R.ecx = (0xa) | 0; // 43f2a5: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 43f2aa: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 43f2ad: mov edi, edx
        R.str('rep stosd'); // 43f2af: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 43f2b1: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 43f2b3: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 43f2b7: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 43f2b8: test eax, eax
        if (R.zf) { pc = 0x43f2cc; continue; } // 43f2ba: je 0x43f2cc
        pc = 0x43f2bc; continue;
      case 0x43f2bc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 43f2bc: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 43f2be: mov ecx, dword ptr [0x9cf684]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 43f2c4: cmp eax, ecx
        if (R.zf) { pc = 0x43f2cc; continue; } // 43f2c6: je 0x43f2cc
        pc = 0x43f2c8; continue;
      case 0x43f2c8:
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x2); // 43f2c8: mov byte ptr [edx + 2], 2
        pc = 0x43f2cc; continue;
      case 0x43f2cc:
        return R.ret(2); // 43f2cc: ret 8
      default: throw new Error(`f_43f2a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
