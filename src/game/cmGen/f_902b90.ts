// 0x902b90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_902b90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x902b90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x902b90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 902b90: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 902b96: push ebx
        R.push((R.ebp >>> 0)); // 902b97: push ebp
        R.push((R.esi >>> 0)); // 902b98: push esi
        R.push((R.edi >>> 0)); // 902b99: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 902b9a: mov esi, ecx
        R.push(0xa1); // 902b9c: push 0xa1
        R.push(0x6); // 902ba1: push 6
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 902ba3: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 902ba5: xor edi, edi
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x91); // 902ba7: mov word ptr [esi + 0x3e], 0x91
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 902bad: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 902bb2: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 902bb5: cmp eax, ebp
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 902bb7: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x902c29; continue; } // 902bbd: jne 0x902c29
        pc = 0x902bbf; continue;
      case 0x902bbf:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 902bbf: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 902bc3: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 902bca: push eax
        R.push((R.ecx >>> 0)); // 902bcb: push ecx
        R.push((R.ebp >>> 0)); // 902bcc: push ebp
        R.push((R.ebp >>> 0)); // 902bcd: push ebp
        R.push(0xaa19e0); // 902bce: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 902bd3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 902bd8: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 902bdb: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 902bdf: lea eax, [esp + 0x110]
        R.push(0x1bf); // 902be6: push 0x1bf
        R.push((R.edx >>> 0)); // 902beb: push edx
        R.push((R.eax >>> 0)); // 902bec: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 902bed: call 0x90d130
        R.push((R.eax >>> 0)); // 902bf2: push eax
        R.push(0x9870e8); // 902bf3: push 0x9870e8
        R.push(0xae24d0); // 902bf8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 902bfd: call 0x944c9f
        R.push((R.ebp >>> 0)); // 902c02: push ebp
        R.push(0xae24d0); // 902c03: push 0xae24d0
        R.push(0x9870e0); // 902c08: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 902c0d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 902c12: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 902c15: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 902c1b: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 902c1e: pop edi
        R.esi = (R.pop()) | 0; // 902c1f: pop esi
        R.ebp = (R.pop()) | 0; // 902c20: pop ebp
        R.ebx = (R.pop()) | 0; // 902c21: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 902c22: add esp, 0x200
        return R.ret(0); // 902c28: ret 
      case 0x902c29:
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, 0x0); // 902c29: mov byte ptr [esi + 0xb2], 0
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 902c30: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 902c35: mov ecx, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 902c3b: cmp eax, ebp
        if (R.cLE) { pc = 0x902c9f; continue; } // 902c3d: jle 0x902c9f
        pc = 0x902c3f; continue;
      case 0x902c3f:
        R.edx = (R.m.u32(((R.ecx + 0x1db) | 0) >>> 0)) | 0; // 902c3f: mov edx, dword ptr [ecx + 0x1db]
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 902c45: mov eax, dword ptr [0x9cf6f0]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 902c4a: cmp edx, eax
        if (!R.zf) { pc = 0x902c8b; continue; } // 902c4c: jne 0x902c8b
        pc = 0x902c4e; continue;
      case 0x902c4e:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902c4e: mov edx, dword ptr [esi + 0xa7]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902c54: movsx eax, di
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 902c57: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 902c5a: shl eax, 1
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 902c5c: inc edi
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 902c5d: mov dword ptr [eax + edx], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902c60: mov edx, dword ptr [esi + 0xa7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1df) | 0) >>> 0)) & 0xff) << 0)) | 0; // 902c66: mov bl, byte ptr [ecx + 0x1df]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902c6c: mov byte ptr [eax + edx + 4], bl
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902c70: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, 0x0); // 902c76: mov byte ptr [eax + edx + 5], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1df) | 0) >>> 0)) & 0xff) << 0)) | 0; // 902c7b: mov al, byte ptr [ecx + 0x1df]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 902c81: cmp al, 0xa
        if (R.cL) { pc = 0x902c8b; continue; } // 902c83: jl 0x902c8b
        pc = 0x902c85; continue;
      case 0x902c85:
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xb2) | 0) >>> 0), 1, 8)); // 902c85: inc byte ptr [esi + 0xb2]
        pc = 0x902c8b; continue;
      case 0x902c8b:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 902c8b: mov edx, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 902c91: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902c92: movsx eax, bp
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 902c95: add ecx, 0x245
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 902c9b: cmp eax, edx
        if (R.cL) { pc = 0x902c3f; continue; } // 902c9d: jl 0x902c3f
        pc = 0x902c9f; continue;
      case 0x902c9f:
        R.eax = (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 902c9f: movsx eax, byte ptr [esi + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 902ca6: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902ca7: sub eax, edx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902ca9: movsx ecx, di
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 902cac: sar eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 902cae: sub ecx, eax
        R.sub((R.ecx >>> 0), 0x76, 32); // 902cb0: cmp ecx, 0x76
        if (!R.cL) { pc = 0x902d69; continue; } // 902cb3: jge 0x902d69
        pc = 0x902cb9; continue;
      case 0x902cb9:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 902cb9: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 902cbf: mov ecx, dword ptr [0xae23b4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 902cc5: xor ebx, ebx
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 902cc7: lea eax, [edx + edx]
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 902cca: mov edx, dword ptr [0xae235c]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 902cd0: sub edx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 902cd2: test edx, edx
        if (R.cLE) { pc = 0x902d69; continue; } // 902cd4: jle 0x902d69
        pc = 0x902cda; continue;
      case 0x902cda:
        R.eax = (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 902cda: movsx eax, byte ptr [esi + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 902ce1: cdq 
        R.ebp = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902ce2: movsx ebp, di
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902ce5: sub eax, edx
        R.edx = ((R.ebp >>> 0)) | 0; // 902ce7: mov edx, ebp
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 902ce9: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 902ceb: sub edx, eax
        R.sub((R.edx >>> 0), 0x76, 32); // 902ced: cmp edx, 0x76
        if (!R.cL) { pc = 0x902d69; continue; } // 902cf0: jge 0x902d69
        pc = 0x902cf2; continue;
      case 0x902cf2:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 902cf2: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902cf5: test eax, eax
        if (R.zf) { pc = 0x902d48; continue; } // 902cf7: je 0x902d48
        pc = 0x902cf9; continue;
      case 0x902cf9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 902cf9: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 902cff: test dl, dl
        if (!R.zf) { pc = 0x902d48; continue; } // 902d01: jne 0x902d48
        pc = 0x902d03; continue;
      case 0x902d03:
        R.sub(R.m.u16(((R.eax + 0x8e) | 0) >>> 0), 0x7d0, 16); // 902d03: cmp word ptr [eax + 0x8e], 0x7d0
        if (!R.cL) { pc = 0x902d48; continue; } // 902d0c: jge 0x902d48
        pc = 0x902d0e; continue;
      case 0x902d0e:
        R.sub(R.m.u32(((R.ecx + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 902d0e: cmp dword ptr [ecx + 0x1db], -1
        if (!R.zf) { pc = 0x902d48; continue; } // 902d15: jne 0x902d48
        pc = 0x902d17; continue;
      case 0x902d17:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902d17: mov edx, dword ptr [esi + 0xa7]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 902d1d: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 902d21: shl eax, 1
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 902d23: inc edi
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 902d24: mov dword ptr [eax + edx], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902d27: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, 0x3); // 902d2d: mov byte ptr [eax + edx + 4], 3
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902d32: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, 0x0); // 902d38: mov byte ptr [eax + edx + 5], 0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 902d3d: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 902d40: mov edx, dword ptr [eax]
        R.m.w32(((R.ecx + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 902d42: mov dword ptr [ecx + 0x1db], edx
        pc = 0x902d48; continue;
      case 0x902d48:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 902d48: mov eax, dword ptr [0xae2350]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 902d4d: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 902d4e: add ecx, 0x245
        R.edx = (((R.eax + R.eax) | 0)) | 0; // 902d54: lea edx, [eax + eax]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 902d57: mov eax, dword ptr [0xae235c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902d5c: sub eax, edx
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902d5e: movsx edx, bx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 902d61: cmp edx, eax
        if (R.cL) { pc = 0x902cda; continue; } // 902d63: jl 0x902cda
        pc = 0x902d69; continue;
      case 0x902d69:
        R.eax = (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 902d69: movsx eax, byte ptr [esi + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 902d70: cdq 
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902d71: movsx ecx, di
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902d74: sub eax, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 902d76: mov edx, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 902d78: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 902d7a: sub edx, eax
        R.sub((R.edx >>> 0), 0x76, 32); // 902d7c: cmp edx, 0x76
        if (R.cLE) { pc = 0x902dab; continue; } // 902d7f: jle 0x902dab
        pc = 0x902d81; continue;
      case 0x902d81:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 902d81: xor ebx, ebx
        pc = 0x902d83; continue;
      case 0x902d83:
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 902d83: lea eax, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902d86: mov ecx, dword ptr [esi + 0xa7]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 902d8c: dec edi
        R.m.w32(((R.ecx + R.eax * 2 + -0x6) | 0) >>> 0, (R.ebx >>> 0)); // 902d8d: mov dword ptr [ecx + eax*2 - 6], ebx
        R.eax = (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 902d91: movsx eax, byte ptr [esi + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 902d98: cdq 
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902d99: movsx ecx, di
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902d9c: sub eax, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 902d9e: mov edx, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 902da0: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 902da2: sub edx, eax
        R.sub((R.edx >>> 0), 0x76, 32); // 902da4: cmp edx, 0x76
        if (!R.cLE) { pc = 0x902d83; continue; } // 902da7: jg 0x902d83
        pc = 0x902da9; continue;
      case 0x902da9:
        pc = 0x902dad; continue; // 902da9: jmp 0x902dad
      case 0x902dab:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 902dab: xor ebx, ebx
        pc = 0x902dad; continue;
      case 0x902dad:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902dad: mov eax, dword ptr [esi + 0xa7]
        R.push(0x522190); // 902db3: push 0x522190
        R.ebp = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902db8: movsx ebp, di
        R.push(0x6); // 902dbb: push 6
        R.push((R.ebp >>> 0)); // 902dbd: push ebp
        R.push((R.eax >>> 0)); // 902dbe: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 902dbf: call 0x945333
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 902dc4: mov al, byte ptr [esi + 0xb2]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 902dca: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 902dcd: test al, al
        if (R.cL) { pc = 0x902e71; continue; } // 902dcf: jl 0x902e71
        pc = 0x902dd5; continue;
      case 0x902dd5:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 902dd5: movsx ecx, al
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000001, 32)) | 0; // 902dd8: and ecx, 0x80000001
        if (!R.sf) { pc = 0x902de5; continue; } // 902dde: jns 0x902de5
        pc = 0x902de0; continue;
      case 0x902de0:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 902de0: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffe, 32)) | 0; // 902de1: or ecx, 0xfffffffe
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 902de4: inc ecx
        pc = 0x902de5; continue;
      case 0x902de5:
        if (!R.zf) { pc = 0x902e71; continue; } // 902de5: jne 0x902e71
        pc = 0x902deb; continue;
      case 0x902deb:
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902deb: mov word ptr [esi + 0x36], bx
        R.ebx = (((R.edi + 0x1b) | 0)) | 0; // 902def: lea ebx, [edi + 0x1b]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902df2: movsx eax, bx
        R.m.w16(((R.esi + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902df5: mov word ptr [esi + 0x38], bx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 902df9: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 902dfc: shl edx, 1
        R.push((R.edx >>> 0)); // 902dfe: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 902dff: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902e04: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 902e07: mov dword ptr [esi + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902e0a: test eax, eax
        if (!R.zf) { pc = 0x902e7e; continue; } // 902e0c: jne 0x902e7e
        pc = 0x902e0e; continue;
      case 0x902e0e:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 902e0e: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 902e15: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 902e19: push eax
        R.push((R.ecx >>> 0)); // 902e1a: push ecx
        R.push(0x0); // 902e1b: push 0
        R.push(0x0); // 902e1d: push 0
        R.push(0xaa19e0); // 902e1f: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 902e24: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 902e29: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 902e2c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 902e33: lea eax, [esp + 0x10]
        R.push(0x21a); // 902e37: push 0x21a
        R.push((R.edx >>> 0)); // 902e3c: push edx
        R.push((R.eax >>> 0)); // 902e3d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 902e3e: call 0x90d130
        R.push((R.eax >>> 0)); // 902e43: push eax
        R.push(0x9870e8); // 902e44: push 0x9870e8
        R.push(0xae24d0); // 902e49: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 902e4e: call 0x944c9f
        R.push(0x0); // 902e53: push 0
        R.push(0xae24d0); // 902e55: push 0xae24d0
        R.push(0x9870e0); // 902e5a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 902e5f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 902e64: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 902e67: mov dword ptr [0xb67a34], 0
        pc = 0x902e71; continue;
      case 0x902e71:
        R.edi = (R.pop()) | 0; // 902e71: pop edi
        R.esi = (R.pop()) | 0; // 902e72: pop esi
        R.ebp = (R.pop()) | 0; // 902e73: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 902e74: xor eax, eax
        R.ebx = (R.pop()) | 0; // 902e76: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 902e77: add esp, 0x200
        return R.ret(0); // 902e7d: ret 
      case 0x902e7e:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 902e7e: test di, di
        if (R.cLE) { pc = 0x902ebf; continue; } // 902e81: jle 0x902ebf
        pc = 0x902e83; continue;
      case 0x902e83:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 902e83: xor edi, edi
        pc = 0x902e85; continue;
      case 0x902e85:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902e85: mov ecx, dword ptr [esi + 0xa7]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 902e8b: add ecx, edi
        R.sub(R.m.u8(((R.ecx + 0x4) | 0) >>> 0), 0x1, 8); // 902e8d: cmp byte ptr [ecx + 4], 1
        if (!R.zf) { pc = 0x902eb9; continue; } // 902e91: jne 0x902eb9
        pc = 0x902e93; continue;
      case 0x902e93:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 902e93: mov edx, dword ptr [ecx]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 902e95: test edx, edx
        if (R.zf) { pc = 0x902eb9; continue; } // 902e97: je 0x902eb9
        pc = 0x902e99; continue;
      case 0x902e99:
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 902e99: movsx ecx, word ptr [esi + 0x36]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 902e9d: lea eax, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 902ea0: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.eax * 2) | 0) >>> 0, (R.edx >>> 0)); // 902ea3: mov dword ptr [ecx + eax*2], edx
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 902ea6: mov eax, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 902ea9: movsx ecx, word ptr [esi + 0x36]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 902ead: lea edx, [ecx + ecx*2]
        R.m.w8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0, 0x3); // 902eb0: mov byte ptr [eax + edx*2 + 4], 3
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 902eb5: inc word ptr [esi + 0x36]
        pc = 0x902eb9; continue;
      case 0x902eb9:
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 902eb9: add edi, 6
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 902ebc: dec ebp
        if (!R.zf) { pc = 0x902e85; continue; } // 902ebd: jne 0x902e85
        pc = 0x902ebf; continue;
      case 0x902ebf:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902ebf: mov word ptr [esi + 0x3e], bx
        R.edi = (R.pop()) | 0; // 902ec3: pop edi
        R.esi = (R.pop()) | 0; // 902ec4: pop esi
        R.ebp = (R.pop()) | 0; // 902ec5: pop ebp
        R.eax = (0x1) | 0; // 902ec6: mov eax, 1
        R.ebx = (R.pop()) | 0; // 902ecb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 902ecc: add esp, 0x200
        return R.ret(0); // 902ed2: ret 
      default: throw new Error(`f_902b90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
