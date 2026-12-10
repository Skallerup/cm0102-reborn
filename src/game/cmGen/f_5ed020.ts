// 0x5ed020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ed020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ed020;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ed020:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5ed020: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 5ed024: push edi
        R.ecx = (0xa) | 0; // 5ed025: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5ed02a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 5ed02d: mov edi, edx
        R.str('rep stosd'); // 5ed02f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5ed031: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5ed033: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 5ed037: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ed038: test eax, eax
        if (R.zf) { pc = 0x5ed04f; continue; } // 5ed03a: je 0x5ed04f
        pc = 0x5ed03c; continue;
      case 0x5ed03c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ed03c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf86c) | 0) >>> 0)) | 0; // 5ed03e: mov ecx, dword ptr [0x9cf86c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ed044: cmp eax, ecx
        if (!R.zf) { pc = 0x5ed04f; continue; } // 5ed046: jne 0x5ed04f
        pc = 0x5ed048; continue;
      case 0x5ed048:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x5); // 5ed048: mov byte ptr [edx + 5], 5
        return R.ret(2); // 5ed04c: ret 8
      case 0x5ed04f:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x4); // 5ed04f: mov byte ptr [edx + 5], 4
        return R.ret(2); // 5ed053: ret 8
      default: throw new Error(`f_5ed020: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
