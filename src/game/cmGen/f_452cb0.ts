// 0x452cb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_452cb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x452cb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x452cb0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 452cb0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 452cb6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 452cb7: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 452cb9: mov eax, dword ptr [esi + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 452cbc: mov ecx, dword ptr [esi + 0x2c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 452cbf: cmp ecx, eax
        if (!R.zf) { pc = 0x452d55; continue; } // 452cc1: jne 0x452d55
        pc = 0x452cc7; continue;
      case 0x452cc7:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 452cc7: mov ecx, dword ptr [esi + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 452cca: add eax, 5
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 452ccd: mov dword ptr [esi + 0x28], eax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 452cd0: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 452cd3: shl eax, 1
        R.push((R.eax >>> 0)); // 452cd5: push eax
        R.push((R.ecx >>> 0)); // 452cd6: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 452cd7: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452cdc: add esp, 8
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 452cdf: mov dword ptr [esi + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452ce2: test eax, eax
        if (!R.zf) { pc = 0x452d55; continue; } // 452ce4: jne 0x452d55
        pc = 0x452ce6; continue;
      case 0x452ce6:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 452ce6: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 452cea: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 452cf1: push edx
        R.push((R.eax >>> 0)); // 452cf2: push eax
        R.push(0x0); // 452cf3: push 0
        R.push(0x0); // 452cf5: push 0
        R.push(0x98b6a0); // 452cf7: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 452cfc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 452d01: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 452d04: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 452d08: lea edx, [esp + 0x104]
        R.push(0x174f); // 452d0f: push 0x174f
        R.push((R.ecx >>> 0)); // 452d14: push ecx
        R.push((R.edx >>> 0)); // 452d15: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 452d16: call 0x90d130
        R.push((R.eax >>> 0)); // 452d1b: push eax
        R.push(0x9870e8); // 452d1c: push 0x9870e8
        R.push(0xae24d0); // 452d21: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 452d26: call 0x944c9f
        R.push(0x0); // 452d2b: push 0
        R.push(0xae24d0); // 452d2d: push 0xae24d0
        R.push(0x9870e0); // 452d32: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 452d37: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 452d3c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 452d3f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452d49: xor eax, eax
        R.esi = (R.pop()) | 0; // 452d4b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 452d4c: add esp, 0x200
        return R.ret(2); // 452d52: ret 8
      case 0x452d55:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 452d55: mov eax, dword ptr [esi + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 452d58: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 452d5b: mov edx, dword ptr [esp + 0x208]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 452d62: lea eax, [eax + eax*2]
        R.m.w32(((R.ecx + R.eax * 2) | 0) >>> 0, (R.edx >>> 0)); // 452d65: mov dword ptr [ecx + eax*2], edx
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 452d68: mov eax, dword ptr [esi + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 452d6b: mov ecx, dword ptr [esi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 452d6e: mov dl, byte ptr [esp + 0x20c]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 452d75: lea eax, [eax + eax*2]
        R.m.w8(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 452d78: mov byte ptr [ecx + eax*2 + 4], dl
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 452d7c: mov eax, dword ptr [esi + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 452d7f: inc eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 452d80: mov dword ptr [esi + 0x2c], eax
        R.eax = (0x1) | 0; // 452d83: mov eax, 1
        R.esi = (R.pop()) | 0; // 452d88: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 452d89: add esp, 0x200
        return R.ret(2); // 452d8f: ret 8
      default: throw new Error(`f_452cb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
