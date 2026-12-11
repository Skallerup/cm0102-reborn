// 0x6cfc60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6e9820=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cfc60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cfc60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cfc60:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cfc60: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfc64: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6cfc68: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfc69: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6cfc6d: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfc6e: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6cfc72: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfc73: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6cfc77: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfc78: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6cfc7c: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cfc7d: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6cfc81: push edx
        R.push((R.eax >>> 0)); // 6cfc82: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0xf5b2, 32)) | 0; // 6cfc83: add ecx, 0xf5b2
        R.call(0x6e9820, { n: 7, thisEcx: true, calleeClean: true }); // 6cfc89: call 0x6e9820
        return R.ret(7); // 6cfc8e: ret 0x1c
      default: throw new Error(`f_6cfc60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
