// 0x869aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 549f70=4tc, 54a110=0t, 54cdb0=2tc, 58e340=3tc, 5e8290=9, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_869aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x869aa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x869aa0:
        R.push(0xffffffff); // 869aa0: push -1
        R.push(0x962bc1); // 869aa2: push 0x962bc1
        R.eax = (0) | 0; // 869aa7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 869aad: push eax
        /* fs */ // 869aae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4b4, 32)) | 0; // 869ab5: sub esp, 0x4b4
        R.push((R.ebx >>> 0)); // 869abb: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x4cc) | 0) >>> 0)) | 0; // 869abc: mov ebx, dword ptr [esp + 0x4cc]
        R.push((R.ebp >>> 0)); // 869ac3: push ebp
        R.push((R.edi >>> 0)); // 869ac4: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 869ac5: mov edi, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 869ac7: test ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 869ac9: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x869fe5; continue; } // 869acd: je 0x869fe5
        pc = 0x869ad3; continue;
      case 0x869ad3:
        R.ebp = (R.m.u32(((R.esp + 0x4d0) | 0) >>> 0)) | 0; // 869ad3: mov ebp, dword ptr [esp + 0x4d0]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 869ada: test ebp, ebp
        if (R.zf) { pc = 0x869fe5; continue; } // 869adc: je 0x869fe5
        pc = 0x869ae2; continue;
      case 0x869ae2:
        R.push((R.esi >>> 0)); // 869ae2: push esi
        R.push((R.ebx >>> 0)); // 869ae3: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 869ae4: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 869ae9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869aec: test eax, eax
        if (!R.zf) { pc = 0x869d31; continue; } // 869aee: jne 0x869d31
        pc = 0x869af4; continue;
      case 0x869af4:
        R.push(0x1); // 869af4: push 1
        R.push((R.ebp >>> 0)); // 869af6: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 869af7: mov ecx, edi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 869af9: call 0x86f5b0
        R.esi = ((R.eax >>> 0)) | 0; // 869afe: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 869b00: test esi, esi
        if (R.zf) { pc = 0x869d4f; continue; } // 869b02: je 0x869d4f
        pc = 0x869b08; continue;
      case 0x869b08:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 869b08: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 869b0d: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 869b13: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 869b1a: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 869b1e: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 869b22: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 869b27: cmp cx, dx
        if (!R.cBE) { pc = 0x869cde; continue; } // 869b2a: ja 0x869cde
        pc = 0x869b30; continue;
      case 0x869b30:
        if (R.cf) { pc = 0x869b48; continue; } // 869b30: jb 0x869b48
        pc = 0x869b32; continue;
      case 0x869b32:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 869b32: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 869b34: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 869b3b: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 869b3e: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869b40: test eax, eax
        if (!R.zf) { pc = 0x869cde; continue; } // 869b42: jne 0x869cde
        pc = 0x869b48; continue;
      case 0x869b48:
        R.eax = (R.m.u32(((R.esi + 0x72) | 0) >>> 0)) | 0; // 869b48: mov eax, dword ptr [esi + 0x72]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 869b4b: cmp eax, -1
        if (R.zf) { pc = 0x869c76; continue; } // 869b4e: je 0x869c76
        pc = 0x869b54; continue;
      case 0x869b54:
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 869b54: mov ecx, dword ptr [esi + 0x4a]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 869b57: cmp ecx, -1
        if (R.zf) { pc = 0x869c76; continue; } // 869b5a: je 0x869c76
        pc = 0x869b60; continue;
      case 0x869b60:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 869b60: cmp eax, ecx
        if (!R.zf) { pc = 0x869b9a; continue; } // 869b62: jne 0x869b9a
        pc = 0x869b64; continue;
      case 0x869b64:
        R.eax = (R.m.u32(((R.esi + 0x4e) | 0) >>> 0)) | 0; // 869b64: mov eax, dword ptr [esi + 0x4e]
        R.ecx = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 869b67: mov ecx, dword ptr [esi + 0x52]
        R.edi = (((R.esi + 0x4e) | 0)) | 0; // 869b6a: lea edi, [esi + 0x4e]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 869b6d: mov dword ptr [esp + 0x10], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 869b71: mov dx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 869b76: mov dword ptr [esp + 0x14], ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x78) | 0) >>> 0), 16); // 869b7a: cmp dx, word ptr [esi + 0x78]
        if (!R.zf) { pc = 0x869b9a; continue; } // 869b7e: jne 0x869b9a
        pc = 0x869b80; continue;
      case 0x869b80:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x76) | 0) >>> 0), 16); // 869b80: cmp ax, word ptr [esi + 0x76]
        if (!R.zf) { pc = 0x869b9a; continue; } // 869b84: jne 0x869b9a
        pc = 0x869b86; continue;
      case 0x869b86:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 869b86: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 869b8a: push 0xae2c90
        R.push((R.eax >>> 0)); // 869b8f: push eax
        R.ecx = (((R.esi + 0x7e) | 0)) | 0; // 869b90: lea ecx, [esi + 0x7e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869b93: call 0x417c10
        pc = 0x869c05; continue; // 869b98: jmp 0x869c05
      case 0x869b9a:
        R.ecx = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 869b9a: mov ecx, dword ptr [esi + 0x52]
        R.edx = (R.m.u32(((R.esi + 0x4e) | 0) >>> 0)) | 0; // 869b9d: mov edx, dword ptr [esi + 0x4e]
        R.edi = (((R.esi + 0x4e) | 0)) | 0; // 869ba0: lea edi, [esi + 0x4e]
        R.push((R.ecx >>> 0)); // 869ba3: push ecx
        R.push((R.edx >>> 0)); // 869ba4: push edx
        R.ecx = (0xae2c90) | 0; // 869ba5: mov ecx, 0xae2c90
        R.ebp = (((R.esi + 0x76) | 0)) | 0; // 869baa: lea ebp, [esi + 0x76]
        R.ebx = (((R.esi + 0x7e) | 0)) | 0; // 869bad: lea ebx, [esi + 0x7e]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 869bb0: call 0x54cdb0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869bb5: mov ecx, dword ptr [ebp]
        R.edx = ((R.eax >>> 0)) | 0; // 869bb8: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 869bba: mov eax, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 869bbd: mov dword ptr [esp + 0x10], edx
        R.push((R.eax >>> 0)); // 869bc1: push eax
        R.push((R.ecx >>> 0)); // 869bc2: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 869bc3: mov ecx, ebx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 869bc5: call 0x54cdb0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 869bca: mov edx, dword ptr [esp + 0x10]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 869bce: cmp edx, eax
        if (!R.cL) { pc = 0x869bf7; continue; } // 869bd0: jge 0x869bf7
        pc = 0x869bd2; continue;
      case 0x869bd2:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 869bd2: mov eax, dword ptr [esi + 0x4a]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 869bd5: lea ecx, [esp + 0x10]
        R.push((R.edi >>> 0)); // 869bd9: push edi
        R.push((R.ecx >>> 0)); // 869bda: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 869bdb: mov ecx, ebp
        R.m.w32(((R.esi + 0x72) | 0) >>> 0, (R.eax >>> 0)); // 869bdd: mov dword ptr [esi + 0x72], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869be0: call 0x417c10
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 869be5: lea edx, [esp + 0x10]
        R.push(0xae2c90); // 869be9: push 0xae2c90
        R.push((R.edx >>> 0)); // 869bee: push edx
        R.ecx = (((R.esi + 0x7e) | 0)) | 0; // 869bef: lea ecx, [esi + 0x7e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869bf2: call 0x417c10
        pc = 0x869bf7; continue;
      case 0x869bf7:
        R.ebx = (R.m.u32(((R.esp + 0x4d8) | 0) >>> 0)) | 0; // 869bf7: mov ebx, dword ptr [esp + 0x4d8]
        R.ebp = (R.m.u32(((R.esp + 0x4d4) | 0) >>> 0)) | 0; // 869bfe: mov ebp, dword ptr [esp + 0x4d4]
        pc = 0x869c05; continue;
      case 0x869c05:
        R.ecx = (R.m.u32(((R.esi + 0x5e) | 0) >>> 0)) | 0; // 869c05: mov ecx, dword ptr [esi + 0x5e]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 869c08: or eax, 0xffffffff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 869c0b: cmp ecx, eax
        if (R.zf) { pc = 0x869ca4; continue; } // 869c0d: je 0x869ca4
        pc = 0x869c13; continue;
      case 0x869c13:
        R.sub(R.m.u32(((R.esi + 0x4a) | 0) >>> 0), (R.eax >>> 0), 32); // 869c13: cmp dword ptr [esi + 0x4a], eax
        if (R.zf) { pc = 0x869ca4; continue; } // 869c16: je 0x869ca4
        pc = 0x869c1c; continue;
      case 0x869c1c:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 869c1c: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869c1f: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 869c21: push eax
        R.push((R.ecx >>> 0)); // 869c22: push ecx
        R.ecx = (0xae2c90) | 0; // 869c23: mov ecx, 0xae2c90
        R.ebp = (((R.esi + 0x62) | 0)) | 0; // 869c28: lea ebp, [esi + 0x62]
        R.ebx = (((R.esi + 0x6a) | 0)) | 0; // 869c2b: lea ebx, [esi + 0x6a]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 869c2e: call 0x54cdb0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869c33: mov ecx, dword ptr [ebp]
        R.edx = ((R.eax >>> 0)) | 0; // 869c36: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 869c38: mov eax, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 869c3b: mov dword ptr [esp + 0x10], edx
        R.push((R.eax >>> 0)); // 869c3f: push eax
        R.push((R.ecx >>> 0)); // 869c40: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 869c41: mov ecx, ebx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 869c43: call 0x54cdb0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 869c48: mov edx, dword ptr [esp + 0x10]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 869c4c: cmp edx, eax
        if (R.cLE) { pc = 0x869ccc; continue; } // 869c4e: jle 0x869ccc
        pc = 0x869c50; continue;
      case 0x869c50:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 869c50: mov eax, dword ptr [esi + 0x4a]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 869c53: lea ecx, [esp + 0x10]
        R.push((R.edi >>> 0)); // 869c57: push edi
        R.push((R.ecx >>> 0)); // 869c58: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 869c59: mov ecx, ebp
        R.m.w32(((R.esi + 0x5e) | 0) >>> 0, (R.eax >>> 0)); // 869c5b: mov dword ptr [esi + 0x5e], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869c5e: call 0x417c10
        R.edx = (((R.esi + 0x56) | 0)) | 0; // 869c63: lea edx, [esi + 0x56]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 869c66: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 869c6a: push edx
        R.push((R.eax >>> 0)); // 869c6b: push eax
        R.ecx = (((R.esi + 0x6a) | 0)) | 0; // 869c6c: lea ecx, [esi + 0x6a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869c6f: call 0x417c10
        pc = 0x869ccc; continue; // 869c74: jmp 0x869ccc
      case 0x869c76:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 869c76: mov eax, dword ptr [esi + 0x4a]
        R.edi = (((R.esi + 0x4e) | 0)) | 0; // 869c79: lea edi, [esi + 0x4e]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 869c7c: lea ecx, [esp + 0x10]
        R.push((R.edi >>> 0)); // 869c80: push edi
        R.push((R.ecx >>> 0)); // 869c81: push ecx
        R.ecx = (((R.esi + 0x76) | 0)) | 0; // 869c82: lea ecx, [esi + 0x76]
        R.m.w32(((R.esi + 0x72) | 0) >>> 0, (R.eax >>> 0)); // 869c85: mov dword ptr [esi + 0x72], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869c88: call 0x417c10
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 869c8d: lea edx, [esp + 0x10]
        R.push(0xae2c90); // 869c91: push 0xae2c90
        R.push((R.edx >>> 0)); // 869c96: push edx
        R.ecx = (((R.esi + 0x7e) | 0)) | 0; // 869c97: lea ecx, [esi + 0x7e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869c9a: call 0x417c10
        pc = 0x869c05; continue; // 869c9f: jmp 0x869c05
      case 0x869ca4:
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 869ca4: mov ecx, dword ptr [esi + 0x4a]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 869ca7: lea edx, [esp + 0x10]
        R.m.w32(((R.esi + 0x5e) | 0) >>> 0, (R.ecx >>> 0)); // 869cab: mov dword ptr [esi + 0x5e], ecx
        R.push((R.edi >>> 0)); // 869cae: push edi
        R.push((R.edx >>> 0)); // 869caf: push edx
        R.ecx = (((R.esi + 0x62) | 0)) | 0; // 869cb0: lea ecx, [esi + 0x62]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869cb3: call 0x417c10
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 869cb8: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 869cbc: push 0xae2c90
        R.push((R.eax >>> 0)); // 869cc1: push eax
        R.ecx = (((R.esi + 0x6a) | 0)) | 0; // 869cc2: lea ecx, [esi + 0x6a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869cc5: call 0x417c10
        pc = 0x869cda; continue; // 869cca: jmp 0x869cda
      case 0x869ccc:
        R.ebp = (R.m.u32(((R.esp + 0x4d4) | 0) >>> 0)) | 0; // 869ccc: mov ebp, dword ptr [esp + 0x4d4]
        R.ebx = (R.m.u32(((R.esp + 0x4d8) | 0) >>> 0)) | 0; // 869cd3: mov ebx, dword ptr [esp + 0x4d8]
        pc = 0x869cda; continue;
      case 0x869cda:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 869cda: mov edi, dword ptr [esp + 0x18]
        pc = 0x869cde; continue;
      case 0x869cde:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4dc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 869cde: mov al, byte ptr [esp + 0x4dc]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, 0xffffffff); // 869ce5: mov dword ptr [esi + 0x4a], 0xffffffff
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 869cec: cmp al, 1
        if (!R.zf) { pc = 0x869d4f; continue; } // 869cee: jne 0x869d4f
        pc = 0x869cf0; continue;
      case 0x869cf0:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 869cf0: mov ecx, dword ptr [ebx]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 869cf2: lea edx, [esp + 0x10]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 869cf6: mov dword ptr [esi + 0x4a], ecx
        R.push(0xae2c90); // 869cf9: push 0xae2c90
        R.push((R.edx >>> 0)); // 869cfe: push edx
        R.ecx = (((R.esi + 0x4e) | 0)) | 0; // 869cff: lea ecx, [esi + 0x4e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869d02: call 0x417c10
        R.push(0xffffffff); // 869d07: push -1
        R.push(0x7b7); // 869d09: push 0x7b7
        R.push(0xb); // 869d0e: push 0xb
        R.push(0xd); // 869d10: push 0xd
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 869d12: lea ecx, [esp + 0x20]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 869d16: call 0x549f70
        R.push((R.eax >>> 0)); // 869d1b: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 869d1c: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 869d20: push eax
        R.ecx = (((R.esi + 0x56) | 0)) | 0; // 869d21: lea ecx, [esi + 0x56]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869d24: call 0x417c10
        R.m.w8(((R.esi + 0xb4) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xb4) | 0) >>> 0), 1, 8)); // 869d29: inc byte ptr [esi + 0xb4]
        pc = 0x869d4f; continue; // 869d2f: jmp 0x869d4f
      case 0x869d31:
        R.sub(R.m.u8(((R.esp + 0x4dc) | 0) >>> 0), 0x1, 8); // 869d31: cmp byte ptr [esp + 0x4dc], 1
        if (!R.zf) { pc = 0x869d4f; continue; } // 869d39: jne 0x869d4f
        pc = 0x869d3b; continue;
      case 0x869d3b:
        R.push(0x1); // 869d3b: push 1
        R.push((R.ebp >>> 0)); // 869d3d: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 869d3e: mov ecx, edi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 869d40: call 0x86f5b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869d45: test eax, eax
        if (R.zf) { pc = 0x869d4f; continue; } // 869d47: je 0x869d4f
        pc = 0x869d49; continue;
      case 0x869d49:
        R.m.w8(((R.eax + 0xb5) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0xb5) | 0) >>> 0), 1, 8)); // 869d49: inc byte ptr [eax + 0xb5]
        pc = 0x869d4f; continue;
      case 0x869d4f:
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 869d4f: lea ecx, [esp + 0x8c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 869d56: call 0x54a110
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 869d5b: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 869d5f: push 0xae2c90
        R.push((R.ecx >>> 0)); // 869d64: push ecx
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 869d65: lea ecx, [esp + 0x94]
        R.m.w32(((R.esp + 0x4d4) | 0) >>> 0, 0x0); // 869d6c: mov dword ptr [esp + 0x4d4], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869d77: call 0x417c10
        R.esi = (((R.m.u8(((R.esp + 0x4dc) | 0) >>> 0)) << 24 >> 24)) | 0; // 869d7c: movsx esi, byte ptr [esp + 0x4dc]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 869d84: mov edx, dword ptr [ebx]
        R.eax = (((R.esp + 0x8c) | 0)) | 0; // 869d86: lea eax, [esp + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869d8d: test eax, eax
        R.m.w8(((R.esp + 0x98) | 0) >>> 0, 0x96); // 869d8f: mov byte ptr [esp + 0x98], 0x96
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.edx >>> 0)); // 869d97: mov dword ptr [esp + 0x94], edx
        R.m.w32(((R.esp + 0x99) | 0) >>> 0, (R.esi >>> 0)); // 869d9e: mov dword ptr [esp + 0x99], esi
        if (R.zf) { pc = 0x869dc6; continue; } // 869da5: je 0x869dc6
        pc = 0x869da7; continue;
      case 0x869da7:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869da7: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 869daa: mov edx, dword ptr [edi + 0xc]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 869dad: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 869db0: lea ecx, [esp + 0x8c]
        R.push((R.ecx >>> 0)); // 869db7: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869db8: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869dba: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 869dbd: push edx
        R.push((R.eax >>> 0)); // 869dbe: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 869dbf: call 0x58e340
        pc = 0x869e2f; continue; // 869dc4: jmp 0x869e2f
      case 0x869dc6:
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 869dc6: lea eax, [esp + 0x1c4]
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 869dcd: lea ecx, [esp + 0xc4]
        R.push((R.eax >>> 0)); // 869dd4: push eax
        R.push((R.ecx >>> 0)); // 869dd5: push ecx
        R.push(0x0); // 869dd6: push 0
        R.push(0x0); // 869dd8: push 0
        R.push(0xa83b78); // 869dda: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869ddf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 869de4: add esp, 0x14
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 869de7: lea edx, [esp + 0x1c4]
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 869dee: lea eax, [esp + 0xc4]
        R.push(0x1010); // 869df5: push 0x1010
        R.push((R.edx >>> 0)); // 869dfa: push edx
        R.push((R.eax >>> 0)); // 869dfb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869dfc: call 0x90d130
        R.push((R.eax >>> 0)); // 869e01: push eax
        R.push(0x9870e8); // 869e02: push 0x9870e8
        R.push(0xae24d0); // 869e07: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 869e0c: call 0x944c9f
        R.push(0x0); // 869e11: push 0
        R.push(0xae24d0); // 869e13: push 0xae24d0
        R.push(0x9870e0); // 869e18: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 869e1d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 869e22: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 869e25: mov dword ptr [0xb67a34], 0
        pc = 0x869e2f; continue;
      case 0x869e2f:
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 869e2f: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869e35: test eax, eax
        if (R.zf) { pc = 0x869f33; continue; } // 869e37: je 0x869f33
        pc = 0x869e3d; continue;
      case 0x869e3d:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 869e3d: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 869e41: call 0x54a110
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 869e46: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 869e4a: push 0xae2c90
        R.push((R.ecx >>> 0)); // 869e4f: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 869e50: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x4d4) | 0) >>> 0, 0x1); // 869e54: mov byte ptr [esp + 0x4d4], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869e5c: call 0x417c10
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 869e61: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869e63: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 869e66: mov ecx, dword ptr [ebp + 4]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x97); // 869e69: mov byte ptr [esp + 0x2c], 0x97
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 869e6e: mov dword ptr [esp + 0x28], edx
        R.m.w32(((R.esp + 0x2d) | 0) >>> 0, (R.esi >>> 0)); // 869e72: mov dword ptr [esp + 0x2d], esi
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 869e76: mov dword ptr [esp + 0x31], eax
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 869e7a: mov edx, dword ptr [ecx + 0x33]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 869e7d: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.edx >>> 0)); // 869e80: mov dword ptr [esp + 0x35], edx
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 869e84: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 869e87: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.ecx >>> 0)); // 869e8a: mov dword ptr [esp + 0x39], ecx
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 869e8e: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.eax >>> 0)); // 869e91: mov dword ptr [esp + 0x3d], eax
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 869e95: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869e9b: test eax, eax
        if (R.zf) { pc = 0x869ec2; continue; } // 869e9d: je 0x869ec2
        pc = 0x869e9f; continue;
      case 0x869e9f:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 869e9f: lea ecx, [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 869ea3: test ecx, ecx
        if (R.zf) { pc = 0x869ec2; continue; } // 869ea5: je 0x869ec2
        pc = 0x869ea7; continue;
      case 0x869ea7:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 869ea7: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 869ea9: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 869eac: lea ecx, [esp + 0x20]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 869eb0: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 869eb3: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869eb4: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869eb6: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 869eb9: push edx
        R.push((R.eax >>> 0)); // 869eba: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 869ebb: call 0x58e340
        pc = 0x869f2b; continue; // 869ec0: jmp 0x869f2b
      case 0x869ec2:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 869ec2: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 869ec9: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 869ed0: push eax
        R.push((R.ecx >>> 0)); // 869ed1: push ecx
        R.push(0x0); // 869ed2: push 0
        R.push(0x0); // 869ed4: push 0
        R.push(0xa83b78); // 869ed6: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869edb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 869ee0: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 869ee3: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 869eea: lea eax, [esp + 0x1c4]
        R.push(0x1010); // 869ef1: push 0x1010
        R.push((R.edx >>> 0)); // 869ef6: push edx
        R.push((R.eax >>> 0)); // 869ef7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869ef8: call 0x90d130
        R.push((R.eax >>> 0)); // 869efd: push eax
        R.push(0x9870e8); // 869efe: push 0x9870e8
        R.push(0xae24d0); // 869f03: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 869f08: call 0x944c9f
        R.push(0x0); // 869f0d: push 0
        R.push(0xae24d0); // 869f0f: push 0xae24d0
        R.push(0x9870e0); // 869f14: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 869f19: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 869f1e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 869f21: mov dword ptr [0xb67a34], 0
        pc = 0x869f2b; continue;
      case 0x869f2b:
        R.m.w8(((R.esp + 0x4cc) | 0) >>> 0, 0x0); // 869f2b: mov byte ptr [esp + 0x4cc], 0
        pc = 0x869f33; continue;
      case 0x869f33:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 869f33: lea ecx, [esp + 0x58]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 869f37: call 0x54a110
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 869f3c: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 869f40: push 0xae2c90
        R.push((R.ecx >>> 0)); // 869f45: push ecx
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 869f46: lea ecx, [esp + 0x60]
        R.m.w8(((R.esp + 0x4d4) | 0) >>> 0, 0x2); // 869f4a: mov byte ptr [esp + 0x4d4], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869f52: call 0x417c10
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869f57: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 869f5a: mov eax, dword ptr [ebp + 4]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x96); // 869f5d: mov byte ptr [esp + 0x60], 0x96
        R.m.w32(((R.esp + 0x61) | 0) >>> 0, (R.edx >>> 0)); // 869f62: mov dword ptr [esp + 0x61], edx
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 869f66: mov ecx, dword ptr [eax + 0x33]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 869f69: mov edx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x65) | 0) >>> 0, (R.ecx >>> 0)); // 869f6c: mov dword ptr [esp + 0x65], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 869f70: mov ecx, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 869f73: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x69) | 0) >>> 0, (R.eax >>> 0)); // 869f76: mov dword ptr [esp + 0x69], eax
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 869f7a: mov edx, dword ptr [ecx + 0x33]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 869f7d: lea eax, [esp + 0x58]
        R.m.w32(((R.esp + 0x71) | 0) >>> 0, (R.esi >>> 0)); // 869f81: mov dword ptr [esp + 0x71], esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 869f85: test eax, eax
        R.m.w32(((R.esp + 0x6d) | 0) >>> 0, (R.edx >>> 0)); // 869f87: mov dword ptr [esp + 0x6d], edx
        R.esi = (R.pop()) | 0; // 869f8b: pop esi
        if (R.zf) { pc = 0x869fad; continue; } // 869f8c: je 0x869fad
        pc = 0x869f8e; continue;
      case 0x869f8e:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 869f8e: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 869f90: mov edx, dword ptr [edi + 0x10]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 869f93: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 869f96: lea ecx, [esp + 0x54]
        R.push((R.ecx >>> 0)); // 869f9a: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 869f9b: mov ecx, dword ptr [edi + 4]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869f9e: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 869fa1: push edx
        R.push((R.eax >>> 0)); // 869fa2: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 869fa3: call 0x58e340
        pc = 0x86a04e; continue; // 869fa8: jmp 0x86a04e
      case 0x869fad:
        R.eax = (((R.esp + 0xc0) | 0)) | 0; // 869fad: lea eax, [esp + 0xc0]
        R.ecx = (((R.esp + 0x1c0) | 0)) | 0; // 869fb4: lea ecx, [esp + 0x1c0]
        R.push((R.eax >>> 0)); // 869fbb: push eax
        R.push((R.ecx >>> 0)); // 869fbc: push ecx
        R.push(0x0); // 869fbd: push 0
        R.push(0x0); // 869fbf: push 0
        R.push(0xa83b78); // 869fc1: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869fc6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 869fcb: add esp, 0x14
        R.edx = (((R.esp + 0xc0) | 0)) | 0; // 869fce: lea edx, [esp + 0xc0]
        R.eax = (((R.esp + 0x1c0) | 0)) | 0; // 869fd5: lea eax, [esp + 0x1c0]
        R.push(0x102c); // 869fdc: push 0x102c
        R.push((R.edx >>> 0)); // 869fe1: push edx
        R.push((R.eax >>> 0)); // 869fe2: push eax
        pc = 0x86a01b; continue; // 869fe3: jmp 0x86a01b
      case 0x869fe5:
        R.ecx = (((R.esp + 0x2c0) | 0)) | 0; // 869fe5: lea ecx, [esp + 0x2c0]
        R.edx = (((R.esp + 0x3c0) | 0)) | 0; // 869fec: lea edx, [esp + 0x3c0]
        R.push((R.ecx >>> 0)); // 869ff3: push ecx
        R.push((R.edx >>> 0)); // 869ff4: push edx
        R.push(0x0); // 869ff5: push 0
        R.push(0x0); // 869ff7: push 0
        R.push(0xa83b78); // 869ff9: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869ffe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86a003: add esp, 0x14
        R.eax = (((R.esp + 0x2c0) | 0)) | 0; // 86a006: lea eax, [esp + 0x2c0]
        R.ecx = (((R.esp + 0x3c0) | 0)) | 0; // 86a00d: lea ecx, [esp + 0x3c0]
        R.push(0x3b1); // 86a014: push 0x3b1
        R.push((R.eax >>> 0)); // 86a019: push eax
        R.push((R.ecx >>> 0)); // 86a01a: push ecx
        pc = 0x86a01b; continue;
      case 0x86a01b:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86a01b: call 0x90d130
        R.push((R.eax >>> 0)); // 86a020: push eax
        R.push(0x9870e8); // 86a021: push 0x9870e8
        R.push(0xae24d0); // 86a026: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86a02b: call 0x944c9f
        R.push(0x0); // 86a030: push 0
        R.push(0xae24d0); // 86a032: push 0xae24d0
        R.push(0x9870e0); // 86a037: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86a03c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86a041: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86a044: mov dword ptr [0xb67a34], 0
        pc = 0x86a04e; continue;
      case 0x86a04e:
        R.ecx = (R.m.u32(((R.esp + 0x4c0) | 0) >>> 0)) | 0; // 86a04e: mov ecx, dword ptr [esp + 0x4c0]
        R.edi = (R.pop()) | 0; // 86a055: pop edi
        R.ebp = (R.pop()) | 0; // 86a056: pop ebp
        R.ebx = (R.pop()) | 0; // 86a057: pop ebx
        /* fs */ // 86a058: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4c0, 32)) | 0; // 86a05f: add esp, 0x4c0
        return R.ret(3); // 86a065: ret 0xc
      default: throw new Error(`f_869aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
