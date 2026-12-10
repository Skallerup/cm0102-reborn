// 0x4a4a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a4a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a4a30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4a4a30:
        R.esp = (R.sub((R.esp >>> 0), 0x230, 32)) | 0; // 4a4a30: sub esp, 0x230
        R.push((R.esi >>> 0)); // 4a4a36: push esi
        R.push((R.edi >>> 0)); // 4a4a37: push edi
        R.edi = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 4a4a38: mov edi, dword ptr [esp + 0x23c]
        R.esi = ((R.ecx >>> 0)) | 0; // 4a4a3f: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4a4a41: test edi, edi
        if (!R.zf) { pc = 0x4a4aae; continue; } // 4a4a43: jne 0x4a4aae
        pc = 0x4a4a45; continue;
      case 0x4a4a45:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 4a4a45: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 4a4a49: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 4a4a50: push eax
        R.push((R.ecx >>> 0)); // 4a4a51: push ecx
        R.push((R.edi >>> 0)); // 4a4a52: push edi
        R.push((R.edi >>> 0)); // 4a4a53: push edi
        R.push(0x99ca94); // 4a4a54: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a4a59: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a4a5e: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 4a4a61: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 4a4a65: lea eax, [esp + 0x138]
        R.push(0xd0e); // 4a4a6c: push 0xd0e
        R.push((R.edx >>> 0)); // 4a4a71: push edx
        R.push((R.eax >>> 0)); // 4a4a72: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a4a73: call 0x90d130
        R.push((R.eax >>> 0)); // 4a4a78: push eax
        R.push(0x9870e8); // 4a4a79: push 0x9870e8
        R.push(0xae24d0); // 4a4a7e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a4a83: call 0x944c9f
        R.push((R.edi >>> 0)); // 4a4a88: push edi
        R.push(0xae24d0); // 4a4a89: push 0xae24d0
        R.push(0x9870e0); // 4a4a8e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a4a93: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a4a98: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4a4a9b: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4aa1: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a4aa3: pop edi
        R.esi = (R.pop()) | 0; // 4a4aa4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 4a4aa5: add esp, 0x230
        return R.ret(1); // 4a4aab: ret 4
      case 0x4a4aae:
        R.eax = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4a4aae: mov eax, dword ptr [esi + 0x19]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a4ab1: test eax, eax
        if (!R.zf) { pc = 0x4a4ac2; continue; } // 4a4ab3: jne 0x4a4ac2
        pc = 0x4a4ab5; continue;
      case 0x4a4ab5:
        R.edi = (R.pop()) | 0; // 4a4ab5: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4ab6: xor eax, eax
        R.esi = (R.pop()) | 0; // 4a4ab8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 4a4ab9: add esp, 0x230
        return R.ret(1); // 4a4abf: ret 4
      case 0x4a4ac2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4ac2: mov cl, byte ptr [esi + 0x25]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 4a4ac5: or al, 0xff
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4a4ac7: cmp cl, al
        if (R.zf) { pc = 0x4a4aeb; continue; } // 4a4ac9: je 0x4a4aeb
        pc = 0x4a4acb; continue;
      case 0x4a4acb:
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a4acb: mov byte ptr [esi + 0x25], al
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4a4ace: mov dword ptr [0xadae10], esi
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4a4ad4: mov ecx, dword ptr [esi + 0x21]
        R.edx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4a4ad7: mov edx, dword ptr [esi + 0x19]
        R.push(0x4ad250); // 4a4ada: push 0x4ad250
        R.push(0x2d); // 4a4adf: push 0x2d
        R.push((R.ecx >>> 0)); // 4a4ae1: push ecx
        R.push((R.edx >>> 0)); // 4a4ae2: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a4ae3: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a4ae8: add esp, 0x10
        pc = 0x4a4aeb; continue;
      case 0x4a4aeb:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4a4aeb: mov eax, dword ptr [edi]
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4a4aed: mov dword ptr [0xadae10], esi
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4a4af3: mov ecx, dword ptr [esi + 0x21]
        R.edx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4a4af6: mov edx, dword ptr [esi + 0x19]
        R.push(0x4ad250); // 4a4af9: push 0x4ad250
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a4afe: mov dword ptr [esp + 0xc], eax
        R.push(0x2d); // 4a4b02: push 0x2d
        R.push((R.ecx >>> 0)); // 4a4b04: push ecx
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 4a4b05: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 4a4b09: push edx
        R.push((R.eax >>> 0)); // 4a4b0a: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 4a4b0b: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a4b10: add esp, 0x14
        R.edi = (R.pop()) | 0; // 4a4b13: pop edi
        R.esi = (R.pop()) | 0; // 4a4b14: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 4a4b15: add esp, 0x230
        return R.ret(1); // 4a4b1b: ret 4
      default: throw new Error(`f_4a4a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
