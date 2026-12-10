// 0x5b1ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93e780=3, 93e8c0=7, 944c94=1, 944cf1=0, 945667=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b1ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b1ba0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5b1ba0:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 5b1ba0: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 5b1ba3: push ebx
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5b1ba4: mov ebx, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 5b1ba6: push ebp
        R.push((R.esi >>> 0)); // 5b1ba7: push esi
        R.ecx = (R.m.u32(((R.ebx + 0x1f) | 0) >>> 0)) | 0; // 5b1ba8: mov ecx, dword ptr [ebx + 0x1f]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b1bab: xor esi, esi
        R.push((R.edi >>> 0)); // 5b1bad: push edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b1bae: mov edi, dword ptr [esp + 0x3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b1bb2: test ecx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5b1bb4: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x5b1c1a; continue; } // 5b1bb8: jle 0x5b1c1a
        pc = 0x5b1bba; continue;
      case 0x5b1bba:
        R.edx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 5b1bba: mov edx, dword ptr [ebx + 0x1b]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b1bbd: xor eax, eax
        pc = 0x5b1bbf; continue;
      case 0x5b1bbf:
        R.ebp = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 5b1bbf: mov ebp, dword ptr [edx + eax*4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 5b1bc2: mov dword ptr [esp + 0x3c], ebp
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x1f) | 0) >>> 0), 16); // 5b1bc6: cmp di, word ptr [ebp + 0x1f]
        if (!R.zf) { pc = 0x5b1be0; continue; } // 5b1bca: jne 0x5b1be0
        pc = 0x5b1bcc; continue;
      case 0x5b1bcc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1bcc: mov al, byte ptr [esp + 0x38]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.ebp + 0x1e) | 0) >>> 0), 8); // 5b1bd0: cmp al, byte ptr [ebp + 0x1e]
        if (!R.zf) { pc = 0x5b1be0; continue; } // 5b1bd3: jne 0x5b1be0
        pc = 0x5b1bd5; continue;
      case 0x5b1bd5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1bd5: mov al, byte ptr [ebp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ R.m.u8(((R.esp + 0x34) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 5b1bd8: xor al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1f, 8); // 5b1bdc: test al, 0x1f
        if (R.zf) { pc = 0x5b1bea; continue; } // 5b1bde: je 0x5b1bea
        pc = 0x5b1be0; continue;
      case 0x5b1be0:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5b1be0: inc esi
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1be1: movsx eax, si
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5b1be4: cmp eax, ecx
        if (R.cL) { pc = 0x5b1bbf; continue; } // 5b1be6: jl 0x5b1bbf
        pc = 0x5b1be8; continue;
      case 0x5b1be8:
        pc = 0x5b1c1e; continue; // 5b1be8: jmp 0x5b1c1e
      case 0x5b1bea:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b1bea: test si, si
        if (R.cLE) { pc = 0x5b1c09; continue; } // 5b1bed: jle 0x5b1c09
        pc = 0x5b1bef; continue;
      case 0x5b1bef:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1bef: movsx edx, si
        R.ecx = (((R.edx * 4) | 0)) | 0; // 5b1bf2: lea ecx, [edx*4]
        pc = 0x5b1bf9; continue;
      case 0x5b1bf9:
        R.eax = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 5b1bf9: mov eax, dword ptr [ebx + 0x1b]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1bfc: add eax, ecx
        R.ecx = (R.sub((R.ecx >>> 0), 0x4, 32)) | 0; // 5b1bfe: sub ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5b1c01: dec edx
        R.esi = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5b1c02: mov esi, dword ptr [eax - 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 5b1c05: mov dword ptr [eax], esi
        if (!R.zf) { pc = 0x5b1bf9; continue; } // 5b1c07: jne 0x5b1bf9
        pc = 0x5b1c09; continue;
      case 0x5b1c09:
        R.ecx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 5b1c09: mov ecx, dword ptr [ebx + 0x1b]
        R.edi = (R.pop()) | 0; // 5b1c0c: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 5b1c0d: mov eax, ebp
        R.esi = (R.pop()) | 0; // 5b1c0f: pop esi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 5b1c10: mov dword ptr [ecx], ebp
        R.ebp = (R.pop()) | 0; // 5b1c12: pop ebp
        R.ebx = (R.pop()) | 0; // 5b1c13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b1c14: add esp, 0x20
        return R.ret(3); // 5b1c17: ret 0xc
      case 0x5b1c1a:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b1c1a: mov ebp, dword ptr [esp + 0x3c]
        pc = 0x5b1c1e; continue;
      case 0x5b1c1e:
        R.sub((R.ecx >>> 0), 0x100, 32); // 5b1c1e: cmp ecx, 0x100
        if (!R.zf) { pc = 0x5b1c38; continue; } // 5b1c24: jne 0x5b1c38
        pc = 0x5b1c26; continue;
      case 0x5b1c26:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5b1c26: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1c29: test eax, eax
        if (R.zf) { pc = 0x5b1c60; continue; } // 5b1c2b: je 0x5b1c60
        pc = 0x5b1c2d; continue;
      case 0x5b1c2d:
        R.push((R.eax >>> 0)); // 5b1c2d: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5b1c2e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5b1c33: add esp, 4
        pc = 0x5b1c60; continue; // 5b1c36: jmp 0x5b1c60
      case 0x5b1c38:
        R.eax = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 5b1c38: mov eax, dword ptr [ebx + 0x1b]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b1c3b: inc ecx
        R.m.w32(((R.ebx + 0x1f) | 0) >>> 0, (R.ecx >>> 0)); // 5b1c3c: mov dword ptr [ebx + 0x1f], ecx
        R.edx = (((R.ecx * 4) | 0)) | 0; // 5b1c3f: lea edx, [ecx*4]
        R.push((R.edx >>> 0)); // 5b1c46: push edx
        R.push((R.eax >>> 0)); // 5b1c47: push eax
        R.call(0x945667, { n: 0, thisEcx: true, calleeClean: false }); // 5b1c48: call 0x945667
        R.push(0x21); // 5b1c4d: push 0x21
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 5b1c4f: mov dword ptr [ebx + 0x1b], eax
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 5b1c52: call 0x944cf1
        R.ebp = ((R.eax >>> 0)) | 0; // 5b1c57: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5b1c59: add esp, 0xc
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 5b1c5c: mov dword ptr [esp + 0x3c], ebp
        pc = 0x5b1c60; continue;
      case 0x5b1c60:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1c60: mov ax, word ptr [ebx + 0x1f]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 5b1c64: dec ax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b1c66: test ax, ax
        if (R.cLE) { pc = 0x5b1c85; continue; } // 5b1c69: jle 0x5b1c85
        pc = 0x5b1c6b; continue;
      case 0x5b1c6b:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1c6b: movsx edx, ax
        R.ecx = (((R.edx * 4) | 0)) | 0; // 5b1c6e: lea ecx, [edx*4]
        pc = 0x5b1c75; continue;
      case 0x5b1c75:
        R.eax = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 5b1c75: mov eax, dword ptr [ebx + 0x1b]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1c78: add eax, ecx
        R.ecx = (R.sub((R.ecx >>> 0), 0x4, 32)) | 0; // 5b1c7a: sub ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5b1c7d: dec edx
        R.esi = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5b1c7e: mov esi, dword ptr [eax - 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 5b1c81: mov dword ptr [eax], esi
        if (!R.zf) { pc = 0x5b1c75; continue; } // 5b1c83: jne 0x5b1c75
        pc = 0x5b1c85; continue;
      case 0x5b1c85:
        R.ecx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 5b1c85: mov ecx, dword ptr [ebx + 0x1b]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 5b1c88: lea edx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 5b1c8c: push edx
        R.push(0x2); // 5b1c8d: push 2
        R.eax = ((R.edi >>> 0)) | 0; // 5b1c8f: mov eax, edi
        R.push(0x5); // 5b1c91: push 5
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 5b1c93: mov dword ptr [ecx], ebp
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1c95: mov ecx, dword ptr [ebx + 0x14]
        R.push(0x0); // 5b1c98: push 0
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5b1c9a: and eax, 0xffff
        R.push(0x0); // 5b1c9f: push 0
        R.push((R.eax >>> 0)); // 5b1ca1: push eax
        R.push((R.ecx >>> 0)); // 5b1ca2: push ecx
        R.call(0x93e8c0, { n: 7, thisEcx: false, calleeClean: false }); // 5b1ca3: call 0x93e8c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1ca8: mov ax, word ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5b1cad: add esp, 0x1c
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5b1cb0: test al, 0x10
        if (R.zf) { pc = 0x5b1e8a; continue; } // 5b1cb2: je 0x5b1e8a
        pc = 0x5b1cb8; continue;
      case 0x5b1cb8:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1cb8: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((R.edx + 0xa8) | 0) >>> 0)) | 0; // 5b1cbb: mov ecx, dword ptr [edx + 0xa8]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 5b1cc1: mov dword ptr [ebp], ecx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1cc4: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((R.edx + 0xa4) | 0) >>> 0)) | 0; // 5b1cc7: mov ecx, dword ptr [edx + 0xa4]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5b1ccd: mov dword ptr [ebp + 4], ecx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1cd0: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((R.edx + 0xce) | 0) >>> 0)) | 0; // 5b1cd3: mov ecx, dword ptr [edx + 0xce]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5b1cd9: add ecx, 4
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 5b1cdc: mov dword ptr [ebp + 8], ecx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1cdf: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((R.edx + 0xd6) | 0) >>> 0)) | 0; // 5b1ce2: mov ecx, dword ptr [edx + 0xd6]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5b1ce8: add ecx, 4
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5b1ceb: mov dword ptr [ebp + 0xc], ecx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1cee: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((R.edx + 0xd2) | 0) >>> 0)) | 0; // 5b1cf1: mov ecx, dword ptr [edx + 0xd2]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5b1cf7: add ecx, 4
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5b1cfa: mov dword ptr [ebp + 0x10], ecx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1cfd: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((R.edx + 0x94) | 0) >>> 0)) | 0; // 5b1d00: mov ecx, dword ptr [edx + 0x94]
        R.m.w16(((R.ebp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b1d06: mov word ptr [ebp + 0x1c], ax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5b1d0a: mov eax, dword ptr [ebp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1d0d: mov dl, byte ptr [esp + 0x38]
        { const p = BigInt(((R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1d11: imul eax, dword ptr [ebp + 0xc]
        R.push((R.eax >>> 0)); // 5b1d15: push eax
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5b1d16: mov dword ptr [ebp + 0x18], ecx
        R.m.w8(((R.ebp + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1d19: mov byte ptr [ebp + 0x1e], dl
        R.m.w16(((R.ebp + 0x1f) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5b1d1c: mov word ptr [ebp + 0x1f], di
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5b1d20: call 0x944cf1
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5b1d25: mov dword ptr [ebp + 0x14], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5b1d28: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5b1d2c: mov eax, dword ptr [ebp + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5b1d2f: add esp, 4
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b1d32: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1d34: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 5b1d36: mov dword ptr [esp + 0x20], esi
        if (R.cLE) { pc = 0x5b1f0f; continue; } // 5b1d3a: jle 0x5b1f0f
        pc = 0x5b1d40; continue;
      case 0x5b1d40:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5b1d40: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 5b1d43: mov dword ptr [esp + 0x34], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1d4b: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5b1d4d: mov dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x5b1e72; continue; } // 5b1d51: jle 0x5b1e72
        pc = 0x5b1d57; continue;
      case 0x5b1d57:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1d57: movsx eax, si
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 5b1d5a: add eax, -2
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5b1d5d: mov dword ptr [esp + 0x24], eax
        pc = 0x5b1d67; continue; // 5b1d61: jmp 0x5b1d67
      case 0x5b1d63:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b1d63: mov eax, dword ptr [esp + 0x24]
        pc = 0x5b1d67; continue;
      case 0x5b1d67:
        R.ecx = (0xfffffffe) | 0; // 5b1d67: mov ecx, 0xfffffffe
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5b1d6c: mov dword ptr [esp + 0x38], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1d74: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5b1d76: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x5b1e36; continue; } // 5b1d7a: jl 0x5b1e36
        pc = 0x5b1d80; continue;
      case 0x5b1d80:
        R.edi = ((R.eax >>> 0)) | 0; // 5b1d80: mov edi, eax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5b1d82: mov eax, dword ptr [ebp + 0x10]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5b1d85: mov dword ptr [esp + 0x28], eax
        pc = 0x5b1d89; continue;
      case 0x5b1d89:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 5b1d89: cmp edi, dword ptr [esp + 0x28]
        if (!R.cL) { pc = 0x5b1e36; continue; } // 5b1d8d: jge 0x5b1e36
        pc = 0x5b1d93; continue;
      case 0x5b1d93:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2, 16); // 5b1d93: cmp cx, 2
        if (!R.cLE) { pc = 0x5b1e36; continue; } // 5b1d97: jg 0x5b1e36
        pc = 0x5b1d9d; continue;
      case 0x5b1d9d:
        R.ebx = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b1d9d: movsx ebx, word ptr [esp + 0x34]
        R.edx = (0xfffffffe) | 0; // 5b1da2: mov edx, 0xfffffffe
        R.ecx = (((R.ebx + -0x2) | 0)) | 0; // 5b1da7: lea ecx, [ebx - 2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b1daa: test ecx, ecx
        if (R.cL) { pc = 0x5b1e14; continue; } // 5b1dac: jl 0x5b1e14
        pc = 0x5b1dae; continue;
      case 0x5b1dae:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5b1dae: cmp ecx, dword ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x5b1e14; continue; } // 5b1db2: jge 0x5b1e14
        pc = 0x5b1db4; continue;
      case 0x5b1db4:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2, 16); // 5b1db4: cmp dx, 2
        if (!R.cLE) { pc = 0x5b1e14; continue; } // 5b1db8: jg 0x5b1e14
        pc = 0x5b1dba; continue;
      case 0x5b1dba:
        R.sub((R.edi >>> 0), 0x2, 32); // 5b1dba: cmp edi, 2
        if (R.cL) { pc = 0x5b1e0a; continue; } // 5b1dbd: jl 0x5b1e0a
        pc = 0x5b1dbf; continue;
      case 0x5b1dbf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b1dbf: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 5b1dc3: mov eax, dword ptr [eax + 0x14]
        R.esi = (R.m.u32(((R.eax + 0xd2) | 0) >>> 0)) | 0; // 5b1dc6: mov esi, dword ptr [eax + 0xd2]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5b1dcc: add esi, 2
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 5b1dcf: cmp edi, esi
        if (!R.cL) { pc = 0x5b1e0a; continue; } // 5b1dd1: jge 0x5b1e0a
        pc = 0x5b1dd3; continue;
      case 0x5b1dd3:
        R.sub((R.ecx >>> 0), 0x2, 32); // 5b1dd3: cmp ecx, 2
        R.esi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1dd6: movsx esi, dx
        if (R.cL) { pc = 0x5b1e0a; continue; } // 5b1dd9: jl 0x5b1e0a
        pc = 0x5b1ddb; continue;
      case 0x5b1ddb:
        R.ebp = (R.m.u32(((R.eax + 0xce) | 0) >>> 0)) | 0; // 5b1ddb: mov ebp, dword ptr [eax + 0xce]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5b1de1: add ebp, 2
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5b1de4: cmp ecx, ebp
        if (!R.cL) { pc = 0x5b1e06; continue; } // 5b1de6: jge 0x5b1e06
        pc = 0x5b1de8; continue;
      case 0x5b1de8:
        R.ecx = (((R.edi + -0x2) | 0)) | 0; // 5b1de8: lea ecx, [edi - 2]
        R.ebp = (R.m.u32(((R.eax + 0xda) | 0) >>> 0)) | 0; // 5b1deb: mov ebp, dword ptr [eax + 0xda]
        { const p = BigInt(((R.m.u32(((R.eax + 0xd6) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1df1: imul ecx, dword ptr [eax + 0xd6]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5b1df8: add ecx, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b1dfa: add ecx, esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ecx + R.ebx + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1dfc: movzx ax, byte ptr [ecx + ebx - 2]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x38) | 0) >>> 0), (R.eax >>> 0), 32)); // 5b1e02: add dword ptr [esp + 0x38], eax
        pc = 0x5b1e06; continue;
      case 0x5b1e06:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b1e06: mov ebp, dword ptr [esp + 0x3c]
        pc = 0x5b1e0a; continue;
      case 0x5b1e0a:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b1e0a: inc edx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1e0b: movsx ecx, dx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b1e0e: add ecx, ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b1e10: test ecx, ecx
        if (!R.cL) { pc = 0x5b1dae; continue; } // 5b1e12: jge 0x5b1dae
        pc = 0x5b1e14; continue;
      case 0x5b1e14:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b1e14: mov ecx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b1e18: mov esi, dword ptr [esp + 0x20]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b1e1c: inc ecx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b1e1d: mov ebx, dword ptr [esp + 0x10]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1e21: movsx edx, cx
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1e24: movsx eax, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5b1e27: mov dword ptr [esp + 0x14], ecx
        R.edi = (((R.edx + R.eax) | 0)) | 0; // 5b1e2b: lea edi, [edx + eax]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b1e2e: test edi, edi
        if (!R.cL) { pc = 0x5b1d89; continue; } // 5b1e30: jge 0x5b1d89
        pc = 0x5b1e36; continue;
      case 0x5b1e36:
        R.ecx = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b1e36: movsx ecx, word ptr [esp + 0x38]
        R.eax = (0x51eb851f) | 0; // 5b1e3b: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1e40: imul ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5b1e42: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b1e46: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5b1e49: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1e4b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1e4e: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b1e50: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b1e54: inc ecx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1e55: mov byte ptr [eax], dl
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5b1e57: mov dword ptr [esp + 0x34], ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b1e5b: inc eax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1e5c: movsx ecx, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5b1e5f: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5b1e63: mov eax, dword ptr [ebp + 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5b1e66: cmp ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5b1e68: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x5b1d63; continue; } // 5b1e6c: jl 0x5b1d63
        pc = 0x5b1e72; continue;
      case 0x5b1e72:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5b1e72: mov eax, dword ptr [ebp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5b1e75: inc esi
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1e76: movsx edx, si
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5b1e79: cmp edx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 5b1e7b: mov dword ptr [esp + 0x20], esi
        if (R.cL) { pc = 0x5b1d40; continue; } // 5b1e7f: jl 0x5b1d40
        pc = 0x5b1e85; continue;
      case 0x5b1e85:
        pc = 0x5b1f0f; continue; // 5b1e85: jmp 0x5b1f0f
      case 0x5b1e8a:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1e8a: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0xa8) | 0) >>> 0)) | 0; // 5b1e8d: mov edx, dword ptr [ecx + 0xa8]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 5b1e93: mov dword ptr [ebp], edx
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1e96: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0xa4) | 0) >>> 0)) | 0; // 5b1e99: mov edx, dword ptr [ecx + 0xa4]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 5b1e9f: mov dword ptr [ebp + 4], edx
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1ea2: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0xce) | 0) >>> 0)) | 0; // 5b1ea5: mov edx, dword ptr [ecx + 0xce]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5b1eab: mov dword ptr [ebp + 8], edx
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1eae: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0xd6) | 0) >>> 0)) | 0; // 5b1eb1: mov edx, dword ptr [ecx + 0xd6]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 5b1eb7: mov dword ptr [ebp + 0xc], edx
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1eba: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0xd2) | 0) >>> 0)) | 0; // 5b1ebd: mov edx, dword ptr [ecx + 0xd2]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5b1ec3: mov dword ptr [ebp + 0x10], edx
        R.esi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5b1ec6: mov esi, dword ptr [ebp + 0x10]
        { const p = BigInt(((R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1ec9: imul esi, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1ecd: mov ecx, dword ptr [ebx + 0x14]
        R.push((R.esi >>> 0)); // 5b1ed0: push esi
        R.edx = (R.m.u32(((R.ecx + 0x94) | 0) >>> 0)) | 0; // 5b1ed1: mov edx, dword ptr [ecx + 0x94]
        R.m.w16(((R.ebp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b1ed7: mov word ptr [ebp + 0x1c], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1edb: mov al, byte ptr [esp + 0x3c]
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5b1edf: mov dword ptr [ebp + 0x18], edx
        R.m.w8(((R.ebp + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b1ee2: mov byte ptr [ebp + 0x1e], al
        R.m.w16(((R.ebp + 0x1f) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5b1ee5: mov word ptr [ebp + 0x1f], di
        R.call(0x944cf1, { n: 0, thisEcx: false, calleeClean: false }); // 5b1ee9: call 0x944cf1
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5b1eee: mov dword ptr [ebp + 0x14], eax
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1ef1: mov edx, dword ptr [ebx + 0x14]
        R.ecx = ((R.esi >>> 0)) | 0; // 5b1ef4: mov ecx, esi
        R.edi = ((R.eax >>> 0)) | 0; // 5b1ef6: mov edi, eax
        R.esi = (R.m.u32(((R.edx + 0xda) | 0) >>> 0)) | 0; // 5b1ef8: mov esi, dword ptr [edx + 0xda]
        R.eax = ((R.ecx >>> 0)) | 0; // 5b1efe: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5b1f00: shr ecx, 2
        R.str('rep movsd'); // 5b1f03: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b1f05: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5b1f07: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5b1f0a: and ecx, 3
        R.str('rep movsb'); // 5b1f0d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x5b1f0f; continue;
      case 0x5b1f0f:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5b1f0f: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5b1f12: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 5b1f16: push ecx
        R.push(0x1); // 5b1f17: push 1
        R.push((R.edx >>> 0)); // 5b1f19: push edx
        R.call(0x93e780, { n: 3, thisEcx: false, calleeClean: false }); // 5b1f1a: call 0x93e780
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5b1f1f: add esp, 0xc
        R.eax = ((R.ebp >>> 0)) | 0; // 5b1f22: mov eax, ebp
        R.edi = (R.pop()) | 0; // 5b1f24: pop edi
        R.esi = (R.pop()) | 0; // 5b1f25: pop esi
        R.ebp = (R.pop()) | 0; // 5b1f26: pop ebp
        R.ebx = (R.pop()) | 0; // 5b1f27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b1f28: add esp, 0x20
        return R.ret(3); // 5b1f2b: ret 0xc
      default: throw new Error(`f_5b1ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
