// 0x49f390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49f390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49f390;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x49f390:
        R.push(0xffffffff); // 49f390: push -1
        R.push(0x956653); // 49f392: push 0x956653
        R.eax = (0) | 0; // 49f397: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49f39d: push eax
        /* fs */ // 49f39e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 49f3a5: push ecx
        R.push((R.esi >>> 0)); // 49f3a6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 49f3a7: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 49f3a9: mov dword ptr [esp + 4], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f3ad: call 0x54a110
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 49f3b2: lea ecx, [esi + 0x18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 49f3b5: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f3bd: call 0x54a110
        R.ecx = (((R.esi + 0x20) | 0)) | 0; // 49f3c2: lea ecx, [esi + 0x20]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 49f3c5: mov byte ptr [esp + 0x10], 1
        R.call(0x54a110, { n: 4, thisEcx: true, calleeClean: false }); // 49f3ca: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 49f3cf: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 49f3d3: mov eax, esi
        R.esi = (R.pop()) | 0; // 49f3d5: pop esi
        /* fs */ // 49f3d6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 49f3dd: add esp, 0x10
        return R.ret(0); // 49f3e0: ret 
      default: throw new Error(`f_49f390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
