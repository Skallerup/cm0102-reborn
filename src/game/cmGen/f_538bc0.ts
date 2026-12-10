// 0x538bc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53a610=6, 53aa10=3, 8b3640=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_538bc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x538bc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x538bc0:
        R.esp = (R.sub((R.esp >>> 0), 0x274, 32)) | 0; // 538bc0: sub esp, 0x274
        R.push((R.ebx >>> 0)); // 538bc6: push ebx
        R.push((R.esi >>> 0)); // 538bc7: push esi
        R.esi = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 538bc8: mov esi, dword ptr [esp + 0x280]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 538bcf: xor ebx, ebx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 538bd1: cmp esi, ebx
        R.push((R.edi >>> 0)); // 538bd3: push edi
        if (R.zf) { pc = 0x538eac; continue; } // 538bd4: je 0x538eac
        pc = 0x538bda; continue;
      case 0x538bda:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 538bda: mov edi, dword ptr [esi + 0x61]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 538bdd: cmp edi, ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 538bdf: mov dword ptr [esp + 0x2c], edi
        if (R.zf) { pc = 0x538eac; continue; } // 538be3: je 0x538eac
        pc = 0x538be9; continue;
      case 0x538be9:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 538be9: mov ecx, dword ptr [0xde1f44]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 538bef: cmp ecx, ebx
        if (R.zf) { pc = 0x538bfa; continue; } // 538bf1: je 0x538bfa
        pc = 0x538bf3; continue;
      case 0x538bf3:
        R.push((R.ebx >>> 0)); // 538bf3: push ebx
        R.push((R.esi >>> 0)); // 538bf4: push esi
        R.call(0x8b3640, { n: 2, thisEcx: true, calleeClean: true }); // 538bf5: call 0x8b3640
        pc = 0x538bfa; continue;
      case 0x538bfa:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 538bfa: lea eax, [esp + 0xf]
        R.push((R.ebp >>> 0)); // 538bfe: push ebp
        R.ecx = (((R.esp + 0x27) | 0)) | 0; // 538bff: lea ecx, [esp + 0x27]
        R.push((R.eax >>> 0)); // 538c03: push eax
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 538c04: lea edx, [esp + 0x1b]
        R.push((R.ecx >>> 0)); // 538c08: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 538c09: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 538c0d: push edx
        R.push((R.eax >>> 0)); // 538c0e: push eax
        R.push((R.esi >>> 0)); // 538c0f: push esi
        R.push((R.edi >>> 0)); // 538c10: push edi
        R.call(0x53a610, { n: 6, thisEcx: false, calleeClean: false }); // 538c11: call 0x53a610
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538c16: mov al, byte ptr [esp + 0x2f]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 538c1a: add esp, 0x18
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 538c1d: add al, 2
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 538c1f: mov byte ptr [esp + 0x15], 0
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538c24: mov byte ptr [esp + 0x16], al
        pc = 0x538c2c; continue; // 538c28: jmp 0x538c2c
      case 0x538c2a:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 538c2a: xor ebx, ebx
        pc = 0x538c2c; continue;
      case 0x538c2c:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 538c2c: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 538c30: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1e); // 538c34: mov dword ptr [esp + 0x2c], 0x1e
        pc = 0x538c3c; continue;
      case 0x538c3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538c3c: mov cl, byte ptr [esp + 0x16]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538c40: mov al, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 538c44: cmp cl, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 538c46: mov dword ptr [esp + 0x20], ebx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 538c4a: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0xff); // 538c4f: mov byte ptr [esp + 0x14], 0xff
        if (!R.cL) { pc = 0x538cd3; continue; } // 538c54: jge 0x538cd3
        pc = 0x538c56; continue;
      case 0x538c56:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538c56: movsx eax, cl
        R.edx = (((R.esp + R.eax + 0x34) | 0)) | 0; // 538c59: lea edx, [esp + eax + 0x34]
        R.esi = (((R.esp + R.eax * 4 + 0xf4) | 0)) | 0; // 538c5d: lea esi, [esp + eax*4 + 0xf4]
        R.ebx = (((R.edx + R.eax * 2) | 0)) | 0; // 538c64: lea ebx, [edx + eax*2]
        pc = 0x538c67; continue;
      case 0x538c67:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538c67: mov bp, word ptr [ebx]
        R.edi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 538c6a: movsx edi, bp
        R.eax = ((R.edi >>> 0)) | 0; // 538c6d: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 538c6f: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 538c70: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538c72: sub eax, edx
        R.edx = ((R.eax >>> 0)) | 0; // 538c74: mov edx, eax
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 538c76: movsx eax, word ptr [esp + 0x2c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 538c7b: cmp edx, eax
        if (!R.cLE) { pc = 0x538c9b; continue; } // 538c7d: jg 0x538c9b
        pc = 0x538c7f; continue;
      case 0x538c7f:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 538c7f: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538c83: mov al, byte ptr [esp + 0x12]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 538c87: add edx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538c89: inc al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 538c8b: mov dword ptr [esp + 0x20], edx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538c8f: mov byte ptr [esp + 0x12], al
        R.m.w32(((R.esi) | 0) >>> 0, 0x1); // 538c93: mov dword ptr [esi], 1
        pc = 0x538cba; continue; // 538c99: jmp 0x538cba
      case 0x538c9b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538c9b: mov al, byte ptr [esp + 0x14]
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 538c9f: mov dword ptr [esi], 0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 538ca5: cmp al, 0xff
        if (R.zf) { pc = 0x538cb6; continue; } // 538ca7: je 0x538cb6
        pc = 0x538ca9; continue;
      case 0x538ca9:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538ca9: movsx eax, al
        R.edx = (((R.esp + R.eax + 0x34) | 0)) | 0; // 538cac: lea edx, [esp + eax + 0x34]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 16); // 538cb0: cmp bp, word ptr [edx + eax*2]
        if (R.cLE) { pc = 0x538cba; continue; } // 538cb4: jle 0x538cba
        pc = 0x538cb6; continue;
      case 0x538cb6:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 538cb6: mov byte ptr [esp + 0x14], cl
        pc = 0x538cba; continue;
      case 0x538cba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538cba: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538cbe: inc cl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 538cc0: add esi, 4
        R.ebx = (R.add((R.ebx >>> 0), 0x3, 32)) | 0; // 538cc3: add ebx, 3
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 538cc6: cmp cl, al
        if (R.cL) { pc = 0x538c67; continue; } // 538cc8: jl 0x538c67
        pc = 0x538cca; continue;
      case 0x538cca:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0xc, 8); // 538cca: cmp byte ptr [esp + 0x12], 0xc
        if (!R.cL) { pc = 0x538cea; continue; } // 538ccf: jge 0x538cea
        pc = 0x538cd1; continue;
      case 0x538cd1:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 538cd1: xor ebx, ebx
        pc = 0x538cd3; continue;
      case 0x538cd3:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 538cd3: mov ecx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538cd7: mov al, byte ptr [esp + 0x12]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 538cdb: add ecx, 5
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 538cde: cmp al, 0xc
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 538ce0: mov dword ptr [esp + 0x2c], ecx
        if (R.cL) { pc = 0x538c3c; continue; } // 538ce4: jl 0x538c3c
        pc = 0x538cea; continue;
      case 0x538cea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538cea: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 538cee: cmp al, 0xff
        if (R.cLE) { pc = 0x538d00; continue; } // 538cf0: jle 0x538d00
        pc = 0x538cf2; continue;
      case 0x538cf2:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538cf2: movsx eax, al
        R.m.w32(((R.esp + R.eax * 4 + 0xf4) | 0) >>> 0, 0x1); // 538cf5: mov dword ptr [esp + eax*4 + 0xf4], 1
        pc = 0x538d00; continue;
      case 0x538d00:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 538d00: mov eax, dword ptr [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538d04: mov bl, byte ptr [esp + 0x16]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 538d08: movsx ecx, byte ptr [esp + 0x12]
        R.edx = R.eax < 0 ? -1 : 0; // 538d0d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 538d0e: idiv ecx
        R.ebp = (0xffffffec) | 0; // 538d10: mov ebp, 0xffffffec
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 538d15: sub ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538d17: mov al, byte ptr [esp + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 538d1b: cmp bl, al
        if (!R.cL) { pc = 0x538dfd; continue; } // 538d1d: jge 0x538dfd
        pc = 0x538d23; continue;
      case 0x538d23:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538d23: movsx eax, bl
        R.edx = (((R.esp + R.eax + 0x34) | 0)) | 0; // 538d26: lea edx, [esp + eax + 0x34]
        R.edi = (((R.esp + R.eax * 4 + 0xf4) | 0)) | 0; // 538d2a: lea edi, [esp + eax*4 + 0xf4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 538d31: lea esi, [edx + eax*2]
        pc = 0x538d34; continue;
      case 0x538d34:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x14) | 0) >>> 0), 8); // 538d34: cmp bl, byte ptr [esp + 0x14]
        if (R.zf) { pc = 0x538de9; continue; } // 538d38: je 0x538de9
        pc = 0x538d3e; continue;
      case 0x538d3e:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x1, 32); // 538d3e: cmp dword ptr [edi], 1
        if (!R.zf) { pc = 0x538d74; continue; } // 538d41: jne 0x538d74
        pc = 0x538d43; continue;
      case 0x538d43:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538d43: mov ax, word ptr [esi]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 538d46: add ax, bp
        R.sub(((R.eax >>> 0) & 0xffff), 0xff83, 16); // 538d49: cmp ax, 0xff83
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538d4d: mov word ptr [esi], ax
        if (!R.cL) { pc = 0x538d5c; continue; } // 538d50: jge 0x538d5c
        pc = 0x538d52; continue;
      case 0x538d52:
        R.eax = (0xffffff83) | 0; // 538d52: mov eax, 0xffffff83
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538d57: mov word ptr [esi], ax
        pc = 0x538dd6; continue; // 538d5a: jmp 0x538dd6
      case 0x538d5c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d, 16); // 538d5c: cmp ax, 0x7d
        if (R.cLE) { pc = 0x538d6c; continue; } // 538d60: jle 0x538d6c
        pc = 0x538d62; continue;
      case 0x538d62:
        R.eax = (0x7d) | 0; // 538d62: mov eax, 0x7d
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538d67: mov word ptr [esi], ax
        pc = 0x538dd6; continue; // 538d6a: jmp 0x538dd6
      case 0x538d6c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 538d6c: movsx eax, ax
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538d6f: mov word ptr [esi], ax
        pc = 0x538dd6; continue; // 538d72: jmp 0x538dd6
      case 0x538d74:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538d74: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 538d78: test al, al
        if (!R.zf) { pc = 0x538dd0; continue; } // 538d7a: jne 0x538dd0
        pc = 0x538d7c; continue;
      case 0x538d7c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538d7c: mov ax, word ptr [esi]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 538d7f: test ax, ax
        if (R.cLE) { pc = 0x538dd0; continue; } // 538d82: jle 0x538dd0
        pc = 0x538d84; continue;
      case 0x538d84:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 538d84: mov ecx, dword ptr [esp + 0x30]
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0xf, 8); // 538d88: cmp byte ptr [ecx + 0xf], 0xf
        if (!R.cL) { pc = 0x538dd0; continue; } // 538d8c: jge 0x538dd0
        pc = 0x538d8e; continue;
      case 0x538d8e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x11, 8); // 538d8e: cmp bl, 0x11
        if (R.cL) { pc = 0x538db8; continue; } // 538d91: jl 0x538db8
        pc = 0x538d93; continue;
      case 0x538d93:
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 538d93: cmp bl, 0x12
        if (!R.cLE) { pc = 0x538db8; continue; } // 538d96: jg 0x538db8
        pc = 0x538d98; continue;
      case 0x538d98:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 1, 32)); // 538d98: inc dword ptr [esp + 0x1c]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 538d9c: movsx edx, ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 538d9f: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 538da3: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1.75; // 538da7: fmul qword ptr [0x968f98]
        R.ftol(); // 538dad: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.eax >>> 0), 32)); // 538db2: add dword ptr [esp + 0x18], eax
        pc = 0x538dd6; continue; // 538db6: jmp 0x538dd6
      case 0x538db8:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 538db8: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 538dbc: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 538dc0: movsx eax, ax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 538dc3: inc edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 538dc4: add ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 538dc6: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 538dca: mov dword ptr [esp + 0x18], ecx
        pc = 0x538dd6; continue; // 538dce: jmp 0x538dd6
      case 0x538dd0:
        R.m.w32(((R.edi) | 0) >>> 0, 0x1); // 538dd0: mov dword ptr [edi], 1
        pc = 0x538dd6; continue;
      case 0x538dd6:
        R.sub(R.m.u16(((R.esp + 0x34) | 0) >>> 0), 0xf, 16); // 538dd6: cmp word ptr [esp + 0x34], 0xf
        if (!R.cL) { pc = 0x538de9; continue; } // 538ddc: jge 0x538de9
        pc = 0x538dde; continue;
      case 0x538dde:
        R.sub(R.m.u8(((R.esi + 0x2) | 0) >>> 0), 0x1, 8); // 538dde: cmp byte ptr [esi + 2], 1
        if (!R.zf) { pc = 0x538de9; continue; } // 538de2: jne 0x538de9
        pc = 0x538de4; continue;
      case 0x538de4:
        R.m.w16(((R.esi) | 0) >>> 0, 0xff88); // 538de4: mov word ptr [esi], 0xff88
        pc = 0x538de9; continue;
      case 0x538de9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538de9: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538ded: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 538def: add edi, 4
        R.esi = (R.add((R.esi >>> 0), 0x3, 32)) | 0; // 538df2: add esi, 3
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 538df5: cmp bl, al
        if (R.cL) { pc = 0x538d34; continue; } // 538df7: jl 0x538d34
        pc = 0x538dfd; continue;
      case 0x538dfd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538dfd: mov bl, byte ptr [esp + 0x16]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 538e01: cmp bl, al
        if (!R.cL) { pc = 0x538e49; continue; } // 538e03: jge 0x538e49
        pc = 0x538e05; continue;
      case 0x538e05:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 538e05: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 538e09: mov esi, dword ptr [esp + 0x1c]
        pc = 0x538e0d; continue;
      case 0x538e0d:
        R.sub((R.esi >>> 0), 0x1, 32); // 538e0d: cmp esi, 1
        if (R.cLE) { pc = 0x538e49; continue; } // 538e10: jle 0x538e49
        pc = 0x538e12; continue;
      case 0x538e12:
        R.sub((R.edi >>> 0), 0x55, 32); // 538e12: cmp edi, 0x55
        if (R.cLE) { pc = 0x538e49; continue; } // 538e15: jle 0x538e49
        pc = 0x538e17; continue;
      case 0x538e17:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538e17: movsx eax, bl
        R.sub(R.m.u32(((R.esp + R.eax * 4 + 0xf4) | 0) >>> 0), 0x1, 32); // 538e1a: cmp dword ptr [esp + eax*4 + 0xf4], 1
        if (R.zf) { pc = 0x538e3f; continue; } // 538e22: je 0x538e3f
        pc = 0x538e24; continue;
      case 0x538e24:
        R.ecx = (((R.esp + R.eax + 0x34) | 0)) | 0; // 538e24: lea ecx, [esp + eax + 0x34]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 538e28: lea ecx, [ecx + eax*2]
        R.eax = (((R.edi + -0x55) | 0)) | 0; // 538e2b: lea eax, [edi - 0x55]
        R.edx = R.eax < 0 ? -1 : 0; // 538e2e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 538e2f: idiv esi
        R.m.w16(((R.ecx) | 0) >>> 0, R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 538e31: sub word ptr [ecx], ax
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 538e34: cmp word ptr [ecx], 0
        if (!R.cL) { pc = 0x538e3f; continue; } // 538e38: jge 0x538e3f
        pc = 0x538e3a; continue;
      case 0x538e3a:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 538e3a: mov word ptr [ecx], 0
        pc = 0x538e3f; continue;
      case 0x538e3f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538e3f: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538e43: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 538e45: cmp bl, al
        if (R.cL) { pc = 0x538e0d; continue; } // 538e47: jl 0x538e0d
        pc = 0x538e49; continue;
      case 0x538e49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538e49: mov al, byte ptr [esp + 0x15]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538e4d: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 538e4f: cmp al, 2
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538e51: mov byte ptr [esp + 0x15], al
        if (R.cL) { pc = 0x538c2a; continue; } // 538e55: jl 0x538c2a
        pc = 0x538e5b; continue;
      case 0x538e5b:
        R.edi = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 538e5b: mov edi, dword ptr [esp + 0x288]
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 538e62: mov esi, dword ptr [esp + 0x30]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 538e66: lea edx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 538e6a: push edx
        R.push((R.edi >>> 0)); // 538e6b: push edi
        R.push((R.esi >>> 0)); // 538e6c: push esi
        R.call(0x53aa10, { n: 3, thisEcx: false, calleeClean: false }); // 538e6d: call 0x53aa10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538e72: mov al, byte ptr [esi + 0xf]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 538e75: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 538e78: cmp al, 0xf
        R.ebp = (R.pop()) | 0; // 538e7a: pop ebp
        if (R.cL) { pc = 0x538e9a; continue; } // 538e7b: jl 0x538e9a
        pc = 0x538e7d; continue;
      case 0x538e7d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538e7d: mov cl, byte ptr [esi + 0x3a]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538e80: mov bl, byte ptr [esi + 0x2a]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538e83: movsx eax, bl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538e86: movsx edx, cl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538e89: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 538e8b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538e8c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 538e8e: sar eax, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538e90: sub bl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538e92: sub cl, al
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 538e94: mov byte ptr [esi + 0x2a], bl
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 538e97: mov byte ptr [esi + 0x3a], cl
        pc = 0x538e9a; continue;
      case 0x538e9a:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 538e9a: mov ecx, dword ptr [0xde1f44]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 538ea0: test ecx, ecx
        if (R.zf) { pc = 0x538eac; continue; } // 538ea2: je 0x538eac
        pc = 0x538ea4; continue;
      case 0x538ea4:
        R.push(0x1); // 538ea4: push 1
        R.push((R.edi >>> 0)); // 538ea6: push edi
        R.call(0x8b3640, { n: 2, thisEcx: true, calleeClean: true }); // 538ea7: call 0x8b3640
        pc = 0x538eac; continue;
      case 0x538eac:
        R.edi = (R.pop()) | 0; // 538eac: pop edi
        R.esi = (R.pop()) | 0; // 538ead: pop esi
        R.ebx = (R.pop()) | 0; // 538eae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x274, 32)) | 0; // 538eaf: add esp, 0x274
        return R.ret(0); // 538eb5: ret 
      default: throw new Error(`f_538bc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
