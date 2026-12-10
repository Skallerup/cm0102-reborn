// 0x794740 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_794740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x794740;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x794740:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 794740: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 794744: push edi
        R.ecx = (0xa) | 0; // 794745: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 79474a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 79474d: mov edi, edx
        R.str('rep stosd'); // 79474f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 794751: stosw word ptr es:[edi], ax
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x2); // 794753: mov byte ptr [edx + 5], 2
        R.edi = (R.pop()) | 0; // 794757: pop edi
        return R.ret(2); // 794758: ret 8
      default: throw new Error(`f_794740: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
