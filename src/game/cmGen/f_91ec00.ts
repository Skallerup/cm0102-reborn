// 0x91ec00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91ec00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91ec00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91ec00:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 91ec00: sub esp, 0x204
        R.push((R.esi >>> 0)); // 91ec06: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91ec07: mov esi, ecx
        R.push(0x127); // 91ec09: push 0x127
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x5); // 91ec0e: mov word ptr [esi + 0x3e], 5
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91ec14: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91ec19: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 91ec1c: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91ec22: test eax, eax
        if (!R.zf) { pc = 0x91ec93; continue; } // 91ec24: jne 0x91ec93
        pc = 0x91ec26; continue;
      case 0x91ec26:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 91ec26: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 91ec2a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 91ec31: push eax
        R.push((R.ecx >>> 0)); // 91ec32: push ecx
        R.push(0x0); // 91ec33: push 0
        R.push(0x0); // 91ec35: push 0
        R.push(0xad4afc); // 91ec37: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91ec3c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91ec41: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 91ec44: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 91ec48: lea eax, [esp + 0x108]
        R.push(0x24b); // 91ec4f: push 0x24b
        R.push((R.edx >>> 0)); // 91ec54: push edx
        R.push((R.eax >>> 0)); // 91ec55: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91ec56: call 0x90d130
        R.push((R.eax >>> 0)); // 91ec5b: push eax
        R.push(0x9870e8); // 91ec5c: push 0x9870e8
        R.push(0xae24d0); // 91ec61: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91ec66: call 0x944c9f
        R.push(0x0); // 91ec6b: push 0
        R.push(0xae24d0); // 91ec6d: push 0xae24d0
        R.push(0x9870e0); // 91ec72: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91ec77: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91ec7c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 91ec7f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91ec89: xor eax, eax
        R.esi = (R.pop()) | 0; // 91ec8b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 91ec8c: add esp, 0x204
        return R.ret(0); // 91ec92: ret 
      case 0x91ec93:
        R.push((R.ebx >>> 0)); // 91ec93: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 91ec94: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 91ec96: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91ec9b: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x91ecce; continue; } // 91ec9f: jle 0x91ecce
        pc = 0x91eca1; continue;
      case 0x91eca1:
        R.edx = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 91eca1: mov edx, dword ptr [esi + 0xef]
        R.push(0x0); // 91eca7: push 0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 91eca9: movsx ecx, bl
        R.push(0x0); // 91ecac: push 0
        R.eax = (R.m.u32(((R.edx + R.ecx * 8) | 0) >>> 0)) | 0; // 91ecae: mov eax, dword ptr [edx + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91ecb1: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 91ecb5: push eax
        R.push((R.ecx >>> 0)); // 91ecb6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 91ecb7: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 91ecb9: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 91ecbe: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 91ecc0: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 91ecc4: cmp dx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91ecc8: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x91eca1; continue; } // 91eccc: jl 0x91eca1
        pc = 0x91ecce; continue;
      case 0x91ecce:
        R.ecx = ((R.esi >>> 0)) | 0; // 91ecce: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 91ecd0: call 0x684230
        R.ebx = (R.pop()) | 0; // 91ecd5: pop ebx
        R.eax = (0x1) | 0; // 91ecd6: mov eax, 1
        R.esi = (R.pop()) | 0; // 91ecdb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 91ecdc: add esp, 0x204
        return R.ret(0); // 91ece2: ret 
      default: throw new Error(`f_91ec00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
