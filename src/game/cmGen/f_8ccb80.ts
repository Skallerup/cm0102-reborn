// 0x8ccb80 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 72 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1c, 54a110=0t, 5e8290=6, 66f4e0=0, 68d020=0t, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 8c6100=2tc, 90d130=0, 944c9f=7, 944cff=5t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE, ROT } from './x86';
import { SETF } from './lift';

const RO_8cd134_1u = [0x0, 0x1, 0x7, 0x7, 0x7, 0x2, 0x2, 0x2, 0x2, 0x7, 0x3, 0x4, 0x4, 0x4, 0x5, 0x7, 0x7, 0x6, 0x6, 0x5, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x68, 0xd8, 0x3e, 0x96, 0x0, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x50, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0x83, 0xec, 0x10, 0x56, 0x8b, 0xf1, 0x57, 0x8d, 0x4c, 0x24, 0x8, 0xe8, 0xab, 0xfe, 0xdb, 0xff, 0x8b, 0x7c, 0x24, 0x28, 0x6a, 0x0, 0x57, 0x8b, 0xce, 0xc7, 0x44, 0x24, 0x28, 0x0, 0x0, 0x0, 0x0, 0xe8, 0xe5, 0xc, 0x0, 0x0, 0x85, 0xc0, 0x74, 0x58, 0x8d, 0x44, 0x24, 0x8, 0x6a, 0x0, 0x50, 0x57, 0x8b, 0xce, 0xe8, 0x52, 0x8b, 0xff, 0xff, 0x8b, 0x4c, 0x24, 0xa, 0x89, 0x4c, 0x24, 0x12, 0x8d, 0x4c, 0x24, 0x8, 0xe8, 0x1, 0x0, 0xdc, 0xff, 0x85, 0xc0, 0x74, 0x34, 0x8b, 0x0, 0x8b, 0x4e, 0x4, 0x3b, 0xc1, 0x7d, 0x7, 0x8b, 0x16, 0x8d, 0x4, 0x82, 0xeb, 0x2, 0x8b, 0x6, 0x8b, 0x0, 0x8a, 0x40, 0x2c, 0x84, 0xc0, 0x74, 0x3f, 0x3c, 0x1, 0x74, 0x3b, 0x3c, 0x5, 0x74, 0x37, 0x3c, 0x6, 0x74, 0x33, 0x8d, 0x4c, 0x24, 0x8, 0xe8, 0xcd, 0xff, 0xdb, 0xff, 0x85, 0xc0, 0x75, 0xcc, 0x8d, 0x4c, 0x24, 0x8, 0xc7, 0x44, 0x24, 0x20, 0xff, 0xff, 0xff, 0xff, 0xe8, 0x48, 0xfe, 0xdb, 0xff, 0x5f, 0x33, 0xc0, 0x5e, 0x8b, 0x4c, 0x24, 0x10, 0x64, 0x89, 0xd, 0x0, 0x0, 0x0, 0x0, 0x83, 0xc4, 0x1c, 0xc2, 0x4, 0x0, 0x8d, 0x4c, 0x24, 0x8, 0xc7, 0x44, 0x24, 0x20, 0xff, 0xff, 0xff, 0xff, 0xe8, 0x22, 0xfe, 0xdb, 0xff, 0x8b, 0x4c, 0x24, 0x18, 0x5f, 0xb8, 0x1, 0x0, 0x0, 0x0, 0x5e, 0x64, 0x89, 0xd, 0x0, 0x0, 0x0, 0x0, 0x83, 0xc4, 0x1c, 0xc2];
const JT_8cccef = new Int32Array([30, 24, 25, 26, 27, 29, 28, 30]);
const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };
const CV2 = { n: 1, thisEcx: false, calleeClean: true };
const CV3 = { n: 2, thisEcx: true, calleeClean: false };
const CV4 = { n: 4, thisEcx: false, calleeClean: false };
const CV5 = { n: 5, thisEcx: true, calleeClean: false };
const CV6 = { n: 0, thisEcx: false, calleeClean: false };
const CV7 = { n: 7, thisEcx: false, calleeClean: false };
const CV8 = { n: 2, thisEcx: false, calleeClean: false };
const CV9 = { n: 6, thisEcx: false, calleeClean: false };

