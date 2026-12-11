// 0x6d98b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=16, 945b00=2, 945bfe=15t, 945ce6=0t, 946a22=0, 946aae=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d98b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d98b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d98b0:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 6d98b0: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 6d98b6: push ebx
        R.push((R.ebp >>> 0)); // 6d98b7: push ebp
        R.push((R.esi >>> 0)); // 6d98b8: push esi
        R.push((R.edi >>> 0)); // 6d98b9: push edi
        R.edi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6d98ba: mov edi, dword ptr [esp + 0x22c]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6d98c1: or eax, 0xffffffff
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d98c4: test edi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 6d98c6: mov ebp, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6d98c8: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6d98d0: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6d98d4: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x6d9a9f; continue; } // 6d98d8: je 0x6d9a9f
        pc = 0x6d98de; continue;
      case 0x6d98de:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d98de: mov al, byte ptr [esp + 0x230]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d98e5: test al, al
        if (R.zf) { pc = 0x6d98f8; continue; } // 6d98e7: je 0x6d98f8
        pc = 0x6d98e9; continue;
      case 0x6d98e9:
        R.ebx = (0xa15a8c) | 0; // 6d98e9: mov ebx, 0xa15a8c
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xa15a78); // 6d98ee: mov dword ptr [esp + 0x1c], 0xa15a78
        pc = 0x6d9905; continue; // 6d98f6: jmp 0x6d9905
      case 0x6d98f8:
        R.ebx = (0xa15a60) | 0; // 6d98f8: mov ebx, 0xa15a60
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xa15a48); // 6d98fd: mov dword ptr [esp + 0x1c], 0xa15a48
        pc = 0x6d9905; continue;
      case 0x6d9905:
        R.push(0x9c7848); // 6d9905: push 0x9c7848
        R.push((R.ebx >>> 0)); // 6d990a: push ebx
        R.push(0x987da0); // 6d990b: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6d9910: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9915: add esp, 8
        R.push((R.eax >>> 0)); // 6d9918: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 6d9919: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 6d991e: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9920: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d9923: test esi, esi
        if (R.zf) { pc = 0x6d99c1; continue; } // 6d9925: je 0x6d99c1
        pc = 0x6d992b; continue;
      case 0x6d992b:
        R.push(0x0); // 6d992b: push 0
        R.push(0x0); // 6d992d: push 0
        R.push((R.esi >>> 0)); // 6d992f: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 6d9930: call 0x946a22
        R.push((R.esi >>> 0)); // 6d9935: push esi
        R.push(0x1); // 6d9936: push 1
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6d9938: lea eax, [esp + 0x28]
        R.push(0x4); // 6d993c: push 4
        R.push((R.eax >>> 0)); // 6d993e: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 6d993f: call 0x945bfe
        R.push((R.esi >>> 0)); // 6d9944: push esi
        R.push(0x1); // 6d9945: push 1
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6d9947: lea ecx, [esp + 0x48]
        R.push(0x4); // 6d994b: push 4
        R.push((R.ecx >>> 0)); // 6d994d: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 6d994e: call 0x945bfe
        R.push((R.esi >>> 0)); // 6d9953: push esi
        R.push(0x1); // 6d9954: push 1
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 6d9956: lea edx, [esp + 0x44]
        R.push(0x4); // 6d995a: push 4
        R.push((R.edx >>> 0)); // 6d995c: push edx
        R.call(0x945bfe, { n: 15, thisEcx: true, calleeClean: false }); // 6d995d: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6d9962: mov eax, dword ptr [esp + 0x60]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6d9966: add esp, 0x3c
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d9969: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d996d: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), 0x1, 32); // 6d9971: cmp eax, 1
        if (R.zf) { pc = 0x6d99aa; continue; } // 6d9974: je 0x6d99aa
        pc = 0x6d9976; continue;
      case 0x6d9976:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 6d9976: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 6d997a: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 6d9981: push ecx
        R.push((R.edx >>> 0)); // 6d9982: push edx
        R.push(0x0); // 6d9983: push 0
        R.push(0x0); // 6d9985: push 0
        R.push(0xa159b0); // 6d9987: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d998c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d9991: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6d9994: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 6d9998: lea ecx, [esp + 0x128]
        R.push(0xb5c); // 6d999f: push 0xb5c
        R.push((R.eax >>> 0)); // 6d99a4: push eax
        pc = 0x6d9a65; continue; // 6d99a5: jmp 0x6d9a65
      case 0x6d99aa:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x9c4, 32); // 6d99aa: cmp dword ptr [esp + 0x10], 0x9c4
        if (R.cL) { pc = 0x6d9bc3; continue; } // 6d99b2: jl 0x6d9bc3
        pc = 0x6d99b8; continue;
      case 0x6d99b8:
        R.push((R.esi >>> 0)); // 6d99b8: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 6d99b9: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d99be: add esp, 4
        pc = 0x6d99c1; continue;
      case 0x6d99c1:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d99c1: mov edx, dword ptr [esp + 0x1c]
        R.push(0x9c7848); // 6d99c5: push 0x9c7848
        R.push((R.edx >>> 0)); // 6d99ca: push edx
        R.push(0x987da0); // 6d99cb: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6d99d0: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d99d5: add esp, 8
        R.push((R.eax >>> 0)); // 6d99d8: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 6d99d9: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 6d99de: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d99e0: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d99e3: test esi, esi
        if (R.zf) { pc = 0x6d9ac5; continue; } // 6d99e5: je 0x6d9ac5
        pc = 0x6d99eb; continue;
      case 0x6d99eb:
        R.push(0x0); // 6d99eb: push 0
        R.push(0x0); // 6d99ed: push 0
        R.push((R.esi >>> 0)); // 6d99ef: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 6d99f0: call 0x946a22
        R.push((R.esi >>> 0)); // 6d99f5: push esi
        R.push(0x1); // 6d99f6: push 1
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6d99f8: lea eax, [esp + 0x28]
        R.push(0x4); // 6d99fc: push 4
        R.push((R.eax >>> 0)); // 6d99fe: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 6d99ff: call 0x945bfe
        R.push((R.esi >>> 0)); // 6d9a04: push esi
        R.push(0x1); // 6d9a05: push 1
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 6d9a07: lea ecx, [esp + 0x44]
        R.push(0x4); // 6d9a0b: push 4
        R.push((R.ecx >>> 0)); // 6d9a0d: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 6d9a0e: call 0x945bfe
        R.push((R.esi >>> 0)); // 6d9a13: push esi
        R.push(0x1); // 6d9a14: push 1
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 6d9a16: lea edx, [esp + 0x44]
        R.push(0x4); // 6d9a1a: push 4
        R.push((R.edx >>> 0)); // 6d9a1c: push edx
        R.call(0x945bfe, { n: 15, thisEcx: true, calleeClean: false }); // 6d9a1d: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6d9a22: mov eax, dword ptr [esp + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6d9a26: add esp, 0x3c
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d9a29: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d9a2d: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), 0x1, 32); // 6d9a31: cmp eax, 1
        if (R.zf) { pc = 0x6d9aae; continue; } // 6d9a34: je 0x6d9aae
        pc = 0x6d9a36; continue;
      case 0x6d9a36:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 6d9a36: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 6d9a3d: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 6d9a41: push ecx
        R.push((R.edx >>> 0)); // 6d9a42: push edx
        R.push(0x0); // 6d9a43: push 0
        R.push(0x0); // 6d9a45: push 0
        R.push(0xa159b0); // 6d9a47: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d9a4c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d9a51: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 6d9a54: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 6d9a5b: lea ecx, [esp + 0x28]
        R.push(0xb7b); // 6d9a5f: push 0xb7b
        R.push((R.eax >>> 0)); // 6d9a64: push eax
        pc = 0x6d9a65; continue;
      case 0x6d9a65:
        R.push((R.ecx >>> 0)); // 6d9a65: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d9a66: call 0x90d130
        R.push((R.eax >>> 0)); // 6d9a6b: push eax
        R.push(0x9870e8); // 6d9a6c: push 0x9870e8
        R.push(0xae24d0); // 6d9a71: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6d9a76: call 0x944c9f
        R.push(0x0); // 6d9a7b: push 0
        R.push(0xae24d0); // 6d9a7d: push 0xae24d0
        R.push(0x9870e0); // 6d9a82: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 6d9a87: call 0x5e8290
        R.push((R.esi >>> 0)); // 6d9a8c: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6d9a8d: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 6d9a97: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6d9a9c: add esp, 0x28
        pc = 0x6d9a9f; continue;
      case 0x6d9a9f:
        R.edi = (R.pop()) | 0; // 6d9a9f: pop edi
        R.esi = (R.pop()) | 0; // 6d9aa0: pop esi
        R.ebp = (R.pop()) | 0; // 6d9aa1: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d9aa2: xor al, al
        R.ebx = (R.pop()) | 0; // 6d9aa4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6d9aa5: add esp, 0x218
        return R.ret(2); // 6d9aab: ret 8
      case 0x6d9aae:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x9c4, 32); // 6d9aae: cmp dword ptr [esp + 0x10], 0x9c4
        if (R.cL) { pc = 0x6d9bc3; continue; } // 6d9ab6: jl 0x6d9bc3
        pc = 0x6d9abc; continue;
      case 0x6d9abc:
        R.push((R.esi >>> 0)); // 6d9abc: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 6d9abd: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d9ac2: add esp, 4
        pc = 0x6d9ac5; continue;
      case 0x6d9ac5:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6d9ac5: mov ecx, dword ptr [esp + 0x24]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 6d9ac9: cmp ecx, -1
        if (R.zf) { pc = 0x6d9ae5; continue; } // 6d9acc: je 0x6d9ae5
        pc = 0x6d9ace; continue;
      case 0x6d9ace:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d9ace: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6d9ad2: cmp eax, -1
        if (!R.zf) { pc = 0x6d9add; continue; } // 6d9ad5: jne 0x6d9add
        pc = 0x6d9ad7; continue;
      case 0x6d9ad7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d9ad7: mov eax, dword ptr [esp + 0x1c]
        pc = 0x6d9ae7; continue; // 6d9adb: jmp 0x6d9ae7
      case 0x6d9add:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d9add: cmp ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d9adf: mov eax, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x6d9ae7; continue; } // 6d9ae3: jg 0x6d9ae7
        pc = 0x6d9ae5; continue;
      case 0x6d9ae5:
        R.eax = ((R.ebx >>> 0)) | 0; // 6d9ae5: mov eax, ebx
        pc = 0x6d9ae7; continue;
      case 0x6d9ae7:
        R.push(0x9a7f28); // 6d9ae7: push 0x9a7f28
        R.push((R.eax >>> 0)); // 6d9aec: push eax
        R.push(0x987da0); // 6d9aed: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6d9af2: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9af7: add esp, 8
        R.push((R.eax >>> 0)); // 6d9afa: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 6d9afb: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 6d9b00: mov esi, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6d9b02: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9b04: add esp, 8
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 6d9b07: cmp esi, ebx
        if (!R.zf) { pc = 0x6d9b76; continue; } // 6d9b09: jne 0x6d9b76
        pc = 0x6d9b0b; continue;
      case 0x6d9b0b:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 6d9b0b: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6d9b12: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 6d9b16: push edx
        R.push((R.eax >>> 0)); // 6d9b17: push eax
        R.push((R.ebx >>> 0)); // 6d9b18: push ebx
        R.push((R.ebx >>> 0)); // 6d9b19: push ebx
        R.push(0xa159b0); // 6d9b1a: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d9b1f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d9b24: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 6d9b27: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 6d9b2e: lea edx, [esp + 0x28]
        R.push(0xba4); // 6d9b32: push 0xba4
        R.push((R.ecx >>> 0)); // 6d9b37: push ecx
        R.push((R.edx >>> 0)); // 6d9b38: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d9b39: call 0x90d130
        R.push((R.eax >>> 0)); // 6d9b3e: push eax
        R.push(0x9870e8); // 6d9b3f: push 0x9870e8
        R.push(0xae24d0); // 6d9b44: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6d9b49: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6d9b4e: push ebx
        R.push(0xae24d0); // 6d9b4f: push 0xae24d0
        R.push(0x9870e0); // 6d9b54: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6d9b59: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6d9b5e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6d9b61: mov dword ptr [0xb67a34], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d9b67: xor al, al
        R.edi = (R.pop()) | 0; // 6d9b69: pop edi
        R.esi = (R.pop()) | 0; // 6d9b6a: pop esi
        R.ebp = (R.pop()) | 0; // 6d9b6b: pop ebp
        R.ebx = (R.pop()) | 0; // 6d9b6c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6d9b6d: add esp, 0x218
        return R.ret(2); // 6d9b73: ret 8
      case 0x6d9b76:
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 6d9b76: mov ecx, dword ptr [0xb6b7c0]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 6d9b7c: mov dword ptr [esp + 0x14], 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 6d9b84: mov dword ptr [esp + 0x10], ebx
        R.push((R.esi >>> 0)); // 6d9b88: push esi
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 6d9b89: mov eax, dword ptr [ecx + 0x18]
        R.push(0x1); // 6d9b8c: push 1
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d9b8e: inc eax
        R.push(0x4); // 6d9b8f: push 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6d9b91: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d9b95: mov dword ptr [ecx + 0x18], eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6d9b98: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 6d9b9c: push eax
        R.call(0x945ce6, { n: 0, thisEcx: true, calleeClean: false }); // 6d9b9d: call 0x945ce6
        R.push((R.esi >>> 0)); // 6d9ba2: push esi
        R.push(0x1); // 6d9ba3: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 6d9ba5: lea ecx, [esp + 0x30]
        R.push(0x4); // 6d9ba9: push 4
        R.push((R.ecx >>> 0)); // 6d9bab: push ecx
        R.call(0x945ce6, { n: 0, thisEcx: true, calleeClean: false }); // 6d9bac: call 0x945ce6
        R.push((R.esi >>> 0)); // 6d9bb1: push esi
        R.push(0x1); // 6d9bb2: push 1
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 6d9bb4: lea edx, [esp + 0x38]
        R.push(0x4); // 6d9bb8: push 4
        R.push((R.edx >>> 0)); // 6d9bba: push edx
        R.call(0x945ce6, { n: 12, thisEcx: true, calleeClean: false }); // 6d9bbb: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 6d9bc0: add esp, 0x30
        pc = 0x6d9bc3; continue;
      case 0x6d9bc3:
        R.push(0x2); // 6d9bc3: push 2
        R.push(0x0); // 6d9bc5: push 0
        R.push((R.esi >>> 0)); // 6d9bc7: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 6d9bc8: call 0x946a22
        R.push((R.esi >>> 0)); // 6d9bcd: push esi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 6d9bce: call 0x946aae
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d9bd3: mov ecx, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x240) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d9bd7: mov dl, byte ptr [esp + 0x240]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 6d9bde: mov dword ptr [edi], eax
        R.push((R.esi >>> 0)); // 6d9be0: push esi
        R.eax = (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d9be1: movsx eax, word ptr [ebp + 6]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6d9be5: mov dword ptr [edi + 4], eax
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 6d9be8: mov dword ptr [edi + 8], ecx
        R.m.w8(((R.edi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d9beb: mov byte ptr [edi + 0xc], dl
        R.eax = (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d9bee: movsx eax, word ptr [ebp + 6]
        R.push((R.eax >>> 0)); // 6d9bf2: push eax
        R.ebp = (R.add((R.ebp >>> 0), 0x720, 32)) | 0; // 6d9bf3: add ebp, 0x720
        R.push(0xe); // 6d9bf9: push 0xe
        R.push((R.ebp >>> 0)); // 6d9bfb: push ebp
        R.call(0x945ce6, { n: 0, thisEcx: true, calleeClean: false }); // 6d9bfc: call 0x945ce6
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6d9c01: mov ecx, dword ptr [esp + 0x30]
        R.push(0x0); // 6d9c05: push 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d9c07: test eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cBE ? 1 : 0) & 0xff) << 0)) | 0; // 6d9c09: seta bl
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6d9c0c: inc ecx
        R.push(0x8); // 6d9c0d: push 8
        R.push((R.esi >>> 0)); // 6d9c0f: push esi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6d9c10: mov dword ptr [esp + 0x3c], ecx
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 6d9c14: call 0x946a22
        R.push((R.esi >>> 0)); // 6d9c19: push esi
        R.push(0x1); // 6d9c1a: push 1
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 6d9c1c: lea ecx, [esp + 0x44]
        R.push(0x4); // 6d9c20: push 4
        R.push((R.ecx >>> 0)); // 6d9c22: push ecx
        R.call(0x945ce6, { n: 0, thisEcx: true, calleeClean: false }); // 6d9c23: call 0x945ce6
        R.push((R.esi >>> 0)); // 6d9c28: push esi
        R.call(0x945a09, { n: 16, thisEcx: false, calleeClean: false }); // 6d9c29: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 6d9c2e: add esp, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d9c31: mov al, bl
        R.edi = (R.pop()) | 0; // 6d9c33: pop edi
        R.esi = (R.pop()) | 0; // 6d9c34: pop esi
        R.ebp = (R.pop()) | 0; // 6d9c35: pop ebp
        R.ebx = (R.pop()) | 0; // 6d9c36: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6d9c37: add esp, 0x218
        return R.ret(2); // 6d9c3d: ret 8
      default: throw new Error(`f_6d98b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
