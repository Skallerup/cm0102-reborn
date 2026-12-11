// 0x6cfd10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6e9630=6tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cfd10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cfd10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cfd10:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfd10: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cfd14: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6cfd18: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cfd19: mov eax, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 6cfd1d: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cfd1e: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6cfd22: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cfd23: mov eax, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 6cfd27: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cfd28: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6cfd2c: push eax
        R.push((R.edx >>> 0)); // 6cfd2d: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0xf5b2, 32)) | 0; // 6cfd2e: add ecx, 0xf5b2
        R.call(0x6e9630, { n: 6, thisEcx: true, calleeClean: true }); // 6cfd34: call 0x6e9630
        return R.ret(6); // 6cfd39: ret 0x18
      default: throw new Error(`f_6cfd10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
