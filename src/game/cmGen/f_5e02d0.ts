// 0x5e02d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e02d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e02d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e02d0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e02d0: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 5e02d4: push edi
        R.ecx = (0xa) | 0; // 5e02d5: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5e02da: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 5e02dd: mov edi, edx
        R.str('rep stosd'); // 5e02df: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5e02e1: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e02e3: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 5e02e7: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e02e8: test eax, eax
        if (R.zf) { pc = 0x5e02ff; continue; } // 5e02ea: je 0x5e02ff
        pc = 0x5e02ec; continue;
      case 0x5e02ec:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e02ec: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf714) | 0) >>> 0)) | 0; // 5e02ee: mov ecx, dword ptr [0x9cf714]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e02f4: cmp eax, ecx
        if (!R.zf) { pc = 0x5e02ff; continue; } // 5e02f6: jne 0x5e02ff
        pc = 0x5e02f8; continue;
      case 0x5e02f8:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x3); // 5e02f8: mov byte ptr [edx + 5], 3
        return R.ret(2); // 5e02fc: ret 8
      case 0x5e02ff:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x5); // 5e02ff: mov byte ptr [edx + 5], 5
        return R.ret(2); // 5e0303: ret 8
      default: throw new Error(`f_5e02d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
