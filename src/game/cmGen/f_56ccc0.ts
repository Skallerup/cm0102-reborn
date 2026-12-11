// 0x56ccc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56ccc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56ccc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56ccc0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56ccc0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56ccc6: push ebx
        R.push((R.esi >>> 0)); // 56ccc7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56ccc8: mov esi, ecx
        R.push((R.edi >>> 0)); // 56ccca: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56cccb: xor ebx, ebx
        R.push(0x228); // 56cccd: push 0x228
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56ccd2: xor edi, edi
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x5c); // 56ccd4: mov word ptr [esi + 0x3e], 0x5c
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56ccda: mov byte ptr [esi + 0xb2], bl
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56cce0: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56cce5: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 56cce8: cmp eax, edi
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56ccea: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x56cd5b; continue; } // 56ccf0: jne 0x56cd5b
        pc = 0x56ccf2; continue;
      case 0x56ccf2:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 56ccf2: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 56ccf6: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 56ccfd: push eax
        R.push((R.ecx >>> 0)); // 56ccfe: push ecx
        R.push((R.edi >>> 0)); // 56ccff: push edi
        R.push((R.edi >>> 0)); // 56cd00: push edi
        R.push(0x9c4224); // 56cd01: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56cd06: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56cd0b: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 56cd0e: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 56cd12: lea eax, [esp + 0x10c]
        R.push(0x18f); // 56cd19: push 0x18f
        R.push((R.edx >>> 0)); // 56cd1e: push edx
        R.push((R.eax >>> 0)); // 56cd1f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56cd20: call 0x90d130
        R.push((R.eax >>> 0)); // 56cd25: push eax
        R.push(0x9870e8); // 56cd26: push 0x9870e8
        R.push(0xae24d0); // 56cd2b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56cd30: call 0x944c9f
        R.push((R.edi >>> 0)); // 56cd35: push edi
        R.push(0xae24d0); // 56cd36: push 0xae24d0
        R.push(0x9870e0); // 56cd3b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56cd40: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56cd45: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 56cd48: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 56cd4e: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 56cd51: pop edi
        R.esi = (R.pop()) | 0; // 56cd52: pop esi
        R.ebx = (R.pop()) | 0; // 56cd53: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56cd54: add esp, 0x200
        return R.ret(0); // 56cd5a: ret 
      case 0x56cd5b:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cd5b: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56cd60: mov ecx, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 56cd66: cmp eax, edi
        R.push((R.ebp >>> 0)); // 56cd68: push ebp
        if (R.cLE) { pc = 0x56cdd0; continue; } // 56cd69: jle 0x56cdd0
        pc = 0x56cd6b; continue;
      case 0x56cd6b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56cd6b: xor eax, eax
        pc = 0x56cd6d; continue;
      case 0x56cd6d:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 56cd6d: mov edx, dword ptr [ecx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cd70: test edx, edx
        if (R.zf) { pc = 0x56cdbc; continue; } // 56cd72: je 0x56cdbc
        pc = 0x56cd74; continue;
      case 0x56cd74:
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cd74: movsx ebp, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 56cd78: cmp ebx, ebp
        if (R.zf) { pc = 0x56cdbc; continue; } // 56cd7a: je 0x56cdbc
        pc = 0x56cd7c; continue;
      case 0x56cd7c:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56cd7c: mov edx, dword ptr [edx]
        R.ebp = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 56cd7e: mov ebp, dword ptr [0x9cf5c8]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cd84: cmp edx, ebp
        if (!R.zf) { pc = 0x56cdbc; continue; } // 56cd86: jne 0x56cdbc
        pc = 0x56cd88; continue;
      case 0x56cd88:
        R.sub(R.m.u32(((R.ecx + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 56cd88: cmp dword ptr [ecx + 0x1db], -1
        if (!R.zf) { pc = 0x56cdbc; continue; } // 56cd8f: jne 0x56cdbc
        pc = 0x56cd91; continue;
      case 0x56cd91:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cd91: mov edx, dword ptr [esi + 0xa7]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56cd97: inc ebx
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 56cd98: mov dword ptr [edx + eax], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cd9b: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x4) | 0) >>> 0, 0x0); // 56cda1: mov byte ptr [edx + eax + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cda6: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x5) | 0) >>> 0, 0x0); // 56cdac: mov byte ptr [edx + eax + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 56cdb1: add eax, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cdb4: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 56cdb8: cmp ebx, edx
        if (R.zf) { pc = 0x56cdd0; continue; } // 56cdba: je 0x56cdd0
        pc = 0x56cdbc; continue;
      case 0x56cdbc:
        R.ebp = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cdbc: mov ebp, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56cdc2: inc edi
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56cdc3: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 56cdc6: add ecx, 0x245
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cdcc: cmp edx, ebp
        if (R.cL) { pc = 0x56cd6d; continue; } // 56cdce: jl 0x56cd6d
        pc = 0x56cdd0; continue;
      case 0x56cdd0:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cdd0: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56cdd5: mov ecx, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56cddb: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cddd: test eax, eax
        if (R.cLE) { pc = 0x56ce49; continue; } // 56cddf: jle 0x56ce49
        pc = 0x56cde1; continue;
      case 0x56cde1:
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 56cde1: lea eax, [ebx + ebx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56cde4: shl eax, 1
        pc = 0x56cde6; continue;
      case 0x56cde6:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 56cde6: mov edx, dword ptr [ecx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cde9: test edx, edx
        if (R.zf) { pc = 0x56ce35; continue; } // 56cdeb: je 0x56ce35
        pc = 0x56cded; continue;
      case 0x56cded:
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cded: movsx ebp, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 56cdf1: cmp ebx, ebp
        if (R.zf) { pc = 0x56ce35; continue; } // 56cdf3: je 0x56ce35
        pc = 0x56cdf5; continue;
      case 0x56cdf5:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56cdf5: mov edx, dword ptr [edx]
        R.ebp = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 56cdf7: mov ebp, dword ptr [0x9cf5c4]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cdfd: cmp edx, ebp
        if (!R.zf) { pc = 0x56ce35; continue; } // 56cdff: jne 0x56ce35
        pc = 0x56ce01; continue;
      case 0x56ce01:
        R.sub(R.m.u32(((R.ecx + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 56ce01: cmp dword ptr [ecx + 0x1db], -1
        if (!R.zf) { pc = 0x56ce35; continue; } // 56ce08: jne 0x56ce35
        pc = 0x56ce0a; continue;
      case 0x56ce0a:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ce0a: mov edx, dword ptr [esi + 0xa7]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56ce10: inc ebx
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 56ce11: mov dword ptr [edx + eax], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ce14: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x4) | 0) >>> 0, 0x0); // 56ce1a: mov byte ptr [edx + eax + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ce1f: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x5) | 0) >>> 0, 0x0); // 56ce25: mov byte ptr [edx + eax + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 56ce2a: add eax, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56ce2d: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 56ce31: cmp ebx, edx
        if (R.zf) { pc = 0x56ce49; continue; } // 56ce33: je 0x56ce49
        pc = 0x56ce35; continue;
      case 0x56ce35:
        R.ebp = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56ce35: mov ebp, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56ce3b: inc edi
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56ce3c: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 56ce3f: add ecx, 0x245
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56ce45: cmp edx, ebp
        if (R.cL) { pc = 0x56cde6; continue; } // 56ce47: jl 0x56cde6
        pc = 0x56ce49; continue;
      case 0x56ce49:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56ce49: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56ce4f: mov eax, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56ce54: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56ce56: test ecx, ecx
        if (R.cLE) { pc = 0x56cf14; continue; } // 56ce58: jle 0x56cf14
        pc = 0x56ce5e; continue;
      case 0x56ce5e:
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 56ce5e: lea ecx, [ebx + ebx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 56ce61: shl ecx, 1
        pc = 0x56ce63; continue;
      case 0x56ce63:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56ce63: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56ce66: test edx, edx
        if (R.zf) { pc = 0x56cefd; continue; } // 56ce68: je 0x56cefd
        pc = 0x56ce6e; continue;
      case 0x56ce6e:
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56ce6e: movsx ebp, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 56ce72: cmp ebx, ebp
        if (R.zf) { pc = 0x56cefd; continue; } // 56ce74: je 0x56cefd
        pc = 0x56ce7a; continue;
      case 0x56ce7a:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56ce7a: mov edx, dword ptr [edx]
        R.ebp = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 56ce7c: mov ebp, dword ptr [0x9cf5c0]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56ce82: cmp edx, ebp
        if (!R.zf) { pc = 0x56cefd; continue; } // 56ce84: jne 0x56cefd
        pc = 0x56ce86; continue;
      case 0x56ce86:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 56ce86: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x56cefd; continue; } // 56ce8d: jne 0x56cefd
        pc = 0x56ce8f; continue;
      case 0x56ce8f:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ce8f: mov edx, dword ptr [esi + 0xa7]
        R.m.w32(((R.edx + R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 56ce95: mov dword ptr [edx + ecx], eax
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ce98: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.ecx + 0x5) | 0) >>> 0, 0x0); // 56ce9e: mov byte ptr [edx + ecx + 5], 0
        R.edx = (R.m.u32(((R.eax + 0x5b) | 0) >>> 0)) | 0; // 56cea3: mov edx, dword ptr [eax + 0x5b]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cea6: test edx, edx
        if (R.zf) { pc = 0x56cee6; continue; } // 56cea8: je 0x56cee6
        pc = 0x56ceaa; continue;
      case 0x56ceaa:
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56ceaa: mov ebp, dword ptr [edx]
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 56ceac: cmp ebp, dword ptr [0x9cf5bc]
        if (!R.zf) { pc = 0x56cec5; continue; } // 56ceb2: jne 0x56cec5
        pc = 0x56ceb4; continue;
      case 0x56ceb4:
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ceb4: mov ebp, dword ptr [esi + 0xa7]
        R.edx = ((R.edx & 0xffffff00) | (((0x46) & 0xff) << 0)) | 0; // 56ceba: mov dl, 0x46
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 56cebc: sub dl, byte ptr [eax + 0x5f]
        R.m.w8(((R.ecx + R.ebp + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56cebf: mov byte ptr [ecx + ebp + 4], dl
        pc = 0x56cef1; continue; // 56cec3: jmp 0x56cef1
      case 0x56cec5:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cec5: test edx, edx
        if (R.zf) { pc = 0x56cee6; continue; } // 56cec7: je 0x56cee6
        pc = 0x56cec9; continue;
      case 0x56cec9:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56cec9: mov edx, dword ptr [edx]
        R.ebp = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 56cecb: mov ebp, dword ptr [0x9cf5c0]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56ced1: cmp edx, ebp
        if (!R.zf) { pc = 0x56cee6; continue; } // 56ced3: jne 0x56cee6
        pc = 0x56ced5; continue;
      case 0x56ced5:
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56ced5: mov ebp, dword ptr [esi + 0xa7]
        R.edx = ((R.edx & 0xffffff00) | (((0x28) & 0xff) << 0)) | 0; // 56cedb: mov dl, 0x28
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 56cedd: sub dl, byte ptr [eax + 0x5f]
        R.m.w8(((R.ecx + R.ebp + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56cee0: mov byte ptr [ecx + ebp + 4], dl
        pc = 0x56cef1; continue; // 56cee4: jmp 0x56cef1
      case 0x56cee6:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cee6: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.ecx + 0x4) | 0) >>> 0, 0x0); // 56ceec: mov byte ptr [edx + ecx + 4], 0
        pc = 0x56cef1; continue;
      case 0x56cef1:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cef1: movsx edx, word ptr [esi + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56cef5: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 56cef6: add ecx, 6
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 56cef9: cmp ebx, edx
        if (R.zf) { pc = 0x56cf14; continue; } // 56cefb: je 0x56cf14
        pc = 0x56cefd; continue;
      case 0x56cefd:
        R.ebp = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cefd: mov ebp, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56cf03: inc edi
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56cf04: movsx edx, di
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56cf07: add eax, 0x245
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cf0c: cmp edx, ebp
        if (R.cL) { pc = 0x56ce63; continue; } // 56cf0e: jl 0x56ce63
        pc = 0x56cf14; continue;
      case 0x56cf14:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cf14: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56cf1a: mov eax, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56cf1f: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56cf21: test ecx, ecx
        if (R.cLE) { pc = 0x56cfdf; continue; } // 56cf23: jle 0x56cfdf
        pc = 0x56cf29; continue;
      case 0x56cf29:
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 56cf29: lea ecx, [ebx + ebx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 56cf2c: shl ecx, 1
        pc = 0x56cf2e; continue;
      case 0x56cf2e:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56cf2e: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cf31: test edx, edx
        if (R.zf) { pc = 0x56cfc8; continue; } // 56cf33: je 0x56cfc8
        pc = 0x56cf39; continue;
      case 0x56cf39:
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cf39: movsx ebp, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 56cf3d: cmp ebx, ebp
        if (R.zf) { pc = 0x56cfc8; continue; } // 56cf3f: je 0x56cfc8
        pc = 0x56cf45; continue;
      case 0x56cf45:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56cf45: mov edx, dword ptr [edx]
        R.ebp = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 56cf47: mov ebp, dword ptr [0x9cf5bc]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cf4d: cmp edx, ebp
        if (!R.zf) { pc = 0x56cfc8; continue; } // 56cf4f: jne 0x56cfc8
        pc = 0x56cf51; continue;
      case 0x56cf51:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 56cf51: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x56cfc8; continue; } // 56cf58: jne 0x56cfc8
        pc = 0x56cf5a; continue;
      case 0x56cf5a:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cf5a: mov edx, dword ptr [esi + 0xa7]
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 56cf60: mov dword ptr [ecx + edx], eax
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cf63: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.edx + 0x5) | 0) >>> 0, 0x0); // 56cf69: mov byte ptr [ecx + edx + 5], 0
        R.edx = (R.m.u32(((R.eax + 0x5b) | 0) >>> 0)) | 0; // 56cf6e: mov edx, dword ptr [eax + 0x5b]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cf71: test edx, edx
        if (R.zf) { pc = 0x56cfb1; continue; } // 56cf73: je 0x56cfb1
        pc = 0x56cf75; continue;
      case 0x56cf75:
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56cf75: mov ebp, dword ptr [edx]
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 56cf77: cmp ebp, dword ptr [0x9cf5bc]
        if (!R.zf) { pc = 0x56cf90; continue; } // 56cf7d: jne 0x56cf90
        pc = 0x56cf7f; continue;
      case 0x56cf7f:
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cf7f: mov ebp, dword ptr [esi + 0xa7]
        R.edx = ((R.edx & 0xffffff00) | (((0x78) & 0xff) << 0)) | 0; // 56cf85: mov dl, 0x78
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 56cf87: sub dl, byte ptr [eax + 0x5f]
        R.m.w8(((R.ecx + R.ebp + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56cf8a: mov byte ptr [ecx + ebp + 4], dl
        pc = 0x56cfbc; continue; // 56cf8e: jmp 0x56cfbc
      case 0x56cf90:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56cf90: test edx, edx
        if (R.zf) { pc = 0x56cfb1; continue; } // 56cf92: je 0x56cfb1
        pc = 0x56cf94; continue;
      case 0x56cf94:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56cf94: mov edx, dword ptr [edx]
        R.ebp = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 56cf96: mov ebp, dword ptr [0x9cf5c0]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cf9c: cmp edx, ebp
        if (!R.zf) { pc = 0x56cfb1; continue; } // 56cf9e: jne 0x56cfb1
        pc = 0x56cfa0; continue;
      case 0x56cfa0:
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cfa0: mov ebp, dword ptr [esi + 0xa7]
        R.edx = ((R.edx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 56cfa6: mov dl, 0x64
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 56cfa8: sub dl, byte ptr [eax + 0x5f]
        R.m.w8(((R.ecx + R.ebp + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56cfab: mov byte ptr [ecx + ebp + 4], dl
        pc = 0x56cfbc; continue; // 56cfaf: jmp 0x56cfbc
      case 0x56cfb1:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cfb1: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.edx + 0x4) | 0) >>> 0, 0x0); // 56cfb7: mov byte ptr [ecx + edx + 4], 0
        pc = 0x56cfbc; continue;
      case 0x56cfbc:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cfbc: movsx edx, word ptr [esi + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56cfc0: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 56cfc1: add ecx, 6
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 56cfc4: cmp ebx, edx
        if (R.zf) { pc = 0x56cfdf; continue; } // 56cfc6: je 0x56cfdf
        pc = 0x56cfc8; continue;
      case 0x56cfc8:
        R.ebp = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cfc8: mov ebp, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56cfce: inc edi
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56cfcf: movsx edx, di
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56cfd2: add eax, 0x245
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 56cfd7: cmp edx, ebp
        if (R.cL) { pc = 0x56cf2e; continue; } // 56cfd9: jl 0x56cf2e
        pc = 0x56cfdf; continue;
      case 0x56cfdf:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56cfdf: mov eax, dword ptr [0xae235c]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56cfe4: mov edx, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56cfea: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cfec: test eax, eax
        if (R.cLE) { pc = 0x56d087; continue; } // 56cfee: jle 0x56d087
        pc = 0x56cff4; continue;
      case 0x56cff4:
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 56cff4: lea eax, [ebx + ebx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56cff7: shl eax, 1
        pc = 0x56cff9; continue;
      case 0x56cff9:
        R.ecx = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 56cff9: mov ecx, dword ptr [edx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56cffc: test ecx, ecx
        if (R.zf) { pc = 0x56d06f; continue; } // 56cffe: je 0x56d06f
        pc = 0x56d000; continue;
      case 0x56d000:
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d000: movsx ebp, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 56d004: cmp ebx, ebp
        if (R.zf) { pc = 0x56d06f; continue; } // 56d006: je 0x56d06f
        pc = 0x56d008; continue;
      case 0x56d008:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 56d008: mov ecx, dword ptr [ecx]
        R.ebp = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 56d00a: mov ebp, dword ptr [0x9cf5bc]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 56d010: cmp ecx, ebp
        if (R.zf) { pc = 0x56d02c; continue; } // 56d012: je 0x56d02c
        pc = 0x56d014; continue;
      case 0x56d014:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf5c0) | 0) >>> 0), 32); // 56d014: cmp ecx, dword ptr [0x9cf5c0]
        if (R.zf) { pc = 0x56d02c; continue; } // 56d01a: je 0x56d02c
        pc = 0x56d01c; continue;
      case 0x56d01c:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf5c4) | 0) >>> 0), 32); // 56d01c: cmp ecx, dword ptr [0x9cf5c4]
        if (R.zf) { pc = 0x56d02c; continue; } // 56d022: je 0x56d02c
        pc = 0x56d024; continue;
      case 0x56d024:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf5c8) | 0) >>> 0), 32); // 56d024: cmp ecx, dword ptr [0x9cf5c8]
        if (!R.zf) { pc = 0x56d06f; continue; } // 56d02a: jne 0x56d06f
        pc = 0x56d02c; continue;
      case 0x56d02c:
        R.sub(R.m.u32(((R.edx + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 56d02c: cmp dword ptr [edx + 0x1db], -1
        if (R.zf) { pc = 0x56d06f; continue; } // 56d033: je 0x56d06f
        pc = 0x56d035; continue;
      case 0x56d035:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56d035: mov cl, byte ptr [esi + 0xb2]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 56d03b: add eax, 6
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 56d03e: inc cl
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56d040: inc ebx
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56d041: mov byte ptr [esi + 0xb2], cl
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d047: mov ecx, dword ptr [esi + 0xa7]
        R.m.w32(((R.eax + R.ecx + -0x6) | 0) >>> 0, (R.edx >>> 0)); // 56d04d: mov dword ptr [eax + ecx - 6], edx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d051: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.ecx + -0x2) | 0) >>> 0, 0x78); // 56d057: mov byte ptr [eax + ecx - 2], 0x78
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d05c: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.ecx + -0x1) | 0) >>> 0, 0x0); // 56d062: mov byte ptr [eax + ecx - 1], 0
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d067: movsx ecx, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 56d06b: cmp ebx, ecx
        if (R.zf) { pc = 0x56d087; continue; } // 56d06d: je 0x56d087
        pc = 0x56d06f; continue;
      case 0x56d06f:
        R.ebp = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56d06f: mov ebp, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56d075: inc edi
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56d076: movsx ecx, di
        R.edx = (R.add((R.edx >>> 0), 0x245, 32)) | 0; // 56d079: add edx, 0x245
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 56d07f: cmp ecx, ebp
        if (R.cL) { pc = 0x56cff9; continue; } // 56d081: jl 0x56cff9
        pc = 0x56d087; continue;
      case 0x56d087:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d087: mov edx, dword ptr [esi + 0xa7]
        R.push(0x5221c0); // 56d08d: push 0x5221c0
        R.push(0x6); // 56d092: push 6
        R.push((R.ebx >>> 0)); // 56d094: push ebx
        R.push((R.edx >>> 0)); // 56d095: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 56d096: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 56d09b: add esp, 0x10
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 56d09e: xor ebp, ebp
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 56d0a0: test ebx, ebx
        if (R.cLE) { pc = 0x56d0f9; continue; } // 56d0a2: jle 0x56d0f9
        pc = 0x56d0a4; continue;
      case 0x56d0a4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56d0a4: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 56d0a6: mov al, 3
        pc = 0x56d0a8; continue;
      case 0x56d0a8:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d0a8: mov edx, dword ptr [esi + 0xa7]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 56d0ae: lea ecx, [ecx + ecx*2]
        R.edx = (((R.edx + R.ecx * 2) | 0)) | 0; // 56d0b1: lea edx, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56d0b4: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56d0b6: test ecx, ecx
        if (R.zf) { pc = 0x56d0ee; continue; } // 56d0b8: je 0x56d0ee
        pc = 0x56d0ba; continue;
      case 0x56d0ba:
        R.edi = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 56d0ba: mov edi, dword ptr [ecx + 0x57]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56d0bd: test edi, edi
        if (R.zf) { pc = 0x56d0d1; continue; } // 56d0bf: je 0x56d0d1
        pc = 0x56d0c1; continue;
      case 0x56d0c1:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 56d0c1: mov edi, dword ptr [edi]
        R.sub((R.edi >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 56d0c3: cmp edi, dword ptr [0x9cf5bc]
        if (!R.zf) { pc = 0x56d0d1; continue; } // 56d0c9: jne 0x56d0d1
        pc = 0x56d0cb; continue;
      case 0x56d0cb:
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, 0x1); // 56d0cb: mov byte ptr [edx + 4], 1
        pc = 0x56d0f1; continue; // 56d0cf: jmp 0x56d0f1
      case 0x56d0d1:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56d0d1: test ecx, ecx
        if (R.zf) { pc = 0x56d0ee; continue; } // 56d0d3: je 0x56d0ee
        pc = 0x56d0d5; continue;
      case 0x56d0d5:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 56d0d5: mov ecx, dword ptr [ecx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56d0d8: test ecx, ecx
        if (R.zf) { pc = 0x56d0ee; continue; } // 56d0da: je 0x56d0ee
        pc = 0x56d0dc; continue;
      case 0x56d0dc:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 56d0dc: mov ecx, dword ptr [ecx]
        R.edi = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 56d0de: mov edi, dword ptr [0x9cf5c0]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 56d0e4: cmp ecx, edi
        if (!R.zf) { pc = 0x56d0ee; continue; } // 56d0e6: jne 0x56d0ee
        pc = 0x56d0e8; continue;
      case 0x56d0e8:
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, 0x2); // 56d0e8: mov byte ptr [edx + 4], 2
        pc = 0x56d0f1; continue; // 56d0ec: jmp 0x56d0f1
      case 0x56d0ee:
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 56d0ee: mov byte ptr [edx + 4], al
        pc = 0x56d0f1; continue;
      case 0x56d0f1:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 56d0f1: inc ebp
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56d0f2: movsx ecx, bp
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56d0f5: cmp ecx, ebx
        if (R.cL) { pc = 0x56d0a8; continue; } // 56d0f7: jl 0x56d0a8
        pc = 0x56d0f9; continue;
      case 0x56d0f9:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d0f9: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 56d0fd: cmp ebx, edx
        R.ebp = (R.pop()) | 0; // 56d0ff: pop ebp
        if (R.zf) { pc = 0x56d10e; continue; } // 56d100: je 0x56d10e
        pc = 0x56d102; continue;
      case 0x56d102:
        R.edi = (R.pop()) | 0; // 56d102: pop edi
        R.esi = (R.pop()) | 0; // 56d103: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56d104: xor eax, eax
        R.ebx = (R.pop()) | 0; // 56d106: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d107: add esp, 0x200
        return R.ret(0); // 56d10d: ret 
      case 0x56d10e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56d10e: mov al, byte ptr [esi + 0xb2]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 56d114: mov cl, 0xc
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 56d116: cmp al, cl
        if (R.cLE) { pc = 0x56d120; continue; } // 56d118: jle 0x56d120
        pc = 0x56d11a; continue;
      case 0x56d11a:
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56d11a: mov byte ptr [esi + 0xb2], cl
        pc = 0x56d120; continue;
      case 0x56d120:
        R.edi = (R.pop()) | 0; // 56d120: pop edi
        R.esi = (R.pop()) | 0; // 56d121: pop esi
        R.eax = (0x1) | 0; // 56d122: mov eax, 1
        R.ebx = (R.pop()) | 0; // 56d127: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d128: add esp, 0x200
        return R.ret(0); // 56d12e: ret 
      default: throw new Error(`f_56ccc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
