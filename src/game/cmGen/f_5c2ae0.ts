// 0x5c2ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c770=2tc, 5c5570=1tc, 5c6f00=4tc, 5c75a0=9tc, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c2ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c2ae0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c2ae0:
        R.push(0xffffffff); // 5c2ae0: push -1
        R.push(0x959e10); // 5c2ae2: push 0x959e10
        R.eax = (0) | 0; // 5c2ae7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c2aed: push eax
        /* fs */ // 5c2aee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 5c2af5: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 5c2af8: push ebx
        R.push((R.ebp >>> 0)); // 5c2af9: push ebp
        R.push((R.esi >>> 0)); // 5c2afa: push esi
        R.push((R.edi >>> 0)); // 5c2afb: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c2afc: mov esi, ecx
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5c2afe: lea eax, [esp + 0x28]
        R.push(0x1); // 5c2b02: push 1
        R.push((R.eax >>> 0)); // 5c2b04: push eax
        R.ecx = (0xae2c90) | 0; // 5c2b05: mov ecx, 0xae2c90
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5c2b0a: call 0x54c770
        R.eax = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c2b0f: mov eax, dword ptr [esi + 0x34d8]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5c2b15: mov dword ptr [esp + 0x38], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2b1d: test eax, eax
        if (R.zf) { pc = 0x5c2d1e; continue; } // 5c2b1f: je 0x5c2d1e
        pc = 0x5c2b25; continue;
      case 0x5c2b25:
        R.edx = (R.m.u32(((R.esi + 0x34dc) | 0) >>> 0)) | 0; // 5c2b25: mov edx, dword ptr [esi + 0x34dc]
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c2b2b: mov eax, dword ptr [esi + 0x34e0]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c2b31: cmp edx, eax
        if (!R.cL) { pc = 0x5c2cfb; continue; } // 5c2b33: jge 0x5c2cfb
        pc = 0x5c2b39; continue;
      case 0x5c2b39:
        R.eax = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c2b39: mov eax, dword ptr [esi + 0x34d8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2b3f: mov di, word ptr [esp + 0x2a]
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c2b44: mov ebp, dword ptr [esp + 0x28]
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 5c2b48: lea ecx, [edx + edx*4]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + R.ecx * 4 + 0x2) | 0) >>> 0), 16); // 5c2b4b: cmp di, word ptr [eax + ecx*4 + 2]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 5c2b50: lea eax, [eax + ecx*4]
        if (!R.zf) { pc = 0x5c2cb0; continue; } // 5c2b53: jne 0x5c2cb0
        pc = 0x5c2b59; continue;
      case 0x5c2b59:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c2b59: cmp bp, word ptr [eax]
        if (!R.zf) { pc = 0x5c2cb0; continue; } // 5c2b5c: jne 0x5c2cb0
        pc = 0x5c2b62; continue;
      case 0x5c2b62:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c2b62: mov ecx, dword ptr [eax]
        R.edi = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5c2b64: mov edi, dword ptr [eax + 8]
        R.ebp = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5c2b67: mov ebp, dword ptr [eax + 0xc]
        R.ebx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 5c2b6a: mov ebx, dword ptr [eax + 0x10]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5c2b6d: mov dword ptr [esp + 0x20], ecx
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c2b71: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c2b74: mov dword ptr [esp + 0x24], eax
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5c2b78: cmp edi, -1
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 5c2b7b: mov byte ptr [esp + 0x38], 1
        if (R.zf) { pc = 0x5c2ca2; continue; } // 5c2b80: je 0x5c2ca2
        pc = 0x5c2b86; continue;
      case 0x5c2b86:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 5c2b86: cmp ebx, -1
        if (R.zf) { pc = 0x5c2ca2; continue; } // 5c2b89: je 0x5c2ca2
        pc = 0x5c2b8f; continue;
      case 0x5c2b8f:
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5c2b8f: cmp ebp, -1
        if (R.zf) { pc = 0x5c2ca2; continue; } // 5c2b92: je 0x5c2ca2
        pc = 0x5c2b98; continue;
      case 0x5c2b98:
        R.ecx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 5c2b98: lea ecx, [ebp + ebp*8]
        R.push(0x1); // 5c2b9c: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c2b9e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5c2ba1: add ecx, ebp
        R.push(0x0); // 5c2ba3: push 0
        R.push(0x0); // 5c2ba5: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5c2ba7: lea edx, [esp + 0x1c]
        R.eax = (((R.ebp + R.ecx * 4) | 0)) | 0; // 5c2bab: lea eax, [ebp + ecx*4]
        R.push(0x0); // 5c2baf: push 0
        R.push((R.edx >>> 0)); // 5c2bb1: push edx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c2bb2: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 5c2bb6: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 5c2bba: push ecx
        R.push((R.edx >>> 0)); // 5c2bbb: push edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c2bbc: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5c2bc2: mov dword ptr [esp + 0x38], eax
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5c2bc6: lea ecx, [esp + 0x3c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c2bca: add eax, edx
        R.push((R.ecx >>> 0)); // 5c2bcc: push ecx
        R.push((R.eax >>> 0)); // 5c2bcd: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2bce: mov ecx, esi
        R.call(0x5c75a0, { n: 9, thisEcx: true, calleeClean: true }); // 5c2bd0: call 0x5c75a0
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5c2bd5: cmp al, 1
        if (!R.zf) { pc = 0x5c2c8e; continue; } // 5c2bd7: jne 0x5c2c8e
        pc = 0x5c2bdd; continue;
      case 0x5c2bdd:
        R.eax = (((R.ebx + R.ebx * 8) | 0)) | 0; // 5c2bdd: lea eax, [ebx + ebx*8]
        R.push(0x1); // 5c2be0: push 1
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5c2be2: shl eax, 4
        R.push(0x0); // 5c2be5: push 0
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5c2be7: add eax, ebx
        R.push(0x0); // 5c2be9: push 0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5c2beb: lea ecx, [esp + 0x1c]
        R.push(0x0); // 5c2bef: push 0
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5c2bf1: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 5c2bf5: push ecx
        R.ebx = (((R.ebx + R.eax * 4) | 0)) | 0; // 5c2bf6: lea ebx, [ebx + eax*4]
        R.push((R.edx >>> 0)); // 5c2bf9: push edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c2bfa: mov edx, dword ptr [0xae23b4]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5c2c00: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5c2c04: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 5c2c08: push eax
        R.eax = (((R.ebx + R.edx) | 0)) | 0; // 5c2c09: lea eax, [ebx + edx]
        R.push((R.ecx >>> 0)); // 5c2c0c: push ecx
        R.push((R.eax >>> 0)); // 5c2c0d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2c0e: mov ecx, esi
        R.call(0x5c75a0, { n: 9, thisEcx: true, calleeClean: true }); // 5c2c10: call 0x5c75a0
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5c2c15: cmp al, 1
        if (!R.zf) { pc = 0x5c2c8e; continue; } // 5c2c17: jne 0x5c2c8e
        pc = 0x5c2c19; continue;
      case 0x5c2c19:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5c2c19: cmp edi, ebp
        if (!R.zf) { pc = 0x5c2c4b; continue; } // 5c2c1b: jne 0x5c2c4b
        pc = 0x5c2c1d; continue;
      case 0x5c2c1d:
        R.eax = (R.m.u32(((R.esi + 0x34dc) | 0) >>> 0)) | 0; // 5c2c1d: mov eax, dword ptr [esi + 0x34dc]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c2c23: mov ecx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c2c29: add ebx, ecx
        R.push(0x1); // 5c2c2b: push 1
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5c2c2d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c2c30: mov eax, dword ptr [esi + 0x34d8]
        R.push((R.ebx >>> 0)); // 5c2c36: push ebx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 5c2c37: lea edx, [eax + edx*4]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 5c2c3a: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5c2c3d: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5c2c40: add eax, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c2c42: add ecx, edi
        R.push((R.edx >>> 0)); // 5c2c44: push edx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 5c2c45: lea ecx, [ecx + eax*4]
        R.push((R.ecx >>> 0)); // 5c2c48: push ecx
        pc = 0x5c2c7b; continue; // 5c2c49: jmp 0x5c2c7b
      case 0x5c2c4b:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c2c4b: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c2c51: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x34dc) | 0) >>> 0)) | 0; // 5c2c55: mov eax, dword ptr [esi + 0x34dc]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c2c5b: add edx, ecx
        R.push(0x0); // 5c2c5d: push 0
        R.push((R.edx >>> 0)); // 5c2c5f: push edx
        R.edx = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c2c60: mov edx, dword ptr [esi + 0x34d8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5c2c66: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 5c2c69: lea eax, [edx + eax*4]
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 5c2c6c: lea edx, [edi + edi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c2c6f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c2c72: add edx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c2c74: add ecx, edi
        R.push((R.eax >>> 0)); // 5c2c76: push eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 5c2c77: lea eax, [ecx + edx*4]
        R.push((R.eax >>> 0)); // 5c2c7a: push eax
        pc = 0x5c2c7b; continue;
      case 0x5c2c7b:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2c7b: mov ecx, esi
        R.call(0x5c6f00, { n: 4, thisEcx: true, calleeClean: true }); // 5c2c7d: call 0x5c6f00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2c82: test eax, eax
        if (R.zf) { pc = 0x5c2c8e; continue; } // 5c2c84: je 0x5c2c8e
        pc = 0x5c2c86; continue;
      case 0x5c2c86:
        R.push((R.eax >>> 0)); // 5c2c86: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2c87: mov ecx, esi
        R.call(0x5c5570, { n: 1, thisEcx: true, calleeClean: true }); // 5c2c89: call 0x5c5570
        pc = 0x5c2c8e; continue;
      case 0x5c2c8e:
        R.eax = (R.m.u32(((R.esi + 0x34dc) | 0) >>> 0)) | 0; // 5c2c8e: mov eax, dword ptr [esi + 0x34dc]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5c2c94: mov byte ptr [esp + 0x38], 0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5c2c99: inc eax
        R.m.w32(((R.esi + 0x34dc) | 0) >>> 0, (R.eax >>> 0)); // 5c2c9a: mov dword ptr [esi + 0x34dc], eax
        pc = 0x5c2ce7; continue; // 5c2ca0: jmp 0x5c2ce7
      case 0x5c2ca2:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5c2ca2: inc edx
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5c2ca3: mov byte ptr [esp + 0x38], 0
        R.m.w32(((R.esi + 0x34dc) | 0) >>> 0, (R.edx >>> 0)); // 5c2ca8: mov dword ptr [esi + 0x34dc], edx
        pc = 0x5c2ce7; continue; // 5c2cae: jmp 0x5c2ce7
      case 0x5c2cb0:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2cb0: mov cx, word ptr [eax + 2]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c2cb4: cmp di, cx
        if (R.cf) { pc = 0x5c2d1e; continue; } // 5c2cb7: jb 0x5c2d1e
        pc = 0x5c2cb9; continue;
      case 0x5c2cb9:
        if (!R.cBE) { pc = 0x5c2cc7; continue; } // 5c2cb9: ja 0x5c2cc7
        pc = 0x5c2cbb; continue;
      case 0x5c2cbb:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c2cbb: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c2cbd: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c2cc0: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c2cc3: test ecx, ecx
        if (!R.zf) { pc = 0x5c2d1e; continue; } // 5c2cc5: jne 0x5c2d1e
        pc = 0x5c2cc7; continue;
      case 0x5c2cc7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2cc7: mov cx, word ptr [eax + 2]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c2ccb: cmp di, cx
        if (!R.cBE) { pc = 0x5c2ce0; continue; } // 5c2cce: ja 0x5c2ce0
        pc = 0x5c2cd0; continue;
      case 0x5c2cd0:
        if (R.cf) { pc = 0x5c2ce7; continue; } // 5c2cd0: jb 0x5c2ce7
        pc = 0x5c2cd2; continue;
      case 0x5c2cd2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c2cd2: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c2cd4: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c2cd7: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5c2cda: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2cdc: test eax, eax
        if (R.zf) { pc = 0x5c2ce7; continue; } // 5c2cde: je 0x5c2ce7
        pc = 0x5c2ce0; continue;
      case 0x5c2ce0:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5c2ce0: inc edx
        R.m.w32(((R.esi + 0x34dc) | 0) >>> 0, (R.edx >>> 0)); // 5c2ce1: mov dword ptr [esi + 0x34dc], edx
        pc = 0x5c2ce7; continue;
      case 0x5c2ce7:
        R.edx = (R.m.u32(((R.esi + 0x34dc) | 0) >>> 0)) | 0; // 5c2ce7: mov edx, dword ptr [esi + 0x34dc]
        R.eax = (R.m.u32(((R.esi + 0x34e0) | 0) >>> 0)) | 0; // 5c2ced: mov eax, dword ptr [esi + 0x34e0]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c2cf3: cmp edx, eax
        if (R.cL) { pc = 0x5c2b39; continue; } // 5c2cf5: jl 0x5c2b39
        pc = 0x5c2cfb; continue;
      case 0x5c2cfb:
        R.edx = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c2cfb: mov edx, dword ptr [esi + 0x34d8]
        R.push((R.edx >>> 0)); // 5c2d01: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5c2d02: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c2d07: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c2d0a: xor eax, eax
        R.m.w32(((R.esi + 0x34d8) | 0) >>> 0, (R.eax >>> 0)); // 5c2d0c: mov dword ptr [esi + 0x34d8], eax
        R.m.w32(((R.esi + 0x34e0) | 0) >>> 0, (R.eax >>> 0)); // 5c2d12: mov dword ptr [esi + 0x34e0], eax
        R.m.w32(((R.esi + 0x34e4) | 0) >>> 0, (R.eax >>> 0)); // 5c2d18: mov dword ptr [esi + 0x34e4], eax
        pc = 0x5c2d1e; continue;
      case 0x5c2d1e:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c2d1e: mov ecx, dword ptr [esp + 0x30]
        R.edi = (R.pop()) | 0; // 5c2d22: pop edi
        R.esi = (R.pop()) | 0; // 5c2d23: pop esi
        R.ebp = (R.pop()) | 0; // 5c2d24: pop ebp
        R.ebx = (R.pop()) | 0; // 5c2d25: pop ebx
        /* fs */ // 5c2d26: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 5c2d2d: add esp, 0x2c
        return R.ret(0); // 5c2d30: ret 
      default: throw new Error(`f_5c2ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
