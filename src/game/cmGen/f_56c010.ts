// 0x56c010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=8
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56c010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56c010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56c010:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 56c010: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 56c016: push ebx
        R.push((R.esi >>> 0)); // 56c017: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56c018: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56c01a: xor ebx, ebx
        R.push((R.edi >>> 0)); // 56c01c: push edi
        R.sub(R.m.u32(((R.esi + 0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 56c01d: cmp dword ptr [esi + 8], ebx
        if (!R.zf) { pc = 0x56c052; continue; } // 56c020: jne 0x56c052
        pc = 0x56c022; continue;
      case 0x56c022:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 56c022: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 56c026: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 56c02d: push eax
        R.push((R.ecx >>> 0)); // 56c02e: push ecx
        R.push((R.ebx >>> 0)); // 56c02f: push ebx
        R.push((R.ebx >>> 0)); // 56c030: push ebx
        R.push(0x9c4180); // 56c031: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56c036: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56c03b: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 56c03e: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 56c042: lea eax, [esp + 0x11c]
        R.push(0x3bb); // 56c049: push 0x3bb
        R.push((R.edx >>> 0)); // 56c04e: push edx
        R.push((R.eax >>> 0)); // 56c04f: push eax
        pc = 0x56c09a; continue; // 56c050: jmp 0x56c09a
      case 0x56c052:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c052: movsx ecx, word ptr [esi + 0x3e]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 56c056: shl ecx, 3
        R.push((R.ecx >>> 0)); // 56c059: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56c05a: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 56c05f: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56c061: add esp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 56c064: cmp edi, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 56c066: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x56c0d2; continue; } // 56c06a: jne 0x56c0d2
        pc = 0x56c06c; continue;
      case 0x56c06c:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 56c06c: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 56c073: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 56c077: push edx
        R.push((R.eax >>> 0)); // 56c078: push eax
        R.push((R.ebx >>> 0)); // 56c079: push ebx
        R.push((R.ebx >>> 0)); // 56c07a: push ebx
        R.push(0x9c4180); // 56c07b: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56c080: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56c085: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 56c088: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 56c08f: lea edx, [esp + 0x1c]
        R.push(0x3c3); // 56c093: push 0x3c3
        R.push((R.ecx >>> 0)); // 56c098: push ecx
        R.push((R.edx >>> 0)); // 56c099: push edx
        pc = 0x56c09a; continue;
      case 0x56c09a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56c09a: call 0x90d130
        R.push((R.eax >>> 0)); // 56c09f: push eax
        R.push(0x9870e8); // 56c0a0: push 0x9870e8
        R.push(0xae24d0); // 56c0a5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56c0aa: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56c0af: push ebx
        R.push(0xae24d0); // 56c0b0: push 0xae24d0
        R.push(0x9870e0); // 56c0b5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56c0ba: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56c0bf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56c0c2: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 56c0c8: pop edi
        R.esi = (R.pop()) | 0; // 56c0c9: pop esi
        R.ebx = (R.pop()) | 0; // 56c0ca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 56c0cb: add esp, 0x210
        return R.ret(0); // 56c0d1: ret 
      case 0x56c0d2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56c0d2: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 56c0d4: cmp word ptr [esi + 0x3e], bx
        R.push((R.ebp >>> 0)); // 56c0d8: push ebp
        if (R.cLE) { pc = 0x56c10d; continue; } // 56c0d9: jle 0x56c10d
        pc = 0x56c0db; continue;
      case 0x56c0db:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56c0db: mov ebx, dword ptr [esi + 0xa7]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56c0e1: movsx eax, dx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56c0e4: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 56c0e7: shl ecx, 1
        R.ebx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 56c0e9: mov ebx, dword ptr [ecx + ebx]
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, (R.ebx >>> 0)); // 56c0ec: mov dword ptr [edi + eax*4], ebx
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 56c0ef: mov ebx, dword ptr [esi + 0xc]
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c0f2: movsx ebp, word ptr [esi + 0x3e]
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 56c0f6: mov ebx, dword ptr [ebx]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 56c0f8: add ebp, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56c0fa: inc edx
        R.ebx = (R.m.u32(((R.ebx + 0xa7) | 0) >>> 0)) | 0; // 56c0fb: mov ebx, dword ptr [ebx + 0xa7]
        R.eax = (R.m.u32(((R.ebx + R.ecx) | 0) >>> 0)) | 0; // 56c101: mov eax, dword ptr [ebx + ecx]
        R.m.w32(((R.edi + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 56c104: mov dword ptr [edi + ebp*4], eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 56c107: cmp dx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x56c0db; continue; } // 56c10b: jl 0x56c0db
        pc = 0x56c10d; continue;
      case 0x56c10d:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c10d: movsx ecx, word ptr [esi + 0x3e]
        R.push(0x4b07d0); // 56c111: push 0x4b07d0
        R.push(0x4); // 56c116: push 4
        R.push((R.ecx >>> 0)); // 56c118: push ecx
        R.push((R.edi >>> 0)); // 56c119: push edi
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 56c11a: call 0x945333
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c11f: movsx eax, word ptr [esi + 0x3e]
        R.push(0x4b07d0); // 56c123: push 0x4b07d0
        R.push(0x4); // 56c128: push 4
        R.edx = (((R.edi + R.eax * 4) | 0)) | 0; // 56c12a: lea edx, [edi + eax*4]
        R.push((R.eax >>> 0)); // 56c12d: push eax
        R.push((R.edx >>> 0)); // 56c12e: push edx
        R.call(0x945333, { n: 8, thisEcx: false, calleeClean: false }); // 56c12f: call 0x945333
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c134: movsx ecx, word ptr [esi + 0x3e]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 56c138: mov eax, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 56c13a: add esp, 0x20
        R.edx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 56c13d: mov edx, dword ptr [edi + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56c140: mov cx, word ptr [eax + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x80) | 0) >>> 0), 16); // 56c147: cmp cx, word ptr [edx + 0x80]
        if (R.cLE) { pc = 0x56c167; continue; } // 56c14e: jle 0x56c167
        pc = 0x56c150; continue;
      case 0x56c150:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56c150: mov ecx, dword ptr [esi + 8]
        R.push(0x1); // 56c153: push 1
        R.push((R.eax >>> 0)); // 56c155: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 56c156: call 0x4a2540
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c15b: movsx edx, word ptr [esi + 0x3e]
        R.push(0x2); // 56c15f: push 2
        R.eax = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 56c161: mov eax, dword ptr [edi + edx*4]
        R.push((R.eax >>> 0)); // 56c164: push eax
        pc = 0x56c17c; continue; // 56c165: jmp 0x56c17c
      case 0x56c167:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56c167: mov ecx, dword ptr [esi + 8]
        R.push(0x2); // 56c16a: push 2
        R.push((R.eax >>> 0)); // 56c16c: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 56c16d: call 0x4a2540
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c172: movsx ecx, word ptr [esi + 0x3e]
        R.push(0x1); // 56c176: push 1
        R.edx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 56c178: mov edx, dword ptr [edi + ecx*4]
        R.push((R.edx >>> 0)); // 56c17b: push edx
        pc = 0x56c17c; continue;
      case 0x56c17c:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56c17c: mov ecx, dword ptr [esi + 8]
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 56c17f: call 0x4a2540
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 56c184: xor cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56c186: mov byte ptr [esp + 0x13], cl
        pc = 0x56c18a; continue;
      case 0x56c18a:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 56c18a: test cl, cl
        if (!R.zf) { pc = 0x56c195; continue; } // 56c18c: jne 0x56c195
        pc = 0x56c18e; continue;
      case 0x56c18e:
        R.ebp = (0x1) | 0; // 56c18e: mov ebp, 1
        pc = 0x56c19b; continue; // 56c193: jmp 0x56c19b
      case 0x56c195:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56c195: mov bp, word ptr [esi + 0x3e]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.incdec(((R.ebp >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 56c199: inc bp
        pc = 0x56c19b; continue;
      case 0x56c19b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56c19b: mov ax, word ptr [esi + 0x3c]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x3); // 56c19f: mov byte ptr [esp + 0x12], 3
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 56c1a4: dec ax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 56c1a6: test ax, ax
        if (R.cL) { pc = 0x56c21b; continue; } // 56c1a9: jl 0x56c21b
        pc = 0x56c1ab; continue;
      case 0x56c1ab:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56c1ab: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56c1ae: lea ecx, [eax + eax*2]
        R.ebx = (((R.eax + R.ecx * 4) | 0)) | 0; // 56c1b1: lea ebx, [eax + ecx*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x3, 32)) | 0; // 56c1b4: shl ebx, 3
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56c1b7: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56c1b8: mov dword ptr [esp + 0x18], eax
        pc = 0x56c1bc; continue;
      case 0x56c1bc:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 56c1bc: mov eax, dword ptr [esi + 0xa3]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56c1c2: mov dl, byte ptr [esp + 0x12]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56c1c6: xor edi, edi
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56c1c8: mov byte ptr [esp + 0x1c], dl
        R.sub(R.m.u16(((R.ebx + R.eax + 0x1a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 56c1cc: cmp word ptr [ebx + eax + 0x1a], di
        if (R.cLE) { pc = 0x56c205; continue; } // 56c1d1: jle 0x56c205
        pc = 0x56c1d3; continue;
      case 0x56c1d3:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 56c1d3: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56c1d7: movsx ecx, bp
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 56c1da: inc ebp
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 56c1db: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56c1de: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 56c1e2: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56c1e3: mov ecx, dword ptr [esi + 8]
        R.push((R.eax >>> 0)); // 56c1e6: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 56c1e7: call 0x4a2540
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56c1ec: mov dl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 56c1f0: add dl, 2
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56c1f3: inc edi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56c1f4: mov byte ptr [esp + 0x12], dl
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 56c1f8: mov edx, dword ptr [esi + 0xa3]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edx + 0x1a) | 0) >>> 0), 16); // 56c1fe: cmp di, word ptr [ebx + edx + 0x1a]
        if (R.cL) { pc = 0x56c1d3; continue; } // 56c203: jl 0x56c1d3
        pc = 0x56c205; continue;
      case 0x56c205:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 56c205: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.sub((R.ebx >>> 0), 0x68, 32)) | 0; // 56c209: sub ebx, 0x68
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 56c20c: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56c20d: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x56c1bc; continue; } // 56c211: jne 0x56c1bc
        pc = 0x56c213; continue;
      case 0x56c213:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 56c213: mov edi, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56c217: mov cl, byte ptr [esp + 0x13]
        pc = 0x56c21b; continue;
      case 0x56c21b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 56c21b: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 56c21d: cmp cl, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56c220: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x56c18a; continue; } // 56c224: jl 0x56c18a
        pc = 0x56c22a; continue;
      case 0x56c22a:
        R.push((R.edi >>> 0)); // 56c22a: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56c22b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56c230: add esp, 4
        R.ebp = (R.pop()) | 0; // 56c233: pop ebp
        R.edi = (R.pop()) | 0; // 56c234: pop edi
        R.esi = (R.pop()) | 0; // 56c235: pop esi
        R.ebx = (R.pop()) | 0; // 56c236: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 56c237: add esp, 0x210
        return R.ret(0); // 56c23d: ret 
      default: throw new Error(`f_56c010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
