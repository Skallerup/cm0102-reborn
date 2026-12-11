// 0x6b79a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 53b900=1, 547d60=4, 547d90=3, 5896d0=4, 589bc0=0, 5e8290=9, 600a50=5, 6b7cf0=2, 7c3a40=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b79a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b79a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b79a0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 6b79a0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 6b79a6: push ebx
        R.push((R.ebp >>> 0)); // 6b79a7: push ebp
        R.push((R.esi >>> 0)); // 6b79a8: push esi
        R.push((R.edi >>> 0)); // 6b79a9: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 6b79aa: mov edi, dword ptr [esp + 0x214]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b79b1: xor ebp, ebp
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6b79b3: cmp edi, ebp
        if (!R.zf) { pc = 0x6b7a1e; continue; } // 6b79b5: jne 0x6b7a1e
        pc = 0x6b79b7; continue;
      case 0x6b79b7:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6b79b7: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6b79bb: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 6b79c2: push eax
        R.push((R.ecx >>> 0)); // 6b79c3: push ecx
        R.push((R.ebp >>> 0)); // 6b79c4: push ebp
        R.push((R.ebp >>> 0)); // 6b79c5: push ebp
        R.push(0xa15708); // 6b79c6: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b79cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b79d0: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6b79d3: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6b79d7: lea eax, [esp + 0x110]
        R.push(0xc45); // 6b79de: push 0xc45
        R.push((R.edx >>> 0)); // 6b79e3: push edx
        R.push((R.eax >>> 0)); // 6b79e4: push eax
        pc = 0x6b79e5; continue;
      case 0x6b79e5:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b79e5: call 0x90d130
        R.push((R.eax >>> 0)); // 6b79ea: push eax
        R.push(0x9870e8); // 6b79eb: push 0x9870e8
        R.push(0xae24d0); // 6b79f0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b79f5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 6b79fa: push ebp
        R.push(0xae24d0); // 6b79fb: push 0xae24d0
        R.push(0x9870e0); // 6b7a00: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b7a05: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b7a0a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 6b7a0d: mov dword ptr [0xb67a34], ebp
        R.edi = (R.pop()) | 0; // 6b7a13: pop edi
        R.esi = (R.pop()) | 0; // 6b7a14: pop esi
        R.ebp = (R.pop()) | 0; // 6b7a15: pop ebp
        R.ebx = (R.pop()) | 0; // 6b7a16: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7a17: add esp, 0x200
        return R.ret(0); // 6b7a1d: ret 
      case 0x6b7a1e:
        R.esi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6b7a1e: mov esi, dword ptr [esp + 0x21c]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 6b7a25: cmp esi, ebp
        if (!R.zf) { pc = 0x6b7a59; continue; } // 6b7a27: jne 0x6b7a59
        pc = 0x6b7a29; continue;
      case 0x6b7a29:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6b7a29: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6b7a30: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6b7a34: push ecx
        R.push((R.edx >>> 0)); // 6b7a35: push edx
        R.push((R.ebp >>> 0)); // 6b7a36: push ebp
        R.push((R.ebp >>> 0)); // 6b7a37: push ebp
        R.push(0xa15708); // 6b7a38: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b7a3d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b7a42: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6b7a45: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6b7a4c: lea ecx, [esp + 0x10]
        R.push(0xc4a); // 6b7a50: push 0xc4a
        R.push((R.eax >>> 0)); // 6b7a55: push eax
        R.push((R.ecx >>> 0)); // 6b7a56: push ecx
        pc = 0x6b79e5; continue; // 6b7a57: jmp 0x6b79e5
      case 0x6b7a59:
        R.sub(R.m.u32(((R.esp + 0x218) | 0) >>> 0), (R.ebp >>> 0), 32); // 6b7a59: cmp dword ptr [esp + 0x218], ebp
        if (!R.zf) { pc = 0x6b7a95; continue; } // 6b7a60: jne 0x6b7a95
        pc = 0x6b7a62; continue;
      case 0x6b7a62:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 6b7a62: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6b7a69: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6b7a6d: push edx
        R.push((R.eax >>> 0)); // 6b7a6e: push eax
        R.push((R.ebp >>> 0)); // 6b7a6f: push ebp
        R.push((R.ebp >>> 0)); // 6b7a70: push ebp
        R.push(0xa15708); // 6b7a71: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b7a76: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b7a7b: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6b7a7e: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6b7a85: lea edx, [esp + 0x10]
        R.push(0xc4f); // 6b7a89: push 0xc4f
        R.push((R.ecx >>> 0)); // 6b7a8e: push ecx
        R.push((R.edx >>> 0)); // 6b7a8f: push edx
        pc = 0x6b79e5; continue; // 6b7a90: jmp 0x6b79e5
      case 0x6b7a95:
        R.sub(R.m.u32(((R.edi + 0xcf) | 0) >>> 0), (R.ebp >>> 0), 32); // 6b7a95: cmp dword ptr [edi + 0xcf], ebp
        if (R.zf) { pc = 0x6b7cdc; continue; } // 6b7a9b: je 0x6b7cdc
        pc = 0x6b7aa1; continue;
      case 0x6b7aa1:
        R.push((R.ebp >>> 0)); // 6b7aa1: push ebp
        R.push((R.ebp >>> 0)); // 6b7aa2: push ebp
        R.push(0x1); // 6b7aa3: push 1
        R.push((R.ebp >>> 0)); // 6b7aa5: push ebp
        R.push((R.edi >>> 0)); // 6b7aa6: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b7aa7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b7aac: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7aaf: test eax, eax
        if (!R.zf) { pc = 0x6b7ad0; continue; } // 6b7ab1: jne 0x6b7ad0
        pc = 0x6b7ab3; continue;
      case 0x6b7ab3:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x128e, 16); // 6b7ab3: cmp word ptr [edi + 0x80], 0x128e
        if (!R.cL) { pc = 0x6b7ad0; continue; } // 6b7abc: jge 0x6b7ad0
        pc = 0x6b7abe; continue;
      case 0x6b7abe:
        R.push(0x64); // 6b7abe: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7ac0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7ac5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7ac8: test eax, eax
        if (!R.zf) { pc = 0x6b7cdc; continue; } // 6b7aca: jne 0x6b7cdc
        pc = 0x6b7ad0; continue;
      case 0x6b7ad0:
        R.push((R.edi >>> 0)); // 6b7ad0: push edi
        R.push((R.esi >>> 0)); // 6b7ad1: push esi
        R.call(0x6b7cf0, { n: 2, thisEcx: false, calleeClean: false }); // 6b7ad2: call 0x6b7cf0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b7ad7: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b7ada: test al, al
        if (R.zf) { pc = 0x6b7b7b; continue; } // 6b7adc: je 0x6b7b7b
        pc = 0x6b7ae2; continue;
      case 0x6b7ae2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7ae2: mov al, byte ptr [esi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b7ae5: test al, al
        if (R.zf) { pc = 0x6b7b7b; continue; } // 6b7ae7: je 0x6b7b7b
        pc = 0x6b7aed; continue;
      case 0x6b7aed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7aed: mov al, byte ptr [esi + 0x41]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b7af0: test al, al
        if (R.zf) { pc = 0x6b7b7b; continue; } // 6b7af2: je 0x6b7b7b
        pc = 0x6b7af8; continue;
      case 0x6b7af8:
        R.push((R.edi >>> 0)); // 6b7af8: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b7af9: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7afe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7b01: test eax, eax
        if (!R.zf) { pc = 0x6b7b7b; continue; } // 6b7b03: jne 0x6b7b7b
        pc = 0x6b7b05; continue;
      case 0x6b7b05:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7b05: mov bl, byte ptr [esp + 0x220]
        R.edi = (R.add((R.edi >>> 0), 0xd7, 32)) | 0; // 6b7b0c: add edi, 0xd7
        pc = 0x6b7b12; continue;
      case 0x6b7b12:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b7b12: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b7b14: test esi, esi
        if (R.zf) { pc = 0x6b7b69; continue; } // 6b7b16: je 0x6b7b69
        pc = 0x6b7b18; continue;
      case 0x6b7b18:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b7b18: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6b7b1e: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6b7b1f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7b24: test eax, eax
        if (R.zf) { pc = 0x6b7b69; continue; } // 6b7b26: je 0x6b7b69
        pc = 0x6b7b28; continue;
      case 0x6b7b28:
        R.ecx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 6b7b28: mov ecx, dword ptr [eax + 0x45]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b7b2b: test ecx, ecx
        if (!R.zf) { pc = 0x6b7b69; continue; } // 6b7b2d: jne 0x6b7b69
        pc = 0x6b7b2f; continue;
      case 0x6b7b2f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b7b2f: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7b32: test eax, eax
        if (R.zf) { pc = 0x6b7b69; continue; } // 6b7b34: je 0x6b7b69
        pc = 0x6b7b36; continue;
      case 0x6b7b36:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 6b7b36: cmp word ptr [eax + 0xb], 0x109a
        if (R.cLE) { pc = 0x6b7b69; continue; } // 6b7b3c: jle 0x6b7b69
        pc = 0x6b7b3e; continue;
      case 0x6b7b3e:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x5, 8); // 6b7b3e: cmp byte ptr [esi + 0x59], 5
        if (R.cLE) { pc = 0x6b7b69; continue; } // 6b7b42: jle 0x6b7b69
        pc = 0x6b7b44; continue;
      case 0x6b7b44:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xf, 8); // 6b7b44: cmp byte ptr [esi + 0x57], 0xf
        if (R.cLE) { pc = 0x6b7b69; continue; } // 6b7b48: jle 0x6b7b69
        pc = 0x6b7b4a; continue;
      case 0x6b7b4a:
        R.sub(R.m.u8(((R.esi + 0x58) | 0) >>> 0), 0xa, 8); // 6b7b4a: cmp byte ptr [esi + 0x58], 0xa
        if (R.cLE) { pc = 0x6b7b69; continue; } // 6b7b4e: jle 0x6b7b69
        pc = 0x6b7b50; continue;
      case 0x6b7b50:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6b7b50: cmp bl, 2
        if (R.cLE) { pc = 0x6b7b69; continue; } // 6b7b53: jle 0x6b7b69
        pc = 0x6b7b55; continue;
      case 0x6b7b55:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b7b55: movsx eax, bl
        R.push((R.eax >>> 0)); // 6b7b58: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7b59: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7b5e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7b61: test eax, eax
        if (!R.zf) { pc = 0x6b7c93; continue; } // 6b7b63: jne 0x6b7c93
        pc = 0x6b7b69; continue;
      case 0x6b7b69:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6b7b69: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 6b7b6a: add edi, 4
        R.sub((R.ebp >>> 0), 0x32, 32); // 6b7b6d: cmp ebp, 0x32
        if (R.cL) { pc = 0x6b7b12; continue; } // 6b7b70: jl 0x6b7b12
        pc = 0x6b7b72; continue;
      case 0x6b7b72:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 6b7b72: mov edi, dword ptr [esp + 0x214]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b7b79: xor ebp, ebp
        pc = 0x6b7b7b; continue;
      case 0x6b7b7b:
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 6b7b7b: mov edx, dword ptr [esp + 0x224]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b7b82: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 6b7b84: cmp ecx, dword ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b7b86: setne al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b7b89: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 6b7b8c: mov ecx, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b7b8e: xor ebx, ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6b7b90: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b7b93: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b7b95: add edx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b7b97: lea ecx, [eax + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6b7b9a: lea ecx, [ecx + ecx*2]
        R.ebp = (((R.edx + R.ecx * 4 + 0x1ce) | 0)) | 0; // 6b7b9d: lea ebp, [edx + ecx*4 + 0x1ce]
        pc = 0x6b7ba4; continue;
      case 0x6b7ba4:
        R.eax = (R.m.u32(((R.ebp + -0x3e) | 0) >>> 0)) | 0; // 6b7ba4: mov eax, dword ptr [ebp - 0x3e]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6b7ba7: cmp eax, -1
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7baa: je 0x6b7c7b
        pc = 0x6b7bb0; continue;
      case 0x6b7bb0:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 6b7bb0: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7bb4: je 0x6b7c7b
        pc = 0x6b7bba; continue;
      case 0x6b7bba:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b7bba: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7bc0: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b7bc3: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7bc6: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6b7bc9: lea esi, [ecx + eax*2]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 6b7bcc: mov eax, dword ptr [ecx + eax*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7bd0: test eax, eax
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7bd2: je 0x6b7c7b
        pc = 0x6b7bd8; continue;
      case 0x6b7bd8:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b7bd8: test esi, esi
        if (R.zf) { pc = 0x6b7beb; continue; } // 6b7bda: je 0x6b7beb
        pc = 0x6b7bdc; continue;
      case 0x6b7bdc:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b7bdc: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b7bde: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b7be3: cmp edx, eax
        if (!R.cL) { pc = 0x6b7c7b; continue; } // 6b7be5: jge 0x6b7c7b
        pc = 0x6b7beb; continue;
      case 0x6b7beb:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x14, 8); // 6b7beb: cmp byte ptr [esi + 0x18], 0x14
        if (!R.cLE) { pc = 0x6b7c7b; continue; } // 6b7bef: jg 0x6b7c7b
        pc = 0x6b7bf5; continue;
      case 0x6b7bf5:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b7bf5: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6b7bfb: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6b7bfc: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7c01: test eax, eax
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7c03: je 0x6b7c7b
        pc = 0x6b7c05; continue;
      case 0x6b7c05:
        R.ecx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 6b7c05: mov ecx, dword ptr [eax + 0x45]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b7c08: test ecx, ecx
        if (!R.zf) { pc = 0x6b7c7b; continue; } // 6b7c0a: jne 0x6b7c7b
        pc = 0x6b7c0c; continue;
      case 0x6b7c0c:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6b7c0c: mov eax, dword ptr [esp + 0x21c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7c13: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b7c16: test cl, cl
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7c18: je 0x6b7c7b
        pc = 0x6b7c1a; continue;
      case 0x6b7c1a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7c1a: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b7c1d: test cl, cl
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7c1f: je 0x6b7c7b
        pc = 0x6b7c21; continue;
      case 0x6b7c21:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6b7c21: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7c24: test eax, eax
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7c26: je 0x6b7c7b
        pc = 0x6b7c28; continue;
      case 0x6b7c28:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 6b7c28: mov edi, dword ptr [esp + 0x214]
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x57) | 0) >>> 0), 32); // 6b7c2f: cmp eax, dword ptr [edi + 0x57]
        if (!R.zf) { pc = 0x6b7c7b; continue; } // 6b7c32: jne 0x6b7c7b
        pc = 0x6b7c34; continue;
      case 0x6b7c34:
        R.push((R.edi >>> 0)); // 6b7c34: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b7c35: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7c3a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7c3d: test eax, eax
        if (!R.zf) { pc = 0x6b7c7b; continue; } // 6b7c3f: jne 0x6b7c7b
        pc = 0x6b7c41; continue;
      case 0x6b7c41:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 6b7c41: cmp byte ptr [esi + 0x59], 0xf
        if (R.cLE) { pc = 0x6b7c7b; continue; } // 6b7c45: jle 0x6b7c7b
        pc = 0x6b7c47; continue;
      case 0x6b7c47:
        R.push(0x5); // 6b7c47: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7c49: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7c4e: mov cl, byte ptr [esi + 0x57]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6b7c51: add al, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7c53: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6b7c56: cmp cl, al
        if (R.cLE) { pc = 0x6b7c7b; continue; } // 6b7c58: jle 0x6b7c7b
        pc = 0x6b7c5a; continue;
      case 0x6b7c5a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b7c5a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7c5d: test eax, eax
        if (R.zf) { pc = 0x6b7c7b; continue; } // 6b7c5f: je 0x6b7c7b
        pc = 0x6b7c61; continue;
      case 0x6b7c61:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 6b7c61: cmp word ptr [eax + 0xb], 0x109a
        if (!R.cL) { pc = 0x6b7c7b; continue; } // 6b7c67: jge 0x6b7c7b
        pc = 0x6b7c69; continue;
      case 0x6b7c69:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b7c69: mov ecx, dword ptr [0xb74350]
        R.push((R.edi >>> 0)); // 6b7c6f: push edi
        R.push((R.esi >>> 0)); // 6b7c70: push esi
        R.call(0x7c3a40, { n: 2, thisEcx: false, calleeClean: true }); // 6b7c71: call 0x7c3a40
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6b7c76: test ax, ax
        if (R.zf) { pc = 0x6b7cbb; continue; } // 6b7c79: je 0x6b7cbb
        pc = 0x6b7c7b; continue;
      case 0x6b7c7b:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6b7c7b: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x49, 32)) | 0; // 6b7c7c: add ebp, 0x49
        R.sub((R.ebx >>> 0), 0x14, 32); // 6b7c7f: cmp ebx, 0x14
        if (R.cL) { pc = 0x6b7ba4; continue; } // 6b7c82: jl 0x6b7ba4
        pc = 0x6b7c88; continue;
      case 0x6b7c88:
        R.edi = (R.pop()) | 0; // 6b7c88: pop edi
        R.esi = (R.pop()) | 0; // 6b7c89: pop esi
        R.ebp = (R.pop()) | 0; // 6b7c8a: pop ebp
        R.ebx = (R.pop()) | 0; // 6b7c8b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7c8c: add esp, 0x200
        return R.ret(0); // 6b7c92: ret 
      case 0x6b7c93:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 6b7c93: mov edx, dword ptr [esp + 0x218]
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 6b7c9a: mov eax, dword ptr [esp + 0x214]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b7ca1: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 6b7ca4: push ecx
        R.push((R.edx >>> 0)); // 6b7ca5: push edx
        R.push((R.eax >>> 0)); // 6b7ca6: push eax
        R.push((R.esi >>> 0)); // 6b7ca7: push esi
        R.call(0x5896d0, { n: 4, thisEcx: false, calleeClean: false }); // 6b7ca8: call 0x5896d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6b7cad: add esp, 0x10
        R.edi = (R.pop()) | 0; // 6b7cb0: pop edi
        R.esi = (R.pop()) | 0; // 6b7cb1: pop esi
        R.ebp = (R.pop()) | 0; // 6b7cb2: pop ebp
        R.ebx = (R.pop()) | 0; // 6b7cb3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7cb4: add esp, 0x200
        return R.ret(0); // 6b7cba: ret 
      case 0x6b7cbb:
        R.push((R.edi >>> 0)); // 6b7cbb: push edi
        R.push((R.esi >>> 0)); // 6b7cbc: push esi
        R.call(0x589bc0, { n: 0, thisEcx: false, calleeClean: false }); // 6b7cbd: call 0x589bc0
        R.push((R.edi >>> 0)); // 6b7cc2: push edi
        R.push((R.esi >>> 0)); // 6b7cc3: push esi
        R.call(0x547d60, { n: 4, thisEcx: false, calleeClean: false }); // 6b7cc4: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6b7cc9: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7ccc: test eax, eax
        if (!R.zf) { pc = 0x6b7cdc; continue; } // 6b7cce: jne 0x6b7cdc
        pc = 0x6b7cd0; continue;
      case 0x6b7cd0:
        R.push(0x1); // 6b7cd0: push 1
        R.push((R.edi >>> 0)); // 6b7cd2: push edi
        R.push((R.esi >>> 0)); // 6b7cd3: push esi
        R.call(0x547d90, { n: 3, thisEcx: false, calleeClean: false }); // 6b7cd4: call 0x547d90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b7cd9: add esp, 0xc
        pc = 0x6b7cdc; continue;
      case 0x6b7cdc:
        R.edi = (R.pop()) | 0; // 6b7cdc: pop edi
        R.esi = (R.pop()) | 0; // 6b7cdd: pop esi
        R.ebp = (R.pop()) | 0; // 6b7cde: pop ebp
        R.ebx = (R.pop()) | 0; // 6b7cdf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7ce0: add esp, 0x200
        return R.ret(0); // 6b7ce6: ret 
      default: throw new Error(`f_6b79a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
