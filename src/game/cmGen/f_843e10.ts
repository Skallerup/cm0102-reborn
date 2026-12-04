// 0x843e10 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 55 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5f0=2tc, 54c5b0=2tc, 54c8e0=2tc, 600a50=5, 68d020=0t, 68d040=0t, 68d1b0=0t, 83f3a0=3tc, 842180=5tc, 843e10=4tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const JT_8440c3 = new Int32Array([38, 41, 46, 48, 42]);
const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: true };
const CV2 = { n: 4, thisEcx: true, calleeClean: true };
const CV3 = { n: 5, thisEcx: false, calleeClean: false };
const CV4 = { n: 2, thisEcx: true, calleeClean: true };
const CV5 = { n: 3, thisEcx: true, calleeClean: true };

function f_843e10_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 843e10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843e10, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 843e10: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x962518); // 843e12: push 0x962518
        eax = 0; // 843e17: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843e1d: push eax
        /* fs */ // 843e1e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x5c) | 0) | 0; // 843e25: sub esp, 0x5c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843e28: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843e29: push ebp
        ebx = ecx; // 843e2a: mov ebx, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843e2c: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 843e2d: push edi
        ecx = (((esp + 0x5c) | 0)) | 0; // 843e2e: lea ecx, [esp + 0x5c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d020, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843e32: call 0x68d020
        edi = m.s32((esp + 0x80 /*arg1*/) >>> 0); // 843e37: mov edi, dword ptr [esp + 0x80]
        ebp = m.s32((esp + 0x7c /*arg0*/) >>> 0); // 843e3e: mov ebp, dword ptr [esp + 0x7c]
        esi = 0; // 843e42: xor esi, esi
        fa = edi; fb = esi; fk = 2; // 843e44: cmp edi, esi
        m.w32((esp + 0x74 /*loc4*/) >>> 0, esi); // 843e46: mov dword ptr [esp + 0x74], esi
        m.w32((esp + 0x10 /*loc68*/) >>> 0, esi); // 843e4a: mov dword ptr [esp + 0x10], esi
        if (fa === fb) { pc = 2; continue; } // 843e4e: je 0x843e55
        { pc = 1; continue; }
      case 1: // 843e50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843e50, R); }
        fa = edi; fb = m.s32((ebp + 0x39) >>> 0); fk = 2; // 843e50: cmp edi, dword ptr [ebp + 0x39]
        if (fa !== fb) { pc = 5; continue; } // 843e53: jne 0x843eb6
        { pc = 2; continue; }
      case 2: // 843e55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843e55, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x84 /*arg2*/) >>> 0)) & 0xff) << 0); // 843e55: mov al, byte ptr [esp + 0x84]
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 843e5c: cmp al, 4
        if (fa !== fb) { pc = 6; continue; } // 843e5e: jne 0x843ebd
        { pc = 3; continue; }
      case 3: // 843e60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843e60, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843e60: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 843e61: push 3
        eax = (((esp + 0x64) | 0)) | 0; // 843e63: lea eax, [esp + 0x64]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843e67: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843e68: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843e69: push ebp
        ecx = ebx; // 843e6a: mov ecx, ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x842180, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843e6c: call 0x842180
        ecx = m.s32((esp + 0x5e /*loc1a*/) >>> 0); // 843e71: mov ecx, dword ptr [esp + 0x5e]
        m.w32((esp + 0x66 /*loc12*/) >>> 0, ecx); // 843e75: mov dword ptr [esp + 0x66], ecx
        ecx = (((esp + 0x5c) | 0)) | 0; // 843e79: lea ecx, [esp + 0x5c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843e7d: call 0x68d1b0
        fa = eax; fb = esi; fk = 2; // 843e82: cmp eax, esi
        if (fa === fb) { pc = 5; continue; } // 843e84: je 0x843eb6
        { pc = 4; continue; }
      case 4: // 843e86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843e86, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 843e86: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 843e89: mov ecx, dword ptr [0xae23b4]
        ecx = ((ecx + eax) | 0) | 0; // 843e8f: add ecx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2); // 843e91: push 2
        edx = (((eax + eax * 8) | 0)) | 0; // 843e93: lea edx, [eax + eax*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 843e96: push 1
        edx = (edx << 4) | 0; // 843e98: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 843e9b: add edx, eax
        edx = (((ecx + edx * 4) | 0)) | 0; // 843e9d: lea edx, [ecx + edx*4]
        ecx = ebx; // 843ea0: mov ecx, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 843ea2: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843ea3: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x843e10, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843ea4: call 0x843e10
        ecx = (((esp + 0x5c) | 0)) | 0; // 843ea9: lea ecx, [esp + 0x5c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843ead: call 0x68d1b0
        fa = eax; fb = esi; fk = 2; // 843eb2: cmp eax, esi
        if (fa !== fb) { pc = 4; continue; } // 843eb4: jne 0x843e86
        { pc = 5; continue; }
      case 5: // 843eb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843eb6, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x84 /*arg2*/) >>> 0)) & 0xff) << 0); // 843eb6: mov al, byte ptr [esp + 0x84]
        { pc = 6; continue; }
      case 6: // 843ebd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ebd, R); }
        fa = edi; fb = esi; fk = 2; // 843ebd: cmp edi, esi
        if (fa === fb) { pc = 53; continue; } // 843ebf: je 0x84423c
        { pc = 7; continue; }
      case 7: // 843ec5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ec5, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 843ec5: cmp al, 5
        if (fa === fb) { pc = 10; continue; } // 843ec7: je 0x843eda
        { pc = 8; continue; }
      case 8: // 843ec9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ec9, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 843ec9: cmp al, 4
        if (fa === fb) { pc = 27; continue; } // 843ecb: je 0x844039
        { pc = 9; continue; }
      case 9: // 843ed1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ed1, R); }
        fa = edi; fb = m.s32((ebp + 0x39) >>> 0); fk = 2; // 843ed1: cmp edi, dword ptr [ebp + 0x39]
        if (fa === fb) { pc = 27; continue; } // 843ed4: je 0x844039
        { pc = 10; continue; }
      case 10: // 843eda
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843eda, R); }
        eax = m.s32((ebx) >>> 0); // 843eda: mov eax, dword ptr [ebx]
        fa = eax; fb = esi; fk = 2; // 843edc: cmp eax, esi
        if (fa !== fb) { pc = 12; continue; } // 843ede: jne 0x843ef8
        { pc = 11; continue; }
      case 11: // 843ee0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ee0, R); }
        ecx = (((esp + 0x5c) | 0)) | 0; // 843ee0: lea ecx, [esp + 0x5c]
        m.w32((esp + 0x74 /*loc4*/) >>> 0, -1); // 843ee4: mov dword ptr [esp + 0x74], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843eec: call 0x68d040
        eax = (eax & -256) | (((0) & 0xff) << 0); // 843ef1: xor al, al
        { pc = 54; continue; } // 843ef3: jmp 0x84424f
      case 12: // 843ef8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ef8, R); }
        fa = m.s32((ebx + 0x4) >>> 0); fb = esi; fk = 2; // 843ef8: cmp dword ptr [ebx + 4], esi
        if (fa !== fb) { pc = 14; continue; } // 843efb: jne 0x843f15
        { pc = 13; continue; }
      case 13: // 843efd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843efd, R); }
        ecx = (((esp + 0x5c) | 0)) | 0; // 843efd: lea ecx, [esp + 0x5c]
        m.w32((esp + 0x74 /*loc4*/) >>> 0, -1); // 843f01: mov dword ptr [esp + 0x74], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843f09: call 0x68d040
        eax = (eax & -256) | (((0) & 0xff) << 0); // 843f0e: xor al, al
        { pc = 54; continue; } // 843f10: jmp 0x84424f
      case 14: // 843f15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843f15, R); }
        ecx = m.s32((ebp) >>> 0); // 843f15: mov ecx, dword ptr [ebp]
        edx = m.s32((edi) >>> 0); // 843f18: mov edx, dword ptr [edi]
        m.w32((esp + 0x14 /*loc64*/) >>> 0, ecx); // 843f1a: mov dword ptr [esp + 0x14], ecx
        ecx = m.s32((ebx + 0x10) >>> 0); // 843f1e: mov ecx, dword ptr [ebx + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 843f21: push 0x757ea0
        m.w32((esp + 0x1c /*loc60*/) >>> 0, edx); // 843f26: mov dword ptr [esp + 0x1c], edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 843f2a: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 843f2c: push ecx
        edx = (((esp + 0x20) | 0)) | 0; // 843f2d: lea edx, [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843f31: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 843f32: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843f33: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 843f38: add esp, 0x14
        fa = eax; fb = esi; fk = 2; // 843f3b: cmp eax, esi
        if (fa === fb) { pc = 18; continue; } // 843f3d: je 0x843f83
        { pc = 15; continue; }
      case 15: // 843f3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843f3f, R); }
        edx = m.s32((ebx) >>> 0); // 843f3f: mov edx, dword ptr [ebx]
        ecx = m.s32((ebx + 0x10) >>> 0); // 843f41: mov ecx, dword ptr [ebx + 0x10]
        eax = ((eax - edx) | 0) | 0; // 843f44: sub eax, edx
        eax = ((eax >>> 3) | 0) | 0; // 843f46: shr eax, 3
        ecx = ((ecx - 1) | 0) | 0; // 843f49: dec ecx
        fa = eax; fb = ecx; fk = 2; // 843f4a: cmp eax, ecx
        if (fa >= fb) { pc = 17; continue; } // 843f4c: jge 0x843f68
        { pc = 16; continue; }
      case 16: // 843f4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843f4e, R); }
        ecx = m.s32((ebx) >>> 0); // 843f4e: mov ecx, dword ptr [ebx]
        eax = ((eax + 1) | 0) | 0; // 843f50: inc eax
        edx = m.s32((ecx + eax * 8) >>> 0); // 843f51: mov edx, dword ptr [ecx + eax*8]
        m.w32((ecx + eax * 8 + -0x8) >>> 0, edx); // 843f54: mov dword ptr [ecx + eax*8 - 8], edx
        edx = m.s32((ecx + eax * 8 + 0x4) >>> 0); // 843f58: mov edx, dword ptr [ecx + eax*8 + 4]
        m.w32((ecx + eax * 8 + -0x4) >>> 0, edx); // 843f5c: mov dword ptr [ecx + eax*8 - 4], edx
        ecx = m.s32((ebx + 0x10) >>> 0); // 843f60: mov ecx, dword ptr [ebx + 0x10]
        ecx = ((ecx - 1) | 0) | 0; // 843f63: dec ecx
        fa = eax; fb = ecx; fk = 2; // 843f64: cmp eax, ecx
        if (fa < fb) { pc = 16; continue; } // 843f66: jl 0x843f4e
        { pc = 17; continue; }
      case 17: // 843f68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843f68, R); }
        edx = m.s32((ebx + 0x10) >>> 0); // 843f68: mov edx, dword ptr [ebx + 0x10]
        eax = m.s32((ebx) >>> 0); // 843f6b: mov eax, dword ptr [ebx]
        m.w32((eax + edx * 8 + -0x4) >>> 0, esi); // 843f6d: mov dword ptr [eax + edx*8 - 4], esi
        ecx = m.s32((ebx + 0x10) >>> 0); // 843f71: mov ecx, dword ptr [ebx + 0x10]
        edx = m.s32((ebx) >>> 0); // 843f74: mov edx, dword ptr [ebx]
        m.w32((edx + ecx * 8 + -0x8) >>> 0, esi); // 843f76: mov dword ptr [edx + ecx*8 - 8], esi
        eax = m.s32((ebx + 0x10) >>> 0); // 843f7a: mov eax, dword ptr [ebx + 0x10]
        eax = ((eax - 1) | 0) | 0; // 843f7d: dec eax
        m.w32((ebx + 0x10) >>> 0, eax); // 843f7e: mov dword ptr [ebx + 0x10], eax
        { pc = 19; continue; } // 843f81: jmp 0x843f8b
      case 18: // 843f83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843f83, R); }
        m.w32((esp + 0x10 /*loc68*/) >>> 0, 0x1); // 843f83: mov dword ptr [esp + 0x10], 1
        { pc = 19; continue; }
      case 19: // 843f8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843f8b, R); }
        eax = m.s32((ebx + 0x14) >>> 0); // 843f8b: mov eax, dword ptr [ebx + 0x14]
        ecx = m.s32((ebx + 0x4) >>> 0); // 843f8e: mov ecx, dword ptr [ebx + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x844740); // 843f91: push 0x844740
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 843f96: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843f98: push eax
        edx = (((esp + 0x20) | 0)) | 0; // 843f99: lea edx, [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 843f9d: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 843f9e: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843f9f: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 843fa4: add esp, 0x14
        fa = eax; fb = esi; fk = 2; // 843fa7: cmp eax, esi
        if (fa === fb) { pc = 23; continue; } // 843fa9: je 0x843ff3
        { pc = 20; continue; }
      case 20: // 843fab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843fab, R); }
        edx = m.s32((ebx + 0x4) >>> 0); // 843fab: mov edx, dword ptr [ebx + 4]
        ecx = m.s32((ebx + 0x14) >>> 0); // 843fae: mov ecx, dword ptr [ebx + 0x14]
        eax = ((eax - edx) | 0) | 0; // 843fb1: sub eax, edx
        eax = ((eax >>> 3) | 0) | 0; // 843fb3: shr eax, 3
        ecx = ((ecx - 1) | 0) | 0; // 843fb6: dec ecx
        fa = eax; fb = ecx; fk = 2; // 843fb7: cmp eax, ecx
        if (fa >= fb) { pc = 22; continue; } // 843fb9: jge 0x843fd6
        { pc = 21; continue; }
      case 21: // 843fbb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843fbb, R); }
        ecx = m.s32((ebx + 0x4) >>> 0); // 843fbb: mov ecx, dword ptr [ebx + 4]
        eax = ((eax + 1) | 0) | 0; // 843fbe: inc eax
        edx = m.s32((ecx + eax * 8) >>> 0); // 843fbf: mov edx, dword ptr [ecx + eax*8]
        m.w32((ecx + eax * 8 + -0x8) >>> 0, edx); // 843fc2: mov dword ptr [ecx + eax*8 - 8], edx
        edx = m.s32((ecx + eax * 8 + 0x4) >>> 0); // 843fc6: mov edx, dword ptr [ecx + eax*8 + 4]
        m.w32((ecx + eax * 8 + -0x4) >>> 0, edx); // 843fca: mov dword ptr [ecx + eax*8 - 4], edx
        ecx = m.s32((ebx + 0x14) >>> 0); // 843fce: mov ecx, dword ptr [ebx + 0x14]
        ecx = ((ecx - 1) | 0) | 0; // 843fd1: dec ecx
        fa = eax; fb = ecx; fk = 2; // 843fd2: cmp eax, ecx
        if (fa < fb) { pc = 21; continue; } // 843fd4: jl 0x843fbb
        { pc = 22; continue; }
      case 22: // 843fd6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843fd6, R); }
        edx = m.s32((ebx + 0x14) >>> 0); // 843fd6: mov edx, dword ptr [ebx + 0x14]
        eax = m.s32((ebx + 0x4) >>> 0); // 843fd9: mov eax, dword ptr [ebx + 4]
        m.w32((eax + edx * 8 + -0x4) >>> 0, esi); // 843fdc: mov dword ptr [eax + edx*8 - 4], esi
        ecx = m.s32((ebx + 0x14) >>> 0); // 843fe0: mov ecx, dword ptr [ebx + 0x14]
        edx = m.s32((ebx + 0x4) >>> 0); // 843fe3: mov edx, dword ptr [ebx + 4]
        m.w32((edx + ecx * 8 + -0x8) >>> 0, esi); // 843fe6: mov dword ptr [edx + ecx*8 - 8], esi
        eax = m.s32((ebx + 0x14) >>> 0); // 843fea: mov eax, dword ptr [ebx + 0x14]
        eax = ((eax - 1) | 0) | 0; // 843fed: dec eax
        m.w32((ebx + 0x14) >>> 0, eax); // 843fee: mov dword ptr [ebx + 0x14], eax
        { pc = 24; continue; } // 843ff1: jmp 0x843ffb
      case 23: // 843ff3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ff3, R); }
        m.w32((esp + 0x10 /*loc68*/) >>> 0, 0x1); // 843ff3: mov dword ptr [esp + 0x10], 1
        { pc = 24; continue; }
      case 24: // 843ffb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843ffb, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843ffb: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843ffc: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 843ffd: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843fff: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844000: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844001: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 844006: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 844009: test eax, eax
        if (fr !== 0) { pc = 27; continue; } // 84400b: jne 0x844039
        { pc = 25; continue; }
      case 25: // 84400d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84400d, R); }
        fa = m.s32((esp + 0x10 /*loc68*/) >>> 0); fb = esi; fk = 2; // 84400d: cmp dword ptr [esp + 0x10], esi
        if (fa !== fb) { pc = 27; continue; } // 844011: jne 0x844039
        { pc = 26; continue; }
      case 26: // 844013
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844013, R); }
        eax = m.s32((ebp) >>> 0); // 844013: mov eax, dword ptr [ebp]
        edx = m.s32(0xae2d0c /*ROWS*/); // 844016: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 84401c: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 84401f: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 844022: sub ecx, eax
        eax = (eax & -256) | (((m.u8((ecx + edx + 0xb) >>> 0)) & 0xff) << 0); // 844024: mov al, byte ptr [ecx + edx + 0xb]
        esi = (((ecx + edx + 0xb) | 0)) | 0; // 844028: lea esi, [ecx + edx + 0xb]
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 84402c: mov cl, al
        ecx = (ecx & -256) | (((((ecx & 0xff) - 1) & 0xff) & 0xff) << 0); // 84402e: dec cl
        ecx = (ecx & -256) | (((((ecx & 0xff) ^ (eax & 0xff)) & 0xff) & 0xff) << 0); // 844030: xor cl, al
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 844032: and cl, 0xf
        ecx = (ecx & -256) | (((((ecx & 0xff) ^ (eax & 0xff)) & 0xff) & 0xff) << 0); // 844035: xor cl, al
        m.w8((esi) >>> 0, (ecx & 0xff)); // 844037: mov byte ptr [esi], cl
        { pc = 27; continue; }
      case 27: // 844039
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844039, R); }
        eax = m.s32((edi) >>> 0); // 844039: mov eax, dword ptr [edi]
        edx = m.s32((ebx + 0xdc) >>> 0); // 84403b: mov edx, dword ptr [ebx + 0xdc]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 844041: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844047: push edi
        esi = (((eax + eax * 8) | 0)) | 0; // 844048: lea esi, [eax + eax*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84404b: push ebp
        esi = ((esi + edx) | 0) | 0; // 84404c: add esi, edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84404e: call 0x4cf5f0
        m.w32((esp + 0x7c /*arg0*/) >>> 0, eax); // 844053: mov dword ptr [esp + 0x7c], eax
        edi = 0; // 844057: xor edi, edi
        m.w32((esp + 0x10 /*loc68*/) >>> 0, 0x28); // 844059: mov dword ptr [esp + 0x10], 0x28
        { pc = 28; continue; }
      case 28: // 844061
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844061, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x88 /*arg3*/) >>> 0)) & 0xff) << 0); // 844061: mov al, byte ptr [esp + 0x88]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 844068: cmp al, 1
        if (fa !== fb) { pc = 31; continue; } // 84406a: jne 0x84407a
        { pc = 29; continue; }
      case 29: // 84406c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84406c, R); }
        edx = m.s32((esi) >>> 0); // 84406c: mov edx, dword ptr [esi]
        fa = m.u8((edi + edx) >>> 0); fb = 0xb; fk = 0; // 84406e: cmp byte ptr [edi + edx], 0xb
        if (fa === fb) { pc = 52; continue; } // 844072: je 0x84422a
        { pc = 30; continue; }
      case 30: // 844078
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844078, R); }
        { pc = 33; continue; } // 844078: jmp 0x84408a
      case 31: // 84407a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84407a, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84407a: test al, al
        if (fr !== 0) { pc = 33; continue; } // 84407c: jne 0x84408a
        { pc = 32; continue; }
      case 32: // 84407e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84407e, R); }
        eax = m.s32((esi) >>> 0); // 84407e: mov eax, dword ptr [esi]
        fa = m.u8((edi + eax) >>> 0); fb = 0xb; fk = 0; // 844080: cmp byte ptr [edi + eax], 0xb
        if (fa !== fb) { pc = 52; continue; } // 844084: jne 0x84422a
        { pc = 33; continue; }
      case 33: // 84408a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84408a, R); }
        ecx = m.s32((esi) >>> 0); // 84408a: mov ecx, dword ptr [esi]
        edx = m.s32((edi + ecx + 0xf) >>> 0); // 84408c: mov edx, dword ptr [edi + ecx + 0xf]
        eax = (((edi + ecx) | 0)) | 0; // 844090: lea eax, [edi + ecx]
        ecx = m.s32((ebp) >>> 0); // 844093: mov ecx, dword ptr [ebp]
        fa = edx; fb = ecx; fk = 2; // 844096: cmp edx, ecx
        if (fa === fb) { pc = 36; continue; } // 844098: je 0x8440b1
        { pc = 34; continue; }
      case 34: // 84409a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84409a, R); }
        fa = m.u8((esp + 0x84 /*arg2*/) >>> 0); fb = 0x4; fk = 0; // 84409a: cmp byte ptr [esp + 0x84], 4
        if (fa !== fb) { pc = 52; continue; } // 8440a2: jne 0x84422a
        { pc = 35; continue; }
      case 35: // 8440a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8440a8, R); }
        fa = m.s32((eax + 0x13) >>> 0); fb = ecx; fk = 2; // 8440a8: cmp dword ptr [eax + 0x13], ecx
        if (fa !== fb) { pc = 52; continue; } // 8440ab: jne 0x84422a
        { pc = 36; continue; }
      case 36: // 8440b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8440b1, R); }
        edx = (((m.u8((esp + 0x84 /*arg2*/) >>> 0)) << 24 >> 24)) | 0; // 8440b1: movsx edx, byte ptr [esp + 0x84]
        edx = ((edx - 1) | 0) | 0; // 8440b9: dec edx
        fa = edx; fb = 0x4; fk = 2; // 8440ba: cmp edx, 4
        if ((fa >>> 0) > (fb >>> 0)) { pc = 52; continue; } // 8440bd: ja 0x84422a
        { pc = 37; continue; }
      case 37: // 8440c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8440c3, R); }
        pc = JT_8440c3[edx >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 8440c3: jmp dword ptr [edx*4 + 0x844264]
      case 38: // 8440ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8440ca, R); }
        ecx = (ecx | -1) | 0; // 8440ca: or ecx, 0xffffffff
        m.w32((eax + 0xf) >>> 0, ecx); // 8440cd: mov dword ptr [eax + 0xf], ecx
        edx = m.s32((esi) >>> 0); // 8440d0: mov edx, dword ptr [esi]
        m.w32((edi + edx + 0x17) >>> 0, ecx); // 8440d2: mov dword ptr [edi + edx + 0x17], ecx
        eax = m.s32((esi) >>> 0); // 8440d6: mov eax, dword ptr [esi]
        edx = m.s32((edi + eax + 0x13) >>> 0); // 8440d8: mov edx, dword ptr [edi + eax + 0x13]
        eax = (((edi + eax + 0x13) | 0)) | 0; // 8440dc: lea eax, [edi + eax + 0x13]
        fa = edx; fb = m.s32((ebp) >>> 0); fk = 2; // 8440e0: cmp edx, dword ptr [ebp]
        if (fa !== fb) { pc = 40; continue; } // 8440e3: jne 0x8440e7
        { pc = 39; continue; }
      case 39: // 8440e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8440e5, R); }
        m.w32((eax) >>> 0, ecx); // 8440e5: mov dword ptr [eax], ecx
        { pc = 40; continue; }
      case 40: // 8440e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8440e7, R); }
        eax = m.s32((esi) >>> 0); // 8440e7: mov eax, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8440e9: push ebp
        edx = edi; // 8440ea: mov edx, edi
        ecx = (ecx & -256) | (((m.u8((edi + eax + 0x24) >>> 0)) & 0xff) << 0); // 8440ec: mov cl, byte ptr [edi + eax + 0x24]
        eax = (((edi + eax + 0x24) | 0)) | 0; // 8440f0: lea eax, [edi + eax + 0x24]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xfe) & 0xff) & 0xff) << 0); // 8440f4: and cl, 0xfe
        m.w8((eax) >>> 0, (ecx & 0xff)); // 8440f7: mov byte ptr [eax], cl
        ecx = m.s32((esp + 0x84 /*arg1*/) >>> 0); // 8440f9: mov ecx, dword ptr [esp + 0x84]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 844100: push ecx
        ecx = m.s32((esi) >>> 0); // 844101: mov ecx, dword ptr [esi]
        edx = ((edx + ecx) | 0) | 0; // 844103: add edx, ecx
        ecx = ebx; // 844105: mov ecx, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 844107: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x83f3a0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844108: call 0x83f3a0
        { pc = 52; continue; } // 84410d: jmp 0x84422a
      case 41: // 844112
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844112, R); }
        eax = (((esp + 0x1c) | 0)) | 0; // 844112: lea eax, [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x78); // 844116: push 0x78
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844118: push eax
        ecx = 0xae2c90; // 844119: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c5b0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84411e: call 0x54c5b0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844123: push eax
        ecx = (((esp + 0x28) | 0)) | 0; // 844124: lea ecx, [esp + 0x28]
        { pc = 43; continue; } // 844128: jmp 0x844140
      case 42: // 84412a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84412a, R); }
        eax = (((esp + 0x2c) | 0)) | 0; // 84412a: lea eax, [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xe); // 84412e: push 0xe
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844130: push eax
        ecx = 0xae2c90; // 844131: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c5b0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844136: call 0x54c5b0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84413b: push eax
        ecx = (((esp + 0x38) | 0)) | 0; // 84413c: lea ecx, [esp + 0x38]
        { pc = 43; continue; }
      case 43: // 844140
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844140, R); }
        edx = m.s32((esi) >>> 0); // 844140: mov edx, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 844142: push ecx
        ecx = (((edi + edx + 0x1b) | 0)) | 0; // 844143: lea ecx, [edi + edx + 0x1b]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844147: call 0x417c10
        eax = m.s32((esi) >>> 0); // 84414c: mov eax, dword ptr [esi]
        ecx = m.s32((ebp) >>> 0); // 84414e: mov ecx, dword ptr [ebp]
        m.w32((edi + eax + 0x13) >>> 0, ecx); // 844151: mov dword ptr [edi + eax + 0x13], ecx
        edx = m.s32((esi) >>> 0); // 844155: mov edx, dword ptr [esi]
        eax = 0; // 844157: xor eax, eax
        m.w32((edi + edx + 0x17) >>> 0, -1); // 844159: mov dword ptr [edi + edx + 0x17], 0xffffffff
        ecx = m.s32((esi) >>> 0); // 844161: mov ecx, dword ptr [esi]
        m.w32((edi + ecx + 0xb) >>> 0, eax); // 844163: mov dword ptr [edi + ecx + 0xb], eax
        edx = m.s32((esi) >>> 0); // 844167: mov edx, dword ptr [esi]
        ecx = m.s32((esp + 0x7c /*arg0*/) >>> 0); // 844169: mov ecx, dword ptr [esp + 0x7c]
        fa = ecx; fb = eax; fk = 2; // 84416d: cmp ecx, eax
        m.w32((edi + edx + 0x7) >>> 0, eax); // 84416f: mov dword ptr [edi + edx + 7], eax
        if (fa === fb) { pc = 45; continue; } // 844173: je 0x84418d
        { pc = 44; continue; }
      case 44: // 844175
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844175, R); }
        eax = m.s32((esi) >>> 0); // 844175: mov eax, dword ptr [esi]
        edx = (edx & -256) | (((m.u8((ecx + 0x4f) >>> 0)) & 0xff) << 0); // 844177: mov dl, byte ptr [ecx + 0x4f]
        edx = (edx & -256) | (((((edx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 84417a: and dl, 0xf
        eax = (eax & -256) | (((m.u8((edi + eax + 0x24) >>> 0)) & 0xff) << 0); // 84417d: mov al, byte ptr [edi + eax + 0x24]
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 844181: shr al, 1
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 844183: and al, 0xf
        eax = (eax & -256) | (((((eax & 0xff) << 4) & 0xff) & 0xff) << 0); // 844185: shl al, 4
        edx = (edx & -256) | (((((edx & 0xff) | (eax & 0xff)) & 0xff) & 0xff) << 0); // 844188: or dl, al
        m.w8((ecx + 0x4f) >>> 0, (edx & 0xff)); // 84418a: mov byte ptr [ecx + 0x4f], dl
        { pc = 45; continue; }
      case 45: // 84418d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84418d, R); }
        m.w8((esi + 0x8) >>> 0, 0x64); // 84418d: mov byte ptr [esi + 8], 0x64
        { pc = 52; continue; } // 844191: jmp 0x84422a
      case 46: // 844196
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844196, R); }
        ecx = (ecx | -1) | 0; // 844196: or ecx, 0xffffffff
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x78); // 844199: push 0x78
        m.w32((eax + 0xf) >>> 0, ecx); // 84419b: mov dword ptr [eax + 0xf], ecx
        eax = m.s32((esi) >>> 0); // 84419e: mov eax, dword ptr [esi]
        m.w32((edi + eax + 0x17) >>> 0, ecx); // 8441a0: mov dword ptr [edi + eax + 0x17], ecx
        ecx = (((esp + 0x40) | 0)) | 0; // 8441a4: lea ecx, [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8441a8: push ecx
        ecx = 0xae2c90; // 8441a9: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8441ae: call 0x54c8e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8441b3: push eax
        eax = m.s32((esi) >>> 0); // 8441b4: mov eax, dword ptr [esi]
        edx = (((esp + 0x48) | 0)) | 0; // 8441b6: lea edx, [esp + 0x48]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8441ba: push edx
        ecx = (((edi + eax + 0x1b) | 0)) | 0; // 8441bb: lea ecx, [edi + eax + 0x1b]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8441bf: call 0x417c10
        ecx = m.s32((esi) >>> 0); // 8441c4: mov ecx, dword ptr [esi]
        edx = m.s32((edi + ecx + 0x13) >>> 0); // 8441c6: mov edx, dword ptr [edi + ecx + 0x13]
        eax = (((edi + ecx + 0x13) | 0)) | 0; // 8441ca: lea eax, [edi + ecx + 0x13]
        fa = edx; fb = m.s32((ebp) >>> 0); fk = 2; // 8441ce: cmp edx, dword ptr [ebp]
        if (fa !== fb) { pc = 52; continue; } // 8441d1: jne 0x84422a
        { pc = 47; continue; }
      case 47: // 8441d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8441d3, R); }
        m.w32((eax) >>> 0, -1); // 8441d3: mov dword ptr [eax], 0xffffffff
        { pc = 52; continue; } // 8441d9: jmp 0x84422a
      case 48: // 8441db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8441db, R); }
        fa = m.s32((eax + 0x13) >>> 0); fb = ecx; fk = 2; // 8441db: cmp dword ptr [eax + 0x13], ecx
        if (fa !== fb) { pc = 50; continue; } // 8441de: jne 0x8441e7
        { pc = 49; continue; }
      case 49: // 8441e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8441e0, R); }
        m.w32((eax + 0x13) >>> 0, -1); // 8441e0: mov dword ptr [eax + 0x13], 0xffffffff
        { pc = 50; continue; }
      case 50: // 8441e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8441e7, R); }
        eax = m.s32((esi) >>> 0); // 8441e7: mov eax, dword ptr [esi]
        edx = m.s32((ebp) >>> 0); // 8441e9: mov edx, dword ptr [ebp]
        ecx = m.s32((edi + eax + 0xf) >>> 0); // 8441ec: mov ecx, dword ptr [edi + eax + 0xf]
        eax = (((edi + eax + 0xf) | 0)) | 0; // 8441f0: lea eax, [edi + eax + 0xf]
        fa = ecx; fb = edx; fk = 2; // 8441f4: cmp ecx, edx
        if (fa !== fb) { pc = 52; continue; } // 8441f6: jne 0x84422a
        { pc = 51; continue; }
      case 51: // 8441f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8441f8, R); }
        m.w32((eax) >>> 0, -1); // 8441f8: mov dword ptr [eax], 0xffffffff
        edx = m.s32((esi) >>> 0); // 8441fe: mov edx, dword ptr [esi]
        eax = (((esp + 0x4c) | 0)) | 0; // 844200: lea eax, [esp + 0x4c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x78); // 844204: push 0x78
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844206: push eax
        ecx = 0xae2c90; // 844207: mov ecx, 0xae2c90
        m.w32((edi + edx + 0x17) >>> 0, -1); // 84420c: mov dword ptr [edi + edx + 0x17], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844214: call 0x54c8e0
        edx = m.s32((esi) >>> 0); // 844219: mov edx, dword ptr [esi]
        ecx = (((esp + 0x54) | 0)) | 0; // 84421b: lea ecx, [esp + 0x54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84421f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 844220: push ecx
        ecx = (((edi + edx + 0x1b) | 0)) | 0; // 844221: lea ecx, [edi + edx + 0x1b]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844225: call 0x417c10
        { pc = 52; continue; }
      case 52: // 84422a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84422a, R); }
        eax = m.s32((esp + 0x10 /*loc68*/) >>> 0); // 84422a: mov eax, dword ptr [esp + 0x10]
        fa = edi; fb = 0x25; fr = (fa + fb) | 0; fk = 6; edi = (fr) | 0; // 84422e: add edi, 0x25
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 844231: dec eax
        m.w32((esp + 0x10 /*loc68*/) >>> 0, eax); // 844232: mov dword ptr [esp + 0x10], eax
        if (fr !== 0) { pc = 28; continue; } // 844236: jne 0x844061
        { pc = 53; continue; }
      case 53: // 84423c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84423c, R); }
        ecx = (((esp + 0x5c) | 0)) | 0; // 84423c: lea ecx, [esp + 0x5c]
        m.w32((esp + 0x74 /*loc4*/) >>> 0, -1); // 844240: mov dword ptr [esp + 0x74], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844248: call 0x68d040
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 84424d: mov al, 1
        { pc = 54; continue; }
      case 54: // 84424f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84424f, R); }
        ecx = m.s32((esp + 0x6c /*locc*/) >>> 0); // 84424f: mov ecx, dword ptr [esp + 0x6c]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844253: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844254: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844255: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844256: pop ebx
        /* fs */ // 844257: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x68) | 0) | 0; // 84425e: add esp, 0x68
        R.retN = 4; R.rv = eax; pc = -1; break out; // 844261: ret 0x10
      default: throw new Error(`f_843e10: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_843e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_843e10_0(R, 0);
  return R.rv;
}
f_843e10.shared = true;
