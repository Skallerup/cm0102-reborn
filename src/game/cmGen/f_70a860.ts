// 0x70a860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6d6f70=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70a860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70a860;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70a860:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 70a860: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 70a864: mov edx, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 70a868: push eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 70a869: mov eax, dword ptr [esp + 0xc]
        R.push(0xffffffff); // 70a86d: push -1
        R.push(0xffffffff); // 70a86f: push -1
        R.push((R.edx >>> 0)); // 70a871: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 70a872: mov edx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 70a876: push -1
        R.push((R.eax >>> 0)); // 70a878: push eax
        R.push((R.edx >>> 0)); // 70a879: push edx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70a87a: call 0x6d6f70
        return R.ret(4); // 70a87f: ret 0x10
      default: throw new Error(`f_70a860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
