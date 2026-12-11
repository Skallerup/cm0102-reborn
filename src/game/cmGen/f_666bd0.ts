// 0x666bd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 666c40=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_666bd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x666bd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x666bd0:
        R.push(0xffffffff); // 666bd0: push -1
        R.push(0x95c308); // 666bd2: push 0x95c308
        R.eax = (0) | 0; // 666bd7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 666bdd: push eax
        /* fs */ // 666bde: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 666be5: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 666be6: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 666bea: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 666bee: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 666bef: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 666bf1: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 666bf5: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 666bf6: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 666bfa: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 666bfb: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 666bff: push edx
        R.push((R.eax >>> 0)); // 666c00: push eax
        R.push((R.ecx >>> 0)); // 666c01: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 666c02: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 666c04: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 666c08: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 666c0d: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 666c0f: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ccfc); // 666c17: mov dword ptr [esi], 0x96ccfc
        R.call(0x666c40, { n: 4, thisEcx: true, calleeClean: false }); // 666c1d: call 0x666c40
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 666c22: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 666c26: mov eax, esi
        R.esi = (R.pop()) | 0; // 666c28: pop esi
        /* fs */ // 666c29: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 666c30: add esp, 0x10
        return R.ret(5); // 666c33: ret 0x14
      default: throw new Error(`f_666bd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
