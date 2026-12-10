// 0x7ec950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ec950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ec950;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ec950:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7ec950: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 7ec954: push edi
        R.ecx = (0xa) | 0; // 7ec955: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7ec95a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 7ec95d: mov edi, edx
        R.str('rep stosd'); // 7ec95f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7ec961: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7ec963: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 7ec967: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ec968: test eax, eax
        if (R.zf) { pc = 0x7ec97c; continue; } // 7ec96a: je 0x7ec97c
        pc = 0x7ec96c; continue;
      case 0x7ec96c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ec96c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf92c) | 0) >>> 0)) | 0; // 7ec96e: mov ecx, dword ptr [0x9cf92c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7ec974: cmp eax, ecx
        if (!R.zf) { pc = 0x7ec97c; continue; } // 7ec976: jne 0x7ec97c
        pc = 0x7ec978; continue;
      case 0x7ec978:
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x3); // 7ec978: mov byte ptr [edx + 2], 3
        pc = 0x7ec97c; continue;
      case 0x7ec97c:
        return R.ret(2); // 7ec97c: ret 8
      default: throw new Error(`f_7ec950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
