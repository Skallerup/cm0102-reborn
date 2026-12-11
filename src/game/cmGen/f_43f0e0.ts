// 0x43f0e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_43f0e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x43f0e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x43f0e0:
        R.push(0xffffffff); // 43f0e0: push -1
        R.push(0x954edb); // 43f0e2: push 0x954edb
        R.eax = (0) | 0; // 43f0e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 43f0ed: push eax
        /* fs */ // 43f0ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 43f0f5: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 43f0fb: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 43f102: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 43f109: push ebx
        R.push((R.esi >>> 0)); // 43f10a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 43f10b: mov esi, ecx
        R.push((R.eax >>> 0)); // 43f10d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 43f10e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 43f115: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 43f11c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 43f11d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 43f124: push edx
        R.push((R.eax >>> 0)); // 43f125: push eax
        R.push((R.ecx >>> 0)); // 43f126: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 43f127: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 43f129: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 43f12d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 43f132: xor ebx, ebx
        R.push(0xc); // 43f134: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 43f136: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x968838); // 43f13d: mov dword ptr [esi], 0x968838
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 43f143: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 43f147: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 43f14c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 43f14f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 43f151: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x43f1b5; continue; } // 43f154: jne 0x43f1b5
        pc = 0x43f156; continue;
      case 0x43f156:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 43f156: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 43f15a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 43f161: push edx
        R.push((R.eax >>> 0)); // 43f162: push eax
        R.push((R.ebx >>> 0)); // 43f163: push ebx
        R.push((R.ebx >>> 0)); // 43f164: push ebx
        R.push(0x98b104); // 43f165: push 0x98b104
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 43f16a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 43f16f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 43f172: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 43f176: lea edx, [esp + 0x10c]
        R.push(0x50); // 43f17d: push 0x50
        R.push((R.ecx >>> 0)); // 43f17f: push ecx
        R.push((R.edx >>> 0)); // 43f180: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 43f181: call 0x90d130
        R.push((R.eax >>> 0)); // 43f186: push eax
        R.push(0x9870e8); // 43f187: push 0x9870e8
        R.push(0xae24d0); // 43f18c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 43f191: call 0x944c9f
        R.push((R.ebx >>> 0)); // 43f196: push ebx
        R.push(0xae24d0); // 43f197: push 0xae24d0
        R.push(0x9870e0); // 43f19c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 43f1a1: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 43f1a6: mov dword ptr [0xb67a34], ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 43f1ac: add esp, 0x24
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x3); // 43f1af: mov byte ptr [esi + 0x13], 3
        pc = 0x43f1eb; continue; // 43f1b3: jmp 0x43f1eb
      case 0x43f1b5:
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 43f1b5: mov dl, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 43f1b7: mov cl, 0xb
        R.m.w8(((R.eax) | 0) >>> 0, 0x4); // 43f1b9: mov byte ptr [eax], 4
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 43f1bc: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 43f1bf: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 43f1c2: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 43f1c5: mov byte ptr [eax + 4], cl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 43f1c8: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 43f1cc: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x4); // 43f1cf: mov byte ptr [eax + 6], 4
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 43f1d3: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 43f1d6: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 43f1d9: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x8); // 43f1dd: mov byte ptr [eax + 3], 8
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xa); // 43f1e1: mov byte ptr [eax + 4], 0xa
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 43f1e5: mov byte ptr [eax + 5], bl
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 43f1e8: mov byte ptr [esi + 0x13], dl
        pc = 0x43f1eb; continue;
      case 0x43f1eb:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 43f1eb: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 43f1f2: mov eax, esi
        R.esi = (R.pop()) | 0; // 43f1f4: pop esi
        R.ebx = (R.pop()) | 0; // 43f1f5: pop ebx
        /* fs */ // 43f1f6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 43f1fd: add esp, 0x210
        return R.ret(5); // 43f203: ret 0x14
      default: throw new Error(`f_43f0e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
