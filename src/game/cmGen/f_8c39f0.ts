// 0x8c39f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 53b900=1, 541f90=3, 55d270=4tc, 5c6710=1tc, 62c400=1tc, 7757d0=5tc, 8cb340=4tc, 8cb590=1tc, 8cb630=1tc, 8cf5e0=2tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c39f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c39f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8c39f0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c8, 32)) | 0; // 8c39f0: sub esp, 0x1c8
        R.push((R.ebx >>> 0)); // 8c39f6: push ebx
        R.push((R.ebp >>> 0)); // 8c39f7: push ebp
        R.push((R.esi >>> 0)); // 8c39f8: push esi
        R.push((R.edi >>> 0)); // 8c39f9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c39fa: mov edi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c39fc: xor bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8c39fe: mov dword ptr [esp + 0x20], edi
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c3a02: mov byte ptr [esp + 0x11], bl
        pc = 0x8c3a0c; continue; // 8c3a06: jmp 0x8c3a0c
      case 0x8c3a08:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3a08: mov bl, byte ptr [esp + 0x11]
        pc = 0x8c3a0c; continue;
      case 0x8c3a0c:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c3a0c: test bl, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8c3a0e: mov dword ptr [esp + 0x14], 0
        if (!R.zf) { pc = 0x8c3a28; continue; } // 8c3a16: jne 0x8c3a28
        pc = 0x8c3a18; continue;
      case 0x8c3a18:
        R.esi = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 8c3a18: mov esi, dword ptr [esp + 0x1dc]
        R.ebp = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 8c3a1f: mov ebp, dword ptr [esi + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 8c3a22: mov dword ptr [esp + 0x18], ebp
        pc = 0x8c3a3a; continue; // 8c3a26: jmp 0x8c3a3a
      case 0x8c3a28:
        R.eax = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 8c3a28: mov eax, dword ptr [esp + 0x1dc]
        R.esi = ((R.eax >>> 0)) | 0; // 8c3a2f: mov esi, eax
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 8c3a31: mov ecx, dword ptr [eax + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c3a34: mov dword ptr [esp + 0x18], ecx
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c3a38: mov ebp, ecx
        pc = 0x8c3a3a; continue;
      case 0x8c3a3a:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 8c3a3a: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3a3d: test eax, eax
        if (R.zf) { pc = 0x8c3a74; continue; } // 8c3a3f: je 0x8c3a74
        pc = 0x8c3a41; continue;
      case 0x8c3a41:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 8c3a41: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 8c3a44: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8c3a45: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c3a4a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3a4d: test eax, eax
        if (!R.zf) { pc = 0x8c3a74; continue; } // 8c3a4f: jne 0x8c3a74
        pc = 0x8c3a51; continue;
      case 0x8c3a51:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 8c3a51: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8c3a54: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 8c3a5a: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 8c3a5b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3a60: test eax, eax
        if (!R.zf) { pc = 0x8c3a74; continue; } // 8c3a62: jne 0x8c3a74
        pc = 0x8c3a64; continue;
      case 0x8c3a64:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c3a64: test bl, bl
        if (!R.zf) { pc = 0x8c3a6d; continue; } // 8c3a66: jne 0x8c3a6d
        pc = 0x8c3a68; continue;
      case 0x8c3a68:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3a68: mov al, byte ptr [esi + 0x40]
        pc = 0x8c3a70; continue; // 8c3a6b: jmp 0x8c3a70
      case 0x8c3a6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3a6d: mov al, byte ptr [esi + 0x41]
        pc = 0x8c3a70; continue;
      case 0x8c3a70:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c3a70: test al, al
        if (!R.zf) { pc = 0x8c3a79; continue; } // 8c3a72: jne 0x8c3a79
        pc = 0x8c3a74; continue;
      case 0x8c3a74:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfffffffe, 32); // 8c3a74: cmp dword ptr [esi], -2
        if (!R.zf) { pc = 0x8c3a81; continue; } // 8c3a77: jne 0x8c3a81
        pc = 0x8c3a79; continue;
      case 0x8c3a79:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 8c3a79: mov dword ptr [esp + 0x14], 1
        pc = 0x8c3a81; continue;
      case 0x8c3a81:
        R.push((R.ebp >>> 0)); // 8c3a81: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8c3a82: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c3a87: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3a8a: test eax, eax
        if (R.zf) { pc = 0x8c3a95; continue; } // 8c3a8c: je 0x8c3a95
        pc = 0x8c3a8e; continue;
      case 0x8c3a8e:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x4); // 8c3a8e: mov byte ptr [esp + 0x12], 4
        pc = 0x8c3aad; continue; // 8c3a93: jmp 0x8c3aad
      case 0x8c3a95:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 8c3a95: lea ecx, [esp + 0x110]
        R.push(0x0); // 8c3a9c: push 0
        R.push((R.ecx >>> 0)); // 8c3a9e: push ecx
        R.push((R.ebp >>> 0)); // 8c3a9f: push ebp
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x2); // 8c3aa0: mov byte ptr [esp + 0x1e], 2
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 8c3aa5: call 0x541f90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c3aaa: add esp, 0xc
        pc = 0x8c3aad; continue;
      case 0x8c3aad:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3aad: mov eax, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c3ab1: xor bl, bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3ab3: test eax, eax
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c3ab5: mov byte ptr [esp + 0x10], bl
        if (R.zf) { pc = 0x8c3af9; continue; } // 8c3ab9: je 0x8c3af9
        pc = 0x8c3abb; continue;
      case 0x8c3abb:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 8c3abb: lea edx, [esp + 0x110]
        R.esi = (0x32) | 0; // 8c3ac2: mov esi, 0x32
        pc = 0x8c3ac7; continue;
      case 0x8c3ac7:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c3ac7: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3ac9: test eax, eax
        if (R.zf) { pc = 0x8c3aef; continue; } // 8c3acb: je 0x8c3aef
        pc = 0x8c3acd; continue;
      case 0x8c3acd:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c3acd: mov ecx, dword ptr [eax]
        R.ebp = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c3acf: mov ebp, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 8c3ad5: cmp ecx, ebp
        if (!R.cL) { pc = 0x8c3aef; continue; } // 8c3ad7: jge 0x8c3aef
        pc = 0x8c3ad9; continue;
      case 0x8c3ad9:
        R.ebp = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c3ad9: mov ebp, dword ptr [edi + 0x86e]
        R.logic(R.m.u8(((R.ebp + R.ecx * 8) | 0) >>> 0) & 0x20, 8); // 8c3adf: test byte ptr [ebp + ecx*8], 0x20
        if (R.zf) { pc = 0x8c3aef; continue; } // 8c3ae4: je 0x8c3aef
        pc = 0x8c3ae6; continue;
      case 0x8c3ae6:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c3ae6: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c3ae9: inc bl
        R.m.w32(((R.esp + R.ecx * 4 + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 8c3aeb: mov dword ptr [esp + ecx*4 + 0x48], eax
        pc = 0x8c3aef; continue;
      case 0x8c3aef:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 8c3aef: add edx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 8c3af2: dec esi
        if (!R.zf) { pc = 0x8c3ac7; continue; } // 8c3af3: jne 0x8c3ac7
        pc = 0x8c3af5; continue;
      case 0x8c3af5:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c3af5: mov byte ptr [esp + 0x10], bl
        pc = 0x8c3af9; continue;
      case 0x8c3af9:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c3af9: movsx eax, byte ptr [esp + 0x11]
        R.ecx = ((R.eax >>> 0)) | 0; // 8c3afe: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c3b00: xor dl, dl
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 8c3b02: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3b05: add ecx, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c3b07: mov byte ptr [esp + 0x13], dl
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c3b0b: lea ecx, [eax + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8c3b0e: lea ecx, [ecx + ecx*2]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 8c3b11: lea eax, [eax + ecx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8c3b14: mov dword ptr [esp + 0x24], eax
        pc = 0x8c3b18; continue;
      case 0x8c3b18:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c3b18: mov esi, dword ptr [esp + 0x24]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c3b1c: movsx eax, dl
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3b1f: add esi, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c3b21: lea ecx, [eax + eax*8]
        R.eax = (((R.esi + R.ecx * 8) | 0)) | 0; // 8c3b24: lea eax, [esi + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 8c3b27: mov ecx, dword ptr [esp + 0x1e0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3b2e: add ecx, eax
        R.eax = (R.m.u32(((R.ecx + 0x190) | 0) >>> 0)) | 0; // 8c3b30: mov eax, dword ptr [ecx + 0x190]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8c3b36: cmp eax, -1
        if (R.zf) { pc = 0x8c3cd3; continue; } // 8c3b39: je 0x8c3cd3
        pc = 0x8c3b3f; continue;
      case 0x8c3b3f:
        R.sub(R.m.u8(((R.ecx + 0x1ad) | 0) >>> 0), 0xfb, 8); // 8c3b3f: cmp byte ptr [ecx + 0x1ad], 0xfb
        if (R.zf) { pc = 0x8c3cd3; continue; } // 8c3b46: je 0x8c3cd3
        pc = 0x8c3b4c; continue;
      case 0x8c3b4c:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8c3b4c: cmp dl, 0xb
        if (R.cL) { pc = 0x8c3b5e; continue; } // 8c3b4f: jl 0x8c3b5e
        pc = 0x8c3b51; continue;
      case 0x8c3b51:
        R.sub(R.m.u8(((R.ecx + 0x1c2) | 0) >>> 0), 0xff, 8); // 8c3b51: cmp byte ptr [ecx + 0x1c2], 0xff
        if (R.zf) { pc = 0x8c3cd3; continue; } // 8c3b58: je 0x8c3cd3
        pc = 0x8c3b5e; continue;
      case 0x8c3b5e:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c3b5e: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3b64: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c3b67: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3b6a: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c3b6d: lea esi, [ecx + eax*2]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 8c3b70: mov eax, dword ptr [ecx + eax*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3b74: test eax, eax
        if (R.zf) { pc = 0x8c3ce6; continue; } // 8c3b76: je 0x8c3ce6
        pc = 0x8c3b7c; continue;
      case 0x8c3b7c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c3b7c: test esi, esi
        if (R.zf) { pc = 0x8c3b8f; continue; } // 8c3b7e: je 0x8c3b8f
        pc = 0x8c3b80; continue;
      case 0x8c3b80:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3b80: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c3b82: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c3b87: cmp edx, eax
        if (!R.cL) { pc = 0x8c3cd3; continue; } // 8c3b89: jge 0x8c3cd3
        pc = 0x8c3b8f; continue;
      case 0x8c3b8f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3b8f: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 8c3b93: cmp cl, 2
        if (!R.zf) { pc = 0x8c3bb0; continue; } // 8c3b96: jne 0x8c3bb0
        pc = 0x8c3b98; continue;
      case 0x8c3b98:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3b98: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c3b9e: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3b9f: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3ba4: test eax, eax
        if (!R.zf) { pc = 0x8c3cd3; continue; } // 8c3ba6: jne 0x8c3cd3
        pc = 0x8c3bac; continue;
      case 0x8c3bac:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3bac: mov cl, byte ptr [esp + 0x12]
        pc = 0x8c3bb0; continue;
      case 0x8c3bb0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3bb0: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c3bb2: mov edx, dword ptr [edi + 0x86e]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 8c3bb8: lea eax, [edx + eax*8]
        R.logic(R.m.u8(((R.eax) | 0) >>> 0) & ((R.ecx >>> 0) & 0xff), 8); // 8c3bbb: test byte ptr [eax], cl
        if (R.zf) { pc = 0x8c3c53; continue; } // 8c3bbd: je 0x8c3c53
        pc = 0x8c3bc3; continue;
      case 0x8c3bc3:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c3bc3: xor edi, edi
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 8c3bc5: cmp cl, 4
        if (!R.zf) { pc = 0x8c3bda; continue; } // 8c3bc8: jne 0x8c3bda
        pc = 0x8c3bca; continue;
      case 0x8c3bca:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c3bca: movzx ax, byte ptr [eax + 7]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c3bcf: movzx di, byte ptr [esi + 0x22]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3bd4: sub edi, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 8c3bd6: mov bl, 5
        pc = 0x8c3bfc; continue; // 8c3bd8: jmp 0x8c3bfc
      case 0x8c3bda:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3bda: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c3be0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3be1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3be6: test eax, eax
        if (R.zf) { pc = 0x8c3bfa; continue; } // 8c3be8: je 0x8c3bfa
        pc = 0x8c3bea; continue;
      case 0x8c3bea:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3bea: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c3bf0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3bf1: call 0x4cf5a0
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c3bf6: mov di, word ptr [eax + 0x3b]
        pc = 0x8c3bfa; continue;
      case 0x8c3bfa:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 8c3bfa: mov bl, 2
        pc = 0x8c3bfc; continue;
      case 0x8c3bfc:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c3bfc: movsx ecx, di
        R.eax = ((R.ecx >>> 0)) | 0; // 8c3bff: mov eax, ecx
        R.ebp = (0xa) | 0; // 8c3c01: mov ebp, 0xa
        R.edx = R.eax < 0 ? -1 : 0; // 8c3c06: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8c3c07: idiv ebp
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c3c09: mov byte ptr [esp + 0x1c], bl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8c3c0d: test edx, edx
        if (!R.zf) { pc = 0x8c3c17; continue; } // 8c3c0f: jne 0x8c3c17
        pc = 0x8c3c11; continue;
      case 0x8c3c11:
        R.sub(((R.edi >>> 0) & 0xffff), 0x32, 16); // 8c3c11: cmp di, 0x32
        if (R.cLE) { pc = 0x8c3c1d; continue; } // 8c3c15: jle 0x8c3c1d
        pc = 0x8c3c17; continue;
      case 0x8c3c17:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 8c3c17: cmp di, 1
        if (!R.zf) { pc = 0x8c3c4b; continue; } // 8c3c1b: jne 0x8c3c4b
        pc = 0x8c3c1d; continue;
      case 0x8c3c1d:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c3c1d: mov edx, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3c21: mov edi, dword ptr [esp + 0x20]
        R.push(0x0); // 8c3c25: push 0
        R.push((R.edx >>> 0)); // 8c3c27: push edx
        R.push((R.ecx >>> 0)); // 8c3c28: push ecx
        R.push((R.esi >>> 0)); // 8c3c29: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3c2a: mov ecx, edi
        R.call(0x8cb340, { n: 4, thisEcx: true, calleeClean: true }); // 8c3c2c: call 0x8cb340
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3c31: test eax, eax
        if (R.zf) { pc = 0x8c3c4f; continue; } // 8c3c33: je 0x8c3c4f
        pc = 0x8c3c35; continue;
      case 0x8c3c35:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 8c3c35: cmp bl, 5
        R.push((R.esi >>> 0)); // 8c3c38: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3c39: mov ecx, edi
        if (!R.zf) { pc = 0x8c3c44; continue; } // 8c3c3b: jne 0x8c3c44
        pc = 0x8c3c3d; continue;
      case 0x8c3c3d:
        R.call(0x8cb630, { n: 1, thisEcx: true, calleeClean: true }); // 8c3c3d: call 0x8cb630
        pc = 0x8c3c4f; continue; // 8c3c42: jmp 0x8c3c4f
      case 0x8c3c44:
        R.call(0x8cb590, { n: 1, thisEcx: true, calleeClean: true }); // 8c3c44: call 0x8cb590
        pc = 0x8c3c4f; continue; // 8c3c49: jmp 0x8c3c4f
      case 0x8c3c4b:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3c4b: mov edi, dword ptr [esp + 0x20]
        pc = 0x8c3c4f; continue;
      case 0x8c3c4f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3c4f: mov bl, byte ptr [esp + 0x10]
        pc = 0x8c3c53; continue;
      case 0x8c3c53:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3c53: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3c57: test eax, eax
        if (R.zf) { pc = 0x8c3cd3; continue; } // 8c3c59: je 0x8c3cd3
        pc = 0x8c3c5b; continue;
      case 0x8c3c5b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3c5b: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c3c5d: mov ecx, dword ptr [edi + 0x86e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3c63: mov dl, byte ptr [ecx + eax*8]
        R.ecx = (((R.ecx + R.eax * 8) | 0)) | 0; // 8c3c66: lea ecx, [ecx + eax*8]
        R.logic(((R.edx >>> 0) & 0xff) & 0x20, 8); // 8c3c69: test dl, 0x20
        if (R.zf) { pc = 0x8c3cd3; continue; } // 8c3c6c: je 0x8c3cd3
        pc = 0x8c3c6e; continue;
      case 0x8c3c6e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c3c6e: test esi, esi
        if (R.zf) { pc = 0x8c3c7e; continue; } // 8c3c70: je 0x8c3c7e
        pc = 0x8c3c72; continue;
      case 0x8c3c72:
        R.sub((R.eax >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 8c3c72: cmp eax, dword ptr [0xae2364]
        if (R.cL) { pc = 0x8c3c7e; continue; } // 8c3c78: jl 0x8c3c7e
        pc = 0x8c3c7a; continue;
      case 0x8c3c7a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c3c7a: xor eax, eax
        pc = 0x8c3cad; continue; // 8c3c7c: jmp 0x8c3cad
      case 0x8c3c7e:
        R.logic(R.m.u8(((R.ecx) | 0) >>> 0) & 0x20, 8); // 8c3c7e: test byte ptr [ecx], 0x20
        if (!R.zf) { pc = 0x8c3c87; continue; } // 8c3c81: jne 0x8c3c87
        pc = 0x8c3c83; continue;
      case 0x8c3c83:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c3c83: xor eax, eax
        pc = 0x8c3cad; continue; // 8c3c85: jmp 0x8c3cad
      case 0x8c3c87:
        R.edx = (R.m.u32(((R.edi + 0x93e) | 0) >>> 0)) | 0; // 8c3c87: mov edx, dword ptr [edi + 0x93e]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8c3c8d: mov dword ptr [esp + 0x28], eax
        R.eax = (R.m.u32(((R.edi + 0x93a) | 0) >>> 0)) | 0; // 8c3c91: mov eax, dword ptr [edi + 0x93a]
        R.push(0x8e55c0); // 8c3c97: push 0x8e55c0
        R.push(0xe); // 8c3c9c: push 0xe
        R.push((R.edx >>> 0)); // 8c3c9e: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8c3c9f: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 8c3ca3: push eax
        R.push((R.ecx >>> 0)); // 8c3ca4: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8c3ca5: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c3caa: add esp, 0x14
        pc = 0x8c3cad; continue;
      case 0x8c3cad:
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + 0x4) | 0) >>> 0), 1, 16)); // 8c3cad: inc word ptr [eax + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c3cb1: xor al, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c3cb3: test bl, bl
        if (R.cLE) { pc = 0x8c3cd3; continue; } // 8c3cb5: jle 0x8c3cd3
        pc = 0x8c3cb7; continue;
      case 0x8c3cb7:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c3cb7: movsx edx, al
        R.sub(R.m.u32(((R.esp + R.edx * 4 + 0x48) | 0) >>> 0), (R.esi >>> 0), 32); // 8c3cba: cmp dword ptr [esp + edx*4 + 0x48], esi
        if (R.zf) { pc = 0x8c3cc8; continue; } // 8c3cbe: je 0x8c3cc8
        pc = 0x8c3cc0; continue;
      case 0x8c3cc0:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c3cc0: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c3cc2: cmp al, bl
        if (R.cL) { pc = 0x8c3cb7; continue; } // 8c3cc4: jl 0x8c3cb7
        pc = 0x8c3cc6; continue;
      case 0x8c3cc6:
        pc = 0x8c3cd3; continue; // 8c3cc6: jmp 0x8c3cd3
      case 0x8c3cc8:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c3cc8: movsx eax, al
        R.m.w32(((R.esp + R.eax * 4 + 0x48) | 0) >>> 0, 0x0); // 8c3ccb: mov dword ptr [esp + eax*4 + 0x48], 0
        pc = 0x8c3cd3; continue;
      case 0x8c3cd3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3cd3: mov dl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c3cd7: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 8c3cd9: cmp dl, 0x14
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c3cdc: mov byte ptr [esp + 0x13], dl
        if (R.cL) { pc = 0x8c3b18; continue; } // 8c3ce0: jl 0x8c3b18
        pc = 0x8c3ce6; continue;
      case 0x8c3ce6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3ce6: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3cea: test eax, eax
        if (R.zf) { pc = 0x8c3e2c; continue; } // 8c3cec: je 0x8c3e2c
        pc = 0x8c3cf2; continue;
      case 0x8c3cf2:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c3cf2: test bl, bl
        if (R.cLE) { pc = 0x8c3e2c; continue; } // 8c3cf4: jle 0x8c3e2c
        pc = 0x8c3cfa; continue;
      case 0x8c3cfa:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c3cfa: movsx ecx, bl
        R.ebp = (((R.esp + 0x48) | 0)) | 0; // 8c3cfd: lea ebp, [esp + 0x48]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8c3d01: mov dword ptr [esp + 0x14], ecx
        pc = 0x8c3d05; continue;
      case 0x8c3d05:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c3d05: mov esi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c3d08: test esi, esi
        if (R.zf) { pc = 0x8c3e1a; continue; } // 8c3d0a: je 0x8c3e1a
        pc = 0x8c3d10; continue;
      case 0x8c3d10:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8c3d10: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 8c3d16: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 8c3d17: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c3d1c: test al, al
        if (!R.zf) { pc = 0x8c3e1a; continue; } // 8c3d1e: jne 0x8c3e1a
        pc = 0x8c3d24; continue;
      case 0x8c3d24:
        R.ebx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 8c3d24: mov ebx, dword ptr [esp + 0x1dc]
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8c3d2b: mov eax, dword ptr [ebx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3d2e: test eax, eax
        if (R.zf) { pc = 0x8c3d4b; continue; } // 8c3d30: je 0x8c3d4b
        pc = 0x8c3d32; continue;
      case 0x8c3d32:
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 8c3d32: mov ecx, dword ptr [0xae28f0]
        R.push(0x0); // 8c3d38: push 0
        R.push(0x1); // 8c3d3a: push 1
        R.push((R.eax >>> 0)); // 8c3d3c: push eax
        R.push((R.esi >>> 0)); // 8c3d3d: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 8c3d3e: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3d43: test eax, eax
        if (!R.zf) { pc = 0x8c3e1a; continue; } // 8c3d45: jne 0x8c3e1a
        pc = 0x8c3d4b; continue;
      case 0x8c3d4b:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c3d4b: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 8c3d4f: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 8c3d55: push 0
        R.push(0x0); // 8c3d57: push 0
        R.push((R.edx >>> 0)); // 8c3d59: push edx
        R.push(0xae2c90); // 8c3d5a: push 0xae2c90
        R.push((R.esi >>> 0)); // 8c3d5f: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 8c3d60: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3d65: test eax, eax
        if (!R.zf) { pc = 0x8c3e1a; continue; } // 8c3d67: jne 0x8c3e1a
        pc = 0x8c3d6d; continue;
      case 0x8c3d6d:
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8c3d6d: mov eax, dword ptr [ebx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3d70: test eax, eax
        if (R.zf) { pc = 0x8c3d85; continue; } // 8c3d72: je 0x8c3d85
        pc = 0x8c3d74; continue;
      case 0x8c3d74:
        R.push((R.ebx >>> 0)); // 8c3d74: push ebx
        R.push((R.esi >>> 0)); // 8c3d75: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3d76: mov ecx, edi
        R.call(0x8cf5e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c3d78: call 0x8cf5e0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c3d7d: test al, al
        if (!R.zf) { pc = 0x8c3e1a; continue; } // 8c3d7f: jne 0x8c3e1a
        pc = 0x8c3d85; continue;
      case 0x8c3d85:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3d85: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c3d8b: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3d8c: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3d91: test eax, eax
        if (R.zf) { pc = 0x8c3dca; continue; } // 8c3d93: je 0x8c3dca
        pc = 0x8c3d95; continue;
      case 0x8c3d95:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3d95: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c3d9b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3d9c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3da1: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c3da3: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c3dc2; continue; } // 8c3da8: je 0x8c3dc2
        pc = 0x8c3daa; continue;
      case 0x8c3daa:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c3daa: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c3dad: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c3db3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c3db6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3db9: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3dbb: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c3dbd: lea eax, [edx + ecx*4]
        pc = 0x8c3dc4; continue; // 8c3dc0: jmp 0x8c3dc4
      case 0x8c3dc2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c3dc2: xor eax, eax
        pc = 0x8c3dc4; continue;
      case 0x8c3dc4:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 8c3dc4: cmp eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x8c3e1a; continue; } // 8c3dc8: je 0x8c3e1a
        pc = 0x8c3dca; continue;
      case 0x8c3dca:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c3dca: test esi, esi
        if (R.zf) { pc = 0x8c3dde; continue; } // 8c3dcc: je 0x8c3dde
        pc = 0x8c3dce; continue;
      case 0x8c3dce:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3dce: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c3dd0: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c3dd6: cmp eax, ecx
        if (R.cL) { pc = 0x8c3dde; continue; } // 8c3dd8: jl 0x8c3dde
        pc = 0x8c3dda; continue;
      case 0x8c3dda:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c3dda: xor eax, eax
        pc = 0x8c3e16; continue; // 8c3ddc: jmp 0x8c3e16
      case 0x8c3dde:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3dde: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c3de0: mov ecx, dword ptr [edi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.esi * 8) | 0) >>> 0) & 0x20, 8); // 8c3de6: test byte ptr [ecx + esi*8], 0x20
        if (!R.zf) { pc = 0x8c3df0; continue; } // 8c3dea: jne 0x8c3df0
        pc = 0x8c3dec; continue;
      case 0x8c3dec:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c3dec: xor eax, eax
        pc = 0x8c3e16; continue; // 8c3dee: jmp 0x8c3e16
      case 0x8c3df0:
        R.edx = (R.m.u32(((R.edi + 0x93e) | 0) >>> 0)) | 0; // 8c3df0: mov edx, dword ptr [edi + 0x93e]
        R.eax = (R.m.u32(((R.edi + 0x93a) | 0) >>> 0)) | 0; // 8c3df6: mov eax, dword ptr [edi + 0x93a]
        R.push(0x8e55c0); // 8c3dfc: push 0x8e55c0
        R.push(0xe); // 8c3e01: push 0xe
        R.push((R.edx >>> 0)); // 8c3e03: push edx
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8c3e04: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 8c3e08: push eax
        R.push((R.ecx >>> 0)); // 8c3e09: push ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 8c3e0a: mov dword ptr [esp + 0x4c], esi
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8c3e0e: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c3e13: add esp, 0x14
        pc = 0x8c3e16; continue;
      case 0x8c3e16:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + 0x6) | 0) >>> 0), 1, 16)); // 8c3e16: inc word ptr [eax + 6]
        pc = 0x8c3e1a; continue;
      case 0x8c3e1a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3e1a: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 8c3e1e: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8c3e21: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c3e22: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x8c3d05; continue; } // 8c3e26: jne 0x8c3d05
        pc = 0x8c3e2c; continue;
      case 0x8c3e2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3e2c: mov al, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c3e30: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c3e32: cmp al, 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c3e34: mov byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x8c3a08; continue; } // 8c3e38: jl 0x8c3a08
        pc = 0x8c3e3e; continue;
      case 0x8c3e3e:
        R.edi = (R.pop()) | 0; // 8c3e3e: pop edi
        R.esi = (R.pop()) | 0; // 8c3e3f: pop esi
        R.ebp = (R.pop()) | 0; // 8c3e40: pop ebp
        R.ebx = (R.pop()) | 0; // 8c3e41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c8, 32)) | 0; // 8c3e42: add esp, 0x1c8
        return R.ret(2); // 8c3e48: ret 8
      default: throw new Error(`f_8c39f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
