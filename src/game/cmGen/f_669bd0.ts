// 0x669bd0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 44 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };

function f_669bd0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 669bd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669bd0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 669bd0: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x95c658); // 669bd2: push 0x95c658
        eax = 0; // 669bd7: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669bdd: push eax
        /* fs */ // 669bde: mov dword ptr fs:[0], esp
        esp = ((esp - 0x20) | 0) | 0; // 669be5: sub esp, 0x20
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 669be8: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 669be9: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 669bea: push edi
        ecx = (((esp + 0x1c) | 0)) | 0; // 669beb: lea ecx, [esp + 0x1c]
        edi = 0xb63e38; // 669bef: mov edi, 0xb63e38
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669bf4: call 0x54a110
        ebx = m.s32((esp + 0x3c /*arg0*/) >>> 0); // 669bf9: mov ebx, dword ptr [esp + 0x3c]
        m.w32((esp + 0x34 /*loc4*/) >>> 0, 0x0); // 669bfd: mov dword ptr [esp + 0x34], 0
        edx = m.s32((ebx + 0x53) >>> 0); // 669c05: mov edx, dword ptr [ebx + 0x53]
        fr = (edx & edx) | 0; fk = 10; // 669c08: test edx, edx
        if (fr === 0) { pc = 10; continue; } // 669c0a: je 0x669c85
        { pc = 1; continue; }
      case 1: // 669c0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c0c, R); }
        ecx = 0; // 669c0c: xor ecx, ecx
        eax = 0xb63d60; // 669c0e: mov eax, 0xb63d60
        { pc = 2; continue; }
      case 2: // 669c13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c13, R); }
        fa = m.s32((eax) >>> 0); fb = edx; fk = 2; // 669c13: cmp dword ptr [eax], edx
        if (fa === fb) { pc = 5; continue; } // 669c15: je 0x669c24
        { pc = 3; continue; }
      case 3: // 669c17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c17, R); }
        eax = ((eax + 0x48) | 0) | 0; // 669c17: add eax, 0x48
        ecx = ((ecx + 1) | 0) | 0; // 669c1a: inc ecx
        fa = eax; fb = 0xb64738; fk = 2; // 669c1b: cmp eax, 0xb64738
        if (fa < fb) { pc = 2; continue; } // 669c20: jl 0x669c13
        { pc = 4; continue; }
      case 4: // 669c22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c22, R); }
        { pc = 10; continue; } // 669c22: jmp 0x669c85
      case 5: // 669c24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c24, R); }
        eax = (((ecx + ecx * 8) | 0)) | 0; // 669c24: lea eax, [ecx + ecx*8]
        ecx = (((esp + 0xc) | 0)) | 0; // 669c27: lea ecx, [esp + 0xc]
        edi = (((eax * 8 + 0xb63d60) | 0)) | 0; // 669c2b: lea edi, [eax*8 + 0xb63d60]
        esi = (((edi + 0x39) | 0)) | 0; // 669c32: lea esi, [edi + 0x39]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 669c35: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669c36: push ecx
        ecx = (((esp + 0x24) | 0)) | 0; // 669c37: lea ecx, [esp + 0x24]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669c3b: call 0x417c10
        ecx = (ecx & -65536) | (((m.u16((esi + 0xb) >>> 0)) & 0xffff) << 0); // 669c40: mov cx, word ptr [esi + 0xb]
        edx = (edx & -65536) | (((m.u16((esi + 0x8) >>> 0)) & 0xffff) << 0); // 669c44: mov dx, word ptr [esi + 8]
        eax = (eax & -256) | (((m.u8((esi + 0xa) >>> 0)) & 0xff) << 0); // 669c48: mov al, byte ptr [esi + 0xa]
        m.w16((esp + 0x27 /*loc11*/) >>> 0, (ecx & 0xffff)); // 669c4b: mov word ptr [esp + 0x27], cx
        ecx = m.s32((ebx + 0x1db) >>> 0); // 669c50: mov ecx, dword ptr [ebx + 0x1db]
        m.w16((esp + 0x24 /*loc14*/) >>> 0, (edx & 0xffff)); // 669c56: mov word ptr [esp + 0x24], dx
        edx = (edx & -65536) | (((m.u16((esi + 0xd) >>> 0)) & 0xffff) << 0); // 669c5b: mov dx, word ptr [esi + 0xd]
        fa = ecx; fb = -1; fk = 2; // 669c5f: cmp ecx, -1
        m.w8((esp + 0x26 /*loc12*/) >>> 0, (eax & 0xff)); // 669c62: mov byte ptr [esp + 0x26], al
        m.w16((esp + 0x29 /*locf*/) >>> 0, (edx & 0xffff)); // 669c66: mov word ptr [esp + 0x29], dx
        if (fa === fb) { pc = 10; continue; } // 669c6b: je 0x669c85
        { pc = 6; continue; }
      case 6: // 669c6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c6d, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 669c6d: cmp al, 3
        if (fa === fb) { pc = 9; continue; } // 669c6f: je 0x669c79
        { pc = 7; continue; }
      case 7: // 669c71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c71, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 669c71: cmp al, 4
        if (fa === fb) { pc = 9; continue; } // 669c73: je 0x669c79
        { pc = 8; continue; }
      case 8: // 669c75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c75, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 669c75: cmp al, 5
        if (fa !== fb) { pc = 10; continue; } // 669c77: jne 0x669c85
        { pc = 9; continue; }
      case 9: // 669c79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c79, R); }
        m.w8((esp + 0x26 /*loc12*/) >>> 0, 0x4); // 669c79: mov byte ptr [esp + 0x26], 4
        m.w16((esp + 0x24 /*loc14*/) >>> 0, 0x1e); // 669c7e: mov word ptr [esp + 0x24], 0x1e
        { pc = 10; continue; }
      case 10: // 669c85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c85, R); }
        eax = (eax & -65536) | (((m.u16((edi + 0x2a) >>> 0)) & 0xffff) << 0); // 669c85: mov ax, word ptr [edi + 0x2a]
        ecx = (ecx & -65536) | (((m.u16((esp + 0x1c /*loc1c*/) >>> 0)) & 0xffff) << 0); // 669c89: mov cx, word ptr [esp + 0x1c]
        edx = m.s32(0xae2c90 /*TODAY*/); // 669c8e: mov edx, dword ptr [0xae2c90]
        fa = (eax & 0xffff); fb = (ecx & 0xffff); fk = 1; // 669c94: cmp ax, cx
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 26; continue; } // 669c97: jle 0x669de7
        { pc = 11; continue; }
      case 11: // 669c9d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669c9d, R); }
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 669c9d: cmp dx, ax
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 16; continue; } // 669ca0: jle 0x669d09
        { pc = 12; continue; }
      case 12: // 669ca2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669ca2, R); }
        esi = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669ca2: mov esi, dword ptr [esp + 0x40]
        fr = (esi & esi) | 0; fk = 10; // 669ca6: test esi, esi
        if (fr === 0) { pc = 14; continue; } // 669ca8: je 0x669cd2
        { pc = 13; continue; }
      case 13: // 669caa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669caa, R); }
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669caa: mov cx, word ptr [0xae2c92]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (ecx & 0xffff)); // 669cb1: mov word ptr [esp + 0x40], cx
        ecx = (((esp + 0xc) | 0)) | 0; // 669cb6: lea ecx, [esp + 0xc]
        edx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669cba: mov edx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669cbe: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669cbf: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669cc0: call 0x549ef0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669cc5: push eax
        eax = (((esp + 0x18) | 0)) | 0; // 669cc6: lea eax, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669cca: push eax
        ecx = esi; // 669ccb: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669ccd: call 0x417c10
        { pc = 14; continue; }
      case 14: // 669cd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669cd2, R); }
        esi = m.s32((esp + 0x44 /*arg2*/) >>> 0); // 669cd2: mov esi, dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 669cd6: test esi, esi
        if (fr === 0) { pc = 43; continue; } // 669cd8: je 0x669f2c
        { pc = 15; continue; }
      case 15: // 669cde
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669cde, R); }
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669cde: mov cx, word ptr [0xae2c92]
        eax = m.s32((esp + 0x1c /*loc1c*/) >>> 0); // 669ce5: mov eax, dword ptr [esp + 0x1c]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (ecx & 0xffff)); // 669ce9: mov word ptr [esp + 0x40], cx
        ecx = (((esp + 0x14) | 0)) | 0; // 669cee: lea ecx, [esp + 0x14]
        edx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669cf2: mov edx, dword ptr [esp + 0x40]
        edx = ((edx + 1) | 0) | 0; // 669cf6: inc edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669cf7: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669cf8: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669cf9: call 0x549ef0
        ecx = (((esp + 0xc) | 0)) | 0; // 669cfe: lea ecx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d02: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669d03: push ecx
        { pc = 42; continue; } // 669d04: jmp 0x669f25
      case 16: // 669d09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d09, R); }
        esi = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669d09: mov esi, dword ptr [esp + 0x40]
        fa = (edx & 0xffff); fb = (ecx & 0xffff); fk = 1; // 669d0d: cmp dx, cx
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 21; continue; } // 669d10: jge 0x669d73
        { pc = 17; continue; }
      case 17: // 669d12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d12, R); }
        fr = (esi & esi) | 0; fk = 10; // 669d12: test esi, esi
        if (fr === 0) { pc = 19; continue; } // 669d14: je 0x669d3f
        { pc = 18; continue; }
      case 18: // 669d16
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d16, R); }
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669d16: mov dx, word ptr [0xae2c92]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (edx & 0xffff)); // 669d1d: mov word ptr [esp + 0x40], dx
        ecx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669d22: mov ecx, dword ptr [esp + 0x40]
        ecx = ((ecx - 1) | 0) | 0; // 669d26: dec ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669d27: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d28: push eax
        ecx = (((esp + 0x1c) | 0)) | 0; // 669d29: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669d2d: call 0x549ef0
        edx = (((esp + 0xc) | 0)) | 0; // 669d32: lea edx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d36: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669d37: push edx
        ecx = esi; // 669d38: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669d3a: call 0x417c10
        { pc = 19; continue; }
      case 19: // 669d3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d3f, R); }
        esi = m.s32((esp + 0x44 /*arg2*/) >>> 0); // 669d3f: mov esi, dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 669d43: test esi, esi
        if (fr === 0) { pc = 43; continue; } // 669d45: je 0x669f2c
        { pc = 20; continue; }
      case 20: // 669d4b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d4b, R); }
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669d4b: mov ax, word ptr [0xae2c92]
        edx = m.s32((esp + 0x1c /*loc1c*/) >>> 0); // 669d51: mov edx, dword ptr [esp + 0x1c]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (eax & 0xffff)); // 669d55: mov word ptr [esp + 0x40], ax
        ecx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669d5a: mov ecx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669d5e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669d5f: push edx
        ecx = (((esp + 0x1c) | 0)) | 0; // 669d60: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669d64: call 0x549ef0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d69: push eax
        eax = (((esp + 0x10) | 0)) | 0; // 669d6a: lea eax, [esp + 0x10]
        { pc = 41; continue; } // 669d6e: jmp 0x669f24
      case 21: // 669d73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d73, R); }
        fr = (esi & esi) | 0; fk = 10; // 669d73: test esi, esi
        if (fr === 0) { pc = 23; continue; } // 669d75: je 0x669d9f
        { pc = 22; continue; }
      case 22: // 669d77
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d77, R); }
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669d77: mov cx, word ptr [0xae2c92]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (ecx & 0xffff)); // 669d7e: mov word ptr [esp + 0x40], cx
        ecx = (((esp + 0x14) | 0)) | 0; // 669d83: lea ecx, [esp + 0x14]
        edx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669d87: mov edx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669d8b: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d8c: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669d8d: call 0x549ef0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d92: push eax
        eax = (((esp + 0x10) | 0)) | 0; // 669d93: lea eax, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669d97: push eax
        ecx = esi; // 669d98: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669d9a: call 0x417c10
        { pc = 23; continue; }
      case 23: // 669d9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669d9f, R); }
        esi = m.s32((esp + 0x44 /*arg2*/) >>> 0); // 669d9f: mov esi, dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 669da3: test esi, esi
        if (fr === 0) { pc = 25; continue; } // 669da5: je 0x669dd3
        { pc = 24; continue; }
      case 24: // 669da7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669da7, R); }
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669da7: mov cx, word ptr [0xae2c92]
        eax = m.s32((esp + 0x1c /*loc1c*/) >>> 0); // 669dae: mov eax, dword ptr [esp + 0x1c]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (ecx & 0xffff)); // 669db2: mov word ptr [esp + 0x40], cx
        ecx = (((esp + 0x14) | 0)) | 0; // 669db7: lea ecx, [esp + 0x14]
        edx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669dbb: mov edx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669dbf: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669dc0: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669dc1: call 0x549ef0
        ecx = (((esp + 0xc) | 0)) | 0; // 669dc6: lea ecx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669dca: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669dcb: push ecx
        ecx = esi; // 669dcc: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669dce: call 0x417c10
        { pc = 25; continue; }
      case 25: // 669dd3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669dd3, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669dd3: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669dd4: pop esi
        eax = 0; // 669dd5: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669dd7: pop ebx
        ecx = m.s32((esp + 0x20 /*locc*/) >>> 0); // 669dd8: mov ecx, dword ptr [esp + 0x20]
        /* fs */ // 669ddc: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x2c) | 0) | 0; // 669de3: add esp, 0x2c
        R.retN = 0; R.rv = eax; pc = -1; break out; // 669de6: ret
      case 26: // 669de7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669de7, R); }
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 669de7: cmp dx, ax
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 32; continue; } // 669dea: jge 0x669e63
        { pc = 27; continue; }
      case 27: // 669dec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669dec, R); }
        esi = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669dec: mov esi, dword ptr [esp + 0x40]
        fr = (esi & esi) | 0; fk = 10; // 669df0: test esi, esi
        if (fr === 0) { pc = 29; continue; } // 669df2: je 0x669e1c
        { pc = 28; continue; }
      case 28: // 669df4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669df4, R); }
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669df4: mov dx, word ptr [0xae2c92]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (edx & 0xffff)); // 669dfb: mov word ptr [esp + 0x40], dx
        ecx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669e00: mov ecx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669e04: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e05: push eax
        ecx = (((esp + 0x1c) | 0)) | 0; // 669e06: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669e0a: call 0x549ef0
        edx = (((esp + 0xc) | 0)) | 0; // 669e0f: lea edx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e13: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669e14: push edx
        ecx = esi; // 669e15: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669e17: call 0x417c10
        { pc = 29; continue; }
      case 29: // 669e1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e1c, R); }
        esi = m.s32((esp + 0x44 /*arg2*/) >>> 0); // 669e1c: mov esi, dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 669e20: test esi, esi
        if (fr === 0) { pc = 31; continue; } // 669e22: je 0x669e4f
        { pc = 30; continue; }
      case 30: // 669e24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e24, R); }
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669e24: mov ax, word ptr [0xae2c92]
        edx = m.s32((esp + 0x1c /*loc1c*/) >>> 0); // 669e2a: mov edx, dword ptr [esp + 0x1c]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (eax & 0xffff)); // 669e2e: mov word ptr [esp + 0x40], ax
        ecx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669e33: mov ecx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669e37: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669e38: push edx
        ecx = (((esp + 0x1c) | 0)) | 0; // 669e39: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669e3d: call 0x549ef0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e42: push eax
        eax = (((esp + 0x10) | 0)) | 0; // 669e43: lea eax, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e47: push eax
        ecx = esi; // 669e48: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669e4a: call 0x417c10
        { pc = 31; continue; }
      case 31: // 669e4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e4f, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669e4f: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669e50: pop esi
        eax = 0; // 669e51: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669e53: pop ebx
        ecx = m.s32((esp + 0x20 /*locc*/) >>> 0); // 669e54: mov ecx, dword ptr [esp + 0x20]
        /* fs */ // 669e58: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x2c) | 0) | 0; // 669e5f: add esp, 0x2c
        R.retN = 0; R.rv = eax; pc = -1; break out; // 669e62: ret
      case 32: // 669e63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e63, R); }
        esi = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669e63: mov esi, dword ptr [esp + 0x40]
        fa = (edx & 0xffff); fb = (ecx & 0xffff); fk = 1; // 669e67: cmp dx, cx
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 37; continue; } // 669e6a: jle 0x669ecd
        { pc = 33; continue; }
      case 33: // 669e6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e6c, R); }
        fr = (esi & esi) | 0; fk = 10; // 669e6c: test esi, esi
        if (fr === 0) { pc = 35; continue; } // 669e6e: je 0x669e99
        { pc = 34; continue; }
      case 34: // 669e70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e70, R); }
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669e70: mov cx, word ptr [0xae2c92]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (ecx & 0xffff)); // 669e77: mov word ptr [esp + 0x40], cx
        ecx = (((esp + 0x14) | 0)) | 0; // 669e7c: lea ecx, [esp + 0x14]
        edx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669e80: mov edx, dword ptr [esp + 0x40]
        edx = ((edx + 1) | 0) | 0; // 669e84: inc edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669e85: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e86: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669e87: call 0x549ef0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e8c: push eax
        eax = (((esp + 0x10) | 0)) | 0; // 669e8d: lea eax, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669e91: push eax
        ecx = esi; // 669e92: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669e94: call 0x417c10
        { pc = 35; continue; }
      case 35: // 669e99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669e99, R); }
        esi = m.s32((esp + 0x44 /*arg2*/) >>> 0); // 669e99: mov esi, dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 669e9d: test esi, esi
        if (fr === 0) { pc = 43; continue; } // 669e9f: je 0x669f2c
        { pc = 36; continue; }
      case 36: // 669ea5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669ea5, R); }
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669ea5: mov cx, word ptr [0xae2c92]
        eax = m.s32((esp + 0x1c /*loc1c*/) >>> 0); // 669eac: mov eax, dword ptr [esp + 0x1c]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (ecx & 0xffff)); // 669eb0: mov word ptr [esp + 0x40], cx
        ecx = (((esp + 0x14) | 0)) | 0; // 669eb5: lea ecx, [esp + 0x14]
        edx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669eb9: mov edx, dword ptr [esp + 0x40]
        edx = ((edx + 1) | 0) | 0; // 669ebd: inc edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669ebe: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669ebf: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669ec0: call 0x549ef0
        ecx = (((esp + 0xc) | 0)) | 0; // 669ec5: lea ecx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669ec9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669eca: push ecx
        { pc = 42; continue; } // 669ecb: jmp 0x669f25
      case 37: // 669ecd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669ecd, R); }
        fr = (esi & esi) | 0; fk = 10; // 669ecd: test esi, esi
        if (fr === 0) { pc = 39; continue; } // 669ecf: je 0x669ef9
        { pc = 38; continue; }
      case 38: // 669ed1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669ed1, R); }
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669ed1: mov dx, word ptr [0xae2c92]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (edx & 0xffff)); // 669ed8: mov word ptr [esp + 0x40], dx
        ecx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669edd: mov ecx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669ee1: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669ee2: push eax
        ecx = (((esp + 0x1c) | 0)) | 0; // 669ee3: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669ee7: call 0x549ef0
        edx = (((esp + 0xc) | 0)) | 0; // 669eec: lea edx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669ef0: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669ef1: push edx
        ecx = esi; // 669ef2: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669ef4: call 0x417c10
        { pc = 39; continue; }
      case 39: // 669ef9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669ef9, R); }
        esi = m.s32((esp + 0x44 /*arg2*/) >>> 0); // 669ef9: mov esi, dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 669efd: test esi, esi
        if (fr === 0) { pc = 43; continue; } // 669eff: je 0x669f2c
        { pc = 40; continue; }
      case 40: // 669f01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669f01, R); }
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 669f01: mov ax, word ptr [0xae2c92]
        edx = m.s32((esp + 0x1c /*loc1c*/) >>> 0); // 669f07: mov edx, dword ptr [esp + 0x1c]
        m.w16((esp + 0x40 /*arg1*/) >>> 0, (eax & 0xffff)); // 669f0b: mov word ptr [esp + 0x40], ax
        ecx = m.s32((esp + 0x40 /*arg1*/) >>> 0); // 669f10: mov ecx, dword ptr [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 669f14: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 669f15: push edx
        ecx = (((esp + 0x1c) | 0)) | 0; // 669f16: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549ef0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669f1a: call 0x549ef0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669f1f: push eax
        eax = (((esp + 0x10) | 0)) | 0; // 669f20: lea eax, [esp + 0x10]
        { pc = 41; continue; }
      case 41: // 669f24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669f24, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 669f24: push eax
        { pc = 42; continue; }
      case 42: // 669f25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669f25, R); }
        ecx = esi; // 669f25: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 669f27: call 0x417c10
        { pc = 43; continue; }
      case 43: // 669f2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669f2c, R); }
        ecx = m.s32((esp + 0x2c /*locc*/) >>> 0); // 669f2c: mov ecx, dword ptr [esp + 0x2c]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669f30: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669f31: pop esi
        eax = 0x1; // 669f32: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 669f37: pop ebx
        /* fs */ // 669f38: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x2c) | 0) | 0; // 669f3f: add esp, 0x2c
        R.retN = 0; R.rv = eax; pc = -1; break out; // 669f42: ret
      default: throw new Error(`f_669bd0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_669bd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_669bd0_0(R, 0);
  return R.rv;
}
f_669bd0.shared = true;
