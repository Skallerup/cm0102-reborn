// 0x49f3f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49f3f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49f3f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x49f3f0:
        R.push(0xffffffff); // 49f3f0: push -1
        R.push(0x956673); // 49f3f2: push 0x956673
        R.eax = (0) | 0; // 49f3f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49f3fd: push eax
        /* fs */ // 49f3fe: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 49f405: push ecx
        R.push((R.esi >>> 0)); // 49f406: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 49f407: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 49f409: mov dword ptr [esp + 4], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f40d: call 0x54a110
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 49f412: lea ecx, [esi + 0x18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 49f415: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f41d: call 0x54a110
        R.ecx = (((R.esi + 0x20) | 0)) | 0; // 49f422: lea ecx, [esi + 0x20]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 49f425: mov byte ptr [esp + 0x10], 1
        R.call(0x54a110, { n: 4, thisEcx: true, calleeClean: false }); // 49f42a: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 49f42f: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 49f433: mov eax, esi
        R.esi = (R.pop()) | 0; // 49f435: pop esi
        /* fs */ // 49f436: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 49f43d: add esp, 0x10
        return R.ret(0); // 49f440: ret 
      default: throw new Error(`f_49f3f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
