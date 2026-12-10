// 0x66e750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66e750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66e750;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x66e750:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 66e750: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 66e754: push edi
        R.ecx = (0xa) | 0; // 66e755: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 66e75a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 66e75d: mov edi, edx
        R.str('rep stosd'); // 66e75f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 66e761: stosw word ptr es:[edi], ax
        R.m.w8(((R.edx) | 0) >>> 0, 0x3); // 66e763: mov byte ptr [edx], 3
        R.edi = (R.pop()) | 0; // 66e766: pop edi
        return R.ret(2); // 66e767: ret 8
      default: throw new Error(`f_66e750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
