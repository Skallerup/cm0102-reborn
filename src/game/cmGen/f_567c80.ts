// 0x567c80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567c80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567c80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567c80:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567c80: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567c83: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567c89: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567c8a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 567c8d: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567c90: cmp edx, esi
        R.esi = (R.pop()) | 0; // 567c92: pop esi
        if (R.cBE) { pc = 0x567d01; continue; } // 567c93: jbe 0x567d01
        pc = 0x567c95; continue;
      case 0x567c95:
        R.eax = (((R.esp) | 0)) | 0; // 567c95: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 567c99: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 567ca0: push eax
        R.push((R.ecx >>> 0)); // 567ca1: push ecx
        R.push(0x0); // 567ca2: push 0
        R.push(0x0); // 567ca4: push 0
        R.push(0x9c3734); // 567ca6: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567cab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567cb0: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 567cb3: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 567cb7: lea eax, [esp + 0x100]
        R.push(0x90); // 567cbe: push 0x90
        R.push((R.edx >>> 0)); // 567cc3: push edx
        R.push((R.eax >>> 0)); // 567cc4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567cc5: call 0x90d130
        R.push((R.eax >>> 0)); // 567cca: push eax
        R.push(0x9870e8); // 567ccb: push 0x9870e8
        R.push(0xae24d0); // 567cd0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567cd5: call 0x944c9f
        R.push(0x0); // 567cda: push 0
        R.push(0xae24d0); // 567cdc: push 0xae24d0
        R.push(0x9870e0); // 567ce1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567ce6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567ceb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567cee: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567cf8: add esp, 0x200
        return R.ret(1); // 567cfe: ret 4
      case 0x567d01:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567d01: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 567d03: mov ax, word ptr [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 567d07: mov edx, dword ptr [esp + 0x204]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 567d0e: mov word ptr [edx], ax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567d11: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 567d14: add eax, 2
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567d17: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567d1a: add esp, 0x200
        return R.ret(1); // 567d20: ret 4
      default: throw new Error(`f_567c80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
