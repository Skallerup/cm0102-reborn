// 0x424f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_424f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x424f80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x424f80:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 424f80: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 424f84: push edi
        R.ecx = (0xa) | 0; // 424f85: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 424f8a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 424f8d: mov edi, edx
        R.str('rep stosd'); // 424f8f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 424f91: stosw word ptr es:[edi], ax
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, 0x15); // 424f93: mov byte ptr [edx + 6], 0x15
        R.m.w8(((R.edx + 0x8) | 0) >>> 0, 0x2); // 424f97: mov byte ptr [edx + 8], 2
        R.edi = (R.pop()) | 0; // 424f9b: pop edi
        return R.ret(2); // 424f9c: ret 8
      default: throw new Error(`f_424f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
