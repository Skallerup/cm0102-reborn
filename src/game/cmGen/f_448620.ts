// 0x448620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448620;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448620:
        R.push(0xffffffff); // 448620: push -1
        R.push(0x95547b); // 448622: push 0x95547b
        R.eax = (0) | 0; // 448627: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 44862d: push eax
        /* fs */ // 44862e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 448635: push ecx
        R.push((R.esi >>> 0)); // 448636: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 448637: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 448639: mov dword ptr [esp + 4], esi
        R.ecx = (((R.esi + 0x14) | 0)) | 0; // 44863d: lea ecx, [esi + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 448640: call 0x54a110
        R.ecx = (((R.esi + 0x20) | 0)) | 0; // 448645: lea ecx, [esi + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 448648: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 4, thisEcx: true, calleeClean: false }); // 448650: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 448655: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 448659: mov eax, esi
        R.esi = (R.pop()) | 0; // 44865b: pop esi
        /* fs */ // 44865c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 448663: add esp, 0x10
        return R.ret(0); // 448666: ret 
      default: throw new Error(`f_448620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
