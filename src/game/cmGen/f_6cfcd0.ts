// 0x6cfcd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6ea4e0=8tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cfcd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cfcd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cfcd0:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cfcd0: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfcd4: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6cfcd8: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfcd9: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6cfcdd: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfcde: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6cfce2: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfce3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6cfce7: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfce8: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6cfcec: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfced: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6cfcf1: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfcf2: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6cfcf6: push eax
        R.push((R.edx >>> 0)); // 6cfcf7: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0xf5b2, 32)) | 0; // 6cfcf8: add ecx, 0xf5b2
        R.call(0x6ea4e0, { n: 8, thisEcx: true, calleeClean: true }); // 6cfcfe: call 0x6ea4e0
        return R.ret(8); // 6cfd03: ret 0x20
      default: throw new Error(`f_6cfcd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
