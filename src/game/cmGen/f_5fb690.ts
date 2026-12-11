// 0x5fb690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 487810=4t, 85e410=0t, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fb690:
        R.push(0xffffffff); // 5fb690: push -1
        R.push(0x95aff4); // 5fb692: push 0x95aff4
        R.eax = (0) | 0; // 5fb697: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5fb69d: push eax
        /* fs */ // 5fb69e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 5fb6a5: push ecx
        R.push((R.esi >>> 0)); // 5fb6a6: push esi
        R.push(0x5a53c0); // 5fb6a7: push 0x5a53c0
        R.push(0x5fb720); // 5fb6ac: push 0x5fb720
        R.esi = ((R.ecx >>> 0)) | 0; // 5fb6b1: mov esi, ecx
        R.push(0x5); // 5fb6b3: push 5
        R.push(0x1ecd); // 5fb6b5: push 0x1ecd
        R.push((R.esi >>> 0)); // 5fb6ba: push esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5fb6bb: mov dword ptr [esp + 0x18], esi
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 5fb6bf: call 0x9463af
        R.ecx = (((R.esi + 0x9a09) | 0)) | 0; // 5fb6c4: lea ecx, [esi + 0x9a09]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5fb6ca: mov dword ptr [esp + 0x10], 0
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 5fb6d2: call 0x85e410
        R.ecx = (((R.esi + 0xa6d4) | 0)) | 0; // 5fb6d7: lea ecx, [esi + 0xa6d4]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5fb6dd: mov byte ptr [esp + 0x10], 1
        R.call(0x487810, { n: 4, thisEcx: true, calleeClean: false }); // 5fb6e2: call 0x487810
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5fb6e7: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 5fb6eb: mov eax, esi
        R.esi = (R.pop()) | 0; // 5fb6ed: pop esi
        /* fs */ // 5fb6ee: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5fb6f5: add esp, 0x10
        return R.ret(0); // 5fb6f8: ret 
      default: throw new Error(`f_5fb690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
