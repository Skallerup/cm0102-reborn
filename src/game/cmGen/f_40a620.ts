// 0x40a620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40a620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40a620;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40a620:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 40a620: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 40a626: push ebx
        R.push((R.esi >>> 0)); // 40a627: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40a628: mov esi, ecx
        R.push(0x18); // 40a62a: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 40a62c: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40a630: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40a635: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40a637: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 40a63a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 40a63c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x40a6a3; continue; } // 40a63f: jne 0x40a6a3
        pc = 0x40a641; continue;
      case 0x40a641:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 40a641: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 40a645: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 40a64c: push eax
        R.push((R.ecx >>> 0)); // 40a64d: push ecx
        R.push((R.ebx >>> 0)); // 40a64e: push ebx
        R.push((R.ebx >>> 0)); // 40a64f: push ebx
        R.push(0x987960); // 40a650: push 0x987960
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40a655: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40a65a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 40a65d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 40a661: lea eax, [esp + 0x108]
        R.push(0x50); // 40a668: push 0x50
        R.push((R.edx >>> 0)); // 40a66a: push edx
        R.push((R.eax >>> 0)); // 40a66b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40a66c: call 0x90d130
        R.push((R.eax >>> 0)); // 40a671: push eax
        R.push(0x9870e8); // 40a672: push 0x9870e8
        R.push(0xae24d0); // 40a677: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40a67c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 40a681: push ebx
        R.push(0xae24d0); // 40a682: push 0xae24d0
        R.push(0x9870e0); // 40a687: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40a68c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40a691: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 40a694: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 40a69a: pop esi
        R.ebx = (R.pop()) | 0; // 40a69b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40a69c: add esp, 0x200
        return R.ret(0); // 40a6a2: ret 
      case 0x40a6a3:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 40a6a3: mov cl, 1
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40a6a5: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6a8: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40a6aa: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x18); // 40a6ad: mov byte ptr [eax + 3], 0x18
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 40a6b1: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6b5: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 40a6b8: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 40a6bb: add eax, 6
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 40a6be: mov dl, 3
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6c0: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40a6c2: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 40a6c5: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x6); // 40a6c8: mov byte ptr [eax + 3], 6
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 40a6cc: mov byte ptr [eax + 4], 7
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40a6d0: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 40a6d3: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6d6: mov byte ptr [eax + 0xc], cl
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 40a6d9: add eax, 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6dc: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40a6df: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xe); // 40a6e2: mov byte ptr [eax + 3], 0xe
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 40a6e6: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6ea: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 40a6ed: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 40a6f0: add eax, 0x12
        R.esi = (R.pop()) | 0; // 40a6f3: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40a6f4: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6f7: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40a6f9: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 40a6fc: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x4); // 40a6ff: mov byte ptr [eax + 3], 4
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 40a703: mov byte ptr [eax + 4], 2
        R.ebx = (R.pop()) | 0; // 40a707: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40a708: add esp, 0x200
        return R.ret(0); // 40a70e: ret 
      default: throw new Error(`f_40a620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
