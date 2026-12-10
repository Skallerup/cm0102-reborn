// 0x7cd960 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7cd960(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7cd960;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7cd960:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7cd960: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 7cd964: push edi
        R.ecx = (0xa) | 0; // 7cd965: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7cd96a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 7cd96d: mov edi, edx
        R.str('rep stosd'); // 7cd96f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7cd971: stosw word ptr es:[edi], ax
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x5); // 7cd973: mov byte ptr [edx + 2], 5
        R.edi = (R.pop()) | 0; // 7cd977: pop edi
        return R.ret(2); // 7cd978: ret 8
      default: throw new Error(`f_7cd960: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