function f_8ccb80_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8ccb80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb80, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8ccb80: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x963ec6); // 8ccb82: push 0x963ec6
        eax = 0; // 8ccb87: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccb8d: push eax
        /* fs */ // 8ccb8e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x254) | 0) | 0; // 8ccb95: sub esp, 0x254
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8ccb9b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8ccb9c: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8ccb9d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8ccb9e: push edi
        edi = ecx; // 8ccb9f: mov edi, ecx
        ecx = (((esp + 0x24) | 0)) | 0; // 8ccba1: lea ecx, [esp + 0x24]
        m.w32((esp + 0x38 /*loc238*/) >>> 0, edi); // 8ccba5: mov dword ptr [esp + 0x38], edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d020, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccba9: call 0x68d020
        ebp = 0; // 8ccbae: xor ebp, ebp
        ecx = (((esp + 0x3c) | 0)) | 0; // 8ccbb0: lea ecx, [esp + 0x3c]
        m.w32((esp + 0x26c /*loc4*/) >>> 0, ebp); // 8ccbb4: mov dword ptr [esp + 0x26c], ebp
        m.w32((esp + 0x18 /*loc258*/) >>> 0, ebp); // 8ccbbb: mov dword ptr [esp + 0x18], ebp
        m.w32((esp + 0x20 /*loc250*/) >>> 0, ebp); // 8ccbbf: mov dword ptr [esp + 0x20], ebp
        m.w32((esp + 0x14 /*loc25c*/) >>> 0, ebp); // 8ccbc3: mov dword ptr [esp + 0x14], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccbc7: call 0x54a110
        ebx = m.s32((esp + 0x274 /*arg0*/) >>> 0); // 8ccbcc: mov ebx, dword ptr [esp + 0x274]
        eax = m.s32((edi + 0x4) >>> 0); // 8ccbd3: mov eax, dword ptr [edi + 4]
        edx = 0; // 8ccbd6: xor edx, edx
        fa = eax; fb = ebp; fk = 2; // 8ccbd8: cmp eax, ebp
        esi = m.s32((ebx) >>> 0); // 8ccbda: mov esi, dword ptr [ebx]
        m.w8((esp + 0x26c /*loc4*/) >>> 0, 0x1); // 8ccbdc: mov byte ptr [esp + 0x26c], 1
        m.w32((esp + 0x1c /*loc254*/) >>> 0, edx); // 8ccbe4: mov dword ptr [esp + 0x1c], edx
        if (fa <= fb) { pc = 14; continue; } // 8ccbe8: jle 0x8ccc45
        { pc = 1; continue; }
      case 1: // 8ccbea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccbea, R); }
        eax = m.s32((edi) >>> 0); // 8ccbea: mov eax, dword ptr [edi]
        ecx = m.s32((eax + edx * 4) >>> 0); // 8ccbec: mov ecx, dword ptr [eax + edx*4]
        fa = ecx; fb = ebp; fk = 2; // 8ccbef: cmp ecx, ebp
        if (fa === fb) { pc = 13; continue; } // 8ccbf1: je 0x8ccc39
        { pc = 2; continue; }
      case 2: // 8ccbf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccbf3, R); }
        eax = (eax & -256) | (((m.u8((ecx + 0x2c) >>> 0)) & 0xff) << 0); // 8ccbf3: mov al, byte ptr [ecx + 0x2c]
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8ccbf6: cmp al, 2
        if (fa === fb) { pc = 8; continue; } // 8ccbf8: je 0x8ccc0e
        { pc = 3; continue; }
      case 3: // 8ccbfa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccbfa, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8ccbfa: cmp al, 3
        if (fa === fb) { pc = 8; continue; } // 8ccbfc: je 0x8ccc0e
        { pc = 4; continue; }
      case 4: // 8ccbfe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccbfe, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 8ccbfe: cmp al, 0x14
        if (fa === fb) { pc = 8; continue; } // 8ccc00: je 0x8ccc0e
        { pc = 5; continue; }
      case 5: // 8ccc02
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc02, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8ccc02: cmp al, 0xf
        if (fa === fb) { pc = 9; continue; } // 8ccc04: je 0x8ccc12
        { pc = 6; continue; }
      case 6: // 8ccc06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc06, R); }
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 8ccc06: cmp al, 0x10
        if (fa === fb) { pc = 8; continue; } // 8ccc08: je 0x8ccc0e
        { pc = 7; continue; }
      case 7: // 8ccc0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc0a, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8ccc0a: cmp al, 4
        if (fa !== fb) { pc = 10; continue; } // 8ccc0c: jne 0x8ccc18
        { pc = 8; continue; }
      case 8: // 8ccc0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc0e, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8ccc0e: cmp al, 0xf
        if (fa !== fb) { pc = 13; continue; } // 8ccc10: jne 0x8ccc39
        { pc = 9; continue; }
      case 9: // 8ccc12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc12, R); }
        fa = m.u8((ecx + 0x2e) >>> 0); fb = 0x3; fk = 0; // 8ccc12: cmp byte ptr [ecx + 0x2e], 3
        if (fa >= fb) { pc = 13; continue; } // 8ccc16: jae 0x8ccc39
        { pc = 10; continue; }
      case 10: // 8ccc18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc18, R); }
        fa = m.s32((ecx + 0x8) >>> 0); fb = esi; fk = 2; // 8ccc18: cmp dword ptr [ecx + 8], esi
        if (fa !== fb) { pc = 13; continue; } // 8ccc1b: jne 0x8ccc39
        { pc = 11; continue; }
      case 11: // 8ccc1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc1d, R); }
        ecx = (((esp + 0x24) | 0)) | 0; // 8ccc1d: lea ecx, [esp + 0x24]
        fr = (ecx & ecx) | 0; fk = 10; // 8ccc21: test ecx, ecx
        if (fr === 0) { pc = 13; continue; } // 8ccc23: je 0x8ccc39
        { pc = 12; continue; }
      case 12: // 8ccc25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc25, R); }
        edx = (((esp + 0x1c) | 0)) | 0; // 8ccc25: lea edx, [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 8ccc29: push 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ccc2b: push edx
        ecx = (((esp + 0x2c) | 0)) | 0; // 8ccc2c: lea ecx, [esp + 0x2c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccc30: call 0x68d0d0
        edx = m.s32((esp + 0x1c /*loc254*/) >>> 0); // 8ccc35: mov edx, dword ptr [esp + 0x1c]
        { pc = 13; continue; }
      case 13: // 8ccc39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc39, R); }
        eax = m.s32((edi + 0x4) >>> 0); // 8ccc39: mov eax, dword ptr [edi + 4]
        edx = ((edx + 1) | 0) | 0; // 8ccc3c: inc edx
        fa = edx; fb = eax; fk = 2; // 8ccc3d: cmp edx, eax
        m.w32((esp + 0x1c /*loc254*/) >>> 0, edx); // 8ccc3f: mov dword ptr [esp + 0x1c], edx
        if (fa < fb) { pc = 1; continue; } // 8ccc43: jl 0x8ccbea
        { pc = 14; continue; }
      case 14: // 8ccc45
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc45, R); }
        eax = (((esp + 0x24) | 0)) | 0; // 8ccc45: lea eax, [esp + 0x24]
        ecx = edi; // 8ccc49: mov ecx, edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccc4b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8ccc4c: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c6100, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccc4d: call 0x8c6100
        ecx = m.s32((esp + 0x26 /*loc24a*/) >>> 0); // 8ccc52: mov ecx, dword ptr [esp + 0x26]
        m.w32((esp + 0x2e /*loc242*/) >>> 0, ecx); // 8ccc56: mov dword ptr [esp + 0x2e], ecx
        ecx = (((esp + 0x24) | 0)) | 0; // 8ccc5a: lea ecx, [esp + 0x24]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccc5e: call 0x68d1b0
        fa = eax; fb = ebp; fk = 2; // 8ccc63: cmp eax, ebp
        if (fa === fb) { pc = 68; continue; } // 8ccc65: je 0x8ccf62
        { pc = 15; continue; }
      case 15: // 8ccc6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc6b, R); }
        { pc = 17; continue; } // 8ccc6b: jmp 0x8ccc71
      case 16: // 8ccc6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc6d, R); }
        edi = m.s32((esp + 0x38 /*loc238*/) >>> 0); // 8ccc6d: mov edi, dword ptr [esp + 0x38]
        { pc = 17; continue; }
      case 17: // 8ccc71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc71, R); }
        edx = m.s32((eax) >>> 0); // 8ccc71: mov edx, dword ptr [eax]
        eax = m.s32((edi) >>> 0); // 8ccc73: mov eax, dword ptr [edi]
        ebp = m.s32((eax + edx * 4) >>> 0); // 8ccc75: mov ebp, dword ptr [eax + edx*4]
        fa = m.u8((ebp + 0x1f) >>> 0); fb = 0x1; fk = 0; // 8ccc78: cmp byte ptr [ebp + 0x1f], 1
        if (fa === fb) { pc = 67; continue; } // 8ccc7c: je 0x8ccf51
        { pc = 18; continue; }
      case 18: // 8ccc82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccc82, R); }
        eax = m.s32((ebp + 0xc) >>> 0); // 8ccc82: mov eax, dword ptr [ebp + 0xc]
        ecx = (((eax + eax * 4) | 0)) | 0; // 8ccc85: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 8ccc88: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 8ccc8b: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 8ccc8e: mov eax, dword ptr [0xae23bc]
        ecx = (((eax + edx * 2) | 0)) | 0; // 8ccc93: lea ecx, [eax + edx*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8ccc96: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8ccc97: mov ecx, dword ptr [0xae1050]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccc9d: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8ccca2: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8ccca4: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 21; continue; } // 8ccca9: je 0x8cccd2
        { pc = 19; continue; }
      case 19: // 8cccab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cccab, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8cccab: mov dl, byte ptr [eax + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8cccae: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 8cccb1: cmp dl, 5
        if (fa === fb) { pc = 21; continue; } // 8cccb4: je 0x8cccd2
        { pc = 20; continue; }
      case 20: // 8cccb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cccb6, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8cccb6: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8cccb9: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 8cccbf: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8cccc2: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8cccc5: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 8cccc7: add edx, eax
        ebx = (((edx + ecx * 4) | 0)) | 0; // 8cccc9: lea ebx, [edx + ecx*4]
        m.w32((esp + 0x1c /*loc254*/) >>> 0, ebx); // 8ccccc: mov dword ptr [esp + 0x1c], ebx
        { pc = 22; continue; } // 8cccd0: jmp 0x8cccde
      case 21: // 8cccd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cccd2, R); }
        m.w32((esp + 0x1c /*loc254*/) >>> 0, 0x0); // 8cccd2: mov dword ptr [esp + 0x1c], 0
        ebx = m.s32((esp + 0x1c /*loc254*/) >>> 0); // 8cccda: mov ebx, dword ptr [esp + 0x1c]
        { pc = 22; continue; }
      case 22: // 8cccde
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cccde, R); }
        eax = (((m.u8((ebp + 0x2c) >>> 0)) << 24 >> 24)) | 0; // 8cccde: movsx eax, byte ptr [ebp + 0x2c]
        fa = eax; fb = 0x13; fk = 2; // 8ccce2: cmp eax, 0x13
        if ((fa >>> 0) > (fb >>> 0)) { pc = 30; continue; } // 8ccce5: ja 0x8ccd20
        { pc = 23; continue; }
      case 23: // 8ccce7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccce7, R); }
        ecx = 0; // 8ccce7: xor ecx, ecx
        ecx = (ecx & -256) | (((ROT(RO_8cd134_1u, 0x8cd134, 1, ((eax + 0x8cd134) | 0))) & 0xff) << 0); // 8ccce9: mov cl, byte ptr [eax + 0x8cd134]
        pc = JT_8cccef[ecx >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 8cccef: jmp dword ptr [ecx*4 + 0x8cd114]
      case 24: // 8cccf6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cccf6, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x1); // 8cccf6: mov byte ptr [esp + 0x13], 1
        { pc = 31; continue; } // 8cccfb: jmp 0x8ccd25
      case 25: // 8cccfd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cccfd, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x2); // 8cccfd: mov byte ptr [esp + 0x13], 2
        { pc = 31; continue; } // 8ccd02: jmp 0x8ccd25
      case 26: // 8ccd04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd04, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x3); // 8ccd04: mov byte ptr [esp + 0x13], 3
        { pc = 31; continue; } // 8ccd09: jmp 0x8ccd25
      case 27: // 8ccd0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd0b, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x4); // 8ccd0b: mov byte ptr [esp + 0x13], 4
        { pc = 31; continue; } // 8ccd10: jmp 0x8ccd25
      case 28: // 8ccd12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd12, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x5); // 8ccd12: mov byte ptr [esp + 0x13], 5
        { pc = 31; continue; } // 8ccd17: jmp 0x8ccd25
      case 29: // 8ccd19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd19, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x6); // 8ccd19: mov byte ptr [esp + 0x13], 6
        { pc = 31; continue; } // 8ccd1e: jmp 0x8ccd25
      case 30: // 8ccd20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd20, R); }
        m.w8((esp + 0x13 /*loc25d*/) >>> 0, 0x0); // 8ccd20: mov byte ptr [esp + 0x13], 0
        { pc = 31; continue; }
      case 31: // 8ccd25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd25, R); }
        edx = m.s32((edi + 0x928) >>> 0); // 8ccd25: mov edx, dword ptr [edi + 0x928]
        eax = 0; // 8ccd2b: xor eax, eax
        fr = (edx & edx) | 0; fk = 10; // 8ccd2d: test edx, edx
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 35; continue; } // 8ccd2f: jle 0x8ccd51
        { pc = 32; continue; }
      case 32: // 8ccd31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd31, R); }
        ecx = m.s32((esp + 0x38 /*loc238*/) >>> 0); // 8ccd31: mov ecx, dword ptr [esp + 0x38]
        edi = m.s32((ebp + 0x20) >>> 0); // 8ccd35: mov edi, dword ptr [ebp + 0x20]
        esi = m.s32((ecx + 0x920) >>> 0); // 8ccd38: mov esi, dword ptr [ecx + 0x920]
        ecx = (((esi + 0x8) | 0)) | 0; // 8ccd3e: lea ecx, [esi + 8]
        { pc = 33; continue; }
      case 33: // 8ccd41
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd41, R); }
        fa = m.s32((ecx) >>> 0); fb = edi; fk = 2; // 8ccd41: cmp dword ptr [ecx], edi
        if (fa === fb) { pc = 41; continue; } // 8ccd43: je 0x8ccde3
        { pc = 34; continue; }
      case 34: // 8ccd49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd49, R); }
        eax = ((eax + 1) | 0) | 0; // 8ccd49: inc eax
        ecx = ((ecx + 0xc) | 0) | 0; // 8ccd4a: add ecx, 0xc
        fa = eax; fb = edx; fk = 2; // 8ccd4d: cmp eax, edx
        if (fa < fb) { pc = 33; continue; } // 8ccd4f: jl 0x8ccd41
        { pc = 35; continue; }
      case 35: // 8ccd51
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd51, R); }
        ecx = (((ebp + 0x12) | 0)) | 0; // 8ccd51: lea ecx, [ebp + 0x12]
        edx = (((esp + 0x5c) | 0)) | 0; // 8ccd54: lea edx, [esp + 0x5c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8ccd58: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ccd59: push edx
        { pc = 36; continue; }
      case 36: // 8ccd5a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd5a, R); }
        ecx = (((esp + 0x44) | 0)) | 0; // 8ccd5a: lea ecx, [esp + 0x44]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccd5e: call 0x417c10
        eax = m.s32((esp + 0x20 /*loc250*/) >>> 0); // 8ccd63: mov eax, dword ptr [esp + 0x20]
        edi = m.s32((esp + 0x14 /*loc25c*/) >>> 0); // 8ccd67: mov edi, dword ptr [esp + 0x14]
        fa = eax; fb = edi; fk = 2; // 8ccd6b: cmp eax, edi
        if (fa !== fb) { pc = 38; continue; } // 8ccd6d: jne 0x8ccd93
        { pc = 37; continue; }
      case 37: // 8ccd6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd6f, R); }
        eax = ((eax + 0x14) | 0) | 0; // 8ccd6f: add eax, 0x14
        m.w32((esp + 0x20 /*loc250*/) >>> 0, eax); // 8ccd72: mov dword ptr [esp + 0x20], eax
        eax = (Math.imul(eax, 0x1b)) | 0; // 8ccd76: imul eax, eax, 0x1b
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccd79: push eax
        eax = m.s32((esp + 0x1c /*loc258*/) >>> 0); // 8ccd7a: mov eax, dword ptr [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccd7e: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945667, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccd7f: call 0x945667
        esp = ((esp + 0x8) | 0) | 0; // 8ccd84: add esp, 8
        m.w32((esp + 0x18 /*loc258*/) >>> 0, eax); // 8ccd87: mov dword ptr [esp + 0x18], eax
        fr = (eax & eax) | 0; fk = 10; // 8ccd8b: test eax, eax
        if (fr === 0) { pc = 70; continue; } // 8ccd8d: je 0x8ccfb5
        { pc = 38; continue; }
      case 38: // 8ccd93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccd93, R); }
        ecx = edi; // 8ccd93: mov ecx, edi
        edx = m.s32((esp + 0x18 /*loc258*/) >>> 0); // 8ccd95: mov edx, dword ptr [esp + 0x18]
        ecx = (Math.imul(ecx, 0x1b)) | 0; // 8ccd99: imul ecx, ecx, 0x1b
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc25d*/) >>> 0)) & 0xff) << 0); // 8ccd9c: mov al, byte ptr [esp + 0x13]
        esi = (((ecx + edx) | 0)) | 0; // 8ccda0: lea esi, [ecx + edx]
        ecx = (((esp + 0x3c) | 0)) | 0; // 8ccda3: lea ecx, [esp + 0x3c]
        edx = (((esp + 0x54) | 0)) | 0; // 8ccda7: lea edx, [esp + 0x54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8ccdab: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ccdac: push edx
        ecx = esi; // 8ccdad: mov ecx, esi
        m.w8((esi + 0x19) >>> 0, (eax & 0xff)); // 8ccdaf: mov byte ptr [esi + 0x19], al
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccdb2: call 0x417c10
        eax = m.s32((ebp + 0xc) >>> 0); // 8ccdb7: mov eax, dword ptr [ebp + 0xc]
        edx = m.s32((esp + 0x274 /*arg0*/) >>> 0); // 8ccdba: mov edx, dword ptr [esp + 0x274]
        m.w32((esi + 0x8) >>> 0, eax); // 8ccdc1: mov dword ptr [esi + 8], eax
        ecx = (ecx & -256) | (((m.u8((ebp + 0x2d) >>> 0)) & 0xff) << 0); // 8ccdc4: mov cl, byte ptr [ebp + 0x2d]
        m.w8((esi + 0x1a) >>> 0, (ecx & 0xff)); // 8ccdc7: mov byte ptr [esi + 0x1a], cl
        eax = m.s32((ebp + 0x8) >>> 0); // 8ccdca: mov eax, dword ptr [ebp + 8]
        fa = m.s32((edx) >>> 0); fb = eax; fk = 2; // 8ccdcd: cmp dword ptr [edx], eax
        if (fa !== fb) { pc = 44; continue; } // 8ccdcf: jne 0x8cce0b
        { pc = 39; continue; }
      case 39: // 8ccdd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccdd1, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 8ccdd1: test ebx, ebx
        if (fr === 0) { pc = 43; continue; } // 8ccdd3: je 0x8ccdfc
        { pc = 40; continue; }
      case 40: // 8ccdd5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccdd5, R); }
        eax = m.s32((ebx) >>> 0); // 8ccdd5: mov eax, dword ptr [ebx]
        m.w32((esi + 0xc) >>> 0, eax); // 8ccdd7: mov dword ptr [esi + 0xc], eax
        m.w32((esi + 0x10) >>> 0, 0x0); // 8ccdda: mov dword ptr [esi + 0x10], 0
        { pc = 45; continue; } // 8ccde1: jmp 0x8cce15
      case 41: // 8ccde3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccde3, R); }
        edx = (((eax + eax * 2) | 0)) | 0; // 8ccde3: lea edx, [eax + eax*2]
        eax = (((esi + edx * 4) | 0)) | 0; // 8ccde6: lea eax, [esi + edx*4]
        fr = (eax & eax) | 0; fk = 10; // 8ccde9: test eax, eax
        if (fr === 0) { pc = 35; continue; } // 8ccdeb: je 0x8ccd51
        { pc = 42; continue; }
      case 42: // 8ccdf1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccdf1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccdf1: push eax
        eax = (((esp + 0x50) | 0)) | 0; // 8ccdf2: lea eax, [esp + 0x50]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccdf6: push eax
        { pc = 36; continue; } // 8ccdf7: jmp 0x8ccd5a
      case 43: // 8ccdfc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccdfc, R); }
        eax = (eax | -1) | 0; // 8ccdfc: or eax, 0xffffffff
        m.w32((esi + 0xc) >>> 0, eax); // 8ccdff: mov dword ptr [esi + 0xc], eax
        m.w32((esi + 0x10) >>> 0, 0x0); // 8cce02: mov dword ptr [esi + 0x10], 0
        { pc = 45; continue; } // 8cce09: jmp 0x8cce15
      case 44: // 8cce0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce0b, R); }
        m.w32((esi + 0xc) >>> 0, eax); // 8cce0b: mov dword ptr [esi + 0xc], eax
        m.w32((esi + 0x10) >>> 0, 0x1); // 8cce0e: mov dword ptr [esi + 0x10], 1
        { pc = 45; continue; }
      case 45: // 8cce15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce15, R); }
        eax = m.s32((ebp + 0x1b) >>> 0); // 8cce15: mov eax, dword ptr [ebp + 0x1b]
        m.w32((esi + 0x14) >>> 0, eax); // 8cce18: mov dword ptr [esi + 0x14], eax
        eax = (eax & -256) | (((m.u8((ebp + 0x2f) >>> 0)) & 0xff) << 0); // 8cce1b: mov al, byte ptr [ebp + 0x2f]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8cce1e: test al, al
        if (fr === 0) { pc = 50; continue; } // 8cce20: je 0x8cce3c
        { pc = 46; continue; }
      case 46: // 8cce22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce22, R); }
        eax = m.s32((ebp + 0x1b) >>> 0); // 8cce22: mov eax, dword ptr [ebp + 0x1b]
        fr = (eax & eax) | 0; fk = 10; // 8cce25: test eax, eax
        if (fr !== 0) { pc = 50; continue; } // 8cce27: jne 0x8cce3c
        { pc = 47; continue; }
      case 47: // 8cce29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce29, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x30) >>> 0)) & 0xff) << 0); // 8cce29: mov al, byte ptr [ebp + 0x30]
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 8cce2c: and al, 0xf
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8cce2e: cmp al, 3
        if (fa === fb) { pc = 49; continue; } // 8cce30: je 0x8cce36
        { pc = 48; continue; }
      case 48: // 8cce32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce32, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8cce32: cmp al, 4
        if (fa !== fb) { pc = 50; continue; } // 8cce34: jne 0x8cce3c
        { pc = 49; continue; }
      case 49: // 8cce36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce36, R); }
        m.w8((esi + 0x18) >>> 0, 0x4); // 8cce36: mov byte ptr [esi + 0x18], 4
        { pc = 53; continue; } // 8cce3a: jmp 0x8cce4d
      case 50: // 8cce3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce3c, R); }
        eax = m.s32((ebp + 0x4) >>> 0); // 8cce3c: mov eax, dword ptr [ebp + 4]
        fr = (eax & eax) | 0; fk = 10; // 8cce3f: test eax, eax
        if (fr === 0) { pc = 52; continue; } // 8cce41: je 0x8cce49
        { pc = 51; continue; }
      case 51: // 8cce43
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce43, R); }
        m.w8((esi + 0x18) >>> 0, 0x1); // 8cce43: mov byte ptr [esi + 0x18], 1
        { pc = 53; continue; } // 8cce47: jmp 0x8cce4d
      case 52: // 8cce49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce49, R); }
        m.w8((esi + 0x18) >>> 0, 0x0); // 8cce49: mov byte ptr [esi + 0x18], 0
        { pc = 53; continue; }
      case 53: // 8cce4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce4d, R); }
        eax = m.s32((ebp + 0x4) >>> 0); // 8cce4d: mov eax, dword ptr [ebp + 4]
        edi = ((edi + 1) | 0) | 0; // 8cce50: inc edi
        fr = (eax & eax) | 0; fk = 10; // 8cce51: test eax, eax
        m.w32((esp + 0x14 /*loc25c*/) >>> 0, edi); // 8cce53: mov dword ptr [esp + 0x14], edi
        if (fr === 0) { pc = 67; continue; } // 8cce57: je 0x8ccf51
        { pc = 54; continue; }
      case 54: // 8cce5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce5d, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 8cce5d: mov ecx, dword ptr [eax + 2]
        m.w32((eax + 0xa) >>> 0, ecx); // 8cce60: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((ebp + 0x4) >>> 0); // 8cce63: mov ecx, dword ptr [ebp + 4]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cce66: call 0x68d1b0
        edi = eax; // 8cce6b: mov edi, eax
        fr = (edi & edi) | 0; fk = 10; // 8cce6d: test edi, edi
        if (fr === 0) { pc = 67; continue; } // 8cce6f: je 0x8ccf51
        { pc = 55; continue; }
      case 55: // 8cce75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce75, R); }
        ebx = m.s32((esp + 0x14 /*loc25c*/) >>> 0); // 8cce75: mov ebx, dword ptr [esp + 0x14]
        eax = m.s32((esp + 0x20 /*loc250*/) >>> 0); // 8cce79: mov eax, dword ptr [esp + 0x20]
        ebx = (Math.imul(ebx, 0x1b)) | 0; // 8cce7d: imul ebx, ebx, 0x1b
        eax = (Math.imul(eax, 0x1b)) | 0; // 8cce80: imul eax, eax, 0x1b
        m.w32((esp + 0x34 /*loc23c*/) >>> 0, eax); // 8cce83: mov dword ptr [esp + 0x34], eax
        { pc = 57; continue; } // 8cce87: jmp 0x8cce8d
      case 56: // 8cce89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce89, R); }
        eax = m.s32((esp + 0x34 /*loc23c*/) >>> 0); // 8cce89: mov eax, dword ptr [esp + 0x34]
        { pc = 57; continue; }
      case 57: // 8cce8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce8d, R); }
        edx = m.s32((esp + 0x20 /*loc250*/) >>> 0); // 8cce8d: mov edx, dword ptr [esp + 0x20]
        ecx = m.s32((esp + 0x14 /*loc25c*/) >>> 0); // 8cce91: mov ecx, dword ptr [esp + 0x14]
        fa = edx; fb = ecx; fk = 2; // 8cce95: cmp edx, ecx
        if (fa !== fb) { pc = 60; continue; } // 8cce97: jne 0x8ccec7
        { pc = 58; continue; }
      case 58: // 8cce99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cce99, R); }
        eax = ((eax + 0x21c) | 0) | 0; // 8cce99: add eax, 0x21c
        esi = edx; // 8cce9e: mov esi, edx
        m.w32((esp + 0x34 /*loc23c*/) >>> 0, eax); // 8ccea0: mov dword ptr [esp + 0x34], eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccea4: push eax
        eax = m.s32((esp + 0x1c /*loc258*/) >>> 0); // 8ccea5: mov eax, dword ptr [esp + 0x1c]
        esi = ((esi + 0x14) | 0) | 0; // 8ccea9: add esi, 0x14
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cceac: push eax
        m.w32((esp + 0x28 /*loc250*/) >>> 0, esi); // 8ccead: mov dword ptr [esp + 0x28], esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945667, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cceb1: call 0x945667
        esp = ((esp + 0x8) | 0) | 0; // 8cceb6: add esp, 8
        m.w32((esp + 0x18 /*loc258*/) >>> 0, eax); // 8cceb9: mov dword ptr [esp + 0x18], eax
        fr = (eax & eax) | 0; fk = 10; // 8ccebd: test eax, eax
        if (fr === 0) { pc = 71; continue; } // 8ccebf: je 0x8cd064
        { pc = 59; continue; }
      case 59: // 8ccec5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccec5, R); }
        { pc = 61; continue; } // 8ccec5: jmp 0x8ccecb
      case 60: // 8ccec7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccec7, R); }
        eax = m.s32((esp + 0x18 /*loc258*/) >>> 0); // 8ccec7: mov eax, dword ptr [esp + 0x18]
        { pc = 61; continue; }
      case 61: // 8ccecb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccecb, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13 /*loc25d*/) >>> 0)) & 0xff) << 0); // 8ccecb: mov cl, byte ptr [esp + 0x13]
        esi = (((ebx + eax) | 0)) | 0; // 8ccecf: lea esi, [ebx + eax]
        edx = (((esp + 0x3c) | 0)) | 0; // 8cced2: lea edx, [esp + 0x3c]
        eax = (((esp + 0x44) | 0)) | 0; // 8cced6: lea eax, [esp + 0x44]
        m.w8((esi + 0x19) >>> 0, (ecx & 0xff)); // 8cceda: mov byte ptr [esi + 0x19], cl
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ccedd: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccede: push eax
        ecx = esi; // 8ccedf: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccee1: call 0x417c10
        ecx = m.s32((edi) >>> 0); // 8ccee6: mov ecx, dword ptr [edi]
        edx = m.s32((esp + 0x274 /*arg0*/) >>> 0); // 8ccee8: mov edx, dword ptr [esp + 0x274]
        m.w32((esi + 0x8) >>> 0, ecx); // 8cceef: mov dword ptr [esi + 8], ecx
        eax = m.s32((ebp + 0x8) >>> 0); // 8ccef2: mov eax, dword ptr [ebp + 8]
        fa = m.s32((edx) >>> 0); fb = eax; fk = 2; // 8ccef5: cmp dword ptr [edx], eax
        if (fa !== fb) { pc = 65; continue; } // 8ccef7: jne 0x8ccf1e
        { pc = 62; continue; }
      case 62: // 8ccef9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccef9, R); }
        eax = m.s32((esp + 0x1c /*loc254*/) >>> 0); // 8ccef9: mov eax, dword ptr [esp + 0x1c]
        fr = (eax & eax) | 0; fk = 10; // 8ccefd: test eax, eax
        if (fr === 0) { pc = 64; continue; } // 8cceff: je 0x8ccf0f
        { pc = 63; continue; }
      case 63: // 8ccf01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf01, R); }
        eax = m.s32((eax) >>> 0); // 8ccf01: mov eax, dword ptr [eax]
        m.w32((esi + 0xc) >>> 0, eax); // 8ccf03: mov dword ptr [esi + 0xc], eax
        m.w32((esi + 0x10) >>> 0, 0x1); // 8ccf06: mov dword ptr [esi + 0x10], 1
        { pc = 66; continue; } // 8ccf0d: jmp 0x8ccf28
      case 64: // 8ccf0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf0f, R); }
        eax = (eax | -1) | 0; // 8ccf0f: or eax, 0xffffffff
        m.w32((esi + 0xc) >>> 0, eax); // 8ccf12: mov dword ptr [esi + 0xc], eax
        m.w32((esi + 0x10) >>> 0, 0x1); // 8ccf15: mov dword ptr [esi + 0x10], 1
        { pc = 66; continue; } // 8ccf1c: jmp 0x8ccf28
      case 65: // 8ccf1e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf1e, R); }
        m.w32((esi + 0xc) >>> 0, eax); // 8ccf1e: mov dword ptr [esi + 0xc], eax
        m.w32((esi + 0x10) >>> 0, 0x0); // 8ccf21: mov dword ptr [esi + 0x10], 0
        { pc = 66; continue; }
      case 66: // 8ccf28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf28, R); }
        edx = m.s32((esp + 0x14 /*loc25c*/) >>> 0); // 8ccf28: mov edx, dword ptr [esp + 0x14]
        m.w32((esi + 0x14) >>> 0, 0x0); // 8ccf2c: mov dword ptr [esi + 0x14], 0
        m.w8((esi + 0x18) >>> 0, 0x1); // 8ccf33: mov byte ptr [esi + 0x18], 1
        ecx = m.s32((ebp + 0x4) >>> 0); // 8ccf37: mov ecx, dword ptr [ebp + 4]
        edx = ((edx + 1) | 0) | 0; // 8ccf3a: inc edx
        ebx = ((ebx + 0x1b) | 0) | 0; // 8ccf3b: add ebx, 0x1b
        m.w32((esp + 0x14 /*loc25c*/) >>> 0, edx); // 8ccf3e: mov dword ptr [esp + 0x14], edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccf42: call 0x68d1b0
        edi = eax; // 8ccf47: mov edi, eax
        fr = (edi & edi) | 0; fk = 10; // 8ccf49: test edi, edi
        if (fr !== 0) { pc = 56; continue; } // 8ccf4b: jne 0x8cce89
        { pc = 67; continue; }
      case 67: // 8ccf51
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf51, R); }
        ecx = (((esp + 0x24) | 0)) | 0; // 8ccf51: lea ecx, [esp + 0x24]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccf55: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ccf5a: test eax, eax
        if (fr !== 0) { pc = 16; continue; } // 8ccf5c: jne 0x8ccc6d
        { pc = 68; continue; }
      case 68: // 8ccf62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf62, R); }
        esi = m.s32((esp + 0x14 /*loc25c*/) >>> 0); // 8ccf62: mov esi, dword ptr [esp + 0x14]
        edi = m.s32((esp + 0x18 /*loc258*/) >>> 0); // 8ccf66: mov edi, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8e55f0); // 8ccf6a: push 0x8e55f0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1b); // 8ccf6f: push 0x1b
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8ccf71: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8ccf72: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945333, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccf73: call 0x945333
        ecx = m.s32((esp + 0x288 /*arg1*/) >>> 0); // 8ccf78: mov ecx, dword ptr [esp + 0x288]
        esp = ((esp + 0x10) | 0) | 0; // 8ccf7f: add esp, 0x10
        m.w32((esp + 0x26c /*loc4*/) >>> 0, -1); // 8ccf82: mov dword ptr [esp + 0x26c], 0xffffffff
        m.w32((ecx) >>> 0, edi); // 8ccf8d: mov dword ptr [ecx], edi
        ecx = (((esp + 0x24) | 0)) | 0; // 8ccf8f: lea ecx, [esp + 0x24]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccf93: call 0x68d040
        eax = esi; // 8ccf98: mov eax, esi
        { pc = 69; continue; }
      case 69: // 8ccf9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccf9a, R); }
        ecx = m.s32((esp + 0x264 /*locc*/) >>> 0); // 8ccf9a: mov ecx, dword ptr [esp + 0x264]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccfa1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccfa2: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccfa3: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccfa4: pop ebx
        /* fs */ // 8ccfa5: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x260) | 0) | 0; // 8ccfac: add esp, 0x260
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8ccfb2: ret 8
      case 70: // 8ccfb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccfb5, R); }
        eax = (((esp + 0x64) | 0)) | 0; // 8ccfb5: lea eax, [esp + 0x64]
        ecx = (((esp + 0x164) | 0)) | 0; // 8ccfb9: lea ecx, [esp + 0x164]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccfc0: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8ccfc1: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8ccfc2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8ccfc4: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8d514); // 8ccfc6: push 0xa8d514
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccfcb: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8ccfd0: add esp, 0x14
        edx = (((esp + 0x64) | 0)) | 0; // 8ccfd3: lea edx, [esp + 0x64]
        eax = (((esp + 0x164) | 0)) | 0; // 8ccfd7: lea eax, [esp + 0x164]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8ecfc); // 8ccfde: push 0xa8ecfc
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2b2c); // 8ccfe3: push 0x2b2c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ccfe8: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccfe9: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccfea: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ccfef: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a8120); // 8ccff0: push 0x9a8120
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8ccff5: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccffa: call 0x944c9f
        esp = ((esp + 0x1c) | 0) | 0; // 8ccfff: add esp, 0x1c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a8108); // 8cd002: push 0x9a8108
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae28bc); // 8cd007: push 0xae28bc
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x66f4e0, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd00c: call 0x66f4e0
        esp = ((esp + 0x8) | 0) | 0; // 8cd011: add esp, 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8cd014: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a7ff8); // 8cd019: push 0x9a7ff8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae26c4); // 8cd01e: push 0xae26c4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x66f4e0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd023: call 0x66f4e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cd028: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae26c4); // 8cd02a: push 0xae26c4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae28bc); // 8cd02f: push 0xae28bc
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd034: call 0x5e8290
        ecx = m.s32((esp + 0x290 /*arg1*/) >>> 0); // 8cd039: mov ecx, dword ptr [esp + 0x290]
        esp = ((esp + 0x18) | 0) | 0; // 8cd040: add esp, 0x18
        m.w32((esp + 0x26c /*loc4*/) >>> 0, -1); // 8cd043: mov dword ptr [esp + 0x26c], 0xffffffff
        m.w32((ecx) >>> 0, 0x0); // 8cd04e: mov dword ptr [ecx], 0
        ecx = (((esp + 0x24) | 0)) | 0; // 8cd054: lea ecx, [esp + 0x24]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd058: call 0x68d040
        eax = 0; // 8cd05d: xor eax, eax
        { pc = 69; continue; } // 8cd05f: jmp 0x8ccf9a
      case 71: // 8cd064
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cd064, R); }
        edx = (((esp + 0x164) | 0)) | 0; // 8cd064: lea edx, [esp + 0x164]
        eax = (((esp + 0x64) | 0)) | 0; // 8cd06b: lea eax, [esp + 0x64]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8cd06f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cd070: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cd071: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cd073: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8d514); // 8cd075: push 0xa8d514
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd07a: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8cd07f: add esp, 0x14
        ecx = (((esp + 0x164) | 0)) | 0; // 8cd082: lea ecx, [esp + 0x164]
        edx = (((esp + 0x64) | 0)) | 0; // 8cd089: lea edx, [esp + 0x64]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8ecfc); // 8cd08d: push 0xa8ecfc
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2b63); // 8cd092: push 0x2b63
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8cd097: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8cd098: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd099: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cd09e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a8120); // 8cd09f: push 0x9a8120
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8cd0a4: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd0a9: call 0x944c9f
        esp = ((esp + 0x1c) | 0) | 0; // 8cd0ae: add esp, 0x1c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a8108); // 8cd0b1: push 0x9a8108
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae28bc); // 8cd0b6: push 0xae28bc
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x66f4e0, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd0bb: call 0x66f4e0
        esp = ((esp + 0x8) | 0) | 0; // 8cd0c0: add esp, 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8cd0c3: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a7ff8); // 8cd0c8: push 0x9a7ff8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae26c4); // 8cd0cd: push 0xae26c4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x66f4e0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd0d2: call 0x66f4e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cd0d7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae26c4); // 8cd0d9: push 0xae26c4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae28bc); // 8cd0de: push 0xae28bc
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd0e3: call 0x5e8290
        eax = m.s32((esp + 0x290 /*arg1*/) >>> 0); // 8cd0e8: mov eax, dword ptr [esp + 0x290]
        esp = ((esp + 0x18) | 0) | 0; // 8cd0ef: add esp, 0x18
        ecx = (((esp + 0x24) | 0)) | 0; // 8cd0f2: lea ecx, [esp + 0x24]
        m.w32((esp + 0x26c /*loc4*/) >>> 0, -1); // 8cd0f6: mov dword ptr [esp + 0x26c], 0xffffffff
        m.w32((eax) >>> 0, 0x0); // 8cd101: mov dword ptr [eax], 0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cd107: call 0x68d040
        eax = 0; // 8cd10c: xor eax, eax
        { pc = 69; continue; } // 8cd10e: jmp 0x8ccf9a
      default: throw new Error(`f_8ccb80: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8ccb80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8ccb80_0(R, 0);
  return R.rv;
}
f_8ccb80.shared = true;
