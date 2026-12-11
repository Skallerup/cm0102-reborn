// 0x5c4b60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c4b60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c4b60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c4b60:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5c4b60: sub esp, 0x208
        R.push((R.esi >>> 0)); // 5c4b66: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c4b67: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x34e4) | 0) >>> 0)) | 0; // 5c4b69: mov eax, dword ptr [esi + 0x34e4]
        R.ecx = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c4b6f: mov ecx, dword ptr [esi + 0x34e0]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c4b75: cmp ecx, eax
        if (!R.zf) { pc = 0x5c4c13; continue; } // 5c4b77: jne 0x5c4c13
        pc = 0x5c4b7d; continue;
      case 0x5c4b7d:
        R.ecx = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c4b7d: mov ecx, dword ptr [esi + 0x34d8]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 5c4b83: add eax, 0x64
        R.m.w32(((R.esi + 0x34e4) | 0) >>> 0, (R.eax >>> 0)); // 5c4b86: mov dword ptr [esi + 0x34e4], eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5c4b8c: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5c4b8f: shl eax, 2
        R.push((R.eax >>> 0)); // 5c4b92: push eax
        R.push((R.ecx >>> 0)); // 5c4b93: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 5c4b94: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c4b99: add esp, 8
        R.m.w32(((R.esi + 0x34d8) | 0) >>> 0, (R.eax >>> 0)); // 5c4b9c: mov dword ptr [esi + 0x34d8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4ba2: test eax, eax
        if (!R.zf) { pc = 0x5c4c13; continue; } // 5c4ba4: jne 0x5c4c13
        pc = 0x5c4ba6; continue;
      case 0x5c4ba6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5c4ba6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5c4baa: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 5c4bb1: push edx
        R.push((R.eax >>> 0)); // 5c4bb2: push eax
        R.push(0x0); // 5c4bb3: push 0
        R.push(0x0); // 5c4bb5: push 0
        R.push(0x9cd0a0); // 5c4bb7: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c4bbc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c4bc1: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c4bc4: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5c4bc8: lea edx, [esp + 0x10c]
        R.push(0x797); // 5c4bcf: push 0x797
        R.push((R.ecx >>> 0)); // 5c4bd4: push ecx
        R.push((R.edx >>> 0)); // 5c4bd5: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c4bd6: call 0x90d130
        R.push((R.eax >>> 0)); // 5c4bdb: push eax
        R.push(0x9870e8); // 5c4bdc: push 0x9870e8
        R.push(0xae24d0); // 5c4be1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c4be6: call 0x944c9f
        R.push(0x0); // 5c4beb: push 0
        R.push(0xae24d0); // 5c4bed: push 0xae24d0
        R.push(0x9870e0); // 5c4bf2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c4bf7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c4bfc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c4bff: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 5c4c09: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5c4c0a: add esp, 0x208
        return R.ret(4); // 5c4c10: ret 0x10
      case 0x5c4c13:
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c4c13: mov eax, dword ptr [esi + 0x34e0]
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5c4c19: mov edx, dword ptr [esp + 0x210]
        R.ecx = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c4c20: mov ecx, dword ptr [esi + 0x34d8]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c4c26: mov edx, dword ptr [edx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5c4c28: lea eax, [eax + eax*4]
        R.m.w32(((R.ecx + R.eax * 4 + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5c4c2b: mov dword ptr [ecx + eax*4 + 8], edx
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c4c2f: mov eax, dword ptr [esi + 0x34e0]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5c4c35: mov edx, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c4c3c: mov ecx, dword ptr [esi + 0x34d8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5c4c42: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c4c45: mov edx, dword ptr [edx]
        R.m.w32(((R.ecx + R.eax * 4 + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 5c4c47: mov dword ptr [ecx + eax*4 + 0xc], edx
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c4c4b: mov eax, dword ptr [esi + 0x34e0]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5c4c51: mov edx, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c4c58: mov ecx, dword ptr [esi + 0x34d8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5c4c5e: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c4c61: mov edx, dword ptr [edx]
        R.m.w32(((R.ecx + R.eax * 4 + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5c4c63: mov dword ptr [ecx + eax*4 + 0x10], edx
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5c4c67: mov eax, dword ptr [esp + 0x21c]
        R.push((R.eax >>> 0)); // 5c4c6e: push eax
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c4c6f: mov eax, dword ptr [esi + 0x34e0]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5c4c75: lea ecx, [esp + 8]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5c4c79: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c4c7c: mov eax, dword ptr [esi + 0x34d8]
        R.push((R.ecx >>> 0)); // 5c4c82: push ecx
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 5c4c83: lea ecx, [eax + edx*4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c4c86: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c4c8b: mov eax, dword ptr [esi + 0x34e0]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5c4c91: inc eax
        R.m.w32(((R.esi + 0x34e0) | 0) >>> 0, (R.eax >>> 0)); // 5c4c92: mov dword ptr [esi + 0x34e0], eax
        R.esi = (R.pop()) | 0; // 5c4c98: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5c4c99: add esp, 0x208
        return R.ret(4); // 5c4c9f: ret 0x10
      default: throw new Error(`f_5c4b60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
