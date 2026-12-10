// 0x453cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453cf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x453cf0:
        R.push(0xffffffff); // 453cf0: push -1
        R.push(0x9557a3); // 453cf2: push 0x9557a3
        R.eax = (0) | 0; // 453cf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 453cfd: push eax
        /* fs */ // 453cfe: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 453d05: push ecx
        R.push((R.esi >>> 0)); // 453d06: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 453d07: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 453d09: mov dword ptr [esp + 4], esi
        R.ecx = (R.m.u32(((R.esi + 0x26) | 0) >>> 0)) | 0; // 453d0d: mov ecx, dword ptr [esi + 0x26]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 453d10: mov dword ptr [esp + 0x10], 1
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 453d18: test ecx, ecx
        if (R.zf) { pc = 0x453d22; continue; } // 453d1a: je 0x453d22
        pc = 0x453d1c; continue;
      case 0x453d1c:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 453d1c: mov eax, dword ptr [ecx]
        R.push(0x1); // 453d1e: push 1
        R.callInd(R.m.u32(((R.eax) | 0) >>> 0)); // 453d20: call dword ptr [eax]
        pc = 0x453d22; continue;
      case 0x453d22:
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 453d22: lea ecx, [esi + 0x18]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 453d25: mov byte ptr [esp + 0x10], 0
        R.call(0x68d040, { n: 4, thisEcx: true, calleeClean: false }); // 453d2a: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 453d2f: mov ecx, dword ptr [esp + 8]
        R.esi = (R.pop()) | 0; // 453d33: pop esi
        /* fs */ // 453d34: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 453d3b: add esp, 0x10
        return R.ret(0); // 453d3e: ret 
      default: throw new Error(`f_453cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
