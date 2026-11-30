// 0x7386f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4d0c60=5c, 547810=2, 547840=2, 54cdb0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7c1950=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7386f0, 0x73871b, 0x73871f, 0x738733, 0x738788, 0x73878d, 0x7387a0, 0x7387ad, 0x7387c7, 0x7387cc, 0x7387df, 0x7387ea, 0x7387ec, 0x7387f3, 0x7387fa, 0x738819, 0x738820, 0x73883d, 0x738844, 0x73884e, 0x738878, 0x73887f, 0x738885, 0x73888c, 0x73888f, 0x738892, 0x738899, 0x7388a4, 0x73891f, 0x738923, 0x738936, 0x73893a, 0x73893f, 0x738943, 0x738956, 0x73895a, 0x73895e, 0x738965, 0x738969, 0x73897c, 0x738980, 0x738982, 0x7389f9, 0x738a51, 0x738a59, 0x738a6f, 0x738a75, 0x738a7b, 0x738a81, 0x738a96, 0x738aee, 0x738af2, 0x738b00, 0x738b04, 0x738b18, 0x738b37, 0x738b49, 0x738b56, 0x738b75, 0x738b79, 0x738b86, 0x738b8d, 0x738b9d, 0x738ba3, 0x738bac, 0x738bb0, 0x738bb5, 0x738bcd, 0x738bd4, 0x738c01, 0x738c09, 0x738c0f, 0x738c20, 0x738c25, 0x738c3f, 0x738c45, 0x738c47, 0x738c5f, 0x738c65, 0x738c67, 0x738c82, 0x738c9b, 0x738ca0, 0x738cbd, 0x738cd7, 0x738cdc, 0x738cfb, 0x738d02, 0x738d0a, 0x738d0c, 0x738d2f]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 5, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 13]);
function f_7386f0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7386f0
        R.eax = (0) | 0; // 7386f0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7386f6: push -1
        R.push(0x95d73b); // 7386f8: push 0x95d73b
        R.push((R.eax >>> 0)); // 7386fd: push eax
        /* fs */ // 7386fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 738705: sub esp, 0xe8
        R.push((R.ebp >>> 0)); // 73870b: push ebp
        R.push((R.esi >>> 0)); // 73870c: push esi
        R.esi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 73870d: mov esi, dword ptr [esp + 0x100]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 738714: xor ebp, ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 738716: cmp esi, ebp
        R.push((R.edi >>> 0)); // 738718: push edi
        if (!R.zf) { pc = 2; continue; } // 738719: jne 0x73871f
        pc = 1; continue;
      case 1: // 73871b
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 73871b: xor eax, eax
        pc = 3; continue; // 73871d: jmp 0x738733
      case 2: // 73871f
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73871f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 738721: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 738724: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738727: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73872c: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73872e: mov ax, word ptr [edx + ecx + 6]
        pc = 3; continue;
      case 3: // 738733
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738733: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x1770, 32)) | 0; // 738736: sub ecx, 0x1770
        R.eax = (0x66666667) | 0; // 73873c: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 738741: imul ecx
        R.ecx = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 738743: mov ecx, dword ptr [esp + 0x110]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 73874a: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 73874d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 73874f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 738752: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 738754: add edx, ecx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738756: movsx ecx, dx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 738759: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 73875d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 738761: fmul qword ptr [0x969040]
        R.ftol(); // 738767: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 73876c: mov edx, dword ptr [esi + 0xbf]
        R.edi = ((R.eax >>> 0)) | 0; // 738772: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 738774: mov eax, dword ptr [esi + 0xcf]
        R.push((R.edx >>> 0)); // 73877a: push edx
        R.push((R.eax >>> 0)); // 73877b: push eax
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 73877c: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738781: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738784: test eax, eax
        if (R.zf) { pc = 7; continue; } // 738786: je 0x7387ad
        pc = 4; continue;
      case 4: // 738788
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 738788: cmp di, bp
        if (!R.cL) { pc = 6; continue; } // 73878b: jge 0x7387a0
        pc = 5; continue;
      default: return pc;
    }
  }
}
function f_7386f0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 5: // 73878d
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73878d: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 738790: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 738794: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 738798: fmul qword ptr [0x968968]
        pc = 12; continue; // 73879e: jmp 0x7387ec
      case 6: // 7387a0
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7387a0: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7387a3: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7387a7: fild dword ptr [esp + 0x10]
        pc = 11; continue; // 7387ab: jmp 0x7387ea
      case 7: // 7387ad
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7387ad: mov eax, dword ptr [esi + 0xbf]
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7387b3: mov ecx, dword ptr [esi + 0xcf]
        R.push((R.eax >>> 0)); // 7387b9: push eax
        R.push((R.ecx >>> 0)); // 7387ba: push ecx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7387bb: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7387c0: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7387c3: test eax, eax
        if (R.zf) { pc = 13; continue; } // 7387c5: je 0x7387f3
        pc = 8; continue;
      case 8: // 7387c7
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7387c7: cmp di, bp
        if (R.cLE) { pc = 10; continue; } // 7387ca: jle 0x7387df
        pc = 9; continue;
      case 9: // 7387cc
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7387cc: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7387cf: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7387d3: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 7387d7: fmul qword ptr [0x968968]
        pc = 12; continue; // 7387dd: jmp 0x7387ec
      case 10: // 7387df
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7387df: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7387e2: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7387e6: fild dword ptr [esp + 0x10]
        pc = 11; continue;
      case 11: // 7387ea
        R.st[0] = R.st[0] + R.st[0]; // 7387ea: fadd st(0), st(0)
        pc = 12; continue;
      case 12: // 7387ec
        R.ftol(); // 7387ec: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7387f1: mov edi, eax
        pc = 13; continue;
      case 13: // 7387f3
        R.sub(((R.edi >>> 0) & 0xffff), 0xfc18, 16); // 7387f3: cmp di, 0xfc18
        if (!R.cL) { pc = 15; continue; } // 7387f8: jge 0x738819
        pc = 14; continue;
      case 14: // 7387fa
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7387fa: movsx ecx, di
        R.ecx = (R.add((R.ecx >>> 0), 0x3e8, 32)) | 0; // 7387fd: add ecx, 0x3e8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 738803: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 738807: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 73880b: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] - 1000.0; // 738811: fsub qword ptr [0x968908]
        pc = 17; continue; // 738817: jmp 0x73883d
      case 15: // 738819
        R.sub(((R.edi >>> 0) & 0xffff), 0x3e8, 16); // 738819: cmp di, 0x3e8
        if (R.cLE) { pc = 18; continue; } // 73881e: jle 0x738844
        pc = 16; continue;
      default: return pc;
    }
  }
}
function f_7386f0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 16: // 738820
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738820: movsx edx, di
        R.edx = (R.sub((R.edx >>> 0), 0x3e8, 32)) | 0; // 738823: sub edx, 0x3e8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 738829: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 73882d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 738831: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 1000.0; // 738837: fadd qword ptr [0x968908]
        pc = 17; continue;
      case 17: // 73883d
        R.ftol(); // 73883d: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 738842: mov edi, eax
        pc = 18; continue;
      case 18: // 738844
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738844: mov ecx, dword ptr [0xb67a44]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 73884a: cmp esi, ebp
        if (R.zf) { pc = 25; continue; } // 73884c: je 0x738892
        pc = 19; continue;
      case 19: // 73884e
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73884e: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 738850: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 738853: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 738856: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 738858: add word ptr [eax + edx + 6], di
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 73885d: lea eax, [eax + edx + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738861: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 738863: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 738865: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 738868: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 73886b: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73886f: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 738872: cmp ax, 1
        if (!R.cL) { pc = 21; continue; } // 738876: jge 0x73887f
        pc = 20; continue;
      case 20: // 738878
        R.eax = (0x1) | 0; // 738878: mov eax, 1
        pc = 24; continue; // 73887d: jmp 0x73888f
      case 21: // 73887f
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 73887f: cmp ax, 0x2710
        if (R.cLE) { pc = 23; continue; } // 738883: jle 0x73888c
        pc = 22; continue;
      case 22: // 738885
        R.eax = (0x2710) | 0; // 738885: mov eax, 0x2710
        pc = 24; continue; // 73888a: jmp 0x73888f
      case 23: // 73888c
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73888c: movsx eax, ax
        pc = 24; continue;
      case 24: // 73888f
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 73888f: mov word ptr [ecx], ax
        pc = 25; continue;
      case 25: // 738892
        R.sub(((R.edi >>> 0) & 0xffff), 0xfe0c, 16); // 738892: cmp di, 0xfe0c
        if (R.cL) { pc = 27; continue; } // 738897: jl 0x7388a4
        pc = 26; continue;
      case 26: // 738899
        R.sub(((R.edi >>> 0) & 0xffff), 0x1f4, 16); // 738899: cmp di, 0x1f4
        if (R.cLE) { pc = 90; continue; } // 73889e: jle 0x738d2f
        pc = 27; continue;
      default: return pc;
    }
  }
}
function f_7386f0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 27: // 7388a4
        R.push((R.ebp >>> 0)); // 7388a4: push ebp
        R.push(0xbe0); // 7388a5: push 0xbe0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7388aa: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7388ae: call 0x77bbe0
        R.push(0x1); // 7388b3: push 1
        R.push((R.ebp >>> 0)); // 7388b5: push ebp
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7388b6: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, (R.ebp >>> 0)); // 7388ba: mov dword ptr [esp + 0x104], ebp
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7388c1: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x10c) | 0) >>> 0)) << 16 >> 16)) | 0; // 7388c6: movsx edx, word ptr [esp + 0x10c]
        R.push((R.edx >>> 0)); // 7388ce: push edx
        R.push(0x1); // 7388cf: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7388d1: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7388d5: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) << 24 >> 24)) | 0; // 7388da: movsx eax, byte ptr [esp + 0x114]
        R.push((R.eax >>> 0)); // 7388e2: push eax
        R.push(0x2); // 7388e3: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7388e5: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7388e9: call 0x785790
        R.push(0x4); // 7388ee: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7388f0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7388f5: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7388f8: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7388fc: push eax
        R.push(0x3); // 7388fd: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7388ff: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738904: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 738906: push ecx
        R.push(0x4); // 738907: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 738909: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 73890d: call 0x785790
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738912: mov ecx, dword ptr [0xb67a44]
        R.sub(((R.edi >>> 0) & 0xffff), 0xfd12, 16); // 738918: cmp di, 0xfd12
        if (!R.cL) { pc = 31; continue; } // 73891d: jge 0x73893a
        pc = 28; continue;
      case 28: // 73891f
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 73891f: cmp esi, ebp
        if (R.zf) { pc = 30; continue; } // 738921: je 0x738936
        pc = 29; continue;
      case 29: // 738923
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738923: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 738925: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 738928: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73892b: mov edx, dword ptr [ecx]
        R.sub(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0x1194, 16); // 73892d: cmp word ptr [eax + edx + 6], 0x1194
        if (!R.cL) { pc = 31; continue; } // 738934: jge 0x73893a
        pc = 30; continue;
      case 30: // 738936
        R.push(0x5); // 738936: push 5
        pc = 41; continue; // 738938: jmp 0x738982
      case 31: // 73893a
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 73893a: cmp di, bp
        if (!R.cL) { pc = 36; continue; } // 73893d: jge 0x73895e
        pc = 32; continue;
      case 32: // 73893f
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 73893f: cmp esi, ebp
        if (R.zf) { pc = 35; continue; } // 738941: je 0x73895a
        pc = 33; continue;
      default: return pc;
    }
  }
}
function f_7386f0_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 33: // 738943
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738943: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 738945: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 738947: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73894a: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x186a, 16); // 73894d: cmp word ptr [eax + ecx + 6], 0x186a
        if (R.cLE) { pc = 35; continue; } // 738954: jle 0x73895a
        pc = 34; continue;
      case 34: // 738956
        R.push(0x9); // 738956: push 9
        pc = 41; continue; // 738958: jmp 0x738982
      case 35: // 73895a
        R.push(0x4); // 73895a: push 4
        pc = 41; continue; // 73895c: jmp 0x738982
      case 36: // 73895e
        R.sub(((R.edi >>> 0) & 0xffff), 0x2ee, 16); // 73895e: cmp di, 0x2ee
        if (R.cLE) { pc = 40; continue; } // 738963: jle 0x738980
        pc = 37; continue;
      case 37: // 738965
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 738965: cmp esi, ebp
        if (R.zf) { pc = 40; continue; } // 738967: je 0x738980
        pc = 38; continue;
      case 38: // 738969
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738969: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73896b: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73896d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 738970: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x186a, 16); // 738973: cmp word ptr [eax + ecx + 6], 0x186a
        if (R.cLE) { pc = 40; continue; } // 73897a: jle 0x738980
        pc = 39; continue;
      case 39: // 73897c
        R.push(0x2); // 73897c: push 2
        pc = 41; continue; // 73897e: jmp 0x738982
      case 40: // 738980
        R.push(0x3); // 738980: push 3
        pc = 41; continue;
      default: return pc;
    }
  }
}
function f_7386f0_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 41: // 738982
        R.push(0x5); // 738982: push 5
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 738984: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738988: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 73898d: mov edx, dword ptr [esi + 0xcf]
        R.push((R.ebx >>> 0)); // 738993: push ebx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 738994: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 738998: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 73899a: push eax
        R.push(0x6); // 73899b: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 73899d: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7389a2: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7389a8: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7389ab: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7389af: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7389b2: push eax
        R.push(0x7); // 7389b3: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7389b5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7389ba: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7389c0: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7389c3: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7389c7: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7389ca: push eax
        R.push(0x8); // 7389cb: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7389cd: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7389d2: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 7389d8: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7389db: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7389df: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7389e2: push eax
        R.push(0x9); // 7389e3: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7389e5: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 7389ea: mov edi, dword ptr [esp + 0x10c]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 7389f1: cmp edi, ebp
        if (R.zf) { pc = 47; continue; } // 7389f3: je 0x738a7b
        pc = 42; continue;
      default: return pc;
    }
  }
}
function f_7386f0_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 42: // 7389f9
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7389f9: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 7389fb: push ecx
        R.push(0xa); // 7389fc: push 0xa
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7389fe: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738a02: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 738a07: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 738a0a: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 738a0e: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 738a11: push eax
        R.push(0xb); // 738a12: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738a14: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 738a19: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 738a1c: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 738a1f: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 738a23: push edx
        R.push(0xc); // 738a24: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738a26: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 738a2b: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 738a2e: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 738a31: push ecx
        R.push(0xd); // 738a32: push 0xd
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738a34: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738a38: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 738a3d: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 738a43: push edx
        R.push((R.edi >>> 0)); // 738a44: push edi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 738a45: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738a4a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738a4d: test eax, eax
        if (R.zf) { pc = 44; continue; } // 738a4f: je 0x738a59
        pc = 43; continue;
      case 43: // 738a51
        R.push(0x6); // 738a51: push 6
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 738a53: mov bl, 0xf
        R.push(0xe); // 738a55: push 0xe
        pc = 48; continue; // 738a57: jmp 0x738a81
      case 44: // 738a59
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 738a59: mov eax, dword ptr [esi + 0xbf]
        R.push((R.eax >>> 0)); // 738a5f: push eax
        R.push((R.edi >>> 0)); // 738a60: push edi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 738a61: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738a66: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 738a69: mov bl, 0xf
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738a6b: test eax, eax
        if (R.zf) { pc = 46; continue; } // 738a6d: je 0x738a75
        pc = 45; continue;
      case 45: // 738a6f
        R.push(0x7); // 738a6f: push 7
        R.push(0xe); // 738a71: push 0xe
        pc = 48; continue; // 738a73: jmp 0x738a81
      case 46: // 738a75
        R.push(0x8); // 738a75: push 8
        R.push(0xe); // 738a77: push 0xe
        pc = 48; continue; // 738a79: jmp 0x738a81
      case 47: // 738a7b
        R.push(0xffffffff); // 738a7b: push -1
        R.ebx = ((R.ebx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 738a7d: mov bl, 0xb
        R.push(0xa); // 738a7f: push 0xa
        pc = 48; continue;
      default: return pc;
    }
  }
}
function f_7386f0_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 48: // 738a81
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738a81: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738a85: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 738a8a: mov ecx, dword ptr [esi + 0xbf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738a90: mov al, bl
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 738a92: cmp ecx, ebp
        if (R.zf) { pc = 50; continue; } // 738a94: je 0x738aee
        pc = 49; continue;
      case 49: // 738a96
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 738a96: mov ecx, dword ptr [ecx]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738a98: inc bl
        R.push((R.ecx >>> 0)); // 738a9a: push ecx
        R.push((R.eax >>> 0)); // 738a9b: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738a9c: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738aa0: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 738aa5: mov edx, dword ptr [esi + 0xbf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738aab: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738aad: inc bl
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 738aaf: mov ecx, dword ptr [edx + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 738ab2: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 738ab5: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 738ab9: push edx
        R.push((R.eax >>> 0)); // 738aba: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738abb: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 738ac0: mov ecx, dword ptr [esi + 0xbf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738ac6: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738ac8: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 738aca: mov edx, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 738acd: mov ecx, dword ptr [edx + 0x33]
        R.push((R.ecx >>> 0)); // 738ad0: push ecx
        R.push((R.eax >>> 0)); // 738ad1: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738ad2: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738ad6: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 738adb: mov edx, dword ptr [esi + 0xbf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738ae1: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738ae3: inc bl
        R.ecx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 738ae5: mov ecx, dword ptr [edx + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 738ae8: mov edx, dword ptr [ecx + 0x33]
        R.push((R.edx >>> 0)); // 738aeb: push edx
        pc = 51; continue; // 738aec: jmp 0x738af2
      case 50: // 738aee
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738aee: inc bl
        R.push(0xffffffff); // 738af0: push -1
        pc = 51; continue;
      case 51: // 738af2
        R.push((R.eax >>> 0)); // 738af2: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738af3: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738af7: call 0x785790
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 738afc: cmp esi, ebp
        if (!R.zf) { pc = 53; continue; } // 738afe: jne 0x738b04
        pc = 52; continue;
      case 52: // 738b00
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 738b00: xor eax, eax
        pc = 54; continue; // 738b02: jmp 0x738b18
      default: return pc;
    }
  }
}
function f_7386f0_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 53: // 738b04
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738b04: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 738b06: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 738b09: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738b0c: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 738b11: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 738b13: mov ax, word ptr [edx + ecx + 6]
        pc = 54; continue;
      case 54: // 738b18
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738b18: movsx edx, ax
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738b1b: mov cl, bl
        R.push((R.edx >>> 0)); // 738b1d: push edx
        R.push((R.ecx >>> 0)); // 738b1e: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738b1f: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738b23: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738b25: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 738b2a: mov eax, dword ptr [esp + 0x11c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 738b31: cmp eax, ebp
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738b33: mov al, bl
        if (R.zf) { pc = 58; continue; } // 738b35: je 0x738b75
        pc = 55; continue;
      case 55: // 738b37
        R.push(0x1); // 738b37: push 1
        R.push((R.eax >>> 0)); // 738b39: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738b3a: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738b3e: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738b40: call 0x785790
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 738b45: cmp esi, ebp
        if (!R.zf) { pc = 57; continue; } // 738b47: jne 0x738b56
        pc = 56; continue;
      case 56: // 738b49
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 738b49: xor eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738b4b: mov cl, bl
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738b4d: movsx edx, ax
        R.push((R.edx >>> 0)); // 738b50: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738b51: inc bl
        R.push((R.ecx >>> 0)); // 738b53: push ecx
        pc = 59; continue; // 738b54: jmp 0x738b79
      case 57: // 738b56
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738b56: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 738b58: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 738b5b: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738b5e: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 738b63: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 738b65: mov ax, word ptr [edx + ecx + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738b6a: mov cl, bl
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738b6c: movsx edx, ax
        R.push((R.edx >>> 0)); // 738b6f: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738b70: inc bl
        R.push((R.ecx >>> 0)); // 738b72: push ecx
        pc = 59; continue; // 738b73: jmp 0x738b79
      case 58: // 738b75
        R.push((R.ebp >>> 0)); // 738b75: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738b76: inc bl
        R.push((R.eax >>> 0)); // 738b78: push eax
        pc = 59; continue;
      default: return pc;
    }
  }
}
function f_7386f0_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 59: // 738b79
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738b79: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738b7d: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738b82: test edi, edi
        if (R.zf) { pc = 66; continue; } // 738b84: je 0x738bb5
        pc = 60; continue;
      case 60: // 738b86
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 738b86: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738b89: test eax, eax
        if (R.zf) { pc = 66; continue; } // 738b8b: je 0x738bb5
        pc = 61; continue;
      case 61: // 738b8d
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 738b8d: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 738b93: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 738b94: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738b99: test eax, eax
        if (R.zf) { pc = 66; continue; } // 738b9b: je 0x738bb5
        pc = 62; continue;
      case 62: // 738b9d
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x19, 8); // 738b9d: cmp byte ptr [edi + 0x18], 0x19
        if (R.cLE) { pc = 66; continue; } // 738ba1: jle 0x738bb5
        pc = 63; continue;
      case 63: // 738ba3
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 738ba3: mov al, byte ptr [eax + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 738ba6: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 738ba8: cmp al, 0x20
        if (R.zf) { pc = 65; continue; } // 738baa: je 0x738bb0
        pc = 64; continue;
      case 64: // 738bac
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 738bac: cmp al, 0x10
        if (!R.zf) { pc = 66; continue; } // 738bae: jne 0x738bb5
        pc = 65; continue;
      case 65: // 738bb0
        R.ebp = (0x1) | 0; // 738bb0: mov ebp, 1
        pc = 66; continue;
      case 66: // 738bb5
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738bb5: mov al, bl
        R.push((R.ebp >>> 0)); // 738bb7: push ebp
        R.push((R.eax >>> 0)); // 738bb8: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738bb9: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738bbd: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738bbf: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738bc4: test edi, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 738bc6: mov byte ptr [esp + 0x13], 0
        if (R.zf) { pc = 73; continue; } // 738bcb: je 0x738c25
        pc = 67; continue;
      case 67: // 738bcd
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 738bcd: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738bd0: test eax, eax
        if (R.zf) { pc = 73; continue; } // 738bd2: je 0x738c25
        pc = 68; continue;
      default: return pc;
    }
  }
}
function f_7386f0_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 68: // 738bd4
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 738bd4: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 738bda: push eax
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 738bdb: call 0x7c1950
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 738be0: mov ecx, dword ptr [0xb74350]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 738be6: movsx eax, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 738be9: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 738bed: fild dword ptr [esp + 0x14]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 738bf1: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 738bf4: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 738bfa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 738bfc: test ah, 0x40
        if (!R.zf) { pc = 70; continue; } // 738bff: jne 0x738c09
        pc = 69; continue;
      case 69: // 738c01
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 738c01: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 738c04: fdiv qword ptr [ecx + 0x18]
        pc = 71; continue; // 738c07: jmp 0x738c0f
      case 70: // 738c09
        R.fpush(6.8); // 738c09: fld qword ptr [0x968998]
        pc = 71; continue;
      case 71: // 738c0f
        R.st[0] = R.st[0] * 5.0; // 738c0f: fmul qword ptr [0x9688a0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 738c15: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 738c17: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 738c19: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 738c1b: test ah, 0x41
        if (!R.zf) { pc = 73; continue; } // 738c1e: jne 0x738c25
        pc = 72; continue;
      case 72: // 738c20
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 738c20: mov byte ptr [esp + 0x13], 1
        pc = 73; continue;
      case 73: // 738c25
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 738c25: movsx ecx, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738c2a: mov al, bl
        R.push((R.ecx >>> 0)); // 738c2c: push ecx
        R.push((R.eax >>> 0)); // 738c2d: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738c2e: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738c32: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738c34: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 738c39: xor al, al
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738c3b: test edi, edi
        if (R.zf) { pc = 76; continue; } // 738c3d: je 0x738c47
        pc = 74; continue;
      case 74: // 738c3f
        R.sub(R.m.u8(((R.edi + 0x59) | 0) >>> 0), 0xe, 8); // 738c3f: cmp byte ptr [edi + 0x59], 0xe
        if (R.cLE) { pc = 76; continue; } // 738c43: jle 0x738c47
        pc = 75; continue;
      case 75: // 738c45
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 738c45: mov al, 1
        pc = 76; continue;
      default: return pc;
    }
  }
}
function f_7386f0_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 76: // 738c47
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 738c47: movsx edx, al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738c4a: mov cl, bl
        R.push((R.edx >>> 0)); // 738c4c: push edx
        R.push((R.ecx >>> 0)); // 738c4d: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738c4e: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738c52: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738c54: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 738c59: xor al, al
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738c5b: test edi, edi
        if (R.zf) { pc = 79; continue; } // 738c5d: je 0x738c67
        pc = 77; continue;
      case 77: // 738c5f
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0xe, 8); // 738c5f: cmp byte ptr [edi + 0x5b], 0xe
        if (R.cLE) { pc = 79; continue; } // 738c63: jle 0x738c67
        pc = 78; continue;
      case 78: // 738c65
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 738c65: mov al, 1
        pc = 79; continue;
      case 79: // 738c67
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 738c67: movsx eax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738c6a: mov cl, bl
        R.push((R.eax >>> 0)); // 738c6c: push eax
        R.push((R.ecx >>> 0)); // 738c6d: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738c6e: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738c72: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738c74: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738c79: test edi, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 738c7b: mov byte ptr [esp + 0x13], 0
        if (R.zf) { pc = 82; continue; } // 738c80: je 0x738ca0
        pc = 80; continue;
      case 80: // 738c82
        R.ecx = (R.m.u32(((R.edi + 0x42) | 0) >>> 0)) | 0; // 738c82: mov ecx, dword ptr [edi + 0x42]
        R.edx = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 738c85: mov edx, dword ptr [edi + 0x3e]
        R.push((R.ecx >>> 0)); // 738c88: push ecx
        R.push((R.edx >>> 0)); // 738c89: push edx
        R.ecx = (0xae2c90) | 0; // 738c8a: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 738c8f: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x5dc, 32); // 738c94: cmp eax, 0x5dc
        if (R.cLE) { pc = 82; continue; } // 738c99: jle 0x738ca0
        pc = 81; continue;
      case 81: // 738c9b
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 738c9b: mov byte ptr [esp + 0x13], 1
        pc = 82; continue;
      case 82: // 738ca0
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 738ca0: movsx ecx, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738ca5: mov al, bl
        R.push((R.ecx >>> 0)); // 738ca7: push ecx
        R.push((R.eax >>> 0)); // 738ca8: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738ca9: lea ecx, [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738cad: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738caf: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738cb4: test edi, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 738cb6: mov byte ptr [esp + 0x13], 0
        if (R.zf) { pc = 85; continue; } // 738cbb: je 0x738cdc
        pc = 83; continue;
      default: return pc;
    }
  }
}
function f_7386f0_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 83: // 738cbd
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 738cbd: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 738cc3: push 0
        R.push(0xffffffff); // 738cc5: push -1
        R.push(0x0); // 738cc7: push 0
        R.push((R.esi >>> 0)); // 738cc9: push esi
        R.push((R.edi >>> 0)); // 738cca: push edi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 738ccb: call 0x4d0c60
        R.sub((R.eax >>> 0), 0x44aa20, 32); // 738cd0: cmp eax, 0x44aa20
        if (R.cLE) { pc = 85; continue; } // 738cd5: jle 0x738cdc
        pc = 84; continue;
      case 84: // 738cd7
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 738cd7: mov byte ptr [esp + 0x13], 1
        pc = 85; continue;
      case 85: // 738cdc
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 738cdc: movsx edx, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738ce1: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738ce3: inc bl
        R.push((R.edx >>> 0)); // 738ce5: push edx
        R.push((R.eax >>> 0)); // 738ce6: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 738ce7: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 738ceb: mov byte ptr [esp + 0x1c], bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738cef: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 738cf4: xor al, al
        R.ebx = (R.pop()) | 0; // 738cf6: pop ebx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738cf7: test edi, edi
        if (R.zf) { pc = 89; continue; } // 738cf9: je 0x738d0c
        pc = 86; continue;
      case 86: // 738cfb
        R.edi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 738cfb: mov edi, dword ptr [edi + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 738cfe: test edi, edi
        if (R.zf) { pc = 89; continue; } // 738d00: je 0x738d0c
        pc = 87; continue;
      case 87: // 738d02
        R.sub(R.m.u16(((R.edi + 0x5) | 0) >>> 0), 0x8c, 16); // 738d02: cmp word ptr [edi + 5], 0x8c
        if (R.cLE) { pc = 89; continue; } // 738d08: jle 0x738d0c
        pc = 88; continue;
      case 88: // 738d0a
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 738d0a: mov al, 1
        pc = 89; continue;
      case 89: // 738d0c
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 738d0c: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 738d10: movsx eax, al
        R.push((R.eax >>> 0)); // 738d13: push eax
        R.push((R.ecx >>> 0)); // 738d14: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 738d15: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738d19: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 738d1e: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 738d24: lea edx, [esp + 0x14]
        R.push((R.esi >>> 0)); // 738d28: push esi
        R.push((R.edx >>> 0)); // 738d29: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 738d2a: call 0x7861e0
        pc = 90; continue;
      default: return pc;
    }
  }
}
function f_7386f0_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 90: // 738d2f
        R.ecx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 738d2f: mov ecx, dword ptr [esp + 0xf4]
        R.edi = (R.pop()) | 0; // 738d36: pop edi
        R.esi = (R.pop()) | 0; // 738d37: pop esi
        R.ebp = (R.pop()) | 0; // 738d38: pop ebp
        /* fs */ // 738d39: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 738d40: add esp, 0xf4
        R.rv = R.ret(6); return -1; // 738d46: ret 0x18
      default: return pc;
    }
  }
}
export function f_7386f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 91) throw new Error(`f_7386f0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7386f0_0(R, pc); break;
      case 1: np = f_7386f0_1(R, pc); break;
      case 2: np = f_7386f0_2(R, pc); break;
      case 3: np = f_7386f0_3(R, pc); break;
      case 4: np = f_7386f0_4(R, pc); break;
      case 5: np = f_7386f0_5(R, pc); break;
      case 6: np = f_7386f0_6(R, pc); break;
      case 7: np = f_7386f0_7(R, pc); break;
      case 8: np = f_7386f0_8(R, pc); break;
      case 9: np = f_7386f0_9(R, pc); break;
      case 10: np = f_7386f0_10(R, pc); break;
      case 11: np = f_7386f0_11(R, pc); break;
      case 12: np = f_7386f0_12(R, pc); break;
      case 13: np = f_7386f0_13(R, pc); break;
      default: throw new Error(`f_7386f0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7386f0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7386f0.shared = true;
