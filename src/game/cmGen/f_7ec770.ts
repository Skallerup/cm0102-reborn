// 0x7ec770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7ec7e0=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ec770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ec770;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ec770:
        R.push(0xffffffff); // 7ec770: push -1
        R.push(0x960a88); // 7ec772: push 0x960a88
        R.eax = (0) | 0; // 7ec777: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7ec77d: push eax
        /* fs */ // 7ec77e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 7ec785: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7ec786: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7ec78a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 7ec78e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7ec78f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7ec791: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 7ec795: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ec796: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7ec79a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ec79b: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 7ec79f: push edx
        R.push((R.eax >>> 0)); // 7ec7a0: push eax
        R.push((R.ecx >>> 0)); // 7ec7a1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7ec7a2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7ec7a4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 7ec7a8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 7ec7ad: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 7ec7af: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96f340); // 7ec7b7: mov dword ptr [esi], 0x96f340
        R.call(0x7ec7e0, { n: 4, thisEcx: true, calleeClean: false }); // 7ec7bd: call 0x7ec7e0
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7ec7c2: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 7ec7c6: mov eax, esi
        R.esi = (R.pop()) | 0; // 7ec7c8: pop esi
        /* fs */ // 7ec7c9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7ec7d0: add esp, 0x10
        return R.ret(5); // 7ec7d3: ret 0x14
      default: throw new Error(`f_7ec770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
