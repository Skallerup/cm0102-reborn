// 0x5eceb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5ecf20=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5eceb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5eceb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5eceb0:
        R.push(0xffffffff); // 5eceb0: push -1
        R.push(0x95ab78); // 5eceb2: push 0x95ab78
        R.eax = (0) | 0; // 5eceb7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ecebd: push eax
        /* fs */ // 5ecebe: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 5ecec5: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ecec6: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ececa: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 5ecece: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ececf: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5eced1: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 5eced5: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5eced6: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5eceda: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ecedb: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5ecedf: push edx
        R.push((R.eax >>> 0)); // 5ecee0: push eax
        R.push((R.ecx >>> 0)); // 5ecee1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5ecee2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5ecee4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 5ecee8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 5eceed: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5eceef: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96b784); // 5ecef7: mov dword ptr [esi], 0x96b784
        R.call(0x5ecf20, { n: 4, thisEcx: true, calleeClean: false }); // 5ecefd: call 0x5ecf20
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5ecf02: mov ecx, dword ptr [esp + 8]
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, 0x6); // 5ecf06: mov byte ptr [esi + 0x14], 6
        R.eax = ((R.esi >>> 0)) | 0; // 5ecf0a: mov eax, esi
        R.esi = (R.pop()) | 0; // 5ecf0c: pop esi
        /* fs */ // 5ecf0d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ecf14: add esp, 0x10
        return R.ret(5); // 5ecf17: ret 0x14
      default: throw new Error(`f_5eceb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
