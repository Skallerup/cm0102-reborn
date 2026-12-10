// 0x5832c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5832c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5832c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5832c0:
        R.push((R.edi >>> 0)); // 5832c0: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5832c1: mov edi, dword ptr [esp + 0xc]
        R.ecx = (0xa) | 0; // 5832c5: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5832ca: or eax, 0xffffffff
        R.str('rep stosd'); // 5832cd: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5832cf: stosw word ptr es:[edi], ax
        R.edi = (R.pop()) | 0; // 5832d1: pop edi
        return R.ret(2); // 5832d2: ret 8
      default: throw new Error(`f_5832c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
