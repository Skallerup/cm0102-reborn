// 0x56aa30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 56b3c0=0t, 56b730=0t, 56bab0=0t, 56c010=133t, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56aa30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56aa30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56aa30:
        R.push(0xffffffff); // 56aa30: push -1
        R.push(0x958119); // 56aa32: push 0x958119
        R.eax = (0) | 0; // 56aa37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 56aa3d: push eax
        /* fs */ // 56aa3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 56aa45: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 56aa4b: push ebx
        R.push((R.esi >>> 0)); // 56aa4c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56aa4d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 56aa4f: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 56aa53: call 0x518640
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 56aa58: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56aa5f: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56aa67: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56aa69: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 56aa6c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 56aa6e: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 56aa70: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969894); // 56aa77: mov dword ptr [esi], 0x969894
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56aa7d: mov word ptr [esi + 0x40], ax
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56aa81: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 56aa87: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 56aa8b: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x2); // 56aa92: mov dword ptr [esi + 0x2c], 2
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x1); // 56aa99: mov byte ptr [esi + 0x43], 1
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 56aa9d: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 56aaa4: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 56aaab: mov dword ptr [esi + 0xb2], ebx
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 56aab1: mov byte ptr [esi + 0x50], 9
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x5); // 56aab5: mov byte ptr [esi + 0x49], 5
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, 0x3); // 56aab9: mov byte ptr [esi + 0x4a], 3
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 56aabd: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56aac2: test eax, eax
        if (!R.zf) { pc = 0x56ac78; continue; } // 56aac4: jne 0x56ac78
        pc = 0x56aaca; continue;
      case 0x56aaca:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 56aaca: mov eax, dword ptr [esi + 0x2c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56aacd: cmp eax, ebx
        if (R.cLE) { pc = 0x56aae6; continue; } // 56aacf: jle 0x56aae6
        pc = 0x56aad1; continue;
      case 0x56aad1:
        R.edx = (((R.eax * 4) | 0)) | 0; // 56aad1: lea edx, [eax*4]
        R.push((R.edx >>> 0)); // 56aad8: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56aad9: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56aade: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 56aae1: mov dword ptr [esi + 0xc], eax
        pc = 0x56aae9; continue; // 56aae4: jmp 0x56aae9
      case 0x56aae6:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 56aae6: mov dword ptr [esi + 0xc], ebx
        pc = 0x56aae9; continue;
      case 0x56aae9:
        R.ecx = ((R.esi >>> 0)) | 0; // 56aae9: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 56aaeb: mov byte ptr [esi + 0x51], 0xf
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56aaef: mov byte ptr [esi + 0xb1], bl
        R.call(0x56b730, { n: 0, thisEcx: true, calleeClean: false }); // 56aaf5: call 0x56b730
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56aafa: test eax, eax
        if (!R.zf) { pc = 0x56ab2d; continue; } // 56aafc: jne 0x56ab2d
        pc = 0x56aafe; continue;
      case 0x56aafe:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56aafe: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56ab02: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 56ab09: push eax
        R.push((R.ecx >>> 0)); // 56ab0a: push ecx
        R.push((R.ebx >>> 0)); // 56ab0b: push ebx
        R.push((R.ebx >>> 0)); // 56ab0c: push ebx
        R.push(0x9c4180); // 56ab0d: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56ab12: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56ab17: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56ab1a: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56ab1e: lea eax, [esp + 0x110]
        R.push(0x52); // 56ab25: push 0x52
        R.push((R.edx >>> 0)); // 56ab27: push edx
        pc = 0x56ac40; continue; // 56ab28: jmp 0x56ac40
      case 0x56ab2d:
        R.ecx = ((R.esi >>> 0)) | 0; // 56ab2d: mov ecx, esi
        R.call(0x56b3c0, { n: 0, thisEcx: true, calleeClean: false }); // 56ab2f: call 0x56b3c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56ab34: test eax, eax
        if (!R.zf) { pc = 0x56ab68; continue; } // 56ab36: jne 0x56ab68
        pc = 0x56ab38; continue;
      case 0x56ab38:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56ab38: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56ab3f: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 56ab43: push ecx
        R.push((R.edx >>> 0)); // 56ab44: push edx
        R.push((R.ebx >>> 0)); // 56ab45: push ebx
        R.push((R.ebx >>> 0)); // 56ab46: push ebx
        R.push(0x9c4180); // 56ab47: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56ab4c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56ab51: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56ab54: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56ab5b: lea ecx, [esp + 0x10]
        R.push(0x59); // 56ab5f: push 0x59
        R.push((R.eax >>> 0)); // 56ab61: push eax
        R.push((R.ecx >>> 0)); // 56ab62: push ecx
        pc = 0x56ac41; continue; // 56ab63: jmp 0x56ac41
      case 0x56ab68:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56ab68: mov edx, dword ptr [esi]
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 56ab6a: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 56ab6d: push ebx
        R.ecx = (((R.esi + 0x3c) | 0)) | 0; // 56ab6e: lea ecx, [esi + 0x3c]
        R.push((R.eax >>> 0)); // 56ab71: push eax
        R.push((R.ecx >>> 0)); // 56ab72: push ecx
        R.push(0xffffffff); // 56ab73: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 56ab75: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x61a80); // 56ab77: mov dword ptr [esi + 0x28], 0x61a80
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 56ab7e: call dword ptr [edx + 0x3c]
        R.push(0x5ce); // 56ab81: push 0x5ce
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 56ab86: mov dword ptr [esi + 0xa3], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 56ab8c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56ab91: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56ab94: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56ab98: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 56ab9a: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x56abae; continue; } // 56aba2: je 0x56abae
        pc = 0x56aba4; continue;
      case 0x56aba4:
        R.push((R.esi >>> 0)); // 56aba4: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 56aba5: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 56aba7: call 0x49ee70
        pc = 0x56abb0; continue; // 56abac: jmp 0x56abb0
      case 0x56abae:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56abae: xor eax, eax
        pc = 0x56abb0; continue;
      case 0x56abb0:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56abb0: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56abb2: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56abb9: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x56abeb; continue; } // 56abbc: jne 0x56abeb
        pc = 0x56abbe; continue;
      case 0x56abbe:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56abbe: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56abc5: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 56abc9: push edx
        R.push((R.eax >>> 0)); // 56abca: push eax
        R.push((R.ebx >>> 0)); // 56abcb: push ebx
        R.push((R.ebx >>> 0)); // 56abcc: push ebx
        R.push(0x9c4180); // 56abcd: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56abd2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56abd7: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56abda: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56abe1: lea edx, [esp + 0x10]
        R.push(0x68); // 56abe5: push 0x68
        R.push((R.ecx >>> 0)); // 56abe7: push ecx
        R.push((R.edx >>> 0)); // 56abe8: push edx
        pc = 0x56ac41; continue; // 56abe9: jmp 0x56ac41
      case 0x56abeb:
        R.ecx = ((R.esi >>> 0)) | 0; // 56abeb: mov ecx, esi
        R.call(0x56bab0, { n: 0, thisEcx: true, calleeClean: false }); // 56abed: call 0x56bab0
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 56abf2: mov eax, dword ptr [esi + 0xb2]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56abf8: cmp eax, ebx
        if (R.zf) { pc = 0x56ac0b; continue; } // 56abfa: je 0x56ac0b
        pc = 0x56abfc; continue;
      case 0x56abfc:
        R.push((R.eax >>> 0)); // 56abfc: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56abfd: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56ac02: add esp, 4
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 56ac05: mov dword ptr [esi + 0xb2], ebx
        pc = 0x56ac0b; continue;
      case 0x56ac0b:
        R.ecx = ((R.esi >>> 0)) | 0; // 56ac0b: mov ecx, esi
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 56ac0d: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56ac12: test eax, eax
        if (!R.zf) { pc = 0x56ac71; continue; } // 56ac14: jne 0x56ac71
        pc = 0x56ac16; continue;
      case 0x56ac16:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56ac16: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56ac1d: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 56ac21: push eax
        R.push((R.ecx >>> 0)); // 56ac22: push ecx
        R.push((R.ebx >>> 0)); // 56ac23: push ebx
        R.push((R.ebx >>> 0)); // 56ac24: push ebx
        R.push(0x9c4180); // 56ac25: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56ac2a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56ac2f: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56ac32: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56ac39: lea eax, [esp + 0x10]
        R.push(0x78); // 56ac3d: push 0x78
        R.push((R.edx >>> 0)); // 56ac3f: push edx
        pc = 0x56ac40; continue;
      case 0x56ac40:
        R.push((R.eax >>> 0)); // 56ac40: push eax
        pc = 0x56ac41; continue;
      case 0x56ac41:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56ac41: call 0x90d130
        R.push((R.eax >>> 0)); // 56ac46: push eax
        R.push(0x9870e8); // 56ac47: push 0x9870e8
        R.push(0xae24d0); // 56ac4c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56ac51: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56ac56: push ebx
        R.push(0xae24d0); // 56ac57: push 0xae24d0
        R.push(0x9870e0); // 56ac5c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56ac61: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56ac66: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56ac69: mov dword ptr [0xb67a34], ebx
        pc = 0x56ac78; continue; // 56ac6f: jmp 0x56ac78
      case 0x56ac71:
        R.ecx = ((R.esi >>> 0)) | 0; // 56ac71: mov ecx, esi
        R.call(0x56c010, { n: 133, thisEcx: true, calleeClean: false }); // 56ac73: call 0x56c010
        pc = 0x56ac78; continue;
      case 0x56ac78:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 56ac78: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 56ac7f: mov eax, esi
        R.esi = (R.pop()) | 0; // 56ac81: pop esi
        R.ebx = (R.pop()) | 0; // 56ac82: pop ebx
        /* fs */ // 56ac83: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 56ac8a: add esp, 0x214
        return R.ret(2); // 56ac90: ret 8
      default: throw new Error(`f_56aa30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
