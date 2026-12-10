// 0x40aa10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40aa10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40aa10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x40aa10:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 40aa10: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 40aa14: push edi
        R.ecx = (0xa) | 0; // 40aa15: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 40aa1a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 40aa1d: mov edi, edx
        R.str('rep stosd'); // 40aa1f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 40aa21: stosw word ptr es:[edi], ax
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x4); // 40aa23: mov byte ptr [edx + 2], 4
        R.edi = (R.pop()) | 0; // 40aa27: pop edi
        return R.ret(2); // 40aa28: ret 8
      default: throw new Error(`f_40aa10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
