// 0x7936d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7936d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7936d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7936d0:
        R.push(0xffffffff); // 7936d0: push -1
        R.push(0x95e7bb); // 7936d2: push 0x95e7bb
        R.eax = (0) | 0; // 7936d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7936dd: push eax
        /* fs */ // 7936de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7936e5: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7936eb: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7936f2: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 7936f9: push ebx
        R.push((R.esi >>> 0)); // 7936fa: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7936fb: mov esi, ecx
        R.push((R.eax >>> 0)); // 7936fd: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 7936fe: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 793705: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 79370c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 79370d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 793714: push edx
        R.push((R.eax >>> 0)); // 793715: push eax
        R.push((R.ecx >>> 0)); // 793716: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 793717: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 793719: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 79371d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 793722: xor ebx, ebx
        R.push(0xc); // 793724: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 793726: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96df9c); // 79372d: mov dword ptr [esi], 0x96df9c
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 793733: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 793737: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79373c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79373f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 793741: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x7937a1; continue; } // 793744: jne 0x7937a1
        pc = 0x793746; continue;
      case 0x793746:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 793746: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 79374a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 793751: push edx
        R.push((R.eax >>> 0)); // 793752: push eax
        R.push((R.ebx >>> 0)); // 793753: push ebx
        R.push((R.ebx >>> 0)); // 793754: push ebx
        R.push(0xa697f4); // 793755: push 0xa697f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79375a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79375f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 793762: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 793766: lea edx, [esp + 0x10c]
        R.push(0x4e); // 79376d: push 0x4e
        R.push((R.ecx >>> 0)); // 79376f: push ecx
        R.push((R.edx >>> 0)); // 793770: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 793771: call 0x90d130
        R.push((R.eax >>> 0)); // 793776: push eax
        R.push(0x9870e8); // 793777: push 0x9870e8
        R.push(0xae24d0); // 79377c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 793781: call 0x944c9f
        R.push((R.ebx >>> 0)); // 793786: push ebx
        R.push(0xae24d0); // 793787: push 0xae24d0
        R.push(0x9870e0); // 79378c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 793791: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 793796: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 793799: mov dword ptr [0xb67a34], ebx
        pc = 0x7937d4; continue; // 79379f: jmp 0x7937d4
      case 0x7937a1:
        R.ecx = (0x6) | 0; // 7937a1: mov ecx, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x10); // 7937a6: mov byte ptr [eax], 0x10
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7937a9: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7937ac: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7937af: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x4); // 7937b2: mov byte ptr [eax + 4], 4
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 7937b6: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7937ba: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7937bd: add eax, ecx
        R.m.w8(((R.eax) | 0) >>> 0, 0x10); // 7937bf: mov byte ptr [eax], 0x10
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7937c2: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 7937c5: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x14); // 7937c9: mov byte ptr [eax + 3], 0x14
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 7937cd: mov byte ptr [eax + 4], 2
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7937d1: mov byte ptr [eax + 5], bl
        pc = 0x7937d4; continue;
      case 0x7937d4:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7937d4: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 7937db: mov eax, esi
        R.esi = (R.pop()) | 0; // 7937dd: pop esi
        R.ebx = (R.pop()) | 0; // 7937de: pop ebx
        /* fs */ // 7937df: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7937e6: add esp, 0x210
        return R.ret(5); // 7937ec: ret 0x14
      default: throw new Error(`f_7936d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
