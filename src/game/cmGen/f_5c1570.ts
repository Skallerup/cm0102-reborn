// 0x5c1570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c15e0=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c1570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c1570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c1570:
        R.push(0xffffffff); // 5c1570: push -1
        R.push(0x959cb8); // 5c1572: push 0x959cb8
        R.eax = (0) | 0; // 5c1577: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c157d: push eax
        /* fs */ // 5c157e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 5c1585: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c1586: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c158a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 5c158e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c158f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c1591: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 5c1595: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c1596: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5c159a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c159b: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5c159f: push edx
        R.push((R.eax >>> 0)); // 5c15a0: push eax
        R.push((R.ecx >>> 0)); // 5c15a1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c15a2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c15a4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 5c15a8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 5c15ad: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5c15af: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ae48); // 5c15b7: mov dword ptr [esi], 0x96ae48
        R.call(0x5c15e0, { n: 4, thisEcx: true, calleeClean: false }); // 5c15bd: call 0x5c15e0
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c15c2: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 5c15c6: mov eax, esi
        R.esi = (R.pop()) | 0; // 5c15c8: pop esi
        /* fs */ // 5c15c9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c15d0: add esp, 0x10
        return R.ret(5); // 5c15d3: ret 0x14
      default: throw new Error(`f_5c1570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
