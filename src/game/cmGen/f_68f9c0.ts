// 0x68f9c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4c7950=2tc, 4cf6d0=1tc, 4d0b50=1tc, 53b900=1, 53c590=3, 53ca90=1, 5409b0=1, 544820=1, 549f70=4tc, 54a110=0t, 54c8e0=2tc, 54cdb0=2tc, 54cfb0=0t, 5986b0=0t, 5a0590=1tc, 5e8290=9, 68d1b0=0t, 68d1f0=1tc, 690730=2c, 690890=2c, 694c80=1tc, 697c40=0t, 69b650=0t, 69ba50=2tc, 69d060=0t, 69fd50=2c, 6a2e00=4c, 6a3770=2tc, 6a4c40=1c, 6a4f80=2tc, 6abef0=314t, 7f7270=1tc, 85a470=2tc, 85a850=3c, 85add0=2c, 8b2470=3tc, 8cb810=1tc, 8cde70=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68f9c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68f9c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68f9c0:
        R.push(0xffffffff); // 68f9c0: push -1
        R.push(0x95cc56); // 68f9c2: push 0x95cc56
        R.eax = (0) | 0; // 68f9c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68f9cd: push eax
        /* fs */ // 68f9ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4dc, 32)) | 0; // 68f9d5: sub esp, 0x4dc
        R.push((R.ebx >>> 0)); // 68f9db: push ebx
        R.push((R.ebp >>> 0)); // 68f9dc: push ebp
        R.push((R.esi >>> 0)); // 68f9dd: push esi
        R.push((R.edi >>> 0)); // 68f9de: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 68f9df: mov edi, ecx
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 68f9e1: lea eax, [esp + 0x14]
        R.push(0xb4); // 68f9e5: push 0xb4
        R.push((R.eax >>> 0)); // 68f9ea: push eax
        R.ecx = (0xae2c90) | 0; // 68f9eb: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 68f9f0: call 0x54c8e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9f18a0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f9f5: mov al, byte ptr [0x9f18a0]
        R.m.w32(((R.esp + 0x4f4) | 0) >>> 0, 0x0); // 68f9fa: mov dword ptr [esp + 0x4f4], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68fa05: test al, al
        R.ecx = (0xae2c90) | 0; // 68fa07: mov ecx, 0xae2c90
        if (R.zf) { pc = 0x68fa21; continue; } // 68fa0c: je 0x68fa21
        pc = 0x68fa0e; continue;
      case 0x68fa0e:
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 68fa0e: call 0x54cfb0
        R.m.w8(((0xb67a40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68fa13: mov byte ptr [0xb67a40], al
        R.m.w8(((0x9f18a0) | 0) >>> 0, 0x0); // 68fa18: mov byte ptr [0x9f18a0], 0
        pc = 0x68fa88; continue; // 68fa1f: jmp 0x68fa88
      case 0x68fa21:
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 68fa21: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((0xb67a40) | 0) >>> 0), 8); // 68fa26: cmp al, byte ptr [0xb67a40]
        if (R.zf) { pc = 0x68fa88; continue; } // 68fa2c: je 0x68fa88
        pc = 0x68fa2e; continue;
      case 0x68fa2e:
        R.ecx = (0xae2c90) | 0; // 68fa2e: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 68fa33: call 0x54cfb0
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 68fa38: mov esi, dword ptr [0xae23b4]
        R.m.w8(((0xb67a40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68fa3e: mov byte ptr [0xb67a40], al
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 68fa43: mov eax, dword ptr [0xae235c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68fa48: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fa4a: test eax, eax
        if (R.cLE) { pc = 0x68fa81; continue; } // 68fa4c: jle 0x68fa81
        pc = 0x68fa4e; continue;
      case 0x68fa4e:
        R.push((R.esi >>> 0)); // 68fa4e: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68fa4f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68fa54: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fa57: test eax, eax
        if (R.zf) { pc = 0x68fa69; continue; } // 68fa59: je 0x68fa69
        pc = 0x68fa5b; continue;
      case 0x68fa5b:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 68fa5b: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fa5e: test eax, eax
        if (R.zf) { pc = 0x68fa71; continue; } // 68fa60: je 0x68fa71
        pc = 0x68fa62; continue;
      case 0x68fa62:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 68fa62: mov ecx, dword ptr [eax + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 68fa65: test ecx, ecx
        if (R.zf) { pc = 0x68fa71; continue; } // 68fa67: je 0x68fa71
        pc = 0x68fa69; continue;
      case 0x68fa69:
        R.push((R.esi >>> 0)); // 68fa69: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 68fa6a: mov ecx, edi
        R.call(0x6a4c40, { n: 1, thisEcx: false, calleeClean: true }); // 68fa6c: call 0x6a4c40
        pc = 0x68fa71; continue;
      case 0x68fa71:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 68fa71: mov eax, dword ptr [0xae235c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 68fa76: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 68fa77: add esi, 0x245
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 68fa7d: cmp ebx, eax
        if (R.cL) { pc = 0x68fa4e; continue; } // 68fa7f: jl 0x68fa4e
        pc = 0x68fa81; continue;
      case 0x68fa81:
        R.ecx = ((R.edi >>> 0)) | 0; // 68fa81: mov ecx, edi
        R.call(0x69d060, { n: 0, thisEcx: true, calleeClean: false }); // 68fa83: call 0x69d060
        pc = 0x68fa88; continue;
      case 0x68fa88:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 68fa88: mov eax, dword ptr [0xae2364]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68fa8d: mov si, word ptr [esp + 0x16]
        R.ebp = (0x10) | 0; // 68fa92: mov ebp, 0x10
        R.ecx = (((R.eax + R.eax * 4 + -0x50) | 0)) | 0; // 68fa97: lea ecx, [eax + eax*4 - 0x50]
        R.eax = (((R.eax + R.ecx * 2 + -0x10) | 0)) | 0; // 68fa9b: lea eax, [eax + ecx*2 - 0x10]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fa9f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 68faa2: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68faa7: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + 0x40) | 0)) | 0; // 68faaa: lea ecx, [eax + 0x40]
        pc = 0x68faad; continue;
      case 0x68faad:
        R.edx = (R.m.u32(((R.ecx + -0x7) | 0) >>> 0)) | 0; // 68faad: mov edx, dword ptr [ecx - 7]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 68fab0: test edx, edx
        if (R.zf) { pc = 0x68faf1; continue; } // 68fab2: je 0x68faf1
        pc = 0x68fab4; continue;
      case 0x68fab4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68fab4: mov al, byte ptr [ecx + 0x1f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68fab7: test al, al
        if (R.zf) { pc = 0x68faf1; continue; } // 68fab9: je 0x68faf1
        pc = 0x68fabb; continue;
      case 0x68fabb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68fabb: mov ax, word ptr [ecx]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68fabe: cmp si, ax
        if (!R.cBE) { pc = 0x68fad7; continue; } // 68fac1: ja 0x68fad7
        pc = 0x68fac3; continue;
      case 0x68fac3:
        if (R.cf) { pc = 0x68faf1; continue; } // 68fac3: jb 0x68faf1
        pc = 0x68fac5; continue;
      case 0x68fac5:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68fac5: mov bx, word ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68faca: xor eax, eax
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.ecx + -0x2) | 0) >>> 0), 16); // 68facc: cmp bx, word ptr [ecx - 2]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 68fad0: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fad3: test eax, eax
        if (R.zf) { pc = 0x68faf1; continue; } // 68fad5: je 0x68faf1
        pc = 0x68fad7; continue;
      case 0x68fad7:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 68fad7: mov eax, dword ptr [edx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fad9: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 68fadc: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fadf: mov edx, dword ptr [edi]
        R.eax = (((R.eax + R.edx + 0x2) | 0)) | 0; // 68fae1: lea eax, [eax + edx + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68fae5: mov dl, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 68fae7: and dl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68faea: mov byte ptr [eax], dl
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68faec: mov si, word ptr [esp + 0x16]
        pc = 0x68faf1; continue;
      case 0x68faf1:
        R.ecx = (R.add((R.ecx >>> 0), 0x6e, 32)) | 0; // 68faf1: add ecx, 0x6e
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 68faf4: dec ebp
        if (!R.zf) { pc = 0x68faad; continue; } // 68faf5: jne 0x68faad
        pc = 0x68faf7; continue;
      case 0x68faf7:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 68faf7: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 68fafe: cdq 
        R.ecx = (0x7) | 0; // 68faff: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 68fb04: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 68fb06: test edx, edx
        if (!R.zf) { pc = 0x68fb11; continue; } // 68fb08: jne 0x68fb11
        pc = 0x68fb0a; continue;
      case 0x68fb0a:
        R.ecx = ((R.edi >>> 0)) | 0; // 68fb0a: mov ecx, edi
        R.call(0x697c40, { n: 0, thisEcx: true, calleeClean: false }); // 68fb0c: call 0x697c40
        pc = 0x68fb11; continue;
      case 0x68fb11:
        R.ecx = ((R.edi >>> 0)) | 0; // 68fb11: mov ecx, edi
        R.call(0x69b650, { n: 0, thisEcx: true, calleeClean: false }); // 68fb13: call 0x69b650
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fb18: mov eax, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 68fb1b: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 68fb1e: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fb21: mov ecx, dword ptr [edi + 8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 68fb24: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 68fb29: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68fb2b: test ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 68fb2d: mov dword ptr [esp + 0x10], ebp
        if (R.zf) { pc = 0x690682; continue; } // 68fb31: je 0x690682
        pc = 0x68fb37; continue;
      case 0x68fb37:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 68fb37: mov ecx, dword ptr [0xae2c90]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68fb3d: mov ax, word ptr [ebp + 0x18]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 68fb41: mov edx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 68fb47: mov dword ptr [esp + 0x44], ecx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x46) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68fb4b: mov si, word ptr [esp + 0x46]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 68fb50: mov dword ptr [esp + 0x48], edx
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68fb54: cmp si, ax
        if (!R.cBE) { pc = 0x68fb70; continue; } // 68fb57: ja 0x68fb70
        pc = 0x68fb59; continue;
      case 0x68fb59:
        if (R.cf) { pc = 0x6905f3; continue; } // 68fb59: jb 0x6905f3
        pc = 0x68fb5f; continue;
      case 0x68fb5f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68fb5f: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x16) | 0) >>> 0), 16); // 68fb61: cmp cx, word ptr [ebp + 0x16]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 68fb65: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fb68: test eax, eax
        if (R.zf) { pc = 0x6905f3; continue; } // 68fb6a: je 0x6905f3
        pc = 0x68fb70; continue;
      case 0x68fb70:
        R.eax = (R.m.u32(((R.ebp + 0x6) | 0) >>> 0)) | 0; // 68fb70: mov eax, dword ptr [ebp + 6]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fb73: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 68fb76: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fb79: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 68fb7c: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 68fb81: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fb84: mov eax, dword ptr [ebp + 0xe]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 68fb87: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fb8d: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68fb90: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 68fb92: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68fb95: add ecx, eax
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 68fb97: mov eax, dword ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 68fb9c: add eax, -0x10
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 68fb9f: lea ebx, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68fba2: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 68fba4: cmp ecx, eax
        if (R.cL) { pc = 0x68fc84; continue; } // 68fba6: jl 0x68fc84
        pc = 0x68fbac; continue;
      case 0x68fbac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68fbac: mov al, byte ptr [esi + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68fbaf: test al, al
        if (!R.zf) { pc = 0x68fbfe; continue; } // 68fbb1: jne 0x68fbfe
        pc = 0x68fbb3; continue;
      case 0x68fbb3:
        R.push(0xffffffff); // 68fbb3: push -1
        R.push(0x7b3); // 68fbb5: push 0x7b3
        R.push(0x7); // 68fbba: push 7
        R.push(0x17); // 68fbbc: push 0x17
        R.ecx = (((R.esp + 0xac) | 0)) | 0; // 68fbbe: lea ecx, [esp + 0xac]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fbc5: call 0x549f70
        R.push((R.eax >>> 0)); // 68fbca: push eax
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fbcb: mov eax, dword ptr [ebp + 0xe]
        R.ecx = (((R.esp + 0xc8) | 0)) | 0; // 68fbce: lea ecx, [esp + 0xc8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fbd5: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 68fbd8: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fbd9: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 68fbdb: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x20) | 0)) | 0; // 68fbde: lea ecx, [eax + ecx + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fbe2: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fbe7: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fbea: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fbeb: call 0x68d1f0
        R.push((R.esi >>> 0)); // 68fbf0: push esi
        R.push((R.ebx >>> 0)); // 68fbf1: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 68fbf2: mov ecx, edi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68fbf4: call 0x69ba50
        pc = 0x69066c; continue; // 68fbf9: jmp 0x69066c
      case 0x68fbfe:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 68fbfe: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fc01: test eax, eax
        if (R.zf) { pc = 0x68fc64; continue; } // 68fc03: je 0x68fc64
        pc = 0x68fc05; continue;
      case 0x68fc05:
        R.edx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 68fc05: mov edx, dword ptr [esi + 0x42]
        R.eax = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 68fc08: mov eax, dword ptr [esi + 0x3e]
        R.push((R.edx >>> 0)); // 68fc0b: push edx
        R.push((R.eax >>> 0)); // 68fc0c: push eax
        R.ecx = (0xae2c90) | 0; // 68fc0d: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 68fc12: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x5a, 32); // 68fc17: cmp eax, 0x5a
        if (!R.cL) { pc = 0x68fc64; continue; } // 68fc1a: jge 0x68fc64
        pc = 0x68fc1c; continue;
      case 0x68fc1c:
        R.push(0xffffffff); // 68fc1c: push -1
        R.push(0x7b3); // 68fc1e: push 0x7b3
        R.push(0x7); // 68fc23: push 7
        R.push(0x17); // 68fc25: push 0x17
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 68fc27: lea ecx, [esp + 0xec]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fc2e: call 0x549f70
        R.push((R.eax >>> 0)); // 68fc33: push eax
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fc34: mov eax, dword ptr [ebp + 0xe]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 68fc37: lea ecx, [esp + 0x70]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fc3b: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 68fc3e: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fc3f: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 68fc41: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x20) | 0)) | 0; // 68fc44: lea ecx, [eax + ecx + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fc48: call 0x417c10
        R.push((R.esi >>> 0)); // 68fc4d: push esi
        R.push((R.ebx >>> 0)); // 68fc4e: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 68fc4f: mov ecx, edi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68fc51: call 0x69ba50
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fc56: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fc59: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fc5a: call 0x68d1f0
        pc = 0x69066c; continue; // 68fc5f: jmp 0x69066c
      case 0x68fc64:
        R.push((R.esi >>> 0)); // 68fc64: push esi
        R.push((R.ebx >>> 0)); // 68fc65: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 68fc66: mov ecx, edi
        R.call(0x6a4f80, { n: 2, thisEcx: true, calleeClean: true }); // 68fc68: call 0x6a4f80
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fc6d: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fc70: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fc71: call 0x68d1f0
        R.push((R.esi >>> 0)); // 68fc76: push esi
        R.push((R.ebx >>> 0)); // 68fc77: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 68fc78: mov ecx, edi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68fc7a: call 0x69ba50
        pc = 0x69066c; continue; // 68fc7f: jmp 0x69066c
      case 0x68fc84:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 68fc84: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fc87: test eax, eax
        if (!R.zf) { pc = 0x68fcd6; continue; } // 68fc89: jne 0x68fcd6
        pc = 0x68fc8b; continue;
      case 0x68fc8b:
        R.push(0xffffffff); // 68fc8b: push -1
        R.push(0x7b3); // 68fc8d: push 0x7b3
        R.push(0x7); // 68fc92: push 7
        R.push(0x17); // 68fc94: push 0x17
        R.ecx = (((R.esp + 0xcc) | 0)) | 0; // 68fc96: lea ecx, [esp + 0xcc]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fc9d: call 0x549f70
        R.push((R.eax >>> 0)); // 68fca2: push eax
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fca3: mov eax, dword ptr [ebp + 0xe]
        R.edx = (((R.esp + 0x80) | 0)) | 0; // 68fca6: lea edx, [esp + 0x80]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fcad: lea ecx, [eax + eax*8]
        R.push((R.edx >>> 0)); // 68fcb0: push edx
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 68fcb1: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fcb4: mov eax, dword ptr [edi]
        R.ecx = (((R.edx + R.eax + 0x20) | 0)) | 0; // 68fcb6: lea ecx, [edx + eax + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fcba: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fcbf: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fcc2: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fcc3: call 0x68d1f0
        R.push((R.esi >>> 0)); // 68fcc8: push esi
        R.push((R.ebx >>> 0)); // 68fcc9: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 68fcca: mov ecx, edi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68fccc: call 0x69ba50
        pc = 0x69066c; continue; // 68fcd1: jmp 0x69066c
      case 0x68fcd6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 68fcd6: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 68fcdc: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 68fcdd: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fce2: test eax, eax
        if (R.zf) { pc = 0x68fd07; continue; } // 68fce4: je 0x68fd07
        pc = 0x68fce6; continue;
      case 0x68fce6:
        R.push(0xffffffff); // 68fce6: push -1
        R.push(0x7b3); // 68fce8: push 0x7b3
        R.push(0x7); // 68fced: push 7
        R.push(0x17); // 68fcef: push 0x17
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 68fcf1: lea ecx, [esp + 0xe4]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fcf8: call 0x549f70
        R.push((R.eax >>> 0)); // 68fcfd: push eax
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 68fcfe: lea ecx, [esp + 0x90]
        pc = 0x68fd47; continue; // 68fd05: jmp 0x68fd47
      case 0x68fd07:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68fd07: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fd09: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 68fd0c: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68fd0f: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 68fd11: mov eax, dword ptr [0xae2d0c]
        R.logic(R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0) & 0x30, 8); // 68fd16: test byte ptr [edx + eax + 0xb], 0x30
        if (R.zf) { pc = 0x68fd74; continue; } // 68fd1b: je 0x68fd74
        pc = 0x68fd1d; continue;
      case 0x68fd1d:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 68fd1d: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fd20: test eax, eax
        if (R.zf) { pc = 0x68fd2b; continue; } // 68fd22: je 0x68fd2b
        pc = 0x68fd24; continue;
      case 0x68fd24:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 68fd24: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fd27: test eax, eax
        if (!R.zf) { pc = 0x68fd74; continue; } // 68fd29: jne 0x68fd74
        pc = 0x68fd2b; continue;
      case 0x68fd2b:
        R.push(0xffffffff); // 68fd2b: push -1
        R.push(0x7b3); // 68fd2d: push 0x7b3
        R.push(0x7); // 68fd32: push 7
        R.push(0x17); // 68fd34: push 0x17
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 68fd36: lea ecx, [esp + 0xdc]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fd3d: call 0x549f70
        R.push((R.eax >>> 0)); // 68fd42: push eax
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 68fd43: lea ecx, [esp + 0x58]
        pc = 0x68fd47; continue;
      case 0x68fd47:
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fd47: mov eax, dword ptr [ebp + 0xe]
        R.push((R.ecx >>> 0)); // 68fd4a: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fd4b: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fd4d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 68fd50: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x20) | 0)) | 0; // 68fd53: lea ecx, [eax + ecx + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fd57: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fd5c: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fd5f: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fd60: call 0x68d1f0
        R.push(0x0); // 68fd65: push 0
        R.push((R.ebx >>> 0)); // 68fd67: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 68fd68: mov ecx, edi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68fd6a: call 0x69ba50
        pc = 0x69066c; continue; // 68fd6f: jmp 0x69066c
      case 0x68fd74:
        R.push((R.ebx >>> 0)); // 68fd74: push ebx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 68fd75: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68fd7a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fd7d: test eax, eax
        if (R.zf) { pc = 0x68fdc3; continue; } // 68fd7f: je 0x68fdc3
        pc = 0x68fd81; continue;
      case 0x68fd81:
        R.push(0xffffffff); // 68fd81: push -1
        R.push(0x7b3); // 68fd83: push 0x7b3
        R.push(0x7); // 68fd88: push 7
        R.push(0x17); // 68fd8a: push 0x17
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 68fd8c: lea ecx, [esp + 0xf4]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fd93: call 0x549f70
        R.push((R.eax >>> 0)); // 68fd98: push eax
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fd99: mov eax, dword ptr [ebp + 0xe]
        R.edx = (((R.esp + 0xb0) | 0)) | 0; // 68fd9c: lea edx, [esp + 0xb0]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fda3: lea ecx, [eax + eax*8]
        R.push((R.edx >>> 0)); // 68fda6: push edx
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 68fda7: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fdaa: mov eax, dword ptr [edi]
        R.ecx = (((R.edx + R.eax + 0x20) | 0)) | 0; // 68fdac: lea ecx, [edx + eax + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fdb0: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fdb5: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fdb8: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fdb9: call 0x68d1f0
        pc = 0x69066c; continue; // 68fdbe: jmp 0x69066c
      case 0x68fdc3:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 68fdc3: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 68fdc9: push 0
        R.push((R.esi >>> 0)); // 68fdcb: push esi
        R.call(0x8cde70, { n: 2, thisEcx: true, calleeClean: true }); // 68fdcc: call 0x8cde70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fdd1: test eax, eax
        if (R.zf) { pc = 0x68fe11; continue; } // 68fdd3: je 0x68fe11
        pc = 0x68fdd5; continue;
      case 0x68fdd5:
        R.push(0xffffffff); // 68fdd5: push -1
        R.push(0x7b3); // 68fdd7: push 0x7b3
        R.push(0x7); // 68fddc: push 7
        R.push(0x17); // 68fdde: push 0x17
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 68fde0: lea ecx, [esp + 0x6c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fde4: call 0x549f70
        R.push((R.eax >>> 0)); // 68fde9: push eax
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 68fdea: mov eax, dword ptr [ebp + 0xe]
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 68fded: lea ecx, [esp + 0x68]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68fdf1: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 68fdf4: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68fdf5: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 68fdf7: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x20) | 0)) | 0; // 68fdfa: lea ecx, [eax + ecx + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fdfe: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68fe03: mov ecx, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 68fe06: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 68fe07: call 0x68d1f0
        pc = 0x69066c; continue; // 68fe0c: jmp 0x69066c
      case 0x68fe11:
        R.push((R.ebx >>> 0)); // 68fe11: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68fe12: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68fe17: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fe1a: test eax, eax
        if (R.zf) { pc = 0x68ff9c; continue; } // 68fe1c: je 0x68ff9c
        pc = 0x68fe22; continue;
      case 0x68fe22:
        R.eax = (R.m.u32(((R.ebp + 0x6) | 0) >>> 0)) | 0; // 68fe22: mov eax, dword ptr [ebp + 6]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 68fe25: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fe2b: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68fe2e: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 68fe31: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 68fe34: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 68fe37: mov ecx, dword ptr [eax + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 68fe3a: test ecx, ecx
        if (R.zf) { pc = 0x68ff9c; continue; } // 68fe3c: je 0x68ff9c
        pc = 0x68fe42; continue;
      case 0x68fe42:
        R.sub(R.m.u8(((R.eax + 0x28) | 0) >>> 0), 0xb, 8); // 68fe42: cmp byte ptr [eax + 0x28], 0xb
        if (R.zf) { pc = 0x68ff9c; continue; } // 68fe46: je 0x68ff9c
        pc = 0x68fe4c; continue;
      case 0x68fe4c:
        R.ebp = ((R.ecx >>> 0)) | 0; // 68fe4c: mov ebp, ecx
        pc = 0x68fe4e; continue;
      case 0x68fe4e:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68fe4e: test ebp, ebp
        if (R.zf) { pc = 0x68fe92; continue; } // 68fe50: je 0x68fe92
        pc = 0x68fe52; continue;
      case 0x68fe52:
        R.sub(R.m.u32(((R.ebp + 0xcf) | 0) >>> 0), (R.esi >>> 0), 32); // 68fe52: cmp dword ptr [ebp + 0xcf], esi
        if (!R.zf) { pc = 0x68fe92; continue; } // 68fe58: jne 0x68fe92
        pc = 0x68fe5a; continue;
      case 0x68fe5a:
        R.push((R.ebp >>> 0)); // 68fe5a: push ebp
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 68fe5b: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68fe60: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68fe63: test al, al
        if (R.zf) { pc = 0x68fe92; continue; } // 68fe65: je 0x68fe92
        pc = 0x68fe67; continue;
      case 0x68fe67:
        R.push(0x1); // 68fe67: push 1
        R.push((R.ebp >>> 0)); // 68fe69: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 68fe6a: mov ecx, edi
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 68fe6c: call 0x6a3770
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68fe71: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 68fe75: mov eax, dword ptr [eax + 6]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fe78: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 68fe7b: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68fe7e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 68fe81: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 68fe86: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 68fe89: push ecx
        R.push((R.ebp >>> 0)); // 68fe8a: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 68fe8b: mov ecx, edi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68fe8d: call 0x69ba50
        pc = 0x68fe92; continue;
      case 0x68fe92:
        R.push(0xffffffff); // 68fe92: push -1
        R.push(0x7b3); // 68fe94: push 0x7b3
        R.push(0x7); // 68fe99: push 7
        R.push(0x17); // 68fe9b: push 0x17
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 68fe9d: lea ecx, [esp + 0x84]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68fea4: call 0x549f70
        R.push((R.eax >>> 0)); // 68fea9: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68feaa: mov eax, dword ptr [esp + 0x14]
        R.edx = (((R.esp + 0x88) | 0)) | 0; // 68feae: lea edx, [esp + 0x88]
        R.eax = (R.m.u32(((R.eax + 0xe) | 0) >>> 0)) | 0; // 68feb5: mov eax, dword ptr [eax + 0xe]
        R.push((R.edx >>> 0)); // 68feb8: push edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 68feb9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 68febc: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68febf: mov eax, dword ptr [edi]
        R.ecx = (((R.edx + R.eax + 0x20) | 0)) | 0; // 68fec1: lea ecx, [edx + eax + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68fec5: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 68feca: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68fecd: test eax, eax
        if (!R.zf) { pc = 0x68ff3a; continue; } // 68fecf: jne 0x68ff3a
        pc = 0x68fed1; continue;
      case 0x68fed1:
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 68fed1: lea ecx, [esp + 0xec]
        R.edx = (((R.esp + 0x2ec) | 0)) | 0; // 68fed8: lea edx, [esp + 0x2ec]
        R.push((R.ecx >>> 0)); // 68fedf: push ecx
        R.push((R.edx >>> 0)); // 68fee0: push edx
        R.push(0x0); // 68fee1: push 0
        R.push(0x0); // 68fee3: push 0
        R.push(0x9f18a4); // 68fee5: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68feea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68feef: add esp, 0x14
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 68fef2: lea eax, [esp + 0xec]
        R.ecx = (((R.esp + 0x2ec) | 0)) | 0; // 68fef9: lea ecx, [esp + 0x2ec]
        R.push(0x5e2); // 68ff00: push 0x5e2
        R.push((R.eax >>> 0)); // 68ff05: push eax
        R.push((R.ecx >>> 0)); // 68ff06: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68ff07: call 0x90d130
        R.push((R.eax >>> 0)); // 68ff0c: push eax
        R.push(0x9870e8); // 68ff0d: push 0x9870e8
        R.push(0xae24d0); // 68ff12: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68ff17: call 0x944c9f
        R.push(0x0); // 68ff1c: push 0
        R.push(0xae24d0); // 68ff1e: push 0xae24d0
        R.push(0x9870e0); // 68ff23: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68ff28: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68ff2d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 68ff30: mov dword ptr [0xb67a34], 0
        pc = 0x68ff3a; continue;
      case 0x68ff3a:
        R.push((R.ebx >>> 0)); // 68ff3a: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68ff3b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68ff40: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ff43: test eax, eax
        if (!R.zf) { pc = 0x6901f0; continue; } // 68ff45: jne 0x6901f0
        pc = 0x68ff4b; continue;
      case 0x68ff4b:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68ff4b: test ebp, ebp
        if (R.zf) { pc = 0x6900af; continue; } // 68ff4d: je 0x6900af
        pc = 0x68ff53; continue;
      case 0x68ff53:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 68ff53: cmp ebp, dword ptr [esi + 0x39]
        if (!R.zf) { pc = 0x6900af; continue; } // 68ff56: jne 0x6900af
        pc = 0x68ff5c; continue;
      case 0x68ff5c:
        R.eax = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 68ff5c: movsx eax, byte ptr [esi + 0x3d]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 68ff60: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 68ff63: cmp eax, 0xa
        if (!R.cBE) { pc = 0x69005d; continue; } // 68ff66: ja 0x69005d
        pc = 0x68ff6c; continue;
      case 0x68ff6c:
        pc = [0x690049, 0x68ff83, 0x69005d, 0x68ff83, 0x69005d, 0x69005d, 0x690025, 0x690039, 0x69005d, 0x69005d, 0x68ff73][R.eax >>> 0]; continue; // 68ff6c: jmp dword ptr [eax*4 + 0x6906a4]
      case 0x68ff73:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 68ff73: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ff76: test eax, eax
        if (R.zf) { pc = 0x68ff83; continue; } // 68ff78: je 0x68ff83
        pc = 0x68ff7a; continue;
      case 0x68ff7a:
        R.push((R.ebp >>> 0)); // 68ff7a: push ebp
        R.push((R.esi >>> 0)); // 68ff7b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 68ff7c: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 68ff7e: call 0x690730
        pc = 0x68ff83; continue;
      case 0x68ff83:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 68ff83: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ff86: test eax, eax
        if (R.zf) { pc = 0x690092; continue; } // 68ff88: je 0x690092
        pc = 0x68ff8e; continue;
      case 0x68ff8e:
        R.push((R.ebp >>> 0)); // 68ff8e: push ebp
        R.push((R.esi >>> 0)); // 68ff8f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 68ff90: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 68ff92: call 0x690890
        pc = 0x690092; continue; // 68ff97: jmp 0x690092
      case 0x68ff9c:
        R.push((R.ebx >>> 0)); // 68ff9c: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68ff9d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68ffa2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ffa5: test eax, eax
        if (!R.zf) { pc = 0x68ffca; continue; } // 68ffa7: jne 0x68ffca
        pc = 0x68ffa9; continue;
      case 0x68ffa9:
        R.eax = (R.m.u32(((R.ebp + 0x6) | 0) >>> 0)) | 0; // 68ffa9: mov eax, dword ptr [ebp + 6]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 68ffac: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68ffb2: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68ffb5: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 68ffb8: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x39) | 0) >>> 0)) | 0; // 68ffbb: mov eax, dword ptr [ecx + eax*2 + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ffbf: test eax, eax
        if (R.zf) { pc = 0x68ffca; continue; } // 68ffc1: je 0x68ffca
        pc = 0x68ffc3; continue;
      case 0x68ffc3:
        R.ebp = ((R.eax >>> 0)) | 0; // 68ffc3: mov ebp, eax
        pc = 0x68fe4e; continue; // 68ffc5: jmp 0x68fe4e
      case 0x68ffca:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 68ffca: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68ffd0: mov eax, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 68ffd2: add edx, -0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 68ffd5: cmp eax, edx
        if (!R.cL) { pc = 0x69001e; continue; } // 68ffd7: jge 0x69001e
        pc = 0x68ffd9; continue;
      case 0x68ffd9:
        R.push((R.ebx >>> 0)); // 68ffd9: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68ffda: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68ffdf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ffe2: test eax, eax
        if (R.zf) { pc = 0x69001e; continue; } // 68ffe4: je 0x69001e
        pc = 0x68ffe6; continue;
      case 0x68ffe6:
        R.push((R.ebx >>> 0)); // 68ffe6: push ebx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 68ffe7: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68ffec: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ffef: test eax, eax
        if (!R.zf) { pc = 0x69001e; continue; } // 68fff1: jne 0x69001e
        pc = 0x68fff3; continue;
      case 0x68fff3:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1770, 16); // 68fff3: cmp word ptr [ebx + 0x80], 0x1770
        if (R.cLE) { pc = 0x69001e; continue; } // 68fffc: jle 0x69001e
        pc = 0x68fffe; continue;
      case 0x68fffe:
        R.ebp = (R.m.u32(((R.ebp + 0x6) | 0) >>> 0)) | 0; // 68fffe: mov ebp, dword ptr [ebp + 6]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 690001: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 690007: lea eax, [ebp + ebp*4]
        R.eax = (((R.ebp + R.eax * 2) | 0)) | 0; // 69000b: lea eax, [ebp + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69000f: lea ecx, [eax + eax*4]
        R.ebp = (R.m.u32(((R.edx + R.ecx * 2 + 0x39) | 0) >>> 0)) | 0; // 690012: mov ebp, dword ptr [edx + ecx*2 + 0x39]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 690016: test ebp, ebp
        if (!R.zf) { pc = 0x68fe52; continue; } // 690018: jne 0x68fe52
        pc = 0x69001e; continue;
      case 0x69001e:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 69001e: xor ebp, ebp
        pc = 0x68fe92; continue; // 690020: jmp 0x68fe92
      case 0x690025:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690025: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690028: test eax, eax
        if (R.zf) { pc = 0x690035; continue; } // 69002a: je 0x690035
        pc = 0x69002c; continue;
      case 0x69002c:
        R.push((R.ebp >>> 0)); // 69002c: push ebp
        R.push((R.esi >>> 0)); // 69002d: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69002e: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 690030: call 0x690730
        pc = 0x690035; continue;
      case 0x690035:
        R.push(0x1); // 690035: push 1
        pc = 0x690094; continue; // 690037: jmp 0x690094
      case 0x690039:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690039: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69003c: test eax, eax
        if (R.zf) { pc = 0x690049; continue; } // 69003e: je 0x690049
        pc = 0x690040; continue;
      case 0x690040:
        R.push((R.ebp >>> 0)); // 690040: push ebp
        R.push((R.esi >>> 0)); // 690041: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690042: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 690044: call 0x690730
        pc = 0x690049; continue;
      case 0x690049:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 690049: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69004c: test eax, eax
        if (R.zf) { pc = 0x690059; continue; } // 69004e: je 0x690059
        pc = 0x690050; continue;
      case 0x690050:
        R.push((R.ebp >>> 0)); // 690050: push ebp
        R.push((R.esi >>> 0)); // 690051: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690052: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 690054: call 0x690890
        pc = 0x690059; continue;
      case 0x690059:
        R.push(0x3); // 690059: push 3
        pc = 0x690094; continue; // 69005b: jmp 0x690094
      case 0x69005d:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69005d: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690060: test eax, eax
        if (R.zf) { pc = 0x69006f; continue; } // 690062: je 0x69006f
        pc = 0x690064; continue;
      case 0x690064:
        R.push((R.ebp >>> 0)); // 690064: push ebp
        R.push((R.esi >>> 0)); // 690065: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690066: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 690068: call 0x690890
        pc = 0x690073; continue; // 69006d: jmp 0x690073
      case 0x69006f:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 69006f: mov byte ptr [esi + 0x3d], 0xb
        pc = 0x690073; continue;
      case 0x690073:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690073: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690076: test eax, eax
        if (R.zf) { pc = 0x690085; continue; } // 690078: je 0x690085
        pc = 0x69007a; continue;
      case 0x69007a:
        R.push((R.ebp >>> 0)); // 69007a: push ebp
        R.push((R.esi >>> 0)); // 69007b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69007c: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69007e: call 0x690730
        pc = 0x690092; continue; // 690083: jmp 0x690092
      case 0x690085:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 690085: mov edx, dword ptr [esi + 0x69]
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 690088: neg edx
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 69008a: sbb dl, dl
        R.edx = (R.logic((R.edx >>> 0) & 0x8, 32)) | 0; // 69008c: and edx, 8
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 69008f: mov byte ptr [esi + 0x3d], dl
        pc = 0x690092; continue;
      case 0x690092:
        R.push(0x2); // 690092: push 2
        pc = 0x690094; continue;
      case 0x690094:
        R.push((R.ebx >>> 0)); // 690094: push ebx
        R.push((R.ebp >>> 0)); // 690095: push ebp
        R.push((R.esi >>> 0)); // 690096: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690097: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 690099: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69009e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6900a4: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 6900a5: call 0x4d0b50
        pc = 0x690368; continue; // 6900aa: jmp 0x690368
      case 0x6900af:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6900af: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6900b4: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 6900b6: add eax, -0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6900b9: cmp ecx, eax
        if (!R.cL) { pc = 0x69035b; continue; } // 6900bb: jge 0x69035b
        pc = 0x6900c1; continue;
      case 0x6900c1:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6900c1: test ebp, ebp
        if (R.zf) { pc = 0x69035b; continue; } // 6900c3: je 0x69035b
        pc = 0x6900c9; continue;
      case 0x6900c9:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x24) | 0) >>> 0), 32); // 6900c9: cmp ebp, dword ptr [esi + 0x24]
        if (!R.zf) { pc = 0x69035b; continue; } // 6900cc: jne 0x69035b
        pc = 0x6900d2; continue;
      case 0x6900d2:
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6900d2: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 6900d6: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 6900d9: cmp eax, 0xa
        if (!R.cBE) { pc = 0x690164; continue; } // 6900dc: ja 0x690164
        pc = 0x6900e2; continue;
      case 0x6900e2:
        pc = [0x690137, 0x6900e9, 0x690164, 0x6900e9, 0x690164, 0x690164, 0x69011a, 0x690137, 0x690164, 0x690164, 0x6900e9][R.eax >>> 0]; continue; // 6900e2: jmp dword ptr [eax*4 + 0x6906d0]
      case 0x6900e9:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6900e9: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6900ec: test eax, eax
        if (R.zf) { pc = 0x6901d3; continue; } // 6900ee: je 0x6901d3
        pc = 0x6900f4; continue;
      case 0x6900f4:
        R.push((R.ebp >>> 0)); // 6900f4: push ebp
        R.push((R.esi >>> 0)); // 6900f5: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6900f6: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 6900f8: call 0x690890
        R.push(0x2); // 6900fd: push 2
        R.push((R.ebx >>> 0)); // 6900ff: push ebx
        R.push((R.ebp >>> 0)); // 690100: push ebp
        R.push((R.esi >>> 0)); // 690101: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690102: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 690104: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690109: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69010f: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 690110: call 0x4d0b50
        pc = 0x690368; continue; // 690115: jmp 0x690368
      case 0x69011a:
        R.push(0x1); // 69011a: push 1
        R.push((R.ebx >>> 0)); // 69011c: push ebx
        R.push((R.ebp >>> 0)); // 69011d: push ebp
        R.push((R.esi >>> 0)); // 69011e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69011f: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 690121: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690126: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69012c: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69012d: call 0x4d0b50
        pc = 0x690368; continue; // 690132: jmp 0x690368
      case 0x690137:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 690137: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69013a: test eax, eax
        if (R.zf) { pc = 0x690147; continue; } // 69013c: je 0x690147
        pc = 0x69013e; continue;
      case 0x69013e:
        R.push((R.ebp >>> 0)); // 69013e: push ebp
        R.push((R.esi >>> 0)); // 69013f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690140: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 690142: call 0x690890
        pc = 0x690147; continue;
      case 0x690147:
        R.push(0x3); // 690147: push 3
        R.push((R.ebx >>> 0)); // 690149: push ebx
        R.push((R.ebp >>> 0)); // 69014a: push ebp
        R.push((R.esi >>> 0)); // 69014b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69014c: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69014e: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690153: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 690159: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69015a: call 0x4d0b50
        pc = 0x690368; continue; // 69015f: jmp 0x690368
      case 0x690164:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 690164: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690167: test eax, eax
        if (R.zf) { pc = 0x690176; continue; } // 690169: je 0x690176
        pc = 0x69016b; continue;
      case 0x69016b:
        R.push((R.ebp >>> 0)); // 69016b: push ebp
        R.push((R.esi >>> 0)); // 69016c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69016d: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69016f: call 0x690890
        pc = 0x69017a; continue; // 690174: jmp 0x69017a
      case 0x690176:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 690176: mov byte ptr [esi + 0x3d], 0xb
        pc = 0x69017a; continue;
      case 0x69017a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69017a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69017d: test eax, eax
        if (R.zf) { pc = 0x6901a7; continue; } // 69017f: je 0x6901a7
        pc = 0x690181; continue;
      case 0x690181:
        R.push((R.ebp >>> 0)); // 690181: push ebp
        R.push((R.esi >>> 0)); // 690182: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690183: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 690185: call 0x690730
        R.push(0x2); // 69018a: push 2
        R.push((R.ebx >>> 0)); // 69018c: push ebx
        R.push((R.ebp >>> 0)); // 69018d: push ebp
        R.push((R.esi >>> 0)); // 69018e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69018f: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 690191: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690196: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69019c: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69019d: call 0x4d0b50
        pc = 0x690368; continue; // 6901a2: jmp 0x690368
      case 0x6901a7:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6901a7: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6901aa: test eax, eax
        if (!R.zf) { pc = 0x6901cf; continue; } // 6901ac: jne 0x6901cf
        pc = 0x6901ae; continue;
      case 0x6901ae:
        R.push(0x2); // 6901ae: push 2
        R.push((R.ebx >>> 0)); // 6901b0: push ebx
        R.push((R.ebp >>> 0)); // 6901b1: push ebp
        R.push((R.esi >>> 0)); // 6901b2: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6901b3: mov ecx, edi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x0); // 6901b5: mov byte ptr [esi + 0x3d], 0
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 6901b9: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6901be: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6901c4: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 6901c5: call 0x4d0b50
        pc = 0x690368; continue; // 6901ca: jmp 0x690368
      case 0x6901cf:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x8); // 6901cf: mov byte ptr [esi + 0x3d], 8
        pc = 0x6901d3; continue;
      case 0x6901d3:
        R.push(0x2); // 6901d3: push 2
        R.push((R.ebx >>> 0)); // 6901d5: push ebx
        R.push((R.ebp >>> 0)); // 6901d6: push ebp
        R.push((R.esi >>> 0)); // 6901d7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6901d8: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 6901da: call 0x6a2e00
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6901df: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6901e5: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 6901e6: call 0x4d0b50
        pc = 0x690368; continue; // 6901eb: jmp 0x690368
      case 0x6901f0:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6901f0: test ebp, ebp
        if (R.zf) { pc = 0x69035b; continue; } // 6901f2: je 0x69035b
        pc = 0x6901f8; continue;
      case 0x6901f8:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x24) | 0) >>> 0), 32); // 6901f8: cmp ebp, dword ptr [esi + 0x24]
        if (R.zf) { pc = 0x690206; continue; } // 6901fb: je 0x690206
        pc = 0x6901fd; continue;
      case 0x6901fd:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 6901fd: cmp ebp, dword ptr [esi + 0x39]
        if (!R.zf) { pc = 0x69035b; continue; } // 690200: jne 0x69035b
        pc = 0x690206; continue;
      case 0x690206:
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 690206: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 69020a: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 69020d: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6902fb; continue; } // 690210: ja 0x6902fb
        pc = 0x690216; continue;
      case 0x690216:
        pc = [0x6902e7, 0x690298, 0x6902fb, 0x690298, 0x6902fb, 0x6902fb, 0x6902b1, 0x6902c5, 0x6902fb, 0x6902fb, 0x69021d][R.eax >>> 0]; continue; // 690216: jmp dword ptr [eax*4 + 0x6906fc]
      case 0x69021d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69021d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690220: test eax, eax
        if (R.zf) { pc = 0x69022f; continue; } // 690222: je 0x69022f
        pc = 0x690224; continue;
      case 0x690224:
        R.push((R.ebp >>> 0)); // 690224: push ebp
        R.push((R.esi >>> 0)); // 690225: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690226: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 690228: call 0x690730
        pc = 0x690298; continue; // 69022d: jmp 0x690298
      case 0x69022f:
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 69022f: lea ecx, [esp + 0x1ec]
        R.edx = (((R.esp + 0x3ec) | 0)) | 0; // 690236: lea edx, [esp + 0x3ec]
        R.push((R.ecx >>> 0)); // 69023d: push ecx
        R.push((R.edx >>> 0)); // 69023e: push edx
        R.push(0x0); // 69023f: push 0
        R.push(0x0); // 690241: push 0
        R.push(0x9f18a4); // 690243: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 690248: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69024d: add esp, 0x14
        R.eax = (((R.esp + 0x1ec) | 0)) | 0; // 690250: lea eax, [esp + 0x1ec]
        R.ecx = (((R.esp + 0x3ec) | 0)) | 0; // 690257: lea ecx, [esp + 0x3ec]
        R.push(0x6bb); // 69025e: push 0x6bb
        R.push((R.eax >>> 0)); // 690263: push eax
        R.push((R.ecx >>> 0)); // 690264: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 690265: call 0x90d130
        R.push((R.eax >>> 0)); // 69026a: push eax
        R.push(0x9870e8); // 69026b: push 0x9870e8
        R.push(0xae24d0); // 690270: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 690275: call 0x944c9f
        R.push(0x0); // 69027a: push 0
        R.push(0xae24d0); // 69027c: push 0xae24d0
        R.push(0x9870e0); // 690281: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 690286: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69028b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69028e: mov dword ptr [0xb67a34], 0
        pc = 0x690298; continue;
      case 0x690298:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 690298: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69029b: test eax, eax
        if (R.zf) { pc = 0x690334; continue; } // 69029d: je 0x690334
        pc = 0x6902a3; continue;
      case 0x6902a3:
        R.push((R.ebp >>> 0)); // 6902a3: push ebp
        R.push((R.esi >>> 0)); // 6902a4: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6902a5: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 6902a7: call 0x690890
        pc = 0x690334; continue; // 6902ac: jmp 0x690334
      case 0x6902b1:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6902b1: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6902b4: test eax, eax
        if (R.zf) { pc = 0x6902c1; continue; } // 6902b6: je 0x6902c1
        pc = 0x6902b8; continue;
      case 0x6902b8:
        R.push((R.ebp >>> 0)); // 6902b8: push ebp
        R.push((R.esi >>> 0)); // 6902b9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6902ba: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 6902bc: call 0x690730
        pc = 0x6902c1; continue;
      case 0x6902c1:
        R.push(0x1); // 6902c1: push 1
        pc = 0x690336; continue; // 6902c3: jmp 0x690336
      case 0x6902c5:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6902c5: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6902c8: test eax, eax
        if (R.zf) { pc = 0x6902d5; continue; } // 6902ca: je 0x6902d5
        pc = 0x6902cc; continue;
      case 0x6902cc:
        R.push((R.ebp >>> 0)); // 6902cc: push ebp
        R.push((R.esi >>> 0)); // 6902cd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6902ce: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 6902d0: call 0x690730
        pc = 0x6902d5; continue;
      case 0x6902d5:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6902d5: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6902d8: test eax, eax
        if (R.zf) { pc = 0x690334; continue; } // 6902da: je 0x690334
        pc = 0x6902dc; continue;
      case 0x6902dc:
        R.push((R.ebp >>> 0)); // 6902dc: push ebp
        R.push((R.esi >>> 0)); // 6902dd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6902de: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 6902e0: call 0x690890
        pc = 0x690334; continue; // 6902e5: jmp 0x690334
      case 0x6902e7:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6902e7: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6902ea: test eax, eax
        if (R.zf) { pc = 0x6902f7; continue; } // 6902ec: je 0x6902f7
        pc = 0x6902ee; continue;
      case 0x6902ee:
        R.push((R.ebp >>> 0)); // 6902ee: push ebp
        R.push((R.esi >>> 0)); // 6902ef: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6902f0: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 6902f2: call 0x690890
        pc = 0x6902f7; continue;
      case 0x6902f7:
        R.push(0x3); // 6902f7: push 3
        pc = 0x690336; continue; // 6902f9: jmp 0x690336
      case 0x6902fb:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6902fb: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6902fe: test eax, eax
        if (R.zf) { pc = 0x69030d; continue; } // 690300: je 0x69030d
        pc = 0x690302; continue;
      case 0x690302:
        R.push((R.ebp >>> 0)); // 690302: push ebp
        R.push((R.esi >>> 0)); // 690303: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690304: mov ecx, edi
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 690306: call 0x690890
        pc = 0x690311; continue; // 69030b: jmp 0x690311
      case 0x69030d:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 69030d: mov byte ptr [esi + 0x28], 0xb
        pc = 0x690311; continue;
      case 0x690311:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690311: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690314: test eax, eax
        if (R.zf) { pc = 0x690323; continue; } // 690316: je 0x690323
        pc = 0x690318; continue;
      case 0x690318:
        R.push((R.ebp >>> 0)); // 690318: push ebp
        R.push((R.esi >>> 0)); // 690319: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69031a: mov ecx, edi
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69031c: call 0x690730
        pc = 0x690334; continue; // 690321: jmp 0x690334
      case 0x690323:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 690323: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690326: test eax, eax
        if (!R.zf) { pc = 0x690330; continue; } // 690328: jne 0x690330
        pc = 0x69032a; continue;
      case 0x69032a:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x0); // 69032a: mov byte ptr [esi + 0x3d], 0
        pc = 0x690334; continue; // 69032e: jmp 0x690334
      case 0x690330:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x8); // 690330: mov byte ptr [esi + 0x3d], 8
        pc = 0x690334; continue;
      case 0x690334:
        R.push(0x2); // 690334: push 2
        pc = 0x690336; continue;
      case 0x690336:
        R.push((R.ebx >>> 0)); // 690336: push ebx
        R.push((R.ebp >>> 0)); // 690337: push ebp
        R.push((R.esi >>> 0)); // 690338: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690339: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69033b: call 0x6a2e00
        R.push((R.ebp >>> 0)); // 690340: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 690341: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 690346: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690349: test eax, eax
        if (!R.zf) { pc = 0x690368; continue; } // 69034b: jne 0x690368
        pc = 0x69034d; continue;
      case 0x69034d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69034d: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 690353: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 690354: call 0x4d0b50
        pc = 0x690368; continue; // 690359: jmp 0x690368
      case 0x69035b:
        R.push(0x2); // 69035b: push 2
        R.push((R.ebx >>> 0)); // 69035d: push ebx
        R.push(0x0); // 69035e: push 0
        R.push((R.esi >>> 0)); // 690360: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 690361: mov ecx, edi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 690363: call 0x6a2e00
        pc = 0x690368; continue;
      case 0x690368:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690368: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69036b: test eax, eax
        if (R.zf) { pc = 0x69044c; continue; } // 69036d: je 0x69044c
        pc = 0x690373; continue;
      case 0x690373:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 690373: test ebp, ebp
        if (R.zf) { pc = 0x69044c; continue; } // 690375: je 0x69044c
        pc = 0x69037b; continue;
      case 0x69037b:
        R.push((R.ebp >>> 0)); // 69037b: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69037c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 690381: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690384: test eax, eax
        if (!R.zf) { pc = 0x69044c; continue; } // 690386: jne 0x69044c
        pc = 0x69038c; continue;
      case 0x69038c:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 69038c: test ebx, ebx
        if (R.zf) { pc = 0x69044c; continue; } // 69038e: je 0x69044c
        pc = 0x690394; continue;
      case 0x690394:
        R.push((R.ebx >>> 0)); // 690394: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 690395: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69039a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69039d: test eax, eax
        if (!R.zf) { pc = 0x69044c; continue; } // 69039f: jne 0x69044c
        pc = 0x6903a5; continue;
      case 0x6903a5:
        R.ecx = (((R.esp + 0x39) | 0)) | 0; // 6903a5: lea ecx, [esp + 0x39]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 6903a9: call 0x54a110
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6903ae: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6903b0: mov eax, dword ptr [ebp]
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 6903b3: lea ecx, [esp + 0x94]
        R.push(0xae2c90); // 6903ba: push 0xae2c90
        R.push((R.ecx >>> 0)); // 6903bf: push ecx
        R.ecx = (((R.esp + 0x41) | 0)) | 0; // 6903c0: lea ecx, [esp + 0x41]
        R.m.w8(((R.esp + 0x4fc) | 0) >>> 0, 0x1); // 6903c4: mov byte ptr [esp + 0x4fc], 1
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6903cc: mov dword ptr [esp + 0x34], edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6903d0: mov dword ptr [esp + 0x38], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 6903d4: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6903d9: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6903dc: mov edx, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6903de: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6903e0: mov dword ptr [esp + 0x1c], edx
        if (R.zf) { pc = 0x6903ef; continue; } // 6903e4: je 0x6903ef
        pc = 0x6903e6; continue;
      case 0x6903e6:
        R.eax = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6903e6: mov eax, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6903e9: mov dword ptr [esp + 0x20], eax
        pc = 0x6903f7; continue; // 6903ed: jmp 0x6903f7
      case 0x6903ef:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 6903ef: mov dword ptr [esp + 0x20], 0xffffffff
        pc = 0x6903f7; continue;
      case 0x6903f7:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6903f7: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6903fa: test eax, eax
        if (R.zf) { pc = 0x690407; continue; } // 6903fc: je 0x690407
        pc = 0x6903fe; continue;
      case 0x6903fe:
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6903fe: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 690401: mov dword ptr [esp + 0x24], ecx
        pc = 0x69040f; continue; // 690405: jmp 0x69040f
      case 0x690407:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 690407: mov dword ptr [esp + 0x24], 0xffffffff
        pc = 0x69040f; continue;
      case 0x69040f:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 69040f: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690412: test eax, eax
        if (R.zf) { pc = 0x69041f; continue; } // 690414: je 0x69041f
        pc = 0x690416; continue;
      case 0x690416:
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 690416: mov edx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 690419: mov dword ptr [esp + 0x28], edx
        pc = 0x690427; continue; // 69041d: jmp 0x690427
      case 0x69041f:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 69041f: mov dword ptr [esp + 0x28], 0xffffffff
        pc = 0x690427; continue;
      case 0x690427:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 690427: mov ecx, dword ptr [0xde1f54]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 69042d: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 690431: push eax
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x5); // 690432: mov byte ptr [esp + 0x3c], 5
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 690437: mov dword ptr [esp + 0x38], 0
        R.call(0x8cb810, { n: 1, thisEcx: true, calleeClean: true }); // 69043f: call 0x8cb810
        R.m.w8(((R.esp + 0x4f4) | 0) >>> 0, 0x0); // 690444: mov byte ptr [esp + 0x4f4], 0
        pc = 0x69044c; continue;
      case 0x69044c:
        R.push((R.ebx >>> 0)); // 69044c: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69044d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 690452: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690455: test eax, eax
        R.push(0xae2c90); // 690457: push 0xae2c90
        if (R.zf) { pc = 0x69046b; continue; } // 69045c: je 0x69046b
        pc = 0x69045e; continue;
      case 0x69045e:
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 69045e: lea ecx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 690465: push ecx
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 690466: lea ecx, [esi + 0x29]
        pc = 0x690476; continue; // 690469: jmp 0x690476
      case 0x69046b:
        R.edx = (((R.esp + 0xb8) | 0)) | 0; // 69046b: lea edx, [esp + 0xb8]
        R.ecx = (((R.esi + 0x3e) | 0)) | 0; // 690472: lea ecx, [esi + 0x3e]
        R.push((R.edx >>> 0)); // 690475: push edx
        pc = 0x690476; continue;
      case 0x690476:
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 690476: call 0x417c10
        R.push((R.ebx >>> 0)); // 69047b: push ebx
        R.m.w32(((R.ebx + 0xcf) | 0) >>> 0, (R.esi >>> 0)); // 69047c: mov dword ptr [ebx + 0xcf], esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 690482: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 690487: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69048a: test eax, eax
        if (!R.zf) { pc = 0x69059d; continue; } // 69048c: jne 0x69059d
        pc = 0x690492; continue;
      case 0x690492:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690492: mov eax, dword ptr [esi + 0x61]
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 690495: mov dword ptr [esi + 0x39], ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690498: test eax, eax
        if (R.zf) { pc = 0x6904e9; continue; } // 69049a: je 0x6904e9
        pc = 0x69049c; continue;
      case 0x69049c:
        R.eax = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 69049c: movsx eax, word ptr [eax + 0xb]
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6904a0: movsx ecx, word ptr [ebx + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 6904a7: add eax, 0x2ee
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6904ac: cmp eax, ecx
        if (R.cLE) { pc = 0x6904e9; continue; } // 6904ae: jle 0x6904e9
        pc = 0x6904b0; continue;
      case 0x6904b0:
        R.push(0x0); // 6904b0: push 0
        R.push(0x0); // 6904b2: push 0
        R.push((R.ebx >>> 0)); // 6904b4: push ebx
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 6904b5: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6904ba: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6904bd: cmp al, 0x2d
        if (!R.cL) { pc = 0x6904e9; continue; } // 6904bf: jge 0x6904e9
        pc = 0x6904c1; continue;
      case 0x6904c1:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 6904c1: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6904c4: test eax, eax
        if (R.zf) { pc = 0x6904e9; continue; } // 6904c6: je 0x6904e9
        pc = 0x6904c8; continue;
      case 0x6904c8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6904c8: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 6904ca: mov eax, dword ptr [0x9cf360]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6904cf: cmp edx, eax
        if (R.zf) { pc = 0x6904e9; continue; } // 6904d1: je 0x6904e9
        pc = 0x6904d3; continue;
      case 0x6904d3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6904d3: xor eax, eax
        R.ecx = (((R.ebx + 0xd7) | 0)) | 0; // 6904d5: lea ecx, [ebx + 0xd7]
        pc = 0x6904db; continue;
      case 0x6904db:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 6904db: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x69051b; continue; } // 6904de: je 0x69051b
        pc = 0x6904e0; continue;
      case 0x6904e0:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6904e0: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6904e1: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 6904e4: cmp eax, 0x32
        if (R.cL) { pc = 0x6904db; continue; } // 6904e7: jl 0x6904db
        pc = 0x6904e9; continue;
      case 0x6904e9:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x5); // 6904e9: mov byte ptr [esi + 0x3d], 5
        pc = 0x6904ed; continue;
      case 0x6904ed:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 6904ed: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 6904f3: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 6904f4: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6904f9: test eax, eax
        if (R.zf) { pc = 0x69058c; continue; } // 6904fb: je 0x69058c
        pc = 0x690501; continue;
      case 0x690501:
        R.ecx = ((R.eax >>> 0)) | 0; // 690501: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 690503: call 0x5986b0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 690508: mov ecx, dword ptr [ebx]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69050a: lea edx, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 69050d: lea ecx, [ecx + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 690510: mov edx, dword ptr [edi]
        R.m.w8(((R.ecx + R.edx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 690512: mov byte ptr [ecx + edx + 1], al
        pc = 0x6905b3; continue; // 690516: jmp 0x6905b3
      case 0x69051b:
        R.sub((R.eax >>> 0), 0x32, 32); // 69051b: cmp eax, 0x32
        if (!R.cL) { pc = 0x6904e9; continue; } // 69051e: jge 0x6904e9
        pc = 0x690520; continue;
      case 0x690520:
        R.m.w32(((R.ebx + R.eax * 4 + 0xd7) | 0) >>> 0, (R.esi >>> 0)); // 690520: mov dword ptr [ebx + eax*4 + 0xd7], esi
        R.push((R.ebx >>> 0)); // 690527: push ebx
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xc); // 690528: mov byte ptr [esi + 0x3d], 0xc
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69052c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 690531: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690534: test eax, eax
        if (!R.zf) { pc = 0x6904ed; continue; } // 690536: jne 0x6904ed
        pc = 0x690538; continue;
      case 0x690538:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690538: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69053e: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69053f: call 0x4d0b50
        R.eax = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 690544: mov eax, dword ptr [esi + 0x52]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690547: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 69054d: push eax
        R.push((R.esi >>> 0)); // 69054e: push esi
        R.call(0x4c7950, { n: 2, thisEcx: true, calleeClean: true }); // 69054f: call 0x4c7950
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 690554: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 69055a: push 0
        R.push((R.ebx >>> 0)); // 69055c: push ebx
        R.push((R.esi >>> 0)); // 69055d: push esi
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 69055e: call 0x85a850
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 690563: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 690569: push 0
        R.push((R.ebx >>> 0)); // 69056b: push ebx
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 69056c: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690571: test eax, eax
        if (R.zf) { pc = 0x6904ed; continue; } // 690573: je 0x6904ed
        pc = 0x690579; continue;
      case 0x690579:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 690579: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 69057f: push 0
        R.push((R.ebx >>> 0)); // 690581: push ebx
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 690582: call 0x85a470
        pc = 0x6904ed; continue; // 690587: jmp 0x6904ed
      case 0x69058c:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69058c: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69058e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 690591: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 690594: mov eax, dword ptr [edi]
        R.m.w8(((R.edx + R.eax + 0x1) | 0) >>> 0, 0x0); // 690596: mov byte ptr [edx + eax + 1], 0
        pc = 0x6905b3; continue; // 69059b: jmp 0x6905b3
      case 0x69059d:
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 69059d: mov dword ptr [esi + 0x24], ebx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6905a0: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6905a2: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6905a5: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6905a8: mov eax, dword ptr [edi]
        R.m.w8(((R.edx + R.eax + 0x1) | 0) >>> 0, 0x0); // 6905aa: mov byte ptr [edx + eax + 1], 0
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x5); // 6905af: mov byte ptr [esi + 0x28], 5
        pc = 0x6905b3; continue;
      case 0x6905b3:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6905b3: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6905b9: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 6905bb: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6905be: cmp eax, ecx
        if (R.cL) { pc = 0x6905dc; continue; } // 6905c0: jl 0x6905dc
        pc = 0x6905c2; continue;
      case 0x6905c2:
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 6905c2: mov ecx, dword ptr [0xb74448]
        R.push((R.esi >>> 0)); // 6905c8: push esi
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 6905c9: call 0x7f7270
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 6905ce: mov ecx, dword ptr [0xde1f44]
        R.push((R.ebx >>> 0)); // 6905d4: push ebx
        R.push((R.ebp >>> 0)); // 6905d5: push ebp
        R.push((R.esi >>> 0)); // 6905d6: push esi
        R.call(0x8b2470, { n: 3, thisEcx: true, calleeClean: true }); // 6905d7: call 0x8b2470
        pc = 0x6905dc; continue;
      case 0x6905dc:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6905dc: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 6905e0: mov ecx, dword ptr [edi + 8]
        R.push((R.edx >>> 0)); // 6905e3: push edx
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 6905e4: call 0x68d1f0
        R.push((R.ebx >>> 0)); // 6905e9: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 6905ea: mov ecx, edi
        R.call(0x694c80, { n: 1, thisEcx: true, calleeClean: true }); // 6905ec: call 0x694c80
        pc = 0x69066c; continue; // 6905f1: jmp 0x69066c
      case 0x6905f3:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 6905f3: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x69066c; continue; } // 6905f7: je 0x69066c
        pc = 0x6905f9; continue;
      case 0x6905f9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6905f9: mov ax, word ptr [ebp + 0x20]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 6905fd: mov dword ptr [esp + 0x4c], ecx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 690601: mov dword ptr [esp + 0x50], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 690605: mov dx, word ptr [esp + 0x4e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 69060a: cmp dx, ax
        if (!R.cBE) { pc = 0x69061e; continue; } // 69060d: ja 0x69061e
        pc = 0x69060f; continue;
      case 0x69060f:
        if (R.cf) { pc = 0x69066c; continue; } // 69060f: jb 0x69066c
        pc = 0x690611; continue;
      case 0x690611:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 690611: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x1e) | 0) >>> 0), 16); // 690613: cmp cx, word ptr [ebp + 0x1e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 690617: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69061a: test eax, eax
        if (R.zf) { pc = 0x69066c; continue; } // 69061c: je 0x69066c
        pc = 0x69061e; continue;
      case 0x69061e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69061e: mov al, byte ptr [ebp + 1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 690621: test al, al
        if (!R.zf) { pc = 0x69066c; continue; } // 690623: jne 0x69066c
        pc = 0x690625; continue;
      case 0x690625:
        R.eax = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 690625: mov eax, dword ptr [ebp + 2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 690628: cmp eax, -1
        if (R.zf) { pc = 0x69066c; continue; } // 69062b: je 0x69066c
        pc = 0x69062d; continue;
      case 0x69062d:
        R.m.w8(((R.ebp + 0x1) | 0) >>> 0, 0x1); // 69062d: mov byte ptr [ebp + 1], 1
        R.ebp = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 690631: mov ebp, dword ptr [ebp + 0xe]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 690634: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 69063a: lea ecx, [ebp + ebp*8]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 69063e: add edx, ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 690640: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 690643: add ecx, ebp
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 690645: lea ecx, [edx + ecx*4]
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 690648: mov edx, dword ptr [ecx + 0xcf]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69064e: test edx, edx
        if (!R.zf) { pc = 0x69066c; continue; } // 690650: jne 0x69066c
        pc = 0x690652; continue;
      case 0x690652:
        R.push((R.ecx >>> 0)); // 690652: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 690653: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 690656: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 690659: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69065c: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 690661: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 690664: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 690665: mov ecx, edi
        R.call(0x69fd50, { n: 2, thisEcx: false, calleeClean: true }); // 690667: call 0x69fd50
        pc = 0x69066c; continue;
      case 0x69066c:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 69066c: mov ecx, dword ptr [edi + 8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 69066f: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 690674: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 690676: test ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 690678: mov dword ptr [esp + 0x10], ebp
        if (!R.zf) { pc = 0x68fb37; continue; } // 69067c: jne 0x68fb37
        pc = 0x690682; continue;
      case 0x690682:
        R.ecx = ((R.edi >>> 0)) | 0; // 690682: mov ecx, edi
        R.call(0x6abef0, { n: 314, thisEcx: true, calleeClean: false }); // 690684: call 0x6abef0
        R.ecx = (R.m.u32(((R.esp + 0x4ec) | 0) >>> 0)) | 0; // 690689: mov ecx, dword ptr [esp + 0x4ec]
        R.edi = (R.pop()) | 0; // 690690: pop edi
        R.esi = (R.pop()) | 0; // 690691: pop esi
        R.ebp = (R.pop()) | 0; // 690692: pop ebp
        R.ebx = (R.pop()) | 0; // 690693: pop ebx
        /* fs */ // 690694: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4e8, 32)) | 0; // 69069b: add esp, 0x4e8
        return R.ret(0); // 6906a1: ret 
      default: throw new Error(`f_68f9c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
