// 0x7d3d80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7d3df0=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7d3d80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7d3d80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7d3d80:
        R.push(0xffffffff); // 7d3d80: push -1
        R.push(0x95fc58); // 7d3d82: push 0x95fc58
        R.eax = (0) | 0; // 7d3d87: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7d3d8d: push eax
        /* fs */ // 7d3d8e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 7d3d95: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7d3d96: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7d3d9a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 7d3d9e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7d3d9f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7d3da1: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 7d3da5: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7d3da6: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7d3daa: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7d3dab: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 7d3daf: push edx
        R.push((R.eax >>> 0)); // 7d3db0: push eax
        R.push((R.ecx >>> 0)); // 7d3db1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7d3db2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7d3db4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 7d3db8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 7d3dbd: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 7d3dbf: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96e9c0); // 7d3dc7: mov dword ptr [esi], 0x96e9c0
        R.call(0x7d3df0, { n: 4, thisEcx: true, calleeClean: false }); // 7d3dcd: call 0x7d3df0
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7d3dd2: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 7d3dd6: mov eax, esi
        R.esi = (R.pop()) | 0; // 7d3dd8: pop esi
        /* fs */ // 7d3dd9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7d3de0: add esp, 0x10
        return R.ret(5); // 7d3de3: ret 0x14
      default: throw new Error(`f_7d3d80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
