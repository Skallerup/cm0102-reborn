// 0x5cbdf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b3d0=1, 54a110=0t, 54c5b0=2tc, 54c8e0=2tc, 5ae6a0=3c, 5c5f40=2tc, 5c6f00=4tc, 5cc3e0=2tc, 5e8290=9, 68d0d0=2tc, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cbdf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cbdf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cbdf0:
        R.push(0xffffffff); // 5cbdf0: push -1
        R.push(0x95a3c6); // 5cbdf2: push 0x95a3c6
        R.eax = (0) | 0; // 5cbdf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5cbdfd: push eax
        /* fs */ // 5cbdfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 5cbe05: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 5cbe0b: push ebx
        R.push((R.ebp >>> 0)); // 5cbe0c: push ebp
        R.push((R.esi >>> 0)); // 5cbe0d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5cbe0e: mov esi, ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5cbe10: lea ecx, [esp + 0x28]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5cbe14: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5cbe19: xor ebx, ebx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5cbe1b: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, (R.ebx >>> 0)); // 5cbe1f: mov dword ptr [esp + 0x24c], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5cbe26: call 0x54a110
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5cbe2b: mov eax, dword ptr [0xae2350]
        R.push(0x1); // 5cbe30: push 1
        R.push((R.eax >>> 0)); // 5cbe32: push eax
        R.m.w8(((R.esp + 0x254) | 0) >>> 0, 0x1); // 5cbe33: mov byte ptr [esp + 0x254], 1
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5cbe3b: call 0x945501
        R.ebp = ((R.eax >>> 0)) | 0; // 5cbe40: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cbe42: add esp, 8
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5cbe45: cmp ebp, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5cbe47: mov dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x5cbeae; continue; } // 5cbe4b: jne 0x5cbeae
        pc = 0x5cbe4d; continue;
      case 0x5cbe4d:
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5cbe4d: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 5cbe51: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 5cbe58: push ecx
        R.push((R.edx >>> 0)); // 5cbe59: push edx
        R.push((R.ebx >>> 0)); // 5cbe5a: push ebx
        R.push((R.ebx >>> 0)); // 5cbe5b: push ebx
        R.push(0x9cd0a0); // 5cbe5c: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5cbe61: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5cbe66: add esp, 0x14
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 5cbe69: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 5cbe6d: lea ecx, [esp + 0x144]
        R.push(0x1738); // 5cbe74: push 0x1738
        R.push((R.eax >>> 0)); // 5cbe79: push eax
        R.push((R.ecx >>> 0)); // 5cbe7a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5cbe7b: call 0x90d130
        R.push((R.eax >>> 0)); // 5cbe80: push eax
        R.push(0x9870e8); // 5cbe81: push 0x9870e8
        R.push(0xae24d0); // 5cbe86: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5cbe8b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5cbe90: push ebx
        R.push(0xae24d0); // 5cbe91: push 0xae24d0
        R.push(0x9870e0); // 5cbe96: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5cbe9b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5cbea0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5cbea3: mov dword ptr [0xb67a34], ebx
        pc = 0x5cc2b1; continue; // 5cbea9: jmp 0x5cc2b1
      case 0x5cbeae:
        R.edx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5cbeae: mov edx, dword ptr [esp + 0x254]
        R.push((R.edi >>> 0)); // 5cbeb5: push edi
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5cbeb6: lea eax, [esp + 0x34]
        R.push(0x4); // 5cbeba: push 4
        R.edi = (((R.edx + 0x3) | 0)) | 0; // 5cbebc: lea edi, [edx + 3]
        R.push((R.eax >>> 0)); // 5cbebf: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5cbec0: mov ecx, edi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5cbec2: call 0x54c8e0
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5cbec7: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 5cbecb: push eax
        R.push((R.ecx >>> 0)); // 5cbecc: push ecx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5cbecd: lea ecx, [esp + 0x34]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5cbed1: call 0x417c10
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5cbed6: lea edx, [esp + 0x34]
        R.push(0x4); // 5cbeda: push 4
        R.push((R.edx >>> 0)); // 5cbedc: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5cbedd: mov ecx, edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5cbedf: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5cbee4: push eax
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5cbee5: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5cbee9: push eax
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5cbeea: lea ecx, [esp + 0x48]
        pc = 0x5cbeee; continue;
      case 0x5cbeee:
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5cbeee: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x42) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbef3: mov ax, word ptr [esp + 0x42]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbef8: mov cx, word ptr [esp + 0x2e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5cbefd: cmp ax, cx
        if (R.cf) { pc = 0x5cc002; continue; } // 5cbf00: jb 0x5cc002
        pc = 0x5cbf06; continue;
      case 0x5cbf06:
        if (!R.cBE) { pc = 0x5cbf1f; continue; } // 5cbf06: ja 0x5cbf1f
        pc = 0x5cbf08; continue;
      case 0x5cbf08:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbf08: mov cx, word ptr [esp + 0x40]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5cbf0d: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 5cbf0f: cmp cx, word ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5cbf14: setl al
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cbf17: cmp eax, ebx
        if (!R.zf) { pc = 0x5cc002; continue; } // 5cbf19: jne 0x5cc002
        pc = 0x5cbf1f; continue;
      case 0x5cbf1f:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5cbf1f: mov byte ptr [esp + 0x10], 0
        pc = 0x5cbf24; continue;
      case 0x5cbf24:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5cbf24: mov byte ptr [esp + 0x14], 0
        pc = 0x5cbf29; continue;
      case 0x5cbf29:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cbf29: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cbf2d: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 5cbf31: push edx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5cbf32: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 5cbf36: push eax
        R.push((R.ecx >>> 0)); // 5cbf37: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5cbf38: mov ecx, dword ptr [0xae2a58]
        R.call(0x5ae6a0, { n: 3, thisEcx: false, calleeClean: true }); // 5cbf3e: call 0x5ae6a0
        R.edi = ((R.eax >>> 0)) | 0; // 5cbf43: mov edi, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5cbf45: mov ecx, edi
        R.edx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 5cbf47: mov edx, dword ptr [edi + 2]
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5cbf4a: mov dword ptr [edi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5cbf4d: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cbf52: cmp eax, ebx
        if (R.zf) { pc = 0x5cbfbf; continue; } // 5cbf54: je 0x5cbfbf
        pc = 0x5cbf56; continue;
      case 0x5cbf56:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 5cbf56: mov ecx, dword ptr [eax + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5cbf59: mov ecx, dword ptr [ecx + 0x53]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5cbf5c: cmp ecx, ebx
        if (R.zf) { pc = 0x5cbfb4; continue; } // 5cbf5e: je 0x5cbfb4
        pc = 0x5cbf60; continue;
      case 0x5cbf60:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5cbf60: mov ecx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 5cbf62: mov dword ptr [esp + 0x3c], ecx
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 5cbf66: mov edx, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5cbf69: mov eax, dword ptr [edx + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cbf6c: cmp eax, ebx
        if (R.zf) { pc = 0x5cbfb4; continue; } // 5cbf6e: je 0x5cbfb4
        pc = 0x5cbf70; continue;
      case 0x5cbf70:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cbf70: mov eax, dword ptr [eax]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5cbf72: lea edx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5cbf76: mov dword ptr [esp + 0x1c], eax
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, 0x1); // 5cbf7a: mov byte ptr [ecx + ebp], 1
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cbf7e: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x4); // 5cbf82: push 4
        R.push((R.edx >>> 0)); // 5cbf84: push edx
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, 0x1); // 5cbf85: mov byte ptr [ecx + ebp], 1
        R.eax = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cbf89: mov eax, dword ptr [esi + 0x34f6]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5cbf8f: mov ecx, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5cbf93: mov ecx, dword ptr [eax + ecx*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5cbf96: call 0x68d0d0
        R.eax = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cbf9b: mov eax, dword ptr [esi + 0x34f6]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cbfa1: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5cbfa5: lea edx, [esp + 0x3c]
        R.push(0x4); // 5cbfa9: push 4
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5cbfab: mov ecx, dword ptr [eax + ecx*4]
        R.push((R.edx >>> 0)); // 5cbfae: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5cbfaf: call 0x68d0d0
        pc = 0x5cbfb4; continue;
      case 0x5cbfb4:
        R.ecx = ((R.edi >>> 0)) | 0; // 5cbfb4: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5cbfb6: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cbfbb: cmp eax, ebx
        if (!R.zf) { pc = 0x5cbf56; continue; } // 5cbfbd: jne 0x5cbf56
        pc = 0x5cbfbf; continue;
      case 0x5cbfbf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cbfbf: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5cbfc3: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5cbfc5: cmp al, 1
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cbfc7: mov byte ptr [esp + 0x14], al
        if (R.cBE) { pc = 0x5cbf29; continue; } // 5cbfcb: jbe 0x5cbf29
        pc = 0x5cbfd1; continue;
      case 0x5cbfd1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cbfd1: mov al, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5cbfd5: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5cbfd7: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cbfd9: mov byte ptr [esp + 0x10], al
        if (R.cBE) { pc = 0x5cbf24; continue; } // 5cbfdd: jbe 0x5cbf24
        pc = 0x5cbfe3; continue;
      case 0x5cbfe3:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5cbfe3: lea edx, [esp + 0x34]
        R.push(0x1); // 5cbfe7: push 1
        R.push((R.edx >>> 0)); // 5cbfe9: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5cbfea: lea ecx, [esp + 0x34]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5cbfee: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5cbff3: push eax
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5cbff4: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5cbff8: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5cbff9: lea ecx, [esp + 0x34]
        pc = 0x5cbeee; continue; // 5cbffd: jmp 0x5cbeee
      case 0x5cc002:
        R.eax = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5cc002: mov eax, dword ptr [esi + 0x34fe]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cc008: cmp eax, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cc00a: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x5cc2a7; continue; } // 5cc00e: jle 0x5cc2a7
        pc = 0x5cc014; continue;
      case 0x5cc014:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 5cc014: mov dword ptr [esp + 0x34], ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x1); // 5cc018: mov dword ptr [esp + 0x24], 1
        pc = 0x5cc020; continue;
      case 0x5cc020:
        R.ecx = (R.m.u32(((R.esi + 0x34fa) | 0) >>> 0)) | 0; // 5cc020: mov ecx, dword ptr [esi + 0x34fa]
        R.ebx = (R.m.u32(((R.ebx + R.ecx) | 0) >>> 0)) | 0; // 5cc026: mov ebx, dword ptr [ebx + ecx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5cc029: mov dword ptr [esp + 0x14], ebx
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5cc02d: mov edx, dword ptr [ebx]
        R.sub(R.m.u8(((R.edx + R.ebp) | 0) >>> 0), 0x0, 8); // 5cc02f: cmp byte ptr [edx + ebp], 0
        if (!R.zf) { pc = 0x5cc280; continue; } // 5cc033: jne 0x5cc280
        pc = 0x5cc039; continue;
      case 0x5cc039:
        R.edi = (((R.m.u16(((R.esp + 0x25c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc039: movsx edi, word ptr [esp + 0x25c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5cc041: xor ecx, ecx
        R.ebp = (0x1) | 0; // 5cc043: mov ebp, 1
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cc048: test edi, edi
        if (R.cLE) { pc = 0x5cc27c; continue; } // 5cc04a: jle 0x5cc27c
        pc = 0x5cc050; continue;
      case 0x5cc050:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5cc050: mov eax, dword ptr [esp + 0x258]
        R.edx = (((R.eax + 0xc) | 0)) | 0; // 5cc057: lea edx, [eax + 0xc]
        pc = 0x5cc05a; continue;
      case 0x5cc05a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5cc05a: test ebp, ebp
        if (R.zf) { pc = 0x5cc082; continue; } // 5cc05c: je 0x5cc082
        pc = 0x5cc05e; continue;
      case 0x5cc05e:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5cc05e: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5cc060: cmp eax, -1
        if (R.zf) { pc = 0x5cc070; continue; } // 5cc063: je 0x5cc070
        pc = 0x5cc065; continue;
      case 0x5cc065:
        R.ebx = (R.m.u32(((R.ebx + 0x71) | 0) >>> 0)) | 0; // 5cc065: mov ebx, dword ptr [ebx + 0x71]
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.eax >>> 0), 32); // 5cc068: cmp dword ptr [ebx], eax
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cc06a: mov ebx, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x5cc072; continue; } // 5cc06e: jne 0x5cc072
        pc = 0x5cc070; continue;
      case 0x5cc070:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5cc070: xor ebp, ebp
        pc = 0x5cc072; continue;
      case 0x5cc072:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5cc072: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x14, 32)) | 0; // 5cc073: add edx, 0x14
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5cc076: cmp ecx, edi
        if (R.cL) { pc = 0x5cc05a; continue; } // 5cc078: jl 0x5cc05a
        pc = 0x5cc07a; continue;
      case 0x5cc07a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5cc07a: test ebp, ebp
        if (!R.zf) { pc = 0x5cc27c; continue; } // 5cc07c: jne 0x5cc27c
        pc = 0x5cc082; continue;
      case 0x5cc082:
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5cc082: mov ecx, dword ptr [esp + 0x258]
        R.sub(R.m.u8(((R.ecx + 0x2) | 0) >>> 0), 0x1, 8); // 5cc089: cmp byte ptr [ecx + 2], 1
        if (!R.zf) { pc = 0x5cc0a6; continue; } // 5cc08d: jne 0x5cc0a6
        pc = 0x5cc08f; continue;
      case 0x5cc08f:
        R.eax = (R.m.u32(((R.ebx + 0x71) | 0) >>> 0)) | 0; // 5cc08f: mov eax, dword ptr [ebx + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc092: test eax, eax
        if (R.zf) { pc = 0x5cc0a6; continue; } // 5cc094: je 0x5cc0a6
        pc = 0x5cc096; continue;
      case 0x5cc096:
        R.edx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5cc096: mov edx, dword ptr [0x9cfa08]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cc09c: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5cc09e: cmp ecx, edx
        if (R.zf) { pc = 0x5cc27c; continue; } // 5cc0a0: je 0x5cc27c
        pc = 0x5cc0a6; continue;
      case 0x5cc0a6:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5cc0a6: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cc0aa: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.eax >>> 0)) | 0; // 5cc0ae: mov ecx, eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5cc0b0: cmp eax, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5cc0b2: mov dword ptr [esp + 0x20], ecx
        if (!R.cL) { pc = 0x5cc27c; continue; } // 5cc0b6: jge 0x5cc27c
        pc = 0x5cc0bc; continue;
      case 0x5cc0bc:
        R.eax = (R.m.u32(((R.esi + 0x34fa) | 0) >>> 0)) | 0; // 5cc0bc: mov eax, dword ptr [esi + 0x34fa]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5cc0c2: mov edx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5cc0c6: mov edi, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cc0c9: mov ecx, dword ptr [edi]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 5cc0cb: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x5cc1ef; continue; } // 5cc0cf: jne 0x5cc1ef
        pc = 0x5cc0d5; continue;
      case 0x5cc0d5:
        R.push(0x1f4); // 5cc0d5: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cc0da: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5cc0df: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc0e3: add esp, 4
        R.eax = (((R.m.u16(((R.esp + 0x25c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc0e6: movsx eax, word ptr [esp + 0x25c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5cc0ee: xor ecx, ecx
        R.ebp = (0x1) | 0; // 5cc0f0: mov ebp, 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc0f5: test eax, eax
        if (R.cLE) { pc = 0x5cc1ef; continue; } // 5cc0f7: jle 0x5cc1ef
        pc = 0x5cc0fd; continue;
      case 0x5cc0fd:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5cc0fd: mov eax, dword ptr [esp + 0x258]
        R.edx = (((R.eax + 0xc) | 0)) | 0; // 5cc104: lea edx, [eax + 0xc]
        pc = 0x5cc107; continue;
      case 0x5cc107:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5cc107: test ebp, ebp
        if (R.zf) { pc = 0x5cc137; continue; } // 5cc109: je 0x5cc137
        pc = 0x5cc10b; continue;
      case 0x5cc10b:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5cc10b: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5cc10d: cmp eax, -1
        if (R.zf) { pc = 0x5cc11d; continue; } // 5cc110: je 0x5cc11d
        pc = 0x5cc112; continue;
      case 0x5cc112:
        R.ebx = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 5cc112: mov ebx, dword ptr [edi + 0x71]
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.eax >>> 0), 32); // 5cc115: cmp dword ptr [ebx], eax
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cc117: mov ebx, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x5cc11f; continue; } // 5cc11b: jne 0x5cc11f
        pc = 0x5cc11d; continue;
      case 0x5cc11d:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5cc11d: xor ebp, ebp
        pc = 0x5cc11f; continue;
      case 0x5cc11f:
        R.eax = (((R.m.u16(((R.esp + 0x25c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc11f: movsx eax, word ptr [esp + 0x25c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5cc127: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x14, 32)) | 0; // 5cc128: add edx, 0x14
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cc12b: cmp ecx, eax
        if (R.cL) { pc = 0x5cc107; continue; } // 5cc12d: jl 0x5cc107
        pc = 0x5cc12f; continue;
      case 0x5cc12f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5cc12f: test ebp, ebp
        if (!R.zf) { pc = 0x5cc1ef; continue; } // 5cc131: jne 0x5cc1ef
        pc = 0x5cc137; continue;
      case 0x5cc137:
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5cc137: mov ecx, dword ptr [esp + 0x258]
        R.sub(R.m.u8(((R.ecx + 0x2) | 0) >>> 0), 0x1, 8); // 5cc13e: cmp byte ptr [ecx + 2], 1
        if (!R.zf) { pc = 0x5cc15b; continue; } // 5cc142: jne 0x5cc15b
        pc = 0x5cc144; continue;
      case 0x5cc144:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 5cc144: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc147: test eax, eax
        if (R.zf) { pc = 0x5cc15b; continue; } // 5cc149: je 0x5cc15b
        pc = 0x5cc14b; continue;
      case 0x5cc14b:
        R.edx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5cc14b: mov edx, dword ptr [0x9cfa08]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cc151: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5cc153: cmp ecx, edx
        if (R.zf) { pc = 0x5cc1ef; continue; } // 5cc155: je 0x5cc1ef
        pc = 0x5cc15b; continue;
      case 0x5cc15b:
        R.ecx = (R.m.u32(((R.ebx + 0x88) | 0) >>> 0)) | 0; // 5cc15b: mov ecx, dword ptr [ebx + 0x88]
        R.eax = (0x5) | 0; // 5cc161: mov eax, 5
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cc166: cmp ecx, eax
        if (!R.cL) { pc = 0x5cc172; continue; } // 5cc168: jge 0x5cc172
        pc = 0x5cc16a; continue;
      case 0x5cc16a:
        R.sub(R.m.u32(((R.edi + 0x88) | 0) >>> 0), (R.eax >>> 0), 32); // 5cc16a: cmp dword ptr [edi + 0x88], eax
        if (R.cL) { pc = 0x5cc1ef; continue; } // 5cc170: jl 0x5cc1ef
        pc = 0x5cc172; continue;
      case 0x5cc172:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cc172: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5cc174: mov ecx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 5cc176: push eax
        R.push((R.ecx >>> 0)); // 5cc177: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5cc178: mov ecx, esi
        R.call(0x5cc3e0, { n: 2, thisEcx: true, calleeClean: true }); // 5cc17a: call 0x5cc3e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc17f: test eax, eax
        if (!R.zf) { pc = 0x5cc1ef; continue; } // 5cc181: jne 0x5cc1ef
        pc = 0x5cc183; continue;
      case 0x5cc183:
        R.edx = (R.m.u32(((R.ebx + 0x71) | 0) >>> 0)) | 0; // 5cc183: mov edx, dword ptr [ebx + 0x71]
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 5cc186: mov eax, dword ptr [edi + 0x71]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cc189: cmp edx, eax
        if (!R.zf) { pc = 0x5cc1a4; continue; } // 5cc18b: jne 0x5cc1a4
        pc = 0x5cc18d; continue;
      case 0x5cc18d:
        R.push(0x3e8); // 5cc18d: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cc192: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cc197: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc19b: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cc19e: add ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5cc1a0: mov dword ptr [esp + 0x10], ecx
        pc = 0x5cc1a4; continue;
      case 0x5cc1a4:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x190, 32); // 5cc1a4: cmp dword ptr [esp + 0x10], 0x190
        if (R.cLE) { pc = 0x5cc1ef; continue; } // 5cc1ac: jle 0x5cc1ef
        pc = 0x5cc1ae; continue;
      case 0x5cc1ae:
        R.eax = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cc1ae: mov eax, dword ptr [esi + 0x34f6]
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5cc1b4: mov ebp, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 5cc1b8: mov eax, dword ptr [eax + ebp]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5cc1bb: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5cc1be: mov dword ptr [eax + 0xa], ecx
        R.edx = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cc1c1: mov edx, dword ptr [esi + 0x34f6]
        R.ecx = (R.m.u32(((R.edx + R.ebp) | 0) >>> 0)) | 0; // 5cc1c7: mov ecx, dword ptr [edx + ebp]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5cc1ca: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc1cf: test eax, eax
        if (R.zf) { pc = 0x5cc207; continue; } // 5cc1d1: je 0x5cc207
        pc = 0x5cc1d3; continue;
      case 0x5cc1d3:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cc1d3: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cc1d5: mov ecx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5cc1d7: cmp eax, ecx
        if (R.zf) { pc = 0x5cc1ef; continue; } // 5cc1d9: je 0x5cc1ef
        pc = 0x5cc1db; continue;
      case 0x5cc1db:
        R.ecx = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cc1db: mov ecx, dword ptr [esi + 0x34f6]
        R.ecx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 5cc1e1: mov ecx, dword ptr [ecx + ebp]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5cc1e4: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc1e9: test eax, eax
        if (R.zf) { pc = 0x5cc207; continue; } // 5cc1eb: je 0x5cc207
        pc = 0x5cc1ed; continue;
      case 0x5cc1ed:
        pc = 0x5cc1d3; continue; // 5cc1ed: jmp 0x5cc1d3
      case 0x5cc1ef:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5cc1ef: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5cc1f3: mov eax, dword ptr [esi + 0x34fe]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5cc1f9: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cc1fa: cmp ecx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5cc1fc: mov dword ptr [esp + 0x20], ecx
        if (!R.cL) { pc = 0x5cc27c; continue; } // 5cc200: jge 0x5cc27c
        pc = 0x5cc202; continue;
      case 0x5cc202:
        pc = 0x5cc0bc; continue; // 5cc202: jmp 0x5cc0bc
      case 0x5cc207:
        R.push(0x2); // 5cc207: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cc209: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc20e: add esp, 4
        R.push((R.eax >>> 0)); // 5cc211: push eax
        R.push((R.edi >>> 0)); // 5cc212: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5cc213: call 0x53b3d0
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5cc218: mov edx, dword ptr [esp + 0x260]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc21f: add esp, 4
        R.push((R.eax >>> 0)); // 5cc222: push eax
        R.eax = (((R.edx + 0x3) | 0)) | 0; // 5cc223: lea eax, [edx + 3]
        R.push((R.eax >>> 0)); // 5cc226: push eax
        R.push((R.ebx >>> 0)); // 5cc227: push ebx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5cc228: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc22d: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5cc230: mov ecx, esi
        R.push((R.eax >>> 0)); // 5cc232: push eax
        R.call(0x5c6f00, { n: 4, thisEcx: true, calleeClean: true }); // 5cc233: call 0x5c6f00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc238: test eax, eax
        if (R.zf) { pc = 0x5cc27c; continue; } // 5cc23a: je 0x5cc27c
        pc = 0x5cc23c; continue;
      case 0x5cc23c:
        R.push(0x1); // 5cc23c: push 1
        R.push((R.eax >>> 0)); // 5cc23e: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5cc23f: mov ecx, esi
        R.call(0x5c5f40, { n: 2, thisEcx: true, calleeClean: true }); // 5cc241: call 0x5c5f40
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cc246: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5cc248: mov eax, dword ptr [esp + 0x18]
        R.push(0x4); // 5cc24c: push 4
        R.push((R.edi >>> 0)); // 5cc24e: push edi
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x1); // 5cc24f: mov byte ptr [ecx + eax], 1
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5cc253: mov edx, dword ptr [ebx]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, 0x1); // 5cc255: mov byte ptr [eax + edx], 1
        R.eax = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cc259: mov eax, dword ptr [esi + 0x34f6]
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 5cc25f: mov ecx, dword ptr [eax + ebp]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5cc262: call 0x68d0d0
        R.ecx = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cc267: mov ecx, dword ptr [esi + 0x34f6]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5cc26d: mov edx, dword ptr [esp + 0x20]
        R.push(0x4); // 5cc271: push 4
        R.push((R.ebx >>> 0)); // 5cc273: push ebx
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 5cc274: mov ecx, dword ptr [ecx + edx*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5cc277: call 0x68d0d0
        pc = 0x5cc27c; continue;
      case 0x5cc27c:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5cc27c: mov ebp, dword ptr [esp + 0x18]
        pc = 0x5cc280; continue;
      case 0x5cc280:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5cc280: mov ecx, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5cc284: mov ebx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5cc288: mov eax, dword ptr [esi + 0x34fe]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5cc28e: inc ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5cc28f: mov dword ptr [esp + 0x24], ecx
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 5cc293: add ebx, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5cc296: dec ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 5cc297: mov dword ptr [esp + 0x34], ebx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cc29b: cmp ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cc29d: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x5cc020; continue; } // 5cc2a1: jl 0x5cc020
        pc = 0x5cc2a7; continue;
      case 0x5cc2a7:
        R.push((R.ebp >>> 0)); // 5cc2a7: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5cc2a8: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc2ad: add esp, 4
        R.edi = (R.pop()) | 0; // 5cc2b0: pop edi
        pc = 0x5cc2b1; continue;
      case 0x5cc2b1:
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5cc2b1: mov ecx, dword ptr [esp + 0x244]
        R.esi = (R.pop()) | 0; // 5cc2b8: pop esi
        R.ebp = (R.pop()) | 0; // 5cc2b9: pop ebp
        R.ebx = (R.pop()) | 0; // 5cc2ba: pop ebx
        /* fs */ // 5cc2bb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x244, 32)) | 0; // 5cc2c2: add esp, 0x244
        return R.ret(2); // 5cc2c8: ret 8
      default: throw new Error(`f_5cbdf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
