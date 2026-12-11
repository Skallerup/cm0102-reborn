// 0x4485d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4485d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4485d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4485d0:
        R.push(0xffffffff); // 4485d0: push -1
        R.push(0x95545b); // 4485d2: push 0x95545b
        R.eax = (0) | 0; // 4485d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4485dd: push eax
        /* fs */ // 4485de: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 4485e5: push ecx
        R.push((R.esi >>> 0)); // 4485e6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4485e7: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 4485e9: mov dword ptr [esp + 4], esi
        R.ecx = (((R.esi + 0x14) | 0)) | 0; // 4485ed: lea ecx, [esi + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4485f0: call 0x54a110
        R.ecx = (((R.esi + 0x20) | 0)) | 0; // 4485f5: lea ecx, [esi + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 4485f8: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 4, thisEcx: true, calleeClean: false }); // 448600: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 448605: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 448609: mov eax, esi
        R.esi = (R.pop()) | 0; // 44860b: pop esi
        /* fs */ // 44860c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 448613: add esp, 0x10
        return R.ret(0); // 448616: ret 
      default: throw new Error(`f_4485d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
