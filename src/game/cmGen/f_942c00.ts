// 0x942c00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 941580=5, 9415c0=0, 9415e0=7, 941620=0, 941730=0, 944180=2, 9443a0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_942c00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x942c00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x942c00:
        R.push((R.ebx >>> 0)); // 942c00: push ebx
        R.push((R.ebp >>> 0)); // 942c01: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 942c02: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 942c06: push esi
        R.push((R.edi >>> 0)); // 942c07: push edi
        R.push(0x2c); // 942c08: push 0x2c
        R.push((R.ebp >>> 0)); // 942c0a: push ebp
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 942c0b: call 0x9443a0
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 942c10: mov ebx, dword ptr [esp + 0x28]
        R.esi = ((R.eax >>> 0)) | 0; // 942c14: mov esi, eax
        R.push((R.ebx >>> 0)); // 942c16: push ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 942c17: mov dword ptr [esi], ebp
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 942c19: call 0x9415c0
        R.push((R.ebx >>> 0)); // 942c1e: push ebx
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942c1f: mov word ptr [esi + 4], ax
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 942c23: call 0x9415c0
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942c28: mov word ptr [esi + 6], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 942c2c: movsx eax, ax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 942c2f: shl eax, 2
        R.push((R.eax >>> 0)); // 942c32: push eax
        R.push((R.ebp >>> 0)); // 942c33: push ebp
        R.call(0x9443a0, { n: 6, thisEcx: false, calleeClean: false }); // 942c34: call 0x9443a0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 942c39: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 942c3b: add esp, 0x18
        R.sub(R.m.u16(((R.esi + 0x6) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 942c3e: cmp word ptr [esi + 6], di
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 942c42: mov dword ptr [esi + 8], eax
        if (R.cLE) { pc = 0x942c94; continue; } // 942c45: jle 0x942c94
        pc = 0x942c47; continue;
      case 0x942c47:
        R.push(0x8); // 942c47: push 8
        R.push((R.ebp >>> 0)); // 942c49: push ebp
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 942c4a: call 0x9443a0
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942c4f: mov ecx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 942c52: push ebx
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 942c53: mov dword ptr [ecx + edi*4], eax
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 942c56: call 0x9415c0
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942c5b: mov edx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 942c5e: push ebx
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 942c5f: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942c62: mov word ptr [ecx], ax
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 942c65: call 0x9415c0
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942c6a: mov edx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 942c6d: push ebx
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 942c6e: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942c71: mov word ptr [ecx + 2], ax
        R.call(0x941580, { n: 5, thisEcx: false, calleeClean: false }); // 942c75: call 0x941580
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942c7a: mov edx, dword ptr [esi + 8]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 942c7d: and eax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 942c82: add esp, 0x14
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 942c85: mov ecx, dword ptr [edx + edi*4]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 942c88: inc edi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 942c89: mov dword ptr [ecx + 4], eax
        R.edx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 942c8c: movsx edx, word ptr [esi + 6]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 942c90: cmp edi, edx
        if (R.cL) { pc = 0x942c47; continue; } // 942c92: jl 0x942c47
        pc = 0x942c94; continue;
      case 0x942c94:
        R.push((R.ebx >>> 0)); // 942c94: push ebx
        R.call(0x941730, { n: 0, thisEcx: false, calleeClean: false }); // 942c95: call 0x941730
        R.push((R.ebx >>> 0)); // 942c9a: push ebx
        R.call(0x941620, { n: 0, thisEcx: false, calleeClean: false }); // 942c9b: call 0x941620
        R.push((R.eax >>> 0)); // 942ca0: push eax
        R.push((R.ebp >>> 0)); // 942ca1: push ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 942ca2: mov dword ptr [esi + 0x10], eax
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 942ca5: call 0x9443a0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 942caa: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 942cad: mov dword ptr [esi + 0xc], eax
        R.push((R.ecx >>> 0)); // 942cb0: push ecx
        R.push((R.eax >>> 0)); // 942cb1: push eax
        R.push((R.ebx >>> 0)); // 942cb2: push ebx
        R.call(0x9415e0, { n: 7, thisEcx: false, calleeClean: false }); // 942cb3: call 0x9415e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942cb8: mov dx, word ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 942cbd: add esp, 0x1c
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 942cc0: xor edi, edi
        R.m.w16(((R.esi + 0x14) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 942cc2: mov word ptr [esi + 0x14], di
        pc = 0x942cc6; continue;
      case 0x942cc6:
        R.eax = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 942cc6: movsx eax, word ptr [esi + 6]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 942cca: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 942ccc: test eax, eax
        if (R.cLE) { pc = 0x942d86; continue; } // 942cce: jle 0x942d86
        pc = 0x942cd4; continue;
      case 0x942cd4:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942cd4: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 942cd7: mov dword ptr [esp + 0x1c], eax
        pc = 0x942cdb; continue;
      case 0x942cdb:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 942cdb: mov ecx, dword ptr [esp + 0x1c]
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 942cdf: mov ebx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 942ce2: mov ecx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 942ce4: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 942ce7: add eax, ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 942ce9: xor ebx, ebx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 942ceb: test edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942ced: mov bl, byte ptr [eax + 1]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942cf0: mov bh, byte ptr [eax]
        R.eax = ((R.ebx >>> 0)) | 0; // 942cf2: mov eax, ebx
        if (!R.zf) { pc = 0x942d3f; continue; } // 942cf4: jne 0x942d3f
        pc = 0x942cf6; continue;
      case 0x942cf6:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 942cf6: test ax, ax
        if (R.zf) { pc = 0x942d07; continue; } // 942cf9: je 0x942d07
        pc = 0x942cfb; continue;
      case 0x942cfb:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 942cfb: cmp ax, 4
        if (R.zf) { pc = 0x942d07; continue; } // 942cff: je 0x942d07
        pc = 0x942d01; continue;
      case 0x942d01:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 942d01: cmp ax, 6
        if (!R.zf) { pc = 0x942d63; continue; } // 942d05: jne 0x942d63
        pc = 0x942d07; continue;
      case 0x942d07:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942d07: mov bx, word ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942d0c: xor eax, eax
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 942d0e: cmp word ptr [ecx], bx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 942d11: sete al
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 942d14: xor ebx, ebx
        R.sub(R.m.u16(((R.ecx + 0x2) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 942d16: cmp word ptr [ecx + 2], dx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 942d1a: sete bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 942d1d: test eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 942d1f: mov ecx, ebx
        if (R.zf) { pc = 0x942d30; continue; } // 942d21: je 0x942d30
        pc = 0x942d23; continue;
      case 0x942d23:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 942d23: test ecx, ecx
        if (!R.zf) { pc = 0x942d7d; continue; } // 942d25: jne 0x942d7d
        pc = 0x942d27; continue;
      case 0x942d27:
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 942d27: cmp dx, 0xffff
        if (R.zf) { pc = 0x942d7d; continue; } // 942d2c: je 0x942d7d
        pc = 0x942d2e; continue;
      case 0x942d2e:
        pc = 0x942d63; continue; // 942d2e: jmp 0x942d63
      case 0x942d30:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 942d30: test ecx, ecx
        if (R.zf) { pc = 0x942d63; continue; } // 942d32: je 0x942d63
        pc = 0x942d34; continue;
      case 0x942d34:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0xffff, 16); // 942d34: cmp word ptr [esp + 0x18], 0xffff
        if (R.zf) { pc = 0x942d7d; continue; } // 942d3b: je 0x942d7d
        pc = 0x942d3d; continue;
      case 0x942d3d:
        pc = 0x942d63; continue; // 942d3d: jmp 0x942d63
      case 0x942d3f:
        R.sub((R.edi >>> 0), 0x1, 32); // 942d3f: cmp edi, 1
        if (!R.zf) { pc = 0x942d4b; continue; } // 942d42: jne 0x942d4b
        pc = 0x942d44; continue;
      case 0x942d44:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 942d44: test ax, ax
        if (R.zf) { pc = 0x942d7d; continue; } // 942d47: je 0x942d7d
        pc = 0x942d49; continue;
      case 0x942d49:
        pc = 0x942d63; continue; // 942d49: jmp 0x942d63
      case 0x942d4b:
        R.sub((R.edi >>> 0), 0x2, 32); // 942d4b: cmp edi, 2
        if (!R.zf) { pc = 0x942d58; continue; } // 942d4e: jne 0x942d58
        pc = 0x942d50; continue;
      case 0x942d50:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 942d50: cmp ax, 6
        if (R.zf) { pc = 0x942d7d; continue; } // 942d54: je 0x942d7d
        pc = 0x942d56; continue;
      case 0x942d56:
        pc = 0x942d63; continue; // 942d56: jmp 0x942d63
      case 0x942d58:
        R.sub((R.edi >>> 0), 0x3, 32); // 942d58: cmp edi, 3
        if (!R.zf) { pc = 0x942d63; continue; } // 942d5b: jne 0x942d63
        pc = 0x942d5d; continue;
      case 0x942d5d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 942d5d: cmp ax, 4
        if (R.zf) { pc = 0x942d7d; continue; } // 942d61: je 0x942d7d
        pc = 0x942d63; continue;
      case 0x942d63:
        R.eax = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 942d63: movsx eax, word ptr [esi + 6]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 942d67: mov ebx, dword ptr [esp + 0x1c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 942d6b: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 942d6c: add ebx, 4
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 942d6f: cmp ebp, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 942d71: mov dword ptr [esp + 0x1c], ebx
        if (R.cL) { pc = 0x942cdb; continue; } // 942d75: jl 0x942cdb
        pc = 0x942d7b; continue;
      case 0x942d7b:
        pc = 0x942d86; continue; // 942d7b: jmp 0x942d86
      case 0x942d7d:
        R.edi = (0x3e7) | 0; // 942d7d: mov edi, 0x3e7
        R.m.w16(((R.esi + 0x14) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 942d82: mov word ptr [esi + 0x14], bp
        pc = 0x942d86; continue;
      case 0x942d86:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 942d86: inc edi
        R.sub((R.edi >>> 0), 0x3, 32); // 942d87: cmp edi, 3
        if (R.cLE) { pc = 0x942cc6; continue; } // 942d8a: jle 0x942cc6
        pc = 0x942d90; continue;
      case 0x942d90:
        R.edx = (((R.m.u16(((R.esi + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942d90: movsx edx, word ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942d94: mov eax, dword ptr [esi + 8]
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 942d97: mov ebx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 942d9a: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942d9d: xor edx, edx
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 942d9f: mov eax, dword ptr [ecx + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.eax + R.ebx + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942da2: movzx cx, byte ptr [eax + ebx + 1]
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.eax + R.ebx) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942da8: mov dh, byte ptr [eax + ebx]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 942dab: add eax, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 942dad: or ecx, edx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 942daf: test cx, cx
        R.m.w16(((R.esi + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 942db2: mov word ptr [esi + 0x16], cx
        if (R.zf) { pc = 0x942dd6; continue; } // 942db6: je 0x942dd6
        pc = 0x942db8; continue;
      case 0x942db8:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x6, 16); // 942db8: cmp cx, 6
        if (R.zf) { pc = 0x942dd6; continue; } // 942dbc: je 0x942dd6
        pc = 0x942dbe; continue;
      case 0x942dbe:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x4, 16); // 942dbe: cmp cx, 4
        if (R.zf) { pc = 0x942dd6; continue; } // 942dc2: je 0x942dd6
        pc = 0x942dc4; continue;
      case 0x942dc4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 942dc4: mov eax, dword ptr [esp + 0x14]
        R.push(0x2725); // 942dc8: push 0x2725
        R.push((R.eax >>> 0)); // 942dcd: push eax
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 942dce: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 942dd3: add esp, 8
        pc = 0x942dd6; continue;
      case 0x942dd6:
        R.edx = ((R.edx & 0xffffff00) | (((0x30) & 0xff) << 0)) | 0; // 942dd6: mov dl, 0x30
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 942dd8: lea ecx, [esi + 0x18]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 942ddb: mov byte ptr [esp + 0x18], dl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 942ddf: mov dword ptr [esp + 0x1c], ecx
        pc = 0x942de3; continue;
      case 0x942de3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942de3: mov ax, word ptr [esi + 0x16]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 942de7: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 942de9: test ax, ax
        R.edi = ((R.edi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 942dec: movsx di, dl
        if (!R.zf) { pc = 0x942e20; continue; } // 942df0: jne 0x942e20
        pc = 0x942df2; continue;
      case 0x942df2:
        R.sub(((R.edi >>> 0) & 0xffff), 0x100, 16); // 942df2: cmp di, 0x100
        if (!R.cf) { pc = 0x942f13; continue; } // 942df7: jae 0x942f13
        pc = 0x942dfd; continue;
      case 0x942dfd:
        R.eax = (((R.m.u16(((R.esi + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942dfd: movsx eax, word ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942e01: mov ecx, dword ptr [esi + 8]
        R.edi = (R.logic((R.edi >>> 0) & 0xffff, 32)) | 0; // 942e04: and edi, 0xffff
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 942e0a: mov eax, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 942e0d: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 942e10: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 942e13: add ecx, edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ecx + R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942e15: movzx cx, byte ptr [ecx + eax + 6]
        pc = 0x942f13; continue; // 942e1b: jmp 0x942f13
      case 0x942e20:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 942e20: cmp ax, 6
        if (!R.zf) { pc = 0x942e78; continue; } // 942e24: jne 0x942e78
        pc = 0x942e26; continue;
      case 0x942e26:
        R.ecx = (((R.m.u16(((R.esi + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942e26: movsx ecx, word ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942e2a: mov eax, dword ptr [esi + 8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 942e2d: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 942e2f: xor ebp, ebp
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 942e31: mov ecx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 942e34: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 942e37: mov ecx, dword ptr [esi + 0xc]
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 942e3a: lea eax, [eax + ecx + 6]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942e3e: movzx cx, byte ptr [eax]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942e42: inc eax
        R.ebx = ((R.ebx & 0xffff00ff) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942e43: mov bh, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942e45: mov bl, byte ptr [eax]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942e47: inc eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 942e48: mov ecx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 942e4a: xor ebx, ebx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 942e4c: sub edi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942e4e: movzx cx, byte ptr [eax]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942e52: inc eax
        R.ebx = ((R.ebx & 0xffff00ff) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942e53: mov bh, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942e55: mov bl, byte ptr [eax]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 942e57: cmp di, bx
        if (!R.cf) { pc = 0x942e71; continue; } // 942e5a: jae 0x942e71
        pc = 0x942e5c; continue;
      case 0x942e5c:
        R.edi = (R.logic((R.edi >>> 0) & 0xffff, 32)) | 0; // 942e5c: and edi, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 942e62: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.m.u8(((R.eax + R.edi * 2 + 0x1) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942e64: mov ch, byte ptr [eax + edi*2 + 1]
        R.eax = (((R.eax + R.edi * 2 + 0x1) | 0)) | 0; // 942e68: lea eax, [eax + edi*2 + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942e6c: mov cl, byte ptr [eax + 1]
        R.ebp = ((R.ecx >>> 0)) | 0; // 942e6f: mov ebp, ecx
        pc = 0x942e71; continue;
      case 0x942e71:
        R.ecx = ((R.ebp >>> 0)) | 0; // 942e71: mov ecx, ebp
        pc = 0x942f13; continue; // 942e73: jmp 0x942f13
      case 0x942e78:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 942e78: cmp ax, 4
        if (!R.zf) { pc = 0x942f13; continue; } // 942e7c: jne 0x942f13
        pc = 0x942e82; continue;
      case 0x942e82:
        R.edx = (((R.m.u16(((R.esi + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942e82: movsx edx, word ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 942e86: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 942e89: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 942e8c: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 942e8f: mov edx, dword ptr [ecx + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edx + R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942e92: movzx cx, byte ptr [edx + eax + 6]
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 942e98: lea eax, [edx + eax + 6]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942e9c: xor edx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942e9e: inc eax
        R.edx = ((R.edx & 0xffff00ff) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942e9f: mov dh, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942ea1: mov dl, byte ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 942ea3: add eax, 7
        R.ebp = ((R.edx >>> 0)) | 0; // 942ea6: mov ebp, edx
        pc = 0x942ea8; continue;
      case 0x942ea8:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942ea8: movzx cx, byte ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942eac: xor edx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942eae: inc eax
        R.edx = ((R.edx & 0xffff00ff) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942eaf: mov dh, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942eb1: mov dl, byte ptr [eax]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942eb3: inc eax
        R.ecx = ((R.edx >>> 0)) | 0; // 942eb4: mov ecx, edx
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 942eb6: cmp di, cx
        if (!R.cBE) { pc = 0x942ea8; continue; } // 942eb9: ja 0x942ea8
        pc = 0x942ebb; continue;
      case 0x942ebb:
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffff, 32)) | 0; // 942ebb: and ebp, 0xffff
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942ec1: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 942ec3: add eax, ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 942ec5: xor ecx, ecx
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942ec7: mov dh, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942ec9: mov dl, byte ptr [eax + 1]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 942ecc: cmp di, dx
        if (R.cf) { pc = 0x942f0f; continue; } // 942ecf: jb 0x942f0f
        pc = 0x942ed1; continue;
      case 0x942ed1:
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 942ed1: add eax, ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 942ed3: xor ebx, ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 942ed5: mov ecx, edi
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942ed7: mov bh, byte ptr [eax]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 942ed9: sub ecx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942edb: mov bl, byte ptr [eax + 1]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 942ede: add eax, ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942ee0: xor edx, edx
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942ee2: mov dh, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942ee4: mov dl, byte ptr [eax + 1]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 942ee7: test dx, dx
        if (!R.zf) { pc = 0x942ef1; continue; } // 942eea: jne 0x942ef1
        pc = 0x942eec; continue;
      case 0x942eec:
        R.ecx = (((R.ebx + R.edi) | 0)) | 0; // 942eec: lea ecx, [ebx + edi]
        pc = 0x942f0f; continue; // 942eef: jmp 0x942f0f
      case 0x942ef1:
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 942ef1: and edx, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 942ef7: and ecx, 0xffff
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 942efd: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942eff: xor eax, eax
        R.eax = ((R.eax & 0xffff00ff) | (((R.m.u8(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942f01: mov ah, byte ptr [edx + ecx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942f04: mov al, byte ptr [edx + ecx*2 + 1]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 942f08: lea ecx, [edx + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 942f0b: add eax, ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 942f0d: mov ecx, eax
        pc = 0x942f0f; continue;
      case 0x942f0f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942f0f: mov dl, byte ptr [esp + 0x18]
        pc = 0x942f13; continue;
      case 0x942f13:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 942f13: mov eax, dword ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 942f17: test cx, cx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 942f1a: mov word ptr [eax], cx
        if (!R.zf) { pc = 0x942f24; continue; } // 942f1d: jne 0x942f24
        pc = 0x942f1f; continue;
      case 0x942f1f:
        R.m.w16(((R.eax) | 0) >>> 0, 0xffff); // 942f1f: mov word ptr [eax], 0xffff
        pc = 0x942f24; continue;
      case 0x942f24:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 942f24: add eax, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 942f27: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x39, 8); // 942f29: cmp dl, 0x39
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 942f2c: mov dword ptr [esp + 0x1c], eax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 942f30: mov byte ptr [esp + 0x18], dl
        if (R.cLE) { pc = 0x942de3; continue; } // 942f34: jle 0x942de3
        pc = 0x942f3a; continue;
      case 0x942f3a:
        R.eax = ((R.esi >>> 0)) | 0; // 942f3a: mov eax, esi
        R.edi = (R.pop()) | 0; // 942f3c: pop edi
        R.esi = (R.pop()) | 0; // 942f3d: pop esi
        R.ebp = (R.pop()) | 0; // 942f3e: pop ebp
        R.ebx = (R.pop()) | 0; // 942f3f: pop ebx
        return R.ret(0); // 942f40: ret 
      default: throw new Error(`f_942c00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
