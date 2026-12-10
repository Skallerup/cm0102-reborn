// 0x5ce060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 522c70=3tc, 54a3f0=0t, 54c5b0=2tc, 54c8e0=2tc, 600a50=5, 68d040=0t, 68d080=12t, 68d1b0=0t, 68d1d0=0t, 68d280=1tc, 785830=1tc, 7861e0=2c, 7e6380=1tc, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ce060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ce060;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5aaf00:
        R.push(0xffffffff); // 5aaf00: push -1
        R.push(0x959670); // 5aaf02: push 0x959670
        R.eax = (0) | 0; // 5aaf07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5aaf0d: push eax
        /* fs */ // 5aaf0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 5aaf15: sub esp, 0x24
        R.push((R.ebx >>> 0)); // 5aaf18: push ebx
        R.push((R.ebp >>> 0)); // 5aaf19: push ebp
        R.push((R.esi >>> 0)); // 5aaf1a: push esi
        R.push((R.edi >>> 0)); // 5aaf1b: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5aaf1c: mov edi, ecx
        R.ecx = (0xae2c90) | 0; // 5aaf1e: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5aaf23: mov dword ptr [esp + 0x10], edi
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5aaf27: call 0x54a3f0
        R.ebx = ((R.eax >>> 0)) | 0; // 5aaf2c: mov ebx, eax
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 5aaf2e: cmp bx, 2
        if (R.zf) { pc = 0x5aaf3a; continue; } // 5aaf32: je 0x5aaf3a
        pc = 0x5aaf34; continue;
      case 0x5aaf34:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x3, 16); // 5aaf34: cmp bx, 3
        if (!R.zf) { pc = 0x5aaf97; continue; } // 5aaf38: jne 0x5aaf97
        pc = 0x5aaf3a; continue;
      case 0x5aaf3a:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5aaf3a: lea eax, [esp + 0x24]
        R.push(0x3); // 5aaf3e: push 3
        R.push((R.eax >>> 0)); // 5aaf40: push eax
        R.ecx = (0xae2c90) | 0; // 5aaf41: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5aaf46: call 0x54c5b0
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5aaf4b: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 5aaf4f: mov dword ptr [esp + 0x3c], 0
        R.push((R.ecx >>> 0)); // 5aaf57: push ecx
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 5aaf58: mov ecx, dword ptr [0xb74434]
        R.call(0x7e6380, { n: 1, thisEcx: true, calleeClean: true }); // 5aaf5e: call 0x7e6380
        R.sub(((R.ebx >>> 0) & 0xffff), 0x3, 16); // 5aaf63: cmp bx, 3
        if (!R.zf) { pc = 0x5aaf8f; continue; } // 5aaf67: jne 0x5aaf8f
        pc = 0x5aaf69; continue;
      case 0x5aaf69:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5aaf69: lea edx, [esp + 0x1c]
        R.push(0x1); // 5aaf6d: push 1
        R.push((R.edx >>> 0)); // 5aaf6f: push edx
        R.ecx = (0xae2c90) | 0; // 5aaf70: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5aaf75: call 0x54c5b0
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 5aaf7a: mov ecx, dword ptr [0xb74434]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5aaf80: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5aaf84: push eax
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 5aaf85: mov byte ptr [esp + 0x40], 1
        R.call(0x7e6380, { n: 1, thisEcx: true, calleeClean: true }); // 5aaf8a: call 0x7e6380
        pc = 0x5aaf8f; continue;
      case 0x5aaf8f:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 5aaf8f: mov dword ptr [esp + 0x3c], 0xffffffff
        pc = 0x5aaf97; continue;
      case 0x5aaf97:
        R.eax = (R.m.u32(((R.edi + 0x1128) | 0) >>> 0)) | 0; // 5aaf97: mov eax, dword ptr [edi + 0x1128]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaf9d: test eax, eax
        if (R.zf) { pc = 0x5ab06d; continue; } // 5aaf9f: je 0x5ab06d
        pc = 0x5aafa5; continue;
      case 0x5aafa5:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5aafa5: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5aafa8: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x1128) | 0) >>> 0)) | 0; // 5aafab: mov ecx, dword ptr [edi + 0x1128]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aafb1: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5aafb6: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aafb8: test esi, esi
        if (R.zf) { pc = 0x5ab049; continue; } // 5aafba: je 0x5ab049
        pc = 0x5aafc0; continue;
      case 0x5aafc0:
        R.push(0x0); // 5aafc0: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 5aafc2: mov ecx, esi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aafc4: call 0x785830
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5aafc9: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5aafcf: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5aafd2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5aafd5: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5aafd7: add ecx, eax
        R.push(0x1); // 5aafd9: push 1
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 5aafdb: lea edi, [ecx + edx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 5aafde: mov ecx, esi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aafe0: call 0x785830
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5aafe5: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5aafeb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5aafee: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5aaff1: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5aaff3: add ecx, eax
        R.push(0xe); // 5aaff5: push 0xe
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 5aaff7: lea ebp, [ecx + edx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 5aaffa: mov ecx, esi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aaffc: call 0x785830
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab001: test eax, eax
        if (R.zf) { pc = 0x5ab012; continue; } // 5ab003: je 0x5ab012
        pc = 0x5ab005; continue;
      case 0x5ab005:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5ab005: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 5ab00b: push edi
        R.push((R.esi >>> 0)); // 5ab00c: push esi
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5ab00d: call 0x7861e0
        pc = 0x5ab012; continue;
      case 0x5ab012:
        R.push(0xf); // 5ab012: push 0xf
        R.ecx = ((R.esi >>> 0)) | 0; // 5ab014: mov ecx, esi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5ab016: call 0x785830
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab01b: test eax, eax
        if (R.zf) { pc = 0x5ab02c; continue; } // 5ab01d: je 0x5ab02c
        pc = 0x5ab01f; continue;
      case 0x5ab01f:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5ab01f: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebp >>> 0)); // 5ab025: push ebp
        R.push((R.esi >>> 0)); // 5ab026: push esi
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5ab027: call 0x7861e0
        pc = 0x5ab02c; continue;
      case 0x5ab02c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ab02c: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx + 0x1128) | 0) >>> 0)) | 0; // 5ab030: mov ecx, dword ptr [edx + 0x1128]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ab036: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5ab03b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ab03d: test esi, esi
        if (!R.zf) { pc = 0x5aafc0; continue; } // 5ab03f: jne 0x5aafc0
        pc = 0x5ab045; continue;
      case 0x5ab045:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ab045: mov edi, dword ptr [esp + 0x10]
        pc = 0x5ab049; continue;
      case 0x5ab049:
        R.esi = (R.m.u32(((R.edi + 0x1128) | 0) >>> 0)) | 0; // 5ab049: mov esi, dword ptr [edi + 0x1128]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ab04f: test esi, esi
        if (R.zf) { pc = 0x5ab063; continue; } // 5ab051: je 0x5ab063
        pc = 0x5ab053; continue;
      case 0x5ab053:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ab053: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5ab055: call 0x68d040
        R.push((R.esi >>> 0)); // 5ab05a: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5ab05b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ab060: add esp, 4
        pc = 0x5ab063; continue;
      case 0x5ab063:
        R.m.w32(((R.edi + 0x1128) | 0) >>> 0, 0x0); // 5ab063: mov dword ptr [edi + 0x1128], 0
        pc = 0x5ab06d; continue;
      case 0x5ab06d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x5, 16); // 5ab06d: cmp bx, 5
        if (R.zf) { pc = 0x5ab07d; continue; } // 5ab071: je 0x5ab07d
        pc = 0x5ab073; continue;
      case 0x5ab073:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x6, 16); // 5ab073: cmp bx, 6
        if (!R.zf) { pc = 0x5ab191; continue; } // 5ab077: jne 0x5ab191
        pc = 0x5ab07d; continue;
      case 0x5ab07d:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5ab07d: lea eax, [esp + 0x24]
        R.push(0x1); // 5ab081: push 1
        R.push((R.eax >>> 0)); // 5ab083: push eax
        R.ecx = (0xae2c90) | 0; // 5ab084: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab089: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab08e: mov cx, word ptr [eax + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16); // 5ab092: cmp cx, word ptr [0xae2c92]
        if (!R.zf) { pc = 0x5ab191; continue; } // 5ab099: jne 0x5ab191
        pc = 0x5ab09f; continue;
      case 0x5ab09f:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 5ab09f: lea edx, [esp + 0x2c]
        R.push(0x1); // 5ab0a3: push 1
        R.push((R.edx >>> 0)); // 5ab0a5: push edx
        R.ecx = (0xae2c90) | 0; // 5ab0a6: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab0ab: call 0x54c8e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab0b0: mov ax, word ptr [eax]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5ab0b3: mov dword ptr [esp + 0x14], 0
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ab0bb: mov word ptr [esp + 0x1c], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ab0c0: mov al, byte ptr [0xb64738]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3); // 5ab0c5: mov dword ptr [esp + 0x18], 3
        pc = 0x5ab0cd; continue;
      case 0x5ab0cd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ab0cd: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ab0cf: test al, al
        if (R.cLE) { pc = 0x5ab179; continue; } // 5ab0d1: jle 0x5ab179
        pc = 0x5ab0d7; continue;
      case 0x5ab0d7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ab0d7: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ab0db: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5ab0df: and eax, 0xffff
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5ab0e4: lea edx, [ecx + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ab0e7: add eax, edx
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 5ab0e9: lea eax, [edi + eax*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5ab0ec: mov dword ptr [esp + 0x24], eax
        pc = 0x5ab0f0; continue;
      case 0x5ab0f0:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ab0f0: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ab0f4: movsx ecx, bl
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5ab0f7: mov eax, dword ptr [edx]
        R.ebp = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5ab0f9: mov ebp, dword ptr [eax + ecx*4]
        R.esi = (R.m.u32(((R.ebp + 0x6) | 0) >>> 0)) | 0; // 5ab0fc: mov esi, dword ptr [ebp + 6]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ab0ff: test esi, esi
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.esi >>> 0)); // 5ab101: mov dword ptr [ebp + 0xa], esi
        if (R.zf) { pc = 0x5ab16a; continue; } // 5ab104: je 0x5ab16a
        pc = 0x5ab106; continue;
      case 0x5ab106:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ab106: mov edi, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 5ab108: mov eax, dword ptr [0x9cf684]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5ab10d: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ab10f: cmp ecx, eax
        if (!R.zf) { pc = 0x5ab166; continue; } // 5ab111: jne 0x5ab166
        pc = 0x5ab113; continue;
      case 0x5ab113:
        R.sub(R.m.u8(((R.edi + 0x3a) | 0) >>> 0), 0x1, 8); // 5ab113: cmp byte ptr [edi + 0x3a], 1
        if (!R.zf) { pc = 0x5ab166; continue; } // 5ab117: jne 0x5ab166
        pc = 0x5ab119; continue;
      case 0x5ab119:
        R.edx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 5ab119: mov edx, dword ptr [edi + 0x1c]
        R.push(0x0); // 5ab11c: push 0
        R.push(0x0); // 5ab11e: push 0
        R.push(0x1); // 5ab120: push 1
        R.push(0x1); // 5ab122: push 1
        R.push((R.edx >>> 0)); // 5ab124: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5ab125: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ab12a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab12d: test eax, eax
        if (!R.zf) { pc = 0x5ab158; continue; } // 5ab12f: jne 0x5ab158
        pc = 0x5ab131; continue;
      case 0x5ab131:
        R.push((R.eax >>> 0)); // 5ab131: push eax
        R.push((R.eax >>> 0)); // 5ab132: push eax
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 5ab133: mov eax, dword ptr [edi + 0x20]
        R.push(0x1); // 5ab136: push 1
        R.push(0x1); // 5ab138: push 1
        R.push((R.eax >>> 0)); // 5ab13a: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5ab13b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ab140: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab143: test eax, eax
        if (!R.zf) { pc = 0x5ab158; continue; } // 5ab145: jne 0x5ab158
        pc = 0x5ab147; continue;
      case 0x5ab147:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ab147: mov ecx, ebp
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5ab149: call 0x68d1d0
        R.push((R.esi >>> 0)); // 5ab14e: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ab14f: mov ecx, ebp
        R.call(0x68d280, { n: 1, thisEcx: true, calleeClean: true }); // 5ab151: call 0x68d280
        pc = 0x5ab15f; continue; // 5ab156: jmp 0x5ab15f
      case 0x5ab158:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ab158: mov ecx, ebp
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5ab15a: call 0x68d1d0
        pc = 0x5ab15f; continue;
      case 0x5ab15f:
        R.esi = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 5ab15f: mov esi, dword ptr [ebp + 0xa]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ab162: test esi, esi
        if (!R.zf) { pc = 0x5ab106; continue; } // 5ab164: jne 0x5ab106
        pc = 0x5ab166; continue;
      case 0x5ab166:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ab166: mov edi, dword ptr [esp + 0x10]
        pc = 0x5ab16a; continue;
      case 0x5ab16a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ab16a: mov al, byte ptr [0xb64738]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ab16f: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5ab171: cmp bl, al
        if (R.cL) { pc = 0x5ab0f0; continue; } // 5ab173: jl 0x5ab0f0
        pc = 0x5ab179; continue;
      case 0x5ab179:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ab179: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ab17d: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ab181: inc edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ab182: dec ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5ab183: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5ab187: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x5ab0cd; continue; } // 5ab18b: jne 0x5ab0cd
        pc = 0x5ab191; continue;
      case 0x5ab191:
        R.sub(R.m.u16(((0xae2a48) | 0) >>> 0), 0x0, 16); // 5ab191: cmp word ptr [0xae2a48], 0
        if (R.zf) { pc = 0x5ab214; continue; } // 5ab199: je 0x5ab214
        pc = 0x5ab19b; continue;
      case 0x5ab19b:
        R.ecx = (R.m.u32(((0xae2a4a) | 0) >>> 0)) | 0; // 5ab19b: mov ecx, dword ptr [0xae2a4a]
        R.m.w32(((0xae2a52) | 0) >>> 0, (R.ecx >>> 0)); // 5ab1a1: mov dword ptr [0xae2a52], ecx
        R.ecx = (0xae2a48) | 0; // 5ab1a7: mov ecx, 0xae2a48
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ab1ac: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab1b1: test eax, eax
        if (R.zf) { pc = 0x5ab20a; continue; } // 5ab1b3: je 0x5ab20a
        pc = 0x5ab1b5; continue;
      case 0x5ab1b5:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ab1b5: mov ecx, dword ptr [eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ab1b7: test ecx, ecx
        if (R.cL) { pc = 0x5ab1fc; continue; } // 5ab1b9: jl 0x5ab1fc
        pc = 0x5ab1bb; continue;
      case 0x5ab1bb:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ab1bb: mov edx, dword ptr [0xadadfc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ab1c1: test edx, edx
        if (R.zf) { pc = 0x5ab1fc; continue; } // 5ab1c3: je 0x5ab1fc
        pc = 0x5ab1c5; continue;
      case 0x5ab1c5:
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5ab1c5: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ab1c8: test ecx, ecx
        if (R.zf) { pc = 0x5ab1fc; continue; } // 5ab1ca: je 0x5ab1fc
        pc = 0x5ab1cc; continue;
      case 0x5ab1cc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ab1cc: mov dl, byte ptr [eax + 4]
        R.edi = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 5ab1cf: mov edi, dword ptr [ecx + 0x30]
        R.esi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ab1d2: movsx esi, dl
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ab1d5: cmp esi, edi
        if (!R.cLE) { pc = 0x5ab1fc; continue; } // 5ab1d7: jg 0x5ab1fc
        pc = 0x5ab1d9; continue;
      case 0x5ab1d9:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 5ab1d9: cmp dl, 0xff
        if (R.zf) { pc = 0x5ab1e4; continue; } // 5ab1dc: je 0x5ab1e4
        pc = 0x5ab1de; continue;
      case 0x5ab1de:
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 5ab1de: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 5ab1e1: mov ecx, dword ptr [edx + esi*4]
        pc = 0x5ab1e4; continue;
      case 0x5ab1e4:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x1, 8); // 5ab1e4: cmp byte ptr [ecx + 0x43], 1
        if (!R.zf) { pc = 0x5ab1fc; continue; } // 5ab1e8: jne 0x5ab1fc
        pc = 0x5ab1ea; continue;
      case 0x5ab1ea:
        R.edx = (R.m.u32(((R.eax + 0xb) | 0) >>> 0)) | 0; // 5ab1ea: mov edx, dword ptr [eax + 0xb]
        R.push((R.edx >>> 0)); // 5ab1ed: push edx
        R.edx = (R.m.u32(((R.eax + 0x7) | 0) >>> 0)) | 0; // 5ab1ee: mov edx, dword ptr [eax + 7]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab1f1: mov ax, word ptr [eax + 5]
        R.push((R.edx >>> 0)); // 5ab1f5: push edx
        R.push((R.eax >>> 0)); // 5ab1f6: push eax
        R.call(0x522c70, { n: 3, thisEcx: true, calleeClean: true }); // 5ab1f7: call 0x522c70
        pc = 0x5ab1fc; continue;
      case 0x5ab1fc:
        R.ecx = (0xae2a48) | 0; // 5ab1fc: mov ecx, 0xae2a48
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ab201: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab206: test eax, eax
        if (!R.zf) { pc = 0x5ab1b5; continue; } // 5ab208: jne 0x5ab1b5
        pc = 0x5ab20a; continue;
      case 0x5ab20a:
        R.ecx = (0xae2a48) | 0; // 5ab20a: mov ecx, 0xae2a48
        R.call(0x68d080, { n: 12, thisEcx: true, calleeClean: false }); // 5ab20f: call 0x68d080
        pc = 0x5ab214; continue;
      case 0x5ab214:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5ab214: mov ecx, dword ptr [esp + 0x34]
        R.edi = (R.pop()) | 0; // 5ab218: pop edi
        R.esi = (R.pop()) | 0; // 5ab219: pop esi
        R.ebp = (R.pop()) | 0; // 5ab21a: pop ebp
        R.ebx = (R.pop()) | 0; // 5ab21b: pop ebx
        /* fs */ // 5ab21c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5ab223: add esp, 0x30
        return R.ret(0); // 5ab226: ret 
      case 0x5ce060:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 5ce060: mov eax, dword ptr [0xadadf8]
        R.push((R.ebx >>> 0)); // 5ce065: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce066: mov bl, byte ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5ce06a: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ce06b: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce06d: test eax, eax
        if (R.cLE) { pc = 0x5ce095; continue; } // 5ce06f: jle 0x5ce095
        pc = 0x5ce071; continue;
      case 0x5ce071:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ce071: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0)) | 0; // 5ce076: mov ecx, dword ptr [eax + esi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ce079: test ecx, ecx
        if (R.zf) { pc = 0x5ce08b; continue; } // 5ce07b: je 0x5ce08b
        pc = 0x5ce07d; continue;
      case 0x5ce07d:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5ce07d: mov edx, dword ptr [ecx]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce07f: movsx eax, bl
        R.push((R.eax >>> 0)); // 5ce082: push eax
        R.push(0xae2c90); // 5ce083: push 0xae2c90
        R.callInd(R.m.u32(((R.edx + 0x14) | 0) >>> 0)); // 5ce088: call dword ptr [edx + 0x14]
        pc = 0x5ce08b; continue;
      case 0x5ce08b:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 5ce08b: mov eax, dword ptr [0xadadf8]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5ce090: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5ce091: cmp esi, eax
        if (R.cL) { pc = 0x5ce071; continue; } // 5ce093: jl 0x5ce071
        pc = 0x5ce095; continue;
      case 0x5ce095:
        R.esi = (R.pop()) | 0; // 5ce095: pop esi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5ce096: test bl, bl
        R.ebx = (R.pop()) | 0; // 5ce098: pop ebx
        if (R.zf) { pc = 0x5ce0a6; continue; } // 5ce099: je 0x5ce0a6
        pc = 0x5ce09b; continue;
      case 0x5ce09b:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ce09b: mov ecx, dword ptr [0xae2a58]
        pc = 0x5aaf00; continue; // 5ce0a1: jmp 0x5aaf00
      case 0x5ce0a6:
        return R.ret(0); // 5ce0a6: ret 
      default: throw new Error(`f_5ce060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
