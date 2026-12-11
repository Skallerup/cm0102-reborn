// 0x5ecf20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ecf20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ecf20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ecf20:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5ecf20: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5ecf26: push ebx
        R.push((R.esi >>> 0)); // 5ecf27: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ecf28: mov esi, ecx
        R.push(0x18); // 5ecf2a: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 5ecf2c: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5ecf30: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ecf35: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ecf37: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ecf3a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5ecf3c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x5ecfa3; continue; } // 5ecf3f: jne 0x5ecfa3
        pc = 0x5ecf41; continue;
      case 0x5ecf41:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5ecf41: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5ecf45: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5ecf4c: push eax
        R.push((R.ecx >>> 0)); // 5ecf4d: push ecx
        R.push((R.ebx >>> 0)); // 5ecf4e: push ebx
        R.push((R.ebx >>> 0)); // 5ecf4f: push ebx
        R.push(0x9cdbc8); // 5ecf50: push 0x9cdbc8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ecf55: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ecf5a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5ecf5d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5ecf61: lea eax, [esp + 0x108]
        R.push(0x51); // 5ecf68: push 0x51
        R.push((R.edx >>> 0)); // 5ecf6a: push edx
        R.push((R.eax >>> 0)); // 5ecf6b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ecf6c: call 0x90d130
        R.push((R.eax >>> 0)); // 5ecf71: push eax
        R.push(0x9870e8); // 5ecf72: push 0x9870e8
        R.push(0xae24d0); // 5ecf77: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ecf7c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ecf81: push ebx
        R.push(0xae24d0); // 5ecf82: push 0xae24d0
        R.push(0x9870e0); // 5ecf87: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ecf8c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ecf91: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ecf94: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 5ecf9a: pop esi
        R.ebx = (R.pop()) | 0; // 5ecf9b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ecf9c: add esp, 0x200
        return R.ret(0); // 5ecfa2: ret 
      case 0x5ecfa3:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5ecfa3: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0xb); // 5ecfa5: mov byte ptr [eax], 0xb
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecfa8: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecfab: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x16); // 5ecfae: mov byte ptr [eax + 3], 0x16
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x4); // 5ecfb2: mov byte ptr [eax + 4], 4
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ecfb6: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5ecfb9: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5ecfbc: add eax, 6
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5ecfbf: or dl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0xb); // 5ecfc2: mov byte ptr [eax], 0xb
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecfc5: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x6); // 5ecfc8: mov byte ptr [eax + 2], 6
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1d); // 5ecfcc: mov byte ptr [eax + 3], 0x1d
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 5ecfd0: mov byte ptr [eax + 4], 7
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecfd4: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5ecfd7: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0xb); // 5ecfda: mov byte ptr [eax + 0xc], 0xb
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 5ecfde: add eax, 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ecfe1: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ecfe4: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ecfe7: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecfea: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ecfed: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5ecff0: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 5ecff3: add eax, 0x12
        R.esi = (R.pop()) | 0; // 5ecff6: pop esi
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecff7: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ecffa: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0xb); // 5ecffd: mov byte ptr [eax], 0xb
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ed000: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ed003: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x14); // 5ed006: mov byte ptr [eax + 3], 0x14
        R.ebx = (R.pop()) | 0; // 5ed00a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ed00b: add esp, 0x200
        return R.ret(0); // 5ed011: ret 
      default: throw new Error(`f_5ecf20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
