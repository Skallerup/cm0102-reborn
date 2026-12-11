// 0x7ec7e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ec7e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ec7e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ec7e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7ec7e0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7ec7e6: push ebx
        R.push((R.esi >>> 0)); // 7ec7e7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7ec7e8: mov esi, ecx
        R.push(0x18); // 7ec7ea: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 7ec7ec: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7ec7f0: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7ec7f5: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ec7f7: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7ec7fa: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7ec7fc: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x7ec863; continue; } // 7ec7ff: jne 0x7ec863
        pc = 0x7ec801; continue;
      case 0x7ec801:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7ec801: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7ec805: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7ec80c: push eax
        R.push((R.ecx >>> 0)); // 7ec80d: push ecx
        R.push((R.ebx >>> 0)); // 7ec80e: push ebx
        R.push((R.ebx >>> 0)); // 7ec80f: push ebx
        R.push(0xa7ad38); // 7ec810: push 0xa7ad38
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ec815: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ec81a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7ec81d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7ec821: lea eax, [esp + 0x108]
        R.push(0x4d); // 7ec828: push 0x4d
        R.push((R.edx >>> 0)); // 7ec82a: push edx
        R.push((R.eax >>> 0)); // 7ec82b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ec82c: call 0x90d130
        R.push((R.eax >>> 0)); // 7ec831: push eax
        R.push(0x9870e8); // 7ec832: push 0x9870e8
        R.push(0xae24d0); // 7ec837: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ec83c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7ec841: push ebx
        R.push(0xae24d0); // 7ec842: push 0xae24d0
        R.push(0x9870e0); // 7ec847: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ec84c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ec851: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7ec854: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 7ec85a: pop esi
        R.ebx = (R.pop()) | 0; // 7ec85b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ec85c: add esp, 0x200
        return R.ret(0); // 7ec862: ret 
      case 0x7ec863:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7ec863: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0x14); // 7ec865: mov byte ptr [eax], 0x14
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ec868: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 7ec86b: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 7ec86f: mov byte ptr [eax + 3], 0xf
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 7ec873: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ec877: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7ec87a: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 7ec87d: add eax, 6
        R.edx = ((R.edx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7ec880: mov dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, 0x14); // 7ec882: mov byte ptr [eax], 0x14
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ec885: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7ec888: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x18); // 7ec88b: mov byte ptr [eax + 3], 0x18
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 7ec88f: mov byte ptr [eax + 4], 2
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ec893: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7ec896: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x14); // 7ec899: mov byte ptr [eax + 0xc], 0x14
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 7ec89d: add eax, 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ec8a0: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 7ec8a3: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1c); // 7ec8a7: mov byte ptr [eax + 3], 0x1c
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 7ec8ab: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ec8af: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7ec8b2: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 7ec8b5: add eax, 0x12
        R.esi = (R.pop()) | 0; // 7ec8b8: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ec8b9: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0x14); // 7ec8bc: mov byte ptr [eax], 0x14
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ec8bf: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 7ec8c2: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7ec8c6: mov byte ptr [eax + 3], dl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 7ec8c9: mov byte ptr [eax + 4], 7
        R.ebx = (R.pop()) | 0; // 7ec8cd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ec8ce: add esp, 0x200
        return R.ret(0); // 7ec8d4: ret 
      default: throw new Error(`f_7ec7e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
