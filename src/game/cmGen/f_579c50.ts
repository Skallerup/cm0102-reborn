// 0x579c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579c50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x579c50:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 579c50: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 579c54: push edi
        R.ecx = (0xa) | 0; // 579c55: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 579c5a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 579c5d: mov edi, edx
        R.str('rep stosd'); // 579c5f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 579c61: stosw word ptr es:[edi], ax
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x3); // 579c63: mov byte ptr [edx + 5], 3
        R.edi = (R.pop()) | 0; // 579c67: pop edi
        return R.ret(2); // 579c68: ret 8
      default: throw new Error(`f_579c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
