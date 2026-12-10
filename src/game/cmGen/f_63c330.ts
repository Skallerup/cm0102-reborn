// 0x63c330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_63c330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x63c330;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x63c330:
        R.push((R.edi >>> 0)); // 63c330: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 63c331: mov edi, dword ptr [esp + 0xc]
        R.ecx = (0xa) | 0; // 63c335: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 63c33a: or eax, 0xffffffff
        R.str('rep stosd'); // 63c33d: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 63c33f: stosw word ptr es:[edi], ax
        R.edi = (R.pop()) | 0; // 63c341: pop edi
        return R.ret(2); // 63c342: ret 8
      default: throw new Error(`f_63c330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
