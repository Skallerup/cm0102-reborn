// 0x7f6390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f6390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f6390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f6390:
        R.push(0xffffffff); // 7f6390: push -1
        R.push(0x960eeb); // 7f6392: push 0x960eeb
        R.eax = (0) | 0; // 7f6397: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7f639d: push eax
        /* fs */ // 7f639e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7f63a5: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7f63ab: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7f63b2: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 7f63b9: push ebx
        R.push((R.esi >>> 0)); // 7f63ba: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7f63bb: mov esi, ecx
        R.push((R.eax >>> 0)); // 7f63bd: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 7f63be: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7f63c5: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 7f63cc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7f63cd: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 7f63d4: push edx
        R.push((R.eax >>> 0)); // 7f63d5: push eax
        R.push((R.ecx >>> 0)); // 7f63d6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7f63d7: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 7f63d9: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 7f63dd: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7f63e2: xor ebx, ebx
        R.push(0xc); // 7f63e4: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 7f63e6: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96f838); // 7f63ed: mov dword ptr [esi], 0x96f838
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 7f63f3: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7f63f7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f63fc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7f63ff: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7f6401: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x7f6461; continue; } // 7f6404: jne 0x7f6461
        pc = 0x7f6406; continue;
      case 0x7f6406:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7f6406: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7f640a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 7f6411: push edx
        R.push((R.eax >>> 0)); // 7f6412: push eax
        R.push((R.ebx >>> 0)); // 7f6413: push ebx
        R.push((R.ebx >>> 0)); // 7f6414: push ebx
        R.push(0xa7b058); // 7f6415: push 0xa7b058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f641a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f641f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7f6422: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 7f6426: lea edx, [esp + 0x10c]
        R.push(0x50); // 7f642d: push 0x50
        R.push((R.ecx >>> 0)); // 7f642f: push ecx
        R.push((R.edx >>> 0)); // 7f6430: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7f6431: call 0x90d130
        R.push((R.eax >>> 0)); // 7f6436: push eax
        R.push(0x9870e8); // 7f6437: push 0x9870e8
        R.push(0xae24d0); // 7f643c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f6441: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7f6446: push ebx
        R.push(0xae24d0); // 7f6447: push 0xae24d0
        R.push(0x9870e0); // 7f644c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7f6451: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7f6456: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7f6459: mov dword ptr [0xb67a34], ebx
        pc = 0x7f6493; continue; // 7f645f: jmp 0x7f6493
      case 0x7f6461:
        R.edx = ((R.edx & 0xffffff00) | (((0x1e) & 0xff) << 0)) | 0; // 7f6461: mov dl, 0x1e
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7f6463: mov cl, 4
        R.m.w8(((R.eax) | 0) >>> 0, 0x15); // 7f6465: mov byte ptr [eax], 0x15
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f6468: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x6); // 7f646b: mov byte ptr [eax + 2], 6
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7f646f: mov byte ptr [eax + 3], dl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7f6472: mov byte ptr [eax + 4], cl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 7f6475: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7f6479: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x15); // 7f647c: mov byte ptr [eax + 6], 0x15
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 7f6480: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f6483: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7f6486: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7f6489: mov byte ptr [eax + 3], dl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 7f648c: mov byte ptr [eax + 4], 2
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f6490: mov byte ptr [eax + 5], bl
        pc = 0x7f6493; continue;
      case 0x7f6493:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7f6493: mov ecx, dword ptr [esp + 0x20c]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, 0x1); // 7f649a: mov dword ptr [esi + 0x15], 1
        R.eax = ((R.esi >>> 0)) | 0; // 7f64a1: mov eax, esi
        R.esi = (R.pop()) | 0; // 7f64a3: pop esi
        R.ebx = (R.pop()) | 0; // 7f64a4: pop ebx
        /* fs */ // 7f64a5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7f64ac: add esp, 0x210
        return R.ret(5); // 7f64b2: ret 0x14
      default: throw new Error(`f_7f6390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
