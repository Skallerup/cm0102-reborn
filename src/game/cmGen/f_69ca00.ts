// 0x69ca00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 54a110=0t, 54cdb0=2tc, 5e8290=9, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 68d1d0=0t, 68d1f0=1tc, 69ba50=2tc, 69c7e0=3c, 69d1b0=4c, 77bbe0=2tc, 785790=2tc, 785d40=3tc, 86df90=2c, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69ca00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69ca00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x69ca00:
        R.push(0xffffffff); // 69ca00: push -1
        R.push(0x95cd07); // 69ca02: push 0x95cd07
        R.eax = (0) | 0; // 69ca07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 69ca0d: push eax
        /* fs */ // 69ca0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 69ca15: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 69ca1b: push ebx
        R.push((R.ebp >>> 0)); // 69ca1c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 69ca1d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 69ca1f: push esi
        R.push((R.edi >>> 0)); // 69ca20: push edi
        R.ecx = (((R.esp + 0x36) | 0)) | 0; // 69ca21: lea ecx, [esp + 0x36]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 69ca25: call 0x54a110
        R.ecx = (((R.esp + 0x3e) | 0)) | 0; // 69ca2a: lea ecx, [esp + 0x3e]
        R.m.w32(((R.esp + 0x250) | 0) >>> 0, 0x0); // 69ca2e: mov dword ptr [esp + 0x250], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 69ca39: call 0x54a110
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 69ca3e: mov ebx, dword ptr [esp + 0x25c]
        R.m.w32(((R.esp + 0x250) | 0) >>> 0, 0x1); // 69ca45: mov dword ptr [esp + 0x250], 1
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69ca50: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ca53: test eax, eax
        if (R.zf) { pc = 0x69cc92; continue; } // 69ca55: je 0x69cc92
        pc = 0x69ca5b; continue;
      case 0x69ca5b:
        R.push(0x4); // 69ca5b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69ca5d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ca62: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ca65: test eax, eax
        if (R.zf) { pc = 0x69cc92; continue; } // 69ca67: je 0x69cc92
        pc = 0x69ca6d; continue;
      case 0x69ca6d:
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 69ca6d: mov edi, dword ptr [esp + 0x258]
        R.push((R.edi >>> 0)); // 69ca74: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ca75: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ca7a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ca7d: test eax, eax
        if (!R.zf) { pc = 0x69cc99; continue; } // 69ca7f: jne 0x69cc99
        pc = 0x69ca85; continue;
      case 0x69ca85:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69ca85: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ca88: test eax, eax
        if (R.zf) { pc = 0x69cad7; continue; } // 69ca8a: je 0x69cad7
        pc = 0x69ca8c; continue;
      case 0x69ca8c:
        R.eax = (R.m.u32(((R.ebx + 0x42) | 0) >>> 0)) | 0; // 69ca8c: mov eax, dword ptr [ebx + 0x42]
        R.ecx = (R.m.u32(((R.ebx + 0x3e) | 0) >>> 0)) | 0; // 69ca8f: mov ecx, dword ptr [ebx + 0x3e]
        R.push((R.eax >>> 0)); // 69ca92: push eax
        R.push((R.ecx >>> 0)); // 69ca93: push ecx
        R.ecx = (0xae2c90) | 0; // 69ca94: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69ca99: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xb4, 32); // 69ca9e: cmp eax, 0xb4
        if (!R.cL) { pc = 0x69cad7; continue; } // 69caa3: jge 0x69cad7
        pc = 0x69caa5; continue;
      case 0x69caa5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69caa5: mov al, byte ptr [ebx + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 69caa8: cmp al, 1
        if (R.cLE) { pc = 0x69cab1; continue; } // 69caaa: jle 0x69cab1
        pc = 0x69caac; continue;
      case 0x69caac:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 69caac: dec al
        R.m.w8(((R.ebx + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 69caae: mov byte ptr [ebx + 0x59], al
        pc = 0x69cab1; continue;
      case 0x69cab1:
        R.ecx = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 69cab1: movsx ecx, byte ptr [ebx + 0x59]
        R.eax = (0x55555556) | 0; // 69cab5: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69caba: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 69cabc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69cabe: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69cac1: add edx, eax
        R.push((R.edx >>> 0)); // 69cac3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69cac4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69cac9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69cacc: test eax, eax
        if (!R.zf) { pc = 0x69caf8; continue; } // 69cace: jne 0x69caf8
        pc = 0x69cad0; continue;
      case 0x69cad0:
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cad0: mov ecx, dword ptr [ebx + 0x39]
        R.push((R.edi >>> 0)); // 69cad3: push edi
        R.push((R.ecx >>> 0)); // 69cad4: push ecx
        pc = 0x69caf0; continue; // 69cad5: jmp 0x69caf0
      case 0x69cad7:
        R.edx = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 69cad7: movsx edx, byte ptr [ebx + 0x59]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 69cadb: add edx, 5
        R.push((R.edx >>> 0)); // 69cade: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69cadf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69cae4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69cae7: test eax, eax
        if (!R.zf) { pc = 0x69caf8; continue; } // 69cae9: jne 0x69caf8
        pc = 0x69caeb; continue;
      case 0x69caeb:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69caeb: mov eax, dword ptr [ebx + 0x39]
        R.push((R.edi >>> 0)); // 69caee: push edi
        R.push((R.eax >>> 0)); // 69caef: push eax
        pc = 0x69caf0; continue;
      case 0x69caf0:
        R.push((R.ebx >>> 0)); // 69caf0: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 69caf1: mov ecx, ebp
        R.call(0x69c7e0, { n: 3, thisEcx: false, calleeClean: true }); // 69caf3: call 0x69c7e0
        pc = 0x69caf8; continue;
      case 0x69caf8:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69caf8: mov eax, dword ptr [ebx + 0x39]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69cafb: mov cx, word ptr [eax + 0x80]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69cb02: mov eax, dword ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x80) | 0) >>> 0), 16); // 69cb04: cmp cx, word ptr [edi + 0x80]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cb0b: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cb0e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69cb11: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cb14: movsx edx, word ptr [eax + ecx + 6]
        R.esi = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 69cb19: lea esi, [eax + ecx + 6]
        if (R.cLE) { pc = 0x69cbbd; continue; } // 69cb1d: jle 0x69cbbd
        pc = 0x69cb23; continue;
      case 0x69cb23:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 69cb23: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cb27: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 69cb2b: fmul qword ptr [0x9689d8]
        R.ftol(); // 69cb31: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cb36: mov word ptr [esi], ax
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cb39: mov eax, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69cb3c: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cb3e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69cb41: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cb44: mov eax, dword ptr [ebp]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cb47: movsx ecx, word ptr [edx + eax + 8]
        R.esi = (((R.edx + R.eax + 0x8) | 0)) | 0; // 69cb4c: lea esi, [edx + eax + 8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69cb50: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cb54: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69cb58: fmul qword ptr [0x969040]
        R.ftol(); // 69cb5e: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cb63: mov word ptr [esi], ax
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cb66: mov edx, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cb69: mov eax, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cb6b: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69cb6e: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cb71: mov eax, dword ptr [ebp]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cb74: movsx ecx, word ptr [edx + eax + 0xa]
        R.esi = (((R.edx + R.eax + 0xa) | 0)) | 0; // 69cb79: lea esi, [edx + eax + 0xa]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69cb7d: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cb81: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 69cb85: fmul qword ptr [0x9689d8]
        R.ftol(); // 69cb8b: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cb90: mov word ptr [esi], ax
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cb93: mov edx, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cb96: mov eax, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cb98: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69cb9b: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cb9e: mov eax, dword ptr [ebp]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cba1: movsx ecx, word ptr [edx + eax + 0xc]
        R.esi = (((R.edx + R.eax + 0xc) | 0)) | 0; // 69cba6: lea esi, [edx + eax + 0xc]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69cbaa: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cbae: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 69cbb2: fmul qword ptr [0x9689d8]
        pc = 0x69cc52; continue; // 69cbb8: jmp 0x69cc52
      case 0x69cbbd:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 69cbbd: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cbc1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.975; // 69cbc5: fmul qword ptr [0x96a6d8]
        R.ftol(); // 69cbcb: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cbd0: mov word ptr [esi], ax
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cbd3: mov eax, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69cbd6: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cbd8: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69cbdb: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cbde: mov eax, dword ptr [ebp]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cbe1: movsx ecx, word ptr [edx + eax + 8]
        R.esi = (((R.edx + R.eax + 0x8) | 0)) | 0; // 69cbe6: lea esi, [edx + eax + 8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69cbea: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cbee: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 69cbf2: fmul qword ptr [0x9689d0]
        R.ftol(); // 69cbf8: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cbfd: mov word ptr [esi], ax
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cc00: mov edx, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cc03: mov eax, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cc05: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69cc08: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cc0b: mov eax, dword ptr [ebp]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cc0e: movsx ecx, word ptr [edx + eax + 0xa]
        R.esi = (((R.edx + R.eax + 0xa) | 0)) | 0; // 69cc13: lea esi, [edx + eax + 0xa]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69cc17: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cc1b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.975; // 69cc1f: fmul qword ptr [0x96a6d8]
        R.ftol(); // 69cc25: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cc2a: mov word ptr [esi], ax
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cc2d: mov edx, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cc30: mov eax, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cc32: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69cc35: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cc38: mov eax, dword ptr [ebp]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cc3b: movsx ecx, word ptr [edx + eax + 0xc]
        R.esi = (((R.edx + R.eax + 0xc) | 0)) | 0; // 69cc40: lea esi, [edx + eax + 0xc]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69cc44: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69cc48: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.975; // 69cc4c: fmul qword ptr [0x96a6d8]
        pc = 0x69cc52; continue;
      case 0x69cc52:
        R.ftol(); // 69cc52: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69cc57: mov word ptr [esi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69cc5a: mov al, byte ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 69cc5e: mov edx, dword ptr [esp + 0x26]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69cc62: test al, al
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.edx >>> 0)); // 69cc64: mov dword ptr [esp + 0x22], edx
        if (!R.zf) { pc = 0x69cc6f; continue; } // 69cc68: jne 0x69cc6f
        pc = 0x69cc6a; continue;
      case 0x69cc6a:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 69cc6a: mov byte ptr [esp + 0x20], 1
        pc = 0x69cc6f; continue;
      case 0x69cc6f:
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 69cc6f: mov ecx, dword ptr [ebx + 0x39]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 69cc72: lea eax, [esp + 0x14]
        R.push(0xae2c90); // 69cc76: push 0xae2c90
        R.push((R.eax >>> 0)); // 69cc7b: push eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69cc7c: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69cc7e: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69cc81: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69cc84: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x20) | 0)) | 0; // 69cc87: lea ecx, [eax + ecx + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 69cc8b: call 0x417c10
        pc = 0x69cc99; continue; // 69cc90: jmp 0x69cc99
      case 0x69cc92:
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 69cc92: mov edi, dword ptr [esp + 0x258]
        pc = 0x69cc99; continue;
      case 0x69cc99:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69cc99: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69cc9f: mov eax, dword ptr [ebx]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 69cca1: add edx, -0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 69cca4: cmp eax, edx
        if (R.cL) { pc = 0x69ccde; continue; } // 69cca6: jl 0x69ccde
        pc = 0x69cca8; continue;
      case 0x69cca8:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 69cca8: mov eax, dword ptr [ebx + 0x69]
        R.ecx = (0x5dc) | 0; // 69ccab: mov ecx, 0x5dc
        R.sub(R.m.u16(((R.eax + 0x8) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69ccb0: cmp word ptr [eax + 8], cx
        if (!R.cL) { pc = 0x69ccba; continue; } // 69ccb4: jge 0x69ccba
        pc = 0x69ccb6; continue;
      case 0x69ccb6:
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69ccb6: mov word ptr [eax + 8], cx
        pc = 0x69ccba; continue;
      case 0x69ccba:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 69ccba: mov eax, dword ptr [ebx + 0x69]
        R.ecx = (0x4e2) | 0; // 69ccbd: mov ecx, 0x4e2
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69ccc2: cmp word ptr [eax + 0xa], cx
        if (!R.cL) { pc = 0x69cccc; continue; } // 69ccc6: jge 0x69cccc
        pc = 0x69ccc8; continue;
      case 0x69ccc8:
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69ccc8: mov word ptr [eax + 0xa], cx
        pc = 0x69cccc; continue;
      case 0x69cccc:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 69cccc: mov eax, dword ptr [ebx + 0x69]
        R.ecx = (0xfa) | 0; // 69cccf: mov ecx, 0xfa
        R.sub(R.m.u16(((R.eax + 0xc) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69ccd4: cmp word ptr [eax + 0xc], cx
        if (!R.cL) { pc = 0x69ccde; continue; } // 69ccd8: jge 0x69ccde
        pc = 0x69ccda; continue;
      case 0x69ccda:
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69ccda: mov word ptr [eax + 0xc], cx
        pc = 0x69ccde; continue;
      case 0x69ccde:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 69ccde: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69cce1: test eax, eax
        if (R.zf) { pc = 0x69ccf8; continue; } // 69cce3: je 0x69ccf8
        pc = 0x69cce5; continue;
      case 0x69cce5:
        R.push(0x5); // 69cce5: push 5
        R.push(0x0); // 69cce7: push 0
        R.push((R.edi >>> 0)); // 69cce9: push edi
        R.push((R.ebx >>> 0)); // 69ccea: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 69cceb: mov ecx, ebp
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 69cced: call 0x69d1b0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 69ccf2: mov dword ptr [esp + 0x14], eax
        pc = 0x69cd00; continue; // 69ccf6: jmp 0x69cd00
      case 0x69ccf8:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xfffc2f70); // 69ccf8: mov dword ptr [esp + 0x14], 0xfffc2f70
        pc = 0x69cd00; continue;
      case 0x69cd00:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69cd00: mov eax, dword ptr [ebp + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 69cd03: xor esi, esi
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 69cd05: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 69cd08: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69cd0b: mov ecx, dword ptr [ebp + 8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 69cd0e: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x69cd3c; continue; } // 69cd11: jle 0x69cd3c
        pc = 0x69cd13; continue;
      case 0x69cd13:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 69cd13: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69cd18: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69cd1a: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x69cdb3; continue; } // 69cd1e: je 0x69cdb3
        pc = 0x69cd24; continue;
      case 0x69cd24:
        R.edx = (R.m.u32(((R.eax + 0xe) | 0) >>> 0)) | 0; // 69cd24: mov edx, dword ptr [eax + 0xe]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69cd27: mov ecx, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 69cd29: cmp edx, ecx
        if (R.zf) { pc = 0x69ce1b; continue; } // 69cd2b: je 0x69ce1b
        pc = 0x69cd31; continue;
      case 0x69cd31:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69cd31: mov ecx, dword ptr [ebp + 8]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 69cd34: inc esi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cd35: movsx eax, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 69cd38: cmp esi, eax
        if (R.cL) { pc = 0x69cd13; continue; } // 69cd3a: jl 0x69cd13
        pc = 0x69cd3c; continue;
      case 0x69cd3c:
        R.push(0x0); // 69cd3c: push 0
        R.push((R.edi >>> 0)); // 69cd3e: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69cd3f: mov ecx, ebp
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 69cd41: call 0x69ba50
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69cd46: mov eax, dword ptr [ebp + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 69cd49: xor esi, esi
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 69cd4b: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 69cd4e: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69cd51: mov ecx, dword ptr [ebp + 8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 69cd54: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x69cd82; continue; } // 69cd57: jle 0x69cd82
        pc = 0x69cd59; continue;
      case 0x69cd59:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 69cd59: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69cd5e: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69cd60: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x69cea8; continue; } // 69cd64: je 0x69cea8
        pc = 0x69cd6a; continue;
      case 0x69cd6a:
        R.ecx = (R.m.u32(((R.eax + 0xe) | 0) >>> 0)) | 0; // 69cd6a: mov ecx, dword ptr [eax + 0xe]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69cd6d: mov edx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 69cd6f: cmp ecx, edx
        if (R.zf) { pc = 0x69cedd; continue; } // 69cd71: je 0x69cedd
        pc = 0x69cd77; continue;
      case 0x69cd77:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69cd77: mov ecx, dword ptr [ebp + 8]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 69cd7a: inc esi
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 69cd7b: movsx edx, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 69cd7e: cmp esi, edx
        if (R.cL) { pc = 0x69cd59; continue; } // 69cd80: jl 0x69cd59
        pc = 0x69cd82; continue;
      case 0x69cd82:
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 69cd82: lea ecx, [esp + 0x148]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 69cd89: lea edx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 69cd8d: push ecx
        R.push((R.edx >>> 0)); // 69cd8e: push edx
        R.push(0x0); // 69cd8f: push 0
        R.push(0x0); // 69cd91: push 0
        R.push(0x9f18a4); // 69cd93: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69cd98: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69cd9d: add esp, 0x14
        R.eax = (((R.esp + 0x148) | 0)) | 0; // 69cda0: lea eax, [esp + 0x148]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 69cda7: lea ecx, [esp + 0x48]
        R.push(0x30a8); // 69cdab: push 0x30a8
        R.push((R.eax >>> 0)); // 69cdb0: push eax
        pc = 0x69cde2; continue; // 69cdb1: jmp 0x69cde2
      case 0x69cdb3:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 69cdb3: lea ecx, [esp + 0x48]
        R.edx = (((R.esp + 0x148) | 0)) | 0; // 69cdb7: lea edx, [esp + 0x148]
        R.push((R.ecx >>> 0)); // 69cdbe: push ecx
        R.push((R.edx >>> 0)); // 69cdbf: push edx
        R.push(0x0); // 69cdc0: push 0
        R.push(0x0); // 69cdc2: push 0
        R.push(0x9f18a4); // 69cdc4: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69cdc9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69cdce: add esp, 0x14
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 69cdd1: lea eax, [esp + 0x48]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 69cdd5: lea ecx, [esp + 0x148]
        R.push(0x307e); // 69cddc: push 0x307e
        R.push((R.eax >>> 0)); // 69cde1: push eax
        pc = 0x69cde2; continue;
      case 0x69cde2:
        R.push((R.ecx >>> 0)); // 69cde2: push ecx
        pc = 0x69cde3; continue;
      case 0x69cde3:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69cde3: call 0x90d130
        R.push((R.eax >>> 0)); // 69cde8: push eax
        R.push(0x9870e8); // 69cde9: push 0x9870e8
        R.push(0xae24d0); // 69cdee: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69cdf3: call 0x944c9f
        R.push(0x0); // 69cdf8: push 0
        R.push(0xae24d0); // 69cdfa: push 0xae24d0
        R.push(0x9870e0); // 69cdff: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ce04: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69ce09: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69ce0c: mov dword ptr [0xb67a34], 0
        pc = 0x69d03c; continue; // 69ce16: jmp 0x69d03c
      case 0x69ce1b:
        R.ecx = (0x9) | 0; // 69ce1b: mov ecx, 9
        R.esi = ((R.eax >>> 0)) | 0; // 69ce20: mov esi, eax
        R.edi = (((R.esp + 0x20) | 0)) | 0; // 69ce22: lea edi, [esp + 0x20]
        R.str('rep movsd'); // 69ce26: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 69ce28: movsw word ptr es:[edi], word ptr [esi]
        pc = 0x69ce2a; continue;
      case 0x69ce2a:
        R.edx = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 69ce2a: mov edx, dword ptr [eax + 0xa]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69ce2d: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69ce2f: cmp edx, eax
        if (!R.zf) { pc = 0x69cfa7; continue; } // 69ce31: jne 0x69cfa7
        pc = 0x69ce37; continue;
      case 0x69ce37:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 69ce37: mov eax, dword ptr [esp + 0x258]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 69ce3e: mov ecx, dword ptr [0xdd7f00]
        R.push(0x0); // 69ce44: push 0
        R.push((R.eax >>> 0)); // 69ce46: push eax
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 69ce47: mov byte ptr [esp + 0x1b], 0
        R.call(0x86df90, { n: 2, thisEcx: false, calleeClean: true }); // 69ce4c: call 0x86df90
        R.edi = ((R.eax >>> 0)) | 0; // 69ce51: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69ce53: test edi, edi
        if (R.zf) { pc = 0x69cf64; continue; } // 69ce55: je 0x69cf64
        pc = 0x69ce5b; continue;
      case 0x69ce5b:
        R.ecx = (R.m.u32(((R.edi + 0x6) | 0) >>> 0)) | 0; // 69ce5b: mov ecx, dword ptr [edi + 6]
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 69ce5e: mov dword ptr [edi + 0xa], ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 69ce61: mov ecx, edi
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 69ce63: call 0x68d1d0
        R.esi = ((R.eax >>> 0)) | 0; // 69ce68: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 69ce6a: test esi, esi
        if (R.zf) { pc = 0x69cefa; continue; } // 69ce6c: je 0x69cefa
        pc = 0x69ce72; continue;
      case 0x69ce72:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 69ce72: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69ce75: mov eax, dword ptr [esi]
        R.push((R.edx >>> 0)); // 69ce77: push edx
        R.push((R.eax >>> 0)); // 69ce78: push eax
        R.ecx = (0xae2c90) | 0; // 69ce79: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69ce7e: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xb4, 32); // 69ce83: cmp eax, 0xb4
        if (!R.cL) { pc = 0x69ce99; continue; } // 69ce88: jge 0x69ce99
        pc = 0x69ce8a; continue;
      case 0x69ce8a:
        R.sub(R.m.u8(((R.esi + 0x8) | 0) >>> 0), 0x96, 8); // 69ce8a: cmp byte ptr [esi + 8], 0x96
        if (!R.zf) { pc = 0x69ce99; continue; } // 69ce8e: jne 0x69ce99
        pc = 0x69ce90; continue;
      case 0x69ce90:
        R.ecx = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 69ce90: mov ecx, dword ptr [esi + 9]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69ce93: mov eax, dword ptr [ebx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69ce95: cmp ecx, eax
        if (R.zf) { pc = 0x69cef5; continue; } // 69ce97: je 0x69cef5
        pc = 0x69ce99; continue;
      case 0x69ce99:
        R.ecx = ((R.edi >>> 0)) | 0; // 69ce99: mov ecx, edi
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 69ce9b: call 0x68d1d0
        R.esi = ((R.eax >>> 0)) | 0; // 69cea0: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 69cea2: test esi, esi
        if (!R.zf) { pc = 0x69ce72; continue; } // 69cea4: jne 0x69ce72
        pc = 0x69cea6; continue;
      case 0x69cea6:
        pc = 0x69cefa; continue; // 69cea6: jmp 0x69cefa
      case 0x69cea8:
        R.eax = (((R.esp + 0x148) | 0)) | 0; // 69cea8: lea eax, [esp + 0x148]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 69ceaf: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 69ceb3: push eax
        R.push((R.ecx >>> 0)); // 69ceb4: push ecx
        R.push(0x0); // 69ceb5: push 0
        R.push(0x0); // 69ceb7: push 0
        R.push(0x9f18a4); // 69ceb9: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69cebe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69cec3: add esp, 0x14
        R.edx = (((R.esp + 0x148) | 0)) | 0; // 69cec6: lea edx, [esp + 0x148]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 69cecd: lea eax, [esp + 0x48]
        R.push(0x3099); // 69ced1: push 0x3099
        R.push((R.edx >>> 0)); // 69ced6: push edx
        R.push((R.eax >>> 0)); // 69ced7: push eax
        pc = 0x69cde3; continue; // 69ced8: jmp 0x69cde3
      case 0x69cedd:
        R.ecx = (0x9) | 0; // 69cedd: mov ecx, 9
        R.esi = ((R.eax >>> 0)) | 0; // 69cee2: mov esi, eax
        R.edi = (((R.esp + 0x20) | 0)) | 0; // 69cee4: lea edi, [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69cee8: mov eax, dword ptr [esp + 0x1c]
        R.str('rep movsd'); // 69ceec: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 69ceee: movsw word ptr es:[edi], word ptr [esi]
        pc = 0x69ce2a; continue; // 69cef0: jmp 0x69ce2a
      case 0x69cef5:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 69cef5: mov byte ptr [esp + 0x13], 1
        pc = 0x69cefa; continue;
      case 0x69cefa:
        R.ecx = ((R.edi >>> 0)) | 0; // 69cefa: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 69cefc: call 0x68d040
        R.push((R.edi >>> 0)); // 69cf01: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 69cf02: call 0x944c94
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69cf07: mov al, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69cf0b: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69cf0e: test al, al
        if (R.zf) { pc = 0x69cf64; continue; } // 69cf10: je 0x69cf64
        pc = 0x69cf12; continue;
      case 0x69cf12:
        R.push(0x0); // 69cf12: push 0
        R.push(0x1773); // 69cf14: push 0x1773
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cf19: lea ecx, [esp + 0x50]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 69cf1d: call 0x77bbe0
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 69cf22: mov edx, dword ptr [esp + 0x258]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 69cf29: lea ecx, [esp + 0x48]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x2); // 69cf2d: mov byte ptr [esp + 0x250], 2
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cf35: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 69cf37: push eax
        R.push(0x0); // 69cf38: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69cf3a: call 0x785790
        R.push(0x1); // 69cf3f: push 1
        R.push(0x1); // 69cf41: push 1
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cf43: lea ecx, [esp + 0x50]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69cf47: call 0x785790
        R.push(0x0); // 69cf4c: push 0
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 69cf4e: lea ecx, [esp + 0x4c]
        R.push((R.ebx >>> 0)); // 69cf52: push ebx
        R.push((R.ecx >>> 0)); // 69cf53: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 69cf54: mov ecx, dword ptr [0xb7431c]
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 69cf5a: call 0x785d40
        pc = 0x69d03c; continue; // 69cf5f: jmp 0x69d03c
      case 0x69cf64:
        R.push(0x0); // 69cf64: push 0
        R.push(0x1773); // 69cf66: push 0x1773
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cf6b: lea ecx, [esp + 0x50]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 69cf6f: call 0x77bbe0
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 69cf74: mov edx, dword ptr [esp + 0x258]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 69cf7b: lea ecx, [esp + 0x48]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x3); // 69cf7f: mov byte ptr [esp + 0x250], 3
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cf87: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 69cf89: push eax
        R.push(0x0); // 69cf8a: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69cf8c: call 0x785790
        R.push(0x0); // 69cf91: push 0
        R.push(0x1); // 69cf93: push 1
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cf95: lea ecx, [esp + 0x50]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69cf99: call 0x785790
        R.push(0x0); // 69cf9e: push 0
        R.push((R.ebx >>> 0)); // 69cfa0: push ebx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cfa1: lea ecx, [esp + 0x50]
        pc = 0x69cfe8; continue; // 69cfa5: jmp 0x69cfe8
      case 0x69cfa7:
        R.push(0x0); // 69cfa7: push 0
        R.push(0x1773); // 69cfa9: push 0x1773
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cfae: lea ecx, [esp + 0x50]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 69cfb2: call 0x77bbe0
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 69cfb7: mov edx, dword ptr [esp + 0x258]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 69cfbe: lea ecx, [esp + 0x48]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x4); // 69cfc2: mov byte ptr [esp + 0x250], 4
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69cfca: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 69cfcc: push eax
        R.push(0x0); // 69cfcd: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69cfcf: call 0x785790
        R.push(0x0); // 69cfd4: push 0
        R.push(0x1); // 69cfd6: push 1
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cfd8: lea ecx, [esp + 0x50]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69cfdc: call 0x785790
        R.push(0x0); // 69cfe1: push 0
        R.push((R.ebx >>> 0)); // 69cfe3: push ebx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 69cfe4: lea ecx, [esp + 0x50]
        pc = 0x69cfe8; continue;
      case 0x69cfe8:
        R.push((R.ecx >>> 0)); // 69cfe8: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 69cfe9: mov ecx, dword ptr [0xb7431c]
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 69cfef: call 0x785d40
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69cff4: mov esi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x32) | 0) >>> 0)) | 0; // 69cff8: mov eax, dword ptr [esp + 0x32]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 69cffc: cmp esi, eax
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x1); // 69cffe: mov byte ptr [esp + 0x250], 1
        if (R.cLE) { pc = 0x69d03c; continue; } // 69d006: jle 0x69d03c
        pc = 0x69d008; continue;
      case 0x69d008:
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69d008: mov ebx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69d00a: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69d00e: xor edx, edx
        R.ecx = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 69d010: mov ecx, dword ptr [eax + 6]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 69d013: test ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 69d015: sete dl
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 69d018: cmp edx, ecx
        if (R.zf) { pc = 0x69d03c; continue; } // 69d01a: je 0x69d03c
        pc = 0x69d01c; continue;
      case 0x69d01c:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69d01c: mov ecx, dword ptr [ebp + 8]
        R.push((R.eax >>> 0)); // 69d01f: push eax
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.ebx >>> 0)); // 69d020: mov dword ptr [esp + 0x2a], ebx
        R.m.w32(((R.esp + 0x36) | 0) >>> 0, (R.esi >>> 0)); // 69d024: mov dword ptr [esp + 0x36], esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 69d028: call 0x68d1f0
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 69d02d: mov ecx, dword ptr [ebp + 8]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 69d030: lea eax, [esp + 0x20]
        R.push(0x26); // 69d034: push 0x26
        R.push((R.eax >>> 0)); // 69d036: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 69d037: call 0x68d0d0
        pc = 0x69d03c; continue;
      case 0x69d03c:
        R.ecx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 69d03c: mov ecx, dword ptr [esp + 0x248]
        R.edi = (R.pop()) | 0; // 69d043: pop edi
        R.esi = (R.pop()) | 0; // 69d044: pop esi
        R.ebp = (R.pop()) | 0; // 69d045: pop ebp
        R.ebx = (R.pop()) | 0; // 69d046: pop ebx
        /* fs */ // 69d047: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x244, 32)) | 0; // 69d04e: add esp, 0x244
        return R.ret(2); // 69d054: ret 8
      default: throw new Error(`f_69ca00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
