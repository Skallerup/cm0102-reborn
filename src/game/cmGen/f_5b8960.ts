// 0x5b8960 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b2ae0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b8960(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b8960;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b8960:
        R.esp = (R.sub((R.esp >>> 0), 0xe04, 32)) | 0; // 5b8960: sub esp, 0xe04
        R.push((R.ebx >>> 0)); // 5b8966: push ebx
        R.push((R.ebp >>> 0)); // 5b8967: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b8968: xor bl, bl
        R.push((R.esi >>> 0)); // 5b896a: push esi
        R.push((R.edi >>> 0)); // 5b896b: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5b896c: mov ebp, ecx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b896e: mov byte ptr [esp + 0x10], bl
        pc = 0x5b8972; continue;
      case 0x5b8972:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8972: test bl, bl
        if (R.cL) { pc = 0x5b898a; continue; } // 5b8974: jl 0x5b898a
        pc = 0x5b8976; continue;
      case 0x5b8976:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8976: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b898a; continue; } // 5b8979: jg 0x5b898a
        pc = 0x5b897b; continue;
      case 0x5b897b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b897b: movsx eax, bl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5b897e: xor edi, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.eax * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8980: mov ax, word ptr [ebp + eax*2 + 0x12d]
        pc = 0x5b89f3; continue; // 5b8988: jmp 0x5b89f3
      case 0x5b898a:
        R.ecx = (((R.esp + 0xa14) | 0)) | 0; // 5b898a: lea ecx, [esp + 0xa14]
        R.edx = (((R.esp + 0x214) | 0)) | 0; // 5b8991: lea edx, [esp + 0x214]
        R.push((R.ecx >>> 0)); // 5b8998: push ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5b8999: xor edi, edi
        R.push((R.edx >>> 0)); // 5b899b: push edx
        R.push((R.edi >>> 0)); // 5b899c: push edi
        R.push((R.edi >>> 0)); // 5b899d: push edi
        R.push(0x9cc3dc); // 5b899e: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b89a3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b89a8: add esp, 0x14
        R.eax = (((R.esp + 0xa14) | 0)) | 0; // 5b89ab: lea eax, [esp + 0xa14]
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 5b89b2: lea ecx, [esp + 0x214]
        R.push(0x102); // 5b89b9: push 0x102
        R.push((R.eax >>> 0)); // 5b89be: push eax
        R.push((R.ecx >>> 0)); // 5b89bf: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b89c0: call 0x90d130
        R.push((R.eax >>> 0)); // 5b89c5: push eax
        R.push(0x9870e8); // 5b89c6: push 0x9870e8
        R.push(0xae24d0); // 5b89cb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b89d0: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b89d5: push edi
        R.push(0xae24d0); // 5b89d6: push 0xae24d0
        R.push(0x9870e0); // 5b89db: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b89e0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b89e5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b89e8: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b89ee: mov eax, 1
        pc = 0x5b89f3; continue;
      case 0x5b89f3:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b89f3: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b89f8: test ax, ax
        if (R.zf) { pc = 0x5b8a86; continue; } // 5b89fb: je 0x5b8a86
        pc = 0x5b8a01; continue;
      case 0x5b8a01:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8a01: test bl, bl
        if (R.cL) { pc = 0x5b8a17; continue; } // 5b8a03: jl 0x5b8a17
        pc = 0x5b8a05; continue;
      case 0x5b8a05:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8a05: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8a17; continue; } // 5b8a08: jg 0x5b8a17
        pc = 0x5b8a0a; continue;
      case 0x5b8a0a:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8a0a: movsx edx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.edx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8a0d: mov ax, word ptr [ebp + edx*2 + 0x12d]
        pc = 0x5b8a7e; continue; // 5b8a15: jmp 0x5b8a7e
      case 0x5b8a17:
        R.eax = (((R.esp + 0x814) | 0)) | 0; // 5b8a17: lea eax, [esp + 0x814]
        R.ecx = (((R.esp + 0x414) | 0)) | 0; // 5b8a1e: lea ecx, [esp + 0x414]
        R.push((R.eax >>> 0)); // 5b8a25: push eax
        R.push((R.ecx >>> 0)); // 5b8a26: push ecx
        R.push((R.edi >>> 0)); // 5b8a27: push edi
        R.push((R.edi >>> 0)); // 5b8a28: push edi
        R.push(0x9cc3dc); // 5b8a29: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8a2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8a33: add esp, 0x14
        R.edx = (((R.esp + 0x814) | 0)) | 0; // 5b8a36: lea edx, [esp + 0x814]
        R.eax = (((R.esp + 0x414) | 0)) | 0; // 5b8a3d: lea eax, [esp + 0x414]
        R.push(0x102); // 5b8a44: push 0x102
        R.push((R.edx >>> 0)); // 5b8a49: push edx
        R.push((R.eax >>> 0)); // 5b8a4a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8a4b: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8a50: push eax
        R.push(0x9870e8); // 5b8a51: push 0x9870e8
        R.push(0xae24d0); // 5b8a56: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8a5b: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b8a60: push edi
        R.push(0xae24d0); // 5b8a61: push 0xae24d0
        R.push(0x9870e0); // 5b8a66: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8a6b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8a70: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b8a73: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b8a79: mov eax, 1
        pc = 0x5b8a7e; continue;
      case 0x5b8a7e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5b8a7e: test al, 0x40
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8a80: jne 0x5b8db3
        pc = 0x5b8a86; continue;
      case 0x5b8a86:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8a86: test bl, bl
        if (R.cL) { pc = 0x5b8a9c; continue; } // 5b8a88: jl 0x5b8a9c
        pc = 0x5b8a8a; continue;
      case 0x5b8a8a:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8a8a: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8a9c; continue; } // 5b8a8d: jg 0x5b8a9c
        pc = 0x5b8a8f; continue;
      case 0x5b8a8f:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8a8f: movsx ecx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.ecx * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8a92: mov ax, word ptr [ebp + ecx*2 + 0x14e]
        pc = 0x5b8b03; continue; // 5b8a9a: jmp 0x5b8b03
      case 0x5b8a9c:
        R.edx = (((R.esp + 0xc14) | 0)) | 0; // 5b8a9c: lea edx, [esp + 0xc14]
        R.eax = (((R.esp + 0x614) | 0)) | 0; // 5b8aa3: lea eax, [esp + 0x614]
        R.push((R.edx >>> 0)); // 5b8aaa: push edx
        R.push((R.eax >>> 0)); // 5b8aab: push eax
        R.push((R.edi >>> 0)); // 5b8aac: push edi
        R.push((R.edi >>> 0)); // 5b8aad: push edi
        R.push(0x9cc3dc); // 5b8aae: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8ab3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8ab8: add esp, 0x14
        R.ecx = (((R.esp + 0xc14) | 0)) | 0; // 5b8abb: lea ecx, [esp + 0xc14]
        R.edx = (((R.esp + 0x614) | 0)) | 0; // 5b8ac2: lea edx, [esp + 0x614]
        R.push(0x102); // 5b8ac9: push 0x102
        R.push((R.ecx >>> 0)); // 5b8ace: push ecx
        R.push((R.edx >>> 0)); // 5b8acf: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8ad0: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8ad5: push eax
        R.push(0x9870e8); // 5b8ad6: push 0x9870e8
        R.push(0xae24d0); // 5b8adb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8ae0: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b8ae5: push edi
        R.push(0xae24d0); // 5b8ae6: push 0xae24d0
        R.push(0x9870e0); // 5b8aeb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8af0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8af5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b8af8: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b8afe: mov eax, 1
        pc = 0x5b8b03; continue;
      case 0x5b8b03:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8b03: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8b08: test ax, ax
        if (R.zf) { pc = 0x5b8b8c; continue; } // 5b8b0b: je 0x5b8b8c
        pc = 0x5b8b0d; continue;
      case 0x5b8b0d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8b0d: test bl, bl
        if (R.cL) { pc = 0x5b8b23; continue; } // 5b8b0f: jl 0x5b8b23
        pc = 0x5b8b11; continue;
      case 0x5b8b11:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8b11: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8b23; continue; } // 5b8b14: jg 0x5b8b23
        pc = 0x5b8b16; continue;
      case 0x5b8b16:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8b16: movsx eax, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.eax * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8b19: mov ax, word ptr [ebp + eax*2 + 0x14e]
        pc = 0x5b8b84; continue; // 5b8b21: jmp 0x5b8b84
      case 0x5b8b23:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5b8b23: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 5b8b27: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 5b8b2e: push ecx
        R.push((R.edx >>> 0)); // 5b8b2f: push edx
        R.push((R.edi >>> 0)); // 5b8b30: push edi
        R.push((R.edi >>> 0)); // 5b8b31: push edi
        R.push(0x9cc3dc); // 5b8b32: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8b37: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8b3c: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5b8b3f: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 5b8b43: lea ecx, [esp + 0x114]
        R.push(0x102); // 5b8b4a: push 0x102
        R.push((R.eax >>> 0)); // 5b8b4f: push eax
        R.push((R.ecx >>> 0)); // 5b8b50: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8b51: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8b56: push eax
        R.push(0x9870e8); // 5b8b57: push 0x9870e8
        R.push(0xae24d0); // 5b8b5c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8b61: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b8b66: push edi
        R.push(0xae24d0); // 5b8b67: push 0xae24d0
        R.push(0x9870e0); // 5b8b6c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8b71: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8b76: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b8b79: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b8b7f: mov eax, 1
        pc = 0x5b8b84; continue;
      case 0x5b8b84:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5b8b84: test al, 0x40
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8b86: jne 0x5b8db3
        pc = 0x5b8b8c; continue;
      case 0x5b8b8c:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8b8c: test bl, bl
        if (R.cL) { pc = 0x5b8ba2; continue; } // 5b8b8e: jl 0x5b8ba2
        pc = 0x5b8b90; continue;
      case 0x5b8b90:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8b90: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8ba2; continue; } // 5b8b93: jg 0x5b8ba2
        pc = 0x5b8b95; continue;
      case 0x5b8b95:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8b95: movsx edx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.edx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8b98: mov ax, word ptr [ebp + edx*2 + 0x12d]
        pc = 0x5b8c09; continue; // 5b8ba0: jmp 0x5b8c09
      case 0x5b8ba2:
        R.eax = (((R.esp + 0x314) | 0)) | 0; // 5b8ba2: lea eax, [esp + 0x314]
        R.ecx = (((R.esp + 0x514) | 0)) | 0; // 5b8ba9: lea ecx, [esp + 0x514]
        R.push((R.eax >>> 0)); // 5b8bb0: push eax
        R.push((R.ecx >>> 0)); // 5b8bb1: push ecx
        R.push((R.edi >>> 0)); // 5b8bb2: push edi
        R.push((R.edi >>> 0)); // 5b8bb3: push edi
        R.push(0x9cc3dc); // 5b8bb4: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8bb9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8bbe: add esp, 0x14
        R.edx = (((R.esp + 0x314) | 0)) | 0; // 5b8bc1: lea edx, [esp + 0x314]
        R.eax = (((R.esp + 0x514) | 0)) | 0; // 5b8bc8: lea eax, [esp + 0x514]
        R.push(0x102); // 5b8bcf: push 0x102
        R.push((R.edx >>> 0)); // 5b8bd4: push edx
        R.push((R.eax >>> 0)); // 5b8bd5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8bd6: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8bdb: push eax
        R.push(0x9870e8); // 5b8bdc: push 0x9870e8
        R.push(0xae24d0); // 5b8be1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8be6: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b8beb: push edi
        R.push(0xae24d0); // 5b8bec: push 0xae24d0
        R.push(0x9870e0); // 5b8bf1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8bf6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8bfb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b8bfe: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b8c04: mov eax, 1
        pc = 0x5b8c09; continue;
      case 0x5b8c09:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8c09: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8c0e: test ax, ax
        if (R.zf) { pc = 0x5b8c9c; continue; } // 5b8c11: je 0x5b8c9c
        pc = 0x5b8c17; continue;
      case 0x5b8c17:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8c17: test bl, bl
        if (R.cL) { pc = 0x5b8c2d; continue; } // 5b8c19: jl 0x5b8c2d
        pc = 0x5b8c1b; continue;
      case 0x5b8c1b:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8c1b: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8c2d; continue; } // 5b8c1e: jg 0x5b8c2d
        pc = 0x5b8c20; continue;
      case 0x5b8c20:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8c20: movsx ecx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.ecx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8c23: mov ax, word ptr [ebp + ecx*2 + 0x12d]
        pc = 0x5b8c94; continue; // 5b8c2b: jmp 0x5b8c94
      case 0x5b8c2d:
        R.edx = (((R.esp + 0x714) | 0)) | 0; // 5b8c2d: lea edx, [esp + 0x714]
        R.eax = (((R.esp + 0x914) | 0)) | 0; // 5b8c34: lea eax, [esp + 0x914]
        R.push((R.edx >>> 0)); // 5b8c3b: push edx
        R.push((R.eax >>> 0)); // 5b8c3c: push eax
        R.push((R.edi >>> 0)); // 5b8c3d: push edi
        R.push((R.edi >>> 0)); // 5b8c3e: push edi
        R.push(0x9cc3dc); // 5b8c3f: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8c44: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8c49: add esp, 0x14
        R.ecx = (((R.esp + 0x714) | 0)) | 0; // 5b8c4c: lea ecx, [esp + 0x714]
        R.edx = (((R.esp + 0x914) | 0)) | 0; // 5b8c53: lea edx, [esp + 0x914]
        R.push(0x102); // 5b8c5a: push 0x102
        R.push((R.ecx >>> 0)); // 5b8c5f: push ecx
        R.push((R.edx >>> 0)); // 5b8c60: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8c61: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8c66: push eax
        R.push(0x9870e8); // 5b8c67: push 0x9870e8
        R.push(0xae24d0); // 5b8c6c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8c71: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b8c76: push edi
        R.push(0xae24d0); // 5b8c77: push 0xae24d0
        R.push(0x9870e0); // 5b8c7c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8c81: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8c86: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b8c89: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b8c8f: mov eax, 1
        pc = 0x5b8c94; continue;
      case 0x5b8c94:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5b8c94: test al, 0x20
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8c96: jne 0x5b8db3
        pc = 0x5b8c9c; continue;
      case 0x5b8c9c:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8c9c: test bl, bl
        if (R.cL) { pc = 0x5b8cb2; continue; } // 5b8c9e: jl 0x5b8cb2
        pc = 0x5b8ca0; continue;
      case 0x5b8ca0:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8ca0: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8cb2; continue; } // 5b8ca3: jg 0x5b8cb2
        pc = 0x5b8ca5; continue;
      case 0x5b8ca5:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8ca5: movsx eax, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + R.eax * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8ca8: mov ax, word ptr [ebp + eax*2 + 0x14e]
        pc = 0x5b8d19; continue; // 5b8cb0: jmp 0x5b8d19
      case 0x5b8cb2:
        R.ecx = (((R.esp + 0xb14) | 0)) | 0; // 5b8cb2: lea ecx, [esp + 0xb14]
        R.edx = (((R.esp + 0xd14) | 0)) | 0; // 5b8cb9: lea edx, [esp + 0xd14]
        R.push((R.ecx >>> 0)); // 5b8cc0: push ecx
        R.push((R.edx >>> 0)); // 5b8cc1: push edx
        R.push((R.edi >>> 0)); // 5b8cc2: push edi
        R.push((R.edi >>> 0)); // 5b8cc3: push edi
        R.push(0x9cc3dc); // 5b8cc4: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8cc9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8cce: add esp, 0x14
        R.eax = (((R.esp + 0xb14) | 0)) | 0; // 5b8cd1: lea eax, [esp + 0xb14]
        R.ecx = (((R.esp + 0xd14) | 0)) | 0; // 5b8cd8: lea ecx, [esp + 0xd14]
        R.push(0x102); // 5b8cdf: push 0x102
        R.push((R.eax >>> 0)); // 5b8ce4: push eax
        R.push((R.ecx >>> 0)); // 5b8ce5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8ce6: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8ceb: push eax
        R.push(0x9870e8); // 5b8cec: push 0x9870e8
        R.push(0xae24d0); // 5b8cf1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8cf6: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b8cfb: push edi
        R.push(0xae24d0); // 5b8cfc: push 0xae24d0
        R.push(0x9870e0); // 5b8d01: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8d06: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8d0b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b8d0e: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 5b8d14: mov eax, 1
        pc = 0x5b8d19; continue;
      case 0x5b8d19:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b8d19: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8d1d: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8d22: test ax, ax
        if (R.zf) { pc = 0x5b8d35; continue; } // 5b8d25: je 0x5b8d35
        pc = 0x5b8d27; continue;
      case 0x5b8d27:
        R.push(0x1); // 5b8d27: push 1
        R.push((R.esi >>> 0)); // 5b8d29: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d2a: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d2c: call 0x5b2ae0
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5b8d31: test al, 0x20
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8d33: jne 0x5b8db3
        pc = 0x5b8d35; continue;
      case 0x5b8d35:
        R.push((R.edi >>> 0)); // 5b8d35: push edi
        R.push((R.esi >>> 0)); // 5b8d36: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d37: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d39: call 0x5b2ae0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8d3e: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8d43: test ax, ax
        if (R.zf) { pc = 0x5b8d55; continue; } // 5b8d46: je 0x5b8d55
        pc = 0x5b8d48; continue;
      case 0x5b8d48:
        R.push((R.edi >>> 0)); // 5b8d48: push edi
        R.push((R.esi >>> 0)); // 5b8d49: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d4a: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d4c: call 0x5b2ae0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5b8d51: test al, 8
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8d53: jne 0x5b8db3
        pc = 0x5b8d55; continue;
      case 0x5b8d55:
        R.push((R.edi >>> 0)); // 5b8d55: push edi
        R.push((R.esi >>> 0)); // 5b8d56: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d57: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d59: call 0x5b2ae0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8d5e: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8d63: test ax, ax
        if (R.zf) { pc = 0x5b8d75; continue; } // 5b8d66: je 0x5b8d75
        pc = 0x5b8d68; continue;
      case 0x5b8d68:
        R.push((R.edi >>> 0)); // 5b8d68: push edi
        R.push((R.esi >>> 0)); // 5b8d69: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d6a: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d6c: call 0x5b2ae0
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5b8d71: test al, 0x10
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8d73: jne 0x5b8db3
        pc = 0x5b8d75; continue;
      case 0x5b8d75:
        R.push(0x1); // 5b8d75: push 1
        R.push((R.esi >>> 0)); // 5b8d77: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d78: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d7a: call 0x5b2ae0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8d7f: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8d84: test ax, ax
        if (R.zf) { pc = 0x5b8d97; continue; } // 5b8d87: je 0x5b8d97
        pc = 0x5b8d89; continue;
      case 0x5b8d89:
        R.push(0x1); // 5b8d89: push 1
        R.push((R.esi >>> 0)); // 5b8d8b: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b8d8c: mov ecx, ebp
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b8d8e: call 0x5b2ae0
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5b8d93: test al, 0x10
        if (!R.zf) { pc = 0x5b8db3; continue; } // 5b8d95: jne 0x5b8db3
        pc = 0x5b8d97; continue;
      case 0x5b8d97:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b8d97: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 5b8d99: cmp bl, 0xb
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b8d9c: mov byte ptr [esp + 0x10], bl
        if (R.cL) { pc = 0x5b8972; continue; } // 5b8da0: jl 0x5b8972
        pc = 0x5b8da6; continue;
      case 0x5b8da6:
        R.edi = (R.pop()) | 0; // 5b8da6: pop edi
        R.esi = (R.pop()) | 0; // 5b8da7: pop esi
        R.ebp = (R.pop()) | 0; // 5b8da8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5b8da9: mov al, 1
        R.ebx = (R.pop()) | 0; // 5b8dab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xe04, 32)) | 0; // 5b8dac: add esp, 0xe04
        return R.ret(0); // 5b8db2: ret 
      case 0x5b8db3:
        R.edi = (R.pop()) | 0; // 5b8db3: pop edi
        R.esi = (R.pop()) | 0; // 5b8db4: pop esi
        R.ebp = (R.pop()) | 0; // 5b8db5: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b8db6: xor al, al
        R.ebx = (R.pop()) | 0; // 5b8db8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xe04, 32)) | 0; // 5b8db9: add esp, 0xe04
        return R.ret(0); // 5b8dbf: ret 
      default: throw new Error(`f_5b8960: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
