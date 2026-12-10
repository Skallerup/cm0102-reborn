// 0x90ba60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90ba60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90ba60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90ba60:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 90ba60: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 90ba64: push edi
        R.ecx = (0xa) | 0; // 90ba65: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 90ba6a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 90ba6d: mov edi, edx
        R.str('rep stosd'); // 90ba6f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 90ba71: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 90ba73: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 90ba77: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90ba78: test eax, eax
        if (R.zf) { pc = 0x90ba8c; continue; } // 90ba7a: je 0x90ba8c
        pc = 0x90ba7c; continue;
      case 0x90ba7c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90ba7c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf690) | 0) >>> 0)) | 0; // 90ba7e: mov ecx, dword ptr [0x9cf690]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90ba84: cmp eax, ecx
        if (R.zf) { pc = 0x90ba8c; continue; } // 90ba86: je 0x90ba8c
        pc = 0x90ba88; continue;
      case 0x90ba88:
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x4); // 90ba88: mov byte ptr [edx + 2], 4
        pc = 0x90ba8c; continue;
      case 0x90ba8c:
        return R.ret(2); // 90ba8c: ret 8
      default: throw new Error(`f_90ba60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
