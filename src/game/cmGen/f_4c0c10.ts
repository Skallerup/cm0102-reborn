// 0x4c0c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94695d=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c0c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c0c10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4c0c10:
        R.push((R.esi >>> 0)); // 4c0c10: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4c0c11: mov esi, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c0c15: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4c0c17: cmp eax, -1
        if (!R.zf) { pc = 0x4c0c20; continue; } // 4c0c1a: jne 0x4c0c20
        pc = 0x4c0c1c; continue;
      case 0x4c0c1c:
        R.eax = (R.logic((R.eax >>> 0) | (R.eax >>> 0), 32)) | 0; // 4c0c1c: or eax, eax
        R.esi = (R.pop()) | 0; // 4c0c1e: pop esi
        return R.ret(0); // 4c0c1f: ret 
      case 0x4c0c20:
        R.push((R.eax >>> 0)); // 4c0c20: push eax
        R.call(0x94695d, { n: 1, thisEcx: false, calleeClean: false }); // 4c0c21: call 0x94695d
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c0c26: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 4c0c29: mov dword ptr [esi], 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c0c2f: xor eax, eax
        R.esi = (R.pop()) | 0; // 4c0c31: pop esi
        return R.ret(0); // 4c0c32: ret 
      default: throw new Error(`f_4c0c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
