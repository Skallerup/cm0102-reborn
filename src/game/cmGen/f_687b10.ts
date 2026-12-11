// 0x687b10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 4ab890=1tc, 5230e0=3tc, 523380=1tc, 5e8290=9, 68b4f0=2tc, 68b720=1tc, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=9, 944cff=5t, 944e46=1, 9452ca=1t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_687b10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x687b10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x687b10:
        R.eax = (0) | 0; // 687b10: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 687b16: push -1
        R.push(0x95caca); // 687b18: push 0x95caca
        R.push((R.eax >>> 0)); // 687b1d: push eax
        /* fs */ // 687b1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x460, 32)) | 0; // 687b25: sub esp, 0x460
        R.push((R.ebx >>> 0)); // 687b2b: push ebx
        R.push((R.ebp >>> 0)); // 687b2c: push ebp
        R.push((R.esi >>> 0)); // 687b2d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 687b2e: mov esi, ecx
        R.push((R.edi >>> 0)); // 687b30: push edi
        R.ecx = (((R.esp + 0x23c) | 0)) | 0; // 687b31: lea ecx, [esp + 0x23c]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 687b38: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 687b3b: add eax, 4
        R.push((R.eax >>> 0)); // 687b3e: push eax
        R.push(0x991944); // 687b3f: push 0x991944
        R.push((R.ecx >>> 0)); // 687b44: push ecx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 687b45: call 0x944c9f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x248) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687b4a: mov al, byte ptr [esp + 0x248]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 687b51: add esp, 0xc
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 687b54: xor ebx, ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 687b56: test al, al
        if (R.zf) { pc = 0x687b78; continue; } // 687b58: je 0x687b78
        pc = 0x687b5a; continue;
      case 0x687b5a:
        R.eax = (((R.esp + 0x23c) | 0)) | 0; // 687b5a: lea eax, [esp + 0x23c]
        pc = 0x687b61; continue;
      case 0x687b61:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687b61: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2f, 8); // 687b63: cmp cl, 0x2f
        if (R.zf) { pc = 0x687b6d; continue; } // 687b66: je 0x687b6d
        pc = 0x687b68; continue;
      case 0x687b68:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2e, 8); // 687b68: cmp cl, 0x2e
        if (!R.zf) { pc = 0x687b70; continue; } // 687b6b: jne 0x687b70
        pc = 0x687b6d; continue;
      case 0x687b6d:
        R.m.w8(((R.eax) | 0) >>> 0, 0x5f); // 687b6d: mov byte ptr [eax], 0x5f
        pc = 0x687b70; continue;
      case 0x687b70:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687b70: mov cl, byte ptr [eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 687b73: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 687b74: test cl, cl
        if (!R.zf) { pc = 0x687b61; continue; } // 687b76: jne 0x687b61
        pc = 0x687b78; continue;
      case 0x687b78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x480) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687b78: mov al, byte ptr [esp + 0x480]
        R.ebp = (((R.esi + 0x53) | 0)) | 0; // 687b7f: lea ebp, [esi + 0x53]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 687b82: test al, al
        if (R.zf) { pc = 0x687b9b; continue; } // 687b84: je 0x687b9b
        pc = 0x687b86; continue;
      case 0x687b86:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 687b86: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x23c) | 0)) | 0; // 687b89: lea ecx, [esp + 0x23c]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 687b90: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 687b92: push eax
        R.push((R.ecx >>> 0)); // 687b93: push ecx
        R.push(0x99b838); // 687b94: push 0x99b838
        pc = 0x687bad; continue; // 687b99: jmp 0x687bad
      case 0x687b9b:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 687b9b: movsx edx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x23c) | 0)) | 0; // 687b9f: lea eax, [esp + 0x23c]
        R.push((R.edx >>> 0)); // 687ba6: push edx
        R.push((R.eax >>> 0)); // 687ba7: push eax
        R.push(0x9f1624); // 687ba8: push 0x9f1624
        pc = 0x687bad; continue;
      case 0x687bad:
        R.push((R.ebp >>> 0)); // 687bad: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 687bae: call 0x944c9f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687bb3: mov al, byte ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687bb6: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 687bb9: test al, al
        if (R.zf) { pc = 0x687bcf; continue; } // 687bbb: je 0x687bcf
        pc = 0x687bbd; continue;
      case 0x687bbd:
        R.eax = ((R.ebp >>> 0)) | 0; // 687bbd: mov eax, ebp
        pc = 0x687bbf; continue;
      case 0x687bbf:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2f, 8); // 687bbf: cmp byte ptr [eax], 0x2f
        if (!R.zf) { pc = 0x687bc7; continue; } // 687bc2: jne 0x687bc7
        pc = 0x687bc4; continue;
      case 0x687bc4:
        R.m.w8(((R.eax) | 0) >>> 0, 0x5f); // 687bc4: mov byte ptr [eax], 0x5f
        pc = 0x687bc7; continue;
      case 0x687bc7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687bc7: mov cl, byte ptr [eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 687bca: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 687bcb: test cl, cl
        if (!R.zf) { pc = 0x687bbf; continue; } // 687bcd: jne 0x687bbf
        pc = 0x687bcf; continue;
      case 0x687bcf:
        R.push(0x98f928); // 687bcf: push 0x98f928
        R.push((R.ebp >>> 0)); // 687bd4: push ebp
        R.push(0x987da0); // 687bd5: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 687bda: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 687bdf: add esp, 8
        R.push((R.eax >>> 0)); // 687be2: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 687be3: call 0x945b00
        R.edi = ((R.eax >>> 0)) | 0; // 687be8: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 687bea: add esp, 8
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 687bed: cmp edi, ebx
        if (R.zf) { pc = 0x6890e3; continue; } // 687bef: je 0x6890e3
        pc = 0x687bf5; continue;
      case 0x687bf5:
        R.push((R.edi >>> 0)); // 687bf5: push edi
        R.push(0x1); // 687bf6: push 1
        R.push(0x50); // 687bf8: push 0x50
        R.push((R.ebp >>> 0)); // 687bfa: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687bfb: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687c00: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687c03: cmp eax, 1
        if (R.zf) { pc = 0x687c6b; continue; } // 687c06: je 0x687c6b
        pc = 0x687c08; continue;
      case 0x687c08:
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687c08: lea ecx, [esp + 0x13c]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687c0f: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 687c13: push ecx
        R.push((R.edx >>> 0)); // 687c14: push edx
        R.push((R.ebx >>> 0)); // 687c15: push ebx
        R.push((R.ebx >>> 0)); // 687c16: push ebx
        R.push(0x9f15f4); // 687c17: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687c1c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687c21: add esp, 0x14
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687c24: lea eax, [esp + 0x13c]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687c2b: lea ecx, [esp + 0x3c]
        R.push(0x1131); // 687c2f: push 0x1131
        R.push((R.eax >>> 0)); // 687c34: push eax
        pc = 0x687c35; continue;
      case 0x687c35:
        R.push((R.ecx >>> 0)); // 687c35: push ecx
        pc = 0x687c36; continue;
      case 0x687c36:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 687c36: call 0x90d130
        R.push((R.eax >>> 0)); // 687c3b: push eax
        R.push(0x9870e8); // 687c3c: push 0x9870e8
        R.push(0xae24d0); // 687c41: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 687c46: call 0x944c9f
        R.push((R.ebx >>> 0)); // 687c4b: push ebx
        R.push(0xae24d0); // 687c4c: push 0xae24d0
        R.push(0x9870e0); // 687c51: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 687c56: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 687c5b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 687c5e: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 687c64: xor eax, eax
        pc = 0x68919c; continue; // 687c66: jmp 0x68919c
      case 0x687c6b:
        R.push((R.edi >>> 0)); // 687c6b: push edi
        R.push(0x1); // 687c6c: push 1
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 687c6e: lea edx, [esp + 0x40]
        R.push(0x4); // 687c72: push 4
        R.push((R.edx >>> 0)); // 687c74: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687c75: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 687c7a: mov eax, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687c7e: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 687c81: cmp eax, ebx
        if (R.zf) { pc = 0x687cc5; continue; } // 687c83: je 0x687cc5
        pc = 0x687c85; continue;
      case 0x687c85:
        R.push(0x5ce); // 687c85: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 687c8a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 687c8f: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 687c92: mov dword ptr [esp + 0x20], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 687c96: cmp eax, ebx
        R.m.w32(((R.esp + 0x478) | 0) >>> 0, (R.ebx >>> 0)); // 687c98: mov dword ptr [esp + 0x478], ebx
        if (R.zf) { pc = 0x687cab; continue; } // 687c9f: je 0x687cab
        pc = 0x687ca1; continue;
      case 0x687ca1:
        R.push((R.esi >>> 0)); // 687ca1: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 687ca2: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 687ca4: call 0x49ee70
        pc = 0x687cad; continue; // 687ca9: jmp 0x687cad
      case 0x687cab:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 687cab: xor eax, eax
        pc = 0x687cad; continue;
      case 0x687cad:
        R.push((R.edi >>> 0)); // 687cad: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 687cae: mov ecx, eax
        R.m.w32(((R.esp + 0x47c) | 0) >>> 0, 0xffffffff); // 687cb0: mov dword ptr [esp + 0x47c], 0xffffffff
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 687cbb: mov dword ptr [esi + 8], eax
        R.call(0x4ab890, { n: 1, thisEcx: true, calleeClean: true }); // 687cbe: call 0x4ab890
        pc = 0x687cc8; continue; // 687cc3: jmp 0x687cc8
      case 0x687cc5:
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 687cc5: mov dword ptr [esi + 8], ebx
        pc = 0x687cc8; continue;
      case 0x687cc8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 687cc8: mov eax, dword ptr [esi]
        R.push((R.edi >>> 0)); // 687cca: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 687ccb: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x20) | 0) >>> 0)); // 687ccd: call dword ptr [eax + 0x20]
        R.push((R.edi >>> 0)); // 687cd0: push edi
        R.push(0x1); // 687cd1: push 1
        R.ecx = (((R.esi + 0xe2) | 0)) | 0; // 687cd3: lea ecx, [esi + 0xe2]
        R.push(0x2); // 687cd9: push 2
        R.push((R.ecx >>> 0)); // 687cdb: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687cdc: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687ce1: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687ce4: cmp eax, 1
        if (R.zf) { pc = 0x687d1c; continue; } // 687ce7: je 0x687d1c
        pc = 0x687ce9; continue;
      case 0x687ce9:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687ce9: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687ced: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 687cf4: push edx
        R.push((R.eax >>> 0)); // 687cf5: push eax
        R.push((R.ebx >>> 0)); // 687cf6: push ebx
        R.push((R.ebx >>> 0)); // 687cf7: push ebx
        R.push(0x9f15f4); // 687cf8: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687cfd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687d02: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687d05: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687d09: lea edx, [esp + 0x13c]
        R.push(0x1148); // 687d10: push 0x1148
        R.push((R.ecx >>> 0)); // 687d15: push ecx
        R.push((R.edx >>> 0)); // 687d16: push edx
        pc = 0x687c36; continue; // 687d17: jmp 0x687c36
      case 0x687d1c:
        R.push((R.edi >>> 0)); // 687d1c: push edi
        R.push(0x1); // 687d1d: push 1
        R.eax = (((R.esi + 0xe4) | 0)) | 0; // 687d1f: lea eax, [esi + 0xe4]
        R.push(0x2); // 687d25: push 2
        R.push((R.eax >>> 0)); // 687d27: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687d28: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687d2d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687d30: cmp eax, 1
        if (R.zf) { pc = 0x687d67; continue; } // 687d33: je 0x687d67
        pc = 0x687d35; continue;
      case 0x687d35:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687d35: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687d39: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 687d40: push ecx
        R.push((R.edx >>> 0)); // 687d41: push edx
        R.push((R.ebx >>> 0)); // 687d42: push ebx
        R.push((R.ebx >>> 0)); // 687d43: push ebx
        R.push(0x9f15f4); // 687d44: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687d49: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687d4e: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687d51: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687d55: lea ecx, [esp + 0x13c]
        R.push(0x114d); // 687d5c: push 0x114d
        R.push((R.eax >>> 0)); // 687d61: push eax
        pc = 0x687c35; continue; // 687d62: jmp 0x687c35
      case 0x687d67:
        R.push((R.edi >>> 0)); // 687d67: push edi
        R.push(0x1); // 687d68: push 1
        R.edx = (((R.esi + 0xe1) | 0)) | 0; // 687d6a: lea edx, [esi + 0xe1]
        R.push(0x1); // 687d70: push 1
        R.push((R.edx >>> 0)); // 687d72: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687d73: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687d78: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687d7b: cmp eax, 1
        if (R.zf) { pc = 0x687db3; continue; } // 687d7e: je 0x687db3
        pc = 0x687d80; continue;
      case 0x687d80:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687d80: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687d84: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 687d8b: push eax
        R.push((R.ecx >>> 0)); // 687d8c: push ecx
        R.push((R.ebx >>> 0)); // 687d8d: push ebx
        R.push((R.ebx >>> 0)); // 687d8e: push ebx
        R.push(0x9f15f4); // 687d8f: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687d94: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687d99: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687d9c: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687da0: lea eax, [esp + 0x13c]
        R.push(0x1152); // 687da7: push 0x1152
        R.push((R.edx >>> 0)); // 687dac: push edx
        R.push((R.eax >>> 0)); // 687dad: push eax
        pc = 0x687c36; continue; // 687dae: jmp 0x687c36
      case 0x687db3:
        R.push((R.edi >>> 0)); // 687db3: push edi
        R.push(0x1); // 687db4: push 1
        R.ecx = (((R.esi + 0x28) | 0)) | 0; // 687db6: lea ecx, [esi + 0x28]
        R.push(0x4); // 687db9: push 4
        R.push((R.ecx >>> 0)); // 687dbb: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687dbc: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687dc1: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687dc4: cmp eax, 1
        if (R.zf) { pc = 0x687dfc; continue; } // 687dc7: je 0x687dfc
        pc = 0x687dc9; continue;
      case 0x687dc9:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687dc9: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687dcd: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 687dd4: push edx
        R.push((R.eax >>> 0)); // 687dd5: push eax
        R.push((R.ebx >>> 0)); // 687dd6: push ebx
        R.push((R.ebx >>> 0)); // 687dd7: push ebx
        R.push(0x9f15f4); // 687dd8: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687ddd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687de2: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687de5: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687de9: lea edx, [esp + 0x13c]
        R.push(0x1157); // 687df0: push 0x1157
        R.push((R.ecx >>> 0)); // 687df5: push ecx
        R.push((R.edx >>> 0)); // 687df6: push edx
        pc = 0x687c36; continue; // 687df7: jmp 0x687c36
      case 0x687dfc:
        R.push((R.edi >>> 0)); // 687dfc: push edi
        R.push(0x1); // 687dfd: push 1
        R.eax = (((R.esi + 0xdd) | 0)) | 0; // 687dff: lea eax, [esi + 0xdd]
        R.push(0x4); // 687e05: push 4
        R.push((R.eax >>> 0)); // 687e07: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687e08: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687e0d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687e10: cmp eax, 1
        if (R.zf) { pc = 0x687e47; continue; } // 687e13: je 0x687e47
        pc = 0x687e15; continue;
      case 0x687e15:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687e15: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687e19: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 687e20: push ecx
        R.push((R.edx >>> 0)); // 687e21: push edx
        R.push((R.ebx >>> 0)); // 687e22: push ebx
        R.push((R.ebx >>> 0)); // 687e23: push ebx
        R.push(0x9f15f4); // 687e24: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687e29: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687e2e: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687e31: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687e35: lea ecx, [esp + 0x13c]
        R.push(0x115c); // 687e3c: push 0x115c
        R.push((R.eax >>> 0)); // 687e41: push eax
        pc = 0x687c35; continue; // 687e42: jmp 0x687c35
      case 0x687e47:
        R.push((R.edi >>> 0)); // 687e47: push edi
        R.push(0x1); // 687e48: push 1
        R.edx = (((R.esi + 0xd1) | 0)) | 0; // 687e4a: lea edx, [esi + 0xd1]
        R.push(0x8); // 687e50: push 8
        R.push((R.edx >>> 0)); // 687e52: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687e53: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687e58: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687e5b: cmp eax, 1
        if (R.zf) { pc = 0x687e93; continue; } // 687e5e: je 0x687e93
        pc = 0x687e60; continue;
      case 0x687e60:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687e60: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687e64: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 687e6b: push eax
        R.push((R.ecx >>> 0)); // 687e6c: push ecx
        R.push((R.ebx >>> 0)); // 687e6d: push ebx
        R.push((R.ebx >>> 0)); // 687e6e: push ebx
        R.push(0x9f15f4); // 687e6f: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687e74: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687e79: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687e7c: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687e80: lea eax, [esp + 0x13c]
        R.push(0x1161); // 687e87: push 0x1161
        R.push((R.edx >>> 0)); // 687e8c: push edx
        R.push((R.eax >>> 0)); // 687e8d: push eax
        pc = 0x687c36; continue; // 687e8e: jmp 0x687c36
      case 0x687e93:
        R.push((R.edi >>> 0)); // 687e93: push edi
        R.eax = (((R.esi + 0xa7) | 0)) | 0; // 687e94: lea eax, [esi + 0xa7]
        R.push(0x1); // 687e9a: push 1
        R.push(0x2); // 687e9c: push 2
        R.push((R.eax >>> 0)); // 687e9e: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687e9f: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687ea4: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687ea7: cmp eax, 1
        if (R.zf) { pc = 0x687ede; continue; } // 687eaa: je 0x687ede
        pc = 0x687eac; continue;
      case 0x687eac:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687eac: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687eb0: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 687eb7: push ecx
        R.push((R.edx >>> 0)); // 687eb8: push edx
        R.push((R.ebx >>> 0)); // 687eb9: push ebx
        R.push((R.ebx >>> 0)); // 687eba: push ebx
        R.push(0x9f15f4); // 687ebb: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687ec0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687ec5: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687ec8: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687ecc: lea ecx, [esp + 0x13c]
        R.push(0x1167); // 687ed3: push 0x1167
        R.push((R.eax >>> 0)); // 687ed8: push eax
        pc = 0x687c35; continue; // 687ed9: jmp 0x687c35
      case 0x687ede:
        R.push((R.edi >>> 0)); // 687ede: push edi
        R.push(0x1); // 687edf: push 1
        R.edx = (((R.esi + 0x52) | 0)) | 0; // 687ee1: lea edx, [esi + 0x52]
        R.push(0x1); // 687ee4: push 1
        R.push((R.edx >>> 0)); // 687ee6: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687ee7: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687eec: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687eef: cmp eax, 1
        if (R.zf) { pc = 0x687f27; continue; } // 687ef2: je 0x687f27
        pc = 0x687ef4; continue;
      case 0x687ef4:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687ef4: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687ef8: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 687eff: push eax
        R.push((R.ecx >>> 0)); // 687f00: push ecx
        R.push((R.ebx >>> 0)); // 687f01: push ebx
        R.push((R.ebx >>> 0)); // 687f02: push ebx
        R.push(0x9f15f4); // 687f03: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687f08: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687f0d: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687f10: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687f14: lea eax, [esp + 0x13c]
        R.push(0x116d); // 687f1b: push 0x116d
        R.push((R.edx >>> 0)); // 687f20: push edx
        R.push((R.eax >>> 0)); // 687f21: push eax
        pc = 0x687c36; continue; // 687f22: jmp 0x687c36
      case 0x687f27:
        R.push((R.edi >>> 0)); // 687f27: push edi
        R.push(0x1); // 687f28: push 1
        R.ecx = (((R.esi + 0x51) | 0)) | 0; // 687f2a: lea ecx, [esi + 0x51]
        R.push(0x1); // 687f2d: push 1
        R.push((R.ecx >>> 0)); // 687f2f: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687f30: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687f35: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687f38: cmp eax, 1
        if (R.zf) { pc = 0x687f70; continue; } // 687f3b: je 0x687f70
        pc = 0x687f3d; continue;
      case 0x687f3d:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 687f3d: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 687f41: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 687f48: push edx
        R.push((R.eax >>> 0)); // 687f49: push eax
        R.push((R.ebx >>> 0)); // 687f4a: push ebx
        R.push((R.ebx >>> 0)); // 687f4b: push ebx
        R.push(0x9f15f4); // 687f4c: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687f51: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687f56: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687f59: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687f5d: lea edx, [esp + 0x13c]
        R.push(0x1173); // 687f64: push 0x1173
        R.push((R.ecx >>> 0)); // 687f69: push ecx
        R.push((R.edx >>> 0)); // 687f6a: push edx
        pc = 0x687c36; continue; // 687f6b: jmp 0x687c36
      case 0x687f70:
        R.push((R.edi >>> 0)); // 687f70: push edi
        R.push(0x1); // 687f71: push 1
        R.eax = (((R.esi + 0x4b) | 0)) | 0; // 687f73: lea eax, [esi + 0x4b]
        R.push(0x1); // 687f76: push 1
        R.push((R.eax >>> 0)); // 687f78: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687f79: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687f7e: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687f81: cmp eax, 1
        if (R.zf) { pc = 0x687fb8; continue; } // 687f84: je 0x687fb8
        pc = 0x687f86; continue;
      case 0x687f86:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 687f86: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 687f8a: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 687f91: push ecx
        R.push((R.edx >>> 0)); // 687f92: push edx
        R.push((R.ebx >>> 0)); // 687f93: push ebx
        R.push((R.ebx >>> 0)); // 687f94: push ebx
        R.push(0x9f15f4); // 687f95: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687f9a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687f9f: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687fa2: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687fa6: lea ecx, [esp + 0x13c]
        R.push(0x1179); // 687fad: push 0x1179
        R.push((R.eax >>> 0)); // 687fb2: push eax
        pc = 0x687c35; continue; // 687fb3: jmp 0x687c35
      case 0x687fb8:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 687fb8: mov eax, dword ptr [0xdd7110]
        R.push((R.edi >>> 0)); // 687fbd: push edi
        R.edx = R.eax < 0 ? -1 : 0; // 687fbe: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 687fbf: xor eax, edx
        R.push(0x1); // 687fc1: push 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 687fc3: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e013, 32); // 687fc5: cmp eax, 0x3e013
        if (!R.cL) { pc = 0x688098; continue; } // 687fca: jge 0x688098
        pc = 0x687fd0; continue;
      case 0x687fd0:
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 687fd0: lea edx, [esp + 0x1b]
        R.push(0x1); // 687fd4: push 1
        R.push((R.edx >>> 0)); // 687fd6: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 687fd7: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 687fdc: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 687fdf: cmp eax, 1
        if (R.zf) { pc = 0x688017; continue; } // 687fe2: je 0x688017
        pc = 0x687fe4; continue;
      case 0x687fe4:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 687fe4: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 687fe8: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 687fef: push eax
        R.push((R.ecx >>> 0)); // 687ff0: push ecx
        R.push((R.ebx >>> 0)); // 687ff1: push ebx
        R.push((R.ebx >>> 0)); // 687ff2: push ebx
        R.push(0x9f15f4); // 687ff3: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687ff8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687ffd: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688000: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688004: lea eax, [esp + 0x13c]
        R.push(0x118c); // 68800b: push 0x118c
        R.push((R.edx >>> 0)); // 688010: push edx
        R.push((R.eax >>> 0)); // 688011: push eax
        pc = 0x687c36; continue; // 688012: jmp 0x687c36
      case 0x688017:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 688017: movsx ecx, byte ptr [esp + 0x13]
        R.push((R.edi >>> 0)); // 68801c: push edi
        R.push(0x1); // 68801d: push 1
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 68801f: lea edx, [esp + 0x1b]
        R.push(0x1); // 688023: push 1
        R.push((R.edx >>> 0)); // 688025: push edx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 688026: mov dword ptr [esi + 0x4c], ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688029: call 0x945bfe
        R.push((R.edi >>> 0)); // 68802e: push edi
        R.push(0x1); // 68802f: push 1
        R.eax = (((R.esp + 0x2b) | 0)) | 0; // 688031: lea eax, [esp + 0x2b]
        R.push(0x1); // 688035: push 1
        R.push((R.eax >>> 0)); // 688037: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688038: call 0x945bfe
        R.push((R.edi >>> 0)); // 68803d: push edi
        R.push(0x1); // 68803e: push 1
        R.ecx = (((R.esp + 0x3b) | 0)) | 0; // 688040: lea ecx, [esp + 0x3b]
        R.push(0x1); // 688044: push 1
        R.push((R.ecx >>> 0)); // 688046: push ecx
        R.call(0x945bfe, { n: 12, thisEcx: true, calleeClean: false }); // 688047: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 68804c: add esp, 0x30
        pc = 0x68804f; continue;
      case 0x68804f:
        R.push((R.edi >>> 0)); // 68804f: push edi
        R.push(0x1); // 688050: push 1
        R.ecx = (((R.esi + 0x24) | 0)) | 0; // 688052: lea ecx, [esi + 0x24]
        R.push(0x4); // 688055: push 4
        R.push((R.ecx >>> 0)); // 688057: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688058: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68805d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688060: cmp eax, 1
        if (R.zf) { pc = 0x6880de; continue; } // 688063: je 0x6880de
        pc = 0x688065; continue;
      case 0x688065:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688065: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688069: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688070: push edx
        R.push((R.eax >>> 0)); // 688071: push eax
        R.push((R.ebx >>> 0)); // 688072: push ebx
        R.push((R.ebx >>> 0)); // 688073: push ebx
        R.push(0x9f15f4); // 688074: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688079: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68807e: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688081: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688085: lea edx, [esp + 0x13c]
        R.push(0x11a2); // 68808c: push 0x11a2
        R.push((R.ecx >>> 0)); // 688091: push ecx
        R.push((R.edx >>> 0)); // 688092: push edx
        pc = 0x687c36; continue; // 688093: jmp 0x687c36
      case 0x688098:
        R.edx = (((R.esi + 0x4c) | 0)) | 0; // 688098: lea edx, [esi + 0x4c]
        R.push(0x4); // 68809b: push 4
        R.push((R.edx >>> 0)); // 68809d: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68809e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6880a3: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6880a6: cmp eax, 1
        if (R.zf) { pc = 0x68804f; continue; } // 6880a9: je 0x68804f
        pc = 0x6880ab; continue;
      case 0x6880ab:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6880ab: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6880af: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6880b6: push eax
        R.push((R.ecx >>> 0)); // 6880b7: push ecx
        R.push((R.ebx >>> 0)); // 6880b8: push ebx
        R.push((R.ebx >>> 0)); // 6880b9: push ebx
        R.push(0x9f15f4); // 6880ba: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6880bf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6880c4: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6880c7: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6880cb: lea eax, [esp + 0x13c]
        R.push(0x119a); // 6880d2: push 0x119a
        R.push((R.edx >>> 0)); // 6880d7: push edx
        R.push((R.eax >>> 0)); // 6880d8: push eax
        pc = 0x687c36; continue; // 6880d9: jmp 0x687c36
      case 0x6880de:
        R.push((R.edi >>> 0)); // 6880de: push edi
        R.push(0x1); // 6880df: push 1
        R.eax = (((R.esi + 0x49) | 0)) | 0; // 6880e1: lea eax, [esi + 0x49]
        R.push(0x1); // 6880e4: push 1
        R.push((R.eax >>> 0)); // 6880e6: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6880e7: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6880ec: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6880ef: cmp eax, 1
        if (R.zf) { pc = 0x688126; continue; } // 6880f2: je 0x688126
        pc = 0x6880f4; continue;
      case 0x6880f4:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6880f4: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 6880f8: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 6880ff: push ecx
        R.push((R.edx >>> 0)); // 688100: push edx
        R.push((R.ebx >>> 0)); // 688101: push ebx
        R.push((R.ebx >>> 0)); // 688102: push ebx
        R.push(0x9f15f4); // 688103: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688108: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68810d: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688110: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688114: lea ecx, [esp + 0x13c]
        R.push(0x11a8); // 68811b: push 0x11a8
        R.push((R.eax >>> 0)); // 688120: push eax
        pc = 0x687c35; continue; // 688121: jmp 0x687c35
      case 0x688126:
        R.push((R.edi >>> 0)); // 688126: push edi
        R.push(0x1); // 688127: push 1
        R.edx = (((R.esi + 0x4a) | 0)) | 0; // 688129: lea edx, [esi + 0x4a]
        R.push(0x1); // 68812c: push 1
        R.push((R.edx >>> 0)); // 68812e: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68812f: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688134: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688137: cmp eax, 1
        if (R.zf) { pc = 0x68816f; continue; } // 68813a: je 0x68816f
        pc = 0x68813c; continue;
      case 0x68813c:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 68813c: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688140: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688147: push eax
        R.push((R.ecx >>> 0)); // 688148: push ecx
        R.push((R.ebx >>> 0)); // 688149: push ebx
        R.push((R.ebx >>> 0)); // 68814a: push ebx
        R.push(0x9f15f4); // 68814b: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688150: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688155: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688158: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68815c: lea eax, [esp + 0x13c]
        R.push(0x11ae); // 688163: push 0x11ae
        R.push((R.edx >>> 0)); // 688168: push edx
        R.push((R.eax >>> 0)); // 688169: push eax
        pc = 0x687c36; continue; // 68816a: jmp 0x687c36
      case 0x68816f:
        R.push((R.edi >>> 0)); // 68816f: push edi
        R.push(0x1); // 688170: push 1
        R.ecx = (((R.esi + 0xb6) | 0)) | 0; // 688172: lea ecx, [esi + 0xb6]
        R.push(0x2); // 688178: push 2
        R.push((R.ecx >>> 0)); // 68817a: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68817b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688180: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688183: cmp eax, 1
        if (R.zf) { pc = 0x6881bb; continue; } // 688186: je 0x6881bb
        pc = 0x688188; continue;
      case 0x688188:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688188: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68818c: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688193: push edx
        R.push((R.eax >>> 0)); // 688194: push eax
        R.push((R.ebx >>> 0)); // 688195: push ebx
        R.push((R.ebx >>> 0)); // 688196: push ebx
        R.push(0x9f15f4); // 688197: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68819c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6881a1: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6881a4: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 6881a8: lea edx, [esp + 0x13c]
        R.push(0x11b4); // 6881af: push 0x11b4
        R.push((R.ecx >>> 0)); // 6881b4: push ecx
        R.push((R.edx >>> 0)); // 6881b5: push edx
        pc = 0x687c36; continue; // 6881b6: jmp 0x687c36
      case 0x6881bb:
        R.push((R.edi >>> 0)); // 6881bb: push edi
        R.push(0x1); // 6881bc: push 1
        R.eax = (((R.esi + 0xb8) | 0)) | 0; // 6881be: lea eax, [esi + 0xb8]
        R.push(0x2); // 6881c4: push 2
        R.push((R.eax >>> 0)); // 6881c6: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6881c7: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6881cc: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6881cf: cmp eax, 1
        if (R.zf) { pc = 0x688206; continue; } // 6881d2: je 0x688206
        pc = 0x6881d4; continue;
      case 0x6881d4:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6881d4: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 6881d8: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 6881df: push ecx
        R.push((R.edx >>> 0)); // 6881e0: push edx
        R.push((R.ebx >>> 0)); // 6881e1: push ebx
        R.push((R.ebx >>> 0)); // 6881e2: push ebx
        R.push(0x9f15f4); // 6881e3: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6881e8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6881ed: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6881f0: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6881f4: lea ecx, [esp + 0x13c]
        R.push(0x11ba); // 6881fb: push 0x11ba
        R.push((R.eax >>> 0)); // 688200: push eax
        pc = 0x687c35; continue; // 688201: jmp 0x687c35
      case 0x688206:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 688206: mov eax, dword ptr [0xdd7110]
        R.push((R.edi >>> 0)); // 68820b: push edi
        R.edx = R.eax < 0 ? -1 : 0; // 68820c: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 68820d: xor eax, edx
        R.push(0x1); // 68820f: push 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 688211: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e013, 32); // 688213: cmp eax, 0x3e013
        if (!R.cL) { pc = 0x6882e9; continue; } // 688218: jge 0x6882e9
        pc = 0x68821e; continue;
      case 0x68821e:
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 68821e: lea edx, [esp + 0x1b]
        R.push(0x1); // 688222: push 1
        R.push((R.edx >>> 0)); // 688224: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688225: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68822a: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 68822d: cmp eax, 1
        if (R.zf) { pc = 0x688265; continue; } // 688230: je 0x688265
        pc = 0x688232; continue;
      case 0x688232:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688232: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688236: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 68823d: push eax
        R.push((R.ecx >>> 0)); // 68823e: push ecx
        R.push((R.ebx >>> 0)); // 68823f: push ebx
        R.push((R.ebx >>> 0)); // 688240: push ebx
        R.push(0x9f15f4); // 688241: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688246: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68824b: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 68824e: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688252: lea eax, [esp + 0x13c]
        R.push(0x11ce); // 688259: push 0x11ce
        R.push((R.edx >>> 0)); // 68825e: push edx
        R.push((R.eax >>> 0)); // 68825f: push eax
        pc = 0x687c36; continue; // 688260: jmp 0x687c36
      case 0x688265:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 688265: movsx ecx, byte ptr [esp + 0x13]
        R.push((R.edi >>> 0)); // 68826a: push edi
        R.push(0x1); // 68826b: push 1
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 68826d: lea edx, [esp + 0x1b]
        R.push(0x1); // 688271: push 1
        R.push((R.edx >>> 0)); // 688273: push edx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 688274: mov dword ptr [esi + 0x45], ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688277: call 0x945bfe
        R.push((R.edi >>> 0)); // 68827c: push edi
        R.push(0x1); // 68827d: push 1
        R.eax = (((R.esp + 0x2b) | 0)) | 0; // 68827f: lea eax, [esp + 0x2b]
        R.push(0x1); // 688283: push 1
        R.push((R.eax >>> 0)); // 688285: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688286: call 0x945bfe
        R.push((R.edi >>> 0)); // 68828b: push edi
        R.push(0x1); // 68828c: push 1
        R.ecx = (((R.esp + 0x3b) | 0)) | 0; // 68828e: lea ecx, [esp + 0x3b]
        R.push(0x1); // 688292: push 1
        R.push((R.ecx >>> 0)); // 688294: push ecx
        R.call(0x945bfe, { n: 12, thisEcx: true, calleeClean: false }); // 688295: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 68829a: add esp, 0x30
        pc = 0x68829d; continue;
      case 0x68829d:
        R.push((R.edi >>> 0)); // 68829d: push edi
        R.push(0x1); // 68829e: push 1
        R.ecx = (((R.esi + 0xb5) | 0)) | 0; // 6882a0: lea ecx, [esi + 0xb5]
        R.push(0x1); // 6882a6: push 1
        R.push((R.ecx >>> 0)); // 6882a8: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6882a9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6882ae: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6882b1: cmp eax, 1
        if (R.zf) { pc = 0x68832f; continue; } // 6882b4: je 0x68832f
        pc = 0x6882b6; continue;
      case 0x6882b6:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6882b6: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6882ba: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 6882c1: push edx
        R.push((R.eax >>> 0)); // 6882c2: push eax
        R.push((R.ebx >>> 0)); // 6882c3: push ebx
        R.push((R.ebx >>> 0)); // 6882c4: push ebx
        R.push(0x9f15f4); // 6882c5: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6882ca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6882cf: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6882d2: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 6882d6: lea edx, [esp + 0x13c]
        R.push(0x11e5); // 6882dd: push 0x11e5
        R.push((R.ecx >>> 0)); // 6882e2: push ecx
        R.push((R.edx >>> 0)); // 6882e3: push edx
        pc = 0x687c36; continue; // 6882e4: jmp 0x687c36
      case 0x6882e9:
        R.edx = (((R.esi + 0x45) | 0)) | 0; // 6882e9: lea edx, [esi + 0x45]
        R.push(0x4); // 6882ec: push 4
        R.push((R.edx >>> 0)); // 6882ee: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6882ef: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6882f4: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6882f7: cmp eax, 1
        if (R.zf) { pc = 0x68829d; continue; } // 6882fa: je 0x68829d
        pc = 0x6882fc; continue;
      case 0x6882fc:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6882fc: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688300: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688307: push eax
        R.push((R.ecx >>> 0)); // 688308: push ecx
        R.push((R.ebx >>> 0)); // 688309: push ebx
        R.push((R.ebx >>> 0)); // 68830a: push ebx
        R.push(0x9f15f4); // 68830b: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688310: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688315: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688318: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68831c: lea eax, [esp + 0x13c]
        R.push(0x11dc); // 688323: push 0x11dc
        R.push((R.edx >>> 0)); // 688328: push edx
        R.push((R.eax >>> 0)); // 688329: push eax
        pc = 0x687c36; continue; // 68832a: jmp 0x687c36
      case 0x68832f:
        R.push((R.edi >>> 0)); // 68832f: push edi
        R.eax = (((R.esi + 0x3c) | 0)) | 0; // 688330: lea eax, [esi + 0x3c]
        R.push(0x1); // 688333: push 1
        R.push(0x2); // 688335: push 2
        R.push((R.eax >>> 0)); // 688337: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688338: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68833d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688340: cmp eax, 1
        if (R.zf) { pc = 0x688378; continue; } // 688343: je 0x688378
        pc = 0x688345; continue;
      case 0x688345:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688345: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688349: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688350: push eax
        R.push((R.ecx >>> 0)); // 688351: push ecx
        R.push((R.ebx >>> 0)); // 688352: push ebx
        R.push((R.ebx >>> 0)); // 688353: push ebx
        R.push(0x9f15f4); // 688354: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688359: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68835e: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688361: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688365: lea eax, [esp + 0x13c]
        R.push(0x11eb); // 68836c: push 0x11eb
        R.push((R.edx >>> 0)); // 688371: push edx
        R.push((R.eax >>> 0)); // 688372: push eax
        pc = 0x687c36; continue; // 688373: jmp 0x687c36
      case 0x688378:
        R.push((R.edi >>> 0)); // 688378: push edi
        R.ebp = (((R.esi + 0x3e) | 0)) | 0; // 688379: lea ebp, [esi + 0x3e]
        R.push(0x1); // 68837c: push 1
        R.push(0x2); // 68837e: push 2
        R.push((R.ebp >>> 0)); // 688380: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688381: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688386: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688389: cmp eax, 1
        if (R.zf) { pc = 0x6883c0; continue; } // 68838c: je 0x6883c0
        pc = 0x68838e; continue;
      case 0x68838e:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68838e: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688392: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688399: push ecx
        R.push((R.edx >>> 0)); // 68839a: push edx
        R.push((R.ebx >>> 0)); // 68839b: push ebx
        R.push((R.ebx >>> 0)); // 68839c: push ebx
        R.push(0x9f15f4); // 68839d: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6883a2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6883a7: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6883aa: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6883ae: lea ecx, [esp + 0x13c]
        R.push(0x11f1); // 6883b5: push 0x11f1
        R.push((R.eax >>> 0)); // 6883ba: push eax
        pc = 0x687c35; continue; // 6883bb: jmp 0x687c35
      case 0x6883c0:
        R.push((R.edi >>> 0)); // 6883c0: push edi
        R.push(0x1); // 6883c1: push 1
        R.edx = (((R.esi + 0x40) | 0)) | 0; // 6883c3: lea edx, [esi + 0x40]
        R.push(0x2); // 6883c6: push 2
        R.push((R.edx >>> 0)); // 6883c8: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6883c9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6883ce: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6883d1: cmp eax, 1
        if (R.zf) { pc = 0x688409; continue; } // 6883d4: je 0x688409
        pc = 0x6883d6; continue;
      case 0x6883d6:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6883d6: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6883da: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6883e1: push eax
        R.push((R.ecx >>> 0)); // 6883e2: push ecx
        R.push((R.ebx >>> 0)); // 6883e3: push ebx
        R.push((R.ebx >>> 0)); // 6883e4: push ebx
        R.push(0x9f15f4); // 6883e5: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6883ea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6883ef: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6883f2: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6883f6: lea eax, [esp + 0x13c]
        R.push(0x11f7); // 6883fd: push 0x11f7
        R.push((R.edx >>> 0)); // 688402: push edx
        R.push((R.eax >>> 0)); // 688403: push eax
        pc = 0x687c36; continue; // 688404: jmp 0x687c36
      case 0x688409:
        R.push((R.edi >>> 0)); // 688409: push edi
        R.push(0x1); // 68840a: push 1
        R.ecx = (((R.esi + 0x43) | 0)) | 0; // 68840c: lea ecx, [esi + 0x43]
        R.push(0x1); // 68840f: push 1
        R.push((R.ecx >>> 0)); // 688411: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688412: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688417: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 68841a: cmp eax, 1
        if (R.zf) { pc = 0x688452; continue; } // 68841d: je 0x688452
        pc = 0x68841f; continue;
      case 0x68841f:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 68841f: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688423: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 68842a: push edx
        R.push((R.eax >>> 0)); // 68842b: push eax
        R.push((R.ebx >>> 0)); // 68842c: push ebx
        R.push((R.ebx >>> 0)); // 68842d: push ebx
        R.push(0x9f15f4); // 68842e: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688433: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688438: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68843b: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68843f: lea edx, [esp + 0x13c]
        R.push(0x11fe); // 688446: push 0x11fe
        R.push((R.ecx >>> 0)); // 68844b: push ecx
        R.push((R.edx >>> 0)); // 68844c: push edx
        pc = 0x687c36; continue; // 68844d: jmp 0x687c36
      case 0x688452:
        R.push((R.edi >>> 0)); // 688452: push edi
        R.push(0x1); // 688453: push 1
        R.eax = (((R.esi + 0x42) | 0)) | 0; // 688455: lea eax, [esi + 0x42]
        R.push(0x1); // 688458: push 1
        R.push((R.eax >>> 0)); // 68845a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68845b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688460: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688463: cmp eax, 1
        if (R.zf) { pc = 0x68849a; continue; } // 688466: je 0x68849a
        pc = 0x688468; continue;
      case 0x688468:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688468: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68846c: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688473: push ecx
        R.push((R.edx >>> 0)); // 688474: push edx
        R.push((R.ebx >>> 0)); // 688475: push ebx
        R.push((R.ebx >>> 0)); // 688476: push ebx
        R.push(0x9f15f4); // 688477: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68847c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688481: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688484: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688488: lea ecx, [esp + 0x13c]
        R.push(0x1205); // 68848f: push 0x1205
        R.push((R.eax >>> 0)); // 688494: push eax
        pc = 0x687c35; continue; // 688495: jmp 0x687c35
      case 0x68849a:
        R.push((R.edi >>> 0)); // 68849a: push edi
        R.push(0x1); // 68849b: push 1
        R.edx = (((R.esi + 0x3a) | 0)) | 0; // 68849d: lea edx, [esi + 0x3a]
        R.push(0x2); // 6884a0: push 2
        R.push((R.edx >>> 0)); // 6884a2: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6884a3: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6884a8: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6884ab: cmp eax, 1
        if (R.zf) { pc = 0x6884e3; continue; } // 6884ae: je 0x6884e3
        pc = 0x6884b0; continue;
      case 0x6884b0:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6884b0: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6884b4: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6884bb: push eax
        R.push((R.ecx >>> 0)); // 6884bc: push ecx
        R.push((R.ebx >>> 0)); // 6884bd: push ebx
        R.push((R.ebx >>> 0)); // 6884be: push ebx
        R.push(0x9f15f4); // 6884bf: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6884c4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6884c9: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6884cc: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6884d0: lea eax, [esp + 0x13c]
        R.push(0x120c); // 6884d7: push 0x120c
        R.push((R.edx >>> 0)); // 6884dc: push edx
        R.push((R.eax >>> 0)); // 6884dd: push eax
        pc = 0x687c36; continue; // 6884de: jmp 0x687c36
      case 0x6884e3:
        R.push((R.edi >>> 0)); // 6884e3: push edi
        R.push(0x1); // 6884e4: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 6884e6: lea ecx, [esp + 0x30]
        R.push(0x4); // 6884ea: push 4
        R.push((R.ecx >>> 0)); // 6884ec: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6884ed: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6884f2: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6884f5: cmp eax, 1
        if (R.zf) { pc = 0x68852d; continue; } // 6884f8: je 0x68852d
        pc = 0x6884fa; continue;
      case 0x6884fa:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6884fa: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6884fe: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688505: push edx
        R.push((R.eax >>> 0)); // 688506: push eax
        R.push((R.ebx >>> 0)); // 688507: push ebx
        R.push((R.ebx >>> 0)); // 688508: push ebx
        R.push(0x9f15f4); // 688509: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68850e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688513: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688516: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68851a: lea edx, [esp + 0x13c]
        R.push(0x1213); // 688521: push 0x1213
        R.push((R.ecx >>> 0)); // 688526: push ecx
        R.push((R.edx >>> 0)); // 688527: push edx
        pc = 0x687c36; continue; // 688528: jmp 0x687c36
      case 0x68852d:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 68852d: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 688531: cmp eax, -1
        if (R.zf) { pc = 0x68854d; continue; } // 688534: je 0x68854d
        pc = 0x688536; continue;
      case 0x688536:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 688536: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 688539: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 68853c: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68853f: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 688541: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 688546: add ecx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 688548: mov dword ptr [esi + 4], ecx
        pc = 0x688550; continue; // 68854b: jmp 0x688550
      case 0x68854d:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 68854d: mov dword ptr [esi + 4], ebx
        pc = 0x688550; continue;
      case 0x688550:
        R.push((R.edi >>> 0)); // 688550: push edi
        R.ebx = (((R.esi + 0xa9) | 0)) | 0; // 688551: lea ebx, [esi + 0xa9]
        R.push(0x1); // 688557: push 1
        R.push(0x2); // 688559: push 2
        R.push((R.ebx >>> 0)); // 68855b: push ebx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68855c: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688561: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688564: cmp eax, 1
        if (R.zf) { pc = 0x68859d; continue; } // 688567: je 0x68859d
        pc = 0x688569; continue;
      case 0x688569:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688569: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68856d: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688574: push edx
        R.push((R.eax >>> 0)); // 688575: push eax
        R.push(0x0); // 688576: push 0
        R.push(0x0); // 688578: push 0
        R.push(0x9f15f4); // 68857a: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68857f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688584: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688587: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68858b: lea edx, [esp + 0x13c]
        R.push(0x1222); // 688592: push 0x1222
        R.push((R.ecx >>> 0)); // 688597: push ecx
        pc = 0x6890af; continue; // 688598: jmp 0x6890af
      case 0x68859d:
        R.push((R.edi >>> 0)); // 68859d: push edi
        R.push(0x1); // 68859e: push 1
        R.eax = (((R.esi + 0xc2) | 0)) | 0; // 6885a0: lea eax, [esi + 0xc2]
        R.push(0x1); // 6885a6: push 1
        R.push((R.eax >>> 0)); // 6885a8: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6885a9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6885ae: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6885b1: cmp eax, 1
        if (R.zf) { pc = 0x6885eb; continue; } // 6885b4: je 0x6885eb
        pc = 0x6885b6; continue;
      case 0x6885b6:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6885b6: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 6885ba: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 6885c1: push ecx
        R.push((R.edx >>> 0)); // 6885c2: push edx
        R.push(0x0); // 6885c3: push 0
        R.push(0x0); // 6885c5: push 0
        R.push(0x9f15f4); // 6885c7: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6885cc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6885d1: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6885d4: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6885d8: lea ecx, [esp + 0x13c]
        R.push(0x1229); // 6885df: push 0x1229
        R.push((R.eax >>> 0)); // 6885e4: push eax
        R.push((R.ecx >>> 0)); // 6885e5: push ecx
        pc = 0x6890b0; continue; // 6885e6: jmp 0x6890b0
      case 0x6885eb:
        R.push((R.edi >>> 0)); // 6885eb: push edi
        R.push(0x1); // 6885ec: push 1
        R.edx = (((R.esi + 0xc3) | 0)) | 0; // 6885ee: lea edx, [esi + 0xc3]
        R.push(0x1); // 6885f4: push 1
        R.push((R.edx >>> 0)); // 6885f6: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6885f7: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6885fc: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6885ff: cmp eax, 1
        if (R.zf) { pc = 0x688639; continue; } // 688602: je 0x688639
        pc = 0x688604; continue;
      case 0x688604:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688604: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688608: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 68860f: push eax
        R.push((R.ecx >>> 0)); // 688610: push ecx
        R.push(0x0); // 688611: push 0
        R.push(0x0); // 688613: push 0
        R.push(0x9f15f4); // 688615: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68861a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68861f: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688622: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688626: lea eax, [esp + 0x13c]
        R.push(0x1230); // 68862d: push 0x1230
        R.push((R.edx >>> 0)); // 688632: push edx
        R.push((R.eax >>> 0)); // 688633: push eax
        pc = 0x6890b0; continue; // 688634: jmp 0x6890b0
      case 0x688639:
        R.push((R.edi >>> 0)); // 688639: push edi
        R.push(0x1); // 68863a: push 1
        R.ecx = (((R.esi + 0xc4) | 0)) | 0; // 68863c: lea ecx, [esi + 0xc4]
        R.push(0x1); // 688642: push 1
        R.push((R.ecx >>> 0)); // 688644: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688645: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68864a: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 68864d: cmp eax, 1
        if (R.zf) { pc = 0x688686; continue; } // 688650: je 0x688686
        pc = 0x688652; continue;
      case 0x688652:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688652: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688656: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 68865d: push edx
        R.push((R.eax >>> 0)); // 68865e: push eax
        R.push(0x0); // 68865f: push 0
        R.push(0x0); // 688661: push 0
        R.push(0x9f15f4); // 688663: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688668: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68866d: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688670: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688674: lea edx, [esp + 0x13c]
        R.push(0x1237); // 68867b: push 0x1237
        R.push((R.ecx >>> 0)); // 688680: push ecx
        pc = 0x6890af; continue; // 688681: jmp 0x6890af
      case 0x688686:
        R.push((R.edi >>> 0)); // 688686: push edi
        R.push(0x1); // 688687: push 1
        R.eax = (((R.esi + 0xc5) | 0)) | 0; // 688689: lea eax, [esi + 0xc5]
        R.push(0x4); // 68868f: push 4
        R.push((R.eax >>> 0)); // 688691: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688692: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688697: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 68869a: cmp eax, 1
        if (R.zf) { pc = 0x6886d4; continue; } // 68869d: je 0x6886d4
        pc = 0x68869f; continue;
      case 0x68869f:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68869f: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 6886a3: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 6886aa: push ecx
        R.push((R.edx >>> 0)); // 6886ab: push edx
        R.push(0x0); // 6886ac: push 0
        R.push(0x0); // 6886ae: push 0
        R.push(0x9f15f4); // 6886b0: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6886b5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6886ba: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6886bd: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6886c1: lea ecx, [esp + 0x13c]
        R.push(0x123e); // 6886c8: push 0x123e
        R.push((R.eax >>> 0)); // 6886cd: push eax
        R.push((R.ecx >>> 0)); // 6886ce: push ecx
        pc = 0x6890b0; continue; // 6886cf: jmp 0x6890b0
      case 0x6886d4:
        R.push((R.edi >>> 0)); // 6886d4: push edi
        R.push(0x1); // 6886d5: push 1
        R.edx = (((R.esi + 0xbe) | 0)) | 0; // 6886d7: lea edx, [esi + 0xbe]
        R.push(0x4); // 6886dd: push 4
        R.push((R.edx >>> 0)); // 6886df: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6886e0: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6886e5: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6886e8: cmp eax, 1
        if (R.zf) { pc = 0x688722; continue; } // 6886eb: je 0x688722
        pc = 0x6886ed; continue;
      case 0x6886ed:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6886ed: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6886f1: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6886f8: push eax
        R.push((R.ecx >>> 0)); // 6886f9: push ecx
        R.push(0x0); // 6886fa: push 0
        R.push(0x0); // 6886fc: push 0
        R.push(0x9f15f4); // 6886fe: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688703: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688708: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 68870b: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68870f: lea eax, [esp + 0x13c]
        R.push(0x1245); // 688716: push 0x1245
        R.push((R.edx >>> 0)); // 68871b: push edx
        R.push((R.eax >>> 0)); // 68871c: push eax
        pc = 0x6890b0; continue; // 68871d: jmp 0x6890b0
      case 0x688722:
        R.push((R.edi >>> 0)); // 688722: push edi
        R.push(0x1); // 688723: push 1
        R.ecx = (((R.esi + 0xd9) | 0)) | 0; // 688725: lea ecx, [esi + 0xd9]
        R.push(0x2); // 68872b: push 2
        R.push((R.ecx >>> 0)); // 68872d: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68872e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688733: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688736: cmp eax, 1
        if (R.zf) { pc = 0x68876f; continue; } // 688739: je 0x68876f
        pc = 0x68873b; continue;
      case 0x68873b:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 68873b: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68873f: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688746: push edx
        R.push((R.eax >>> 0)); // 688747: push eax
        R.push(0x0); // 688748: push 0
        R.push(0x0); // 68874a: push 0
        R.push(0x9f15f4); // 68874c: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688751: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688756: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688759: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68875d: lea edx, [esp + 0x13c]
        R.push(0x124c); // 688764: push 0x124c
        R.push((R.ecx >>> 0)); // 688769: push ecx
        pc = 0x6890af; continue; // 68876a: jmp 0x6890af
      case 0x68876f:
        R.push((R.edi >>> 0)); // 68876f: push edi
        R.push(0x1); // 688770: push 1
        R.eax = (((R.esi + 0xdb) | 0)) | 0; // 688772: lea eax, [esi + 0xdb]
        R.push(0x2); // 688778: push 2
        R.push((R.eax >>> 0)); // 68877a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68877b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688780: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688783: cmp eax, 1
        if (R.zf) { pc = 0x6887bd; continue; } // 688786: je 0x6887bd
        pc = 0x688788; continue;
      case 0x688788:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688788: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68878c: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688793: push ecx
        R.push((R.edx >>> 0)); // 688794: push edx
        R.push(0x0); // 688795: push 0
        R.push(0x0); // 688797: push 0
        R.push(0x9f15f4); // 688799: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68879e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6887a3: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6887a6: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6887aa: lea ecx, [esp + 0x13c]
        R.push(0x1253); // 6887b1: push 0x1253
        R.push((R.eax >>> 0)); // 6887b6: push eax
        R.push((R.ecx >>> 0)); // 6887b7: push ecx
        pc = 0x6890b0; continue; // 6887b8: jmp 0x6890b0
      case 0x6887bd:
        R.push((R.edi >>> 0)); // 6887bd: push edi
        R.push(0x1); // 6887be: push 1
        R.edx = (((R.esi + 0xab) | 0)) | 0; // 6887c0: lea edx, [esi + 0xab]
        R.push(0x2); // 6887c6: push 2
        R.push((R.edx >>> 0)); // 6887c8: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6887c9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6887ce: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6887d1: cmp eax, 1
        if (R.zf) { pc = 0x68880b; continue; } // 6887d4: je 0x68880b
        pc = 0x6887d6; continue;
      case 0x6887d6:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6887d6: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6887da: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6887e1: push eax
        R.push((R.ecx >>> 0)); // 6887e2: push ecx
        R.push(0x0); // 6887e3: push 0
        R.push(0x0); // 6887e5: push 0
        R.push(0x9f15f4); // 6887e7: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6887ec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6887f1: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6887f4: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6887f8: lea eax, [esp + 0x13c]
        R.push(0x125a); // 6887ff: push 0x125a
        R.push((R.edx >>> 0)); // 688804: push edx
        R.push((R.eax >>> 0)); // 688805: push eax
        pc = 0x6890b0; continue; // 688806: jmp 0x6890b0
      case 0x68880b:
        R.push((R.edi >>> 0)); // 68880b: push edi
        R.push(0x1); // 68880c: push 1
        R.ecx = (((R.esi + 0x1c) | 0)) | 0; // 68880e: lea ecx, [esi + 0x1c]
        R.push(0x4); // 688811: push 4
        R.push((R.ecx >>> 0)); // 688813: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688814: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688819: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 68881c: cmp eax, 1
        if (R.zf) { pc = 0x688855; continue; } // 68881f: je 0x688855
        pc = 0x688821; continue;
      case 0x688821:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688821: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688825: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 68882c: push edx
        R.push((R.eax >>> 0)); // 68882d: push eax
        R.push(0x0); // 68882e: push 0
        R.push(0x0); // 688830: push 0
        R.push(0x9f15f4); // 688832: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688837: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68883c: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68883f: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688843: lea edx, [esp + 0x13c]
        R.push(0x1261); // 68884a: push 0x1261
        R.push((R.ecx >>> 0)); // 68884f: push ecx
        pc = 0x6890af; continue; // 688850: jmp 0x6890af
      case 0x688855:
        R.push((R.edi >>> 0)); // 688855: push edi
        R.push(0x1); // 688856: push 1
        R.eax = (((R.esi + 0x20) | 0)) | 0; // 688858: lea eax, [esi + 0x20]
        R.push(0x4); // 68885b: push 4
        R.push((R.eax >>> 0)); // 68885d: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 68885e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688863: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688866: cmp eax, 1
        if (R.zf) { pc = 0x6888a0; continue; } // 688869: je 0x6888a0
        pc = 0x68886b; continue;
      case 0x68886b:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68886b: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68886f: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688876: push ecx
        R.push((R.edx >>> 0)); // 688877: push edx
        R.push(0x0); // 688878: push 0
        R.push(0x0); // 68887a: push 0
        R.push(0x9f15f4); // 68887c: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688881: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688886: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688889: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 68888d: lea ecx, [esp + 0x13c]
        R.push(0x1268); // 688894: push 0x1268
        R.push((R.eax >>> 0)); // 688899: push eax
        R.push((R.ecx >>> 0)); // 68889a: push ecx
        pc = 0x6890b0; continue; // 68889b: jmp 0x6890b0
      case 0x6888a0:
        R.push((R.edi >>> 0)); // 6888a0: push edi
        R.push(0x1); // 6888a1: push 1
        R.edx = (((R.esi + 0xe6) | 0)) | 0; // 6888a3: lea edx, [esi + 0xe6]
        R.push(0x4); // 6888a9: push 4
        R.push((R.edx >>> 0)); // 6888ab: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6888ac: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6888b1: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 6888b4: cmp eax, 1
        if (R.zf) { pc = 0x6888ee; continue; } // 6888b7: je 0x6888ee
        pc = 0x6888b9; continue;
      case 0x6888b9:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6888b9: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6888bd: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6888c4: push eax
        R.push((R.ecx >>> 0)); // 6888c5: push ecx
        R.push(0x0); // 6888c6: push 0
        R.push(0x0); // 6888c8: push 0
        R.push(0x9f15f4); // 6888ca: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6888cf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6888d4: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 6888d7: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 6888db: lea eax, [esp + 0x13c]
        R.push(0x126f); // 6888e2: push 0x126f
        R.push((R.edx >>> 0)); // 6888e7: push edx
        R.push((R.eax >>> 0)); // 6888e8: push eax
        pc = 0x6890b0; continue; // 6888e9: jmp 0x6890b0
      case 0x6888ee:
        R.eax = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6888ee: movsx eax, word ptr [ebx]
        R.ecx = ((R.eax >>> 0)) | 0; // 6888f1: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6888f3: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6888f6: add ecx, eax
        R.push((R.ecx >>> 0)); // 6888f8: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 6888f9: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6888fe: add esp, 4
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 688901: mov dword ptr [esi + 0xba], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688907: test eax, eax
        if (!R.zf) { pc = 0x68893f; continue; } // 688909: jne 0x68893f
        pc = 0x68890b; continue;
      case 0x68890b:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 68890b: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68890f: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688916: push edx
        R.push((R.eax >>> 0)); // 688917: push eax
        R.push(0x0); // 688918: push 0
        R.push(0x0); // 68891a: push 0
        R.push(0x9f15f4); // 68891c: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688921: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688926: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688929: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 68892d: lea edx, [esp + 0x13c]
        R.push(0x1276); // 688934: push 0x1276
        R.push((R.ecx >>> 0)); // 688939: push ecx
        pc = 0x6890af; continue; // 68893a: jmp 0x6890af
      case 0x68893f:
        R.ecx = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 68893f: movsx ecx, word ptr [ebx]
        R.push((R.edi >>> 0)); // 688942: push edi
        R.push((R.ecx >>> 0)); // 688943: push ecx
        R.push(0x41); // 688944: push 0x41
        R.push((R.eax >>> 0)); // 688946: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688947: call 0x945bfe
        R.edx = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 68894c: movsx edx, word ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68894f: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 688952: cmp eax, edx
        if (R.zf) { pc = 0x68898b; continue; } // 688954: je 0x68898b
        pc = 0x688956; continue;
      case 0x688956:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688956: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 68895a: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688961: push eax
        R.push((R.ecx >>> 0)); // 688962: push ecx
        R.push(0x0); // 688963: push 0
        R.push(0x0); // 688965: push 0
        R.push(0x9f15f4); // 688967: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68896c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688971: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688974: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688978: lea eax, [esp + 0x13c]
        R.push(0x127c); // 68897f: push 0x127c
        R.push((R.edx >>> 0)); // 688984: push edx
        R.push((R.eax >>> 0)); // 688985: push eax
        pc = 0x6890b0; continue; // 688986: jmp 0x6890b0
      case 0x68898b:
        R.push((R.edi >>> 0)); // 68898b: push edi
        R.ebx = (((R.esi + 0x18) | 0)) | 0; // 68898c: lea ebx, [esi + 0x18]
        R.push(0x1); // 68898f: push 1
        R.push(0x4); // 688991: push 4
        R.push((R.ebx >>> 0)); // 688993: push ebx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688994: call 0x945bfe
        R.push((R.edi >>> 0)); // 688999: push edi
        R.eax = (((R.esi + 0x34) | 0)) | 0; // 68899a: lea eax, [esi + 0x34]
        R.push(0x1); // 68899d: push 1
        R.push(0x2); // 68899f: push 2
        R.push((R.eax >>> 0)); // 6889a1: push eax
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 6889a2: call 0x945bfe
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6889a7: mov eax, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6889a9: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6889ac: test eax, eax
        if (R.zf) { pc = 0x6889db; continue; } // 6889ae: je 0x6889db
        pc = 0x6889b0; continue;
      case 0x6889b0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6889b0: mov ax, word ptr [esi + 0x34]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6889b4: test ax, ax
        if (R.zf) { pc = 0x6889db; continue; } // 6889b7: je 0x6889db
        pc = 0x6889b9; continue;
      case 0x6889b9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6889b9: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6889bc: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6889bf: lea edx, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 6889c2: push edx
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 6889c3: call 0x944e46
        R.ecx = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 6889c8: movsx ecx, word ptr [esi + 0x34]
        R.push((R.edi >>> 0)); // 6889cc: push edi
        R.push((R.ecx >>> 0)); // 6889cd: push ecx
        R.push(0x13); // 6889ce: push 0x13
        R.push((R.eax >>> 0)); // 6889d0: push eax
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 6889d1: mov dword ptr [ebx], eax
        R.call(0x945bfe, { n: 5, thisEcx: true, calleeClean: false }); // 6889d3: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6889d8: add esp, 0x14
        pc = 0x6889db; continue;
      case 0x6889db:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6889db: mov ax, word ptr [ebp]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6889df: test ax, ax
        if (R.zf) { pc = 0x688e06; continue; } // 6889e2: je 0x688e06
        pc = 0x6889e8; continue;
      case 0x6889e8:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6889e8: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 6889eb: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6889f2: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6889f4: lea ecx, [eax + edx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6889f7: lea edx, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 6889fa: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 6889fb: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688a00: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 688a02: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 688a05: cmp eax, ebx
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 688a07: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x688a42; continue; } // 688a0d: jne 0x688a42
        pc = 0x688a0f; continue;
      case 0x688a0f:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688a0f: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688a13: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688a1a: push eax
        R.push((R.ecx >>> 0)); // 688a1b: push ecx
        R.push((R.ebx >>> 0)); // 688a1c: push ebx
        R.push((R.ebx >>> 0)); // 688a1d: push ebx
        R.push(0x9f15f4); // 688a1e: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688a23: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688a28: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688a2b: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688a2f: lea eax, [esp + 0x13c]
        R.push(0x1294); // 688a36: push 0x1294
        R.push((R.edx >>> 0)); // 688a3b: push edx
        R.push((R.eax >>> 0)); // 688a3c: push eax
        pc = 0x687c36; continue; // 688a3d: jmp 0x687c36
      case 0x688a42:
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688a42: movsx ecx, word ptr [ebp]
        R.push((R.edi >>> 0)); // 688a46: push edi
        R.push((R.ecx >>> 0)); // 688a47: push ecx
        R.push(0x3b); // 688a48: push 0x3b
        R.push((R.eax >>> 0)); // 688a4a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688a4b: call 0x945bfe
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688a50: movsx edx, word ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688a54: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 688a57: cmp eax, edx
        if (R.zf) { pc = 0x688a8e; continue; } // 688a59: je 0x688a8e
        pc = 0x688a5b; continue;
      case 0x688a5b:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688a5b: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688a5f: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688a66: push eax
        R.push((R.ecx >>> 0)); // 688a67: push ecx
        R.push((R.ebx >>> 0)); // 688a68: push ebx
        R.push((R.ebx >>> 0)); // 688a69: push ebx
        R.push(0x9f15f4); // 688a6a: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688a6f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688a74: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688a77: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688a7b: lea eax, [esp + 0x13c]
        R.push(0x129b); // 688a82: push 0x129b
        R.push((R.edx >>> 0)); // 688a87: push edx
        R.push((R.eax >>> 0)); // 688a88: push eax
        pc = 0x687c36; continue; // 688a89: jmp 0x687c36
      case 0x688a8e:
        R.push((R.edi >>> 0)); // 688a8e: push edi
        R.push(0x1); // 688a8f: push 1
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 688a91: lea ecx, [esp + 0x38]
        R.push(0x4); // 688a95: push 4
        R.push((R.ecx >>> 0)); // 688a97: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688a98: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688a9d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688aa0: cmp eax, 1
        if (R.zf) { pc = 0x688ad8; continue; } // 688aa3: je 0x688ad8
        pc = 0x688aa5; continue;
      case 0x688aa5:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688aa5: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688aa9: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688ab0: push edx
        R.push((R.eax >>> 0)); // 688ab1: push eax
        R.push((R.ebx >>> 0)); // 688ab2: push ebx
        R.push((R.ebx >>> 0)); // 688ab3: push ebx
        R.push(0x9f15f4); // 688ab4: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688ab9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688abe: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688ac1: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688ac5: lea edx, [esp + 0x13c]
        R.push(0x12a3); // 688acc: push 0x12a3
        R.push((R.ecx >>> 0)); // 688ad1: push ecx
        R.push((R.edx >>> 0)); // 688ad2: push edx
        pc = 0x687c36; continue; // 688ad3: jmp 0x687c36
      case 0x688ad8:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688ad8: movsx eax, word ptr [ebp]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 688adc: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 688ade: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x688b69; continue; } // 688ae2: jle 0x688b69
        pc = 0x688ae8; continue;
      case 0x688ae8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688ae8: xor ebx, ebx
        pc = 0x688aea; continue;
      case 0x688aea:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 688aea: mov ecx, dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 688aee: test ecx, ecx
        if (R.zf) { pc = 0x688b45; continue; } // 688af0: je 0x688b45
        pc = 0x688af2; continue;
      case 0x688af2:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 688af2: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 688af9: sub ecx, eax
        R.edx = (((R.ecx + R.ecx + -0xe) | 0)) | 0; // 688afb: lea edx, [ecx + ecx - 0xe]
        R.push((R.edx >>> 0)); // 688aff: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 688b00: call 0x944e46
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688b05: mov ecx, dword ptr [esi + 0xb1]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 688b0b: add esp, 4
        R.m.w32(((R.ebx + R.ecx + 0x5) | 0) >>> 0, (R.eax >>> 0)); // 688b0e: mov dword ptr [ebx + ecx + 5], eax
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688b12: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.ebx + R.edx + 0x5) | 0) >>> 0)) | 0; // 688b18: mov eax, dword ptr [ebx + edx + 5]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688b1c: test eax, eax
        if (R.zf) { pc = 0x688bb6; continue; } // 688b1e: je 0x688bb6
        pc = 0x688b24; continue;
      case 0x688b24:
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688b24: movsx ecx, word ptr [ebp]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 688b28: dec ecx
        R.push((R.edi >>> 0)); // 688b29: push edi
        R.push((R.ecx >>> 0)); // 688b2a: push ecx
        R.push(0xe); // 688b2b: push 0xe
        R.push((R.eax >>> 0)); // 688b2d: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688b2e: call 0x945bfe
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688b33: movsx edx, word ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688b37: add esp, 0x10
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 688b3a: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 688b3b: cmp eax, edx
        if (!R.zf) { pc = 0x688beb; continue; } // 688b3d: jne 0x688beb
        pc = 0x688b43; continue;
      case 0x688b43:
        pc = 0x688b53; continue; // 688b43: jmp 0x688b53
      case 0x688b45:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688b45: mov eax, dword ptr [esi + 0xb1]
        R.m.w32(((R.ebx + R.eax + 0x5) | 0) >>> 0, 0x0); // 688b4b: mov dword ptr [ebx + eax + 5], 0
        pc = 0x688b53; continue;
      case 0x688b53:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 688b53: mov ecx, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 688b57: add ebx, 0x3b
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688b5a: movsx eax, word ptr [ebp]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 688b5e: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 688b5f: cmp ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 688b61: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x688aea; continue; } // 688b65: jl 0x688aea
        pc = 0x688b67; continue;
      case 0x688b67:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688b67: xor ebx, ebx
        pc = 0x688b69; continue;
      case 0x688b69:
        R.push((R.edi >>> 0)); // 688b69: push edi
        R.push(0x1); // 688b6a: push 1
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 688b6c: lea eax, [esp + 0x2c]
        R.push(0x4); // 688b70: push 4
        R.push((R.eax >>> 0)); // 688b72: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688b73: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688b78: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688b7b: cmp eax, 1
        if (R.zf) { pc = 0x688c1f; continue; } // 688b7e: je 0x688c1f
        pc = 0x688b84; continue;
      case 0x688b84:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688b84: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688b88: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688b8f: push ecx
        R.push((R.edx >>> 0)); // 688b90: push edx
        R.push((R.ebx >>> 0)); // 688b91: push ebx
        R.push((R.ebx >>> 0)); // 688b92: push ebx
        R.push(0x9f15f4); // 688b93: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688b98: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688b9d: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688ba0: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688ba4: lea ecx, [esp + 0x13c]
        R.push(0x12c6); // 688bab: push 0x12c6
        R.push((R.eax >>> 0)); // 688bb0: push eax
        pc = 0x687c35; continue; // 688bb1: jmp 0x687c35
      case 0x688bb6:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688bb6: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688bba: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688bc1: push ecx
        R.push((R.edx >>> 0)); // 688bc2: push edx
        R.push(0x0); // 688bc3: push 0
        R.push(0x0); // 688bc5: push 0
        R.push(0x9f15f4); // 688bc7: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688bcc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688bd1: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688bd4: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688bd8: lea ecx, [esp + 0x13c]
        R.push(0x12b1); // 688bdf: push 0x12b1
        R.push((R.eax >>> 0)); // 688be4: push eax
        R.push((R.ecx >>> 0)); // 688be5: push ecx
        pc = 0x6890b0; continue; // 688be6: jmp 0x6890b0
      case 0x688beb:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688beb: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688bef: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688bf6: push edx
        R.push((R.eax >>> 0)); // 688bf7: push eax
        R.push(0x0); // 688bf8: push 0
        R.push(0x0); // 688bfa: push 0
        R.push(0x9f15f4); // 688bfc: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688c01: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688c06: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688c09: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688c0d: lea edx, [esp + 0x13c]
        R.push(0x12ba); // 688c14: push 0x12ba
        R.push((R.ecx >>> 0)); // 688c19: push ecx
        pc = 0x6890af; continue; // 688c1a: jmp 0x6890af
      case 0x688c1f:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 688c1f: cmp dword ptr [esp + 0x24], ebx
        if (R.zf) { pc = 0x688d1f; continue; } // 688c23: je 0x688d1f
        pc = 0x688c29; continue;
      case 0x688c29:
        R.sub(R.m.u16(((R.esi + 0xa7) | 0) >>> 0), 0xffff, 16); // 688c29: cmp word ptr [esi + 0xa7], -1
        if (!R.zf) { pc = 0x688c49; continue; } // 688c31: jne 0x688c49
        pc = 0x688c33; continue;
      case 0x688c33:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 688c33: mov ax, word ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 688c37: cmp ax, bx
        if (R.cLE) { pc = 0x688c49; continue; } // 688c3a: jle 0x688c49
        pc = 0x688c3c; continue;
      case 0x688c3c:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 688c3c: dec eax
        { const p = BigInt(((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 688c3d: imul ax, word ptr [esi + 0x3c]
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 688c42: mov word ptr [esi + 0xa7], ax
        pc = 0x688c49; continue;
      case 0x688c49:
        R.sub(R.m.u16(((R.ebp) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 688c49: cmp word ptr [ebp], bx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 688c4d: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x688d3f; continue; } // 688c51: jle 0x688d3f
        pc = 0x688c57; continue;
      case 0x688c57:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688c57: xor ebx, ebx
        pc = 0x688c59; continue;
      case 0x688c59:
        R.edx = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 688c59: movsx edx, word ptr [esi + 0xa7]
        R.push((R.edx >>> 0)); // 688c60: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 688c61: call 0x944e46
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688c66: mov ecx, dword ptr [esi + 0xb1]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 688c6c: add esp, 4
        R.m.w32(((R.ebx + R.ecx + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 688c6f: mov dword ptr [ebx + ecx + 9], eax
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688c73: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.ebx + R.edx + 0x9) | 0) >>> 0)) | 0; // 688c79: mov eax, dword ptr [ebx + edx + 9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688c7d: test eax, eax
        if (R.zf) { pc = 0x688cb5; continue; } // 688c7f: je 0x688cb5
        pc = 0x688c81; continue;
      case 0x688c81:
        R.ecx = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 688c81: movsx ecx, word ptr [esi + 0xa7]
        R.push((R.edi >>> 0)); // 688c88: push edi
        R.push(0x1); // 688c89: push 1
        R.push((R.ecx >>> 0)); // 688c8b: push ecx
        R.push((R.eax >>> 0)); // 688c8c: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688c8d: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688c92: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 688c95: cmp eax, 1
        if (!R.zf) { pc = 0x688cea; continue; } // 688c98: jne 0x688cea
        pc = 0x688c9a; continue;
      case 0x688c9a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 688c9a: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 688c9e: add ebx, 0x3b
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688ca1: movsx edx, word ptr [ebp]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 688ca5: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 688ca6: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 688ca8: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x688c59; continue; } // 688cac: jl 0x688c59
        pc = 0x688cae; continue;
      case 0x688cae:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688cae: xor ebx, ebx
        pc = 0x688d3f; continue; // 688cb0: jmp 0x688d3f
      case 0x688cb5:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688cb5: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688cb9: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 688cc0: push eax
        R.push((R.ecx >>> 0)); // 688cc1: push ecx
        R.push(0x0); // 688cc2: push 0
        R.push(0x0); // 688cc4: push 0
        R.push(0x9f15f4); // 688cc6: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688ccb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688cd0: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688cd3: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688cd7: lea eax, [esp + 0x13c]
        R.push(0x12db); // 688cde: push 0x12db
        R.push((R.edx >>> 0)); // 688ce3: push edx
        R.push((R.eax >>> 0)); // 688ce4: push eax
        pc = 0x6890b0; continue; // 688ce5: jmp 0x6890b0
      case 0x688cea:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688cea: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688cee: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 688cf5: push ecx
        R.push((R.edx >>> 0)); // 688cf6: push edx
        R.push(0x0); // 688cf7: push 0
        R.push(0x0); // 688cf9: push 0
        R.push(0x9f15f4); // 688cfb: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688d00: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688d05: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 688d08: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 688d0c: lea ecx, [esp + 0x13c]
        R.push(0x12e4); // 688d13: push 0x12e4
        R.push((R.eax >>> 0)); // 688d18: push eax
        R.push((R.ecx >>> 0)); // 688d19: push ecx
        pc = 0x6890b0; continue; // 688d1a: jmp 0x6890b0
      case 0x688d1f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 688d1f: xor eax, eax
        R.sub(R.m.u16(((R.ebp) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 688d21: cmp word ptr [ebp], bx
        if (R.cLE) { pc = 0x688d3f; continue; } // 688d25: jle 0x688d3f
        pc = 0x688d27; continue;
      case 0x688d27:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 688d27: xor ecx, ecx
        pc = 0x688d29; continue;
      case 0x688d29:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688d29: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 688d2f: inc eax
        R.m.w32(((R.ecx + R.edx + 0x9) | 0) >>> 0, (R.ebx >>> 0)); // 688d30: mov dword ptr [ecx + edx + 9], ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x3b, 32)) | 0; // 688d34: add ecx, 0x3b
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688d37: movsx edx, word ptr [ebp]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 688d3b: cmp eax, edx
        if (R.cL) { pc = 0x688d29; continue; } // 688d3d: jl 0x688d29
        pc = 0x688d3f; continue;
      case 0x688d3f:
        R.sub(R.m.u16(((R.ebp) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 688d3f: cmp word ptr [ebp], bx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 688d43: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x688e10; continue; } // 688d47: jle 0x688e10
        pc = 0x688d4d; continue;
      case 0x688d4d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 688d4d: xor ecx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 688d4f: mov dword ptr [esp + 0x18], ecx
        pc = 0x688d53; continue;
      case 0x688d53:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688d53: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 688d59: add ecx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 688d5b: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 688d5d: cmp eax, -1
        if (R.zf) { pc = 0x688d7b; continue; } // 688d60: je 0x688d7b
        pc = 0x688d62; continue;
      case 0x688d62:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 688d62: mov ebx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 688d68: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 688d6b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 688d6e: add edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 688d70: add ebx, eax
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 688d72: lea eax, [ebx + edx*4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688d75: xor ebx, ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 688d77: mov dword ptr [ecx], eax
        pc = 0x688d7d; continue; // 688d79: jmp 0x688d7d
      case 0x688d7b:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 688d7b: mov dword ptr [ecx], ebx
        pc = 0x688d7d; continue;
      case 0x688d7d:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688d7d: mov ecx, dword ptr [esi + 0xb1]
        R.sub(R.m.u32(((R.ecx + 0x5) | 0) >>> 0), (R.ebx >>> 0), 32); // 688d83: cmp dword ptr [ecx + 5], ebx
        if (R.zf) { pc = 0x688de4; continue; } // 688d86: je 0x688de4
        pc = 0x688d88; continue;
      case 0x688d88:
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688d88: movsx edx, word ptr [ebp]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 688d8c: dec edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 688d8d: mov dword ptr [esp + 0x1c], ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 688d91: test edx, edx
        if (R.cLE) { pc = 0x688de4; continue; } // 688d93: jle 0x688de4
        pc = 0x688d95; continue;
      case 0x688d95:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 688d95: xor edx, edx
        pc = 0x688d97; continue;
      case 0x688d97:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 688d97: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 688d9d: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx + R.eax + 0x5) | 0) >>> 0)) | 0; // 688da1: mov eax, dword ptr [ecx + eax + 5]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 688da5: lea ecx, [eax + edx]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 688da8: mov eax, dword ptr [eax + edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 688dab: cmp eax, -1
        if (R.zf) { pc = 0x688dca; continue; } // 688dae: je 0x688dca
        pc = 0x688db0; continue;
      case 0x688db0:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 688db0: mov ebp, dword ptr [0xae23b4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 688db6: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 688db9: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 688dbc: add ebx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 688dbe: add ebp, eax
        R.eax = (((R.ebp + R.ebx * 4) | 0)) | 0; // 688dc0: lea eax, [ebp + ebx*4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688dc4: xor ebx, ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 688dc6: mov dword ptr [ecx], eax
        pc = 0x688dcc; continue; // 688dc8: jmp 0x688dcc
      case 0x688dca:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 688dca: mov dword ptr [ecx], ebx
        pc = 0x688dcc; continue;
      case 0x688dcc:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 688dcc: movsx ecx, word ptr [esi + 0x3e]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 688dd0: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (((R.esi + 0x3e) | 0)) | 0; // 688dd4: lea ebp, [esi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 688dd7: inc eax
        R.edx = (R.add((R.edx >>> 0), 0xe, 32)) | 0; // 688dd8: add edx, 0xe
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 688ddb: dec ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 688ddc: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 688de0: cmp eax, ecx
        if (R.cL) { pc = 0x688d97; continue; } // 688de2: jl 0x688d97
        pc = 0x688de4; continue;
      case 0x688de4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 688de4: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 688de8: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 688dec: movsx edx, word ptr [ebp]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 688df0: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3b, 32)) | 0; // 688df1: add ecx, 0x3b
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 688df4: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 688df6: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 688dfa: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x688d53; continue; } // 688dfe: jl 0x688d53
        pc = 0x688e04; continue;
      case 0x688e04:
        pc = 0x688e10; continue; // 688e04: jmp 0x688e10
      case 0x688e06:
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, 0x0); // 688e06: mov dword ptr [esi + 0xb1], 0
        pc = 0x688e10; continue;
      case 0x688e10:
        R.push((R.edi >>> 0)); // 688e10: push edi
        R.ebp = (((R.esi + 0x2c) | 0)) | 0; // 688e11: lea ebp, [esi + 0x2c]
        R.push(0x1); // 688e14: push 1
        R.push(0x4); // 688e16: push 4
        R.push((R.ebp >>> 0)); // 688e18: push ebp
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688e19: call 0x945bfe
        R.push((R.edi >>> 0)); // 688e1e: push edi
        R.ebx = (((R.esi + 0x30) | 0)) | 0; // 688e1f: lea ebx, [esi + 0x30]
        R.push(0x1); // 688e22: push 1
        R.push(0x4); // 688e24: push 4
        R.push((R.ebx >>> 0)); // 688e26: push ebx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688e27: call 0x945bfe
        R.push((R.edi >>> 0)); // 688e2c: push edi
        R.push(0x1); // 688e2d: push 1
        R.eax = (((R.esi + 0x44) | 0)) | 0; // 688e2f: lea eax, [esi + 0x44]
        R.push(0x1); // 688e32: push 1
        R.push((R.eax >>> 0)); // 688e34: push eax
        R.call(0x945bfe, { n: 12, thisEcx: true, calleeClean: false }); // 688e35: call 0x945bfe
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 688e3a: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 688e3d: add esp, 0x30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688e40: test eax, eax
        if (!R.zf) { pc = 0x688ea1; continue; } // 688e42: jne 0x688ea1
        pc = 0x688e44; continue;
      case 0x688e44:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 688e44: mov ebp, dword ptr [ebp]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 688e47: test ebp, ebp
        if (R.cLE) { pc = 0x688e96; continue; } // 688e49: jle 0x688e96
        pc = 0x688e4b; continue;
      case 0x688e4b:
        R.ecx = (((R.ebp * 4) | 0)) | 0; // 688e4b: lea ecx, [ebp*4]
        R.push((R.ecx >>> 0)); // 688e52: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 688e53: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 688e58: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 688e5b: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688e5e: test eax, eax
        if (!R.zf) { pc = 0x688e96; continue; } // 688e60: jne 0x688e96
        pc = 0x688e62; continue;
      case 0x688e62:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 688e62: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 688e66: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 688e6d: push edx
        R.push((R.eax >>> 0)); // 688e6e: push eax
        R.push(0x0); // 688e6f: push 0
        R.push(0x0); // 688e71: push 0
        R.push(0x9f15f4); // 688e73: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 688e78: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 688e7d: add esp, 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688e80: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 688e84: lea edx, [esp + 0x13c]
        R.push(0x1320); // 688e8b: push 0x1320
        R.push((R.ecx >>> 0)); // 688e90: push ecx
        pc = 0x6890af; continue; // 688e91: jmp 0x6890af
      case 0x688e96:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 688e96: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688e99: test eax, eax
        if (R.zf) { pc = 0x68901d; continue; } // 688e9b: je 0x68901d
        pc = 0x688ea1; continue;
      case 0x688ea1:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 688ea1: mov eax, dword ptr [ebx]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 688ea3: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688ea5: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 688ea7: mov dword ptr [esp + 0x1c], ebp
        if (R.cL) { pc = 0x68901d; continue; } // 688eab: jl 0x68901d
        pc = 0x688eb1; continue;
      case 0x688eb1:
        R.push((R.edi >>> 0)); // 688eb1: push edi
        R.push(0x1); // 688eb2: push 1
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 688eb4: lea eax, [esp + 0x1b]
        R.push(0x1); // 688eb8: push 1
        R.push((R.eax >>> 0)); // 688eba: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688ebb: call 0x945bfe
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 688ec0: mov al, byte ptr [esp + 0x23]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688ec4: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 688ec7: cmp al, 1
        if (!R.zf) { pc = 0x688f99; continue; } // 688ec9: jne 0x688f99
        pc = 0x688ecf; continue;
      case 0x688ecf:
        R.push((R.edi >>> 0)); // 688ecf: push edi
        R.push(0x1); // 688ed0: push 1
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 688ed2: lea ecx, [esp + 0x3c]
        R.push(0x2); // 688ed6: push 2
        R.push((R.ecx >>> 0)); // 688ed8: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688ed9: call 0x945bfe
        R.push((R.edi >>> 0)); // 688ede: push edi
        R.push(0x1); // 688edf: push 1
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 688ee1: lea edx, [esp + 0x2c]
        R.push(0x2); // 688ee5: push 2
        R.push((R.edx >>> 0)); // 688ee7: push edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688ee8: call 0x945bfe
        R.eax = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 688eed: movsx eax, word ptr [esp + 0x34]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 688ef2: shl eax, 1
        R.push((R.eax >>> 0)); // 688ef4: push eax
        R.call(0x944e46, { n: 9, thisEcx: false, calleeClean: false }); // 688ef5: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 688efa: add esp, 0x24
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 688efd: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688f01: test eax, eax
        if (R.zf) { pc = 0x6890ea; continue; } // 688f03: je 0x6890ea
        pc = 0x688f09; continue;
      case 0x688f09:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 688f09: xor ebx, ebx
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 688f0b: cmp word ptr [esp + 0x14], bx
        if (R.cLE) { pc = 0x688f33; continue; } // 688f10: jle 0x688f33
        pc = 0x688f12; continue;
      case 0x688f12:
        R.ebp = ((R.eax >>> 0)) | 0; // 688f12: mov ebp, eax
        pc = 0x688f14; continue;
      case 0x688f14:
        R.push((R.edi >>> 0)); // 688f14: push edi
        R.push(0x1); // 688f15: push 1
        R.push(0x2); // 688f17: push 2
        R.push((R.ebp >>> 0)); // 688f19: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 688f1a: call 0x945bfe
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 688f1f: movsx ecx, word ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 688f24: add esp, 0x10
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 688f27: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 688f28: add ebp, 2
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 688f2b: cmp ebx, ecx
        if (R.cL) { pc = 0x688f14; continue; } // 688f2d: jl 0x688f14
        pc = 0x688f2f; continue;
      case 0x688f2f:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 688f2f: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x688f33; continue;
      case 0x688f33:
        R.push(0xb2); // 688f33: push 0xb2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 688f38: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 688f3d: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 688f40: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688f44: test eax, eax
        R.m.w32(((R.esp + 0x478) | 0) >>> 0, 0x1); // 688f46: mov dword ptr [esp + 0x478], 1
        if (R.zf) { pc = 0x688f6b; continue; } // 688f51: je 0x688f6b
        pc = 0x688f53; continue;
      case 0x688f53:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 688f53: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 688f57: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 688f5b: push edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 688f5c: mov edx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 688f60: push ecx
        R.push((R.edx >>> 0)); // 688f61: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 688f62: mov ecx, eax
        R.call(0x5230e0, { n: 3, thisEcx: true, calleeClean: true }); // 688f64: call 0x5230e0
        pc = 0x688f6d; continue; // 688f69: jmp 0x688f6d
      case 0x688f6b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 688f6b: xor eax, eax
        pc = 0x688f6d; continue;
      case 0x688f6d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 688f6d: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 688f70: mov edx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 688f74: push edx
        R.m.w32(((R.esp + 0x47c) | 0) >>> 0, 0xffffffff); // 688f75: mov dword ptr [esp + 0x47c], 0xffffffff
        R.m.w32(((R.ecx + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 688f80: mov dword ptr [ecx + ebp*4], eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 688f83: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 688f88: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 688f8b: add esp, 4
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 688f8e: mov ecx, dword ptr [eax + ebp*4]
        R.push((R.edi >>> 0)); // 688f91: push edi
        R.call(0x523380, { n: 1, thisEcx: true, calleeClean: true }); // 688f92: call 0x523380
        pc = 0x68900d; continue; // 688f97: jmp 0x68900d
      case 0x688f99:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 688f99: cmp al, 2
        if (!R.zf) { pc = 0x68900d; continue; } // 688f9b: jne 0x68900d
        pc = 0x688f9d; continue;
      case 0x688f9d:
        R.push((R.edi >>> 0)); // 688f9d: push edi
        R.push(0x1); // 688f9e: push 1
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 688fa0: lea ecx, [esp + 0x28]
        R.push(0x2); // 688fa4: push 2
        R.push((R.ecx >>> 0)); // 688fa6: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688fa7: call 0x945bfe
        R.push((R.edi >>> 0)); // 688fac: push edi
        R.push(0x1); // 688fad: push 1
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 688faf: lea edx, [esp + 0x44]
        R.push(0x2); // 688fb3: push 2
        R.push((R.edx >>> 0)); // 688fb5: push edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 688fb6: call 0x945bfe
        R.push(0xee); // 688fbb: push 0xee
        R.call(0x944cf1, { n: 9, thisEcx: false, calleeClean: false }); // 688fc0: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 688fc5: add esp, 0x24
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 688fc8: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 688fcc: test eax, eax
        R.m.w32(((R.esp + 0x478) | 0) >>> 0, 0x2); // 688fce: mov dword ptr [esp + 0x478], 2
        if (R.zf) { pc = 0x688fee; continue; } // 688fd9: je 0x688fee
        pc = 0x688fdb; continue;
      case 0x688fdb:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 688fdb: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 688fdf: mov edx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 688fe3: push ecx
        R.push((R.edx >>> 0)); // 688fe4: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 688fe5: mov ecx, eax
        R.call(0x68b4f0, { n: 2, thisEcx: true, calleeClean: true }); // 688fe7: call 0x68b4f0
        pc = 0x688ff0; continue; // 688fec: jmp 0x688ff0
      case 0x688fee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 688fee: xor eax, eax
        pc = 0x688ff0; continue;
      case 0x688ff0:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 688ff0: mov ecx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 688ff3: push edi
        R.m.w32(((R.esp + 0x47c) | 0) >>> 0, 0xffffffff); // 688ff4: mov dword ptr [esp + 0x47c], 0xffffffff
        R.m.w32(((R.ecx + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 688fff: mov dword ptr [ecx + ebp*4], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 689002: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 689005: mov ecx, dword ptr [edx + ebp*4]
        R.call(0x68b720, { n: 1, thisEcx: true, calleeClean: true }); // 689008: call 0x68b720
        pc = 0x68900d; continue;
      case 0x68900d:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 68900d: mov eax, dword ptr [esi + 0x30]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 689010: inc ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 689011: cmp ebp, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 689013: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x688eb1; continue; } // 689017: jle 0x688eb1
        pc = 0x68901d; continue;
      case 0x68901d:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 68901d: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689020: test eax, eax
        if (R.zf) { pc = 0x689034; continue; } // 689022: je 0x689034
        pc = 0x689024; continue;
      case 0x689024:
        R.push((R.eax >>> 0)); // 689024: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 689025: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68902a: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, 0x0); // 68902d: mov dword ptr [esi + 0x14], 0
        pc = 0x689034; continue;
      case 0x689034:
        R.push((R.edi >>> 0)); // 689034: push edi
        R.ebp = (((R.esi + 0x38) | 0)) | 0; // 689035: lea ebp, [esi + 0x38]
        R.push(0x1); // 689038: push 1
        R.push(0x2); // 68903a: push 2
        R.push((R.ebp >>> 0)); // 68903c: push ebp
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 68903d: call 0x945bfe
        R.push((R.edi >>> 0)); // 689042: push edi
        R.ebx = (((R.esi + 0x36) | 0)) | 0; // 689043: lea ebx, [esi + 0x36]
        R.push(0x1); // 689046: push 1
        R.push(0x2); // 689048: push 2
        R.push((R.ebx >>> 0)); // 68904a: push ebx
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 68904b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 689050: add esp, 0x20
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 689053: cmp word ptr [ebx], 0
        if (R.zf) { pc = 0x68918e; continue; } // 689057: je 0x68918e
        pc = 0x68905d; continue;
      case 0x68905d:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 68905d: movsx eax, word ptr [ebp]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 689061: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 689064: shl ecx, 1
        R.push((R.ecx >>> 0)); // 689066: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 689067: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68906c: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 68906f: mov dword ptr [esi + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689072: test eax, eax
        if (!R.zf) { pc = 0x68911c; continue; } // 689074: jne 0x68911c
        pc = 0x68907a; continue;
      case 0x68907a:
        R.edx = (((R.esp + 0x270) | 0)) | 0; // 68907a: lea edx, [esp + 0x270]
        R.eax = (((R.esp + 0x370) | 0)) | 0; // 689081: lea eax, [esp + 0x370]
        R.push((R.edx >>> 0)); // 689088: push edx
        R.push((R.eax >>> 0)); // 689089: push eax
        R.push(0x0); // 68908a: push 0
        R.push(0x0); // 68908c: push 0
        R.push(0x9f15f4); // 68908e: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 689093: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 689098: add esp, 0x14
        R.ecx = (((R.esp + 0x270) | 0)) | 0; // 68909b: lea ecx, [esp + 0x270]
        R.edx = (((R.esp + 0x370) | 0)) | 0; // 6890a2: lea edx, [esp + 0x370]
        R.push(0x136f); // 6890a9: push 0x136f
        R.push((R.ecx >>> 0)); // 6890ae: push ecx
        pc = 0x6890af; continue;
      case 0x6890af:
        R.push((R.edx >>> 0)); // 6890af: push edx
        pc = 0x6890b0; continue;
      case 0x6890b0:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6890b0: call 0x90d130
        R.push((R.eax >>> 0)); // 6890b5: push eax
        R.push(0x9870e8); // 6890b6: push 0x9870e8
        R.push(0xae24d0); // 6890bb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6890c0: call 0x944c9f
        R.push(0x0); // 6890c5: push 0
        R.push(0xae24d0); // 6890c7: push 0xae24d0
        R.push(0x9870e0); // 6890cc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6890d1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6890d6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6890d9: mov dword ptr [0xb67a34], 0
        pc = 0x6890e3; continue;
      case 0x6890e3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6890e3: xor eax, eax
        pc = 0x68919c; continue; // 6890e5: jmp 0x68919c
      case 0x6890ea:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6890ea: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 6890ee: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 6890f5: push eax
        R.push((R.ecx >>> 0)); // 6890f6: push ecx
        R.push(0x0); // 6890f7: push 0
        R.push(0x0); // 6890f9: push 0
        R.push(0x9f15f4); // 6890fb: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 689100: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 689105: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 689108: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 68910c: lea eax, [esp + 0x13c]
        R.push(0x133c); // 689113: push 0x133c
        R.push((R.edx >>> 0)); // 689118: push edx
        R.push((R.eax >>> 0)); // 689119: push eax
        pc = 0x6890b0; continue; // 68911a: jmp 0x6890b0
      case 0x68911c:
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 68911c: movsx ecx, word ptr [ebp]
        R.push((R.edi >>> 0)); // 689120: push edi
        R.push((R.ecx >>> 0)); // 689121: push ecx
        R.push(0x6); // 689122: push 6
        R.push((R.eax >>> 0)); // 689124: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 689125: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68912a: add esp, 0x10
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 68912d: cmp word ptr [ebx], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 689131: mov dword ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x68918e; continue; } // 689139: jle 0x68918e
        pc = 0x68913b; continue;
      case 0x68913b:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 68913b: mov dword ptr [esp + 0x18], 0
        pc = 0x689143; continue;
      case 0x689143:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 689143: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 689146: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 68914a: lea ecx, [edx + eax]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 68914d: mov eax, dword ptr [edx + eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 689150: cmp eax, -1
        if (R.zf) { pc = 0x68916d; continue; } // 689153: je 0x68916d
        pc = 0x689155; continue;
      case 0x689155:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 689155: mov ebp, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68915b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 68915e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 689161: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 689163: add ebp, eax
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 689165: lea eax, [ebp + edx*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 689169: mov dword ptr [ecx], eax
        pc = 0x689173; continue; // 68916b: jmp 0x689173
      case 0x68916d:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 68916d: mov dword ptr [ecx], 0
        pc = 0x689173; continue;
      case 0x689173:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 689173: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 689177: mov ebp, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 68917b: movsx ecx, word ptr [ebx]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68917e: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x6, 32)) | 0; // 68917f: add ebp, 6
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 689182: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 689184: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 689188: mov dword ptr [esp + 0x18], ebp
        if (R.cL) { pc = 0x689143; continue; } // 68918c: jl 0x689143
        pc = 0x68918e; continue;
      case 0x68918e:
        R.push((R.edi >>> 0)); // 68918e: push edi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 68918f: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 689194: add esp, 4
        R.eax = (0x1) | 0; // 689197: mov eax, 1
        pc = 0x68919c; continue;
      case 0x68919c:
        R.ecx = (R.m.u32(((R.esp + 0x470) | 0) >>> 0)) | 0; // 68919c: mov ecx, dword ptr [esp + 0x470]
        R.edi = (R.pop()) | 0; // 6891a3: pop edi
        R.esi = (R.pop()) | 0; // 6891a4: pop esi
        R.ebp = (R.pop()) | 0; // 6891a5: pop ebp
        R.ebx = (R.pop()) | 0; // 6891a6: pop ebx
        /* fs */ // 6891a7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x46c, 32)) | 0; // 6891ae: add esp, 0x46c
        return R.ret(1); // 6891b4: ret 4
      default: throw new Error(`f_687b10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
