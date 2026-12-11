// 0x66a360 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=3, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66a360(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66a360;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x66a360:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 66a360: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 66a364: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x14, 32); // 66a36a: cmp eax, 0x14
        if (!R.cL) { pc = 0x66a3db; continue; } // 66a36d: jge 0x66a3db
        pc = 0x66a36f; continue;
      case 0x66a36f:
        R.eax = (((R.esp) | 0)) | 0; // 66a36f: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 66a373: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 66a37a: push eax
        R.push((R.ecx >>> 0)); // 66a37b: push ecx
        R.push(0x0); // 66a37c: push 0
        R.push(0x0); // 66a37e: push 0
        R.push(0x9eaff4); // 66a380: push 0x9eaff4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 66a385: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66a38a: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 66a38d: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 66a391: lea eax, [esp + 0x100]
        R.push(0x57f); // 66a398: push 0x57f
        R.push((R.edx >>> 0)); // 66a39d: push edx
        R.push((R.eax >>> 0)); // 66a39e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 66a39f: call 0x90d130
        R.push((R.eax >>> 0)); // 66a3a4: push eax
        R.push(0x9870e8); // 66a3a5: push 0x9870e8
        R.push(0xae24d0); // 66a3aa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 66a3af: call 0x944c9f
        R.push(0x0); // 66a3b4: push 0
        R.push(0xae24d0); // 66a3b6: push 0xae24d0
        R.push(0x9870e0); // 66a3bb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 66a3c0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 66a3c5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 66a3c8: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 66a3d2: add esp, 0x200
        return R.ret(3); // 66a3d8: ret 0xc
      case 0x66a3db:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a3db: mov al, byte ptr [esp + 0x20c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66a3e2: test al, al
        if (!R.zf) { pc = 0x66a408; continue; } // 66a3e4: jne 0x66a408
        pc = 0x66a3e6; continue;
      case 0x66a3e6:
        R.ecx = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 66a3e6: movsx ecx, byte ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 66a3e9: mov edx, dword ptr [esp + 0x204]
        R.push((R.ecx >>> 0)); // 66a3f0: push ecx
        R.push(0x9eb0cc); // 66a3f1: push 0x9eb0cc
        R.push((R.edx >>> 0)); // 66a3f6: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 66a3f7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 66a3fc: add esp, 0xc
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 66a3ff: add esp, 0x200
        return R.ret(3); // 66a405: ret 0xc
      case 0x66a408:
        R.eax = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 66a408: movsx eax, byte ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 66a40b: mov ecx, dword ptr [esp + 0x204]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66a412: inc eax
        R.push((R.eax >>> 0)); // 66a413: push eax
        R.push(0x9eb0b0); // 66a414: push 0x9eb0b0
        R.push((R.ecx >>> 0)); // 66a419: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 66a41a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 66a41f: add esp, 0xc
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 66a422: add esp, 0x200
        return R.ret(3); // 66a428: ret 0xc
      default: throw new Error(`f_66a360: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
