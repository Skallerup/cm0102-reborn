// 0x684cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 4cd030=2tc, 5e8290=9, 6827d0=1tc, 905c60=3tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_684cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x684cd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x684cd0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 684cd0: sub esp, 0x214
        R.push((R.esi >>> 0)); // 684cd6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 684cd7: mov esi, ecx
        R.push((R.edi >>> 0)); // 684cd9: push edi
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0xff); // 684cda: mov byte ptr [esp + 0xb], 0xff
        R.sub(R.m.u16(((R.esi + 0xa7) | 0) >>> 0), 0xffff, 16); // 684cdf: cmp word ptr [esi + 0xa7], -1
        if (!R.zf) { pc = 0x684d06; continue; } // 684ce7: jne 0x684d06
        pc = 0x684ce9; continue;
      case 0x684ce9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684ce9: mov ax, word ptr [esi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 684ced: test ax, ax
        if (R.cLE) { pc = 0x684d06; continue; } // 684cf0: jle 0x684d06
        pc = 0x684cf2; continue;
      case 0x684cf2:
        R.ecx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 684cf2: mov ecx, dword ptr [esi + 0x45]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 684cf5: test ecx, ecx
        if (R.zf) { pc = 0x684d06; continue; } // 684cf7: je 0x684d06
        pc = 0x684cf9; continue;
      case 0x684cf9:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 684cf9: dec eax
        { const p = BigInt(((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 684cfa: imul ax, word ptr [esi + 0x3c]
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 684cff: mov word ptr [esi + 0xa7], ax
        pc = 0x684d06; continue;
      case 0x684d06:
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 684d06: mov eax, dword ptr [esi + 0xdd]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684d0c: test eax, eax
        if (!R.zf) { pc = 0x685494; continue; } // 684d0e: jne 0x685494
        pc = 0x684d14; continue;
      case 0x684d14:
        R.push(0x0); // 684d14: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 684d16: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 684d18: call 0x6827d0
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 684d1d: movsx eax, word ptr [esi + 0x3e]
        R.push((R.eax >>> 0)); // 684d21: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 684d22: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 684d27: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 684d29: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 684d2c: test edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 684d2e: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x684d99; continue; } // 684d32: jne 0x684d99
        pc = 0x684d34; continue;
      case 0x684d34:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 684d34: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 684d38: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 684d3f: push ecx
        R.push((R.edx >>> 0)); // 684d40: push edx
        R.push((R.eax >>> 0)); // 684d41: push eax
        R.push((R.eax >>> 0)); // 684d42: push eax
        R.push(0x9f15f4); // 684d43: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 684d48: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 684d4d: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 684d50: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 684d54: lea ecx, [esp + 0x11c]
        R.push(0x7c9); // 684d5b: push 0x7c9
        R.push((R.eax >>> 0)); // 684d60: push eax
        R.push((R.ecx >>> 0)); // 684d61: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 684d62: call 0x90d130
        R.push((R.eax >>> 0)); // 684d67: push eax
        R.push(0x9870e8); // 684d68: push 0x9870e8
        R.push(0xae24d0); // 684d6d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 684d72: call 0x944c9f
        R.push((R.edi >>> 0)); // 684d77: push edi
        R.push(0xae24d0); // 684d78: push 0xae24d0
        R.push(0x9870e0); // 684d7d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 684d82: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 684d87: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 684d8a: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 684d90: pop edi
        R.esi = (R.pop()) | 0; // 684d91: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 684d92: add esp, 0x214
        return R.ret(0); // 684d98: ret 
      case 0x684d99:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 684d99: movsx ecx, word ptr [esi + 0x3e]
        R.edx = ((R.ecx >>> 0)) | 0; // 684d9d: mov edx, ecx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 684d9f: or eax, 0xffffffff
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 684da2: shr ecx, 2
        R.str('rep stosd'); // 684da5: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 684da7: mov ecx, edx
        R.push((R.ebx >>> 0)); // 684da9: push ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 684daa: and ecx, 3
        R.push((R.ebp >>> 0)); // 684dad: push ebp
        R.str('rep stosb'); // 684dae: rep stosb byte ptr es:[edi], al
        R.eax = (R.m.u32(((R.esi + 0xbe) | 0) >>> 0)) | 0; // 684db0: mov eax, dword ptr [esi + 0xbe]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 684db6: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xd9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684dba: mov al, byte ptr [esi + 0xd9]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 684dc0: test al, 1
        if (R.zf) { pc = 0x684e02; continue; } // 684dc2: je 0x684e02
        pc = 0x684dc4; continue;
      case 0x684dc4:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684dc4: mov di, word ptr [esi + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 684dc8: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 684dca: test di, di
        if (R.cLE) { pc = 0x684e02; continue; } // 684dcd: jle 0x684e02
        pc = 0x684dcf; continue;
      case 0x684dcf:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684dcf: mov edx, dword ptr [esi + 0xb1]
        pc = 0x684dd5; continue;
      case 0x684dd5:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 684dd5: movsx eax, cx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 684dd8: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 684ddf: sub ebx, eax
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 684de1: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 684de4: add eax, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx * 2 + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684de6: mov al, byte ptr [eax + ebx*2 + 0x37]
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 684dea: cmp al, 0xfe
        if (R.zf) { pc = 0x684df6; continue; } // 684dec: je 0x684df6
        pc = 0x684dee; continue;
      case 0x684dee:
        R.sub(((R.eax >>> 0) & 0xff), 0xfc, 8); // 684dee: cmp al, 0xfc
        if (R.zf) { pc = 0x684df6; continue; } // 684df0: je 0x684df6
        pc = 0x684df2; continue;
      case 0x684df2:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 684df2: cmp al, 3
        if (!R.zf) { pc = 0x684dfe; continue; } // 684df4: jne 0x684dfe
        pc = 0x684df6; continue;
      case 0x684df6:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 684df6: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 684df7: cmp cx, di
        if (R.cL) { pc = 0x684dd5; continue; } // 684dfa: jl 0x684dd5
        pc = 0x684dfc; continue;
      case 0x684dfc:
        pc = 0x684e02; continue; // 684dfc: jmp 0x684e02
      case 0x684dfe:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 684dfe: mov byte ptr [esp + 0x13], cl
        pc = 0x684e02; continue;
      case 0x684e02:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 684e02: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 684e04: xor al, al
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 684e06: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684e0b: mov byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 0x684e7d; continue; } // 684e0f: jle 0x684e7d
        pc = 0x684e11; continue;
      case 0x684e11:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 684e11: cmp al, 1
        if (!R.cLE) { pc = 0x684e7d; continue; } // 684e13: jg 0x684e7d
        pc = 0x684e15; continue;
      case 0x684e15:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 684e15: movsx ecx, al
        R.ebp = (((R.esp + R.ecx + 0x14) | 0)) | 0; // 684e18: lea ebp, [esp + ecx + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684e1c: mov cl, byte ptr [esp + ecx + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 684e20: test cl, cl
        if (R.zf) { pc = 0x684e6d; continue; } // 684e22: je 0x684e6d
        pc = 0x684e24; continue;
      case 0x684e24:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 684e24: cmp di, word ptr [esi + 0x3e]
        if (!R.cL) { pc = 0x684e6d; continue; } // 684e28: jge 0x684e6d
        pc = 0x684e2a; continue;
      case 0x684e2a:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 684e2a: movsx eax, di
        R.ebx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684e2d: mov ebx, dword ptr [esi + 0xb1]
        R.edx = (((R.eax * 8) | 0)) | 0; // 684e33: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 684e3a: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 684e3c: lea edx, [eax + edx*4]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 684e3f: lea edx, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684e42: mov dl, byte ptr [edx + ebx + 0x37]
        R.sub(((R.edx >>> 0) & 0xff), 0xfe, 8); // 684e46: cmp dl, 0xfe
        if (R.zf) { pc = 0x684e65; continue; } // 684e49: je 0x684e65
        pc = 0x684e4b; continue;
      case 0x684e4b:
        R.sub(((R.edx >>> 0) & 0xff), 0xfc, 8); // 684e4b: cmp dl, 0xfc
        if (R.zf) { pc = 0x684e65; continue; } // 684e4e: je 0x684e65
        pc = 0x684e50; continue;
      case 0x684e50:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 684e50: cmp dl, 3
        if (R.zf) { pc = 0x684e65; continue; } // 684e53: je 0x684e65
        pc = 0x684e55; continue;
      case 0x684e55:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 684e55: mov edx, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684e59: mov bl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 684e5d: dec cl
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 684e5f: mov byte ptr [eax + edx], bl
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 684e62: mov byte ptr [ebp], cl
        pc = 0x684e65; continue;
      case 0x684e65:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684e65: mov cl, byte ptr [ebp]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 684e68: inc edi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 684e69: test cl, cl
        if (!R.zf) { pc = 0x684e24; continue; } // 684e6b: jne 0x684e24
        pc = 0x684e6d; continue;
      case 0x684e6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684e6d: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684e71: inc al
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 684e73: cmp di, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684e77: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x684e11; continue; } // 684e7b: jl 0x684e11
        pc = 0x684e7d; continue;
      case 0x684e7d:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684e7d: mov di, word ptr [esi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 684e81: mov al, 3
        R.edi = ((R.edi & 0xffff0000) | (((R.incdec(((R.edi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 684e83: dec di
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684e85: mov byte ptr [esp + 0x12], al
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 684e89: test di, di
        if (R.cL) { pc = 0x684ef7; continue; } // 684e8c: jl 0x684ef7
        pc = 0x684e8e; continue;
      case 0x684e8e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 684e8e: cmp al, 2
        if (R.cL) { pc = 0x684ef7; continue; } // 684e90: jl 0x684ef7
        pc = 0x684e92; continue;
      case 0x684e92:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 684e92: movsx eax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684e95: mov cl, byte ptr [esp + eax + 0x14]
        R.ebp = (((R.esp + R.eax + 0x14) | 0)) | 0; // 684e99: lea ebp, [esp + eax + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 684e9d: test cl, cl
        if (R.zf) { pc = 0x684ee8; continue; } // 684e9f: je 0x684ee8
        pc = 0x684ea1; continue;
      case 0x684ea1:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 684ea1: test di, di
        if (R.cL) { pc = 0x684ee8; continue; } // 684ea4: jl 0x684ee8
        pc = 0x684ea6; continue;
      case 0x684ea6:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 684ea6: movsx eax, di
        R.ebx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684ea9: mov ebx, dword ptr [esi + 0xb1]
        R.edx = (((R.eax * 8) | 0)) | 0; // 684eaf: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 684eb6: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 684eb8: lea edx, [eax + edx*4]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 684ebb: lea edx, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684ebe: mov dl, byte ptr [edx + ebx + 0x37]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 684ec2: test dl, dl
        if (R.zf) { pc = 0x684ee0; continue; } // 684ec4: je 0x684ee0
        pc = 0x684ec6; continue;
      case 0x684ec6:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 684ec6: cmp dl, 1
        if (R.zf) { pc = 0x684ee0; continue; } // 684ec9: je 0x684ee0
        pc = 0x684ecb; continue;
      case 0x684ecb:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 684ecb: cmp dl, 5
        if (R.zf) { pc = 0x684ee0; continue; } // 684ece: je 0x684ee0
        pc = 0x684ed0; continue;
      case 0x684ed0:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 684ed0: mov edx, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684ed4: mov bl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 684ed8: dec cl
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 684eda: mov byte ptr [eax + edx], bl
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 684edd: mov byte ptr [ebp], cl
        pc = 0x684ee0; continue;
      case 0x684ee0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684ee0: mov cl, byte ptr [ebp]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 684ee3: dec edi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 684ee4: test cl, cl
        if (!R.zf) { pc = 0x684ea1; continue; } // 684ee6: jne 0x684ea1
        pc = 0x684ee8; continue;
      case 0x684ee8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684ee8: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 684eec: dec al
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 684eee: test di, di
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684ef1: mov byte ptr [esp + 0x12], al
        if (!R.cL) { pc = 0x684e8e; continue; } // 684ef5: jge 0x684e8e
        pc = 0x684ef7; continue;
      case 0x684ef7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 684ef7: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 684ef9: cmp word ptr [esi + 0x3e], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 684efd: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x6850e2; continue; } // 684f01: jle 0x6850e2
        pc = 0x684f07; continue;
      case 0x684f07:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 684f07: movsx edx, ax
        R.ecx = (((R.edx * 8) | 0)) | 0; // 684f0a: lea ecx, [edx*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 684f11: sub ecx, edx
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 684f13: lea ecx, [edx + ecx*4]
        R.edi = (((R.edx + R.ecx * 2) | 0)) | 0; // 684f16: lea edi, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684f19: mov ecx, dword ptr [esi + 0xb1]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 684f1f: add ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684f21: mov bl, byte ptr [ecx + 0x39]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 8); // 684f24: cmp bl, byte ptr [ecx + 0x3a]
        if (R.zf) { pc = 0x6850d3; continue; } // 684f27: je 0x6850d3
        pc = 0x684f2d; continue;
      case 0x684f2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684f2d: inc al
        R.m.w8(((R.ecx + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684f2f: mov byte ptr [ecx + 0x39], al
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684f32: mov ecx, dword ptr [esi + 0xb1]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684f38: mov byte ptr [esp + 0x12], al
        R.ebp = (((R.m.u8(((R.edi + R.ecx + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 684f3c: movsx ebp, byte ptr [edi + ecx + 0x11]
        R.ebx = (((R.edi + R.ecx) | 0)) | 0; // 684f41: lea ebx, [edi + ecx]
        R.ecx = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 684f44: movsx ecx, word ptr [esi + 0xa7]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 684f4b: sub ecx, ebp
        R.ebp = (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 684f4d: movsx ebp, byte ptr [esi + 0xc2]
        R.ebx = (((R.m.u16(((R.ebx + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 684f54: movsx ebx, word ptr [ebx + 0x19]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 684f58: imul ecx, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 684f5b: add ecx, ebx
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x0, 16); // 684f5d: cmp word ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x684ff9; continue; } // 684f63: jle 0x684ff9
        pc = 0x684f69; continue;
      case 0x684f69:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 684f69: xor ebp, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 684f6b: mov dword ptr [esp + 0x18], edx
        pc = 0x684f6f; continue;
      case 0x684f6f:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684f6f: mov eax, dword ptr [esi + 0xb1]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684f75: mov dx, word ptr [esi + 0xa7]
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax + R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 684f7c: movsx bx, byte ptr [eax + edi + 0x11]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 684f82: cmp bx, dx
        if (!R.cL) { pc = 0x684f9d; continue; } // 684f85: jge 0x684f9d
        pc = 0x684f87; continue;
      case 0x684f87:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax + R.ebp + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 684f87: movsx bx, byte ptr [eax + ebp + 0x11]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 684f8d: cmp bx, dx
        if (!R.cL) { pc = 0x684f9d; continue; } // 684f90: jge 0x684f9d
        pc = 0x684f92; continue;
      case 0x684f92:
        R.edx = (((R.m.u16(((R.eax + R.ebp + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 684f92: movsx edx, word ptr [eax + ebp + 0x19]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 684f97: cmp ecx, edx
        if (R.cL) { pc = 0x684fe3; continue; } // 684f99: jl 0x684fe3
        pc = 0x684f9b; continue;
      case 0x684f9b:
        pc = 0x684fd7; continue; // 684f9b: jmp 0x684fd7
      case 0x684f9d:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax + R.ebp + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 684f9d: movsx bx, byte ptr [eax + ebp + 0x11]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 684fa3: cmp bx, dx
        if (!R.cL) { pc = 0x684fb3; continue; } // 684fa6: jge 0x684fb3
        pc = 0x684fa8; continue;
      case 0x684fa8:
        R.edx = (((R.m.u16(((R.eax + R.ebp + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 684fa8: movsx edx, word ptr [eax + ebp + 0x19]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 684fad: cmp ecx, edx
        if (!R.zf) { pc = 0x684fe3; continue; } // 684faf: jne 0x684fe3
        pc = 0x684fb1; continue;
      case 0x684fb1:
        pc = 0x684fd7; continue; // 684fb1: jmp 0x684fd7
      case 0x684fb3:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax + R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 684fb3: movsx bx, byte ptr [eax + edi + 0x11]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 684fb9: cmp bx, dx
        R.edx = (((R.m.u16(((R.eax + R.ebp + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 684fbc: movsx edx, word ptr [eax + ebp + 0x19]
        if (!R.cL) { pc = 0x684fc9; continue; } // 684fc1: jge 0x684fc9
        pc = 0x684fc3; continue;
      case 0x684fc3:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 684fc3: cmp ecx, edx
        if (R.cL) { pc = 0x684fe3; continue; } // 684fc5: jl 0x684fe3
        pc = 0x684fc7; continue;
      case 0x684fc7:
        pc = 0x684fd7; continue; // 684fc7: jmp 0x684fd7
      case 0x684fc9:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 684fc9: cmp ecx, edx
        if (!R.zf) { pc = 0x684fe3; continue; } // 684fcb: jne 0x684fe3
        pc = 0x684fcd; continue;
      case 0x684fcd:
        R.edx = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 684fcd: mov edx, dword ptr [esi + 0xe6]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 684fd3: test edx, edx
        if (R.zf) { pc = 0x684fe3; continue; } // 684fd5: je 0x684fe3
        pc = 0x684fd7; continue;
      case 0x684fd7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684fd7: mov dl, byte ptr [eax + edi + 0x39]
        R.eax = (((R.eax + R.edi + 0x39) | 0)) | 0; // 684fdb: lea eax, [eax + edi + 0x39]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 684fdf: dec dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 684fe1: mov byte ptr [eax], dl
        pc = 0x684fe3; continue;
      case 0x684fe3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 684fe3: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x3b, 32)) | 0; // 684fe7: add ebp, 0x3b
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 684fea: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 684feb: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x684f6f; continue; } // 684fef: jne 0x684f6f
        pc = 0x684ff5; continue;
      case 0x684ff5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684ff5: mov al, byte ptr [esp + 0x12]
        pc = 0x684ff9; continue;
      case 0x684ff9:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684ff9: mov ecx, dword ptr [esi + 0xb1]
        R.m.w8(((R.edi + R.ecx + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684fff: mov byte ptr [edi + ecx + 0x3a], al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 685003: movsx ax, al
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 685007: cmp ax, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 68500b: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x6850cf; continue; } // 68500f: jge 0x6850cf
        pc = 0x685015; continue;
      case 0x685015:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 685015: movsx eax, ax
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 685018: mov ecx, dword ptr [esi + 0xb1]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68501e: mov bp, word ptr [esi + 0xa7]
        R.edx = (((R.eax * 8) | 0)) | 0; // 685025: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68502c: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 68502e: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 685031: add eax, ecx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 685033: lea eax, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685036: mov dl, byte ptr [eax + 0x11]
        R.eax = (((R.m.u16(((R.eax + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 685039: movsx eax, word ptr [eax + 0x19]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 68503d: mov dword ptr [esp + 0x18], eax
        R.ebx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 685041: movsx ebx, dl
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 685044: movsx eax, bp
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 685047: sub eax, ebx
        R.ebx = (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 685049: movsx ebx, byte ptr [esi + 0xc2]
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 685050: imul eax, ebx
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32)) | 0; // 685053: add eax, dword ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.ecx + R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 685057: movsx bx, byte ptr [ecx + edi + 0x11]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 68505d: cmp bx, bp
        if (!R.cL) { pc = 0x685076; continue; } // 685060: jge 0x685076
        pc = 0x685062; continue;
      case 0x685062:
        R.ebx = ((R.ebx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 685062: movsx bx, dl
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 685066: cmp bx, bp
        if (!R.cL) { pc = 0x685076; continue; } // 685069: jge 0x685076
        pc = 0x68506b; continue;
      case 0x68506b:
        R.edx = (((R.m.u16(((R.ecx + R.edi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68506b: movsx edx, word ptr [ecx + edi + 0x19]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 685070: cmp eax, edx
        if (R.cL) { pc = 0x6850bc; continue; } // 685072: jl 0x6850bc
        pc = 0x685074; continue;
      case 0x685074:
        pc = 0x6850b0; continue; // 685074: jmp 0x6850b0
      case 0x685076:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 685076: movsx dx, dl
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 68507a: cmp dx, bp
        if (!R.cL) { pc = 0x68508a; continue; } // 68507d: jge 0x68508a
        pc = 0x68507f; continue;
      case 0x68507f:
        R.edx = (((R.m.u16(((R.ecx + R.edi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68507f: movsx edx, word ptr [ecx + edi + 0x19]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 685084: cmp eax, edx
        if (R.cL) { pc = 0x6850bc; continue; } // 685086: jl 0x6850bc
        pc = 0x685088; continue;
      case 0x685088:
        pc = 0x6850b0; continue; // 685088: jmp 0x6850b0
      case 0x68508a:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68508a: movsx dx, byte ptr [ecx + edi + 0x11]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 685090: cmp dx, bp
        if (!R.cL) { pc = 0x6850a0; continue; } // 685093: jge 0x6850a0
        pc = 0x685095; continue;
      case 0x685095:
        R.edx = (((R.m.u16(((R.ecx + R.edi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 685095: movsx edx, word ptr [ecx + edi + 0x19]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 68509a: cmp eax, edx
        if (!R.zf) { pc = 0x6850bc; continue; } // 68509c: jne 0x6850bc
        pc = 0x68509e; continue;
      case 0x68509e:
        pc = 0x6850b0; continue; // 68509e: jmp 0x6850b0
      case 0x6850a0:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 6850a0: cmp eax, dword ptr [esp + 0x18]
        if (!R.zf) { pc = 0x6850bc; continue; } // 6850a4: jne 0x6850bc
        pc = 0x6850a6; continue;
      case 0x6850a6:
        R.eax = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 6850a6: mov eax, dword ptr [esi + 0xe6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6850ac: test eax, eax
        if (R.zf) { pc = 0x6850bc; continue; } // 6850ae: je 0x6850bc
        pc = 0x6850b0; continue;
      case 0x6850b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6850b0: mov al, byte ptr [ecx + edi + 0x3a]
        R.ecx = (((R.ecx + R.edi + 0x3a) | 0)) | 0; // 6850b4: lea ecx, [ecx + edi + 0x3a]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6850b8: inc al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6850ba: mov byte ptr [ecx], al
        pc = 0x6850bc; continue;
      case 0x6850bc:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6850bc: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6850c0: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 6850c1: cmp ax, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6850c5: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x685015; continue; } // 6850c9: jl 0x685015
        pc = 0x6850cf; continue;
      case 0x6850cf:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6850cf: mov eax, dword ptr [esp + 0x14]
        pc = 0x6850d3; continue;
      case 0x6850d3:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6850d3: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 6850d4: cmp ax, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6850d8: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x684f07; continue; } // 6850dc: jl 0x684f07
        pc = 0x6850e2; continue;
      case 0x6850e2:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6850e2: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 6850e4: cmp word ptr [esi + 0x3e], bx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6850e8: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x685485; continue; } // 6850ec: jle 0x685485
        pc = 0x6850f2; continue;
      case 0x6850f2:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6850f2: movsx eax, byte ptr [esp + 0x13]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6850f7: inc eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6850f8: mov dword ptr [esp + 0x20], eax
        pc = 0x6850fc; continue;
      case 0x6850fc:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6850fc: movsx eax, bx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6850ff: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 685106: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 685108: lea edx, [eax + ecx*4]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 68510b: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68510e: mov eax, dword ptr [esi + 0xb1]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 685114: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 685118: add eax, edi
        R.ecx = (((R.m.u8(((R.eax + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 68511a: movsx ecx, byte ptr [eax + 0x3a]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 68511e: cmp ecx, edx
        if (!R.zf) { pc = 0x68515e; continue; } // 685120: jne 0x68515e
        pc = 0x685122; continue;
      case 0x685122:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685122: mov cl, byte ptr [eax + 0x37]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 685125: cmp cl, 3
        if (R.zf) { pc = 0x6852a0; continue; } // 685128: je 0x6852a0
        pc = 0x68512e; continue;
      case 0x68512e:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 68512e: cmp cl, 0xfe
        if (R.zf) { pc = 0x6852a0; continue; } // 685131: je 0x6852a0
        pc = 0x685137; continue;
      case 0x685137:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfc, 8); // 685137: cmp cl, 0xfc
        if (R.zf) { pc = 0x6852a0; continue; } // 68513a: je 0x6852a0
        pc = 0x685140; continue;
      case 0x685140:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 685140: cmp cl, 5
        if (R.zf) { pc = 0x6852a0; continue; } // 685143: je 0x6852a0
        pc = 0x685149; continue;
      case 0x685149:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0x5); // 685149: mov byte ptr [eax + 0x37], 5
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68514d: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 685150: mov edx, dword ptr [esi]
        R.push(0x0); // 685152: push 0
        R.push(0x0); // 685154: push 0
        R.push((R.eax >>> 0)); // 685156: push eax
        R.push(0x5); // 685157: push 5
        pc = 0x685291; continue; // 685159: jmp 0x685291
      case 0x68515e:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 68515e: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685162: mov cl, byte ptr [ecx + edx - 1]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 685166: test cl, cl
        if (!R.zf) { pc = 0x685204; continue; } // 685168: jne 0x685204
        pc = 0x68516e; continue;
      case 0x68516e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68516e: mov cl, byte ptr [eax + 0x37]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 685171: cmp cl, 0xff
        if (R.zf) { pc = 0x68517f; continue; } // 685174: je 0x68517f
        pc = 0x685176; continue;
      case 0x685176:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 685176: cmp cl, 1
        if (!R.zf) { pc = 0x6852a0; continue; } // 685179: jne 0x6852a0
        pc = 0x68517f; continue;
      case 0x68517f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfc, 8); // 68517f: cmp cl, 0xfc
        if (R.zf) { pc = 0x6852a0; continue; } // 685182: je 0x6852a0
        pc = 0x685188; continue;
      case 0x685188:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 685188: cmp cl, 0xfe
        if (R.zf) { pc = 0x6852a0; continue; } // 68518b: je 0x6852a0
        pc = 0x685191; continue;
      case 0x685191:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685191: mov dx, word ptr [esi + 0xd9]
        R.logic(((R.edx >>> 0) & 0xff) & 0x2, 8); // 685198: test dl, 2
        if (R.zf) { pc = 0x6851ba; continue; } // 68519b: je 0x6851ba
        pc = 0x68519d; continue;
      case 0x68519d:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 68519d: test cl, cl
        if (R.zf) { pc = 0x6852a0; continue; } // 68519f: je 0x6852a0
        pc = 0x6851a5; continue;
      case 0x6851a5:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0x0); // 6851a5: mov byte ptr [eax + 0x37], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6851a9: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6851ac: mov edx, dword ptr [esi]
        R.push(0x0); // 6851ae: push 0
        R.push(0x0); // 6851b0: push 0
        R.push((R.eax >>> 0)); // 6851b2: push eax
        R.push(0x0); // 6851b3: push 0
        pc = 0x685291; continue; // 6851b5: jmp 0x685291
      case 0x6851ba:
        R.logic(((R.edx >>> 0) & 0xff) & 0x4, 8); // 6851ba: test dl, 4
        if (R.zf) { pc = 0x6851dd; continue; } // 6851bd: je 0x6851dd
        pc = 0x6851bf; continue;
      case 0x6851bf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 6851bf: cmp cl, 7
        if (R.zf) { pc = 0x6852a0; continue; } // 6851c2: je 0x6852a0
        pc = 0x6851c8; continue;
      case 0x6851c8:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0x7); // 6851c8: mov byte ptr [eax + 0x37], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6851cc: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6851cf: mov edx, dword ptr [esi]
        R.push(0x0); // 6851d1: push 0
        R.push(0x0); // 6851d3: push 0
        R.push((R.eax >>> 0)); // 6851d5: push eax
        R.push(0x7); // 6851d6: push 7
        pc = 0x685291; continue; // 6851d8: jmp 0x685291
      case 0x6851dd:
        R.logic(((R.edx >>> 0) & 0xff) & 0x8, 8); // 6851dd: test dl, 8
        if (R.zf) { pc = 0x6852a0; continue; } // 6851e0: je 0x6852a0
        pc = 0x6851e6; continue;
      case 0x6851e6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6851e6: cmp cl, 6
        if (R.zf) { pc = 0x6852a0; continue; } // 6851e9: je 0x6852a0
        pc = 0x6851ef; continue;
      case 0x6851ef:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0x6); // 6851ef: mov byte ptr [eax + 0x37], 6
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6851f3: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6851f6: mov edx, dword ptr [esi]
        R.push(0x0); // 6851f8: push 0
        R.push(0x0); // 6851fa: push 0
        R.push((R.eax >>> 0)); // 6851fc: push eax
        R.push(0x6); // 6851fd: push 6
        pc = 0x685291; continue; // 6851ff: jmp 0x685291
      case 0x685204:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 685204: cmp cl, 1
        if (!R.zf) { pc = 0x685225; continue; } // 685207: jne 0x685225
        pc = 0x685209; continue;
      case 0x685209:
        R.sub(R.m.u8(((R.eax + 0x37) | 0) >>> 0), 0xff, 8); // 685209: cmp byte ptr [eax + 0x37], 0xff
        if (!R.zf) { pc = 0x6852a0; continue; } // 68520d: jne 0x6852a0
        pc = 0x685213; continue;
      case 0x685213:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0x1); // 685213: mov byte ptr [eax + 0x37], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685217: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68521a: mov edx, dword ptr [esi]
        R.push(0x0); // 68521c: push 0
        R.push(0x0); // 68521e: push 0
        R.push((R.eax >>> 0)); // 685220: push eax
        R.push(0x1); // 685221: push 1
        pc = 0x685291; continue; // 685223: jmp 0x685291
      case 0x685225:
        R.ecx = (((R.m.u8(((R.eax + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 685225: movsx ecx, byte ptr [eax + 0x39]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685229: mov cl, byte ptr [ecx + edx - 1]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 68522d: cmp cl, 3
        if (!R.zf) { pc = 0x68526f; continue; } // 685230: jne 0x68526f
        pc = 0x685232; continue;
      case 0x685232:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 685232: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 685235: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 685237: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 68523d: push edx
        R.push((R.eax >>> 0)); // 68523e: push eax
        R.call(0x4cd030, { n: 2, thisEcx: true, calleeClean: true }); // 68523f: call 0x4cd030
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 685244: mov ecx, dword ptr [esi + 0xb1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68524a: mov al, byte ptr [edi + ecx + 0x37]
        R.ecx = (((R.edi + R.ecx + 0x37) | 0)) | 0; // 68524e: lea ecx, [edi + ecx + 0x37]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 685252: cmp al, 0xff
        if (R.zf) { pc = 0x68525e; continue; } // 685254: je 0x68525e
        pc = 0x685256; continue;
      case 0x685256:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 685256: cmp al, 2
        if (R.zf) { pc = 0x68525e; continue; } // 685258: je 0x68525e
        pc = 0x68525a; continue;
      case 0x68525a:
        R.sub(((R.eax >>> 0) & 0xff), 0xfc, 8); // 68525a: cmp al, 0xfc
        if (!R.zf) { pc = 0x6852a0; continue; } // 68525c: jne 0x6852a0
        pc = 0x68525e; continue;
      case 0x68525e:
        R.m.w8(((R.ecx) | 0) >>> 0, 0x3); // 68525e: mov byte ptr [ecx], 3
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685261: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 685264: mov edx, dword ptr [esi]
        R.push(0x0); // 685266: push 0
        R.push(0x0); // 685268: push 0
        R.push((R.eax >>> 0)); // 68526a: push eax
        R.push(0x3); // 68526b: push 3
        pc = 0x685291; continue; // 68526d: jmp 0x685291
      case 0x68526f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 68526f: cmp cl, 2
        if (!R.zf) { pc = 0x6852a0; continue; } // 685272: jne 0x6852a0
        pc = 0x685274; continue;
      case 0x685274:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685274: mov cl, byte ptr [eax + 0x37]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 685277: cmp cl, 0xff
        if (R.zf) { pc = 0x685281; continue; } // 68527a: je 0x685281
        pc = 0x68527c; continue;
      case 0x68527c:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 68527c: cmp cl, 0xfe
        if (!R.zf) { pc = 0x6852a0; continue; } // 68527f: jne 0x6852a0
        pc = 0x685281; continue;
      case 0x685281:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0x2); // 685281: mov byte ptr [eax + 0x37], 2
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685285: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 685288: mov edx, dword ptr [esi]
        R.push(0x0); // 68528a: push 0
        R.push(0x0); // 68528c: push 0
        R.push((R.eax >>> 0)); // 68528e: push eax
        R.push(0x2); // 68528f: push 2
        pc = 0x685291; continue;
      case 0x685291:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 685291: mov ecx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 685297: mov eax, dword ptr [edi + ecx]
        R.ecx = ((R.esi >>> 0)) | 0; // 68529a: mov ecx, esi
        R.push((R.eax >>> 0)); // 68529c: push eax
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 68529d: call dword ptr [edx + 0x40]
        pc = 0x6852a0; continue;
      case 0x6852a0:
        R.logic(R.m.u8(((R.esi + 0xd9) | 0) >>> 0) & 0x20, 8); // 6852a0: test byte ptr [esi + 0xd9], 0x20
        if (R.zf) { pc = 0x685346; continue; } // 6852a7: je 0x685346
        pc = 0x6852ad; continue;
      case 0x6852ad:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 6852ad: mov ecx, dword ptr [esi + 0xb1]
        R.edx = (((R.m.u8(((R.esi + 0xc0) | 0) >>> 0)) << 24 >> 24)) | 0; // 6852b3: movsx edx, byte ptr [esi + 0xc0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6852ba: mov al, byte ptr [ecx + edi + 0x39]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6852be: add ecx, edi
        R.ebx = (((R.m.u8(((R.esi + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6852c0: movsx ebx, byte ptr [esi + 0xbe]
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6852c7: movsx ebp, al
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6852ca: add ebx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6852cc: mov dword ptr [esp + 0x18], ecx
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 6852d0: cmp ebp, ebx
        if (R.cLE) { pc = 0x685346; continue; } // 6852d2: jle 0x685346
        pc = 0x6852d4; continue;
      case 0x6852d4:
        R.ebx = (((R.m.u8(((R.esi + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6852d4: movsx ebx, byte ptr [esi + 0xc1]
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6852db: movsx ebp, word ptr [esi + 0x3e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6852df: mov cl, byte ptr [ecx + 0x3a]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 6852e2: sub ebp, ebx
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6852e4: sub ebp, edx
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6852e6: movsx edx, cl
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 6852e9: cmp edx, ebp
        if (!R.cLE) { pc = 0x685346; continue; } // 6852eb: jg 0x685346
        pc = 0x6852ed; continue;
      case 0x6852ed:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6852ed: movsx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6852f1: movsx cx, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6852f5: dec eax
        R.edx = (0x1) | 0; // 6852f6: mov edx, 1
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6852fb: cmp ax, cx
        if (!R.cL) { pc = 0x68531d; continue; } // 6852fe: jge 0x68531d
        pc = 0x685300; continue;
      case 0x685300:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 685300: test edx, edx
        if (R.zf) { pc = 0x685346; continue; } // 685302: je 0x685346
        pc = 0x685304; continue;
      case 0x685304:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 685304: mov ebp, dword ptr [esp + 0x1c]
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 685308: movsx ebx, ax
        R.sub(R.m.u8(((R.ebx + R.ebp) | 0) >>> 0), 0xff, 8); // 68530b: cmp byte ptr [ebx + ebp], 0xff
        if (R.zf) { pc = 0x685313; continue; } // 68530f: je 0x685313
        pc = 0x685311; continue;
      case 0x685311:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 685311: xor edx, edx
        pc = 0x685313; continue;
      case 0x685313:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 685313: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 685314: cmp ax, cx
        if (R.cL) { pc = 0x685300; continue; } // 685317: jl 0x685300
        pc = 0x685319; continue;
      case 0x685319:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 685319: test edx, edx
        if (R.zf) { pc = 0x685346; continue; } // 68531b: je 0x685346
        pc = 0x68531d; continue;
      case 0x68531d:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68531d: mov eax, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.eax + 0x37) | 0) >>> 0), 0xff, 8); // 685321: cmp byte ptr [eax + 0x37], 0xff
        if (!R.zf) { pc = 0x685346; continue; } // 685325: jne 0x685346
        pc = 0x685327; continue;
      case 0x685327:
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0xfe); // 685327: mov byte ptr [eax + 0x37], 0xfe
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68532b: mov cl, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68532e: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 685334: mov eax, dword ptr [esi]
        R.push(0x0); // 685336: push 0
        R.push(0x0); // 685338: push 0
        R.push((R.ecx >>> 0)); // 68533a: push ecx
        R.ecx = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 68533b: mov ecx, dword ptr [edi + edx]
        R.push(0xfffffffe); // 68533e: push -2
        R.push((R.ecx >>> 0)); // 685340: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 685341: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x40) | 0) >>> 0)); // 685343: call dword ptr [eax + 0x40]
        pc = 0x685346; continue;
      case 0x685346:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 685346: mov edx, dword ptr [esi + 0xb1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68534c: mov cl, byte ptr [edi + edx + 0x39]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 685350: lea eax, [edi + edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685353: mov dl, byte ptr [edi + edx + 0x3a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 685357: cmp cl, dl
        if (!R.zf) { pc = 0x68544f; continue; } // 685359: jne 0x68544f
        pc = 0x68535f; continue;
      case 0x68535f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 68535f: cmp cl, 9
        if (!R.cL) { pc = 0x68544f; continue; } // 685362: jge 0x68544f
        pc = 0x685368; continue;
      case 0x685368:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 685368: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x68544f; continue; } // 68536c: jne 0x68544f
        pc = 0x685372; continue;
      case 0x685372:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 685372: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 685375: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 685377: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 685378: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68537d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 685380: test eax, eax
        if (R.zf) { pc = 0x68544f; continue; } // 685382: je 0x68544f
        pc = 0x685388; continue;
      case 0x685388:
        R.sub(R.m.u32(((R.esi + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 685388: cmp dword ptr [esi + 0x1c], -1
        if (!R.zf) { pc = 0x68544f; continue; } // 68538c: jne 0x68544f
        pc = 0x685392; continue;
      case 0x685392:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 685392: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 685398: mov eax, dword ptr [edi + edx]
        R.edx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 68539b: mov edx, dword ptr [0xae2d14]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6853a1: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6853a3: lea ecx, [eax + eax*2]
        R.sub(R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0), 0xffffffff, 32); // 6853a6: cmp dword ptr [edx + ecx*2], -1
        if (!R.zf) { pc = 0x68544f; continue; } // 6853aa: jne 0x68544f
        pc = 0x6853b0; continue;
      case 0x6853b0:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6853b0: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 6853b3: mov eax, dword ptr [ecx + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6853b6: test eax, eax
        if (R.zf) { pc = 0x68544f; continue; } // 6853b8: je 0x68544f
        pc = 0x6853be; continue;
      case 0x6853be:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6853be: mov edx, dword ptr [eax]
        R.ebx = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 6853c0: mov ebx, dword ptr [0x9cf45c]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 6853c6: cmp edx, ebx
        if (R.zf) { pc = 0x68544f; continue; } // 6853c8: je 0x68544f
        pc = 0x6853ce; continue;
      case 0x6853ce:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 6853ce: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6853d1: test eax, eax
        if (R.zf) { pc = 0x68544f; continue; } // 6853d3: je 0x68544f
        pc = 0x6853d5; continue;
      case 0x6853d5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6853d5: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 6853d7: mov edx, dword ptr [0x9cfa10]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6853dd: cmp eax, edx
        if (!R.zf) { pc = 0x68544f; continue; } // 6853df: jne 0x68544f
        pc = 0x6853e1; continue;
      case 0x6853e1:
        R.ecx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 6853e1: mov ecx, dword ptr [ecx + 0x5d]
        R.edx = (((R.esp + 0x12) | 0)) | 0; // 6853e4: lea edx, [esp + 0x12]
        R.eax = (((R.esp + 0x13) | 0)) | 0; // 6853e8: lea eax, [esp + 0x13]
        R.push((R.edx >>> 0)); // 6853ec: push edx
        R.push((R.eax >>> 0)); // 6853ed: push eax
        R.push((R.ecx >>> 0)); // 6853ee: push ecx
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 6853ef: mov ecx, dword ptr [0xde1f58]
        R.call(0x905c60, { n: 3, thisEcx: true, calleeClean: true }); // 6853f5: call 0x905c60
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 6853fa: mov edx, dword ptr [esi + 0xb1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685400: mov cl, byte ptr [edi + edx + 0x39]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 685404: lea eax, [edi + edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685407: mov dl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 68540b: cmp cl, dl
        if (!R.cLE) { pc = 0x685426; continue; } // 68540d: jg 0x685426
        pc = 0x68540f; continue;
      case 0x68540f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68540f: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 685411: mov edx, dword ptr [0xae2d14]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 685417: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 685419: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 68541c: mov eax, dword ptr [0x9cf6e8]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 685421: mov dword ptr [edx + ecx*2], eax
        pc = 0x68544f; continue; // 685424: jmp 0x68544f
      case 0x685426:
        R.ebx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 685426: movsx ebx, byte ptr [esp + 0x12]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68542b: movsx edx, dl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68542e: movsx ecx, cl
        R.edx = (((R.edx + R.ebx + -0x1) | 0)) | 0; // 685431: lea edx, [edx + ebx - 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 685435: cmp ecx, edx
        if (!R.cLE) { pc = 0x68544f; continue; } // 685437: jg 0x68544f
        pc = 0x685439; continue;
      case 0x685439:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 685439: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 68543b: mov ecx, dword ptr [0xae2d14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 685441: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 685443: mov edx, dword ptr [0x9cf6f0]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 685449: lea eax, [eax + eax*2]
        R.m.w32(((R.ecx + R.eax * 2) | 0) >>> 0, (R.edx >>> 0)); // 68544c: mov dword ptr [ecx + eax*2], edx
        pc = 0x68544f; continue;
      case 0x68544f:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68544f: mov eax, dword ptr [esi + 0xb1]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 685455: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 685459: add edi, eax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68545b: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68545d: mov al, byte ptr [edi + 0x3a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685460: mov cl, byte ptr [edi + 0x39]
        R.push((R.eax >>> 0)); // 685463: push eax
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 685464: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 685466: inc al
        R.push((R.ecx >>> 0)); // 685468: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685469: mov cl, byte ptr [esi + 0x44]
        R.push((R.eax >>> 0)); // 68546c: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68546d: mov eax, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 68546f: push ecx
        R.push((R.eax >>> 0)); // 685470: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 685471: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x68) | 0) >>> 0)); // 685473: call dword ptr [edx + 0x68]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 685476: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 685477: cmp bx, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 68547b: mov dword ptr [esp + 0x14], ebx
        if (R.cL) { pc = 0x6850fc; continue; } // 68547f: jl 0x6850fc
        pc = 0x685485; continue;
      case 0x685485:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 685485: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 685489: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 68548a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68548f: add esp, 4
        R.ebp = (R.pop()) | 0; // 685492: pop ebp
        R.ebx = (R.pop()) | 0; // 685493: pop ebx
        pc = 0x685494; continue;
      case 0x685494:
        R.edi = (R.pop()) | 0; // 685494: pop edi
        R.esi = (R.pop()) | 0; // 685495: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 685496: add esp, 0x214
        return R.ret(0); // 68549c: ret 
      default: throw new Error(`f_684cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
