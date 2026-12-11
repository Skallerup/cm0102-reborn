// 0x6b7e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6e9460=4t, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b7e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b7e50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b7e50:
        R.push(0xffffffff); // 6b7e50: push -1
        R.push(0x95d30c); // 6b7e52: push 0x95d30c
        R.eax = (0) | 0; // 6b7e57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6b7e5d: push eax
        /* fs */ // 6b7e5e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 6b7e65: push ecx
        R.push((R.esi >>> 0)); // 6b7e66: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6b7e67: mov esi, ecx
        R.push(0x6ebd60); // 6b7e69: push 0x6ebd60
        R.push(0x6eada0); // 6b7e6e: push 0x6eada0
        R.push(0x28); // 6b7e73: push 0x28
        R.eax = (((R.esi + 0x4796) | 0)) | 0; // 6b7e75: lea eax, [esi + 0x4796]
        R.push(0x1be); // 6b7e7b: push 0x1be
        R.push((R.eax >>> 0)); // 6b7e80: push eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6b7e81: mov dword ptr [esp + 0x18], esi
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 6b7e85: call 0x9463af
        R.push(0x6dbb10); // 6b7e8a: push 0x6dbb10
        R.push(0x5961c0); // 6b7e8f: push 0x5961c0
        R.push(0x2); // 6b7e94: push 2
        R.ecx = (((R.esi + 0x9032) | 0)) | 0; // 6b7e96: lea ecx, [esi + 0x9032]
        R.push(0xd0); // 6b7e9c: push 0xd0
        R.push((R.ecx >>> 0)); // 6b7ea1: push ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 6b7ea2: mov dword ptr [esp + 0x24], 0
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 6b7eaa: call 0x9463af
        R.push(0x5a53c0); // 6b7eaf: push 0x5a53c0
        R.push(0x5b27c0); // 6b7eb4: push 0x5b27c0
        R.push(0x2); // 6b7eb9: push 2
        R.edx = (((R.esi + 0x91e2) | 0)) | 0; // 6b7ebb: lea edx, [esi + 0x91e2]
        R.push(0x18e3); // 6b7ec1: push 0x18e3
        R.push((R.edx >>> 0)); // 6b7ec6: push edx
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x1); // 6b7ec7: mov byte ptr [esp + 0x24], 1
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 6b7ecc: call 0x9463af
        R.push(0x5a53c0); // 6b7ed1: push 0x5a53c0
        R.push(0x5b27c0); // 6b7ed6: push 0x5b27c0
        R.push(0x2); // 6b7edb: push 2
        R.eax = (((R.esi + 0xc3a8) | 0)) | 0; // 6b7edd: lea eax, [esi + 0xc3a8]
        R.push(0x18e3); // 6b7ee3: push 0x18e3
        R.push((R.eax >>> 0)); // 6b7ee8: push eax
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x2); // 6b7ee9: mov byte ptr [esp + 0x24], 2
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 6b7eee: call 0x9463af
        R.ecx = (((R.esi + 0xf5b2) | 0)) | 0; // 6b7ef3: lea ecx, [esi + 0xf5b2]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x3); // 6b7ef9: mov byte ptr [esp + 0x10], 3
        R.call(0x6e9460, { n: 4, thisEcx: true, calleeClean: false }); // 6b7efe: call 0x6e9460
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6b7f03: mov ecx, dword ptr [esp + 8]
        R.m.w32(((R.esi + 0x478e) | 0) >>> 0, 0x0); // 6b7f07: mov dword ptr [esi + 0x478e], 0
        R.eax = ((R.esi >>> 0)) | 0; // 6b7f11: mov eax, esi
        R.esi = (R.pop()) | 0; // 6b7f13: pop esi
        /* fs */ // 6b7f14: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6b7f1b: add esp, 0x10
        return R.ret(0); // 6b7f1e: ret 
      default: throw new Error(`f_6b7e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
