// 0x7cd830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7cd830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7cd830;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7cd830:
        R.push(0xffffffff); // 7cd830: push -1
        R.push(0x95f9ab); // 7cd832: push 0x95f9ab
        R.eax = (0) | 0; // 7cd837: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7cd83d: push eax
        /* fs */ // 7cd83e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7cd845: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7cd84b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7cd852: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 7cd859: push ebx
        R.push((R.esi >>> 0)); // 7cd85a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7cd85b: mov esi, ecx
        R.push((R.eax >>> 0)); // 7cd85d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 7cd85e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7cd865: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 7cd86c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7cd86d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 7cd874: push edx
        R.push((R.eax >>> 0)); // 7cd875: push eax
        R.push((R.ecx >>> 0)); // 7cd876: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7cd877: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 7cd879: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 7cd87d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7cd882: xor ebx, ebx
        R.push(0xc); // 7cd884: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 7cd886: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96e61c); // 7cd88d: mov dword ptr [esi], 0x96e61c
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 7cd893: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7cd897: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7cd89c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7cd89f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7cd8a1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x7cd901; continue; } // 7cd8a4: jne 0x7cd901
        pc = 0x7cd8a6; continue;
      case 0x7cd8a6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7cd8a6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7cd8aa: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 7cd8b1: push edx
        R.push((R.eax >>> 0)); // 7cd8b2: push eax
        R.push((R.ebx >>> 0)); // 7cd8b3: push ebx
        R.push((R.ebx >>> 0)); // 7cd8b4: push ebx
        R.push(0xa786b8); // 7cd8b5: push 0xa786b8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7cd8ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7cd8bf: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7cd8c2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 7cd8c6: lea edx, [esp + 0x10c]
        R.push(0x51); // 7cd8cd: push 0x51
        R.push((R.ecx >>> 0)); // 7cd8cf: push ecx
        R.push((R.edx >>> 0)); // 7cd8d0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7cd8d1: call 0x90d130
        R.push((R.eax >>> 0)); // 7cd8d6: push eax
        R.push(0x9870e8); // 7cd8d7: push 0x9870e8
        R.push(0xae24d0); // 7cd8dc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7cd8e1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7cd8e6: push ebx
        R.push(0xae24d0); // 7cd8e7: push 0xae24d0
        R.push(0x9870e0); // 7cd8ec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7cd8f1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7cd8f6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7cd8f9: mov dword ptr [0xb67a34], ebx
        pc = 0x7cd933; continue; // 7cd8ff: jmp 0x7cd933
      case 0x7cd901:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 7cd901: or cl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0x12); // 7cd904: mov byte ptr [eax], 0x12
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7cd907: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7cd90a: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1); // 7cd90d: mov byte ptr [eax + 3], 1
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 7cd911: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 7cd915: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7cd919: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 7cd91c: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x12); // 7cd91f: mov byte ptr [eax], 0x12
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7cd922: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7cd925: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x14); // 7cd928: mov byte ptr [eax + 3], 0x14
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x1); // 7cd92c: mov byte ptr [eax + 4], 1
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7cd930: mov byte ptr [eax + 5], bl
        pc = 0x7cd933; continue;
      case 0x7cd933:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7cd933: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7cd93a: mov al, 5
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7cd93c: mov byte ptr [esi + 0x13], al
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7cd93f: mov byte ptr [esi + 0x14], al
        R.eax = ((R.esi >>> 0)) | 0; // 7cd942: mov eax, esi
        R.esi = (R.pop()) | 0; // 7cd944: pop esi
        R.ebx = (R.pop()) | 0; // 7cd945: pop ebx
        /* fs */ // 7cd946: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7cd94d: add esp, 0x210
        return R.ret(5); // 7cd953: ret 0x14
      default: throw new Error(`f_7cd830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
