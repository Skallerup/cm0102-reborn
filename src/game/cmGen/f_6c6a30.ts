// 0x6c6a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 547810=2, 547840=2, 6bce80=4tc, 6bd5b0=2tc, 6cb780=1tc, 6cb9b0=3c, 6cbad0=1tc, 6e1cd0=1tc, 6f09b0=2tcf, 6f4650=0t, 6f5b20=1tc, 6f9f90=6tc, 6fa1e0=0tf, 70def0=0t, 70df20=0t, 70df40=0t, 70dfa0=0t, 713e90=7tc, 7163c0=0t, 717410=0t, 897dc0=3tc, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6c8788_1u = [0x0, 0x1, 0x0, 0xa, 0xa, 0x2, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x3, 0x4, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x5, 0xa, 0x6, 0x7, 0xa, 0xa, 0xa, 0xa, 0x8, 0x9, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x3, 0x90, 0x90, 0x90, 0x81, 0xec, 0x3c, 0x2, 0x0, 0x0, 0x8b, 0x84, 0x24, 0x5c, 0x2, 0x0, 0x0, 0x53, 0x55, 0x8b, 0xac, 0x24, 0x48, 0x2, 0x0, 0x0, 0x56, 0x8b, 0xf1, 0x85, 0xed, 0x57, 0x89, 0x74, 0x24, 0x2c, 0xc7, 0x44, 0x24, 0x38, 0x0, 0x0, 0x0, 0x0, 0xc6, 0x44, 0x24, 0x33, 0x0, 0xc6, 0x44, 0x24, 0x32, 0x1, 0xc6, 0x44, 0x24, 0x1b, 0x0, 0xc6, 0x0, 0x0, 0x75, 0x9, 0x8a, 0x84, 0x24, 0x54, 0x2, 0x0, 0x0, 0xeb, 0x7, 0x8b, 0xcd, 0xe8, 0x4, 0xc5, 0x4, 0x0, 0x8a, 0x8e, 0xa9, 0x8e, 0x0, 0x0, 0x84, 0xc0, 0xf, 0x94, 0xc0, 0x80, 0xf9, 0xff, 0x88, 0x44, 0x24, 0x34, 0x75, 0x1f, 0x3b, 0xae, 0x9e, 0xf5, 0x0, 0x0, 0x74, 0x8, 0x3b, 0xae, 0xa2, 0xf5, 0x0, 0x0, 0x75, 0xf, 0x5f, 0x5e, 0x5d, 0x33, 0xc0, 0x5b, 0x81, 0xc4, 0x3c, 0x2, 0x0, 0x0, 0xc2, 0x24, 0x0, 0xf, 0xbe, 0x8e, 0xa7, 0x8e, 0x0, 0x0, 0x3c, 0x1, 0x8d, 0x41, 0xfc, 0x99, 0x8b, 0xd8, 0x75, 0x10, 0xf, 0xbe, 0xb6, 0xa8, 0x8e, 0x0, 0x0, 0x33, 0xda, 0x2b, 0xda, 0x8d, 0x46, 0xf5, 0xeb, 0xd, 0xf, 0xbe, 0xb6, 0xa8, 0x8e, 0x0, 0x0, 0x33];

