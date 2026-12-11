// 0x66e630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66e630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66e630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x66e630:
        R.push(0xffffffff); // 66e630: push -1
        R.push(0x95c89b); // 66e632: push 0x95c89b
        R.eax = (0) | 0; // 66e637: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 66e63d: push eax
        /* fs */ // 66e63e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 66e645: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 66e64b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 66e652: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 66e659: push ebx
        R.push((R.esi >>> 0)); // 66e65a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 66e65b: mov esi, ecx
        R.push((R.eax >>> 0)); // 66e65d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 66e65e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 66e665: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 66e66c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 66e66d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 66e674: push edx
        R.push((R.eax >>> 0)); // 66e675: push eax
        R.push((R.ecx >>> 0)); // 66e676: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 66e677: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 66e679: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 66e67d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 66e682: xor ebx, ebx
        R.push(0xc); // 66e684: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 66e686: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96cfec); // 66e68d: mov dword ptr [esi], 0x96cfec
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 66e693: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 66e697: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66e69c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 66e69f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 66e6a1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x66e701; continue; } // 66e6a4: jne 0x66e701
        pc = 0x66e6a6; continue;
      case 0x66e6a6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 66e6a6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 66e6aa: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 66e6b1: push edx
        R.push((R.eax >>> 0)); // 66e6b2: push eax
        R.push((R.ebx >>> 0)); // 66e6b3: push ebx
        R.push((R.ebx >>> 0)); // 66e6b4: push ebx
        R.push(0x9eb20c); // 66e6b5: push 0x9eb20c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 66e6ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66e6bf: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 66e6c2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 66e6c6: lea edx, [esp + 0x10c]
        R.push(0x51); // 66e6cd: push 0x51
        R.push((R.ecx >>> 0)); // 66e6cf: push ecx
        R.push((R.edx >>> 0)); // 66e6d0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 66e6d1: call 0x90d130
        R.push((R.eax >>> 0)); // 66e6d6: push eax
        R.push(0x9870e8); // 66e6d7: push 0x9870e8
        R.push(0xae24d0); // 66e6dc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 66e6e1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 66e6e6: push ebx
        R.push(0xae24d0); // 66e6e7: push 0xae24d0
        R.push(0x9870e0); // 66e6ec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 66e6f1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 66e6f6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 66e6f9: mov dword ptr [0xb67a34], ebx
        pc = 0x66e731; continue; // 66e6ff: jmp 0x66e731
      case 0x66e701:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x19) & 0xff) << 0)) | 0; // 66e701: mov cl, 0x19
        R.m.w8(((R.eax) | 0) >>> 0, 0x1b); // 66e703: mov byte ptr [eax], 0x1b
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66e706: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66e709: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66e70c: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xa); // 66e70f: mov byte ptr [eax + 4], 0xa
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 66e713: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 66e717: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 66e71a: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x1b); // 66e71d: mov byte ptr [eax], 0x1b
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66e720: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 66e723: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66e727: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 66e72a: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66e72e: mov byte ptr [eax + 5], bl
        pc = 0x66e731; continue;
      case 0x66e731:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 66e731: mov ecx, dword ptr [esp + 0x20c]
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x7); // 66e738: mov byte ptr [esi + 0x13], 7
        R.eax = ((R.esi >>> 0)) | 0; // 66e73c: mov eax, esi
        R.esi = (R.pop()) | 0; // 66e73e: pop esi
        R.ebx = (R.pop()) | 0; // 66e73f: pop ebx
        /* fs */ // 66e740: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 66e747: add esp, 0x210
        return R.ret(5); // 66e74d: ret 0x14
      default: throw new Error(`f_66e630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
