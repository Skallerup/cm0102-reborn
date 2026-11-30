// 0x736c00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 419840=3tc, 4cf5f0=2tc, 53d980=3, 544710=3, 547790=2, 5477d0=2, 547810=2, 547840=2, 547a10=3, 547af0=3, 62c400=1tc, 72bbf0=3c, 732c80=4tc, 736720=6cf, 738340=5c, 7386f0=6c, 743370=4c, 743a50=4c, 8674e0=1tc, 867560=1tc, 867700=2tc, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x736c00, 0x736c34, 0x736c63, 0x736c6a, 0x736c70, 0x736c77, 0x736c7a, 0x736c7d, 0x736c87, 0x736ca6, 0x736cb2, 0x736cb6, 0x736cc2, 0x736cdd, 0x736d3d, 0x736d49, 0x736d5d, 0x736d67, 0x736d6b, 0x736d78, 0x736d7f, 0x736d84, 0x736d89, 0x736d91, 0x736d93, 0x736dbb, 0x736dc0, 0x736dcd, 0x736def, 0x736dfd, 0x736e07, 0x736e16, 0x736e24, 0x736e25, 0x736e2a, 0x736e49, 0x736e73, 0x736e8e, 0x736eb5, 0x736ebf, 0x736ecb, 0x736edb, 0x736eea, 0x736ef9, 0x736f03, 0x736f22, 0x736f47, 0x736f5e, 0x736f80, 0x736f8d, 0x736f99, 0x736fbc, 0x736fce, 0x736fed, 0x737007, 0x737026, 0x73703f, 0x737056, 0x737071, 0x737073, 0x737074, 0x737079, 0x737084, 0x73708d, 0x737092, 0x7370b1, 0x7370b8, 0x7370c0, 0x7370d3, 0x7370de, 0x7370ee, 0x737107, 0x73712d, 0x737136, 0x737148, 0x73714d, 0x73715f, 0x737164, 0x73718b, 0x737194, 0x7371b2, 0x7371d0, 0x7371d4, 0x7371dd, 0x7371e1, 0x7371e6, 0x7371fd, 0x73720e, 0x737236, 0x73723e, 0x737247, 0x73724f, 0x737268, 0x737280, 0x73728e, 0x7372ac, 0x7372b1, 0x7372ba, 0x7372ca, 0x7372dc, 0x7372e1, 0x7372ff, 0x737306, 0x73730b, 0x737336, 0x73735e, 0x737367, 0x737388, 0x737391, 0x737399, 0x7373c3, 0x7373cd, 0x7373d2, 0x7373dc, 0x7373e5, 0x7373fa, 0x73740f, 0x737436, 0x73743a, 0x73743f, 0x737450, 0x737456, 0x737470, 0x737476, 0x737490, 0x7374a4, 0x7374a8, 0x7374b5, 0x7374bc, 0x7374c1, 0x7374ca, 0x7374d2, 0x7374f3, 0x737511, 0x737526, 0x737544, 0x73754b, 0x73754e, 0x737551, 0x737568, 0x737577, 0x73757e, 0x737581, 0x737584, 0x73759c, 0x7375b7, 0x7375d0, 0x7375d6, 0x7375db, 0x7375e1, 0x7375e6, 0x7375f7, 0x73761a, 0x737625, 0x73763d, 0x737645, 0x73765c, 0x737660, 0x737668, 0x737676, 0x737684, 0x737699, 0x73769f, 0x7376a5, 0x7376b2, 0x7376c3, 0x7376cb, 0x7376d3, 0x7376d8, 0x7376e1, 0x7376e5, 0x7376e7, 0x7376f2, 0x73771a, 0x737720, 0x737726, 0x737730, 0x73773c, 0x737752, 0x737768, 0x73777d, 0x737792, 0x7377a9, 0x7377b7, 0x7377cc, 0x7377e7, 0x7377ef, 0x73780f, 0x737824, 0x737833, 0x73784f, 0x73785b, 0x737867, 0x73787f, 0x737894, 0x73789a, 0x73789f, 0x7378a5, 0x7378aa, 0x7378c1, 0x7378da, 0x7378e6, 0x7378f2, 0x737907, 0x73791c, 0x737924, 0x73792d, 0x73793d, 0x737944, 0x737978, 0x737993, 0x7379a1, 0x7379b3, 0x7379c1, 0x7379d2, 0x7379da, 0x7379ea, 0x7379fa, 0x737a0f, 0x737a18, 0x737a37, 0x737a46, 0x737a5b, 0x737a70, 0x737a78, 0x737a8b, 0x737a97, 0x737ab4, 0x737ac0, 0x737ad2, 0x737ae4, 0x737afe, 0x737b06, 0x737b16, 0x737b26, 0x737b3b, 0x737b50, 0x737b54, 0x737b65, 0x737b6a, 0x737b76, 0x737b78, 0x737b88, 0x737b9a, 0x737bb4, 0x737bbc, 0x737bcc, 0x737bdc, 0x737bf1, 0x737c09, 0x737c21, 0x737c2f, 0x737c38, 0x737c40, 0x737c48, 0x737c55, 0x737c65, 0x737c6a, 0x737c7a, 0x737c7e, 0x737c84, 0x737c8b, 0x737c95, 0x737cab, 0x737cb7, 0x737ccc, 0x737cd2, 0x737ce3, 0x737ce6, 0x737cef, 0x737d00, 0x737d06, 0x737d0f, 0x737d20, 0x737d26, 0x737d33, 0x737d4d, 0x737d5b, 0x737d6f, 0x737d89, 0x737d9d, 0x737da3, 0x737dcb, 0x737de5, 0x737e02, 0x737e1e, 0x737e21, 0x737e35, 0x737e40, 0x737e47, 0x737e4a, 0x737e4d, 0x737e68, 0x737e7e, 0x737e92, 0x737eb5, 0x737ecf, 0x737ee9, 0x737ef6, 0x737f00, 0x737f1e, 0x737f3c, 0x737f4a, 0x737f6a, 0x737f7c, 0x737f8d, 0x737fbb, 0x737fd5, 0x737fe7, 0x738005, 0x738023, 0x73802c, 0x738053, 0x738065, 0x738079, 0x73809d, 0x7380b7, 0x7380d1, 0x7380de, 0x7380e8, 0x738106, 0x738124, 0x738132, 0x73814d, 0x738155, 0x738166, 0x73817a, 0x73818e, 0x7381ad, 0x7381bb, 0x7381c9, 0x7381d9, 0x7381eb, 0x7381f9, 0x738209, 0x738224, 0x73822c, 0x738242, 0x738258, 0x738276, 0x738284, 0x738292, 0x73829f, 0x7382ad, 0x7382b7, 0x7382c4, 0x7382d1, 0x7382d9, 0x7382ea, 0x7382fb, 0x738304, 0x738311, 0x73831a, 0x73832c]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 31, 31, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 34, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 41, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 43, 44, 44, 44, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45]);
function f_736c00_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 736c00
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 736c00: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 736c03: push ebx
        R.push((R.ebp >>> 0)); // 736c04: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 736c05: mov ebp, dword ptr [esp + 0x2c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 736c09: xor ebx, ebx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 736c0b: mov dword ptr [esp + 0xc], ecx
        R.push((R.esi >>> 0)); // 736c0f: push esi
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 736c10: mov ecx, dword ptr [0xb67a44]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 736c16: cmp ebp, ebx
        R.push((R.edi >>> 0)); // 736c18: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 736c19: mov byte ptr [esp + 0x13], 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 736c1e: mov dword ptr [esp + 0x20], ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 736c22: mov dword ptr [esp + 0x28], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3fd00000); // 736c26: mov dword ptr [esp + 0x2c], 0x3fd00000
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 736c2e: mov dword ptr [esp + 0x18], ebx
        if (R.zf) { pc = 7; continue; } // 736c32: je 0x736c7d
        pc = 1; continue;
      case 1: // 736c34
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 736c34: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 736c37: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 736c3a: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 736c3d: mov edx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx + 0xa) | 0)) | 0; // 736c3f: lea eax, [eax + edx + 0xa]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 736c43: mov dx, word ptr [esp + 0x48]
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 736c48: add word ptr [eax], dx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 736c4b: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 736c4e: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 736c50: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 736c53: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 736c56: lea ecx, [eax + ecx + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 736c5a: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 736c5d: cmp ax, 1
        if (!R.cL) { pc = 3; continue; } // 736c61: jge 0x736c6a
        pc = 2; continue;
      case 2: // 736c63
        R.eax = (0x1) | 0; // 736c63: mov eax, 1
        pc = 6; continue; // 736c68: jmp 0x736c7a
      case 3: // 736c6a
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 736c6a: cmp ax, 0x2710
        if (R.cLE) { pc = 5; continue; } // 736c6e: jle 0x736c77
        pc = 4; continue;
      case 4: // 736c70
        R.eax = (0x2710) | 0; // 736c70: mov eax, 0x2710
        pc = 6; continue; // 736c75: jmp 0x736c7a
      case 5: // 736c77
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736c77: movsx eax, ax
        pc = 6; continue;
      case 6: // 736c7a
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 736c7a: mov word ptr [ecx], ax
        pc = 7; continue;
      case 7: // 736c7d
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 736c7d: mov eax, dword ptr [ebp + 0xbf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 736c83: cmp eax, ebx
        if (R.zf) { pc = 9; continue; } // 736c85: je 0x736ca6
        pc = 8; continue;
      default: return pc;
    }
  }
}
function f_736c00_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 736c87
        R.edx = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 736c87: movsx edx, byte ptr [eax + 0x57]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 736c8b: sub edx, 0xa
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 736c8e: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 736c92: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.05; // 736c96: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 736c9c: fadd qword ptr [0x967890]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 736ca2: fstp qword ptr [esp + 0x28]
        pc = 9; continue;
      case 9: // 736ca6
        R.eax = (0x13) | 0; // 736ca6: mov eax, 0x13
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 736cab: cmp word ptr [esp + 0x38], ax
        if (!R.zf) { pc = 11; continue; } // 736cb0: jne 0x736cb6
        pc = 10; continue;
      case 10: // 736cb2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 736cb2: mov dword ptr [esp + 0x18], eax
        pc = 11; continue;
      case 11: // 736cb6
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 736cb6: mov esi, dword ptr [esp + 0x4c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 736cba: cmp esi, ebx
        if (R.zf) { pc = 66; continue; } // 736cbc: je 0x7370b8
        pc = 12; continue;
      case 12: // 736cc2
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 736cc2: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 736cc8: push ebp
        R.push((R.esi >>> 0)); // 736cc9: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 736cca: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 736ccf: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 736cd1: cmp edi, ebx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 736cd3: mov dword ptr [esp + 0x4c], edi
        if (R.zf) { pc = 353; continue; } // 736cd7: je 0x73832c
        pc = 13; continue;
      default: return pc;
    }
  }
}
function f_736c00_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 13: // 736cdd
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 736cdd: mov eax, dword ptr [esp + 0x40]
        R.ebx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 736ce1: mov ebx, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 736ce5: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 736ce9: push eax
        R.push((R.ebx >>> 0)); // 736cea: push ebx
        R.push((R.ecx >>> 0)); // 736ceb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 736cec: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 736cf0: push edi
        R.push((R.ebp >>> 0)); // 736cf1: push ebp
        R.push((R.esi >>> 0)); // 736cf2: push esi
        R.call(0x736720, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 736cf3: call 0x736720
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 736cf8: movsx edx, byte ptr [esi + 0x5a]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 736cfc: fstp dword ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 736d00: movsx eax, byte ptr [edi + 0x44]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 736d04: sub edx, 0xa
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 736d07: mov ecx, dword ptr [ebp + 0xcf]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 736d0d: mov dword ptr [esp + 0x48], edx
        R.push((R.esi >>> 0)); // 736d11: push esi
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 736d12: fild dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 736d16: mov dword ptr [esp + 0x4c], eax
        R.push((R.ecx >>> 0)); // 736d1a: push ecx
        R.st[0] = R.st[0] * 0.06666667014360428; // 736d1b: fmul dword ptr [0x96d888]
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 736d21: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.006666666828095913; // 736d25: fmul dword ptr [0x96d884]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 736d2b: faddp st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 736d2d: fstp dword ptr [esp + 0x4c]
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 736d31: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736d36: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736d39: test eax, eax
        if (R.zf) { pc = 15; continue; } // 736d3b: je 0x736d49
        pc = 14; continue;
      case 14: // 736d3d
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 736d3d: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] - 1.0; // 736d41: fsub dword ptr [0x968e70]
        pc = 17; continue; // 736d47: jmp 0x736d67
      case 15: // 736d49
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 736d49: mov edx, dword ptr [ebp + 0xcf]
        R.push((R.esi >>> 0)); // 736d4f: push esi
        R.push((R.edx >>> 0)); // 736d50: push edx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 736d51: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736d56: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736d59: test eax, eax
        if (R.zf) { pc = 18; continue; } // 736d5b: je 0x736d6b
        pc = 16; continue;
      case 16: // 736d5d
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 736d5d: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 1.0; // 736d61: fadd dword ptr [0x968e70]
        pc = 17; continue;
      case 17: // 736d67
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 736d67: fstp dword ptr [esp + 0x44]
        pc = 18; continue;
      case 18: // 736d6b
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 736d6b: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 736d6f: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 736d71: mov edx, dword ptr [eax + 8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 736d74: test edx, edx
        if (R.cLE) { pc = 26; continue; } // 736d76: jle 0x736dc0
        pc = 19; continue;
      default: return pc;
    }
  }
}
function f_736c00_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 19: // 736d78
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 736d78: mov eax, dword ptr [eax]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 736d7a: mov edi, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 736d7c: add eax, 0x10
        pc = 20; continue;
      case 20: // 736d7f
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 736d7f: cmp dword ptr [eax - 8], edi
        if (!R.zf) { pc = 22; continue; } // 736d82: jne 0x736d89
        pc = 21; continue;
      case 21: // 736d84
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2, 8); // 736d84: cmp byte ptr [eax], 2
        if (R.zf) { pc = 24; continue; } // 736d87: je 0x736d93
        pc = 22; continue;
      case 22: // 736d89
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 736d89: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 736d8a: add eax, 0x17
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 736d8d: cmp ecx, edx
        if (R.cL) { pc = 20; continue; } // 736d8f: jl 0x736d7f
        pc = 23; continue;
      case 23: // 736d91
        pc = 26; continue; // 736d91: jmp 0x736dc0
      case 24: // 736d93
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 736d93: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] - 1.0; // 736d97: fsub dword ptr [0x968e70]
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736d9d: movsx ecx, byte ptr [esi + 0x5d]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 736da1: fstp dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 736da5: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736da6: call 0x90cfc0
        R.push(0x6); // 736dab: push 6
        R.edi = ((R.eax >>> 0)) | 0; // 736dad: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736daf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736db4: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736db7: cmp edi, eax
        if (!R.cL) { pc = 26; continue; } // 736db9: jge 0x736dc0
        pc = 25; continue;
      case 25: // 736dbb
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 736dbb: mov byte ptr [esp + 0x13], 0
        pc = 26; continue;
      case 26: // 736dc0
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736dc0: mov eax, dword ptr [esp + 0x3c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 736dc4: test ah, 4
        if (R.zf) { pc = 62; continue; } // 736dc7: je 0x737084
        pc = 27; continue;
      case 27: // 736dcd
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 736dcd: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x44) | 0)); // 736dd1: fsub dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 225.0; // 736dd5: fmul dword ptr [0x96d2d8]
        R.ftol(); // 736ddb: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 736de0: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736de2: mov eax, dword ptr [esp + 0x3c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 736de6: test ah, 1
        if (R.zf) { pc = 38; continue; } // 736de9: je 0x736eb5
        pc = 28; continue;
      default: return pc;
    }
  }
}
function f_736c00_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 28: // 736def
        R.push((R.ebp >>> 0)); // 736def: push ebp
        R.push((R.esi >>> 0)); // 736df0: push esi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 736df1: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736df6: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736df9: test eax, eax
        if (R.zf) { pc = 30; continue; } // 736dfb: je 0x736e07
        pc = 29; continue;
      case 29: // 736dfd
        R.edx = (((R.edi + 0x3e8) | 0)) | 0; // 736dfd: lea edx, [edi + 0x3e8]
        R.push((R.ebx >>> 0)); // 736e03: push ebx
        R.push((R.edx >>> 0)); // 736e04: push edx
        pc = 33; continue; // 736e05: jmp 0x736e25
      case 30: // 736e07
        R.push((R.ebp >>> 0)); // 736e07: push ebp
        R.push((R.esi >>> 0)); // 736e08: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 736e09: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736e0e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736e11: test eax, eax
        R.push((R.ebx >>> 0)); // 736e13: push ebx
        if (R.zf) { pc = 32; continue; } // 736e14: je 0x736e24
        pc = 31; continue;
      case 31: // 736e16
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736e16: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (((R.edi + -0x3e8) | 0)) | 0; // 736e1a: lea ecx, [edi - 0x3e8]
        R.push((R.ecx >>> 0)); // 736e20: push ecx
        R.push((R.edx >>> 0)); // 736e21: push edx
        pc = 34; continue; // 736e22: jmp 0x736e2a
      case 32: // 736e24
        R.push((R.edi >>> 0)); // 736e24: push edi
        pc = 33; continue;
      case 33: // 736e25
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 736e25: mov eax, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 736e29: push eax
        pc = 34; continue;
      case 34: // 736e2a
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 736e2a: mov ecx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 736e2e: push esi
        R.push((R.ebp >>> 0)); // 736e2f: push ebp
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 736e30: call 0x738340
        R.ecx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 736e35: mov ecx, dword ptr [ebp + 0xbf]
        R.push((R.ecx >>> 0)); // 736e3b: push ecx
        R.push((R.esi >>> 0)); // 736e3c: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 736e3d: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736e42: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736e45: test eax, eax
        if (R.zf) { pc = 36; continue; } // 736e47: je 0x736e73
        pc = 35; continue;
      default: return pc;
    }
  }
}
function f_736c00_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 35: // 736e49
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 736e49: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1000.0; // 736e4d: fmul qword ptr [0x968908]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736e53: movsx edx, di
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 736e56: mov dword ptr [esp + 0x48], edx
        R.push(0x0); // 736e5a: push 0
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 736e5c: fild dword ptr [esp + 0x4c]
        R.push((R.ebx >>> 0)); // 736e60: push ebx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 736e61: faddp st(1)
        R.ftol(); // 736e63: call 0x945640
        R.push((R.eax >>> 0)); // 736e68: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 736e69: mov eax, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 736e6d: push eax
        pc = 61; continue; // 736e6e: jmp 0x737079
      case 36: // 736e73
        R.ecx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 736e73: mov ecx, dword ptr [ebp + 0xbf]
        R.push((R.ecx >>> 0)); // 736e79: push ecx
        R.push((R.esi >>> 0)); // 736e7a: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 736e7b: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736e80: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736e83: test eax, eax
        R.push(0x0); // 736e85: push 0
        R.push((R.ebx >>> 0)); // 736e87: push ebx
        if (R.zf) { pc = 59; continue; } // 736e88: je 0x737073
        pc = 37; continue;
      case 37: // 736e8e
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736e8e: movsx edx, di
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 736e91: mov dword ptr [esp + 0x50], edx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 736e95: fild dword ptr [esp + 0x50]
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 736e99: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 1000.0; // 736e9d: fmul qword ptr [0x968908]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 736ea3: fsubp st(1)
        R.ftol(); // 736ea5: call 0x945640
        R.push((R.eax >>> 0)); // 736eaa: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 736eab: mov eax, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 736eaf: push eax
        pc = 61; continue; // 736eb0: jmp 0x737079
      case 38: // 736eb5
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 736eb5: test al, 0x80
        R.push((R.ebp >>> 0)); // 736eb7: push ebp
        R.push((R.esi >>> 0)); // 736eb8: push esi
        if (R.zf) { pc = 49; continue; } // 736eb9: je 0x736f8d
        pc = 39; continue;
      case 39: // 736ebf
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 736ebf: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736ec4: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736ec7: test eax, eax
        if (R.zf) { pc = 41; continue; } // 736ec9: je 0x736edb
        pc = 40; continue;
      case 40: // 736ecb
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 736ecb: mov eax, dword ptr [esp + 0x38]
        R.edx = (0xfffffc18) | 0; // 736ecf: mov edx, 0xfffffc18
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 736ed4: sub edx, edi
        R.push((R.ebx >>> 0)); // 736ed6: push ebx
        R.push((R.edx >>> 0)); // 736ed7: push edx
        R.push((R.eax >>> 0)); // 736ed8: push eax
        pc = 44; continue; // 736ed9: jmp 0x736f03
      default: return pc;
    }
  }
}
function f_736c00_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 41: // 736edb
        R.push((R.ebp >>> 0)); // 736edb: push ebp
        R.push((R.esi >>> 0)); // 736edc: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 736edd: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736ee2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736ee5: test eax, eax
        R.push((R.ebx >>> 0)); // 736ee7: push ebx
        if (R.zf) { pc = 43; continue; } // 736ee8: je 0x736ef9
        pc = 42; continue;
      case 42: // 736eea
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736eea: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (0x3e8) | 0; // 736eee: mov ecx, 0x3e8
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 736ef3: sub ecx, edi
        R.push((R.ecx >>> 0)); // 736ef5: push ecx
        R.push((R.edx >>> 0)); // 736ef6: push edx
        pc = 44; continue; // 736ef7: jmp 0x736f03
      case 43: // 736ef9
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736ef9: mov ecx, dword ptr [esp + 0x3c]
        R.eax = ((R.edi >>> 0)) | 0; // 736efd: mov eax, edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 736eff: neg eax
        R.push((R.eax >>> 0)); // 736f01: push eax
        R.push((R.ecx >>> 0)); // 736f02: push ecx
        pc = 44; continue;
      case 44: // 736f03
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 736f03: mov ecx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 736f07: push esi
        R.push((R.ebp >>> 0)); // 736f08: push ebp
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 736f09: call 0x738340
        R.edx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 736f0e: mov edx, dword ptr [ebp + 0xbf]
        R.push((R.edx >>> 0)); // 736f14: push edx
        R.push((R.esi >>> 0)); // 736f15: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 736f16: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736f1b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736f1e: test eax, eax
        if (R.zf) { pc = 46; continue; } // 736f20: je 0x736f47
        pc = 45; continue;
      case 45: // 736f22
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 736f22: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -1000.0; // 736f26: fmul qword ptr [0x96d7f8]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736f2c: movsx eax, di
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 736f2f: mov dword ptr [esp + 0x48], eax
        R.push(0x0); // 736f33: push 0
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 736f35: fild dword ptr [esp + 0x4c]
        R.push((R.ebx >>> 0)); // 736f39: push ebx
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 736f3a: fsubp st(1)
        R.ftol(); // 736f3c: call 0x945640
        R.push((R.eax >>> 0)); // 736f41: push eax
        pc = 60; continue; // 736f42: jmp 0x737074
      case 46: // 736f47
        R.edx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 736f47: mov edx, dword ptr [ebp + 0xbf]
        R.push((R.edx >>> 0)); // 736f4d: push edx
        R.push((R.esi >>> 0)); // 736f4e: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 736f4f: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736f54: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736f57: test eax, eax
        R.push(0x0); // 736f59: push 0
        R.push((R.ebx >>> 0)); // 736f5b: push ebx
        if (R.zf) { pc = 48; continue; } // 736f5c: je 0x736f80
        pc = 47; continue;
      default: return pc;
    }
  }
}
function f_736c00_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 47: // 736f5e
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 736f5e: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 1000.0; // 736f62: fmul qword ptr [0x968908]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736f68: movsx eax, di
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 736f6b: mov dword ptr [esp + 0x50], eax
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 736f6f: fild dword ptr [esp + 0x50]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 736f73: fsubp st(1)
        R.ftol(); // 736f75: call 0x945640
        R.push((R.eax >>> 0)); // 736f7a: push eax
        pc = 60; continue; // 736f7b: jmp 0x737074
      case 48: // 736f80
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 736f80: mov edx, dword ptr [esp + 0x40]
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 736f84: neg edi
        R.push((R.edi >>> 0)); // 736f86: push edi
        R.push((R.edx >>> 0)); // 736f87: push edx
        pc = 61; continue; // 736f88: jmp 0x737079
      case 49: // 736f8d
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 736f8d: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736f92: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736f95: test eax, eax
        if (R.zf) { pc = 51; continue; } // 736f97: je 0x736fbc
        pc = 50; continue;
      case 50: // 736f99
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736f99: movsx eax, di
        R.edx = R.eax < 0 ? -1 : 0; // 736f9c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 736f9d: sub eax, edx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 736f9f: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 736fa3: sar eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 736fa5: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 736fa6: mov edi, eax
        R.eax = (0xffffff38) | 0; // 736fa8: mov eax, 0xffffff38
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 736fad: xor edi, edx
        R.push((R.ebx >>> 0)); // 736faf: push ebx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 736fb0: sub edi, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 736fb2: sub eax, edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 736fb4: mov dword ptr [esp + 0x4c], edi
        R.push((R.eax >>> 0)); // 736fb8: push eax
        R.push((R.ecx >>> 0)); // 736fb9: push ecx
        pc = 54; continue; // 736fba: jmp 0x737007
      case 51: // 736fbc
        R.push((R.ebp >>> 0)); // 736fbc: push ebp
        R.push((R.esi >>> 0)); // 736fbd: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 736fbe: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736fc3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736fc6: test eax, eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 736fc8: movsx eax, di
        R.edx = R.eax < 0 ? -1 : 0; // 736fcb: cdq 
        if (R.zf) { pc = 53; continue; } // 736fcc: je 0x736fed
        pc = 52; continue;
      default: return pc;
    }
  }
}
function f_736c00_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 52: // 736fce
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 736fce: sub eax, edx
        R.push((R.ebx >>> 0)); // 736fd0: push ebx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 736fd1: sar eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 736fd3: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 736fd4: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736fd6: mov eax, dword ptr [esp + 0x3c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 736fda: xor edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 736fdc: sub edi, edx
        R.edx = (0xc8) | 0; // 736fde: mov edx, 0xc8
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 736fe3: sub edx, edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 736fe5: mov dword ptr [esp + 0x4c], edi
        R.push((R.edx >>> 0)); // 736fe9: push edx
        R.push((R.eax >>> 0)); // 736fea: push eax
        pc = 54; continue; // 736feb: jmp 0x737007
      case 53: // 736fed
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 736fed: sub eax, edx
        R.push((R.ebx >>> 0)); // 736fef: push ebx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 736ff0: sar eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 736ff2: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 736ff3: mov edi, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 736ff5: xor edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 736ff7: sub edi, edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 736ff9: mov edx, dword ptr [esp + 0x3c]
        R.ecx = ((R.edi >>> 0)) | 0; // 736ffd: mov ecx, edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 736fff: mov dword ptr [esp + 0x4c], edi
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 737003: neg ecx
        R.push((R.ecx >>> 0)); // 737005: push ecx
        R.push((R.edx >>> 0)); // 737006: push edx
        pc = 54; continue;
      case 54: // 737007
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 737007: mov ecx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 73700b: push esi
        R.push((R.ebp >>> 0)); // 73700c: push ebp
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73700d: call 0x738340
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 737012: mov eax, dword ptr [ebp + 0xbf]
        R.push((R.eax >>> 0)); // 737018: push eax
        R.push((R.esi >>> 0)); // 737019: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 73701a: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73701f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737022: test eax, eax
        if (R.zf) { pc = 56; continue; } // 737024: je 0x73703f
        pc = 55; continue;
      case 55: // 737026
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 737026: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -200.0; // 73702a: fmul qword ptr [0x96d828]
        R.push(0x0); // 737030: push 0
        R.push((R.ebx >>> 0)); // 737032: push ebx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x50) | 0) >>> 0); // 737033: fisub dword ptr [esp + 0x50]
        R.ftol(); // 737037: call 0x945640
        R.push((R.eax >>> 0)); // 73703c: push eax
        pc = 60; continue; // 73703d: jmp 0x737074
      default: return pc;
    }
  }
}
function f_736c00_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 56: // 73703f
        R.edx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 73703f: mov edx, dword ptr [ebp + 0xbf]
        R.push((R.edx >>> 0)); // 737045: push edx
        R.push((R.esi >>> 0)); // 737046: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 737047: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73704c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73704f: test eax, eax
        R.push(0x0); // 737051: push 0
        R.push((R.ebx >>> 0)); // 737053: push ebx
        if (R.zf) { pc = 58; continue; } // 737054: je 0x737071
        pc = 57; continue;
      case 57: // 737056
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 737056: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 200.0; // 73705a: fmul qword ptr [0x96a648]
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x50) | 0) >>> 0); // 737060: fisub dword ptr [esp + 0x50]
        R.ftol(); // 737064: call 0x945640
        R.push((R.eax >>> 0)); // 737069: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73706a: mov eax, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73706e: push eax
        pc = 61; continue; // 73706f: jmp 0x737079
      case 58: // 737071
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 737071: neg edi
        pc = 59; continue;
      case 59: // 737073
        R.push((R.edi >>> 0)); // 737073: push edi
        pc = 60; continue;
      case 60: // 737074
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 737074: mov ecx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 737078: push ecx
        pc = 61; continue;
      case 61: // 737079
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 737079: mov ecx, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 73707d: push esi
        R.push((R.ebp >>> 0)); // 73707e: push ebp
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73707f: call 0x7386f0
        pc = 62; continue;
      case 62: // 737084
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 737084: mov ecx, dword ptr [esp + 0x3c]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 737088: test cl, 0x80
        if (!R.zf) { pc = 66; continue; } // 73708b: jne 0x7370b8
        pc = 63; continue;
      case 63: // 73708d
        R.logic(((R.ecx >>> 8) & 0xff) & 0x1, 8); // 73708d: test ch, 1
        if (!R.zf) { pc = 66; continue; } // 737090: jne 0x7370b8
        pc = 64; continue;
      case 64: // 737092
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 737092: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 737096: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 1.0; // 73709a: fadd qword ptr [0x967890]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 7370a0: mov dword ptr [esp + 0x20], 1
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7370a8: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7370aa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7370ac: test ah, 1
        if (R.zf) { pc = 66; continue; } // 7370af: je 0x7370b8
        pc = 65; continue;
      case 65: // 7370b1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 7370b1: or cl, 0x80
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 7370b4: mov dword ptr [esp + 0x3c], ecx
        pc = 66; continue;
      default: return pc;
    }
  }
}
function f_736c00_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 66: // 7370b8
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 7370b8: mov dword ptr [esp + 0x24], 0
        pc = 67; continue;
      case 67: // 7370c0
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7370c0: mov edx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.ebp + R.edx * 4 + 0xd7) | 0) >>> 0)) | 0; // 7370c4: mov edi, dword ptr [ebp + edx*4 + 0xd7]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7370cb: test edi, edi
        if (R.zf) { pc = 352; continue; } // 7370cd: je 0x73831a
        pc = 68; continue;
      case 68: // 7370d3
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 7370d3: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7370d6: test eax, eax
        if (R.zf) { pc = 352; continue; } // 7370d8: je 0x73831a
        pc = 69; continue;
      case 69: // 7370de
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7370de: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7370e0: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7370e6: cmp eax, ecx
        if (!R.cL) { pc = 352; continue; } // 7370e8: jge 0x73831a
        pc = 70; continue;
      case 70: // 7370ee
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7370ee: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 7370f4: push ebp
        R.push((R.edi >>> 0)); // 7370f5: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 7370f6: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7370fb: test eax, eax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 7370fd: mov dword ptr [esp + 0x48], eax
        if (R.zf) { pc = 352; continue; } // 737101: je 0x73831a
        pc = 71; continue;
      case 71: // 737107
        R.ecx = ((R.eax >>> 0)) | 0; // 737107: mov ecx, eax
        R.edx = (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 737109: movsx edx, byte ptr [ecx + 0x3d]
        R.edx = (R.add((R.edx >>> 0), 0x96, 32)) | 0; // 73710d: add edx, 0x96
        R.push((R.edx >>> 0)); // 737113: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737114: call 0x90cfc0
        R.push(0x64); // 737119: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 73711b: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73711d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737122: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737125: cmp ebx, eax
        if (R.cL) { pc = 352; continue; } // 737127: jl 0x73831a
        pc = 72; continue;
      case 72: // 73712d
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73712d: mov ebx, dword ptr [esp + 0x3c]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 737131: test bl, 1
        if (R.zf) { pc = 74; continue; } // 737134: je 0x737148
        pc = 73; continue;
      case 73: // 737136
        R.push(0x1); // 737136: push 1
        R.push(0x5); // 737138: push 5
        R.push((R.edi >>> 0)); // 73713a: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 73713b: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737140: add esp, 0xc
        pc = 84; continue; // 737143: jmp 0x7371e1
      case 74: // 737148
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 737148: test bl, 2
        if (R.zf) { pc = 76; continue; } // 73714b: je 0x73715f
        pc = 75; continue;
      default: return pc;
    }
  }
}
function f_736c00_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 75: // 73714d
        R.push(0x1); // 73714d: push 1
        R.push(0xfffffffb); // 73714f: push -5
        R.push((R.edi >>> 0)); // 737151: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 737152: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737157: add esp, 0xc
        pc = 84; continue; // 73715a: jmp 0x7371e1
      case 76: // 73715f
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 73715f: test bl, 4
        if (R.zf) { pc = 78; continue; } // 737162: je 0x73718b
        pc = 77; continue;
      case 77: // 737164
        R.push(0x1); // 737164: push 1
        R.push(0x4); // 737166: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737168: call 0x90cfc0
        R.push(0x4); // 73716d: push 4
        R.ebx = ((R.eax >>> 0)) | 0; // 73716f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737171: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737176: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 737179: sub bl, al
        R.push((R.ebx >>> 0)); // 73717b: push ebx
        R.push((R.edi >>> 0)); // 73717c: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 73717d: call 0x544710
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 737182: mov ebx, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737186: add esp, 0xc
        pc = 84; continue; // 737189: jmp 0x7371e1
      case 78: // 73718b
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 73718b: test bl, 8
        if (R.zf) { pc = 99; continue; } // 73718e: je 0x7372dc
        pc = 79; continue;
      case 79: // 737194
        R.eax = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 737194: movsx eax, byte ptr [edi + 0x57]
        R.push((R.eax >>> 0)); // 737198: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737199: call 0x90cfc0
        R.push(0x14); // 73719e: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 7371a0: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7371a2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7371a7: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7371aa: cmp ebp, eax
        if (R.cLE) { pc = 95; continue; } // 7371ac: jle 0x7372ac
        pc = 80; continue;
      case 80: // 7371b2
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7371b2: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 7371b6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7371b7: call 0x90cfc0
        R.push(0x14); // 7371bc: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 7371be: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7371c0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7371c5: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7371c8: cmp ebp, eax
        if (!R.cL) { pc = 95; continue; } // 7371ca: jge 0x7372ac
        pc = 81; continue;
      case 81: // 7371d0
        R.push(0x1); // 7371d0: push 1
        R.push(0xfffffffb); // 7371d2: push -5
        pc = 82; continue;
      default: return pc;
    }
  }
}
function f_736c00_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 82: // 7371d4
        R.push((R.edi >>> 0)); // 7371d4: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 7371d5: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7371da: add esp, 0xc
        pc = 83; continue;
      case 83: // 7371dd
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7371dd: mov ebp, dword ptr [esp + 0x34]
        pc = 84; continue;
      case 84: // 7371e1
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 7371e1: test bl, 0x40
        if (R.zf) { pc = 88; continue; } // 7371e4: je 0x737236
        pc = 85; continue;
      case 85: // 7371e6
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7371e6: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7371e8: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7371ee: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7371f1: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7371f4: sub ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edx + 0xa) | 0) >>> 0), 0x32, 8); // 7371f6: cmp byte ptr [ecx + edx + 0xa], 0x32
        if (!R.cf) { pc = 88; continue; } // 7371fb: jae 0x737236
        pc = 86; continue;
      case 86: // 7371fd
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7371fd: movsx eax, byte ptr [edi + 0x5b]
        R.push((R.eax >>> 0)); // 737201: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737202: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737207: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73720a: test eax, eax
        if (!R.zf) { pc = 88; continue; } // 73720c: jne 0x737236
        pc = 87; continue;
      case 87: // 73720e
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 73720e: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737210: mov edx, dword ptr [0xae2d0c]
        R.push(0x14); // 737216: push 0x14
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 737218: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 73721b: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 73721e: sub ecx, eax
        R.ebx = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 737220: lea ebx, [ecx + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737224: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737229: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73722b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 73722e: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 737230: mov byte ptr [ebx], cl
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 737232: mov ebx, dword ptr [esp + 0x3c]
        pc = 88; continue;
      case 88: // 737236
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 737236: test esi, esi
        if (R.zf) { pc = 352; continue; } // 737238: je 0x73831a
        pc = 89; continue;
      case 89: // 73723e
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 73723e: test bl, 0x80
        if (R.zf) { pc = 251; continue; } // 737241: je 0x737c2f
        pc = 90; continue;
      case 90: // 737247
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 737247: cmp edi, esi
        if (!R.zf) { pc = 209; continue; } // 737249: jne 0x737978
        pc = 91; continue;
      default: return pc;
    }
  }
}
function f_736c00_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 91: // 73724f
        R.push(0x1); // 73724f: push 1
        R.push(0xfffffffb); // 737251: push -5
        R.push((R.esi >>> 0)); // 737253: push esi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 737254: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737259: add esp, 0xc
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x6, 16); // 73725c: cmp word ptr [esp + 0x38], 6
        if (!R.zf) { pc = 119; continue; } // 737262: jne 0x73743f
        pc = 92; continue;
      case 92: // 737268
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737268: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u8(((R.eax + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 73726b: movsx ecx, byte ptr [eax + 0x25]
        R.push((R.ecx >>> 0)); // 73726f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737270: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737275: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737278: test eax, eax
        if (!R.zf) { pc = 119; continue; } // 73727a: jne 0x73743f
        pc = 93; continue;
      case 93: // 737280
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737280: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737283: mov al, byte ptr [ecx + 0x25]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 737286: cmp al, 0xa
        if (R.cLE) { pc = 117; continue; } // 737288: jle 0x737436
        pc = 94; continue;
      case 94: // 73728e
        R.push(0x3); // 73728e: push 3
        R.edi = ((R.ecx >>> 0)) | 0; // 737290: mov edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737292: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 737297: or dl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73729a: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 73729d: sub dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73729f: mov al, byte ptr [edi + 0x25]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7372a2: add al, dl
        R.m.w8(((R.edi + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7372a4: mov byte ptr [edi + 0x25], al
        pc = 119; continue; // 7372a7: jmp 0x73743f
      case 95: // 7372ac
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7372ac: movsx edx, byte ptr [edi + 0x5b]
        R.push((R.edx >>> 0)); // 7372b0: push edx
        pc = 96; continue;
      case 96: // 7372b1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7372b1: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 7372b6: mov ebp, eax
        R.push(0x14); // 7372b8: push 0x14
        pc = 97; continue;
      case 97: // 7372ba
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7372ba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7372bf: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7372c2: cmp ebp, eax
        if (R.cLE) { pc = 83; continue; } // 7372c4: jle 0x7371dd
        pc = 98; continue;
      case 98: // 7372ca
        R.push(0x1); // 7372ca: push 1
        R.push(0x5); // 7372cc: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7372ce: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7372d3: add esp, 4
        R.push((R.eax >>> 0)); // 7372d6: push eax
        pc = 82; continue; // 7372d7: jmp 0x7371d4
      default: return pc;
    }
  }
}
function f_736c00_14(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 99: // 7372dc
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 7372dc: test bl, 0x10
        if (R.zf) { pc = 102; continue; } // 7372df: je 0x737306
        pc = 100; continue;
      case 100: // 7372e1
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7372e1: movsx eax, byte ptr [edi + 0x5b]
        R.push((R.eax >>> 0)); // 7372e5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7372e6: call 0x90cfc0
        R.push(0x14); // 7372eb: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 7372ed: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7372ef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7372f4: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7372f7: cmp ebp, eax
        if (R.cLE) { pc = 83; continue; } // 7372f9: jle 0x7371dd
        pc = 101; continue;
      case 101: // 7372ff
        R.ecx = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7372ff: movsx ecx, byte ptr [edi + 0x57]
        R.push((R.ecx >>> 0)); // 737303: push ecx
        pc = 96; continue; // 737304: jmp 0x7372b1
      case 102: // 737306
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 737306: test bl, 0x20
        if (R.zf) { pc = 107; continue; } // 737309: je 0x737388
        pc = 103; continue;
      case 103: // 73730b
        R.edx = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 73730b: movsx edx, byte ptr [edi + 0x57]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 73730f: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 737313: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x40) | 0)); // 737317: fadd dword ptr [esp + 0x40]
        R.ftol(); // 73731b: call 0x945640
        R.push((R.eax >>> 0)); // 737320: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737321: call 0x90cfc0
        R.push(0xa); // 737326: push 0xa
        R.ebp = ((R.eax >>> 0)) | 0; // 737328: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73732a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73732f: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 737332: cmp ebp, eax
        if (R.cLE) { pc = 106; continue; } // 737334: jle 0x737367
        pc = 104; continue;
      case 104: // 737336
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737336: movsx eax, byte ptr [edi + 0x5b]
        R.push((R.eax >>> 0)); // 73733a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73733b: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 737340: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 30.0; // 737344: fadd dword ptr [0x96d880]
        R.ebp = ((R.eax >>> 0)) | 0; // 73734a: mov ebp, eax
        R.ftol(); // 73734c: call 0x945640
        R.push((R.eax >>> 0)); // 737351: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737352: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737357: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 73735a: cmp ebp, eax
        if (!R.cL) { pc = 106; continue; } // 73735c: jge 0x737367
        pc = 105; continue;
      case 105: // 73735e
        R.push(0x1); // 73735e: push 1
        R.push(0xfffffff8); // 737360: push -8
        pc = 82; continue; // 737362: jmp 0x7371d4
      default: return pc;
    }
  }
}
function f_736c00_15(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 106: // 737367
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737367: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 73736b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73736c: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 737371: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 30.0; // 737375: fadd dword ptr [0x96d880]
        R.ebp = ((R.eax >>> 0)) | 0; // 73737b: mov ebp, eax
        R.ftol(); // 73737d: call 0x945640
        R.push((R.eax >>> 0)); // 737382: push eax
        pc = 97; continue; // 737383: jmp 0x7372ba
      case 107: // 737388
        R.logic(((R.ebx >>> 8) & 0xff) & 0x2, 8); // 737388: test bh, 2
        if (R.zf) { pc = 84; continue; } // 73738b: je 0x7371e1
        pc = 108; continue;
      case 108: // 737391
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 737391: cmp esi, edi
        if (R.zf) { pc = 84; continue; } // 737393: je 0x7371e1
        pc = 109; continue;
      case 109: // 737399
        R.push(0x1); // 737399: push 1
        R.push(0xfffffff8); // 73739b: push -8
        R.push((R.esi >>> 0)); // 73739d: push esi
        R.call(0x544710, { n: 0, thisEcx: false, calleeClean: false }); // 73739e: call 0x544710
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7373a3: mov al, byte ptr [esi + 0x5d]
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7373a6: mov dl, 3
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 7373a8: imul dl
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 7373aa: mov ecx, dword ptr [esp + 0x54]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 7373ae: sub al, 0x64
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7373b0: movsx ebp, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7373b3: mov cl, byte ptr [ecx + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7373b6: add esp, 0xc
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7373b9: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 7373bc: add edx, ebp
        R.sub((R.edx >>> 0), 0x64, 32); // 7373be: cmp edx, 0x64
        if (R.cLE) { pc = 111; continue; } // 7373c1: jle 0x7373cd
        pc = 110; continue;
      case 110: // 7373c3
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7373c3: mov eax, dword ptr [esp + 0x48]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x64); // 7373c7: mov byte ptr [eax + 0x44], 0x64
        pc = 114; continue; // 7373cb: jmp 0x7373e5
      case 111: // 7373cd
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 7373cd: cmp edx, -0x64
        if (!R.cL) { pc = 113; continue; } // 7373d0: jge 0x7373dc
        pc = 112; continue;
      case 112: // 7373d2
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7373d2: mov ecx, dword ptr [esp + 0x48]
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, 0x9c); // 7373d6: mov byte ptr [ecx + 0x44], 0x9c
        pc = 114; continue; // 7373da: jmp 0x7373e5
      case 113: // 7373dc
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7373dc: mov edx, dword ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7373e0: add cl, al
        R.m.w8(((R.edx + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7373e2: mov byte ptr [edx + 0x44], cl
        pc = 114; continue;
      default: return pc;
    }
  }
}
function f_736c00_16(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 114: // 7373e5
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7373e5: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 7373e9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7373ea: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7373ef: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7373f2: test eax, eax
        if (!R.zf) { pc = 83; continue; } // 7373f4: jne 0x7371dd
        pc = 115; continue;
      case 115: // 7373fa
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7373fa: movsx ecx, byte ptr [esi + 0x5d]
        R.push((R.ecx >>> 0)); // 7373fe: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7373ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737404: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737407: test eax, eax
        if (!R.zf) { pc = 83; continue; } // 737409: jne 0x7371dd
        pc = 116; continue;
      case 116: // 73740f
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73740f: mov ebp, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 737413: push eax
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 737414: mov edx, dword ptr [ebp + 0xcf]
        R.push((R.edx >>> 0)); // 73741a: push edx
        R.push((R.edi >>> 0)); // 73741b: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 73741c: call 0x547af0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 737421: mov ecx, dword ptr [esp + 0x54]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737425: add esp, 0xc
        R.push(0x0); // 737428: push 0
        R.push(0x8); // 73742a: push 8
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 73742c: call 0x867700
        pc = 84; continue; // 737431: jmp 0x7371e1
      case 117: // 737436
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 737436: cmp al, 4
        if (R.cLE) { pc = 119; continue; } // 737438: jle 0x73743f
        pc = 118; continue;
      case 118: // 73743a
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 73743a: dec al
        R.m.w8(((R.ecx + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 73743c: mov byte ptr [ecx + 0x25], al
        pc = 119; continue;
      case 119: // 73743f
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 73743f: movsx eax, byte ptr [esi + 0x5a]
        R.push((R.eax >>> 0)); // 737443: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737444: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737449: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73744c: test eax, eax
        if (!R.zf) { pc = 125; continue; } // 73744e: jne 0x7374a4
        pc = 120; continue;
      case 120: // 737450
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x18, 8); // 737450: cmp byte ptr [esi + 0x18], 0x18
        if (!R.cL) { pc = 123; continue; } // 737454: jge 0x737476
        pc = 121; continue;
      case 121: // 737456
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 737456: movsx ecx, byte ptr [esi + 0x5a]
        R.push((R.ecx >>> 0)); // 73745a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73745b: call 0x90cfc0
        R.push(0xf); // 737460: push 0xf
        R.edi = ((R.eax >>> 0)) | 0; // 737462: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737464: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737469: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73746c: cmp edi, eax
        if (R.cL) { pc = 124; continue; } // 73746e: jl 0x737490
        pc = 122; continue;
      default: return pc;
    }
  }
}
function f_736c00_17(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 122: // 737470
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x18, 8); // 737470: cmp byte ptr [esi + 0x18], 0x18
        if (R.cL) { pc = 125; continue; } // 737474: jl 0x7374a4
        pc = 123; continue;
      case 123: // 737476
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 737476: movsx edx, byte ptr [esi + 0x5a]
        R.push((R.edx >>> 0)); // 73747a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73747b: call 0x90cfc0
        R.push(0x6); // 737480: push 6
        R.edi = ((R.eax >>> 0)) | 0; // 737482: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737484: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737489: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73748c: cmp edi, eax
        if (!R.cL) { pc = 125; continue; } // 73748e: jge 0x7374a4
        pc = 124; continue;
      case 124: // 737490
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737490: mov ebx, dword ptr [esp + 0x4c]
        R.push(0x0); // 737494: push 0
        R.push(0x100000); // 737496: push 0x100000
        R.ecx = ((R.ebx >>> 0)) | 0; // 73749b: mov ecx, ebx
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 73749d: call 0x867700
        pc = 126; continue; // 7374a2: jmp 0x7374a8
      case 125: // 7374a4
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7374a4: mov ebx, dword ptr [esp + 0x4c]
        pc = 126; continue;
      case 126: // 7374a8
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7374a8: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7374ac: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7374ae: mov edx, dword ptr [eax + 8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7374b1: test edx, edx
        if (R.cLE) { pc = 131; continue; } // 7374b3: jle 0x7374d2
        pc = 127; continue;
      case 127: // 7374b5
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7374b5: mov eax, dword ptr [eax]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7374b7: mov edi, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 7374b9: add eax, 0x10
        pc = 128; continue;
      case 128: // 7374bc
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 7374bc: cmp dword ptr [eax - 8], edi
        if (!R.zf) { pc = 130; continue; } // 7374bf: jne 0x7374ca
        pc = 129; continue;
      case 129: // 7374c1
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2, 8); // 7374c1: cmp byte ptr [eax], 2
        if (R.zf) { pc = 144; continue; } // 7374c4: je 0x73759c
        pc = 130; continue;
      case 130: // 7374ca
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7374ca: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 7374cb: add eax, 0x17
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7374ce: cmp ecx, edx
        if (R.cL) { pc = 128; continue; } // 7374d0: jl 0x7374bc
        pc = 131; continue;
      default: return pc;
    }
  }
}
function f_736c00_18(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 131: // 7374d2
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7374d2: mov ecx, dword ptr [esi + 0x61]
        R.edx = (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 7374d5: movsx edx, byte ptr [ecx + 0x44]
        R.push((R.edx >>> 0)); // 7374d9: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7374da: call 0x90cfc0
        R.push(0x14); // 7374df: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 7374e1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7374e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7374e8: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7374eb: cmp edi, eax
        if (R.cLE) { pc = 144; continue; } // 7374ed: jle 0x73759c
        pc = 132; continue;
      case 132: // 7374f3
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7374f3: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 7374f7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7374f8: call 0x90cfc0
        R.push(0x14); // 7374fd: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 7374ff: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737501: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737506: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 737509: cmp edi, eax
        if (R.cLE) { pc = 144; continue; } // 73750b: jle 0x73759c
        pc = 133; continue;
      case 133: // 737511
        R.push(0x1e); // 737511: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737513: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737518: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73751b: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 73751e: movsx edx, byte ptr [ecx + 0x21]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 737522: cmp edx, eax
        if (!R.cL) { pc = 138; continue; } // 737524: jge 0x737551
        pc = 134; continue;
      case 134: // 737526
        R.push(0x5); // 737526: push 5
        R.edi = ((R.ecx >>> 0)) | 0; // 737528: mov edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73752a: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73752f: mov bl, byte ptr [edi + 0x21]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737532: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 737535: add bl, al
        R.m.w8(((R.edi + 0x21) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 737537: mov byte ptr [edi + 0x21], bl
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 73753a: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73753d: mov al, byte ptr [ecx + 0x21]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 737540: cmp al, 0x14
        if (R.cLE) { pc = 136; continue; } // 737542: jle 0x73754b
        pc = 135; continue;
      case 135: // 737544
        R.eax = (0x14) | 0; // 737544: mov eax, 0x14
        pc = 137; continue; // 737549: jmp 0x73754e
      case 136: // 73754b
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73754b: movsx eax, al
        pc = 137; continue;
      case 137: // 73754e
        R.m.w8(((R.ecx + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 73754e: mov byte ptr [ecx + 0x21], al
        pc = 138; continue;
      default: return pc;
    }
  }
}
function f_736c00_19(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 138: // 737551
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737551: mov edi, dword ptr [esi + 0x61]
        R.push(0x1e); // 737554: push 0x1e
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737556: mov bl, byte ptr [edi + 0x44]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737559: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73755e: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737561: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 737564: cmp ecx, eax
        if (!R.cL) { pc = 143; continue; } // 737566: jge 0x737584
        pc = 139; continue;
      case 139: // 737568
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 737568: inc bl
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 73756a: mov byte ptr [edi + 0x44], bl
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 73756d: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737570: mov al, byte ptr [ecx + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 737573: cmp al, 0x14
        if (R.cLE) { pc = 141; continue; } // 737575: jle 0x73757e
        pc = 140; continue;
      case 140: // 737577
        R.eax = (0x14) | 0; // 737577: mov eax, 0x14
        pc = 142; continue; // 73757c: jmp 0x737581
      case 141: // 73757e
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73757e: movsx eax, al
        pc = 142; continue;
      case 142: // 737581
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 737581: mov byte ptr [ecx + 0x44], al
        pc = 143; continue;
      case 143: // 737584
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 737584: mov eax, dword ptr [esi]
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737586: mov ebx, dword ptr [esp + 0x4c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 73758a: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 73758d: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 737590: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737592: mov eax, dword ptr [0xae2d0c]
        R.m.w8(((R.edx + R.eax + 0xa) | 0) >>> 0, 0x0); // 737597: mov byte ptr [edx + eax + 0xa], 0
        pc = 144; continue;
      case 144: // 73759c
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 73759c: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 7375a0: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 0.5; // 7375a4: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7375aa: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7375ac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7375ae: test ah, 1
        if (R.zf) { pc = 184; continue; } // 7375b1: je 0x7377cc
        pc = 145; continue;
      case 145: // 7375b7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7375b7: mov al, byte ptr [esi + 0x5d]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7375ba: mov cl, 3
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 7375bc: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7375be: mov cl, byte ptr [ebx + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 7375c1: sub al, 0x64
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7375c3: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7375c6: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 7375c9: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 7375cb: cmp edx, 0x64
        if (R.cLE) { pc = 147; continue; } // 7375ce: jle 0x7375d6
        pc = 146; continue;
      case 146: // 7375d0
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, 0x64); // 7375d0: mov byte ptr [ebx + 0x44], 0x64
        pc = 150; continue; // 7375d4: jmp 0x7375e6
      default: return pc;
    }
  }
}
function f_736c00_20(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 147: // 7375d6
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 7375d6: cmp edx, -0x64
        if (!R.cL) { pc = 149; continue; } // 7375d9: jge 0x7375e1
        pc = 148; continue;
      case 148: // 7375db
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, 0x9c); // 7375db: mov byte ptr [ebx + 0x44], 0x9c
        pc = 150; continue; // 7375df: jmp 0x7375e6
      case 149: // 7375e1
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7375e1: add al, cl
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7375e3: mov byte ptr [ebx + 0x44], al
        pc = 150; continue;
      case 150: // 7375e6
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7375e6: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 7375ea: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7375eb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7375f0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7375f3: test eax, eax
        if (!R.zf) { pc = 152; continue; } // 7375f5: jne 0x73761a
        pc = 151; continue;
      case 151: // 7375f7
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7375f7: mov ecx, dword ptr [ebp + 0xcf]
        R.push(0x1); // 7375fd: push 1
        R.push((R.ecx >>> 0)); // 7375ff: push ecx
        R.push((R.esi >>> 0)); // 737600: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 737601: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737606: add esp, 0xc
        R.ecx = ((R.ebx >>> 0)) | 0; // 737609: mov ecx, ebx
        R.push(0x0); // 73760b: push 0
        R.push(0x8); // 73760d: push 8
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 73760f: call 0x867700
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 737614: mov edi, dword ptr [esp + 0x38]
        pc = 160; continue; // 737618: jmp 0x737684
      case 152: // 73761a
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 73761a: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.edx + 0x45) | 0) >>> 0)) | 0; // 73761e: mov eax, dword ptr [edx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737621: test eax, eax
        if (!R.zf) { pc = 156; continue; } // 737623: jne 0x73765c
        pc = 153; continue;
      case 153: // 737625
        R.push(0x1e); // 737625: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737627: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 73762c: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 73762f: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737632: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 737635: movsx edx, byte ptr [ecx + 0x45]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 737639: cmp edx, eax
        if (R.cLE) { pc = 156; continue; } // 73763b: jle 0x73765c
        pc = 154; continue;
      case 154: // 73763d
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 73763d: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737641: test eax, eax
        if (!R.zf) { pc = 156; continue; } // 737643: jne 0x73765c
        pc = 155; continue;
      default: return pc;
    }
  }
}
function f_736c00_21(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 155: // 737645
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 737645: mov edi, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 737649: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73764d: movsx eax, di
        R.push(0x2); // 737650: push 2
        R.push((R.eax >>> 0)); // 737652: push eax
        R.push((R.ebp >>> 0)); // 737653: push ebp
        R.push((R.esi >>> 0)); // 737654: push esi
        R.call(0x743a50, { n: 4, thisEcx: false, calleeClean: true }); // 737655: call 0x743a50
        pc = 157; continue; // 73765a: jmp 0x737660
      case 156: // 73765c
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73765c: mov edi, dword ptr [esp + 0x38]
        pc = 157; continue;
      case 157: // 737660
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 737660: cmp word ptr [esp + 0x18], 0
        if (R.zf) { pc = 159; continue; } // 737666: je 0x737676
        pc = 158; continue;
      case 158: // 737668
        R.push(0x80); // 737668: push 0x80
        R.ecx = ((R.ebx >>> 0)) | 0; // 73766d: mov ecx, ebx
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 73766f: call 0x867560
        pc = 160; continue; // 737674: jmp 0x737684
      case 159: // 737676
        R.push(0x0); // 737676: push 0
        R.push(0x80000); // 737678: push 0x80000
        R.ecx = ((R.ebx >>> 0)) | 0; // 73767d: mov ecx, ebx
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 73767f: call 0x867700
        pc = 160; continue;
      case 160: // 737684
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 737684: movsx ecx, byte ptr [esi + 0x5d]
        R.push((R.ecx >>> 0)); // 737688: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737689: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73768e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737691: test eax, eax
        if (!R.zf) { pc = 173; continue; } // 737693: jne 0x73771a
        pc = 161; continue;
      case 161: // 737699
        R.sub(((R.edi >>> 0) & 0xffff), 0x1e, 16); // 737699: cmp di, 0x1e
        if (R.zf) { pc = 163; continue; } // 73769d: je 0x7376a5
        pc = 162; continue;
      case 162: // 73769f
        R.sub(((R.edi >>> 0) & 0xffff), 0x20, 16); // 73769f: cmp di, 0x20
        if (!R.zf) { pc = 165; continue; } // 7376a3: jne 0x7376c3
        pc = 163; continue;
      case 163: // 7376a5
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7376a5: mov edx, dword ptr [esp + 0x48]
        R.logic(R.m.u32(((R.edx + 0x45) | 0) >>> 0) & 0x40000, 32); // 7376a9: test dword ptr [edx + 0x45], 0x40000
        if (!R.zf) { pc = 168; continue; } // 7376b0: jne 0x7376d8
        pc = 164; continue;
      case 164: // 7376b2
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7376b2: movsx eax, byte ptr [esi + 0x5a]
        R.push((R.eax >>> 0)); // 7376b6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7376b7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7376bc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7376bf: test eax, eax
        if (R.zf) { pc = 168; continue; } // 7376c1: je 0x7376d8
        pc = 165; continue;
      default: return pc;
    }
  }
}
function f_736c00_22(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 165: // 7376c3
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 7376c3: cmp word ptr [esp + 0x18], 0
        if (!R.zf) { pc = 172; continue; } // 7376c9: jne 0x7376f2
        pc = 166; continue;
      case 166: // 7376cb
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7376cb: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7376cf: test eax, eax
        if (!R.zf) { pc = 172; continue; } // 7376d1: jne 0x7376f2
        pc = 167; continue;
      case 167: // 7376d3
        R.push((R.edi >>> 0)); // 7376d3: push edi
        R.push(0x0); // 7376d4: push 0
        pc = 171; continue; // 7376d6: jmp 0x7376e7
      case 168: // 7376d8
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7376d8: mov eax, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 7376dc: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7376dd: test eax, eax
        if (R.zf) { pc = 170; continue; } // 7376df: je 0x7376e5
        pc = 169; continue;
      case 169: // 7376e1
        R.push(0x3); // 7376e1: push 3
        pc = 171; continue; // 7376e3: jmp 0x7376e7
      case 170: // 7376e5
        R.push(0x2); // 7376e5: push 2
        pc = 171; continue;
      case 171: // 7376e7
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7376e7: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 7376eb: push ebp
        R.push((R.esi >>> 0)); // 7376ec: push esi
        R.call(0x743370, { n: 4, thisEcx: false, calleeClean: true }); // 7376ed: call 0x743370
        pc = 172; continue;
      case 172: // 7376f2
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7376f2: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7376f4: mov edx, dword ptr [0xae2d0c]
        R.push(0xf); // 7376fa: push 0xf
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7376fc: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7376ff: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 737702: sub ecx, eax
        R.edi = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 737704: lea edi, [ecx + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737708: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73770d: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73770f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 737712: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 737714: mov byte ptr [edi], cl
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 737716: mov edi, dword ptr [esp + 0x38]
        pc = 173; continue;
      case 173: // 73771a
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 73771a: cmp di, 1
        if (R.zf) { pc = 176; continue; } // 73771e: je 0x737730
        pc = 174; continue;
      case 174: // 737720
        R.sub(((R.edi >>> 0) & 0xffff), 0x1e, 16); // 737720: cmp di, 0x1e
        if (R.zf) { pc = 176; continue; } // 737724: je 0x737730
        pc = 175; continue;
      case 175: // 737726
        R.sub(((R.edi >>> 0) & 0xffff), 0x3, 16); // 737726: cmp di, 3
        if (!R.zf) { pc = 352; continue; } // 73772a: jne 0x73831a
        pc = 176; continue;
      default: return pc;
    }
  }
}
function f_736c00_23(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 176: // 737730
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 737730: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737734: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737736: jne 0x73831a
        pc = 177; continue;
      case 177: // 73773c
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 73773c: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 737742: push 0
        R.push((R.esi >>> 0)); // 737744: push esi
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 737745: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 73774a: test al, al
        if (!R.zf) { pc = 352; continue; } // 73774c: jne 0x73831a
        pc = 178; continue;
      case 178: // 737752
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 737752: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 737758: push 0
        R.push((R.esi >>> 0)); // 73775a: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 73775b: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737760: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737762: jne 0x73831a
        pc = 179; continue;
      case 179: // 737768
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737768: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 73776c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73776d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737772: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737775: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737777: jne 0x73831a
        pc = 180; continue;
      case 180: // 73777d
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 73777d: movsx ecx, byte ptr [esi + 0x5a]
        R.push((R.ecx >>> 0)); // 737781: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737782: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737787: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73778a: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 73778c: jne 0x73831a
        pc = 181; continue;
      case 181: // 737792
        R.edx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 737792: mov edx, dword ptr [ebp + 0x53]
        R.push(0x1); // 737795: push 1
        R.push((R.edx >>> 0)); // 737797: push edx
        R.push((R.esi >>> 0)); // 737798: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 737799: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73779e: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7377a1: test eax, eax
        if (R.zf) { pc = 352; continue; } // 7377a3: je 0x73831a
        pc = 182; continue;
      case 182: // 7377a9
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7377a9: mov eax, dword ptr [esp + 0x48]
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0xce, 8); // 7377ad: cmp byte ptr [eax + 0x44], 0xce
        if (!R.cL) { pc = 352; continue; } // 7377b1: jge 0x73831a
        pc = 183; continue;
      case 183: // 7377b7
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 7377b7: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 7377bd: push 0
        R.push(0x0); // 7377bf: push 0
        R.push((R.esi >>> 0)); // 7377c1: push esi
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 7377c2: call 0x419840
        pc = 352; continue; // 7377c7: jmp 0x73831a
      default: return pc;
    }
  }
}
function f_736c00_24(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 184: // 7377cc
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 7377cc: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 7377d0: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] - 0.5; // 7377d4: fsub qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7377da: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7377dc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7377de: test ah, 0x41
        if (!R.zf) { pc = 193; continue; } // 7377e1: jne 0x73787f
        pc = 185; continue;
      case 185: // 7377e7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7377e7: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7377eb: test al, al
        if (R.zf) { pc = 188; continue; } // 7377ed: je 0x737824
        pc = 186; continue;
      case 186: // 7377ef
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7377ef: movsx ecx, byte ptr [esi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7377f3: movsx edx, byte ptr [esi + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7377f7: add ecx, edx
        R.push((R.ecx >>> 0)); // 7377f9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7377fa: call 0x90cfc0
        R.push(0x78); // 7377ff: push 0x78
        R.edi = ((R.eax >>> 0)) | 0; // 737801: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737803: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737808: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73780b: cmp edi, eax
        if (R.cLE) { pc = 188; continue; } // 73780d: jle 0x737824
        pc = 187; continue;
      case 187: // 73780f
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73780f: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 737813: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 737817: push eax
        R.push((R.ebp >>> 0)); // 737818: push ebp
        R.push((R.esi >>> 0)); // 737819: push esi
        R.call(0x72bbf0, { n: 3, thisEcx: false, calleeClean: true }); // 73781a: call 0x72bbf0
        pc = 352; continue; // 73781f: jmp 0x73831a
      case 188: // 737824
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 737824: mov ecx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.ecx + 0x45) | 0) >>> 0)) | 0; // 737828: mov eax, dword ptr [ecx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73782b: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 73782d: jne 0x73831a
        pc = 189; continue;
      case 189: // 737833
        R.push(0x28); // 737833: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737835: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 73783a: mov edx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 73783d: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737840: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 737843: movsx ecx, byte ptr [edx + 0x45]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 737847: cmp ecx, eax
        if (R.cLE) { pc = 352; continue; } // 737849: jle 0x73831a
        pc = 190; continue;
      case 190: // 73784f
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 73784f: cmp word ptr [esp + 0x18], 0
        if (!R.zf) { pc = 352; continue; } // 737855: jne 0x73831a
        pc = 191; continue;
      case 191: // 73785b
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 73785b: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73785f: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737861: jne 0x73831a
        pc = 192; continue;
      default: return pc;
    }
  }
}
function f_736c00_25(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 192: // 737867
        R.edx = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 737867: movsx edx, word ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 73786c: mov ecx, dword ptr [esp + 0x14]
        R.push(0x2); // 737870: push 2
        R.push((R.edx >>> 0)); // 737872: push edx
        R.push((R.ebp >>> 0)); // 737873: push ebp
        R.push((R.esi >>> 0)); // 737874: push esi
        R.call(0x743a50, { n: 4, thisEcx: false, calleeClean: true }); // 737875: call 0x743a50
        pc = 352; continue; // 73787a: jmp 0x73831a
      case 193: // 73787f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73787f: mov al, byte ptr [esi + 0x5d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737882: mov cl, byte ptr [ebx + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 737885: sub al, 0x14
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 737887: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73788a: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 73788d: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 73788f: cmp edx, 0x64
        if (R.cLE) { pc = 195; continue; } // 737892: jle 0x73789a
        pc = 194; continue;
      case 194: // 737894
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, 0x64); // 737894: mov byte ptr [ebx + 0x44], 0x64
        pc = 198; continue; // 737898: jmp 0x7378aa
      case 195: // 73789a
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 73789a: cmp edx, -0x64
        if (!R.cL) { pc = 197; continue; } // 73789d: jge 0x7378a5
        pc = 196; continue;
      case 196: // 73789f
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, 0x9c); // 73789f: mov byte ptr [ebx + 0x44], 0x9c
        pc = 198; continue; // 7378a3: jmp 0x7378aa
      case 197: // 7378a5
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7378a5: add al, cl
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7378a7: mov byte ptr [ebx + 0x44], al
        pc = 198; continue;
      case 198: // 7378aa
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7378aa: movsx eax, byte ptr [esi + 0x59]
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7378ae: movsx ecx, byte ptr [esi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7378b2: add eax, ecx
        R.push((R.eax >>> 0)); // 7378b4: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7378b5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7378ba: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7378bd: test eax, eax
        if (!R.zf) { pc = 201; continue; } // 7378bf: jne 0x7378e6
        pc = 199; continue;
      case 199: // 7378c1
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7378c1: mov edx, dword ptr [ebp + 0xcf]
        R.push((R.eax >>> 0)); // 7378c7: push eax
        R.push((R.edx >>> 0)); // 7378c8: push edx
        R.push((R.esi >>> 0)); // 7378c9: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 7378ca: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7378cf: add esp, 0xc
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 7378d2: cmp word ptr [esp + 0x18], 0
        if (R.zf) { pc = 206; continue; } // 7378d8: je 0x73792d
        pc = 200; continue;
      case 200: // 7378da
        R.push(0x80); // 7378da: push 0x80
        R.ecx = ((R.ebx >>> 0)) | 0; // 7378df: mov ecx, ebx
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 7378e1: call 0x867560
        pc = 201; continue;
      default: return pc;
    }
  }
}
function f_736c00_26(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 201: // 7378e6
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 7378e6: cmp word ptr [esp + 0x18], 0
        if (!R.zf) { pc = 352; continue; } // 7378ec: jne 0x73831a
        pc = 202; continue;
      case 202: // 7378f2
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7378f2: movsx eax, byte ptr [esi + 0x5d]
        R.push((R.eax >>> 0)); // 7378f6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7378f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7378fc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7378ff: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737901: jne 0x73831a
        pc = 203; continue;
      case 203: // 737907
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737907: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 73790b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73790c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737911: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737914: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737916: jne 0x73831a
        pc = 204; continue;
      case 204: // 73791c
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 73791c: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737920: test eax, eax
        if (!R.zf) { pc = 207; continue; } // 737922: jne 0x73793d
        pc = 205; continue;
      case 205: // 737924
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 737924: mov edx, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 737928: push edx
        R.push(0x0); // 737929: push 0
        pc = 208; continue; // 73792b: jmp 0x737944
      case 206: // 73792d
        R.push(0x0); // 73792d: push 0
        R.push(0x80000); // 73792f: push 0x80000
        R.ecx = ((R.ebx >>> 0)) | 0; // 737934: mov ecx, ebx
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 737936: call 0x867700
        pc = 202; continue; // 73793b: jmp 0x7378f2
      case 207: // 73793d
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73793d: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 737941: push eax
        R.push(0x1); // 737942: push 1
        pc = 208; continue;
      case 208: // 737944
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 737944: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 737948: push ebp
        R.push((R.esi >>> 0)); // 737949: push esi
        R.call(0x743370, { n: 4, thisEcx: false, calleeClean: true }); // 73794a: call 0x743370
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73794f: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737951: mov edx, dword ptr [0xae2d0c]
        R.push(0xf); // 737957: push 0xf
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 737959: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 73795c: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 73795f: sub ecx, eax
        R.edi = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 737961: lea edi, [ecx + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737965: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73796a: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73796c: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 73796f: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 737971: mov byte ptr [edi], cl
        pc = 352; continue; // 737973: jmp 0x73831a
      default: return pc;
    }
  }
}
function f_736c00_27(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 209: // 737978
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 737978: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 73797c: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 1.5; // 737980: fadd qword ptr [0x968940]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 737986: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 737988: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73798a: test ah, 1
        if (R.zf) { pc = 226; continue; } // 73798d: je 0x737a97
        pc = 210; continue;
      case 210: // 737993
        R.push((R.edi >>> 0)); // 737993: push edi
        R.push((R.esi >>> 0)); // 737994: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 737995: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73799a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73799d: test eax, eax
        if (R.zf) { pc = 212; continue; } // 73799f: je 0x7379b3
        pc = 211; continue;
      case 211: // 7379a1
        R.push(0x1); // 7379a1: push 1
        R.push(0x5); // 7379a3: push 5
        R.push((R.edi >>> 0)); // 7379a5: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 7379a6: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7379ab: add esp, 0xc
        pc = 352; continue; // 7379ae: jmp 0x73831a
      case 212: // 7379b3
        R.push((R.edi >>> 0)); // 7379b3: push edi
        R.push((R.esi >>> 0)); // 7379b4: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7379b5: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7379ba: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7379bd: test eax, eax
        if (R.zf) { pc = 219; continue; } // 7379bf: je 0x737a18
        pc = 213; continue;
      case 213: // 7379c1
        R.eax = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7379c1: movsx eax, byte ptr [edi + 0x59]
        R.push((R.eax >>> 0)); // 7379c5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7379c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7379cb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7379ce: test eax, eax
        if (R.zf) { pc = 217; continue; } // 7379d0: je 0x7379fa
        pc = 214; continue;
      case 214: // 7379d2
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x13, 16); // 7379d2: cmp word ptr [esp + 0x18], 0x13
        if (!R.zf) { pc = 216; continue; } // 7379d8: jne 0x7379ea
        pc = 215; continue;
      case 215: // 7379da
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7379da: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x100); // 7379de: push 0x100
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 7379e3: call 0x867560
        pc = 217; continue; // 7379e8: jmp 0x7379fa
      case 216: // 7379ea
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7379ea: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x0); // 7379ee: push 0
        R.push(0x400); // 7379f0: push 0x400
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 7379f5: call 0x867700
        pc = 217; continue;
      default: return pc;
    }
  }
}
function f_736c00_28(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 217: // 7379fa
        R.ecx = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7379fa: movsx ecx, byte ptr [edi + 0x5d]
        R.push((R.ecx >>> 0)); // 7379fe: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7379ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737a04: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737a07: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737a09: jne 0x73831a
        pc = 218; continue;
      case 218: // 737a0f
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737a0f: movsx edx, byte ptr [edi + 0x5b]
        pc = 237; continue; // 737a13: jmp 0x737b54
      case 219: // 737a18
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737a18: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 737a1b: movsx ecx, byte ptr [eax + 0x2f]
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 737a1f: movsx edx, word ptr [eax + 0xb]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 737a23: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 737a26: lea ecx, [ecx + ecx*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 737a29: lea eax, [edx + ecx*2]
        R.sub((R.eax >>> 0), 0x1482, 32); // 737a2c: cmp eax, 0x1482
        if (R.cLE) { pc = 352; continue; } // 737a31: jle 0x73831a
        pc = 220; continue;
      case 220: // 737a37
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 737a37: mov ecx, dword ptr [edi + 0x61]
        R.edx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 737a3a: movsx edx, word ptr [ecx + 0xb]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 737a3e: cmp eax, edx
        if (R.cLE) { pc = 352; continue; } // 737a40: jle 0x73831a
        pc = 221; continue;
      case 221: // 737a46
        R.eax = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 737a46: movsx eax, byte ptr [edi + 0x5d]
        R.push((R.eax >>> 0)); // 737a4a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737a4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737a50: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737a53: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737a55: jne 0x73831a
        pc = 222; continue;
      case 222: // 737a5b
        R.ecx = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 737a5b: movsx ecx, byte ptr [edi + 0x57]
        R.push((R.ecx >>> 0)); // 737a5f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737a60: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737a65: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737a68: test eax, eax
        if (R.zf) { pc = 352; continue; } // 737a6a: je 0x73831a
        pc = 223; continue;
      case 223: // 737a70
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x13, 16); // 737a70: cmp word ptr [esp + 0x18], 0x13
        if (!R.zf) { pc = 225; continue; } // 737a76: jne 0x737a8b
        pc = 224; continue;
      case 224: // 737a78
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737a78: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x100); // 737a7c: push 0x100
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 737a81: call 0x867560
        pc = 352; continue; // 737a86: jmp 0x73831a
      case 225: // 737a8b
        R.push(0x0); // 737a8b: push 0
        R.push(0x400); // 737a8d: push 0x400
        pc = 351; continue; // 737a92: jmp 0x738311
      default: return pc;
    }
  }
}
function f_736c00_29(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 226: // 737a97
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 737a97: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 737a9b: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] - 1.5; // 737a9f: fsub qword ptr [0x968940]
        R.push((R.edi >>> 0)); // 737aa5: push edi
        R.push((R.esi >>> 0)); // 737aa6: push esi
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 737aa7: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 737aa9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 737aab: test ah, 0x41
        if (!R.zf) { pc = 239; continue; } // 737aae: jne 0x737b6a
        pc = 227; continue;
      case 227: // 737ab4
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 737ab4: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737ab9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737abc: test eax, eax
        if (R.zf) { pc = 229; continue; } // 737abe: je 0x737ad2
        pc = 228; continue;
      case 228: // 737ac0
        R.push(0x1); // 737ac0: push 1
        R.push(0x5); // 737ac2: push 5
        R.push((R.edi >>> 0)); // 737ac4: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 737ac5: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737aca: add esp, 0xc
        pc = 352; continue; // 737acd: jmp 0x73831a
      case 229: // 737ad2
        R.push((R.edi >>> 0)); // 737ad2: push edi
        R.push((R.esi >>> 0)); // 737ad3: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 737ad4: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737ad9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737adc: test eax, eax
        if (R.zf) { pc = 352; continue; } // 737ade: je 0x73831a
        pc = 230; continue;
      case 230: // 737ae4
        R.edx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737ae4: movsx edx, byte ptr [edi + 0x59]
        R.push((R.edx >>> 0)); // 737ae8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737ae9: call 0x90cfc0
        R.push(0x14); // 737aee: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 737af0: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737af2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737af7: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737afa: cmp ebx, eax
        if (R.cLE) { pc = 234; continue; } // 737afc: jle 0x737b26
        pc = 231; continue;
      case 231: // 737afe
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x13, 16); // 737afe: cmp word ptr [esp + 0x18], 0x13
        if (!R.zf) { pc = 233; continue; } // 737b04: jne 0x737b16
        pc = 232; continue;
      case 232: // 737b06
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737b06: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x100); // 737b0a: push 0x100
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 737b0f: call 0x867560
        pc = 234; continue; // 737b14: jmp 0x737b26
      case 233: // 737b16
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737b16: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x0); // 737b1a: push 0
        R.push(0x400); // 737b1c: push 0x400
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 737b21: call 0x867700
        pc = 234; continue;
      default: return pc;
    }
  }
}
function f_736c00_30(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 234: // 737b26
        R.eax = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 737b26: movsx eax, byte ptr [edi + 0x5d]
        R.push((R.eax >>> 0)); // 737b2a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737b2b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737b30: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737b33: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737b35: jne 0x73831a
        pc = 235; continue;
      case 235: // 737b3b
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737b3b: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 737b3f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737b40: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737b45: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737b48: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737b4a: jne 0x73831a
        pc = 236; continue;
      case 236: // 737b50
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737b50: movsx edx, byte ptr [esi + 0x59]
        pc = 237; continue;
      case 237: // 737b54
        R.push((R.edx >>> 0)); // 737b54: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737b55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737b5a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737b5d: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737b5f: jne 0x73831a
        pc = 238; continue;
      case 238: // 737b65
        pc = 349; continue; // 737b65: jmp 0x7382fb
      case 239: // 737b6a
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 737b6a: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737b6f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737b72: test eax, eax
        if (R.zf) { pc = 242; continue; } // 737b74: je 0x737b88
        pc = 240; continue;
      case 240: // 737b76
        R.push(0x1); // 737b76: push 1
        pc = 241; continue;
      case 241: // 737b78
        R.push(0x5); // 737b78: push 5
        R.push((R.edi >>> 0)); // 737b7a: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 737b7b: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737b80: add esp, 0xc
        pc = 352; continue; // 737b83: jmp 0x73831a
      case 242: // 737b88
        R.push((R.edi >>> 0)); // 737b88: push edi
        R.push((R.esi >>> 0)); // 737b89: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 737b8a: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737b8f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737b92: test eax, eax
        if (R.zf) { pc = 352; continue; } // 737b94: je 0x73831a
        pc = 243; continue;
      default: return pc;
    }
  }
}
function f_736c00_31(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 243: // 737b9a
        R.ecx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737b9a: movsx ecx, byte ptr [edi + 0x59]
        R.push((R.ecx >>> 0)); // 737b9e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737b9f: call 0x90cfc0
        R.push(0xa); // 737ba4: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 737ba6: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737ba8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737bad: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737bb0: cmp ebx, eax
        if (R.cLE) { pc = 247; continue; } // 737bb2: jle 0x737bdc
        pc = 244; continue;
      case 244: // 737bb4
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x13, 16); // 737bb4: cmp word ptr [esp + 0x18], 0x13
        if (!R.zf) { pc = 246; continue; } // 737bba: jne 0x737bcc
        pc = 245; continue;
      case 245: // 737bbc
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737bbc: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x100); // 737bc0: push 0x100
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 737bc5: call 0x867560
        pc = 247; continue; // 737bca: jmp 0x737bdc
      case 246: // 737bcc
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 737bcc: mov ecx, dword ptr [esp + 0x4c]
        R.push(0x0); // 737bd0: push 0
        R.push(0x400); // 737bd2: push 0x400
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 737bd7: call 0x867700
        pc = 247; continue;
      case 247: // 737bdc
        R.edx = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 737bdc: movsx edx, byte ptr [edi + 0x5d]
        R.push((R.edx >>> 0)); // 737be0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737be1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737be6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737be9: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737beb: jne 0x73831a
        pc = 248; continue;
      case 248: // 737bf1
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737bf1: movsx eax, byte ptr [edi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 737bf5: add eax, 5
        R.push((R.eax >>> 0)); // 737bf8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737bf9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737bfe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737c01: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 737c03: jne 0x73831a
        pc = 249; continue;
      case 249: // 737c09
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737c09: movsx ecx, byte ptr [esi + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 737c0d: add ecx, 0xa
        R.push((R.ecx >>> 0)); // 737c10: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737c11: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737c16: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737c19: test eax, eax
        if (R.zf) { pc = 352; continue; } // 737c1b: je 0x73831a
        pc = 250; continue;
      case 250: // 737c21
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 737c21: mov edx, dword ptr [ebp + 0xcf]
        R.push(0x0); // 737c27: push 0
        R.push((R.edx >>> 0)); // 737c29: push edx
        pc = 350; continue; // 737c2a: jmp 0x738304
      default: return pc;
    }
  }
}
function f_736c00_32(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 251: // 737c2f
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 737c2f: test bh, 1
        if (R.zf) { pc = 352; continue; } // 737c32: je 0x73831a
        pc = 252; continue;
      case 252: // 737c38
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 737c38: cmp edi, esi
        if (!R.zf) { pc = 322; continue; } // 737c3a: jne 0x738132
        pc = 253; continue;
      case 253: // 737c40
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x13, 16); // 737c40: cmp word ptr [esp + 0x18], 0x13
        if (!R.zf) { pc = 264; continue; } // 737c46: jne 0x737cb7
        pc = 254; continue;
      case 254: // 737c48
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 737c48: mov eax, dword ptr [esp + 0x48]
        R.logic(R.m.u32(((R.eax + 0x45) | 0) >>> 0) & 0x2000000, 32); // 737c4c: test dword ptr [eax + 0x45], 0x2000000
        if (R.zf) { pc = 264; continue; } // 737c53: je 0x737cb7
        pc = 255; continue;
      case 255: // 737c55
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x0); // 737c55: mov byte ptr [esp + 0x48], 0
        R.edi = (((R.ebp + 0xd7) | 0)) | 0; // 737c5a: lea edi, [ebp + 0xd7]
        R.ebx = (0x32) | 0; // 737c60: mov ebx, 0x32
        pc = 256; continue;
      case 256: // 737c65
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 737c65: cmp dword ptr [edi], 0
        if (R.zf) { pc = 259; continue; } // 737c68: je 0x737c7e
        pc = 257; continue;
      case 257: // 737c6a
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 737c6a: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 737c70: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 737c71: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 737c76: cmp al, 2
        if (!R.zf) { pc = 259; continue; } // 737c78: jne 0x737c7e
        pc = 258; continue;
      case 258: // 737c7a
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x48) | 0) >>> 0), 1, 8)); // 737c7a: inc byte ptr [esp + 0x48]
        pc = 259; continue;
      case 259: // 737c7e
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 737c7e: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 737c81: dec ebx
        if (!R.zf) { pc = 256; continue; } // 737c82: jne 0x737c65
        pc = 260; continue;
      case 260: // 737c84
        R.sub(R.m.u8(((R.esp + 0x48) | 0) >>> 0), 0x4, 8); // 737c84: cmp byte ptr [esp + 0x48], 4
        if (R.cL) { pc = 262; continue; } // 737c89: jl 0x737c95
        pc = 261; continue;
      case 261: // 737c8b
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0x7, 8); // 737c8b: cmp byte ptr [esi + 0x5b], 7
        if (!R.cL) { pc = 352; continue; } // 737c8f: jge 0x73831a
        pc = 262; continue;
      case 262: // 737c95
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737c95: movsx ecx, byte ptr [esi + 0x59]
        R.push((R.ecx >>> 0)); // 737c99: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737c9a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737c9f: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 737ca2: cmp eax, 5
        if (!R.cL) { pc = 352; continue; } // 737ca5: jge 0x73831a
        pc = 263; continue;
      default: return pc;
    }
  }
}
function f_736c00_33(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 263: // 737cab
        R.push(0x0); // 737cab: push 0
        R.push(0x8000000); // 737cad: push 0x8000000
        pc = 351; continue; // 737cb2: jmp 0x738311
      case 264: // 737cb7
        R.push(0x1); // 737cb7: push 1
        R.push(0xa); // 737cb9: push 0xa
        R.push((R.esi >>> 0)); // 737cbb: push esi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 737cbc: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 737cc1: add esp, 0xc
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x6, 16); // 737cc4: cmp word ptr [esp + 0x38], 6
        if (!R.zf) { pc = 274; continue; } // 737cca: jne 0x737d26
        pc = 265; continue;
      case 265: // 737ccc
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0x1, 8); // 737ccc: cmp byte ptr [esi + 0x5d], 1
        if (R.cLE) { pc = 268; continue; } // 737cd0: jle 0x737ce6
        pc = 266; continue;
      case 266: // 737cd2
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737cd2: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 737cd6: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737cd7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737cdc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737cdf: test eax, eax
        if (!R.zf) { pc = 268; continue; } // 737ce1: jne 0x737ce6
        pc = 267; continue;
      case 267: // 737ce3
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), -1, 8)); // 737ce3: dec byte ptr [esi + 0x5d]
        pc = 268; continue;
      case 268: // 737ce6
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737ce6: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x1c) | 0) >>> 0), 0x14, 8); // 737ce9: cmp byte ptr [eax + 0x1c], 0x14
        if (!R.cL) { pc = 271; continue; } // 737ced: jge 0x737d06
        pc = 269; continue;
      case 269: // 737cef
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737cef: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 737cf3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737cf4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737cf9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737cfc: test eax, eax
        if (!R.zf) { pc = 271; continue; } // 737cfe: jne 0x737d06
        pc = 270; continue;
      case 270: // 737d00
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737d00: mov eax, dword ptr [esi + 0x61]
        R.m.w8(((R.eax + 0x1c) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x1c) | 0) >>> 0), 1, 8)); // 737d03: inc byte ptr [eax + 0x1c]
        pc = 271; continue;
      case 271: // 737d06
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737d06: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x25) | 0) >>> 0), 0x14, 8); // 737d09: cmp byte ptr [edx + 0x25], 0x14
        if (!R.cL) { pc = 274; continue; } // 737d0d: jge 0x737d26
        pc = 272; continue;
      case 272: // 737d0f
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737d0f: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 737d13: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d14: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737d19: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737d1c: test eax, eax
        if (!R.zf) { pc = 274; continue; } // 737d1e: jne 0x737d26
        pc = 273; continue;
      default: return pc;
    }
  }
}
function f_736c00_34(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 273: // 737d20
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737d20: mov eax, dword ptr [esi + 0x61]
        R.m.w8(((R.eax + 0x25) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x25) | 0) >>> 0), 1, 8)); // 737d23: inc byte ptr [eax + 0x25]
        pc = 274; continue;
      case 274: // 737d26
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 737d26: mov ecx, dword ptr [esp + 0x48]
        R.logic(R.m.u32(((R.ecx + 0x45) | 0) >>> 0) & 0x40000, 32); // 737d2a: test dword ptr [ecx + 0x45], 0x40000
        if (R.zf) { pc = 277; continue; } // 737d31: je 0x737d5b
        pc = 275; continue;
      case 275: // 737d33
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 737d33: movsx edx, byte ptr [esi + 0x5a]
        R.push((R.edx >>> 0)); // 737d37: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d38: call 0x90cfc0
        R.push(0x8); // 737d3d: push 8
        R.ebx = ((R.eax >>> 0)) | 0; // 737d3f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d41: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737d46: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737d49: cmp ebx, eax
        if (R.cLE) { pc = 277; continue; } // 737d4b: jle 0x737d5b
        pc = 276; continue;
      case 276: // 737d4d
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 737d4d: mov ecx, dword ptr [esp + 0x48]
        R.push(0x40000); // 737d51: push 0x40000
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 737d56: call 0x8674e0
        pc = 277; continue;
      case 277: // 737d5b
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737d5b: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 737d5e: movsx ecx, byte ptr [eax + 0x44]
        R.push((R.ecx >>> 0)); // 737d62: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d63: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737d68: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737d6b: test eax, eax
        if (!R.zf) { pc = 282; continue; } // 737d6d: jne 0x737dcb
        pc = 278; continue;
      case 278: // 737d6f
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737d6f: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 737d73: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d74: call 0x90cfc0
        R.push(0xa); // 737d79: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 737d7b: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d7d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737d82: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737d85: cmp ebx, eax
        if (!R.cL) { pc = 282; continue; } // 737d87: jge 0x737dcb
        pc = 279; continue;
      case 279: // 737d89
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737d89: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 737d8c: movsx ecx, byte ptr [eax + 0x44]
        R.push((R.ecx >>> 0)); // 737d90: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737d91: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737d96: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737d99: test eax, eax
        if (R.zf) { pc = 281; continue; } // 737d9b: je 0x737da3
        pc = 280; continue;
      case 280: // 737d9d
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737d9d: mov eax, dword ptr [esi + 0x61]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x44) | 0) >>> 0), -1, 8)); // 737da0: dec byte ptr [eax + 0x44]
        pc = 281; continue;
      default: return pc;
    }
  }
}
function f_736c00_35(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 281: // 737da3
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 737da3: mov eax, dword ptr [esi]
        R.push(0xf); // 737da5: push 0xf
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 737da7: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 737daa: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 737dad: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737daf: mov eax, dword ptr [0xae2d0c]
        R.ebx = (((R.edx + R.eax + 0xa) | 0)) | 0; // 737db4: lea ebx, [edx + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737db8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737dbd: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737dbf: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 737dc2: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 737dc4: mov byte ptr [ebx], cl
        pc = 291; continue; // 737dc6: jmp 0x737e4d
      case 282: // 737dcb
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737dcb: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 737dcf: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737dd0: call 0x90cfc0
        R.push(0x19); // 737dd5: push 0x19
        R.ebx = ((R.eax >>> 0)) | 0; // 737dd7: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737dd9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737dde: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737de1: cmp ebx, eax
        if (R.cLE) { pc = 291; continue; } // 737de3: jle 0x737e4d
        pc = 283; continue;
      case 283: // 737de5
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 737de5: mov edx, dword ptr [esi + 0x61]
        R.eax = (((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 737de8: movsx eax, byte ptr [edx + 0x44]
        R.push((R.eax >>> 0)); // 737dec: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737ded: call 0x90cfc0
        R.push(0x28); // 737df2: push 0x28
        R.ebx = ((R.eax >>> 0)) | 0; // 737df4: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737df6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737dfb: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 737dfe: cmp ebx, eax
        if (R.cLE) { pc = 291; continue; } // 737e00: jle 0x737e4d
        pc = 284; continue;
      case 284: // 737e02
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 737e02: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737e04: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 737e0a: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 737e0d: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 737e10: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 737e12: lea eax, [ecx + edx + 0xa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737e16: mov cl, byte ptr [ecx + edx + 0xa]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 737e1a: test cl, cl
        if (R.zf) { pc = 286; continue; } // 737e1c: je 0x737e21
        pc = 285; continue;
      case 285: // 737e1e
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 737e1e: mov byte ptr [eax], 0
        pc = 286; continue;
      case 286: // 737e21
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737e21: mov bl, byte ptr [esi + 0x59]
        R.push(0x1e); // 737e24: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737e26: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 737e2b: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737e2e: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 737e31: cmp ecx, eax
        if (!R.cL) { pc = 291; continue; } // 737e33: jge 0x737e4d
        pc = 287; continue;
      default: return pc;
    }
  }
}
function f_736c00_36(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 287: // 737e35
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 737e35: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 737e37: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 737e39: cmp al, 0x14
        R.m.w8(((R.esi + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 737e3b: mov byte ptr [esi + 0x59], al
        if (R.cLE) { pc = 289; continue; } // 737e3e: jle 0x737e47
        pc = 288; continue;
      case 288: // 737e40
        R.eax = (0x14) | 0; // 737e40: mov eax, 0x14
        pc = 290; continue; // 737e45: jmp 0x737e4a
      case 289: // 737e47
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 737e47: movsx eax, al
        pc = 290; continue;
      case 290: // 737e4a
        R.m.w8(((R.esi + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 737e4a: mov byte ptr [esi + 0x59], al
        pc = 291; continue;
      case 291: // 737e4d
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 737e4d: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 737e51: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 0.5; // 737e55: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 737e5b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 737e5d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 737e5f: test ah, 1
        if (R.zf) { pc = 302; continue; } // 737e62: je 0x737f4a
        pc = 292; continue;
      case 292: // 737e68
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 737e68: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 737e6a: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 737e6d: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 737e70: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737e72: mov eax, dword ptr [0xae2d0c]
        R.sub(R.m.u8(((R.edx + R.eax + 0xa) | 0) >>> 0), 0x32, 8); // 737e77: cmp byte ptr [edx + eax + 0xa], 0x32
        if (!R.cf) { pc = 295; continue; } // 737e7c: jae 0x737eb5
        pc = 293; continue;
      case 293: // 737e7e
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737e7e: movsx ecx, byte ptr [edi + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 737e82: add ecx, 0xa
        R.push((R.ecx >>> 0)); // 737e85: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737e86: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737e8b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737e8e: test eax, eax
        if (!R.zf) { pc = 295; continue; } // 737e90: jne 0x737eb5
        pc = 294; continue;
      case 294: // 737e92
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 737e92: mov edi, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737e94: mov eax, dword ptr [0xae2d0c]
        R.push(0x14); // 737e99: push 0x14
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 737e9b: lea edx, [edi + edi*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 737e9e: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 737ea1: sub edx, edi
        R.edi = (((R.edx + R.eax + 0xa) | 0)) | 0; // 737ea3: lea edi, [edx + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737ea7: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737eac: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737eae: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 737eb1: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 737eb3: mov byte ptr [edi], cl
        pc = 295; continue;
      default: return pc;
    }
  }
}
function f_736c00_37(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 295: // 737eb5
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737eb5: movsx ecx, byte ptr [esi + 0x59]
        R.push((R.ecx >>> 0)); // 737eb9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737eba: call 0x90cfc0
        R.push(0x28); // 737ebf: push 0x28
        R.edi = ((R.eax >>> 0)) | 0; // 737ec1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737ec3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737ec8: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 737ecb: cmp edi, eax
        if (R.cLE) { pc = 299; continue; } // 737ecd: jle 0x737f00
        pc = 296; continue;
      case 296: // 737ecf
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 737ecf: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 737ed3: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 737ed7: push 0
        R.push((R.edx >>> 0)); // 737ed9: push edx
        R.push((R.ebp >>> 0)); // 737eda: push ebp
        R.push((R.esi >>> 0)); // 737edb: push esi
        R.call(0x732c80, { n: 4, thisEcx: true, calleeClean: true }); // 737edc: call 0x732c80
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0xa, 16); // 737ee1: cmp word ptr [esp + 0x18], 0xa
        if (!R.zf) { pc = 299; continue; } // 737ee7: jne 0x737f00
        pc = 297; continue;
      case 297: // 737ee9
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 737ee9: mov ecx, dword ptr [esp + 0x48]
        R.logic(R.m.u32(((R.ecx + 0x45) | 0) >>> 0) & 0x4000000, 32); // 737eed: test dword ptr [ecx + 0x45], 0x4000000
        if (R.zf) { pc = 299; continue; } // 737ef4: je 0x737f00
        pc = 298; continue;
      case 298: // 737ef6
        R.push(0x4000000); // 737ef6: push 0x4000000
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 737efb: call 0x8674e0
        pc = 299; continue;
      case 299: // 737f00
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 737f00: movsx eax, byte ptr [esi + 0x57]
        R.push((R.eax >>> 0)); // 737f04: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737f05: call 0x90cfc0
        R.push(0x3c); // 737f0a: push 0x3c
        R.edi = ((R.eax >>> 0)) | 0; // 737f0c: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737f0e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737f13: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 737f16: cmp edi, eax
        if (R.cLE) { pc = 352; continue; } // 737f18: jle 0x73831a
        pc = 300; continue;
      case 300: // 737f1e
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737f1e: movsx ecx, byte ptr [esi + 0x59]
        R.push((R.ecx >>> 0)); // 737f22: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737f23: call 0x90cfc0
        R.push(0x3c); // 737f28: push 0x3c
        R.edi = ((R.eax >>> 0)) | 0; // 737f2a: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737f2c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737f31: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 737f34: cmp edi, eax
        if (R.cLE) { pc = 352; continue; } // 737f36: jle 0x73831a
        pc = 301; continue;
      case 301: // 737f3c
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 737f3c: mov edx, dword ptr [ebp + 0xcf]
        R.push(0x0); // 737f42: push 0
        R.push((R.edx >>> 0)); // 737f44: push edx
        pc = 311; continue; // 737f45: jmp 0x73802c
      default: return pc;
    }
  }
}
function f_736c00_38(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 302: // 737f4a
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 737f4a: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 737f4e: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] - 0.5; // 737f52: fsub qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 737f58: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 737f5a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 737f5c: test ah, 0x41
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 737f5f: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 737f61: lea ecx, [eax + eax*4]
        if (!R.zf) { pc = 312; continue; } // 737f64: jne 0x738053
        pc = 303; continue;
      case 303: // 737f6a
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737f6a: mov edx, dword ptr [0xae2d0c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 737f70: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 737f73: sub ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edx + 0xa) | 0) >>> 0), 0x32, 8); // 737f75: cmp byte ptr [ecx + edx + 0xa], 0x32
        if (!R.cf) { pc = 306; continue; } // 737f7a: jae 0x737fbb
        pc = 304; continue;
      case 304: // 737f7c
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737f7c: movsx eax, byte ptr [edi + 0x5b]
        R.push((R.eax >>> 0)); // 737f80: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737f81: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737f86: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 737f89: test eax, eax
        if (!R.zf) { pc = 306; continue; } // 737f8b: jne 0x737fbb
        pc = 305; continue;
      case 305: // 737f8d
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 737f8d: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 737f8f: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 737f95: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 737f98: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 737f9b: sub ecx, eax
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 737f9d: movsx eax, byte ptr [edi + 0x5b]
        R.ebx = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 737fa1: lea ebx, [ecx + edx + 0xa]
        R.ecx = (0x1e) | 0; // 737fa5: mov ecx, 0x1e
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 737faa: sub ecx, eax
        R.push((R.ecx >>> 0)); // 737fac: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737fad: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 737fb2: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 737fb4: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 737fb7: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 737fb9: mov byte ptr [ebx], cl
        pc = 306; continue;
      case 306: // 737fbb
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 737fbb: movsx edx, byte ptr [esi + 0x59]
        R.push((R.edx >>> 0)); // 737fbf: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737fc0: call 0x90cfc0
        R.push(0xa); // 737fc5: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 737fc7: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737fc9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737fce: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 737fd1: cmp edi, eax
        if (R.cLE) { pc = 308; continue; } // 737fd3: jle 0x737fe7
        pc = 307; continue;
      default: return pc;
    }
  }
}
function f_736c00_39(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 307: // 737fd5
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 737fd5: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 737fd9: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 737fdd: push 0
        R.push((R.eax >>> 0)); // 737fdf: push eax
        R.push((R.ebp >>> 0)); // 737fe0: push ebp
        R.push((R.esi >>> 0)); // 737fe1: push esi
        R.call(0x732c80, { n: 4, thisEcx: true, calleeClean: true }); // 737fe2: call 0x732c80
        pc = 308; continue;
      case 308: // 737fe7
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 737fe7: movsx ecx, byte ptr [esi + 0x57]
        R.push((R.ecx >>> 0)); // 737feb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737fec: call 0x90cfc0
        R.push(0xa); // 737ff1: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 737ff3: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 737ff5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 737ffa: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 737ffd: cmp edi, eax
        if (R.cLE) { pc = 352; continue; } // 737fff: jle 0x73831a
        pc = 309; continue;
      case 309: // 738005
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 738005: movsx edx, byte ptr [esi + 0x59]
        R.push((R.edx >>> 0)); // 738009: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73800a: call 0x90cfc0
        R.push(0xa); // 73800f: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 738011: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 738013: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738018: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73801b: cmp edi, eax
        if (R.cLE) { pc = 352; continue; } // 73801d: jle 0x73831a
        pc = 310; continue;
      case 310: // 738023
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 738023: mov eax, dword ptr [ebp + 0xcf]
        R.push(0x0); // 738029: push 0
        R.push((R.eax >>> 0)); // 73802b: push eax
        pc = 311; continue;
      case 311: // 73802c
        R.push((R.esi >>> 0)); // 73802c: push esi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 73802d: call 0x547a10
        R.edi = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 738032: mov edi, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 738036: add esp, 0xc
        R.ecx = ((R.edi >>> 0)) | 0; // 738039: mov ecx, edi
        R.push(0x8); // 73803b: push 8
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 73803d: call 0x8674e0
        R.push(0x2000); // 738042: push 0x2000
        R.ecx = ((R.edi >>> 0)) | 0; // 738047: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 738049: call 0x8674e0
        pc = 352; continue; // 73804e: jmp 0x73831a
      case 312: // 738053
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 738053: mov edx, dword ptr [0xae2d0c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 738059: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 73805c: sub ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edx + 0xa) | 0) >>> 0), 0x32, 8); // 73805e: cmp byte ptr [ecx + edx + 0xa], 0x32
        if (!R.cf) { pc = 315; continue; } // 738063: jae 0x73809d
        pc = 313; continue;
      default: return pc;
    }
  }
}
function f_736c00_40(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 313: // 738065
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 738065: movsx eax, byte ptr [edi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 738069: add eax, 5
        R.push((R.eax >>> 0)); // 73806c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73806d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 738072: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738075: test eax, eax
        if (!R.zf) { pc = 315; continue; } // 738077: jne 0x73809d
        pc = 314; continue;
      case 314: // 738079
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 738079: mov edi, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 73807b: mov edx, dword ptr [0xae2d0c]
        R.push(0x14); // 738081: push 0x14
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 738083: lea ecx, [edi + edi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 738086: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 738089: sub ecx, edi
        R.edi = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 73808b: lea edi, [ecx + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73808f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 738094: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 738096: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 738099: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 73809b: mov byte ptr [edi], cl
        pc = 315; continue;
      case 315: // 73809d
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 73809d: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 7380a1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7380a2: call 0x90cfc0
        R.push(0x14); // 7380a7: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 7380a9: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7380ab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7380b0: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7380b3: cmp edi, eax
        if (R.cLE) { pc = 319; continue; } // 7380b5: jle 0x7380e8
        pc = 316; continue;
      case 316: // 7380b7
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7380b7: mov ecx, dword ptr [esp + 0x38]
        R.push(0x0); // 7380bb: push 0
        R.push((R.ecx >>> 0)); // 7380bd: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7380be: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 7380c2: push ebp
        R.push((R.esi >>> 0)); // 7380c3: push esi
        R.call(0x732c80, { n: 4, thisEcx: true, calleeClean: true }); // 7380c4: call 0x732c80
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0xa, 16); // 7380c9: cmp word ptr [esp + 0x18], 0xa
        if (!R.zf) { pc = 319; continue; } // 7380cf: jne 0x7380e8
        pc = 317; continue;
      case 317: // 7380d1
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7380d1: mov ecx, dword ptr [esp + 0x48]
        R.logic(R.m.u32(((R.ecx + 0x45) | 0) >>> 0) & 0x4000000, 32); // 7380d5: test dword ptr [ecx + 0x45], 0x4000000
        if (R.zf) { pc = 319; continue; } // 7380dc: je 0x7380e8
        pc = 318; continue;
      case 318: // 7380de
        R.push(0x4000000); // 7380de: push 0x4000000
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 7380e3: call 0x8674e0
        pc = 319; continue;
      default: return pc;
    }
  }
}
function f_736c00_41(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 319: // 7380e8
        R.edx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7380e8: movsx edx, byte ptr [esi + 0x57]
        R.push((R.edx >>> 0)); // 7380ec: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7380ed: call 0x90cfc0
        R.push(0x28); // 7380f2: push 0x28
        R.edi = ((R.eax >>> 0)) | 0; // 7380f4: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7380f6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7380fb: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7380fe: cmp edi, eax
        if (R.cLE) { pc = 352; continue; } // 738100: jle 0x73831a
        pc = 320; continue;
      case 320: // 738106
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 738106: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 73810a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73810b: call 0x90cfc0
        R.push(0x28); // 738110: push 0x28
        R.edi = ((R.eax >>> 0)) | 0; // 738112: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 738114: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738119: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73811c: cmp edi, eax
        if (R.cLE) { pc = 352; continue; } // 73811e: jle 0x73831a
        pc = 321; continue;
      case 321: // 738124
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 738124: mov ecx, dword ptr [ebp + 0xcf]
        R.push(0x0); // 73812a: push 0
        R.push((R.ecx >>> 0)); // 73812c: push ecx
        pc = 311; continue; // 73812d: jmp 0x73802c
      case 322: // 738132
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 738132: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 738136: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 1.5; // 73813a: fadd qword ptr [0x968940]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 738140: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 738142: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 738144: test ah, 1
        if (R.zf) { pc = 334; continue; } // 738147: je 0x738209
        pc = 323; continue;
      case 323: // 73814d
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 73814d: cmp word ptr [esp + 0x38], 0x1e
        if (!R.zf) { pc = 328; continue; } // 738153: jne 0x7381ad
        pc = 324; continue;
      case 324: // 738155
        R.edx = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 738155: movsx edx, byte ptr [edi + 0x5d]
        R.push((R.edx >>> 0)); // 738159: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73815a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73815f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738162: test eax, eax
        if (!R.zf) { pc = 328; continue; } // 738164: jne 0x7381ad
        pc = 325; continue;
      case 325: // 738166
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 738166: movsx eax, byte ptr [edi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 73816a: add eax, 5
        R.push((R.eax >>> 0)); // 73816d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73816e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 738173: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738176: test eax, eax
        if (!R.zf) { pc = 328; continue; } // 738178: jne 0x7381ad
        pc = 326; continue;
      default: return pc;
    }
  }
}
function f_736c00_42(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 326: // 73817a
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 73817a: movsx ecx, byte ptr [esi + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 73817e: add ecx, 0xa
        R.push((R.ecx >>> 0)); // 738181: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 738182: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 738187: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73818a: test eax, eax
        if (R.zf) { pc = 328; continue; } // 73818c: je 0x7381ad
        pc = 327; continue;
      case 327: // 73818e
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 73818e: mov edx, dword ptr [ebp + 0xcf]
        R.push(0x0); // 738194: push 0
        R.push((R.edx >>> 0)); // 738196: push edx
        R.push((R.esi >>> 0)); // 738197: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 738198: call 0x547af0
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 73819d: mov ecx, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7381a1: add esp, 0xc
        R.push(0x0); // 7381a4: push 0
        R.push(0x8); // 7381a6: push 8
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 7381a8: call 0x867700
        pc = 328; continue;
      case 328: // 7381ad
        R.push((R.edi >>> 0)); // 7381ad: push edi
        R.push((R.esi >>> 0)); // 7381ae: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7381af: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7381b4: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7381b7: test eax, eax
        if (R.zf) { pc = 331; continue; } // 7381b9: je 0x7381d9
        pc = 329; continue;
      case 329: // 7381bb
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 7381bb: cmp word ptr [esp + 0x38], 0x1e
        R.push(0x1); // 7381c1: push 1
        if (!R.zf) { pc = 344; continue; } // 7381c3: jne 0x7382b7
        pc = 330; continue;
      case 330: // 7381c9
        R.push(0xfffffff1); // 7381c9: push -0xf
        R.push((R.edi >>> 0)); // 7381cb: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 7381cc: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7381d1: add esp, 0xc
        pc = 352; continue; // 7381d4: jmp 0x73831a
      case 331: // 7381d9
        R.push((R.edi >>> 0)); // 7381d9: push edi
        R.push((R.esi >>> 0)); // 7381da: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7381db: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7381e0: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7381e3: test eax, eax
        if (R.zf) { pc = 352; continue; } // 7381e5: je 0x73831a
        pc = 332; continue;
      case 332: // 7381eb
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 7381eb: cmp word ptr [esp + 0x38], 0x1e
        R.push(0x1); // 7381f1: push 1
        if (!R.zf) { pc = 241; continue; } // 7381f3: jne 0x737b78
        pc = 333; continue;
      case 333: // 7381f9
        R.push(0xfffffffb); // 7381f9: push -5
        R.push((R.edi >>> 0)); // 7381fb: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 7381fc: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 738201: add esp, 0xc
        pc = 352; continue; // 738204: jmp 0x73831a
      default: return pc;
    }
  }
}
function f_736c00_43(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 334: // 738209
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 738209: fld dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 73820d: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] - 1.5; // 738211: fsub qword ptr [0x968940]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 738217: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 738219: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 73821b: test ah, 0x41
        if (!R.zf) { pc = 346; continue; } // 73821e: jne 0x7382d1
        pc = 335; continue;
      case 335: // 738224
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 738224: cmp word ptr [esp + 0x38], 0x1e
        if (!R.zf) { pc = 339; continue; } // 73822a: jne 0x738276
        pc = 336; continue;
      case 336: // 73822c
        R.eax = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 73822c: movsx eax, byte ptr [edi + 0x5d]
        R.edx = R.eax < 0 ? -1 : 0; // 738230: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 738231: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 738233: sar eax, 1
        R.push((R.eax >>> 0)); // 738235: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 738236: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73823b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73823e: test eax, eax
        if (!R.zf) { pc = 339; continue; } // 738240: jne 0x738276
        pc = 337; continue;
      case 337: // 738242
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 738242: movsx eax, byte ptr [edi + 0x5b]
        R.edx = R.eax < 0 ? -1 : 0; // 738246: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 738247: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 738249: sar eax, 1
        R.push((R.eax >>> 0)); // 73824b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73824c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 738251: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738254: test eax, eax
        if (!R.zf) { pc = 339; continue; } // 738256: jne 0x738276
        pc = 338; continue;
      case 338: // 738258
        R.push((R.eax >>> 0)); // 738258: push eax
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 738259: mov eax, dword ptr [ebp + 0xcf]
        R.push((R.eax >>> 0)); // 73825f: push eax
        R.push((R.esi >>> 0)); // 738260: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 738261: call 0x547af0
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 738266: mov ecx, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73826a: add esp, 0xc
        R.push(0x0); // 73826d: push 0
        R.push(0x8); // 73826f: push 8
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 738271: call 0x867700
        pc = 339; continue;
      case 339: // 738276
        R.push((R.edi >>> 0)); // 738276: push edi
        R.push((R.esi >>> 0)); // 738277: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 738278: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73827d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738280: test eax, eax
        if (R.zf) { pc = 342; continue; } // 738282: je 0x73829f
        pc = 340; continue;
      case 340: // 738284
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 738284: cmp word ptr [esp + 0x38], 0x1e
        R.push(0x1); // 73828a: push 1
        if (!R.zf) { pc = 330; continue; } // 73828c: jne 0x7381c9
        pc = 341; continue;
      default: return pc;
    }
  }
}
function f_736c00_44(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 341: // 738292
        R.push(0xffffffe7); // 738292: push -0x19
        R.push((R.edi >>> 0)); // 738294: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 738295: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73829a: add esp, 0xc
        pc = 352; continue; // 73829d: jmp 0x73831a
      case 342: // 73829f
        R.push((R.edi >>> 0)); // 73829f: push edi
        R.push((R.esi >>> 0)); // 7382a0: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7382a1: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7382a6: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7382a9: test eax, eax
        if (R.zf) { pc = 352; continue; } // 7382ab: je 0x73831a
        pc = 343; continue;
      case 343: // 7382ad
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 7382ad: cmp word ptr [esp + 0x38], 0x1e
        R.push(0x1); // 7382b3: push 1
        if (!R.zf) { pc = 345; continue; } // 7382b5: jne 0x7382c4
        pc = 344; continue;
      case 344: // 7382b7
        R.push(0xfffffffb); // 7382b7: push -5
        R.push((R.edi >>> 0)); // 7382b9: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 7382ba: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7382bf: add esp, 0xc
        pc = 352; continue; // 7382c2: jmp 0x73831a
      case 345: // 7382c4
        R.push(0xa); // 7382c4: push 0xa
        R.push((R.edi >>> 0)); // 7382c6: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 7382c7: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7382cc: add esp, 0xc
        pc = 352; continue; // 7382cf: jmp 0x73831a
      case 346: // 7382d1
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1e, 16); // 7382d1: cmp word ptr [esp + 0x38], 0x1e
        if (!R.zf) { pc = 352; continue; } // 7382d7: jne 0x73831a
        pc = 347; continue;
      case 347: // 7382d9
        R.ecx = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7382d9: movsx ecx, byte ptr [edi + 0x5d]
        R.push((R.ecx >>> 0)); // 7382dd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7382de: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7382e3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7382e6: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 7382e8: jne 0x73831a
        pc = 348; continue;
      case 348: // 7382ea
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7382ea: movsx edx, byte ptr [edi + 0x5b]
        R.push((R.edx >>> 0)); // 7382ee: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7382ef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7382f4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7382f7: test eax, eax
        if (!R.zf) { pc = 352; continue; } // 7382f9: jne 0x73831a
        pc = 349; continue;
      case 349: // 7382fb
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7382fb: mov eax, dword ptr [ebp + 0xcf]
        R.push(0x0); // 738301: push 0
        R.push((R.eax >>> 0)); // 738303: push eax
        pc = 350; continue;
      default: return pc;
    }
  }
}
function f_736c00_45(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 350: // 738304
        R.push((R.esi >>> 0)); // 738304: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 738305: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73830a: add esp, 0xc
        R.push(0x0); // 73830d: push 0
        R.push(0x8); // 73830f: push 8
        pc = 351; continue;
      case 351: // 738311
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 738311: mov ecx, dword ptr [esp + 0x54]
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 738315: call 0x867700
        pc = 352; continue;
      case 352: // 73831a
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 73831a: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 73831e: inc eax
        R.sub((R.eax >>> 0), 0x32, 32); // 73831f: cmp eax, 0x32
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 738322: mov dword ptr [esp + 0x24], eax
        if (R.cL) { pc = 67; continue; } // 738326: jl 0x7370c0
        pc = 353; continue;
      case 353: // 73832c
        R.edi = (R.pop()) | 0; // 73832c: pop edi
        R.esi = (R.pop()) | 0; // 73832d: pop esi
        R.ebp = (R.pop()) | 0; // 73832e: pop ebp
        R.ebx = (R.pop()) | 0; // 73832f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 738330: add esp, 0x20
        R.rv = R.ret(7); return -1; // 738333: ret 0x1c
      default: return pc;
    }
  }
}
export function f_736c00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 354) throw new Error(`f_736c00: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_736c00_0(R, pc); break;
      case 1: np = f_736c00_1(R, pc); break;
      case 2: np = f_736c00_2(R, pc); break;
      case 3: np = f_736c00_3(R, pc); break;
      case 4: np = f_736c00_4(R, pc); break;
      case 5: np = f_736c00_5(R, pc); break;
      case 6: np = f_736c00_6(R, pc); break;
      case 7: np = f_736c00_7(R, pc); break;
      case 8: np = f_736c00_8(R, pc); break;
      case 9: np = f_736c00_9(R, pc); break;
      case 10: np = f_736c00_10(R, pc); break;
      case 11: np = f_736c00_11(R, pc); break;
      case 12: np = f_736c00_12(R, pc); break;
      case 13: np = f_736c00_13(R, pc); break;
      case 14: np = f_736c00_14(R, pc); break;
      case 15: np = f_736c00_15(R, pc); break;
      case 16: np = f_736c00_16(R, pc); break;
      case 17: np = f_736c00_17(R, pc); break;
      case 18: np = f_736c00_18(R, pc); break;
      case 19: np = f_736c00_19(R, pc); break;
      case 20: np = f_736c00_20(R, pc); break;
      case 21: np = f_736c00_21(R, pc); break;
      case 22: np = f_736c00_22(R, pc); break;
      case 23: np = f_736c00_23(R, pc); break;
      case 24: np = f_736c00_24(R, pc); break;
      case 25: np = f_736c00_25(R, pc); break;
      case 26: np = f_736c00_26(R, pc); break;
      case 27: np = f_736c00_27(R, pc); break;
      case 28: np = f_736c00_28(R, pc); break;
      case 29: np = f_736c00_29(R, pc); break;
      case 30: np = f_736c00_30(R, pc); break;
      case 31: np = f_736c00_31(R, pc); break;
      case 32: np = f_736c00_32(R, pc); break;
      case 33: np = f_736c00_33(R, pc); break;
      case 34: np = f_736c00_34(R, pc); break;
      case 35: np = f_736c00_35(R, pc); break;
      case 36: np = f_736c00_36(R, pc); break;
      case 37: np = f_736c00_37(R, pc); break;
      case 38: np = f_736c00_38(R, pc); break;
      case 39: np = f_736c00_39(R, pc); break;
      case 40: np = f_736c00_40(R, pc); break;
      case 41: np = f_736c00_41(R, pc); break;
      case 42: np = f_736c00_42(R, pc); break;
      case 43: np = f_736c00_43(R, pc); break;
      case 44: np = f_736c00_44(R, pc); break;
      case 45: np = f_736c00_45(R, pc); break;
      default: throw new Error(`f_736c00: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_736c00: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_736c00.shared = true;