export function f_6c6a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c6a30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c6a30:
        R.esp = (R.sub((R.esp >>> 0), 0x7c, 32)) | 0; // 6c6a30: sub esp, 0x7c
        R.push((R.esi >>> 0)); // 6c6a33: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6c6a34: mov esi, ecx
        R.push((R.edi >>> 0)); // 6c6a36: push edi
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, 0x0); // 6c6a37: mov dword ptr [esp + 0x64], 0
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6a3f: mov eax, dword ptr [esi + 0xf582]
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x0); // 6c6a45: mov byte ptr [esi + 0x8eb2], 0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x3e4ccccd); // 6c6a4c: mov dword ptr [esp + 0x40], 0x3e4ccccd
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6c6a54: mov ecx, dword ptr [eax + 0x69]
        R.eax = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 6c6a57: mov eax, dword ptr [ecx + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6a5a: test eax, eax
        if (R.zf) { pc = 0x6c6abc; continue; } // 6c6a5c: je 0x6c6abc
        pc = 0x6c6a5e; continue;
      case 0x6c6a5e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c6a5e: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 6c6a60: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c6a66: cmp eax, ecx
        if (R.zf) { pc = 0x6c6ab4; continue; } // 6c6a68: je 0x6c6ab4
        pc = 0x6c6a6a; continue;
      case 0x6c6a6a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 6c6a6a: cmp eax, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x6c6ab4; continue; } // 6c6a70: je 0x6c6ab4
        pc = 0x6c6a72; continue;
      case 0x6c6a72:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 6c6a72: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x6c6ab4; continue; } // 6c6a78: je 0x6c6ab4
        pc = 0x6c6a7a; continue;
      case 0x6c6a7a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 6c6a7a: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x6c6ab4; continue; } // 6c6a80: je 0x6c6ab4
        pc = 0x6c6a82; continue;
      case 0x6c6a82:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 6c6a82: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x6c6ab4; continue; } // 6c6a88: je 0x6c6ab4
        pc = 0x6c6a8a; continue;
      case 0x6c6a8a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 6c6a8a: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x6c6ab4; continue; } // 6c6a90: je 0x6c6ab4
        pc = 0x6c6a92; continue;
      case 0x6c6a92:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 6c6a92: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x6c6aaa; continue; } // 6c6a98: je 0x6c6aaa
        pc = 0x6c6a9a; continue;
      case 0x6c6a9a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 6c6a9a: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x6c6aaa; continue; } // 6c6aa0: je 0x6c6aaa
        pc = 0x6c6aa2; continue;
      case 0x6c6aa2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 6c6aa2: cmp eax, dword ptr [0x9cf314]
        if (!R.zf) { pc = 0x6c6abc; continue; } // 6c6aa8: jne 0x6c6abc
        pc = 0x6c6aaa; continue;
      case 0x6c6aaa:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x3f19999a); // 6c6aaa: mov dword ptr [esp + 0x40], 0x3f19999a
        pc = 0x6c6abc; continue; // 6c6ab2: jmp 0x6c6abc
      case 0x6c6ab4:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x3f800000); // 6c6ab4: mov dword ptr [esp + 0x40], 0x3f800000
        pc = 0x6c6abc; continue;
      case 0x6c6abc:
        R.push(0x1f4); // 6c6abc: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6ac1: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 6c6ac6: mov edx, eax
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6ac8: mov eax, dword ptr [esi + 0xf582]
        R.push(0x1f4); // 6c6ace: push 0x1f4
        R.eax = (((R.m.u16(((R.eax + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c6ad3: movsx eax, word ptr [eax + 0x29]
        R.eax = (R.sub((R.eax >>> 0), 0x3e8, 32)) | 0; // 6c6ad7: sub eax, 0x3e8
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c6adc: lea ecx, [eax + eax*2]
        R.edi = ((R.ecx >>> 0)) | 0; // 6c6adf: mov edi, ecx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6c6ae1: sub edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6ae3: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 6c6ae8: mov edx, dword ptr [esp + 0xa8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6c6aef: add edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c6af1: add esp, 8
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 6c6af4: mov dword ptr [edx], edi
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6af6: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c6afc: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6b01: test al, al
        if (!R.zf) { pc = 0x6c6b30; continue; } // 6c6b03: jne 0x6c6b30
        pc = 0x6c6b05; continue;
      case 0x6c6b05:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6b05: mov eax, dword ptr [esi + 0xf582]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c6b0b: mov ecx, esi
        R.push((R.eax >>> 0)); // 6c6b0d: push eax
        R.call(0x6cb780, { n: 1, thisEcx: true, calleeClean: true }); // 6c6b0e: call 0x6cb780
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c6b13: cmp al, 1
        if (!R.zf) { pc = 0x6c6b30; continue; } // 6c6b15: jne 0x6c6b30
        pc = 0x6c6b17; continue;
      case 0x6c6b17:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6b17: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x6f4650, { n: 0, thisEcx: true, calleeClean: false }); // 6c6b1d: call 0x6f4650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6b22: test al, al
        if (R.zf) { pc = 0x6c6b30; continue; } // 6c6b24: je 0x6c6b30
        pc = 0x6c6b26; continue;
      case 0x6c6b26:
        R.edi = (R.pop()) | 0; // 6c6b26: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c6b27: xor eax, eax
        R.esi = (R.pop()) | 0; // 6c6b29: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x7c, 32)) | 0; // 6c6b2a: add esp, 0x7c
        return R.ret(8); // 6c6b2d: ret 0x20
      case 0x6c6b30:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6b30: mov dl, byte ptr [esi + 0x8eae]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6b36: mov cl, byte ptr [esp + 0x8c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6b3d: mov al, byte ptr [esp + 0x88]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c6b44: test dl, dl
        if (!R.zf) { pc = 0x6c6b61; continue; } // 6c6b46: jne 0x6c6b61
        pc = 0x6c6b48; continue;
      case 0x6c6b48:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c6b48: cmp al, 2
        if (R.cL) { pc = 0x6c6b77; continue; } // 6c6b4a: jl 0x6c6b77
        pc = 0x6c6b4c; continue;
      case 0x6c6b4c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c6b4c: cmp al, 6
        if (!R.cLE) { pc = 0x6c6b77; continue; } // 6c6b4e: jg 0x6c6b77
        pc = 0x6c6b50; continue;
      case 0x6c6b50:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c6b50: cmp cl, 0xa
        if (R.cL) { pc = 0x6c6b77; continue; } // 6c6b53: jl 0x6c6b77
        pc = 0x6c6b55; continue;
      case 0x6c6b55:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6c6b55: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6c6b77; continue; } // 6c6b58: jg 0x6c6b77
        pc = 0x6c6b5a; continue;
      case 0x6c6b5a:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x1); // 6c6b5a: mov byte ptr [esp + 0xf], 1
        pc = 0x6c6b7c; continue; // 6c6b5f: jmp 0x6c6b7c
      case 0x6c6b61:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c6b61: cmp al, 2
        if (R.cL) { pc = 0x6c6b77; continue; } // 6c6b63: jl 0x6c6b77
        pc = 0x6c6b65; continue;
      case 0x6c6b65:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c6b65: cmp al, 6
        if (!R.cLE) { pc = 0x6c6b77; continue; } // 6c6b67: jg 0x6c6b77
        pc = 0x6c6b69; continue;
      case 0x6c6b69:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c6b69: test cl, cl
        if (R.cL) { pc = 0x6c6b77; continue; } // 6c6b6b: jl 0x6c6b77
        pc = 0x6c6b6d; continue;
      case 0x6c6b6d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c6b6d: cmp cl, 1
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x1); // 6c6b70: mov byte ptr [esp + 0xf], 1
        if (R.cLE) { pc = 0x6c6b7c; continue; } // 6c6b75: jle 0x6c6b7c
        pc = 0x6c6b77; continue;
      case 0x6c6b77:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 6c6b77: mov byte ptr [esp + 0xf], 0
        pc = 0x6c6b7c; continue;
      case 0x6c6b7c:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6c6b7c: cmp dl, 1
        if (!R.zf) { pc = 0x6c6b99; continue; } // 6c6b7f: jne 0x6c6b99
        pc = 0x6c6b81; continue;
      case 0x6c6b81:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c6b81: cmp al, 2
        if (R.cL) { pc = 0x6c6baf; continue; } // 6c6b83: jl 0x6c6baf
        pc = 0x6c6b85; continue;
      case 0x6c6b85:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c6b85: cmp al, 6
        if (!R.cLE) { pc = 0x6c6baf; continue; } // 6c6b87: jg 0x6c6baf
        pc = 0x6c6b89; continue;
      case 0x6c6b89:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c6b89: cmp cl, 0xa
        if (R.cL) { pc = 0x6c6baf; continue; } // 6c6b8c: jl 0x6c6baf
        pc = 0x6c6b8e; continue;
      case 0x6c6b8e:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6c6b8e: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6c6baf; continue; } // 6c6b91: jg 0x6c6baf
        pc = 0x6c6b93; continue;
      case 0x6c6b93:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c6b93: mov byte ptr [esp + 0xe], dl
        pc = 0x6c6bb4; continue; // 6c6b97: jmp 0x6c6bb4
      case 0x6c6b99:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c6b99: cmp al, 2
        if (R.cL) { pc = 0x6c6baf; continue; } // 6c6b9b: jl 0x6c6baf
        pc = 0x6c6b9d; continue;
      case 0x6c6b9d:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c6b9d: cmp al, 6
        if (!R.cLE) { pc = 0x6c6baf; continue; } // 6c6b9f: jg 0x6c6baf
        pc = 0x6c6ba1; continue;
      case 0x6c6ba1:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c6ba1: test cl, cl
        if (R.cL) { pc = 0x6c6baf; continue; } // 6c6ba3: jl 0x6c6baf
        pc = 0x6c6ba5; continue;
      case 0x6c6ba5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c6ba5: cmp cl, 1
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x1); // 6c6ba8: mov byte ptr [esp + 0xe], 1
        if (R.cLE) { pc = 0x6c6bb4; continue; } // 6c6bad: jle 0x6c6bb4
        pc = 0x6c6baf; continue;
      case 0x6c6baf:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 6c6baf: mov byte ptr [esp + 0xe], 0
        pc = 0x6c6bb4; continue;
      case 0x6c6bb4:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6bb4: mov eax, dword ptr [esi + 0xf582]
        R.push((R.ebx >>> 0)); // 6c6bba: push ebx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c6bbb: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6bbd: mov cl, byte ptr [eax + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6bc3: mov al, byte ptr [eax + 0x102]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c6bc9: mov byte ptr [esp + 0x60], cl
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c6bcd: mov byte ptr [esp + 0x64], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c6bd1: sete cl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6bd4: movsx ecx, cl
        R.push((R.ebp >>> 0)); // 6c6bd7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6c6bd8: mov ebp, dword ptr [esp + 0x68]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c6bdc: lea eax, [ecx*8]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0x459c4000); // 6c6be3: mov dword ptr [esp + 0x54], 0x459c4000
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c6beb: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c6bed: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c6bf0: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c6bf2: xor bl, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6bf4: lea edx, [eax + eax*4]
        R.edi = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6c6bf7: lea edi, [esi + edx*8 + 0x4796]
        pc = 0x6c6bfe; continue;
      case 0x6c6bfe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6bfe: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6c01: test al, al
        if (R.cL) { pc = 0x6c6c41; continue; } // 6c6c03: jl 0x6c6c41
        pc = 0x6c6c05; continue;
      case 0x6c6c05:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6c05: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c6c07: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c6c0c: test al, 1
        if (!R.zf) { pc = 0x6c6c41; continue; } // 6c6c0e: jne 0x6c6c41
        pc = 0x6c6c10; continue;
      case 0x6c6c10:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6c6c10: mov eax, dword ptr [esp + 0x64]
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6c14: mov ecx, edi
        R.push((R.eax >>> 0)); // 6c6c16: push eax
        R.push((R.ebp >>> 0)); // 6c6c17: push ebp
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c6c18: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c6c1d: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c6c23: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c6c25: test ah, 0x40
        if (!R.zf) { pc = 0x6c6d88; continue; } // 6c6c28: jne 0x6c6d88
        pc = 0x6c6c2e; continue;
      case 0x6c6c2e:
        R.fcom(R.st[0], R.f32(((R.esp + 0x54) | 0))); // 6c6c2e: fcom dword ptr [esp + 0x54]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c6c32: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c6c34: test ah, 1
        if (R.zf) { pc = 0x6c6c3f; continue; } // 6c6c37: je 0x6c6c3f
        pc = 0x6c6c39; continue;
      case 0x6c6c39:
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 6c6c39: fstp dword ptr [esp + 0x54]
        pc = 0x6c6c41; continue; // 6c6c3d: jmp 0x6c6c41
      case 0x6c6c3f:
        R.fpop(); // 6c6c3f: fstp st(0)
        pc = 0x6c6c41; continue;
      case 0x6c6c41:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c6c41: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c6c43: add edi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c6c49: cmp bl, 0x14
        if (R.cL) { pc = 0x6c6bfe; continue; } // 6c6c4c: jl 0x6c6bfe
        pc = 0x6c6c4e; continue;
      case 0x6c6c4e:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6c6c4e: mov ecx, dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 6c6c52: mov dword ptr [esp + 0x68], ecx
        pc = 0x6c6c56; continue;
      case 0x6c6c56:
        R.ecx = (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6c56: movsx ecx, byte ptr [esi + 0x8eae]
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x0); // 6c6c5d: mov byte ptr [esp + 0x19], 0
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c6c62: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c6c69: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c6c6b: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c6c6e: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6c70: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6c6c73: lea eax, [esi + edx*8 + 0x4796]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6c6c7a: mov dword ptr [esp + 0x28], eax
        pc = 0x6c6c7e; continue;
      case 0x6c6c7e:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c6c7e: mov ecx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6c82: mov al, byte ptr [ecx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6c85: test al, al
        if (R.cL) { pc = 0x6c872e; continue; } // 6c6c87: jl 0x6c872e
        pc = 0x6c6c8d; continue;
      case 0x6c6c8d:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6c8d: mov ecx, dword ptr [esi + 0xf582]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c6c93: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c6c97: cmp eax, ecx
        if (R.zf) { pc = 0x6c872e; continue; } // 6c6c99: je 0x6c872e
        pc = 0x6c6c9f; continue;
      case 0x6c6c9f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6c9f: mov al, byte ptr [ecx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6ca2: test al, al
        if (R.cL) { pc = 0x6c6cfb; continue; } // 6c6ca4: jl 0x6c6cfb
        pc = 0x6c6ca6; continue;
      case 0x6c6ca6:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c6ca6: cmp al, 0xa
        if (!R.cLE) { pc = 0x6c6cfb; continue; } // 6c6ca8: jg 0x6c6cfb
        pc = 0x6c6caa; continue;
      case 0x6c6caa:
        R.edx = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6caa: movsx edx, byte ptr [ecx + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6cae: movsx eax, al
        R.ecx = (R.m.u32(((R.esi + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6c6cb1: mov ecx, dword ptr [esi + edx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0), 0x1, 16); // 6c6cb8: cmp word ptr [ecx + eax*2], 1
        if (!R.zf) { pc = 0x6c6cfb; continue; } // 6c6cbd: jne 0x6c6cfb
        pc = 0x6c6cbf; continue;
      case 0x6c6cbf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6cbf: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6cc5: test al, al
        if (!R.zf) { pc = 0x6c6ce0; continue; } // 6c6cc7: jne 0x6c6ce0
        pc = 0x6c6cc9; continue;
      case 0x6c6cc9:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c6cc9: mov ecx, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x94) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6ccd: mov dl, byte ptr [esp + 0x94]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 8); // 6c6cd4: cmp dl, byte ptr [ecx + 0x103]
        if (!R.cLE) { pc = 0x6c872e; continue; } // 6c6cda: jg 0x6c872e
        pc = 0x6c6ce0; continue;
      case 0x6c6ce0:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c6ce0: cmp al, 1
        if (!R.zf) { pc = 0x6c6cfb; continue; } // 6c6ce2: jne 0x6c6cfb
        pc = 0x6c6ce4; continue;
      case 0x6c6ce4:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c6ce4: mov eax, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x94) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6ce8: mov dl, byte ptr [esp + 0x94]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x103) | 0) >>> 0), 8); // 6c6cef: cmp dl, byte ptr [eax + 0x103]
        if (R.cL) { pc = 0x6c872e; continue; } // 6c6cf5: jl 0x6c872e
        pc = 0x6c6cfb; continue;
      case 0x6c6cfb:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c6cfb: mov ebp, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6cff: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6d05: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6d07: mov cl, byte ptr [ebp + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6d0d: mov dl, byte ptr [ebp + 0x102]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c6d13: sete al
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c6d16: mov byte ptr [esp + 0x70], cl
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c6d1a: mov byte ptr [esp + 0x74], dl
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6d1e: movsx ecx, al
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, 0x459c4000); // 6c6d21: mov dword ptr [esp + 0x58], 0x459c4000
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c6d29: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c6d30: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c6d32: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c6d35: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c6d37: xor bl, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6d39: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c6d3c: lea edi, [esi + ecx*8 + 0x4796]
        pc = 0x6c6d43; continue;
      case 0x6c6d43:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6d43: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6d46: test al, al
        if (R.cL) { pc = 0x6c6d99; continue; } // 6c6d48: jl 0x6c6d99
        pc = 0x6c6d4a; continue;
      case 0x6c6d4a:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6d4a: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c6d4c: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c6d51: test al, 1
        if (!R.zf) { pc = 0x6c6d99; continue; } // 6c6d53: jne 0x6c6d99
        pc = 0x6c6d55; continue;
      case 0x6c6d55:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6c6d55: mov edx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6c6d59: mov eax, dword ptr [esp + 0x74]
        R.push((R.edx >>> 0)); // 6c6d5d: push edx
        R.push((R.eax >>> 0)); // 6c6d5e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6d5f: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c6d61: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c6d66: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c6d6c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c6d6e: test ah, 0x40
        if (!R.zf) { pc = 0x6c6e30; continue; } // 6c6d71: jne 0x6c6e30
        pc = 0x6c6d77; continue;
      case 0x6c6d77:
        R.fcom(R.st[0], R.f32(((R.esp + 0x58) | 0))); // 6c6d77: fcom dword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c6d7b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c6d7d: test ah, 1
        if (R.zf) { pc = 0x6c6d97; continue; } // 6c6d80: je 0x6c6d97
        pc = 0x6c6d82; continue;
      case 0x6c6d82:
        R.m.wf32(((R.esp + 0x58) | 0) >>> 0, R.st[0]); R.fpop(); // 6c6d82: fstp dword ptr [esp + 0x58]
        pc = 0x6c6d99; continue; // 6c6d86: jmp 0x6c6d99
      case 0x6c6d88:
        R.fpop(); // 6c6d88: fstp st(0)
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 6c6d8a: mov dword ptr [esp + 0x68], 0
        pc = 0x6c6c56; continue; // 6c6d92: jmp 0x6c6c56
      case 0x6c6d97:
        R.fpop(); // 6c6d97: fstp st(0)
        pc = 0x6c6d99; continue;
      case 0x6c6d99:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c6d99: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c6d9b: add edi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c6da1: cmp bl, 0x14
        if (R.cL) { pc = 0x6c6d43; continue; } // 6c6da4: jl 0x6c6d43
        pc = 0x6c6da6; continue;
      case 0x6c6da6:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6c6da6: mov ecx, dword ptr [esp + 0x58]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6c6daa: mov dword ptr [esp + 0x20], ecx
        pc = 0x6c6dae; continue;
      case 0x6c6dae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6dae: mov al, byte ptr [esp + 0xac]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6c6db5: mov byte ptr [esp + 0x18], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x36, 8); // 6c6dba: cmp al, 0x36
        if (R.zf) { pc = 0x6c6e0b; continue; } // 6c6dbc: je 0x6c6e0b
        pc = 0x6c6dbe; continue;
      case 0x6c6dbe:
        R.sub(((R.eax >>> 0) & 0xff), 0x37, 8); // 6c6dbe: cmp al, 0x37
        if (R.zf) { pc = 0x6c6e0b; continue; } // 6c6dc0: je 0x6c6e0b
        pc = 0x6c6dc2; continue;
      case 0x6c6dc2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6dc2: mov dl, byte ptr [ebp + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6dc8: mov al, byte ptr [ebp + 0x102]
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c6dce: mov byte ptr [esp + 0x78], dl
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c6dd2: mov edx, dword ptr [esp + 0x20]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6c6dd6: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c6dda: mov byte ptr [esp + 0x7c], al
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6c6dde: mov eax, dword ptr [esp + 0x68]
        R.push((R.ecx >>> 0)); // 6c6de2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 6c6de3: mov ecx, dword ptr [esp + 0x7c]
        R.push((R.edx >>> 0)); // 6c6de7: push edx
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 6c6de8: mov edx, dword ptr [esp + 0x84]
        R.push((R.eax >>> 0)); // 6c6def: push eax
        R.push(0x1); // 6c6df0: push 1
        R.push((R.ecx >>> 0)); // 6c6df2: push ecx
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6df3: mov ecx, dword ptr [esi + 0xf582]
        R.push((R.edx >>> 0)); // 6c6df9: push edx
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6c6dfa: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6dff: test al, al
        if (R.zf) { pc = 0x6c872e; continue; } // 6c6e01: je 0x6c872e
        pc = 0x6c6e07; continue;
      case 0x6c6e07:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c6e07: mov ebp, dword ptr [esp + 0x28]
        pc = 0x6c6e0b; continue;
      case 0x6c6e0b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6e0b: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6e0e: test al, al
        if (R.cL) { pc = 0x6c6e3f; continue; } // 6c6e10: jl 0x6c6e3f
        pc = 0x6c6e12; continue;
      case 0x6c6e12:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c6e12: cmp al, 0xa
        if (!R.cLE) { pc = 0x6c6e3f; continue; } // 6c6e14: jg 0x6c6e3f
        pc = 0x6c6e16; continue;
      case 0x6c6e16:
        R.ecx = (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6e16: movsx ecx, byte ptr [ebp + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6e1a: movsx edx, al
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6c6e1d: mov eax, dword ptr [esi + ecx*4 + 0x8ebc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6c6e24: xor edi, edi
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c6e26: mov bx, word ptr [eax + edx*2]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 6c6e2a: mov dword ptr [esp + 0x54], ebx
        pc = 0x6c6e47; continue; // 6c6e2e: jmp 0x6c6e47
      case 0x6c6e30:
        R.fpop(); // 6c6e30: fstp st(0)
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c6e32: mov dword ptr [esp + 0x20], 0
        pc = 0x6c6dae; continue; // 6c6e3a: jmp 0x6c6dae
      case 0x6c6e3f:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6c6e3f: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6c6e41: xor ebx, ebx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 6c6e43: mov dword ptr [esp + 0x54], ebx
        pc = 0x6c6e47; continue;
      case 0x6c6e47:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c6e47: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c6e4b: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -50.0; // 6c6e4f: fmul dword ptr [0x969580]
        R.st[0] = 5000.0 - R.st[0]; // 6c6e55: fsubr dword ptr [0x968db0]
        R.ftol(); // 6c6e5b: call 0x945640
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6e60: mov ecx, ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6c6e62: mov dword ptr [esp + 0x34], eax
        R.call(0x70df40, { n: 0, thisEcx: true, calleeClean: false }); // 6c6e66: call 0x70df40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6e6b: test al, al
        if (R.zf) { pc = 0x6c6e7a; continue; } // 6c6e6d: je 0x6c6e7a
        pc = 0x6c6e6f; continue;
      case 0x6c6e6f:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6e6f: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.sub((R.eax >>> 0), 0x5dc, 32)) | 0; // 6c6e73: sub eax, 0x5dc
        pc = 0x6c6ea8; continue; // 6c6e78: jmp 0x6c6ea8
      case 0x6c6e7a:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6e7a: mov ecx, ebp
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c6e7c: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6e81: test al, al
        if (R.zf) { pc = 0x6c6eac; continue; } // 6c6e83: je 0x6c6eac
        pc = 0x6c6e85; continue;
      case 0x6c6e85:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6e85: mov al, byte ptr [esi + 0x8eae]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6e8b: mov cl, byte ptr [ebp + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6e91: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c6e93: sete al
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c6e96: cmp al, 1
        if (!R.zf) { pc = 0x6c6ed8; continue; } // 6c6e98: jne 0x6c6ed8
        pc = 0x6c6e9a; continue;
      case 0x6c6e9a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6c6e9a: cmp cl, 3
        if (R.cL) { pc = 0x6c6ee1; continue; } // 6c6e9d: jl 0x6c6ee1
        pc = 0x6c6e9f; continue;
      case 0x6c6e9f:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6e9f: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0xbb8, 32)) | 0; // 6c6ea3: add eax, 0xbb8
        pc = 0x6c6ea8; continue;
      case 0x6c6ea8:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6c6ea8: mov dword ptr [esp + 0x34], eax
        pc = 0x6c6eac; continue;
      case 0x6c6eac:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1, 16); // 6c6eac: cmp bx, 1
        if (R.zf) { pc = 0x6c6eec; continue; } // 6c6eb0: je 0x6c6eec
        pc = 0x6c6eb2; continue;
      case 0x6c6eb2:
        R.ecx = (((R.m.u16(((R.ebp + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c6eb2: movsx ecx, word ptr [ebp + 0x35]
        R.fpush(R.f32(((R.ebp + 0x4d) | 0))); // 6c6eb6: fld dword ptr [ebp + 0x4d]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6c6eb9: mov dword ptr [esp + 0x64], ecx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x64) | 0) >>> 0); // 6c6ebd: fiadd dword ptr [esp + 0x64]
        R.st[0] = R.st[0] - 15000.0; // 6c6ec1: fsub dword ptr [0x968da8]
        R.st[0] = R.st[0] * 0.25; // 6c6ec7: fmul dword ptr [0x96d22c]
        R.ftol(); // 6c6ecd: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c6ed2: mov dword ptr [esp + 0x1c], eax
        pc = 0x6c6ef0; continue; // 6c6ed6: jmp 0x6c6ef0
      case 0x6c6ed8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6ed8: test al, al
        if (!R.zf) { pc = 0x6c6e9f; continue; } // 6c6eda: jne 0x6c6e9f
        pc = 0x6c6edc; continue;
      case 0x6c6edc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6c6edc: cmp cl, 8
        if (R.cLE) { pc = 0x6c6e9f; continue; } // 6c6edf: jle 0x6c6e9f
        pc = 0x6c6ee1; continue;
      case 0x6c6ee1:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6ee1: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x2710, 32)) | 0; // 6c6ee5: add eax, 0x2710
        pc = 0x6c6ea8; continue; // 6c6eea: jmp 0x6c6ea8
      case 0x6c6eec:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 6c6eec: mov dword ptr [esp + 0x1c], edi
        pc = 0x6c6ef0; continue;
      case 0x6c6ef0:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6ef0: mov ecx, ebp
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c6ef2: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6ef7: test al, al
        if (!R.zf) { pc = 0x6c6fc6; continue; } // 6c6ef9: jne 0x6c6fc6
        pc = 0x6c6eff; continue;
      case 0x6c6eff:
        R.push((R.ebp >>> 0)); // 6c6eff: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6c6f00: mov ecx, esi
        R.call(0x6cb780, { n: 1, thisEcx: true, calleeClean: true }); // 6c6f02: call 0x6cb780
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c6f07: cmp al, 1
        if (!R.zf) { pc = 0x6c6f52; continue; } // 6c6f09: jne 0x6c6f52
        pc = 0x6c6f0b; continue;
      case 0x6c6f0b:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6f0b: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c6f0f: mov edx, dword ptr [esp + 0x1c]
        R.ebx = (0x7d0) | 0; // 6c6f13: mov ebx, 0x7d0
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f18: sub ecx, ebx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f1a: add edx, ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6c6f1c: mov dword ptr [esp + 0x34], ecx
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6f20: mov ecx, dword ptr [esi + 0xf582]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c6f26: mov dword ptr [esp + 0x1c], edx
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c6f2a: call 0x7163c0
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 6c6f2f: and edx, 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c6f32: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6c6f34: or eax, edx
        if (R.zf) { pc = 0x6c6fc6; continue; } // 6c6f36: je 0x6c6fc6
        pc = 0x6c6f3c; continue;
      case 0x6c6f3c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c6f3c: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6f40: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f44: add ecx, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f46: sub eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c6f48: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6c6f4c: mov dword ptr [esp + 0x34], eax
        pc = 0x6c6fc6; continue; // 6c6f50: jmp 0x6c6fc6
      case 0x6c6f52:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c6f52: cmp al, 2
        if (!R.zf) { pc = 0x6c6f99; continue; } // 6c6f54: jne 0x6c6f99
        pc = 0x6c6f56; continue;
      case 0x6c6f56:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6f56: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c6f5a: mov edx, dword ptr [esp + 0x1c]
        R.ebx = (0xfa0) | 0; // 6c6f5e: mov ebx, 0xfa0
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f63: sub ecx, ebx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f65: add edx, ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6c6f67: mov dword ptr [esp + 0x34], ecx
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6f6b: mov ecx, dword ptr [esi + 0xf582]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c6f71: mov dword ptr [esp + 0x1c], edx
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c6f75: call 0x7163c0
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 6c6f7a: and edx, 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c6f7d: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6c6f7f: or eax, edx
        if (R.zf) { pc = 0x6c6fc6; continue; } // 6c6f81: je 0x6c6fc6
        pc = 0x6c6f83; continue;
      case 0x6c6f83:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c6f83: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6f87: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f8b: add ecx, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c6f8d: sub eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c6f8f: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6c6f93: mov dword ptr [esp + 0x34], eax
        pc = 0x6c6fc6; continue; // 6c6f97: jmp 0x6c6fc6
      case 0x6c6f99:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c6f99: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c6f9f: call 0x7163c0
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 6c6fa4: and edx, 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c6fa7: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6c6fa9: or eax, edx
        if (R.zf) { pc = 0x6c6fc6; continue; } // 6c6fab: je 0x6c6fc6
        pc = 0x6c6fad; continue;
      case 0x6c6fad:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c6fad: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c6fb1: mov ecx, dword ptr [esp + 0x34]
        R.eax = (0x1f4) | 0; // 6c6fb5: mov eax, 0x1f4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c6fba: add edx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c6fbc: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c6fbe: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6c6fc2: mov dword ptr [esp + 0x34], ecx
        pc = 0x6c6fc6; continue;
      case 0x6c6fc6:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c6fc6: mov ecx, dword ptr [esi + 0x4792]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 6c6fcc: mov dword ptr [esp + 0x44], edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 6c6fd0: mov dword ptr [esp + 0x4c], edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 6c6fd4: mov dword ptr [esp + 0x50], edi
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6c6fd8: mov eax, dword ptr [ecx + 0x14]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6c6fdb: cmp eax, edi
        if (R.zf) { pc = 0x6c6fec; continue; } // 6c6fdd: je 0x6c6fec
        pc = 0x6c6fdf; continue;
      case 0x6c6fdf:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c6fdf: movsx eax, word ptr [eax + 0x69]
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 6c6fe3: sub eax, 0xc
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6fe6: lea eax, [eax + eax*4]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6fe9: lea edi, [eax + eax*4]
        pc = 0x6c6fec; continue;
      case 0x6c6fec:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6fec: mov dl, byte ptr [ebp + 0x27]
        R.ebx = ((R.edi >>> 0)) | 0; // 6c6fef: mov ebx, edi
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 6c6ff1: neg ebx
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 6c6ff3: shl ebx, 2
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c6ff6: test dl, dl
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c6ff8: mov dword ptr [esp + 0x3c], edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 6c6ffc: mov dword ptr [esp + 0x30], ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 6c7000: mov dword ptr [esp + 0x38], 0
        if (R.zf) { pc = 0x6c7011; continue; } // 6c7008: je 0x6c7011
        pc = 0x6c700a; continue;
      case 0x6c700a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c700a: xor eax, eax
        R.sub(R.m.u8(((R.ecx + 0x41) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6c700c: cmp byte ptr [ecx + 0x41], al
        pc = 0x6c7016; continue; // 6c700f: jmp 0x6c7016
      case 0x6c7011:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c7011: xor eax, eax
        R.sub(R.m.u8(((R.ecx + 0x40) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6c7013: cmp byte ptr [ecx + 0x40], al
        pc = 0x6c7016; continue;
      case 0x6c7016:
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c7016: sete al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7019: test dl, dl
        if (R.zf) { pc = 0x6c7022; continue; } // 6c701b: je 0x6c7022
        pc = 0x6c701d; continue;
      case 0x6c701d:
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6c701d: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6c7025; continue; // 6c7020: jmp 0x6c7025
      case 0x6c7022:
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6c7022: mov ecx, dword ptr [ecx + 0x1c]
        pc = 0x6c7025; continue;
      case 0x6c7025:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c7025: movsx edx, al
        R.push((R.edx >>> 0)); // 6c7028: push edx
        R.push(0x0); // 6c7029: push 0
        R.push((R.ecx >>> 0)); // 6c702b: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6c702c: mov ecx, dword ptr [0xde1d08]
        R.call(0x897dc0, { n: 3, thisEcx: true, calleeClean: true }); // 6c7032: call 0x897dc0
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6c7037: cmp dword ptr [ebp + 0x69], eax
        if (!R.zf) { pc = 0x6c7049; continue; } // 6c703a: jne 0x6c7049
        pc = 0x6c703c; continue;
      case 0x6c703c:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x3e8, 32)); // 6c703c: add dword ptr [esp + 0x1c], 0x3e8
        pc = 0x6c711a; continue; // 6c7044: jmp 0x6c711a
      case 0x6c7049:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7049: mov dl, byte ptr [ebp + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c704c: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7052: test dl, dl
        if (R.zf) { pc = 0x6c705d; continue; } // 6c7054: je 0x6c705d
        pc = 0x6c7056; continue;
      case 0x6c7056:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7056: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x41) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c7058: cmp byte ptr [eax + 0x41], cl
        pc = 0x6c7062; continue; // 6c705b: jmp 0x6c7062
      case 0x6c705d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c705d: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x40) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c705f: cmp byte ptr [eax + 0x40], cl
        pc = 0x6c7062; continue;
      case 0x6c7062:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c7062: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7065: test dl, dl
        if (R.zf) { pc = 0x6c706e; continue; } // 6c7067: je 0x6c706e
        pc = 0x6c7069; continue;
      case 0x6c7069:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c7069: mov eax, dword ptr [eax + 0x20]
        pc = 0x6c7071; continue; // 6c706c: jmp 0x6c7071
      case 0x6c706e:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c706e: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6c7071; continue;
      case 0x6c7071:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c7071: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 6c7074: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6c7075: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 6c707b: push 1
        R.push((R.eax >>> 0)); // 6c707d: push eax
        R.call(0x897dc0, { n: 3, thisEcx: true, calleeClean: true }); // 6c707e: call 0x897dc0
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6c7083: cmp dword ptr [ebp + 0x69], eax
        if (!R.zf) { pc = 0x6c70f7; continue; } // 6c7086: jne 0x6c70f7
        pc = 0x6c7088; continue;
      case 0x6c7088:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7088: mov dl, byte ptr [ebp + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c708b: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7091: test dl, dl
        if (R.zf) { pc = 0x6c709c; continue; } // 6c7093: je 0x6c709c
        pc = 0x6c7095; continue;
      case 0x6c7095:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7095: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x41) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c7097: cmp byte ptr [eax + 0x41], cl
        pc = 0x6c70a1; continue; // 6c709a: jmp 0x6c70a1
      case 0x6c709c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c709c: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x40) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c709e: cmp byte ptr [eax + 0x40], cl
        pc = 0x6c70a1; continue;
      case 0x6c70a1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c70a1: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c70a4: test dl, dl
        if (R.zf) { pc = 0x6c70ad; continue; } // 6c70a6: je 0x6c70ad
        pc = 0x6c70a8; continue;
      case 0x6c70a8:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c70a8: mov eax, dword ptr [eax + 0x20]
        pc = 0x6c70b0; continue; // 6c70ab: jmp 0x6c70b0
      case 0x6c70ad:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c70ad: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6c70b0; continue;
      case 0x6c70b0:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c70b0: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6c70b3: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6c70b9: push edx
        R.push(0x0); // 6c70ba: push 0
        R.push((R.eax >>> 0)); // 6c70bc: push eax
        R.call(0x897dc0, { n: 3, thisEcx: true, calleeClean: true }); // 6c70bd: call 0x897dc0
        R.push((R.eax >>> 0)); // 6c70c2: push eax
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c70c3: mov eax, dword ptr [esi + 0xf582]
        R.eax = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c70c9: movsx eax, byte ptr [eax + 0x27]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c70cd: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6c70d0: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6c70d3: shl edx, 4
        R.ecx = (((R.edx + R.esi + 0x9032) | 0)) | 0; // 6c70d6: lea ecx, [edx + esi + 0x9032]
        R.call(0x6e1cd0, { n: 1, thisEcx: true, calleeClean: true }); // 6c70dd: call 0x6e1cd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c70e2: test eax, eax
        if (R.zf) { pc = 0x6c70ed; continue; } // 6c70e4: je 0x6c70ed
        pc = 0x6c70e6; continue;
      case 0x6c70e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c70e6: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c70e9: test cl, cl
        if (!R.cL) { pc = 0x6c711a; continue; } // 6c70eb: jge 0x6c711a
        pc = 0x6c70ed; continue;
      case 0x6c70ed:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x3e8, 32)); // 6c70ed: add dword ptr [esp + 0x1c], 0x3e8
        pc = 0x6c711a; continue; // 6c70f5: jmp 0x6c711a
      case 0x6c70f7:
        R.fpush(R.f32(((R.ebp + 0xf1) | 0))); // 6c70f7: fld dword ptr [ebp + 0xf1]
        R.fpush(R.st[0]); // 6c70fd: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6c70ff: fmul st(1)
        R.st[0] = R.st[0] * -5.0; // 6c7101: fmul qword ptr [0x96d410]
        R.ftol(); // 6c7107: call 0x945640
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6c710c: sub edi, eax
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6c710e: neg eax
        R.fpop(); // 6c7110: fstp st(0)
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c7112: mov dword ptr [esp + 0x3c], edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6c7116: mov dword ptr [esp + 0x38], eax
        pc = 0x6c711a; continue;
      case 0x6c711a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c711a: mov al, byte ptr [ebp + 0x27]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c711d: mov ecx, ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c711f: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c7121: sete al
        R.push((R.eax >>> 0)); // 6c7124: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c7125: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c712a: test al, al
        if (R.zf) { pc = 0x6c7174; continue; } // 6c712c: je 0x6c7174
        pc = 0x6c712e; continue;
      case 0x6c712e:
        R.fpush(R.f32(((R.ebp + 0x99) | 0))); // 6c712e: fld dword ptr [ebp + 0x99]
        R.fpush(R.f32(((R.ebp + 0xe5) | 0))); // 6c7134: fld dword ptr [ebp + 0xe5]
        R.st[0] = R.st[0] * R.f32(((R.ebp + 0xc1) | 0)); // 6c713a: fmul dword ptr [ebp + 0xc1]
        R.st[0] = R.st[0] * -5.0; // 6c7140: fmul qword ptr [0x96d410]
        R.ftol(); // 6c7146: call 0x945640
        R.fpush(R.st[0]); // 6c714b: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6c714d: fmul st(1)
        R.ebx = ((R.eax >>> 0)) | 0; // 6c714f: mov ebx, eax
        R.st[0] = R.st[0] * 5.0; // 6c7151: fmul qword ptr [0x9688a0]
        R.ftol(); // 6c7157: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c715c: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c7160: sub eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c7162: mov ebx, dword ptr [esp + 0x30]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7166: add edi, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7168: add ecx, eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c716a: mov dword ptr [esp + 0x3c], edi
        R.fpop(); // 6c716e: fstp st(0)
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6c7170: mov dword ptr [esp + 0x38], ecx
        pc = 0x6c7174; continue;
      case 0x6c7174:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7174: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x70df40, { n: 0, thisEcx: true, calleeClean: false }); // 6c717a: call 0x70df40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c717f: test al, al
        if (!R.zf) { pc = 0x6c723b; continue; } // 6c7181: jne 0x6c723b
        pc = 0x6c7187; continue;
      case 0x6c7187:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7187: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c718d: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 6c7192: and eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7195: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c7197: or eax, ecx
        if (R.zf) { pc = 0x6c71c7; continue; } // 6c7199: je 0x6c71c7
        pc = 0x6c719b; continue;
      case 0x6c719b:
        R.eax = (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c719b: movsx eax, byte ptr [esi + 0x8eae]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c71a2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6c71a5: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c71a8: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6c71aa: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c71ad: add eax, esi
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c71af: lea edx, [ecx + ecx*4]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6c71b2: mov eax, dword ptr [eax + edx*2 + 0x9766]
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c71b9: test al, 8
        if (!R.zf) { pc = 0x6c71db; continue; } // 6c71bb: jne 0x6c71db
        pc = 0x6c71bd; continue;
      case 0x6c71bd:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c71bd: test al, 4
        if (!R.zf) { pc = 0x6c7201; continue; } // 6c71bf: jne 0x6c7201
        pc = 0x6c71c1; continue;
      case 0x6c71c1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c71c1: test al, 2
        if (R.zf) { pc = 0x6c723b; continue; } // 6c71c3: je 0x6c723b
        pc = 0x6c71c5; continue;
      case 0x6c71c5:
        pc = 0x6c7227; continue; // 6c71c5: jmp 0x6c7227
      case 0x6c71c7:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c71c7: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c71cd: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x10, 32)) | 0; // 6c71d2: and eax, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c71d5: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c71d7: or eax, ecx
        if (R.zf) { pc = 0x6c71ed; continue; } // 6c71d9: je 0x6c71ed
        pc = 0x6c71db; continue;
      case 0x6c71db:
        R.edi = (R.sub((R.edi >>> 0), 0x3e8, 32)) | 0; // 6c71db: sub edi, 0x3e8
        R.ebx = (R.add((R.ebx >>> 0), 0x3e8, 32)) | 0; // 6c71e1: add ebx, 0x3e8
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c71e7: mov dword ptr [esp + 0x3c], edi
        pc = 0x6c7237; continue; // 6c71eb: jmp 0x6c7237
      case 0x6c71ed:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c71ed: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c71f3: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x8, 32)) | 0; // 6c71f8: and eax, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c71fb: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c71fd: or eax, ecx
        if (R.zf) { pc = 0x6c7213; continue; } // 6c71ff: je 0x6c7213
        pc = 0x6c7201; continue;
      case 0x6c7201:
        R.edi = (R.sub((R.edi >>> 0), 0x2ee, 32)) | 0; // 6c7201: sub edi, 0x2ee
        R.ebx = (R.add((R.ebx >>> 0), 0x1f4, 32)) | 0; // 6c7207: add ebx, 0x1f4
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c720d: mov dword ptr [esp + 0x3c], edi
        pc = 0x6c7237; continue; // 6c7211: jmp 0x6c7237
      case 0x6c7213:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7213: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7219: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 6c721e: and eax, 4
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7221: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c7223: or eax, ecx
        if (R.zf) { pc = 0x6c723b; continue; } // 6c7225: je 0x6c723b
        pc = 0x6c7227; continue;
      case 0x6c7227:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 6c7227: add edi, 0xfa
        R.ebx = (R.sub((R.ebx >>> 0), 0xfa, 32)) | 0; // 6c722d: sub ebx, 0xfa
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c7233: mov dword ptr [esp + 0x3c], edi
        pc = 0x6c7237; continue;
      case 0x6c7237:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 6c7237: mov dword ptr [esp + 0x30], ebx
        pc = 0x6c723b; continue;
      case 0x6c723b:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0x1, 16); // 6c723b: cmp word ptr [esp + 0x54], 1
        if (R.zf) { pc = 0x6c73f4; continue; } // 6c7241: je 0x6c73f4
        pc = 0x6c7247; continue;
      case 0x6c7247:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7247: mov dl, byte ptr [ebp + 0x104]
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c724d: mov ecx, dword ptr [esi + 0xf582]
        R.eax = (((R.m.u8(((R.ebp + 0x105) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c7253: movsx eax, byte ptr [ebp + 0x105]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c725a: movsx edx, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c725d: mov cl, byte ptr [ecx + 0x10b]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c7263: imul eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c7266: movsx ecx, cl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c7269: imul eax, ecx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c726c: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6c726f: lea eax, [eax + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6c7272: shl eax, 1
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6c7274: mov dword ptr [esp + 0x64], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c7278: mov eax, dword ptr [esp + 0x34]
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6c727c: fild dword ptr [esp + 0x64]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c7280: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6c7283: shl ecx, 1
        R.st[0] = R.st[0] * 0.1; // 6c7285: fmul qword ptr [0x967880]
        R.push((R.ecx >>> 0)); // 6c728b: push ecx
        R.m.wf64(((R.esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6c728c: fstp qword ptr [esp + 0x88]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c7293: call 0x90cfc0
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 6c7298: mov dword ptr [esp + 0x68], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c729c: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6c729f: fild dword ptr [esp + 0x64]
        R.fcom(R.st[0], R.f64(((R.esp + 0x84) | 0))); R.fpop(); // 6c72a3: fcomp qword ptr [esp + 0x84]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c72aa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c72ac: test ah, 0x41
        if (R.zf) { pc = 0x6c73f4; continue; } // 6c72af: je 0x6c73f4
        pc = 0x6c72b5; continue;
      case 0x6c72b5:
        R.edx = (((R.esp + 0x15) | 0)) | 0; // 6c72b5: lea edx, [esp + 0x15]
        R.push(0x0); // 6c72b9: push 0
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6c72bb: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6c72bf: push edx
        R.push((R.eax >>> 0)); // 6c72c0: push eax
        R.push((R.ebp >>> 0)); // 6c72c1: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6c72c2: mov ecx, esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 6c72c4: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c72c9: test al, al
        if (R.zf) { pc = 0x6c73f4; continue; } // 6c72cb: je 0x6c73f4
        pc = 0x6c72d1; continue;
      case 0x6c72d1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c72d1: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c72d5: test cl, cl
        if (!R.cL) { pc = 0x6c72dd; continue; } // 6c72d7: jge 0x6c72dd
        pc = 0x6c72d9; continue;
      case 0x6c72d9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c72d9: xor cl, cl
        pc = 0x6c72e4; continue; // 6c72db: jmp 0x6c72e4
      case 0x6c72dd:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6c72dd: cmp cl, 8
        if (R.cLE) { pc = 0x6c72e8; continue; } // 6c72e0: jle 0x6c72e8
        pc = 0x6c72e2; continue;
      case 0x6c72e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 6c72e2: mov cl, 8
        pc = 0x6c72e4; continue;
      case 0x6c72e4:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c72e4: mov byte ptr [esp + 0x14], cl
        pc = 0x6c72e8; continue;
      case 0x6c72e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c72e8: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c72ec: test al, al
        if (!R.cL) { pc = 0x6c72f4; continue; } // 6c72ee: jge 0x6c72f4
        pc = 0x6c72f0; continue;
      case 0x6c72f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c72f0: xor al, al
        pc = 0x6c72fa; continue; // 6c72f2: jmp 0x6c72fa
      case 0x6c72f4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c72f4: cmp al, 0xb
        if (R.cLE) { pc = 0x6c72fe; continue; } // 6c72f6: jle 0x6c72fe
        pc = 0x6c72f8; continue;
      case 0x6c72f8:
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6c72f8: mov al, 0xb
        pc = 0x6c72fa; continue;
      case 0x6c72fa:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c72fa: mov byte ptr [esp + 0x15], al
        pc = 0x6c72fe; continue;
      case 0x6c72fe:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c72fe: mov bl, byte ptr [ebp + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c7304: cmp cl, bl
        if (!R.zf) { pc = 0x6c7324; continue; } // 6c7306: jne 0x6c7324
        pc = 0x6c7308; continue;
      case 0x6c7308:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7308: mov dl, byte ptr [ebp + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6c730e: cmp al, dl
        if (!R.zf) { pc = 0x6c7324; continue; } // 6c7310: jne 0x6c7324
        pc = 0x6c7312; continue;
      case 0x6c7312:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6c7312: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c7317: mov byte ptr [esp + 0x40], bl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c731b: mov byte ptr [esp + 0x2c], dl
        pc = 0x6c740d; continue; // 6c731f: jmp 0x6c740d
      case 0x6c7324:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c7324: mov byte ptr [esp + 0x2c], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7328: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c732e: test al, al
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c7330: mov byte ptr [esp + 0x40], cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6c7334: mov byte ptr [esp + 0x13], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c7339: sete cl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c733c: movsx ecx, cl
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x459c4000); // 6c733f: mov dword ptr [esp + 0x5c], 0x459c4000
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c7347: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c734e: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c7350: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7353: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c7355: xor bl, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7357: lea edx, [eax + eax*4]
        R.edi = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6c735a: lea edi, [esi + edx*8 + 0x4796]
        pc = 0x6c7361; continue;
      case 0x6c7361:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7361: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7364: test al, al
        if (R.cL) { pc = 0x6c73a4; continue; } // 6c7366: jl 0x6c73a4
        pc = 0x6c7368; continue;
      case 0x6c7368:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7368: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c736a: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c736f: test al, 1
        if (!R.zf) { pc = 0x6c73a4; continue; } // 6c7371: jne 0x6c73a4
        pc = 0x6c7373; continue;
      case 0x6c7373:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c7373: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c7377: mov ecx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 6c737b: push eax
        R.push((R.ecx >>> 0)); // 6c737c: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c737d: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c737f: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c7384: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c738a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c738c: test ah, 0x40
        if (!R.zf) { pc = 0x6c73e8; continue; } // 6c738f: jne 0x6c73e8
        pc = 0x6c7391; continue;
      case 0x6c7391:
        R.fcom(R.st[0], R.f32(((R.esp + 0x5c) | 0))); // 6c7391: fcom dword ptr [esp + 0x5c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7395: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c7397: test ah, 1
        if (R.zf) { pc = 0x6c73a2; continue; } // 6c739a: je 0x6c73a2
        pc = 0x6c739c; continue;
      case 0x6c739c:
        R.m.wf32(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c739c: fstp dword ptr [esp + 0x5c]
        pc = 0x6c73a4; continue; // 6c73a0: jmp 0x6c73a4
      case 0x6c73a2:
        R.fpop(); // 6c73a2: fstp st(0)
        pc = 0x6c73a4; continue;
      case 0x6c73a4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c73a4: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c73a6: add edi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c73ac: cmp bl, 0x14
        if (R.cL) { pc = 0x6c7361; continue; } // 6c73af: jl 0x6c7361
        pc = 0x6c73b1; continue;
      case 0x6c73b1:
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6c73b1: mov edx, dword ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6c73b5: mov dword ptr [esp + 0x20], edx
        pc = 0x6c73b9; continue;
      case 0x6c73b9:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c73b9: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c73bb: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c73c0: test al, 0x40
        if (R.zf) { pc = 0x6c740d; continue; } // 6c73c2: je 0x6c740d
        pc = 0x6c73c4; continue;
      case 0x6c73c4:
        R.eax = (((R.m.u8(((R.ebp + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c73c4: movsx eax, byte ptr [ebp + 0x104]
        R.ecx = (((R.m.u8(((R.ebp + 0x105) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c73cb: movsx ecx, byte ptr [ebp + 0x105]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c73d2: imul eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c73d5: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c73d8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c73db: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 6c73df: lea ecx, [eax + edx*2]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c73e2: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c740d; continue; // 6c73e6: jmp 0x6c740d
      case 0x6c73e8:
        R.fpop(); // 6c73e8: fstp st(0)
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c73ea: mov dword ptr [esp + 0x20], 0
        pc = 0x6c73b9; continue; // 6c73f2: jmp 0x6c73b9
      case 0x6c73f4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c73f4: mov dl, byte ptr [ebp + 0x102]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c73fa: mov al, byte ptr [ebp + 0x103]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6c7400: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c7405: mov byte ptr [esp + 0x40], dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c7409: mov byte ptr [esp + 0x2c], al
        pc = 0x6c740d; continue;
      case 0x6c740d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c740d: mov dl, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7410: mov cl, byte ptr [ebp + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6c7416: cmp dl, 1
        if (!R.zf) { pc = 0x6c7425; continue; } // 6c7419: jne 0x6c7425
        pc = 0x6c741b; continue;
      case 0x6c741b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c741b: mov al, byte ptr [esi + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c7421: sub al, cl
        pc = 0x6c742d; continue; // 6c7423: jmp 0x6c742d
      case 0x6c7425:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x8eaf) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6c7425: sub cl, byte ptr [esi + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c742b: mov al, cl
        pc = 0x6c742d; continue;
      case 0x6c742d:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c742d: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 6c742f: cmp al, 0xfe
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c7431: mov byte ptr [esp + 0x10], al
        if (R.cLE) { pc = 0x6c7487; continue; } // 6c7435: jle 0x6c7487
        pc = 0x6c7437; continue;
      case 0x6c7437:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7437: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c7439: sete cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c743c: movsx eax, cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c743f: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c7442: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7445: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6c7447: lea ecx, [eax + edx*4]
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 6c744a: lea edx, [esi + eax]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c744d: lea ecx, [ecx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6c7450: mov eax, dword ptr [edx + ecx*2 + 0x9766]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 6c7457: test ah, 4
        if (R.zf) { pc = 0x6c7487; continue; } // 6c745a: je 0x6c7487
        pc = 0x6c745c; continue;
      case 0x6c745c:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c745c: mov eax, dword ptr [esi + 0xf582]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7462: mov cl, byte ptr [eax + 0x106]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7468: test cl, cl
        if (R.zf) { pc = 0x6c7487; continue; } // 6c746a: je 0x6c7487
        pc = 0x6c746c; continue;
      case 0x6c746c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c746c: mov bl, byte ptr [ebp + 0x107]
        R.push(0x32); // 6c7472: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c7474: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c7479: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c747c: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c747f: cmp ecx, eax
        if (!R.cL) { pc = 0x6c7487; continue; } // 6c7481: jge 0x6c7487
        pc = 0x6c7483; continue;
      case 0x6c7483:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 1, 8)); // 6c7483: inc byte ptr [esp + 0x10]
        pc = 0x6c7487; continue;
      case 0x6c7487:
        R.sub(R.m.u8(((R.esp + 0xac) | 0) >>> 0), 0x36, 8); // 6c7487: cmp byte ptr [esp + 0xac], 0x36
        if (!R.zf) { pc = 0x6c7498; continue; } // 6c748f: jne 0x6c7498
        pc = 0x6c7491; continue;
      case 0x6c7491:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xfc); // 6c7491: mov byte ptr [esp + 0x10], 0xfc
        pc = 0x6c74f2; continue; // 6c7496: jmp 0x6c74f2
      case 0x6c7498:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7498: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c749c: test al, al
        if (R.cL) { pc = 0x6c74f2; continue; } // 6c749e: jl 0x6c74f2
        pc = 0x6c74a0; continue;
      case 0x6c74a0:
        { const p = ((R.eax << 24) >> 24) * ((((R.eax >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 6c74a0: imul al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c74a2: inc al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c74a4: mov bl, byte ptr [ebp + 0x107]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c74aa: movsx edi, al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c74ad: mov byte ptr [esp + 0x10], al
        R.edx = (((R.edi + R.edi * 4 + 0x5) | 0)) | 0; // 6c74b1: lea edx, [edi + edi*4 + 5]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6c74b5: shl edx, 1
        R.push((R.edx >>> 0)); // 6c74b7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c74b8: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c74bd: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c74c0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c74c3: cmp ecx, eax
        if (!R.cL) { pc = 0x6c74f2; continue; } // 6c74c5: jge 0x6c74f2
        pc = 0x6c74c7; continue;
      case 0x6c74c7:
        R.edx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c74c7: mov edx, dword ptr [esi + 0xf582]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c74cd: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.edx + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c74d1: movsx eax, byte ptr [edx + 0x10b]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c74d8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c74db: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6c74de: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 6c74e1: add eax, 0x1f4
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c74e6: imul eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c74e9: imul eax, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c74ec: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c74ee: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c74f2; continue;
      case 0x6c74f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c74f2: mov cl, byte ptr [esi + 0x8eae]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c74f8: mov al, byte ptr [esp + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c74fc: test cl, cl
        if (!R.zf) { pc = 0x6c751d; continue; } // 6c74fe: jne 0x6c751d
        pc = 0x6c7500; continue;
      case 0x6c7500:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c7500: cmp al, 2
        if (R.cL) { pc = 0x6c7539; continue; } // 6c7502: jl 0x6c7539
        pc = 0x6c7504; continue;
      case 0x6c7504:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c7504: cmp al, 6
        if (!R.cLE) { pc = 0x6c7539; continue; } // 6c7506: jg 0x6c7539
        pc = 0x6c7508; continue;
      case 0x6c7508:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7508: mov bl, byte ptr [esp + 0x2c]
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6c750c: cmp bl, 0xa
        if (R.cL) { pc = 0x6c753d; continue; } // 6c750f: jl 0x6c753d
        pc = 0x6c7511; continue;
      case 0x6c7511:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6c7511: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6c753d; continue; } // 6c7514: jg 0x6c753d
        pc = 0x6c7516; continue;
      case 0x6c7516:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 6c7516: mov byte ptr [esp + 0x11], 1
        pc = 0x6c7542; continue; // 6c751b: jmp 0x6c7542
      case 0x6c751d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c751d: cmp al, 2
        if (R.cL) { pc = 0x6c7539; continue; } // 6c751f: jl 0x6c7539
        pc = 0x6c7521; continue;
      case 0x6c7521:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c7521: cmp al, 6
        if (!R.cLE) { pc = 0x6c7539; continue; } // 6c7523: jg 0x6c7539
        pc = 0x6c7525; continue;
      case 0x6c7525:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7525: mov bl, byte ptr [esp + 0x2c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c7529: test bl, bl
        if (R.cL) { pc = 0x6c753d; continue; } // 6c752b: jl 0x6c753d
        pc = 0x6c752d; continue;
      case 0x6c752d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c752d: cmp bl, 1
        if (!R.cLE) { pc = 0x6c753d; continue; } // 6c7530: jg 0x6c753d
        pc = 0x6c7532; continue;
      case 0x6c7532:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 6c7532: mov byte ptr [esp + 0x11], 1
        pc = 0x6c7542; continue; // 6c7537: jmp 0x6c7542
      case 0x6c7539:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7539: mov bl, byte ptr [esp + 0x2c]
        pc = 0x6c753d; continue;
      case 0x6c753d:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6c753d: mov byte ptr [esp + 0x11], 0
        pc = 0x6c7542; continue;
      case 0x6c7542:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c7542: cmp cl, 1
        if (!R.zf) { pc = 0x6c755f; continue; } // 6c7545: jne 0x6c755f
        pc = 0x6c7547; continue;
      case 0x6c7547:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c7547: cmp al, 2
        if (R.cL) { pc = 0x6c7575; continue; } // 6c7549: jl 0x6c7575
        pc = 0x6c754b; continue;
      case 0x6c754b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c754b: cmp al, 6
        if (!R.cLE) { pc = 0x6c7575; continue; } // 6c754d: jg 0x6c7575
        pc = 0x6c754f; continue;
      case 0x6c754f:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6c754f: cmp bl, 0xa
        if (R.cL) { pc = 0x6c7575; continue; } // 6c7552: jl 0x6c7575
        pc = 0x6c7554; continue;
      case 0x6c7554:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6c7554: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6c7575; continue; } // 6c7557: jg 0x6c7575
        pc = 0x6c7559; continue;
      case 0x6c7559:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c7559: mov byte ptr [esp + 0x12], cl
        pc = 0x6c757a; continue; // 6c755d: jmp 0x6c757a
      case 0x6c755f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c755f: cmp al, 2
        if (R.cL) { pc = 0x6c7575; continue; } // 6c7561: jl 0x6c7575
        pc = 0x6c7563; continue;
      case 0x6c7563:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c7563: cmp al, 6
        if (!R.cLE) { pc = 0x6c7575; continue; } // 6c7565: jg 0x6c7575
        pc = 0x6c7567; continue;
      case 0x6c7567:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c7567: test bl, bl
        if (R.cL) { pc = 0x6c7575; continue; } // 6c7569: jl 0x6c7575
        pc = 0x6c756b; continue;
      case 0x6c756b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c756b: cmp bl, 1
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 6c756e: mov byte ptr [esp + 0x12], 1
        if (R.cLE) { pc = 0x6c757a; continue; } // 6c7573: jle 0x6c757a
        pc = 0x6c7575; continue;
      case 0x6c7575:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6c7575: mov byte ptr [esp + 0x12], 0
        pc = 0x6c757a; continue;
      case 0x6c757a:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c757a: movsx ecx, al
        R.eax = (((R.m.u8(((R.esp + 0x90) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c757d: movsx eax, byte ptr [esp + 0x90]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7585: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6c7587: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6c7588: mov ecx, eax
        R.eax = (((R.m.u8(((R.esp + 0x94) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c758a: movsx eax, byte ptr [esp + 0x94]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c7592: xor ecx, edx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6c7594: mov dword ptr [esp + 0x64], eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c7598: sub ecx, edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c759a: movsx edx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c759d: sub eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6c759f: mov dword ptr [esp + 0x34], edx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6c75a3: mov dword ptr [esp + 0x60], eax
        R.edx = R.eax < 0 ? -1 : 0; // 6c75a7: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c75a8: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c75aa: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c75ac: test cl, cl
        if (R.cL) { pc = 0x6c75d5; continue; } // 6c75ae: jl 0x6c75d5
        pc = 0x6c75b0; continue;
      case 0x6c75b0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6c75b0: cmp cl, 8
        if (!R.cLE) { pc = 0x6c75d5; continue; } // 6c75b3: jg 0x6c75d5
        pc = 0x6c75b5; continue;
      case 0x6c75b5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c75b5: test al, al
        if (R.cL) { pc = 0x6c75d5; continue; } // 6c75b7: jl 0x6c75d5
        pc = 0x6c75b9; continue;
      case 0x6c75b9:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c75b9: cmp al, 0xb
        if (!R.cLE) { pc = 0x6c75d5; continue; } // 6c75bb: jg 0x6c75d5
        pc = 0x6c75bd; continue;
      case 0x6c75bd:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c75bd: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c75c0: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c75c3: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c75c6: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6c75c8: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6c75cf: fstp dword ptr [esp + 0x24]
        pc = 0x6c75dd; continue; // 6c75d3: jmp 0x6c75dd
      case 0x6c75d5:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x447a0000); // 6c75d5: mov dword ptr [esp + 0x24], 0x447a0000
        pc = 0x6c75dd; continue;
      case 0x6c75dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c75dd: mov al, byte ptr [esi + 0x8eae]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c75e3: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c75e5: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c75e7: sete cl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c75ea: movsx ecx, cl
        R.ebp = (0x14) | 0; // 6c75ed: mov ebp, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c75f2: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c75f9: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c75fb: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c75fe: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7600: lea edx, [eax + eax*4]
        R.edi = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6c7603: lea edi, [esi + edx*8 + 0x4796]
        pc = 0x6c760a; continue;
      case 0x6c760a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c760a: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c760d: test al, al
        if (R.cL) { pc = 0x6c7652; continue; } // 6c760f: jl 0x6c7652
        pc = 0x6c7611; continue;
      case 0x6c7611:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7611: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c7613: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c7618: cmp ax, 1
        if (R.zf) { pc = 0x6c7652; continue; } // 6c761c: je 0x6c7652
        pc = 0x6c761e; continue;
      case 0x6c761e:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c761e: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c7622: mov ecx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 6c7626: push eax
        R.push((R.ecx >>> 0)); // 6c7627: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7628: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c762a: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c762f: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7635: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c7637: test ah, 0x40
        if (R.zf) { pc = 0x6c7643; continue; } // 6c763a: je 0x6c7643
        pc = 0x6c763c; continue;
      case 0x6c763c:
        R.fpop(); // 6c763c: fstp st(0)
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6c763e: add bl, 3
        pc = 0x6c7652; continue; // 6c7641: jmp 0x6c7652
      case 0x6c7643:
        R.fcom(R.st[0], 1.5); R.fpop(); // 6c7643: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7649: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c764b: test ah, 0x41
        if (R.zf) { pc = 0x6c7652; continue; } // 6c764e: je 0x6c7652
        pc = 0x6c7650; continue;
      case 0x6c7650:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c7650: inc bl
        pc = 0x6c7652; continue;
      case 0x6c7652:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c7652: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6c7658: dec ebp
        if (!R.zf) { pc = 0x6c760a; continue; } // 6c7659: jne 0x6c760a
        pc = 0x6c765b; continue;
      case 0x6c765b:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c765b: movsx ecx, bl
        R.eax = (0x5) | 0; // 6c765e: mov eax, 5
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7663: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7667: sub eax, ecx
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 6c7669: mov dword ptr [esp + 0x84], ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7670: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7673: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7676: mov al, byte ptr [esp + 0x11]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6c767a: shl edx, 4
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6c767d: add edi, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c767f: test al, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 6c7681: mov dword ptr [esp + 0x1c], edi
        if (R.zf) { pc = 0x6c76c6; continue; } // 6c7685: je 0x6c76c6
        pc = 0x6c7687; continue;
      case 0x6c7687:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6c7687: cmp bl, 3
        if (!R.cL) { pc = 0x6c76c6; continue; } // 6c768a: jge 0x6c76c6
        pc = 0x6c768c; continue;
      case 0x6c768c:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x1, 8); // 6c768c: cmp byte ptr [esp + 0x10], 1
        if (!R.cL) { pc = 0x6c76c6; continue; } // 6c7691: jge 0x6c76c6
        pc = 0x6c7693; continue;
      case 0x6c7693:
        R.eax = (0x3) | 0; // 6c7693: mov eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7698: sub eax, ecx
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.eax >>> 0)); // 6c769a: mov dword ptr [esp + 0x80], eax
        R.fpush(R.m.s32(((R.esp + 0x80) | 0) >>> 0)); // 6c76a1: fild dword ptr [esp + 0x80]
        R.fpush(3.0); // 6c76a8: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6c76ae: call 0x945ff0
        R.st[0] = R.st[0] * 100.0; // 6c76b3: fmul qword ptr [0x9688a8]
        R.ftol(); // 6c76b9: call 0x945640
        R.ecx = ((R.edi >>> 0)) | 0; // 6c76be: mov ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c76c0: add ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c76c2: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c76c6; continue;
      case 0x6c76c6:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c76c6: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c76ca: mov eax, dword ptr [esp + 0x2c]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c76ce: mov ebp, dword ptr [esp + 0x40]
        R.edi = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c76d2: mov edi, dword ptr [esi + 0xf582]
        R.ecx = (((R.esp + 0x1a) | 0)) | 0; // 6c76d8: lea ecx, [esp + 0x1a]
        R.push((R.ecx >>> 0)); // 6c76dc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 6c76dd: mov ecx, dword ptr [esp + 0x98]
        R.push((R.edx >>> 0)); // 6c76e4: push edx
        R.edx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 6c76e5: mov edx, dword ptr [esp + 0x98]
        R.push((R.eax >>> 0)); // 6c76ec: push eax
        R.push((R.ebp >>> 0)); // 6c76ed: push ebp
        R.push((R.ecx >>> 0)); // 6c76ee: push ecx
        R.push((R.edx >>> 0)); // 6c76ef: push edx
        R.push(0x5d); // 6c76f0: push 0x5d
        R.ecx = ((R.edi >>> 0)) | 0; // 6c76f2: mov ecx, edi
        R.call(0x713e90, { n: 7, thisEcx: true, calleeClean: true }); // 6c76f4: call 0x713e90
        R.sub(R.m.u8(((R.edi + 0x2c) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6c76f9: cmp byte ptr [edi + 0x2c], al
        if (R.zf) { pc = 0x6c771e; continue; } // 6c76fc: je 0x6c771e
        pc = 0x6c76fe; continue;
      case 0x6c76fe:
        R.eax = (((R.m.u8(((R.edi + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c76fe: movsx eax, byte ptr [edi + 0x2d]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7702: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7705: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6c7708: shl eax, 4
        R.push((R.eax >>> 0)); // 6c770b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c770c: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c7711: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c7715: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7718: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c771a: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c771e; continue;
      case 0x6c771e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c771e: mov al, byte ptr [esp + 0xac]
        R.sub(((R.eax >>> 0) & 0xff), 0x34, 8); // 6c7725: cmp al, 0x34
        if (R.zf) { pc = 0x6c7731; continue; } // 6c7727: je 0x6c7731
        pc = 0x6c7729; continue;
      case 0x6c7729:
        R.sub(((R.eax >>> 0) & 0xff), 0x37, 8); // 6c7729: cmp al, 0x37
        if (!R.zf) { pc = 0x6c77ff; continue; } // 6c772b: jne 0x6c77ff
        pc = 0x6c7731; continue;
      case 0x6c7731:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7731: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7735: test al, al
        if (R.zf) { pc = 0x6c7763; continue; } // 6c7737: je 0x6c7763
        pc = 0x6c7739; continue;
      case 0x6c7739:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c7739: mov edi, dword ptr [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 6c773d: mov ecx, edi
        R.call(0x6fa1e0, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 6c773f: call 0x6fa1e0
        R.st[0] = R.st[0] * 1000.0; // 6c7744: fmul dword ptr [0x96d2dc]
        R.st[0] = 4000.0 - R.st[0]; // 6c774a: fsubr dword ptr [0x96d40c]
        R.fpush(R.f32(((R.edi + 0xad) | 0))); // 6c7750: fld dword ptr [edi + 0xad]
        R.st[0] = R.st[0] * 100.0; // 6c7756: fmul dword ptr [0x968960]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c775c: faddp st(1)
        pc = 0x6c77f6; continue; // 6c775e: jmp 0x6c77f6
      case 0x6c7763:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c7763: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c7767: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c776d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c776f: test ah, 1
        if (R.zf) { pc = 0x6c77ff; continue; } // 6c7772: je 0x6c77ff
        pc = 0x6c7778; continue;
      case 0x6c7778:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c7778: test bl, bl
        if (!R.zf) { pc = 0x6c77b0; continue; } // 6c777a: jne 0x6c77b0
        pc = 0x6c777c; continue;
      case 0x6c777c:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c777c: mov eax, dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.eax + 0x9d) | 0))); // 6c7780: fld dword ptr [eax + 0x9d]
        R.st[0] = R.st[0] * 100.0; // 6c7786: fmul dword ptr [0x968960]
        R.fpush(R.f32(((R.eax + 0x99) | 0))); // 6c778c: fld dword ptr [eax + 0x99]
        R.st[0] = R.st[0] * 50.0; // 6c7792: fmul dword ptr [0x969560]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c7798: faddp st(1)
        R.fpush(R.f32(((R.eax + 0x8d) | 0))); // 6c779a: fld dword ptr [eax + 0x8d]
        R.st[0] = R.st[0] * 50.0; // 6c77a0: fmul dword ptr [0x969560]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c77a6: faddp st(1)
        R.st[0] = R.st[0] + 3000.0; // 6c77a8: fadd dword ptr [0x96d408]
        pc = 0x6c77f6; continue; // 6c77ae: jmp 0x6c77f6
      case 0x6c77b0:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c77b0: fild dword ptr [esp + 0x84]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c77b7: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c77bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c77bf: test ah, 1
        if (R.zf) { pc = 0x6c77ff; continue; } // 6c77c2: je 0x6c77ff
        pc = 0x6c77c4; continue;
      case 0x6c77c4:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c77c4: mov eax, dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.eax + 0x9d) | 0))); // 6c77c8: fld dword ptr [eax + 0x9d]
        R.st[0] = R.st[0] * 100.0; // 6c77ce: fmul dword ptr [0x968960]
        R.fpush(R.f32(((R.eax + 0x99) | 0))); // 6c77d4: fld dword ptr [eax + 0x99]
        R.st[0] = R.st[0] * 50.0; // 6c77da: fmul dword ptr [0x969560]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c77e0: faddp st(1)
        R.fpush(R.f32(((R.eax + 0x8d) | 0))); // 6c77e2: fld dword ptr [eax + 0x8d]
        R.st[0] = R.st[0] * 50.0; // 6c77e8: fmul dword ptr [0x969560]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c77ee: faddp st(1)
        R.st[0] = R.st[0] + 2000.0; // 6c77f0: fadd dword ptr [0x96d404]
        pc = 0x6c77f6; continue;
      case 0x6c77f6:
        R.ftol(); // 6c77f6: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 6c77fb: add dword ptr [esp + 0x1c], eax
        pc = 0x6c77ff; continue;
      case 0x6c77ff:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c77ff: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 1.5); R.fpop(); // 6c7803: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7809: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c780b: test ah, 0x41
        if (!R.zf) { pc = 0x6c7883; continue; } // 6c780e: jne 0x6c7883
        pc = 0x6c7810; continue;
      case 0x6c7810:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7810: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7814: test al, al
        if (!R.zf) { pc = 0x6c7883; continue; } // 6c7816: jne 0x6c7883
        pc = 0x6c7818; continue;
      case 0x6c7818:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7818: mov ecx, dword ptr [esi + 0xf582]
        R.edi = (((R.m.u8(((R.ecx + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c781e: movsx edi, byte ptr [ecx + 0x106]
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6c7825: add edi, 5
        R.eax = (((R.edi * 8) | 0)) | 0; // 6c7828: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6c782f: sub eax, edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6c7831: neg eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7833: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7836: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6c7839: shl edx, 2
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 6c783c: mov dword ptr [esp + 0x84], edx
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7843: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x48) | 0)); // 6c784a: fdiv dword ptr [esp + 0x48]
        R.ftol(); // 6c784e: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c7853: mov edx, dword ptr [esp + 0x30]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7857: add edx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6c7859: mov eax, edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6c785b: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6c785d: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6c7860: sub eax, edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6c7862: mov dword ptr [esp + 0x30], edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7866: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7869: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6c786c: shl eax, 2
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 6c786f: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7876: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x48) | 0)); // 6c787d: fdiv dword ptr [esp + 0x48]
        pc = 0x6c78e0; continue; // 6c7881: jmp 0x6c78e0
      case 0x6c7883:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7883: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7887: test al, al
        if (!R.zf) { pc = 0x6c78e9; continue; } // 6c7889: jne 0x6c78e9
        pc = 0x6c788b; continue;
      case 0x6c788b:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c788b: mov ecx, dword ptr [esi + 0xf582]
        R.eax = (0x1e) | 0; // 6c7891: mov eax, 0x1e
        R.edx = (((R.m.u8(((R.ecx + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c7896: movsx edx, byte ptr [ecx + 0x10b]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c789d: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c78a1: sub eax, edx
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 6c78a3: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c78aa: fild dword ptr [esp + 0x84]
        R.fpush(10.0); // 6c78b1: fld dword ptr [0x968a78]
        R.st[0] = R.st[0] - R.f32(((R.ecx + 0xad) | 0)); // 6c78b7: fsub dword ptr [ecx + 0xad]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6c78bd: fmulp st(1)
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x48) | 0)); // 6c78bf: fmul dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 6c78c3: fld st(0)
        R.st[0] = R.st[0] * -40.0; // 6c78c5: fmul dword ptr [0x96d400]
        R.ftol(); // 6c78cb: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c78d0: mov ecx, dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * -20.0; // 6c78d4: fmul dword ptr [0x96d3fc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c78da: add ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6c78dc: mov dword ptr [esp + 0x30], ecx
        pc = 0x6c78e0; continue;
      case 0x6c78e0:
        R.ftol(); // 6c78e0: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6c78e5: mov dword ptr [esp + 0x44], eax
        pc = 0x6c78e9; continue;
      case 0x6c78e9:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0x1, 16); // 6c78e9: cmp word ptr [esp + 0x54], 1
        if (!R.zf) { pc = 0x6c79d5; continue; } // 6c78ef: jne 0x6c79d5
        pc = 0x6c78f5; continue;
      case 0x6c78f5:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c78f5: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c78fb: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7900: test al, al
        if (!R.zf) { pc = 0x6c7919; continue; } // 6c7902: jne 0x6c7919
        pc = 0x6c7904; continue;
      case 0x6c7904:
        R.push(0x186a0); // 6c7904: push 0x186a0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c7909: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c790e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c7911: test eax, eax
        if (!R.zf) { pc = 0x6c872e; continue; } // 6c7913: jne 0x6c872e
        pc = 0x6c7919; continue;
      case 0x6c7919:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7919: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x70def0, { n: 0, thisEcx: true, calleeClean: false }); // 6c791f: call 0x70def0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7924: test al, al
        if (!R.zf) { pc = 0x6c796a; continue; } // 6c7926: jne 0x6c796a
        pc = 0x6c7928; continue;
      case 0x6c7928:
        R.edx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7928: mov edx, dword ptr [esi + 0xf582]
        R.ecx = (((R.m.u8(((R.edx + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c792e: movsx ecx, byte ptr [edx + 0x106]
        R.eax = ((R.ecx >>> 0)) | 0; // 6c7935: mov eax, ecx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6c7937: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6c7939: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c793c: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c793e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7941: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6c7944: shl eax, 3
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 6c7947: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c794e: fild dword ptr [esp + 0x84]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7955: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.1; // 6c7959: fadd qword ptr [0x967880]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6c795f: fmulp st(1)
        R.ftol(); // 6c7961: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 6c7966: add dword ptr [esp + 0x1c], eax
        pc = 0x6c796a; continue;
      case 0x6c796a:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c796a: mov ecx, dword ptr [esi + 0xf582]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c7970: mov ebx, dword ptr [esp + 0x30]
        R.eax = (((R.m.u8(((R.ecx + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c7974: movsx eax, byte ptr [ecx + 0x106]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c797b: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 6c797e: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7981: sub ecx, eax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6c7983: lea edx, [ecx + ecx*2]
        R.ecx = (0xfffffc18) | 0; // 6c7986: mov ecx, 0xfffffc18
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6c798b: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c798e: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 6c7990: shl edx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c7993: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c7995: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7999: add edx, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c799b: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 6c799e: mov dword ptr [esp + 0x44], edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c79a2: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c79a5: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c79a8: lea edx, [ecx + ecx*4]
        R.ecx = (0xfffff830) | 0; // 6c79ab: mov ecx, 0xfffff830
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 6c79b0: shl edx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c79b3: sub ecx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c79b5: add ebx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6c79b7: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6c79b9: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c79bc: sub ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 6c79be: mov dword ptr [esp + 0x30], ebx
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6c79c2: neg ecx
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c79c4: lea eax, [ecx + ecx*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c79c7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c79ca: mov eax, dword ptr [esp + 0x38]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6c79ce: lea ecx, [eax + edx*4]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6c79d1: mov dword ptr [esp + 0x38], ecx
        pc = 0x6c79d5; continue;
      case 0x6c79d5:
        R.edi = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c79d5: mov edi, dword ptr [esi + 0xf582]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c79db: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c79de: test al, al
        if (R.cL) { pc = 0x6c7a03; continue; } // 6c79e0: jl 0x6c7a03
        pc = 0x6c79e2; continue;
      case 0x6c79e2:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c79e2: cmp al, 0xa
        if (!R.cLE) { pc = 0x6c7a03; continue; } // 6c79e4: jg 0x6c7a03
        pc = 0x6c79e6; continue;
      case 0x6c79e6:
        R.edx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c79e6: movsx edx, byte ptr [edi + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c79ea: movsx eax, al
        R.ecx = (R.m.u32(((R.esi + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6c79ed: mov ecx, dword ptr [esi + edx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0), 0x1, 16); // 6c79f4: cmp word ptr [ecx + eax*2], 1
        if (!R.zf) { pc = 0x6c7a03; continue; } // 6c79f9: jne 0x6c7a03
        pc = 0x6c79fb; continue;
      case 0x6c79fb:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x3e8, 32)); // 6c79fb: sub dword ptr [esp + 0x1c], 0x3e8
        pc = 0x6c7a03; continue;
      case 0x6c7a03:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7a03: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7a07: test al, al
        if (R.zf) { pc = 0x6c7a78; continue; } // 6c7a09: je 0x6c7a78
        pc = 0x6c7a0b; continue;
      case 0x6c7a0b:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7a0b: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c7a0f: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7a15: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c7a17: test ah, 1
        if (R.zf) { pc = 0x6c7a3e; continue; } // 6c7a1a: je 0x6c7a3e
        pc = 0x6c7a1c; continue;
      case 0x6c7a1c:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7a1c: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c7a1e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c7a23: cmp ax, 1
        if (!R.zf) { pc = 0x6c7a3e; continue; } // 6c7a27: jne 0x6c7a3e
        pc = 0x6c7a29; continue;
      case 0x6c7a29:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c7a29: mov ecx, dword ptr [esp + 0x28]
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7a2d: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7a32: test al, al
        if (R.zf) { pc = 0x6c7a3e; continue; } // 6c7a34: je 0x6c7a3e
        pc = 0x6c7a36; continue;
      case 0x6c7a36:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x7d0, 32)); // 6c7a36: sub dword ptr [esp + 0x1c], 0x7d0
        pc = 0x6c7a3e; continue;
      case 0x6c7a3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7a3e: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7a42: test al, al
        if (R.zf) { pc = 0x6c7aaa; continue; } // 6c7a44: je 0x6c7aaa
        pc = 0x6c7a46; continue;
      case 0x6c7a46:
        R.edi = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7a46: mov edi, dword ptr [esi + 0xf582]
        R.edx = (((R.m.u8(((R.edi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c7a4c: movsx edx, byte ptr [edi + 0x106]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 6c7a53: mov dword ptr [esp + 0x84], edx
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7a5a: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7a61: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7a65: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -20000.0; // 6c7a69: fmul dword ptr [0x96d3f8]
        R.ftol(); // 6c7a6f: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 6c7a74: add dword ptr [esp + 0x1c], eax
        pc = 0x6c7a78; continue;
      case 0x6c7a78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7a78: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7a7c: test al, al
        if (R.zf) { pc = 0x6c7aaa; continue; } // 6c7a7e: je 0x6c7aaa
        pc = 0x6c7a80; continue;
      case 0x6c7a80:
        R.eax = (((R.m.u8(((R.edi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c7a80: movsx eax, byte ptr [edi + 0x106]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c7a87: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 6c7a8a: add eax, 0xc8
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 6c7a8f: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7a96: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7a9d: fmul dword ptr [esp + 0x20]
        R.ftol(); // 6c7aa1: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 6c7aa6: sub dword ptr [esp + 0x1c], eax
        pc = 0x6c7aaa; continue;
      case 0x6c7aaa:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c7aaa: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7aae: mov edx, dword ptr [esi + 0xf582]
        R.push((R.ecx >>> 0)); // 6c7ab4: push ecx
        R.push((R.ebp >>> 0)); // 6c7ab5: push ebp
        R.push((R.edx >>> 0)); // 6c7ab6: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c7ab7: mov ecx, esi
        R.call(0x6cb9b0, { n: 3, thisEcx: false, calleeClean: true }); // 6c7ab9: call 0x6cb9b0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c7abe: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c7ac0: test bl, bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c7ac2: mov byte ptr [esp + 0x12], bl
        if (R.zf) { pc = 0x6c7ba3; continue; } // 6c7ac6: je 0x6c7ba3
        pc = 0x6c7acc; continue;
      case 0x6c7acc:
        R.edi = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7acc: mov edi, dword ptr [esi + 0xf582]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c7ad2: mov ecx, dword ptr [esp + 0x28]
        R.eax = (((R.m.u8(((R.edi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c7ad6: movsx eax, byte ptr [edi + 0x106]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 6c7add: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7ae4: fild dword ptr [esp + 0x84]
        R.fpush(R.f32(((R.ecx + 0xad) | 0))); // 6c7aeb: fld dword ptr [ecx + 0xad]
        R.st[0] = R.st[0] * 100.0; // 6c7af1: fmul dword ptr [0x968960]
        R.fpush(R.f32(((R.edi + 0x8d) | 0))); // 6c7af7: fld dword ptr [edi + 0x8d]
        R.st[0] = R.st[0] * 100.0; // 6c7afd: fmul dword ptr [0x968960]
        R.fpush(R.st[1]); // 6c7b03: fld st(1)
        R.st[0] = R.st[0] + 500.0; // 6c7b05: fadd dword ptr [0x96d1a8]
        R.st[0] = R.st[0] * R.st[3]; // 6c7b0b: fmul st(3)
        R.st[0] = R.st[0] * 0.10000000149011612; // 6c7b0d: fmul dword ptr [0x96afc4]
        R.st[0] = R.st[0] + R.st[1]; // 6c7b13: fadd st(1)
        R.ftol(); // 6c7b15: call 0x945640
        R.fpush(3000.0); // 6c7b1a: fld dword ptr [0x96d408]
        R.st[0] = R.st[0] - R.st[2]; // 6c7b20: fsub st(2)
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 6c7b22: mov dword ptr [esp + 0x4c], eax
        R.st[0] = R.st[0] * R.st[3]; // 6c7b26: fmul st(3)
        R.st[0] = R.st[0] * 0.10000000149011612; // 6c7b28: fmul dword ptr [0x96afc4]
        R.st[0] = R.st[0] + R.st[1]; // 6c7b2e: fadd st(1)
        R.ftol(); // 6c7b30: call 0x945640
        R.fpop(); // 6c7b35: fstp st(0)
        R.fpop(); // 6c7b37: fstp st(0)
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7b39: mov ecx, edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 6c7b3b: mov dword ptr [esp + 0x50], eax
        R.fpop(); // 6c7b3f: fstp st(0)
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7b41: call 0x7163c0
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 6c7b46: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c7b49: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6c7b4b: or eax, edx
        if (R.zf) { pc = 0x6c7b80; continue; } // 6c7b4d: je 0x6c7b80
        pc = 0x6c7b4f; continue;
      case 0x6c7b4f:
        R.edx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7b4f: mov edx, dword ptr [esi + 0xf582]
        R.fpush(R.f32(((R.edx + 0xe1) | 0))); // 6c7b55: fld dword ptr [edx + 0xe1]
        R.st[0] = R.st[0] * 100.0; // 6c7b5b: fmul dword ptr [0x968960]
        R.st[0] = R.st[0] + 500.0; // 6c7b61: fadd dword ptr [0x96d1a8]
        R.ftol(); // 6c7b67: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6c7b6c: mov edx, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6c7b70: mov ecx, dword ptr [esp + 0x50]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7b74: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7b76: add ecx, eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6c7b78: mov dword ptr [esp + 0x4c], edx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 6c7b7c: mov dword ptr [esp + 0x50], ecx
        pc = 0x6c7b80; continue;
      case 0x6c7b80:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c7b80: mov edi, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c7b84: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c7b88: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (0x7d0) | 0; // 6c7b8c: mov eax, 0x7d0
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7b91: sub edi, eax
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7b93: sub edx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7b95: sub ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 6c7b97: mov dword ptr [esp + 0x30], edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6c7b9b: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6c7b9f: mov dword ptr [esp + 0x3c], ecx
        pc = 0x6c7ba3; continue;
      case 0x6c7ba3:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7ba3: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7ba9: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x40, 32)) | 0; // 6c7bae: and eax, 0x40
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7bb1: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c7bb3: or eax, ecx
        if (R.zf) { pc = 0x6c7be5; continue; } // 6c7bb5: je 0x6c7be5
        pc = 0x6c7bb7; continue;
      case 0x6c7bb7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7bb7: mov al, byte ptr [esi + 0x8eae]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c7bbd: mov edi, dword ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7bc1: test al, al
        if (!R.zf) { pc = 0x6c7bce; continue; } // 6c7bc3: jne 0x6c7bce
        pc = 0x6c7bc5; continue;
      case 0x6c7bc5:
        R.sub(R.m.u8(((R.edi + 0x102) | 0) >>> 0), 0x2, 8); // 6c7bc5: cmp byte ptr [edi + 0x102], 2
        if (R.cLE) { pc = 0x6c7bdb; continue; } // 6c7bcc: jle 0x6c7bdb
        pc = 0x6c7bce; continue;
      case 0x6c7bce:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7bce: cmp al, 1
        if (!R.zf) { pc = 0x6c7be9; continue; } // 6c7bd0: jne 0x6c7be9
        pc = 0x6c7bd2; continue;
      case 0x6c7bd2:
        R.sub(R.m.u8(((R.edi + 0x102) | 0) >>> 0), 0x6, 8); // 6c7bd2: cmp byte ptr [edi + 0x102], 6
        if (R.cL) { pc = 0x6c7be9; continue; } // 6c7bd9: jl 0x6c7be9
        pc = 0x6c7bdb; continue;
      case 0x6c7bdb:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x3e8, 32)); // 6c7bdb: add dword ptr [esp + 0x1c], 0x3e8
        pc = 0x6c7be9; continue; // 6c7be3: jmp 0x6c7be9
      case 0x6c7be5:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c7be5: mov edi, dword ptr [esp + 0x28]
        pc = 0x6c7be9; continue;
      case 0x6c7be9:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7be9: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7bef: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6c7bf4: and eax, 0x100
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7bf9: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c7bfb: or eax, ecx
        if (R.zf) { pc = 0x6c7c27; continue; } // 6c7bfd: je 0x6c7c27
        pc = 0x6c7bff; continue;
      case 0x6c7bff:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7bff: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7c05: test al, al
        if (!R.zf) { pc = 0x6c7c12; continue; } // 6c7c07: jne 0x6c7c12
        pc = 0x6c7c09; continue;
      case 0x6c7c09:
        R.sub(R.m.u8(((R.edi + 0x102) | 0) >>> 0), 0x6, 8); // 6c7c09: cmp byte ptr [edi + 0x102], 6
        if (!R.cL) { pc = 0x6c7c1f; continue; } // 6c7c10: jge 0x6c7c1f
        pc = 0x6c7c12; continue;
      case 0x6c7c12:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7c12: cmp al, 1
        if (!R.zf) { pc = 0x6c7c27; continue; } // 6c7c14: jne 0x6c7c27
        pc = 0x6c7c16; continue;
      case 0x6c7c16:
        R.sub(R.m.u8(((R.edi + 0x102) | 0) >>> 0), 0x2, 8); // 6c7c16: cmp byte ptr [edi + 0x102], 2
        if (!R.cLE) { pc = 0x6c7c27; continue; } // 6c7c1d: jg 0x6c7c27
        pc = 0x6c7c1f; continue;
      case 0x6c7c1f:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x3e8, 32)); // 6c7c1f: add dword ptr [esp + 0x1c], 0x3e8
        pc = 0x6c7c27; continue;
      case 0x6c7c27:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7c27: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7c2d: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x80, 32)) | 0; // 6c7c32: and eax, 0x80
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c7c37: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c7c39: or eax, ecx
        if (R.zf) { pc = 0x6c7c54; continue; } // 6c7c3b: je 0x6c7c54
        pc = 0x6c7c3d; continue;
      case 0x6c7c3d:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7c3d: mov ecx, edi
        R.call(0x70df20, { n: 0, thisEcx: true, calleeClean: false }); // 6c7c3f: call 0x70df20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7c44: test al, al
        if (!R.zf) { pc = 0x6c7c54; continue; } // 6c7c46: jne 0x6c7c54
        pc = 0x6c7c48; continue;
      case 0x6c7c48:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c7c48: test bl, bl
        if (!R.zf) { pc = 0x6c7c54; continue; } // 6c7c4a: jne 0x6c7c54
        pc = 0x6c7c4c; continue;
      case 0x6c7c4c:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0x3e8, 32)); // 6c7c4c: add dword ptr [esp + 0x1c], 0x3e8
        pc = 0x6c7c54; continue;
      case 0x6c7c54:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7c54: mov cl, byte ptr [esp + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7c58: mov al, byte ptr [esp + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7c5c: test cl, cl
        if (R.zf) { pc = 0x6c7c7a; continue; } // 6c7c5e: je 0x6c7c7a
        pc = 0x6c7c60; continue;
      case 0x6c7c60:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7c60: test al, al
        if (!R.zf) { pc = 0x6c7c95; continue; } // 6c7c62: jne 0x6c7c95
        pc = 0x6c7c64; continue;
      case 0x6c7c64:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7c64: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c7c68: mov dword ptr [esp + 0x20], 0
        R.eax = (R.sub((R.eax >>> 0), 0xfa0, 32)) | 0; // 6c7c70: sub eax, 0xfa0
        pc = 0x6c7d5b; continue; // 6c7c75: jmp 0x6c7d5b
      case 0x6c7c7a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7c7a: test al, al
        if (R.zf) { pc = 0x6c7c95; continue; } // 6c7c7c: je 0x6c7c95
        pc = 0x6c7c7e; continue;
      case 0x6c7c7e:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7c7e: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7c82: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 1.0; // 6c7c86: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c7c8c: fstp dword ptr [esp + 0x20]
        pc = 0x6c7d5f; continue; // 6c7c90: jmp 0x6c7d5f
      case 0x6c7c95:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x90) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7c95: mov dl, byte ptr [esp + 0x90]
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6c7c9c: cmp dl, 2
        if (R.cLE) { pc = 0x6c7cf3; continue; } // 6c7c9f: jle 0x6c7cf3
        pc = 0x6c7ca1; continue;
      case 0x6c7ca1:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7ca1: test cl, cl
        if (!R.zf) { pc = 0x6c7cce; continue; } // 6c7ca3: jne 0x6c7cce
        pc = 0x6c7ca5; continue;
      case 0x6c7ca5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7ca5: mov al, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7cab: cmp al, 1
        if (!R.zf) { pc = 0x6c7cbb; continue; } // 6c7cad: jne 0x6c7cbb
        pc = 0x6c7caf; continue;
      case 0x6c7caf:
        R.sub(R.m.u8(((R.esp + 0x94) | 0) >>> 0), 0x3, 8); // 6c7caf: cmp byte ptr [esp + 0x94], 3
        if (R.cL) { pc = 0x6c7cc9; continue; } // 6c7cb7: jl 0x6c7cc9
        pc = 0x6c7cb9; continue;
      case 0x6c7cb9:
        pc = 0x6c7cf3; continue; // 6c7cb9: jmp 0x6c7cf3
      case 0x6c7cbb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7cbb: test al, al
        if (!R.zf) { pc = 0x6c7cf3; continue; } // 6c7cbd: jne 0x6c7cf3
        pc = 0x6c7cbf; continue;
      case 0x6c7cbf:
        R.sub(R.m.u8(((R.esp + 0x94) | 0) >>> 0), 0x8, 8); // 6c7cbf: cmp byte ptr [esp + 0x94], 8
        if (R.cLE) { pc = 0x6c7cf3; continue; } // 6c7cc7: jle 0x6c7cf3
        pc = 0x6c7cc9; continue;
      case 0x6c7cc9:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6c7cc9: cmp dl, 6
        if (R.cL) { pc = 0x6c7cfc; continue; } // 6c7ccc: jl 0x6c7cfc
        pc = 0x6c7cce; continue;
      case 0x6c7cce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7cce: mov al, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7cd4: cmp al, 1
        if (!R.zf) { pc = 0x6c7ce1; continue; } // 6c7cd6: jne 0x6c7ce1
        pc = 0x6c7cd8; continue;
      case 0x6c7cd8:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x3, 8); // 6c7cd8: cmp byte ptr [esp + 0x2c], 3
        if (R.cL) { pc = 0x6c7cec; continue; } // 6c7cdd: jl 0x6c7cec
        pc = 0x6c7cdf; continue;
      case 0x6c7cdf:
        pc = 0x6c7cf3; continue; // 6c7cdf: jmp 0x6c7cf3
      case 0x6c7ce1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7ce1: test al, al
        if (!R.zf) { pc = 0x6c7cf3; continue; } // 6c7ce3: jne 0x6c7cf3
        pc = 0x6c7ce5; continue;
      case 0x6c7ce5:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x8, 8); // 6c7ce5: cmp byte ptr [esp + 0x2c], 8
        if (R.cLE) { pc = 0x6c7cf3; continue; } // 6c7cea: jle 0x6c7cf3
        pc = 0x6c7cec; continue;
      case 0x6c7cec:
        R.sub(R.m.u8(((R.esp + 0x40) | 0) >>> 0), 0x2, 8); // 6c7cec: cmp byte ptr [esp + 0x40], 2
        if (R.cL) { pc = 0x6c7d4a; continue; } // 6c7cf1: jl 0x6c7d4a
        pc = 0x6c7cf3; continue;
      case 0x6c7cf3:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6c7cf3: cmp dl, 6
        if (!R.cL) { pc = 0x6c7d5f; continue; } // 6c7cf6: jge 0x6c7d5f
        pc = 0x6c7cf8; continue;
      case 0x6c7cf8:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7cf8: test cl, cl
        if (!R.zf) { pc = 0x6c7d25; continue; } // 6c7cfa: jne 0x6c7d25
        pc = 0x6c7cfc; continue;
      case 0x6c7cfc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7cfc: mov al, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7d02: cmp al, 1
        if (!R.zf) { pc = 0x6c7d12; continue; } // 6c7d04: jne 0x6c7d12
        pc = 0x6c7d06; continue;
      case 0x6c7d06:
        R.sub(R.m.u8(((R.esp + 0x94) | 0) >>> 0), 0x3, 8); // 6c7d06: cmp byte ptr [esp + 0x94], 3
        if (R.cL) { pc = 0x6c7d20; continue; } // 6c7d0e: jl 0x6c7d20
        pc = 0x6c7d10; continue;
      case 0x6c7d10:
        pc = 0x6c7d5f; continue; // 6c7d10: jmp 0x6c7d5f
      case 0x6c7d12:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7d12: test al, al
        if (!R.zf) { pc = 0x6c7d5f; continue; } // 6c7d14: jne 0x6c7d5f
        pc = 0x6c7d16; continue;
      case 0x6c7d16:
        R.sub(R.m.u8(((R.esp + 0x94) | 0) >>> 0), 0x8, 8); // 6c7d16: cmp byte ptr [esp + 0x94], 8
        if (R.cLE) { pc = 0x6c7d5f; continue; } // 6c7d1e: jle 0x6c7d5f
        pc = 0x6c7d20; continue;
      case 0x6c7d20:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6c7d20: cmp dl, 2
        if (!R.cLE) { pc = 0x6c7d5f; continue; } // 6c7d23: jg 0x6c7d5f
        pc = 0x6c7d25; continue;
      case 0x6c7d25:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7d25: mov al, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7d2b: cmp al, 1
        if (!R.zf) { pc = 0x6c7d38; continue; } // 6c7d2d: jne 0x6c7d38
        pc = 0x6c7d2f; continue;
      case 0x6c7d2f:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x3, 8); // 6c7d2f: cmp byte ptr [esp + 0x2c], 3
        if (R.cL) { pc = 0x6c7d43; continue; } // 6c7d34: jl 0x6c7d43
        pc = 0x6c7d36; continue;
      case 0x6c7d36:
        pc = 0x6c7d5f; continue; // 6c7d36: jmp 0x6c7d5f
      case 0x6c7d38:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7d38: test al, al
        if (!R.zf) { pc = 0x6c7d5f; continue; } // 6c7d3a: jne 0x6c7d5f
        pc = 0x6c7d3c; continue;
      case 0x6c7d3c:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x8, 8); // 6c7d3c: cmp byte ptr [esp + 0x2c], 8
        if (R.cLE) { pc = 0x6c7d5f; continue; } // 6c7d41: jle 0x6c7d5f
        pc = 0x6c7d43; continue;
      case 0x6c7d43:
        R.sub(R.m.u8(((R.esp + 0x40) | 0) >>> 0), 0x6, 8); // 6c7d43: cmp byte ptr [esp + 0x40], 6
        if (R.cLE) { pc = 0x6c7d5f; continue; } // 6c7d48: jle 0x6c7d5f
        pc = 0x6c7d4a; continue;
      case 0x6c7d4a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7d4a: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c7d4e: mov dword ptr [esp + 0x20], 0
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 6c7d56: sub eax, 0x7d0
        pc = 0x6c7d5b; continue;
      case 0x6c7d5b:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c7d5b: mov dword ptr [esp + 0x1c], eax
        pc = 0x6c7d5f; continue;
      case 0x6c7d5f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7d5f: mov al, byte ptr [esi + 0x8eae]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x94) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7d65: mov bl, byte ptr [esp + 0x94]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7d6c: test al, al
        if (!R.zf) { pc = 0x6c7d76; continue; } // 6c7d6e: jne 0x6c7d76
        pc = 0x6c7d70; continue;
      case 0x6c7d70:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 8); // 6c7d70: cmp bl, byte ptr [esp + 0x2c]
        if (!R.cL) { pc = 0x6c7d80; continue; } // 6c7d74: jge 0x6c7d80
        pc = 0x6c7d76; continue;
      case 0x6c7d76:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c7d76: cmp al, 1
        if (!R.zf) { pc = 0x6c7db2; continue; } // 6c7d78: jne 0x6c7db2
        pc = 0x6c7d7a; continue;
      case 0x6c7d7a:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 8); // 6c7d7a: cmp bl, byte ptr [esp + 0x2c]
        if (!R.cLE) { pc = 0x6c7db2; continue; } // 6c7d7e: jg 0x6c7db2
        pc = 0x6c7d80; continue;
      case 0x6c7d80:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7d80: mov ecx, edi
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7d82: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7d87: test al, al
        if (R.zf) { pc = 0x6c7db2; continue; } // 6c7d89: je 0x6c7db2
        pc = 0x6c7d8b; continue;
      case 0x6c7d8b:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c7d8b: mov edi, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c7d8f: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c7d93: mov ecx, dword ptr [esp + 0x44]
        R.eax = (0xbb8) | 0; // 6c7d97: mov eax, 0xbb8
        R.edi = (R.sub((R.edi >>> 0), 0x1388, 32)) | 0; // 6c7d9c: sub edi, 0x1388
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7da2: sub edx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7da4: sub ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 6c7da6: mov dword ptr [esp + 0x30], edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6c7daa: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 6c7dae: mov dword ptr [esp + 0x44], ecx
        pc = 0x6c7db2; continue;
      case 0x6c7db2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7db2: mov dl, byte ptr [esi + 0x8eae]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7db8: test dl, dl
        if (!R.zf) { pc = 0x6c7e11; continue; } // 6c7dba: jne 0x6c7e11
        pc = 0x6c7dbc; continue;
      case 0x6c7dbc:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 8); // 6c7dbc: cmp bl, byte ptr [esp + 0x2c]
        if (R.cLE) { pc = 0x6c7e11; continue; } // 6c7dc0: jle 0x6c7e11
        pc = 0x6c7dc2; continue;
      case 0x6c7dc2:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7dc2: fld dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6c7dc6: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] - 0.5; // 6c7dca: fsub qword ptr [0x968968]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6c7dd0: fsubp st(1)
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 6c7dd2: fst dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6c7dd6: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7ddc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c7dde: test ah, 1
        if (R.zf) { pc = 0x6c7f21; continue; } // 6c7de1: je 0x6c7f21
        pc = 0x6c7de7; continue;
      case 0x6c7de7:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7de7: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7deb: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -500.0; // 6c7def: fmul dword ptr [0x96d3f4]
        R.ftol(); // 6c7df5: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7dfa: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c7dfe: mov dword ptr [esp + 0x20], 0
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7e06: add ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c7e08: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c7f21; continue; // 6c7e0c: jmp 0x6c7f21
      case 0x6c7e11:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6c7e11: cmp dl, 1
        if (!R.zf) { pc = 0x6c7e80; continue; } // 6c7e14: jne 0x6c7e80
        pc = 0x6c7e16; continue;
      case 0x6c7e16:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 8); // 6c7e16: cmp bl, byte ptr [esp + 0x2c]
        if (!R.cL) { pc = 0x6c7e80; continue; } // 6c7e1a: jge 0x6c7e80
        pc = 0x6c7e1c; continue;
      case 0x6c7e1c:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c7e1c: mov edi, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6c7e20: mov ecx, dword ptr [esp + 0x64]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7e24: fld dword ptr [esp + 0x20]
        R.eax = ((R.edi >>> 0)) | 0; // 6c7e28: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7e2a: sub eax, ecx
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 6c7e2c: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7e33: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] - 0.5; // 6c7e3a: fsub qword ptr [0x968968]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6c7e40: fsubp st(1)
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 6c7e42: fst dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6c7e46: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7e4c: fnstsw ax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.eax >>> 8) & 0xff), 8); // 6c7e4e: test dl, ah
        if (R.zf) { pc = 0x6c7f25; continue; } // 6c7e50: je 0x6c7f25
        pc = 0x6c7e56; continue;
      case 0x6c7e56:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7e56: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7e5a: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -500.0; // 6c7e5e: fmul dword ptr [0x96d3f4]
        R.ftol(); // 6c7e64: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7e69: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c7e6d: mov dword ptr [esp + 0x20], 0
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7e75: add ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c7e77: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c7f25; continue; // 6c7e7b: jmp 0x6c7f25
      case 0x6c7e80:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c7e80: movsx ecx, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c7e83: xor bl, bl
        R.edi = (0x14) | 0; // 6c7e85: mov edi, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c7e8a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7e91: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c7e93: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c7e96: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c7e98: lea ecx, [eax + eax*4]
        R.eax = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c7e9b: lea eax, [esi + ecx*8 + 0x4796]
        R.eax = (R.add((R.eax >>> 0), 0x103, 32)) | 0; // 6c7ea2: add eax, 0x103
        pc = 0x6c7ea7; continue;
      case 0x6c7ea7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + -0xea) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7ea7: mov cl, byte ptr [eax - 0xea]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7ead: test cl, cl
        if (R.cL) { pc = 0x6c7ece; continue; } // 6c7eaf: jl 0x6c7ece
        pc = 0x6c7eb1; continue;
      case 0x6c7eb1:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6c7eb1: cmp dl, 1
        if (!R.zf) { pc = 0x6c7ec0; continue; } // 6c7eb4: jne 0x6c7ec0
        pc = 0x6c7eb6; continue;
      case 0x6c7eb6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7eb6: mov cl, byte ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c7eba: cmp byte ptr [eax], cl
        if (R.cL) { pc = 0x6c7ecc; continue; } // 6c7ebc: jl 0x6c7ecc
        pc = 0x6c7ebe; continue;
      case 0x6c7ebe:
        pc = 0x6c7ece; continue; // 6c7ebe: jmp 0x6c7ece
      case 0x6c7ec0:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c7ec0: test dl, dl
        if (!R.zf) { pc = 0x6c7ece; continue; } // 6c7ec2: jne 0x6c7ece
        pc = 0x6c7ec4; continue;
      case 0x6c7ec4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7ec4: mov cl, byte ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c7ec8: cmp byte ptr [eax], cl
        if (R.cLE) { pc = 0x6c7ece; continue; } // 6c7eca: jle 0x6c7ece
        pc = 0x6c7ecc; continue;
      case 0x6c7ecc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c7ecc: inc bl
        pc = 0x6c7ece; continue;
      case 0x6c7ece:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6c7ece: add eax, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6c7ed3: dec edi
        if (!R.zf) { pc = 0x6c7ea7; continue; } // 6c7ed4: jne 0x6c7ea7
        pc = 0x6c7ed6; continue;
      case 0x6c7ed6:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c7ed6: test bl, bl
        if (!R.zf) { pc = 0x6c7ee2; continue; } // 6c7ed8: jne 0x6c7ee2
        pc = 0x6c7eda; continue;
      case 0x6c7eda:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7eda: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.st[0]; // 6c7ede: fadd st(0), st(0)
        pc = 0x6c7f17; continue; // 6c7ee0: jmp 0x6c7f17
      case 0x6c7ee2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7ee2: mov al, byte ptr [esp + 0x40]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c7ee6: cmp al, 2
        if (R.cL) { pc = 0x6c7eee; continue; } // 6c7ee8: jl 0x6c7eee
        pc = 0x6c7eea; continue;
      case 0x6c7eea:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c7eea: cmp al, 6
        if (R.cLE) { pc = 0x6c7f21; continue; } // 6c7eec: jle 0x6c7f21
        pc = 0x6c7eee; continue;
      case 0x6c7eee:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c7eee: mov edi, dword ptr [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7ef2: mov ecx, edi
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7ef4: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7ef9: test al, al
        if (!R.zf) { pc = 0x6c7f21; continue; } // 6c7efb: jne 0x6c7f21
        pc = 0x6c7efd; continue;
      case 0x6c7efd:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c7efd: mov ecx, edi
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c7eff: call 0x7163c0
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 6c7f04: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c7f07: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6c7f09: or eax, edx
        if (R.zf) { pc = 0x6c7f21; continue; } // 6c7f0b: je 0x6c7f21
        pc = 0x6c7f0d; continue;
      case 0x6c7f0d:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7f0d: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.5; // 6c7f11: fmul qword ptr [0x968940]
        pc = 0x6c7f17; continue;
      case 0x6c7f17:
        R.st[0] = R.st[0] + 1.0; // 6c7f17: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c7f1d: fstp dword ptr [esp + 0x20]
        pc = 0x6c7f21; continue;
      case 0x6c7f21:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c7f21: mov edi, dword ptr [esp + 0x34]
        pc = 0x6c7f25; continue;
      case 0x6c7f25:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7f25: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c7f29: test al, al
        if (R.cL) { pc = 0x6c7f78; continue; } // 6c7f2b: jl 0x6c7f78
        pc = 0x6c7f2d; continue;
      case 0x6c7f2d:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c7f2d: movsx edx, al
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 6c7f30: mov dword ptr [esp + 0x84], edx
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c7f37: fild dword ptr [esp + 0x84]
        R.st[0] = R.f32(((R.esp + 0x20) | 0)) - R.st[0]; // 6c7f3e: fsubr dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 6c7f42: fst dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6c7f46: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7f4c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c7f4e: test ah, 1
        if (R.zf) { pc = 0x6c7f78; continue; } // 6c7f51: je 0x6c7f78
        pc = 0x6c7f53; continue;
      case 0x6c7f53:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7f53: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7f57: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -200.0; // 6c7f5b: fmul dword ptr [0x96d3f0]
        R.ftol(); // 6c7f61: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7f66: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c7f6a: mov dword ptr [esp + 0x20], 0
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7f72: add ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c7f74: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6c7f78; continue;
      case 0x6c7f78:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7f78: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c7f7c: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 100.0; // 6c7f80: fmul dword ptr [0x968960]
        R.ftol(); // 6c7f86: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c7f8b: mov ebp, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7f8f: mov cl, byte ptr [esi + 0x8eae]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7f95: mov bl, byte ptr [esp + 0x2c]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6c7f99: add ebp, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7f9b: test cl, cl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c7f9d: mov dword ptr [esp + 0x1c], ebp
        if (!R.zf) { pc = 0x6c7fac; continue; } // 6c7fa1: jne 0x6c7fac
        pc = 0x6c7fa3; continue;
      case 0x6c7fa3:
        R.sub(R.m.u8(((R.esp + 0x94) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6c7fa3: cmp byte ptr [esp + 0x94], bl
        if (!R.cL) { pc = 0x6c7fc2; continue; } // 6c7faa: jge 0x6c7fc2
        pc = 0x6c7fac; continue;
      case 0x6c7fac:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c7fac: cmp cl, 1
        if (!R.zf) { pc = 0x6c80ad; continue; } // 6c7faf: jne 0x6c80ad
        pc = 0x6c7fb5; continue;
      case 0x6c7fb5:
        R.sub(R.m.u8(((R.esp + 0x94) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6c7fb5: cmp byte ptr [esp + 0x94], bl
        if (!R.cLE) { pc = 0x6c80ad; continue; } // 6c7fbc: jg 0x6c80ad
        pc = 0x6c7fc2; continue;
      case 0x6c7fc2:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c7fc2: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 3.1); R.fpop(); // 6c7fc6: fcomp qword ptr [0x96d3e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c7fcc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c7fce: test ah, 1
        if (R.zf) { pc = 0x6c80ad; continue; } // 6c7fd1: je 0x6c80ad
        pc = 0x6c7fd7; continue;
      case 0x6c7fd7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c7fd7: cmp cl, 1
        if (!R.zf) { pc = 0x6c7fe7; continue; } // 6c7fda: jne 0x6c7fe7
        pc = 0x6c7fdc; continue;
      case 0x6c7fdc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6c7fdc: cmp bl, 3
        if (R.cL) { pc = 0x6c80ad; continue; } // 6c7fdf: jl 0x6c80ad
        pc = 0x6c7fe5; continue;
      case 0x6c7fe5:
        pc = 0x6c7ff4; continue; // 6c7fe5: jmp 0x6c7ff4
      case 0x6c7fe7:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c7fe7: test cl, cl
        if (!R.zf) { pc = 0x6c7ff4; continue; } // 6c7fe9: jne 0x6c7ff4
        pc = 0x6c7feb; continue;
      case 0x6c7feb:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6c7feb: cmp bl, 8
        if (!R.cLE) { pc = 0x6c80ad; continue; } // 6c7fee: jg 0x6c80ad
        pc = 0x6c7ff4; continue;
      case 0x6c7ff4:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c7ff4: mov eax, dword ptr [esi + 0xf582]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c7ffa: mov cl, byte ptr [eax + 0x106]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c8000: test cl, cl
        if (!R.zf) { pc = 0x6c8012; continue; } // 6c8002: jne 0x6c8012
        pc = 0x6c8004; continue;
      case 0x6c8004:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8004: mov cl, byte ptr [eax + 0x10b]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c800a: test cl, cl
        if (R.zf) { pc = 0x6c80ad; continue; } // 6c800c: je 0x6c80ad
        pc = 0x6c8012; continue;
      case 0x6c8012:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8012: mov ecx, dword ptr [esp + 0x28]
        R.call(0x70def0, { n: 0, thisEcx: true, calleeClean: false }); // 6c8016: call 0x70def0
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c801b: fld dword ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c801f: test al, al
        if (R.zf) { pc = 0x6c805d; continue; } // 6c8021: je 0x6c805d
        pc = 0x6c8023; continue;
      case 0x6c8023:
        R.st[0] = R.st[0] * 375.0; // 6c8023: fmul dword ptr [0x96d208]
        R.st[0] = 1500.0 - R.st[0]; // 6c8029: fsubr dword ptr [0x96d3e4]
        R.ftol(); // 6c802f: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8034: mov cl, byte ptr [esi + 0x8eae]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c803a: test cl, cl
        if (R.zf) { pc = 0x6c8078; continue; } // 6c803c: je 0x6c8078
        pc = 0x6c803e; continue;
      case 0x6c803e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c803e: cmp cl, 1
        if (!R.zf) { pc = 0x6c821f; continue; } // 6c8041: jne 0x6c821f
        pc = 0x6c8047; continue;
      case 0x6c8047:
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x64) | 0) >>> 0), 32)) | 0; // 6c8047: sub edi, dword ptr [esp + 0x64]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c804b: movsx eax, ax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6c804e: inc edi
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6c804f: imul edi, eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 6c8052: sub ebp, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c8054: mov dword ptr [esp + 0x1c], ebp
        pc = 0x6c821f; continue; // 6c8058: jmp 0x6c821f
      case 0x6c805d:
        R.st[0] = R.st[0] * 250.0; // 6c805d: fmul dword ptr [0x96d210]
        R.st[0] = 1000.0 - R.st[0]; // 6c8063: fsubr dword ptr [0x96d2dc]
        R.ftol(); // 6c8069: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c806e: mov cl, byte ptr [esi + 0x8eae]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c8074: test cl, cl
        if (!R.zf) { pc = 0x6c808e; continue; } // 6c8076: jne 0x6c808e
        pc = 0x6c8078; continue;
      case 0x6c8078:
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6c8078: mov ecx, dword ptr [esp + 0x60]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c807c: movsx edx, ax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6c807f: inc ecx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6c8080: imul ecx, edx
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8083: sub ebp, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c8085: mov dword ptr [esp + 0x1c], ebp
        pc = 0x6c821f; continue; // 6c8089: jmp 0x6c821f
      case 0x6c808e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c808e: cmp cl, 1
        if (!R.zf) { pc = 0x6c821f; continue; } // 6c8091: jne 0x6c821f
        pc = 0x6c8097; continue;
      case 0x6c8097:
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x64) | 0) >>> 0), 32)) | 0; // 6c8097: sub edi, dword ptr [esp + 0x64]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c809b: movsx eax, ax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6c809e: inc edi
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6c809f: imul edi, eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 6c80a2: sub ebp, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c80a4: mov dword ptr [esp + 0x1c], ebp
        pc = 0x6c821f; continue; // 6c80a8: jmp 0x6c821f
      case 0x6c80ad:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c80ad: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c80b1: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c80b7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c80b9: test ah, 1
        if (R.zf) { pc = 0x6c80da; continue; } // 6c80bc: je 0x6c80da
        pc = 0x6c80be; continue;
      case 0x6c80be:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c80be: mov ecx, dword ptr [esp + 0x28]
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c80c2: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c80c7: test al, al
        if (R.zf) { pc = 0x6c80da; continue; } // 6c80c9: je 0x6c80da
        pc = 0x6c80cb; continue;
      case 0x6c80cb:
        R.ebp = (R.sub((R.ebp >>> 0), 0x5dc, 32)) | 0; // 6c80cb: sub ebp, 0x5dc
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c80d1: mov dword ptr [esp + 0x1c], ebp
        pc = 0x6c821f; continue; // 6c80d5: jmp 0x6c821f
      case 0x6c80da:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0x1, 16); // 6c80da: cmp word ptr [esp + 0x54], 1
        if (R.zf) { pc = 0x6c821f; continue; } // 6c80e0: je 0x6c821f
        pc = 0x6c80e6; continue;
      case 0x6c80e6:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c80e6: mov ecx, dword ptr [esi + 0xf582]
        R.edx = (((R.m.u8(((R.ecx + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c80ec: movsx edx, byte ptr [ecx + 0x10b]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 6c80f3: add edx, 0xa
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 6c80f6: mov dword ptr [esp + 0x84], edx
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c80fd: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c8104: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c8108: fmul dword ptr [esp + 0x20]
        R.ftol(); // 6c810c: call 0x945640
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6c8111: add ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8113: mov al, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c8119: cmp al, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c811b: mov dword ptr [esp + 0x1c], ebp
        if (!R.zf) { pc = 0x6c8158; continue; } // 6c811f: jne 0x6c8158
        pc = 0x6c8121; continue;
      case 0x6c8121:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6c8121: cmp bl, 3
        if (R.cL) { pc = 0x6c8161; continue; } // 6c8124: jl 0x6c8161
        pc = 0x6c8126; continue;
      case 0x6c8126:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8126: mov edi, dword ptr [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 6c812a: mov ecx, edi
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c812c: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8131: test al, al
        if (!R.zf) { pc = 0x6c81c4; continue; } // 6c8133: jne 0x6c81c4
        pc = 0x6c8139; continue;
      case 0x6c8139:
        R.push((R.edi >>> 0)); // 6c8139: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c813a: mov ecx, esi
        R.call(0x6cbad0, { n: 1, thisEcx: true, calleeClean: true }); // 6c813c: call 0x6cbad0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8141: test al, al
        if (R.zf) { pc = 0x6c819b; continue; } // 6c8143: je 0x6c819b
        pc = 0x6c8145; continue;
      case 0x6c8145:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c8145: mov eax, dword ptr [esi + 0xf582]
        R.ecx = (((R.m.u8(((R.eax + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c814b: movsx ecx, byte ptr [eax + 0x10b]
        R.edx = (((R.ebp + R.ecx * 8 + 0x50) | 0)) | 0; // 6c8152: lea edx, [ebp + ecx*8 + 0x50]
        pc = 0x6c81c0; continue; // 6c8156: jmp 0x6c81c0
      case 0x6c8158:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8158: test al, al
        if (!R.zf) { pc = 0x6c8126; continue; } // 6c815a: jne 0x6c8126
        pc = 0x6c815c; continue;
      case 0x6c815c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6c815c: cmp bl, 8
        if (R.cLE) { pc = 0x6c8126; continue; } // 6c815f: jle 0x6c8126
        pc = 0x6c8161; continue;
      case 0x6c8161:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8161: mov edi, dword ptr [esp + 0x28]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8165: mov ecx, esi
        R.push((R.edi >>> 0)); // 6c8167: push edi
        R.call(0x6cbad0, { n: 1, thisEcx: true, calleeClean: true }); // 6c8168: call 0x6cbad0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c816d: test al, al
        if (!R.zf) { pc = 0x6c81a9; continue; } // 6c816f: jne 0x6c81a9
        pc = 0x6c8171; continue;
      case 0x6c8171:
        R.push(0x0); // 6c8171: push 0
        R.push((R.edi >>> 0)); // 6c8173: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8174: mov ecx, esi
        R.call(0x6bd5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c8176: call 0x6bd5b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c817b: test al, al
        if (R.zf) { pc = 0x6c81c4; continue; } // 6c817d: je 0x6c81c4
        pc = 0x6c817f; continue;
      case 0x6c817f:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c817f: mov eax, dword ptr [esi + 0xf582]
        R.eax = (((R.m.u8(((R.eax + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8185: movsx eax, byte ptr [eax + 0x10b]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c818c: add eax, 0xa
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c818f: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c8192: lea ecx, [eax + eax*4]
        R.edx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 6c8195: lea edx, [ebp + ecx*2]
        pc = 0x6c81c0; continue; // 6c8199: jmp 0x6c81c0
      case 0x6c819b:
        R.push(0x0); // 6c819b: push 0
        R.push((R.edi >>> 0)); // 6c819d: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c819e: mov ecx, esi
        R.call(0x6bd5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c81a0: call 0x6bd5b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c81a5: test al, al
        if (R.zf) { pc = 0x6c81c4; continue; } // 6c81a7: je 0x6c81c4
        pc = 0x6c81a9; continue;
      case 0x6c81a9:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c81a9: mov eax, dword ptr [esi + 0xf582]
        R.eax = (((R.m.u8(((R.eax + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c81af: movsx eax, byte ptr [eax + 0x10b]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c81b6: add eax, 0xa
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c81b9: lea ecx, [eax + eax*4]
        R.edx = (((R.ebp + R.ecx * 4) | 0)) | 0; // 6c81bc: lea edx, [ebp + ecx*4]
        pc = 0x6c81c0; continue;
      case 0x6c81c0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c81c0: mov dword ptr [esp + 0x1c], edx
        pc = 0x6c81c4; continue;
      case 0x6c81c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c81c4: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c81ca: test al, al
        if (!R.zf) { pc = 0x6c81d7; continue; } // 6c81cc: jne 0x6c81d7
        pc = 0x6c81ce; continue;
      case 0x6c81ce:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x94) | 0) >>> 0), 8); // 6c81ce: cmp bl, byte ptr [esp + 0x94]
        if (!R.cLE) { pc = 0x6c81e4; continue; } // 6c81d5: jg 0x6c81e4
        pc = 0x6c81d7; continue;
      case 0x6c81d7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c81d7: cmp al, 1
        if (!R.zf) { pc = 0x6c821b; continue; } // 6c81d9: jne 0x6c821b
        pc = 0x6c81db; continue;
      case 0x6c81db:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x94) | 0) >>> 0), 8); // 6c81db: cmp bl, byte ptr [esp + 0x94]
        if (!R.cL) { pc = 0x6c821b; continue; } // 6c81e2: jge 0x6c821b
        pc = 0x6c81e4; continue;
      case 0x6c81e4:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c81e4: mov eax, dword ptr [esi + 0xf582]
        R.ecx = (((R.m.u8(((R.eax + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c81ea: movsx ecx, byte ptr [eax + 0x10b]
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 6c81f1: add ecx, 0xa
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 6c81f4: mov dword ptr [esp + 0x84], ecx
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 6c81fb: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c8202: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c8206: fmul dword ptr [esp + 0x20]
        R.ftol(); // 6c820a: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c820f: mov ebp, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6c8213: add ebp, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6c8215: mov dword ptr [esp + 0x1c], ebp
        pc = 0x6c821f; continue; // 6c8219: jmp 0x6c821f
      case 0x6c821b:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c821b: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x6c821f; continue;
      case 0x6c821f:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c821f: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8223: mov al, byte ptr [edx + 0x2b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c8226: cmp al, 1
        if (R.cLE) { pc = 0x6c8257; continue; } // 6c8228: jle 0x6c8257
        pc = 0x6c822a; continue;
      case 0x6c822a:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c822a: movsx ecx, al
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c822d: mov eax, dword ptr [esi + 0xf582]
        R.eax = (((R.m.u8(((R.eax + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8233: movsx eax, byte ptr [eax + 0x10b]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6c823a: add eax, 4
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c823d: imul eax, ecx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c8240: imul eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6c8243: mov ecx, eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6c8245: neg ecx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6c8247: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c824a: sub ecx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c824c: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 6c824f: lea edx, [ebp + ecx*2]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c8253: mov dword ptr [esp + 0x1c], edx
        pc = 0x6c8257; continue;
      case 0x6c8257:
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8257: movsx eax, byte ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6c825c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c825d: call 0x90cfc0
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c8262: mov byte ptr [esp + 0x1c], al
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c8266: mov edi, dword ptr [esp + 0x40]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c826a: movsx eax, al
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c826d: imul eax, eax
        R.ecx = ((R.eax >>> 0)) | 0; // 6c8270: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6c8272: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c8275: sub ecx, eax
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c8277: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6c827a: mov ecx, dword ptr [esp + 0x48]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c827e: sub ecx, edx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6c8280: mov dword ptr [esp + 0x48], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6c8284: mov ecx, eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6c8286: neg ecx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6c8288: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c828b: sub ecx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c828d: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c8290: lea ecx, [ecx + ecx*4]
        R.ebp = (((R.edi + R.ecx * 4) | 0)) | 0; // 6c8293: lea ebp, [edi + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c8296: mov ecx, dword ptr [esp + 0x3c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c829a: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c829c: mov edx, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6c82a0: mov dword ptr [esp + 0x3c], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6c82a4: mov ecx, eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6c82a6: neg ecx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6c82a8: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c82ab: sub ecx, eax
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 6c82ad: lea eax, [ecx + edx]
        R.edi = (((R.eax + R.ecx * 4) | 0)) | 0; // 6c82b0: lea edi, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c82b3: mov ecx, dword ptr [esi + 0xf582]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6c82b9: mov eax, dword ptr [ecx + 0x69]
        R.edx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c82bc: movsx edx, byte ptr [eax + 0x5b]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6c82c0: inc edx
        R.push((R.edx >>> 0)); // 6c82c1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c82c2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c82c7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c82ca: test eax, eax
        if (!R.zf) { pc = 0x6c8316; continue; } // 6c82cc: jne 0x6c8316
        pc = 0x6c82ce; continue;
      case 0x6c82ce:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c82ce: mov eax, dword ptr [esi + 0xf582]
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c82d4: mov ebx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6c82d8: mov eax, dword ptr [eax + 0x69]
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 6c82db: mov ecx, dword ptr [ebx + 0x69]
        R.push((R.eax >>> 0)); // 6c82de: push eax
        R.push((R.ecx >>> 0)); // 6c82df: push ecx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 6c82e0: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c82e5: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c82e8: test eax, eax
        if (!R.zf) { pc = 0x6c872e; continue; } // 6c82ea: jne 0x6c872e
        pc = 0x6c82f0; continue;
      case 0x6c82f0:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c82f0: mov ecx, dword ptr [esi + 0xf582]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6c82f6: mov eax, dword ptr [ecx + 0x69]
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 6c82f9: mov ecx, dword ptr [ebx + 0x69]
        R.push((R.eax >>> 0)); // 6c82fc: push eax
        R.push((R.ecx >>> 0)); // 6c82fd: push ecx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6c82fe: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c8303: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c8306: test eax, eax
        if (R.zf) { pc = 0x6c8316; continue; } // 6c8308: je 0x6c8316
        pc = 0x6c830a; continue;
      case 0x6c830a:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c830a: mov ebx, dword ptr [esp + 0x1c]
        R.ebx = (R.add((R.ebx >>> 0), 0x3e8, 32)) | 0; // 6c830e: add ebx, 0x3e8
        pc = 0x6c831a; continue; // 6c8314: jmp 0x6c831a
      case 0x6c8316:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c8316: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x6c831a; continue;
      case 0x6c831a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c831a: mov al, byte ptr [esp + 0xac]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6c8321: or dl, 0xff
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6c8324: cmp al, 0xff
        R.ecx = (0xfffe7960) | 0; // 6c8326: mov ecx, 0xfffe7960
        if (R.cLE) { pc = 0x6c8598; continue; } // 6c832b: jle 0x6c8598
        pc = 0x6c8331; continue;
      case 0x6c8331:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8331: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0xfffffffa, 32)) | 0; // 6c8334: add eax, -6
        R.sub((R.eax >>> 0), 0x54, 32); // 6c8337: cmp eax, 0x54
        if (!R.cBE) { pc = 0x6c858a; continue; } // 6c833a: ja 0x6c858a
        pc = 0x6c8340; continue;
      case 0x6c8340:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c8340: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6c8788_1u, 0x6c8788, 1, ((R.eax + 0x6c8788) | 0))) & 0xff) << 0)) | 0; // 6c8342: mov dl, byte ptr [eax + 0x6c8788]
        pc = [0x6c8510, 0x6c8544, 0x6c84ec, 0x6c8384, 0x6c8426, 0x6c849f, 0x6c834f, 0x6c83d5, 0x6c8462, 0x6c8579, 0x6c858a][R.edx >>> 0]; continue; // 6c8348: jmp dword ptr [edx*4 + 0x6c875c]
      case 0x6c834f:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c834f: mov eax, dword ptr [esi + 0xf582]
        R.fpush(R.f32(((R.eax + 0xe9) | 0))); // 6c8355: fld dword ptr [eax + 0xe9]
        R.st[0] = R.st[0] * 0.1; // 6c835b: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 1.0; // 6c8361: fadd dword ptr [0x968e70]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 6c8367: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c836b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c836d: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c8370: jne 0x6c858c
        pc = 0x6c8376; continue;
      case 0x6c8376:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8376: mov dl, byte ptr [esp + 0xac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 6c837d: mov ecx, ebx
        pc = 0x6c86e4; continue; // 6c837f: jmp 0x6c86e4
      case 0x6c8384:
        R.edx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c8384: mov edx, dword ptr [esi + 0xf582]
        R.fpush(21.0); // 6c838a: fld dword ptr [0x96d3e0]
        R.st[0] = R.st[0] - R.f32(((R.edx + 0xd9) | 0)); // 6c8390: fsub dword ptr [edx + 0xd9]
        R.st[0] = R.st[0] * 0.16666666666666666; // 6c8396: fmul qword ptr [0x96a7a8]
        R.st[0] = 5.0 - R.st[0]; // 6c839c: fsubr dword ptr [0x968990]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 6c83a2: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c83a6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c83a8: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c83ab: jne 0x6c858c
        pc = 0x6c83b1; continue;
      case 0x6c83b1:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c83b1: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 4.0); R.fpop(); // 6c83b5: fcomp dword ptr [0x96d228]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c83bb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c83bd: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c83c0: jne 0x6c858c
        pc = 0x6c83c6; continue;
      case 0x6c83c6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c83c6: mov dl, byte ptr [esp + 0xac]
        R.ecx = (((R.edi + R.ebx) | 0)) | 0; // 6c83cd: lea ecx, [edi + ebx]
        pc = 0x6c86e4; continue; // 6c83d0: jmp 0x6c86e4
      case 0x6c83d5:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c83d5: mov eax, dword ptr [esi + 0xf582]
        R.fpush(21.0); // 6c83db: fld dword ptr [0x96d3e0]
        R.st[0] = R.st[0] - R.f32(((R.eax + 0xd9) | 0)); // 6c83e1: fsub dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.16666666666666666; // 6c83e7: fmul qword ptr [0x96a7a8]
        R.st[0] = 5.0 - R.st[0]; // 6c83ed: fsubr dword ptr [0x968990]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 6c83f3: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c83f7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c83f9: test ah, 1
        if (!R.zf) { pc = 0x6c8501; continue; } // 6c83fc: jne 0x6c8501
        pc = 0x6c8402; continue;
      case 0x6c8402:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8402: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 4.0); R.fpop(); // 6c8406: fcomp dword ptr [0x96d228]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c840c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c840e: test ah, 1
        if (!R.zf) { pc = 0x6c8501; continue; } // 6c8411: jne 0x6c8501
        pc = 0x6c8417; continue;
      case 0x6c8417:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8417: mov dl, byte ptr [esp + 0xac]
        R.ecx = (((R.edi + R.ebx) | 0)) | 0; // 6c841e: lea ecx, [edi + ebx]
        pc = 0x6c86e4; continue; // 6c8421: jmp 0x6c86e4
      case 0x6c8426:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8426: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c842a: fcomp dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8430: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8432: test ah, 0x41
        if (R.zf) { pc = 0x6c858c; continue; } // 6c8435: je 0x6c858c
        pc = 0x6c843b; continue;
      case 0x6c843b:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c843b: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.5); R.fpop(); // 6c843f: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8445: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8447: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c844a: jne 0x6c858c
        pc = 0x6c8450; continue;
      case 0x6c8450:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c8450: mov ecx, dword ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8454: mov dl, byte ptr [esp + 0xac]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c845b: add ecx, ebx
        pc = 0x6c86e4; continue; // 6c845d: jmp 0x6c86e4
      case 0x6c8462:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8462: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 4.0); R.fpop(); // 6c8466: fcomp dword ptr [0x96d228]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c846c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c846e: test ah, 0x41
        if (R.zf) { pc = 0x6c858c; continue; } // 6c8471: je 0x6c858c
        pc = 0x6c8477; continue;
      case 0x6c8477:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8477: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c847b: fcomp dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8481: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8483: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c8486: jne 0x6c858c
        pc = 0x6c848c; continue;
      case 0x6c848c:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c848c: mov edx, dword ptr [esp + 0x38]
        R.ecx = (((R.edx + R.ebx) | 0)) | 0; // 6c8490: lea ecx, [edx + ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8493: mov dl, byte ptr [esp + 0xac]
        pc = 0x6c86e4; continue; // 6c849a: jmp 0x6c86e4
      case 0x6c849f:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c849f: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 5.5); R.fpop(); // 6c84a3: fcomp qword ptr [0x96d298]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c84a9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c84ab: test ah, 0x41
        if (R.zf) { pc = 0x6c8501; continue; } // 6c84ae: je 0x6c8501
        pc = 0x6c84b0; continue;
      case 0x6c84b0:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c84b0: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c84b4: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c84ba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c84bc: test ah, 1
        if (!R.zf) { pc = 0x6c8501; continue; } // 6c84bf: jne 0x6c8501
        pc = 0x6c84c1; continue;
      case 0x6c84c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c84c1: mov al, byte ptr [esp + 0x40]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c84c5: cmp al, 1
        if (R.cLE) { pc = 0x6c8501; continue; } // 6c84c7: jle 0x6c8501
        pc = 0x6c84c9; continue;
      case 0x6c84c9:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6c84c9: cmp al, 7
        if (!R.cL) { pc = 0x6c8501; continue; } // 6c84cb: jge 0x6c8501
        pc = 0x6c84cd; continue;
      case 0x6c84cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c84cd: mov al, byte ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6c84d1: cmp al, 3
        if (R.cL) { pc = 0x6c84d9; continue; } // 6c84d3: jl 0x6c84d9
        pc = 0x6c84d5; continue;
      case 0x6c84d5:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6c84d5: cmp al, 8
        if (R.cLE) { pc = 0x6c8501; continue; } // 6c84d7: jle 0x6c8501
        pc = 0x6c84d9; continue;
      case 0x6c84d9:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c84d9: mov eax, dword ptr [esp + 0x38]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c84dd: mov dl, byte ptr [esp + 0xac]
        R.ecx = (((R.eax + R.ebx) | 0)) | 0; // 6c84e4: lea ecx, [eax + ebx]
        pc = 0x6c86e4; continue; // 6c84e7: jmp 0x6c86e4
      case 0x6c84ec:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c84ec: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c84f0: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c84f6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c84f8: test ah, 0x41
        if (R.zf) { pc = 0x6c858c; continue; } // 6c84fb: je 0x6c858c
        pc = 0x6c8501; continue;
      case 0x6c8501:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8501: mov dl, byte ptr [esp + 0xac]
        R.ecx = (((R.ebx + R.ebp) | 0)) | 0; // 6c8508: lea ecx, [ebx + ebp]
        pc = 0x6c86e4; continue; // 6c850b: jmp 0x6c86e4
      case 0x6c8510:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8510: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c8514: fcomp dword ptr [0x968990]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c851a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c851c: test ah, 0x41
        if (R.zf) { pc = 0x6c858c; continue; } // 6c851f: je 0x6c858c
        pc = 0x6c8521; continue;
      case 0x6c8521:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8521: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6c8525: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c852b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c852d: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c8530: jne 0x6c858c
        pc = 0x6c8532; continue;
      case 0x6c8532:
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6c8532: mov ecx, dword ptr [esp + 0x4c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8536: mov dl, byte ptr [esp + 0xac]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c853d: add ecx, ebx
        pc = 0x6c86e4; continue; // 6c853f: jmp 0x6c86e4
      case 0x6c8544:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8544: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c8548: fcomp dword ptr [0x968990]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c854e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8550: test ah, 0x41
        if (R.zf) { pc = 0x6c858c; continue; } // 6c8553: je 0x6c858c
        pc = 0x6c8555; continue;
      case 0x6c8555:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8555: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6c8559: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c855f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8561: test ah, 1
        if (!R.zf) { pc = 0x6c858c; continue; } // 6c8564: jne 0x6c858c
        pc = 0x6c8566; continue;
      case 0x6c8566:
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6c8566: mov edx, dword ptr [esp + 0x50]
        R.ecx = (((R.edx + R.ebx) | 0)) | 0; // 6c856a: lea ecx, [edx + ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c856d: mov dl, byte ptr [esp + 0xac]
        pc = 0x6c86e4; continue; // 6c8574: jmp 0x6c86e4
      case 0x6c8579:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8579: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c857d: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8583: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8585: test ah, 0x41
        if (R.zf) { pc = 0x6c858c; continue; } // 6c8588: je 0x6c858c
        pc = 0x6c858a; continue;
      case 0x6c858a:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6c858a: mov ecx, ebx
        pc = 0x6c858c; continue;
      case 0x6c858c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c858c: mov dl, byte ptr [esp + 0xac]
        pc = 0x6c86e4; continue; // 6c8593: jmp 0x6c86e4
      case 0x6c8598:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8598: mov al, byte ptr [esi + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6c859e: cmp al, 4
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c85a0: mov byte ptr [esp + 0x11], al
        if (!R.zf) { pc = 0x6c85c4; continue; } // 6c85a4: jne 0x6c85c4
        pc = 0x6c85a6; continue;
      case 0x6c85a6:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c85a6: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c85aa: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c85b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c85b2: test ah, 0x41
        if (R.zf) { pc = 0x6c872e; continue; } // 6c85b5: je 0x6c872e
        pc = 0x6c85bb; continue;
      case 0x6c85bb:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6c85bb: mov ecx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((0x3d) & 0xff) << 0)) | 0; // 6c85bd: mov dl, 0x3d
        pc = 0x6c86e9; continue; // 6c85bf: jmp 0x6c86e9
      case 0x6c85c4:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c85c4: mov eax, dword ptr [esi + 0xf582]
        R.fpush(21.0); // 6c85ca: fld dword ptr [0x96d3e0]
        R.st[0] = R.st[0] - R.f32(((R.eax + 0xd9) | 0)); // 6c85d0: fsub dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.16666666666666666; // 6c85d6: fmul qword ptr [0x96a7a8]
        R.st[0] = 5.0 - R.st[0]; // 6c85dc: fsubr dword ptr [0x968990]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 6c85e2: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c85e6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c85e8: test ah, 1
        if (!R.zf) { pc = 0x6c8602; continue; } // 6c85eb: jne 0x6c8602
        pc = 0x6c85ed; continue;
      case 0x6c85ed:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c85ed: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 4.0); R.fpop(); // 6c85f1: fcomp dword ptr [0x96d228]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c85f7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c85f9: test ah, 1
        if (!R.zf) { pc = 0x6c8602; continue; } // 6c85fc: jne 0x6c8602
        pc = 0x6c85fe; continue;
      case 0x6c85fe:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c85fe: mov ecx, edi
        R.edx = ((R.edx & 0xffffff00) | (((0x1e) & 0xff) << 0)) | 0; // 6c8600: mov dl, 0x1e
        pc = 0x6c8602; continue;
      case 0x6c8602:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8602: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8606: test al, al
        if (R.zf) { pc = 0x6c8666; continue; } // 6c8608: je 0x6c8666
        pc = 0x6c860a; continue;
      case 0x6c860a:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c860a: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c860e: fcomp dword ptr [0x968990]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8614: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8616: test ah, 0x41
        if (R.zf) { pc = 0x6c8638; continue; } // 6c8619: je 0x6c8638
        pc = 0x6c861b; continue;
      case 0x6c861b:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c861b: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6c861f: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8625: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8627: test ah, 1
        if (!R.zf) { pc = 0x6c8638; continue; } // 6c862a: jne 0x6c8638
        pc = 0x6c862c; continue;
      case 0x6c862c:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6c862c: mov eax, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c8630: cmp eax, ecx
        if (R.cLE) { pc = 0x6c8638; continue; } // 6c8632: jle 0x6c8638
        pc = 0x6c8634; continue;
      case 0x6c8634:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c8634: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 6c8636: mov dl, 8
        pc = 0x6c8638; continue;
      case 0x6c8638:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8638: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c863c: fcomp dword ptr [0x968990]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8642: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8644: test ah, 0x41
        if (R.zf) { pc = 0x6c8666; continue; } // 6c8647: je 0x6c8666
        pc = 0x6c8649; continue;
      case 0x6c8649:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8649: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6c864d: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8653: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8655: test ah, 1
        if (!R.zf) { pc = 0x6c8666; continue; } // 6c8658: jne 0x6c8666
        pc = 0x6c865a; continue;
      case 0x6c865a:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6c865a: mov eax, dword ptr [esp + 0x50]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c865e: cmp eax, ecx
        if (R.cLE) { pc = 0x6c8666; continue; } // 6c8660: jle 0x6c8666
        pc = 0x6c8662; continue;
      case 0x6c8662:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c8662: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 6c8664: mov dl, 7
        pc = 0x6c8666; continue;
      case 0x6c8666:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8666: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c866a: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8670: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8672: test ah, 0x41
        if (R.zf) { pc = 0x6c8686; continue; } // 6c8675: je 0x6c8686
        pc = 0x6c8677; continue;
      case 0x6c8677:
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 6c8677: cmp ebp, ecx
        if (R.cLE) { pc = 0x6c8686; continue; } // 6c8679: jle 0x6c8686
        pc = 0x6c867b; continue;
      case 0x6c867b:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x3, 8); // 6c867b: cmp byte ptr [esp + 0x11], 3
        if (!R.cL) { pc = 0x6c8686; continue; } // 6c8680: jge 0x6c8686
        pc = 0x6c8682; continue;
      case 0x6c8682:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8682: mov ecx, ebp
        R.edx = ((R.edx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6c8684: mov dl, 0xb
        pc = 0x6c8686; continue;
      case 0x6c8686:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8686: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 4.0); R.fpop(); // 6c868a: fcomp dword ptr [0x96d228]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8690: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8692: test ah, 0x41
        if (R.zf) { pc = 0x6c86b4; continue; } // 6c8695: je 0x6c86b4
        pc = 0x6c8697; continue;
      case 0x6c8697:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c8697: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c869b: fcomp dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c86a1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c86a3: test ah, 1
        if (!R.zf) { pc = 0x6c86b4; continue; } // 6c86a6: jne 0x6c86b4
        pc = 0x6c86a8; continue;
      case 0x6c86a8:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c86a8: mov eax, dword ptr [esp + 0x38]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c86ac: cmp eax, ecx
        if (R.cLE) { pc = 0x6c86b4; continue; } // 6c86ae: jle 0x6c86b4
        pc = 0x6c86b0; continue;
      case 0x6c86b0:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c86b0: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((0x3c) & 0xff) << 0)) | 0; // 6c86b2: mov dl, 0x3c
        pc = 0x6c86b4; continue;
      case 0x6c86b4:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c86b4: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6c86b8: fcomp dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c86be: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c86c0: test ah, 0x41
        if (R.zf) { pc = 0x6c86e2; continue; } // 6c86c3: je 0x6c86e2
        pc = 0x6c86c5; continue;
      case 0x6c86c5:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c86c5: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.5); R.fpop(); // 6c86c9: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c86cf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c86d1: test ah, 1
        if (!R.zf) { pc = 0x6c86e2; continue; } // 6c86d4: jne 0x6c86e2
        pc = 0x6c86d6; continue;
      case 0x6c86d6:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c86d6: mov eax, dword ptr [esp + 0x44]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c86da: cmp eax, ecx
        if (R.cLE) { pc = 0x6c86e2; continue; } // 6c86dc: jle 0x6c86e2
        pc = 0x6c86de; continue;
      case 0x6c86de:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c86de: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((0x1f) & 0xff) << 0)) | 0; // 6c86e0: mov dl, 0x1f
        pc = 0x6c86e2; continue;
      case 0x6c86e2:
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c86e2: add ecx, ebx
        pc = 0x6c86e4; continue;
      case 0x6c86e4:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6c86e4: cmp dl, 0xff
        if (R.cLE) { pc = 0x6c872e; continue; } // 6c86e7: jle 0x6c872e
        pc = 0x6c86e9; continue;
      case 0x6c86e9:
        R.eax = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 6c86e9: mov eax, dword ptr [esp + 0xa8]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 6c86f0: cmp ecx, dword ptr [eax]
        if (R.cLE) { pc = 0x6c872e; continue; } // 6c86f2: jle 0x6c872e
        pc = 0x6c86f4; continue;
      case 0x6c86f4:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6c86f4: mov dword ptr [eax], ecx
        R.ecx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 6c86f6: mov ecx, dword ptr [esp + 0x98]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c86fd: mov al, byte ptr [esp + 0x13]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8701: mov edi, dword ptr [esp + 0x28]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c8705: mov byte ptr [ecx], dl
        R.edx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 6c8707: mov edx, dword ptr [esp + 0x9c]
        R.ecx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 6c870e: mov ecx, dword ptr [esp + 0xa0]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 6c8715: mov dword ptr [esp + 0x6c], edi
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c8719: mov byte ptr [edx], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c871b: mov dl, byte ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 6c871f: mov eax, dword ptr [esp + 0xa4]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c8726: mov byte ptr [ecx], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8728: mov cl, byte ptr [esp + 0x2c]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c872c: mov byte ptr [eax], cl
        pc = 0x6c872e; continue;
      case 0x6c872e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c872e: mov al, byte ptr [esp + 0x19]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8732: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c8736: inc al
        R.edx = (R.add((R.edx >>> 0), 0x1be, 32)) | 0; // 6c8738: add edx, 0x1be
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6c873e: cmp al, 0x14
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c8740: mov byte ptr [esp + 0x19], al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6c8744: mov dword ptr [esp + 0x28], edx
        if (R.cL) { pc = 0x6c6c7e; continue; } // 6c8748: jl 0x6c6c7e
        pc = 0x6c874e; continue;
      case 0x6c874e:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6c874e: mov eax, dword ptr [esp + 0x6c]
        R.ebp = (R.pop()) | 0; // 6c8752: pop ebp
        R.ebx = (R.pop()) | 0; // 6c8753: pop ebx
        R.edi = (R.pop()) | 0; // 6c8754: pop edi
        R.esi = (R.pop()) | 0; // 6c8755: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x7c, 32)) | 0; // 6c8756: add esp, 0x7c
        return R.ret(8); // 6c8759: ret 0x20
      default: throw new Error(`f_6c6a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
