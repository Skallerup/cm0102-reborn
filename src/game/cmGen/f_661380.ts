// 0x661380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6613f0=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_661380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x661380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x661380:
        R.push(0xffffffff); // 661380: push -1
        R.push(0x95c058); // 661382: push 0x95c058
        R.eax = (0) | 0; // 661387: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 66138d: push eax
        /* fs */ // 66138e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 661395: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 661396: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 66139a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 66139e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 66139f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6613a1: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 6613a5: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6613a6: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6613aa: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6613ab: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6613af: push edx
        R.push((R.eax >>> 0)); // 6613b0: push eax
        R.push((R.ecx >>> 0)); // 6613b1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6613b2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6613b4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 6613b8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 6613bd: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6613bf: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96c96c); // 6613c7: mov dword ptr [esi], 0x96c96c
        R.call(0x6613f0, { n: 4, thisEcx: true, calleeClean: false }); // 6613cd: call 0x6613f0
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6613d2: mov ecx, dword ptr [esp + 8]
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, 0x28); // 6613d6: mov byte ptr [esi + 0x14], 0x28
        R.eax = ((R.esi >>> 0)) | 0; // 6613da: mov eax, esi
        R.esi = (R.pop()) | 0; // 6613dc: pop esi
        /* fs */ // 6613dd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6613e4: add esp, 0x10
        return R.ret(5); // 6613e7: ret 0x14
      default: throw new Error(`f_661380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
