// 0x62e010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 456740=2tc, 54a110=0t, 54c5b0=2tc, 54cc30=3tc, 62c680=1tc, 630ee0=5tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62e010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62e010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62e010:
        R.push(0xffffffff); // 62e010: push -1
        R.push(0x95b168); // 62e012: push 0x95b168
        R.eax = (0) | 0; // 62e017: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 62e01d: push eax
        /* fs */ // 62e01e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x38, 32)) | 0; // 62e025: sub esp, 0x38
        R.push((R.ebx >>> 0)); // 62e028: push ebx
        R.push((R.ebp >>> 0)); // 62e029: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 62e02a: mov ebp, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62e02c: xor edx, edx
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62e02e: mov ecx, dword ptr [0xae2364]
        R.push((R.esi >>> 0)); // 62e034: push esi
        R.push((R.edi >>> 0)); // 62e035: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 62e036: mov dword ptr [esp + 0x18], edx
        pc = 0x62e03a; continue;
      case 0x62e03a:
        R.eax = ((R.ecx >>> 0)) | 0; // 62e03a: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62e03c: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 62e03e: dec eax
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 62e03f: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 62e042: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62e045: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62e04b: lea eax, [eax + eax*4]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 62e04e: lea eax, [esi + eax*2]
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 62e051: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e054: test eax, eax
        if (R.zf) { pc = 0x62e149; continue; } // 62e056: je 0x62e149
        pc = 0x62e05c; continue;
      case 0x62e05c:
        R.eax = (R.add((R.eax >>> 0), 0xd7, 32)) | 0; // 62e05c: add eax, 0xd7
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 62e061: mov dword ptr [esp + 0x14], 0x32
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 62e069: mov dword ptr [esp + 0x10], eax
        pc = 0x62e06d; continue;
      case 0x62e06d:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62e06d: mov edi, dword ptr [eax]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62e06f: test edi, edi
        if (R.zf) { pc = 0x62e12b; continue; } // 62e071: je 0x62e12b
        pc = 0x62e077; continue;
      case 0x62e077:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62e077: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62e079: cmp eax, ecx
        if (!R.cL) { pc = 0x62e12b; continue; } // 62e07b: jge 0x62e12b
        pc = 0x62e081; continue;
      case 0x62e081:
        R.edx = ((R.eax >>> 0)) | 0; // 62e081: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62e083: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e086: sub edx, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62e088: mov eax, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edx + R.eax + 0xe) | 0) >>> 0)) | 0; // 62e08b: mov eax, dword ptr [edx + eax + 0xe]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 62e08f: cmp eax, -1
        if (R.zf) { pc = 0x62e12b; continue; } // 62e092: je 0x62e12b
        pc = 0x62e098; continue;
      case 0x62e098:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 62e098: mov ecx, dword ptr [ebp + 4]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 62e09b: lea esi, [eax + eax*2]
        R.ebx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62e09e: mov ebx, dword ptr [0xae2c90]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 62e0a4: lea eax, [esp + 0x28]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 62e0a8: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 62e0ab: add esi, ecx
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62e0ad: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 62e0b3: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 62e0b7: mov dword ptr [esp + 0x20], ebx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e0bb: mov dx, word ptr [esi + 0x2a]
        R.ecx = (((R.esi + 0x20) | 0)) | 0; // 62e0bf: lea ecx, [esi + 0x20]
        R.push((R.edx >>> 0)); // 62e0c2: push edx
        R.push((R.eax >>> 0)); // 62e0c3: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 62e0c4: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e0c9: mov cx, word ptr [esp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 62e0ce: cmp cx, word ptr [eax + 2]
        if (!R.zf) { pc = 0x62e11d; continue; } // 62e0d2: jne 0x62e11d
        pc = 0x62e0d4; continue;
      case 0x62e0d4:
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 62e0d4: cmp bx, word ptr [eax]
        if (!R.zf) { pc = 0x62e11d; continue; } // 62e0d7: jne 0x62e11d
        pc = 0x62e0d9; continue;
      case 0x62e0d9:
        R.sub(R.m.u16(((R.esi + 0x2a) | 0) >>> 0), 0x5, 16); // 62e0d9: cmp word ptr [esi + 0x2a], 5
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62e0de: setg al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62e0e1: test al, al
        if (R.zf) { pc = 0x62e11d; continue; } // 62e0e3: je 0x62e11d
        pc = 0x62e0e5; continue;
      case 0x62e0e5:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62e0e5: mov eax, dword ptr [edi]
        R.edx = ((R.eax >>> 0)) | 0; // 62e0e7: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62e0e9: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e0ec: sub edx, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62e0ee: mov eax, dword ptr [ebp]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e0f1: mov bl, byte ptr [edx + eax + 0x1c]
        R.eax = (((R.edx + R.eax + 0x1c) | 0)) | 0; // 62e0f5: lea eax, [edx + eax + 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62e0f9: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 62e0fb: sete cl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 62e0fe: test cl, cl
        if (R.zf) { pc = 0x62e11d; continue; } // 62e100: je 0x62e11d
        pc = 0x62e102; continue;
      case 0x62e102:
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 62e102: mov byte ptr [eax], 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e105: mov cx, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2a) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 62e109: sub cx, word ptr [esi + 0x2a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e10d: mov dl, byte ptr [esi]
        R.push((R.ecx >>> 0)); // 62e10f: push ecx
        R.push(0x0); // 62e110: push 0
        R.push((R.edx >>> 0)); // 62e112: push edx
        R.push(0x0); // 62e113: push 0
        R.push((R.edi >>> 0)); // 62e115: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 62e116: mov ecx, ebp
        R.call(0x630ee0, { n: 5, thisEcx: true, calleeClean: true }); // 62e118: call 0x630ee0
        pc = 0x62e11d; continue;
      case 0x62e11d:
        R.push((R.edi >>> 0)); // 62e11d: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 62e11e: mov ecx, ebp
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62e120: call 0x62c680
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62e125: mov ecx, dword ptr [0xae2364]
        pc = 0x62e12b; continue;
      case 0x62e12b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62e12b: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62e12f: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 62e133: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 62e136: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 62e137: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 62e13b: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x62e06d; continue; } // 62e13f: jne 0x62e06d
        pc = 0x62e145; continue;
      case 0x62e145:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62e145: mov edx, dword ptr [esp + 0x18]
        pc = 0x62e149; continue;
      case 0x62e149:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 62e149: inc edx
        R.sub((R.edx >>> 0), 0x10, 32); // 62e14a: cmp edx, 0x10
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 62e14d: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x62e03a; continue; } // 62e151: jl 0x62e03a
        pc = 0x62e157; continue;
      case 0x62e157:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e157: mov eax, dword ptr [ebp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e15a: test eax, eax
        if (R.zf) { pc = 0x62e4e8; continue; } // 62e15c: je 0x62e4e8
        pc = 0x62e162; continue;
      case 0x62e162:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 62e162: lea ecx, [esp + 0x30]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62e166: call 0x54a110
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 62e16b: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x0); // 62e16f: mov dword ptr [esp + 0x50], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62e177: call 0x54a110
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 62e17c: lea eax, [esp + 0x28]
        R.push(0xae2c90); // 62e180: push 0xae2c90
        R.push((R.eax >>> 0)); // 62e185: push eax
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 62e186: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, 0x1); // 62e18a: mov dword ptr [esp + 0x58], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62e192: call 0x417c10
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 62e197: lea ecx, [esp + 0x28]
        R.push(0xae2c90); // 62e19b: push 0xae2c90
        R.push((R.ecx >>> 0)); // 62e1a0: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 62e1a1: lea ecx, [esp + 0x40]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62e1a5: call 0x417c10
        R.edx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e1aa: mov edx, dword ptr [ebp + 0x18]
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e1ad: mov eax, dword ptr [ebp + 0x10]
        R.push(0x778e90); // 62e1b0: push 0x778e90
        R.push(0x16); // 62e1b5: push 0x16
        R.push((R.edx >>> 0)); // 62e1b7: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 62e1b8: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 62e1bc: push eax
        R.push((R.ecx >>> 0)); // 62e1bd: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 62e1be: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 62e1c3: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62e1c5: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62e1c8: test esi, esi
        if (R.zf) { pc = 0x62e30c; continue; } // 62e1ca: je 0x62e30c
        pc = 0x62e1d0; continue;
      case 0x62e1d0:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 32); // 62e1d0: cmp esi, dword ptr [ebp + 0x10]
        if (R.cBE) { pc = 0x62e22c; continue; } // 62e1d3: jbe 0x62e22c
        pc = 0x62e1d5; continue;
      case 0x62e1d5:
        R.ecx = (R.m.u32(((R.esi + -0x16) | 0) >>> 0)) | 0; // 62e1d5: mov ecx, dword ptr [esi - 0x16]
        R.edx = (R.m.u32(((R.esi + -0x12) | 0) >>> 0)) | 0; // 62e1d8: mov edx, dword ptr [esi - 0x12]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e1db: mov ax, word ptr [esp + 0x32]
        R.esi = (R.sub((R.esi >>> 0), 0x16, 32)) | 0; // 62e1e0: sub esi, 0x16
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 62e1e3: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62e1e7: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e1eb: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 62e1f0: cmp dx, ax
        if (!R.cBE) { pc = 0x62e227; continue; } // 62e1f3: ja 0x62e227
        pc = 0x62e1f5; continue;
      case 0x62e1f5:
        if (R.cf) { pc = 0x62e207; continue; } // 62e1f5: jb 0x62e207
        pc = 0x62e1f7; continue;
      case 0x62e1f7:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62e1f7: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x30) | 0) >>> 0), 16); // 62e1f9: cmp cx, word ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62e1fe: setg dl
        R.ecx = ((R.edx >>> 0)) | 0; // 62e201: mov ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62e203: test ecx, ecx
        if (!R.zf) { pc = 0x62e227; continue; } // 62e205: jne 0x62e227
        pc = 0x62e207; continue;
      case 0x62e207:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62e207: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e20a: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 62e20c: push eax
        R.push((R.ecx >>> 0)); // 62e20d: push ecx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 62e20e: lea ecx, [esp + 0x38]
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 62e212: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e217: test eax, eax
        if (!R.zf) { pc = 0x62e222; continue; } // 62e219: jne 0x62e222
        pc = 0x62e21b; continue;
      case 0x62e21b:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 32); // 62e21b: cmp esi, dword ptr [ebp + 0x10]
        if (R.cBE) { pc = 0x62e22c; continue; } // 62e21e: jbe 0x62e22c
        pc = 0x62e220; continue;
      case 0x62e220:
        pc = 0x62e1d5; continue; // 62e220: jmp 0x62e1d5
      case 0x62e222:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e222: mov ax, word ptr [esp + 0x32]
        pc = 0x62e227; continue;
      case 0x62e227:
        R.esi = (R.add((R.esi >>> 0), 0x16, 32)) | 0; // 62e227: add esi, 0x16
        pc = 0x62e231; continue; // 62e22a: jmp 0x62e231
      case 0x62e22c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e22c: mov ax, word ptr [esp + 0x32]
        pc = 0x62e231; continue;
      case 0x62e231:
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e231: mov ecx, dword ptr [ebp + 0x18]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 62e234: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 62e237: lea ecx, [ecx + edx*2]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e23a: mov edx, dword ptr [ebp + 0x10]
        R.ecx = (((R.edx + R.ecx * 2 + -0x16) | 0)) | 0; // 62e23d: lea ecx, [edx + ecx*2 - 0x16]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 62e241: cmp esi, ecx
        if (!R.cBE) { pc = 0x62e30c; continue; } // 62e243: ja 0x62e30c
        pc = 0x62e249; continue;
      case 0x62e249:
        R.edi = (((R.esi + 0x8) | 0)) | 0; // 62e249: lea edi, [esi + 8]
        pc = 0x62e253; continue; // 62e24c: jmp 0x62e253
      case 0x62e24e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e24e: mov ax, word ptr [esp + 0x32]
        pc = 0x62e253; continue;
      case 0x62e253:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e253: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62e255: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 62e258: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62e25c: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e260: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 62e265: cmp dx, ax
        if (!R.cBE) { pc = 0x62e30c; continue; } // 62e268: ja 0x62e30c
        pc = 0x62e26e; continue;
      case 0x62e26e:
        if (R.cf) { pc = 0x62e282; continue; } // 62e26e: jb 0x62e282
        pc = 0x62e270; continue;
      case 0x62e270:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62e270: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x30) | 0) >>> 0), 16); // 62e272: cmp cx, word ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62e277: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e27a: test eax, eax
        if (!R.zf) { pc = 0x62e30c; continue; } // 62e27c: jne 0x62e30c
        pc = 0x62e282; continue;
      case 0x62e282:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62e282: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e285: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 62e287: push eax
        R.push((R.ecx >>> 0)); // 62e288: push ecx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 62e289: lea ecx, [esp + 0x38]
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 62e28d: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e292: test eax, eax
        if (!R.zf) { pc = 0x62e30c; continue; } // 62e294: jne 0x62e30c
        pc = 0x62e296; continue;
      case 0x62e296:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 62e296: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62e299: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e29f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 62e2a2: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62e2a5: mov edx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 62e2a8: push edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62e2a9: lea eax, [eax + eax*4]
        R.ebx = (((R.ecx + R.eax * 2) | 0)) | 0; // 62e2ac: lea ebx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e2af: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 62e2b1: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 62e2b5: push eax
        R.push((R.ecx >>> 0)); // 62e2b6: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 62e2b7: mov ecx, edi
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 62e2b9: call 0x54cc30
        R.eax = (R.m.u32(((R.esp + 0x1a) | 0) >>> 0)) | 0; // 62e2be: mov eax, dword ptr [esp + 0x1a]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62e2c2: mov ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x2); // 62e2c6: mov byte ptr [esp + 0x50], 2
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 62e2cb: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 62e2ce: lea eax, [eax + edx*8]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 62e2d1: lea edx, [ecx + eax*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e2d4: mov cl, byte ptr [edi + 0xd]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62e2d7: add eax, edx
        R.push((R.eax >>> 0)); // 62e2d9: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e2da: mov al, byte ptr [edi + 0xc]
        R.push((R.eax >>> 0)); // 62e2dd: push eax
        R.push((R.ecx >>> 0)); // 62e2de: push ecx
        R.push(0x0); // 62e2df: push 0
        R.push((R.ebx >>> 0)); // 62e2e1: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 62e2e2: mov ecx, ebp
        R.call(0x630ee0, { n: 5, thisEcx: true, calleeClean: true }); // 62e2e4: call 0x630ee0
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e2e9: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e2ec: mov ecx, dword ptr [ebp + 0x10]
        R.esi = (R.add((R.esi >>> 0), 0x16, 32)) | 0; // 62e2ef: add esi, 0x16
        R.edi = (R.add((R.edi >>> 0), 0x16, 32)) | 0; // 62e2f2: add edi, 0x16
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e2f5: lea edx, [eax + eax*4]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x1); // 62e2f8: mov byte ptr [esp + 0x50], 1
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 62e2fd: lea eax, [eax + edx*2]
        R.edx = (((R.ecx + R.eax * 2 + -0x16) | 0)) | 0; // 62e300: lea edx, [ecx + eax*2 - 0x16]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 62e304: cmp esi, edx
        if (R.cBE) { pc = 0x62e24e; continue; } // 62e306: jbe 0x62e24e
        pc = 0x62e30c; continue;
      case 0x62e30c:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e30c: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e30f: mov ecx, dword ptr [ebp + 0x10]
        R.push(0x632040); // 62e312: push 0x632040
        R.push(0x16); // 62e317: push 0x16
        R.push((R.eax >>> 0)); // 62e319: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 62e31a: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 62e31e: push ecx
        R.push((R.edx >>> 0)); // 62e31f: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 62e320: call 0x946464
        R.edi = ((R.eax >>> 0)) | 0; // 62e325: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62e327: add esp, 0x14
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62e32a: test edi, edi
        if (R.zf) { pc = 0x62e4e8; continue; } // 62e32c: je 0x62e4e8
        pc = 0x62e332; continue;
      case 0x62e332:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e332: mov eax, dword ptr [ebp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e335: mov cx, word ptr [esp + 0x3a]
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 62e33a: mov ebx, dword ptr [esp + 0x38]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 62e33e: cmp edi, eax
        if (R.cBE) { pc = 0x62e3a0; continue; } // 62e340: jbe 0x62e3a0
        pc = 0x62e342; continue;
      case 0x62e342:
        R.eax = (((R.edi + 0x8) | 0)) | 0; // 62e342: lea eax, [edi + 8]
        pc = 0x62e345; continue;
      case 0x62e345:
        R.esi = (R.m.u32(((R.eax + -0x16) | 0) >>> 0)) | 0; // 62e345: mov esi, dword ptr [eax - 0x16]
        R.edx = (R.m.u32(((R.eax + -0x12) | 0) >>> 0)) | 0; // 62e348: mov edx, dword ptr [eax - 0x12]
        R.eax = (R.sub((R.eax >>> 0), 0x16, 32)) | 0; // 62e34b: sub eax, 0x16
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 62e34e: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62e352: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e356: mov dx, word ptr [esp + 0x22]
        R.edi = (R.sub((R.edi >>> 0), 0x16, 32)) | 0; // 62e35b: sub edi, 0x16
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62e35e: cmp dx, cx
        if (!R.cBE) { pc = 0x62e39d; continue; } // 62e361: ja 0x62e39d
        pc = 0x62e363; continue;
      case 0x62e363:
        if (R.cf) { pc = 0x62e371; continue; } // 62e363: jb 0x62e371
        pc = 0x62e365; continue;
      case 0x62e365:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62e365: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 62e367: cmp si, bx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62e36a: setg dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 62e36d: test edx, edx
        if (!R.zf) { pc = 0x62e39d; continue; } // 62e36f: jne 0x62e39d
        pc = 0x62e371; continue;
      case 0x62e371:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62e371: mov esi, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 62e373: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 62e376: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 62e37a: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e37e: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62e383: cmp dx, cx
        if (R.cf) { pc = 0x62e39d; continue; } // 62e386: jb 0x62e39d
        pc = 0x62e388; continue;
      case 0x62e388:
        if (!R.cBE) { pc = 0x62e396; continue; } // 62e388: ja 0x62e396
        pc = 0x62e38a; continue;
      case 0x62e38a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62e38a: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 62e38c: cmp si, bx
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 62e38f: setl dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 62e392: test edx, edx
        if (!R.zf) { pc = 0x62e39d; continue; } // 62e394: jne 0x62e39d
        pc = 0x62e396; continue;
      case 0x62e396:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 32); // 62e396: cmp edi, dword ptr [ebp + 0x10]
        if (R.cBE) { pc = 0x62e3a0; continue; } // 62e399: jbe 0x62e3a0
        pc = 0x62e39b; continue;
      case 0x62e39b:
        pc = 0x62e345; continue; // 62e39b: jmp 0x62e345
      case 0x62e39d:
        R.edi = (R.add((R.edi >>> 0), 0x16, 32)) | 0; // 62e39d: add edi, 0x16
        pc = 0x62e3a0; continue;
      case 0x62e3a0:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e3a0: mov eax, dword ptr [ebp + 0x18]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e3a3: lea edx, [eax + eax*4]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 62e3a6: lea edx, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e3a9: mov eax, dword ptr [ebp + 0x10]
        R.eax = (((R.eax + R.edx * 2 + -0x16) | 0)) | 0; // 62e3ac: lea eax, [eax + edx*2 - 0x16]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 62e3b0: cmp edi, eax
        if (!R.cBE) { pc = 0x62e45a; continue; } // 62e3b2: ja 0x62e45a
        pc = 0x62e3b8; continue;
      case 0x62e3b8:
        R.esi = (((R.edi + 0x8) | 0)) | 0; // 62e3b8: lea esi, [edi + 8]
        pc = 0x62e3c6; continue; // 62e3bb: jmp 0x62e3c6
      case 0x62e3bd:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e3bd: mov cx, word ptr [esp + 0x3a]
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 62e3c2: mov ebx, dword ptr [esp + 0x38]
        pc = 0x62e3c6; continue;
      case 0x62e3c6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e3c6: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62e3c8: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 62e3cb: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62e3cf: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e3d3: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62e3d8: cmp dx, cx
        if (!R.cBE) { pc = 0x62e45a; continue; } // 62e3db: ja 0x62e45a
        pc = 0x62e3dd; continue;
      case 0x62e3dd:
        if (R.cf) { pc = 0x62e3ed; continue; } // 62e3dd: jb 0x62e3ed
        pc = 0x62e3df; continue;
      case 0x62e3df:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62e3df: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 62e3e1: cmp ax, bx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62e3e4: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 62e3e7: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e3e9: test eax, eax
        if (!R.zf) { pc = 0x62e45a; continue; } // 62e3eb: jne 0x62e45a
        pc = 0x62e3ed; continue;
      case 0x62e3ed:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e3ed: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62e3ef: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 62e3f2: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 62e3f6: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e3fa: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62e3ff: cmp dx, cx
        if (R.cf) { pc = 0x62e45a; continue; } // 62e402: jb 0x62e45a
        pc = 0x62e404; continue;
      case 0x62e404:
        if (!R.cBE) { pc = 0x62e414; continue; } // 62e404: ja 0x62e414
        pc = 0x62e406; continue;
      case 0x62e406:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62e406: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 62e408: cmp ax, bx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 62e40b: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 62e40e: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e410: test eax, eax
        if (!R.zf) { pc = 0x62e45a; continue; } // 62e412: jne 0x62e45a
        pc = 0x62e414; continue;
      case 0x62e414:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e414: mov dl, byte ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e417: mov al, byte ptr [esi + 0xd]
        R.push(0x0); // 62e41a: push 0
        R.push((R.edx >>> 0)); // 62e41c: push edx
        R.push((R.eax >>> 0)); // 62e41d: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 62e41e: mov eax, dword ptr [esi + 8]
        R.push(0x1); // 62e421: push 1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e423: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 62e426: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e429: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62e42c: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 62e431: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 62e434: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 62e435: mov ecx, ebp
        R.call(0x630ee0, { n: 5, thisEcx: true, calleeClean: true }); // 62e437: call 0x630ee0
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e43c: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e43f: mov ecx, dword ptr [ebp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x16, 32)) | 0; // 62e442: add edi, 0x16
        R.esi = (R.add((R.esi >>> 0), 0x16, 32)) | 0; // 62e445: add esi, 0x16
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e448: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 62e44b: lea eax, [eax + edx*2]
        R.edx = (((R.ecx + R.eax * 2 + -0x16) | 0)) | 0; // 62e44e: lea edx, [ecx + eax*2 - 0x16]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 62e452: cmp edi, edx
        if (R.cBE) { pc = 0x62e3bd; continue; } // 62e454: jbe 0x62e3bd
        pc = 0x62e45a; continue;
      case 0x62e45a:
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e45a: mov ecx, dword ptr [ebp + 0x18]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62e45d: xor ebx, ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 62e45f: xor esi, esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62e461: test ecx, ecx
        if (R.cLE) { pc = 0x62e4dd; continue; } // 62e463: jle 0x62e4dd
        pc = 0x62e465; continue;
      case 0x62e465:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62e465: mov eax, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62e46a: mov edx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 62e470: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e474: mov eax, dword ptr [ebp + 0x10]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e477: mov di, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 62e47c: mov dword ptr [esp + 0x1c], edx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 62e480: add eax, 0xa
        pc = 0x62e483; continue;
      case 0x62e483:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e483: mov dx, word ptr [eax]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 62e486: cmp di, dx
        if (!R.cBE) { pc = 0x62e4a4; continue; } // 62e489: ja 0x62e4a4
        pc = 0x62e48b; continue;
      case 0x62e48b:
        if (R.cf) { pc = 0x62e4ad; continue; } // 62e48b: jb 0x62e4ad
        pc = 0x62e48d; continue;
      case 0x62e48d:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e48d: mov di, word ptr [esp + 0x18]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62e492: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + -0x2) | 0) >>> 0), 16); // 62e494: cmp di, word ptr [eax - 2]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62e498: setg dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 62e49b: test edx, edx
        if (R.zf) { pc = 0x62e4ad; continue; } // 62e49d: je 0x62e4ad
        pc = 0x62e49f; continue;
      case 0x62e49f:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62e49f: mov di, word ptr [esp + 0x1a]
        pc = 0x62e4a4; continue;
      case 0x62e4a4:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 62e4a4: inc ebx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 62e4a5: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x16, 32)) | 0; // 62e4a6: add eax, 0x16
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 62e4a9: cmp esi, ecx
        if (R.cL) { pc = 0x62e483; continue; } // 62e4ab: jl 0x62e483
        pc = 0x62e4ad; continue;
      case 0x62e4ad:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 62e4ad: test bx, bx
        if (R.zf) { pc = 0x62e4dd; continue; } // 62e4b0: je 0x62e4dd
        pc = 0x62e4b2; continue;
      case 0x62e4b2:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62e4b2: movsx eax, bx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62e4b5: cmp eax, ecx
        if (R.zf) { pc = 0x62e4dd; continue; } // 62e4b7: je 0x62e4dd
        pc = 0x62e4b9; continue;
      case 0x62e4b9:
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e4b9: sub ecx, eax
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 62e4bb: mov edi, dword ptr [ebp + 0x10]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 62e4be: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 62e4c1: lea ecx, [ecx + edx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62e4c4: lea edx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 62e4c7: shl ecx, 1
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 62e4c9: lea eax, [eax + edx*2]
        R.edx = ((R.ecx >>> 0)) | 0; // 62e4cc: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 62e4ce: shr ecx, 2
        R.esi = (((R.edi + R.eax * 2) | 0)) | 0; // 62e4d1: lea esi, [edi + eax*2]
        R.str('rep movsd'); // 62e4d4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 62e4d6: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 62e4d8: and ecx, 3
        R.str('rep movsb'); // 62e4db: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x62e4dd; continue;
      case 0x62e4dd:
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 62e4dd: mov ecx, dword ptr [ebp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62e4e0: movsx eax, bx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e4e3: sub ecx, eax
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 62e4e5: mov dword ptr [ebp + 0x18], ecx
        pc = 0x62e4e8; continue;
      case 0x62e4e8:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 62e4e8: mov ecx, dword ptr [esp + 0x48]
        R.edi = (R.pop()) | 0; // 62e4ec: pop edi
        R.esi = (R.pop()) | 0; // 62e4ed: pop esi
        R.ebp = (R.pop()) | 0; // 62e4ee: pop ebp
        R.ebx = (R.pop()) | 0; // 62e4ef: pop ebx
        /* fs */ // 62e4f0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x44, 32)) | 0; // 62e4f7: add esp, 0x44
        return R.ret(0); // 62e4fa: ret 
      default: throw new Error(`f_62e010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
