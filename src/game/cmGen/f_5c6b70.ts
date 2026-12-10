// 0x5c6b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 54a110=0t, 54c5b0=2tc, 54c8e0=2tc, 5acbe0=9tc, 5e8290=9, 669340=1, 68d020=0t, 68d040=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6b70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c6b70:
        R.push(0xffffffff); // 5c6b70: push -1
        R.push(0x95a131); // 5c6b72: push 0x95a131
        R.eax = (0) | 0; // 5c6b77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c6b7d: push eax
        /* fs */ // 5c6b7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x230, 32)) | 0; // 5c6b85: sub esp, 0x230
        R.push((R.ebx >>> 0)); // 5c6b8b: push ebx
        R.push((R.esi >>> 0)); // 5c6b8c: push esi
        R.push((R.edi >>> 0)); // 5c6b8d: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c6b8e: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c6b92: call 0x54a110
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5c6b97: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x244) | 0) >>> 0, 0x0); // 5c6b9b: mov dword ptr [esp + 0x244], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c6ba6: call 0x54a110
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c6bab: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x244) | 0) >>> 0, 0x1); // 5c6baf: mov byte ptr [esp + 0x244], 1
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c6bb7: call 0x68d020
        R.edi = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5c6bbc: mov edi, dword ptr [esp + 0x250]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c6bc3: mov bl, 2
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5c6bc5: test edi, edi
        R.m.w8(((R.esp + 0x244) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c6bc7: mov byte ptr [esp + 0x244], bl
        if (R.zf) { pc = 0x5c6d4e; continue; } // 5c6bce: je 0x5c6d4e
        pc = 0x5c6bd4; continue;
      case 0x5c6bd4:
        R.esi = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 5c6bd4: mov esi, dword ptr [esp + 0x24c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c6bdb: test esi, esi
        if (R.zf) { pc = 0x5c6d4e; continue; } // 5c6bdd: je 0x5c6d4e
        pc = 0x5c6be3; continue;
      case 0x5c6be3:
        R.eax = (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c6be3: movsx eax, byte ptr [esp + 0x254]
        R.sub((R.eax >>> 0), 0xb, 32); // 5c6beb: cmp eax, 0xb
        if (!R.cBE) { pc = 0x5c6bfb; continue; } // 5c6bee: ja 0x5c6bfb
        pc = 0x5c6bf0; continue;
      case 0x5c6bf0:
        pc = [0x5c6c5e, 0x5c6c60, 0x5c6bf7, 0x5c6c5e, 0x5c6c5e, 0x5c6bfb, 0x5c6bfb, 0x5c6bfb, 0x5c6bfb, 0x5c6bfb, 0x5c6c60, 0x5c6c5e][R.eax >>> 0]; continue; // 5c6bf0: jmp dword ptr [eax*4 + 0x5c6dc8]
      case 0x5c6bf7:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c6bf7: mov bl, 3
        pc = 0x5c6c60; continue; // 5c6bf9: jmp 0x5c6c60
      case 0x5c6bfb:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5c6bfb: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 5c6bff: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 5c6c06: push eax
        R.push((R.ecx >>> 0)); // 5c6c07: push ecx
        R.push(0x0); // 5c6c08: push 0
        R.push(0x0); // 5c6c0a: push 0
        R.push(0x9cd0a0); // 5c6c0c: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c6c11: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c6c16: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5c6c19: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 5c6c1d: lea eax, [esp + 0x13c]
        R.push(0xf18); // 5c6c24: push 0xf18
        R.push((R.edx >>> 0)); // 5c6c29: push edx
        R.push((R.eax >>> 0)); // 5c6c2a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c6c2b: call 0x90d130
        R.push((R.eax >>> 0)); // 5c6c30: push eax
        R.push(0x9870e8); // 5c6c31: push 0x9870e8
        R.push(0xae24d0); // 5c6c36: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c6c3b: call 0x944c9f
        R.push(0x0); // 5c6c40: push 0
        R.push(0xae24d0); // 5c6c42: push 0xae24d0
        R.push(0x9870e0); // 5c6c47: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c6c4c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c6c51: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c6c54: mov dword ptr [0xb67a34], 0
        pc = 0x5c6c5e; continue;
      case 0x5c6c5e:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c6c5e: mov bl, 1
        pc = 0x5c6c60; continue;
      case 0x5c6c60:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c6c60: lea ecx, [esp + 0xc]
        R.push(0x1); // 5c6c64: push 1
        R.push((R.ecx >>> 0)); // 5c6c66: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c6c67: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c6c69: call 0x54c8e0
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5c6c6e: lea edx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 5c6c72: push eax
        R.push((R.edx >>> 0)); // 5c6c73: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5c6c74: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c6c78: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c6c7d: movsx ax, bl
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c6c81: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 5c6c85: push eax
        R.push((R.ecx >>> 0)); // 5c6c86: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c6c87: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c6c89: call 0x54c5b0
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5c6c8e: lea edx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5c6c92: push eax
        R.push((R.edx >>> 0)); // 5c6c93: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c6c94: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c6c98: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6c9d: mov al, byte ptr [esp + 0x254]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5c6ca4: test al, al
        if (R.zf) { pc = 0x5c6d7b; continue; } // 5c6ca6: je 0x5c6d7b
        pc = 0x5c6cac; continue;
      case 0x5c6cac:
        R.push((R.edi >>> 0)); // 5c6cac: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5c6cad: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c6cb2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6cb5: test eax, eax
        if (!R.zf) { pc = 0x5c6d7b; continue; } // 5c6cb7: jne 0x5c6d7b
        pc = 0x5c6cbd; continue;
      case 0x5c6cbd:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5c6cbd: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6cc0: test eax, eax
        if (R.zf) { pc = 0x5c6d7b; continue; } // 5c6cc2: je 0x5c6d7b
        pc = 0x5c6cc8; continue;
      case 0x5c6cc8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6cc8: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5c6cce: test cl, cl
        if (R.zf) { pc = 0x5c6d7b; continue; } // 5c6cd0: je 0x5c6d7b
        pc = 0x5c6cd6; continue;
      case 0x5c6cd6:
        R.push((R.eax >>> 0)); // 5c6cd6: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 5c6cd7: call 0x669340
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c6cdc: movsx eax, al
        R.esi = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 5c6cdf: mov esi, dword ptr [esp + 0x22]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c6ce3: add esp, 4
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5c6ce6: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5c6ce9: shl eax, 3
        R.ecx = (R.m.u32(((R.eax + 0xb63d8a) | 0) >>> 0)) | 0; // 5c6cec: mov ecx, dword ptr [eax + 0xb63d8a]
        R.edx = (R.m.u32(((R.eax + 0xb63d8e) | 0) >>> 0)) | 0; // 5c6cf2: mov edx, dword ptr [eax + 0xb63d8e]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5c6cf8: mov dword ptr [esp + 0xc], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5c6cfc: mov dword ptr [esp + 0x10], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6d00: mov dx, word ptr [esp + 0xe]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c6d05: cmp dx, si
        if (R.cf) { pc = 0x5c6d1c; continue; } // 5c6d08: jb 0x5c6d1c
        pc = 0x5c6d0a; continue;
      case 0x5c6d0a:
        if (!R.cBE) { pc = 0x5c6d7f; continue; } // 5c6d0a: ja 0x5c6d7f
        pc = 0x5c6d0c; continue;
      case 0x5c6d0c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c6d0c: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 5c6d0e: cmp cx, word ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c6d13: setl dl
        R.ecx = ((R.edx >>> 0)) | 0; // 5c6d16: mov ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c6d18: test ecx, ecx
        if (R.zf) { pc = 0x5c6d7f; continue; } // 5c6d1a: je 0x5c6d7f
        pc = 0x5c6d1c; continue;
      case 0x5c6d1c:
        R.ecx = (R.m.u32(((R.eax + 0xb63d99) | 0) >>> 0)) | 0; // 5c6d1c: mov ecx, dword ptr [eax + 0xb63d99]
        R.eax = (R.m.u32(((R.eax + 0xb63d9d) | 0) >>> 0)) | 0; // 5c6d22: mov eax, dword ptr [eax + 0xb63d9d]
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5c6d28: mov edx, dword ptr [esp + 0x16]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5c6d2c: mov dword ptr [esp + 0xc], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5c6d30: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6d34: mov ax, word ptr [esp + 0xe]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5c6d39: cmp ax, dx
        if (!R.cBE) { pc = 0x5c6d4e; continue; } // 5c6d3c: ja 0x5c6d4e
        pc = 0x5c6d3e; continue;
      case 0x5c6d3e:
        if (R.cf) { pc = 0x5c6d7f; continue; } // 5c6d3e: jb 0x5c6d7f
        pc = 0x5c6d40; continue;
      case 0x5c6d40:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6d40: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 5c6d42: cmp cx, word ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c6d47: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6d4a: test eax, eax
        if (R.zf) { pc = 0x5c6d7f; continue; } // 5c6d4c: je 0x5c6d7f
        pc = 0x5c6d4e; continue;
      case 0x5c6d4e:
        R.m.w8(((R.esp + 0x244) | 0) >>> 0, 0x1); // 5c6d4e: mov byte ptr [esp + 0x244], 1
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c6d56: lea ecx, [esp + 0x24]
        pc = 0x5c6d5a; continue;
      case 0x5c6d5a:
        R.call(0x68d040, { n: 143, thisEcx: true, calleeClean: false }); // 5c6d5a: call 0x68d040
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6d5f: xor eax, eax
        pc = 0x5c6d61; continue;
      case 0x5c6d61:
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5c6d61: mov ecx, dword ptr [esp + 0x23c]
        R.edi = (R.pop()) | 0; // 5c6d68: pop edi
        R.esi = (R.pop()) | 0; // 5c6d69: pop esi
        R.ebx = (R.pop()) | 0; // 5c6d6a: pop ebx
        /* fs */ // 5c6d6b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 5c6d72: add esp, 0x23c
        return R.ret(3); // 5c6d78: ret 0xc
      case 0x5c6d7b:
        R.esi = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 5c6d7b: mov esi, dword ptr [esp + 0x1e]
        pc = 0x5c6d7f; continue;
      case 0x5c6d7f:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c6d7f: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c6d81: mov eax, dword ptr [esp + 0x1c]
        R.push(0xffffffff); // 5c6d85: push -1
        R.push(0xfffffffe); // 5c6d87: push -2
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c6d89: lea ecx, [esp + 0x2c]
        R.push(0xffffffff); // 5c6d8d: push -1
        R.push((R.ecx >>> 0)); // 5c6d8f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 5c6d90: mov ecx, dword ptr [esp + 0x26]
        R.push((R.edx >>> 0)); // 5c6d94: push edx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c6d95: mov edx, dword ptr [esp + 0x28]
        R.push((R.esi >>> 0)); // 5c6d99: push esi
        R.push((R.eax >>> 0)); // 5c6d9a: push eax
        R.push((R.ecx >>> 0)); // 5c6d9b: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c6d9c: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 5c6da2: push edx
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5c6da3: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5c6da8: test ax, ax
        R.m.w8(((R.esp + 0x244) | 0) >>> 0, 0x1); // 5c6dab: mov byte ptr [esp + 0x244], 1
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c6db3: lea ecx, [esp + 0x24]
        if (!R.zf) { pc = 0x5c6d5a; continue; } // 5c6db7: jne 0x5c6d5a
        pc = 0x5c6db9; continue;
      case 0x5c6db9:
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c6db9: call 0x68d040
        R.eax = (0x1) | 0; // 5c6dbe: mov eax, 1
        pc = 0x5c6d61; continue; // 5c6dc3: jmp 0x5c6d61
      default: throw new Error(`f_5c6b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
