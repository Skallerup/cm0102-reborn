// 0x5f9690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5f9690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5f9690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5f9690:
        R.push(0xffffffff); // 5f9690: push -1
        R.push(0x95af3b); // 5f9692: push 0x95af3b
        R.eax = (0) | 0; // 5f9697: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5f969d: push eax
        /* fs */ // 5f969e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5f96a5: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5f96ab: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5f96b2: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 5f96b9: push ebx
        R.push((R.esi >>> 0)); // 5f96ba: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5f96bb: mov esi, ecx
        R.push((R.eax >>> 0)); // 5f96bd: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 5f96be: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5f96c5: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 5f96cc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5f96cd: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 5f96d4: push edx
        R.push((R.eax >>> 0)); // 5f96d5: push eax
        R.push((R.ecx >>> 0)); // 5f96d6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5f96d7: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5f96d9: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 5f96dd: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5f96e2: xor ebx, ebx
        R.push(0xc); // 5f96e4: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 5f96e6: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ba88); // 5f96ed: mov dword ptr [esi], 0x96ba88
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 5f96f3: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5f96f7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5f96fc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5f96ff: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5f9701: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x5f9761; continue; } // 5f9704: jne 0x5f9761
        pc = 0x5f9706; continue;
      case 0x5f9706:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5f9706: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5f970a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 5f9711: push edx
        R.push((R.eax >>> 0)); // 5f9712: push eax
        R.push((R.ebx >>> 0)); // 5f9713: push ebx
        R.push((R.ebx >>> 0)); // 5f9714: push ebx
        R.push(0x9cf04c); // 5f9715: push 0x9cf04c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5f971a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5f971f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5f9722: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5f9726: lea edx, [esp + 0x10c]
        R.push(0x52); // 5f972d: push 0x52
        R.push((R.ecx >>> 0)); // 5f972f: push ecx
        R.push((R.edx >>> 0)); // 5f9730: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5f9731: call 0x90d130
        R.push((R.eax >>> 0)); // 5f9736: push eax
        R.push(0x9870e8); // 5f9737: push 0x9870e8
        R.push(0xae24d0); // 5f973c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5f9741: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5f9746: push ebx
        R.push(0xae24d0); // 5f9747: push 0xae24d0
        R.push(0x9870e0); // 5f974c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5f9751: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5f9756: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5f9759: mov dword ptr [0xb67a34], ebx
        pc = 0x5f9792; continue; // 5f975f: jmp 0x5f9792
      case 0x5f9761:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5f9761: mov cl, 5
        R.m.w8(((R.eax) | 0) >>> 0, 0xc); // 5f9763: mov byte ptr [eax], 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9766: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x6); // 5f9769: mov byte ptr [eax + 2], 6
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x8); // 5f976d: mov byte ptr [eax + 3], 8
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5f9771: mov byte ptr [eax + 4], cl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 5f9774: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5f9778: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5f977b: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0xc); // 5f977e: mov byte ptr [eax], 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9781: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5f9784: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x4); // 5f9787: mov byte ptr [eax + 3], 4
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x3); // 5f978b: mov byte ptr [eax + 4], 3
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f978f: mov byte ptr [eax + 5], bl
        pc = 0x5f9792; continue;
      case 0x5f9792:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5f9792: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.eax & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 5f9799: mov al, 0x32
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5f979b: mov byte ptr [esi + 0x13], al
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5f979e: mov byte ptr [esi + 0x14], al
        R.eax = ((R.esi >>> 0)) | 0; // 5f97a1: mov eax, esi
        R.esi = (R.pop()) | 0; // 5f97a3: pop esi
        R.ebx = (R.pop()) | 0; // 5f97a4: pop ebx
        /* fs */ // 5f97a5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5f97ac: add esp, 0x210
        return R.ret(5); // 5f97b2: ret 0x14
      default: throw new Error(`f_5f9690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
