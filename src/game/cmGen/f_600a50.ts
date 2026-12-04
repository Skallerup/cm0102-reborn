// 0x600a50 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 28 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b900=1, 5409b0=1, 5e8290=9, 5fd480=1c, 5fd6b0=2c, 5fe040=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };
const CV4 = { n: 1, thisEcx: false, calleeClean: false };
const CV5 = { n: 2, thisEcx: false, calleeClean: true };

function f_600a50_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 600a50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a50, R); }
        esp = ((esp - 0x200) | 0) | 0; // 600a50: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600a56: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 600a57: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600a58: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600a59: push edi
        edi = m.s32((esp + 0x214 /*arg0*/) >>> 0); // 600a5a: mov edi, dword ptr [esp + 0x214]
        ebx = 0; // 600a61: xor ebx, ebx
        fa = edi; fb = ebx; fk = 2; // 600a63: cmp edi, ebx
        if (fa === fb) { pc = 25; continue; } // 600a65: je 0x600c0f
        { pc = 1; continue; }
      case 1: // 600a6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a6b, R); }
        ebp = m.s32((esp + 0x224 /*arg4*/) >>> 0); // 600a6b: mov ebp, dword ptr [esp + 0x224]
        esi = m.s32((esp + 0x220 /*arg3*/) >>> 0); // 600a72: mov esi, dword ptr [esp + 0x220]
        { pc = 2; continue; }
      case 2: // 600a79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a79, R); }
        fa = esi; fb = ebx; fk = 2; // 600a79: cmp esi, ebx
        if (fa !== fb) { pc = 4; continue; } // 600a7b: jne 0x600a83
        { pc = 3; continue; }
      case 3: // 600a7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a7d, R); }
        esi = m.s32((edi + 0xcf) >>> 0); // 600a7d: mov esi, dword ptr [edi + 0xcf]
        { pc = 4; continue; }
      case 4: // 600a83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a83, R); }
        eax = m.s32((edi + 0xcf) >>> 0); // 600a83: mov eax, dword ptr [edi + 0xcf]
        fa = eax; fb = ebx; fk = 2; // 600a89: cmp eax, ebx
        if (fa === fb) { pc = 23; continue; } // 600a8b: je 0x600be5
        { pc = 5; continue; }
      case 5: // 600a91
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a91, R); }
        fa = esi; fb = eax; fk = 2; // 600a91: cmp esi, eax
        if (fa !== fb) { pc = 23; continue; } // 600a93: jne 0x600be5
        { pc = 6; continue; }
      case 6: // 600a99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600a99, R); }
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 600a99: mov eax, dword ptr [0xae2364]
        ecx = m.s32((esi) >>> 0); // 600a9e: mov ecx, dword ptr [esi]
        eax = ((eax + -16) | 0) | 0; // 600aa0: add eax, -0x10
        fa = ecx; fb = eax; fk = 2; // 600aa3: cmp ecx, eax
        if (fa < fb) { pc = 23; continue; } // 600aa5: jl 0x600be5
        { pc = 7; continue; }
      case 7: // 600aab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600aab, R); }
        fa = m.s32((esp + 0x218 /*arg1*/) >>> 0); fb = ebx; fk = 2; // 600aab: cmp dword ptr [esp + 0x218], ebx
        if (fa !== fb) { pc = 15; continue; } // 600ab2: jne 0x600b83
        { pc = 8; continue; }
      case 8: // 600ab8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ab8, R); }
        ecx = m.s32(0xb63c98); // 600ab8: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600abe: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fe040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600abf: call 0x5fe040
        fr = (eax & eax) | 0; fk = 10; // 600ac4: test eax, eax
        if (fr !== 0) { pc = 23; continue; } // 600ac6: jne 0x600be5
        { pc = 9; continue; }
      case 9: // 600acc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600acc, R); }
        edx = m.s32(0xb63c98); // 600acc: mov edx, dword ptr [0xb63c98]
        fa = esi; fb = ebx; fk = 2; // 600ad2: cmp esi, ebx
        eax = esi; // 600ad4: mov eax, esi
        if (fa !== fb) { pc = 12; continue; } // 600ad6: jne 0x600b4d
        { pc = 10; continue; }
      case 10: // 600ad8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ad8, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 600ad8: movsx eax, word ptr [0xb77c7a]
        ecx = (((eax + eax * 2) | 0)) | 0; // 600adf: lea ecx, [eax + eax*2]
        ecx = (ecx << 8) | 0; // 600ae2: shl ecx, 8
        eax = m.s32((ecx + 0xb74c26) >>> 0); // 600ae5: mov eax, dword ptr [ecx + 0xb74c26]
        fa = eax; fb = ebx; fk = 2; // 600aeb: cmp eax, ebx
        if (fa !== fb) { pc = 12; continue; } // 600aed: jne 0x600b4d
        { pc = 11; continue; }
      case 11: // 600aef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600aef, R); }
        edx = (((esp + 0x10) | 0)) | 0; // 600aef: lea edx, [esp + 0x10]
        eax = (((esp + 0x110) | 0)) | 0; // 600af3: lea eax, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600afa: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600afb: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600afc: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600afd: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 600afe: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600b03: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 600b08: add esp, 0x14
        ecx = (((esp + 0x10) | 0)) | 0; // 600b0b: lea ecx, [esp + 0x10]
        edx = (((esp + 0x110) | 0)) | 0; // 600b0f: lea edx, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e7); // 600b16: push 0x3e7
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600b1b: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600b1c: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600b1d: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600b22: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 600b23: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600b28: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600b2d: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600b32: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600b33: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 600b38: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600b3d: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 600b42: add esp, 0x24
        m.w32(0xb67a34, ebx); // 600b45: mov dword ptr [0xb67a34], ebx
        { pc = 15; continue; } // 600b4b: jmp 0x600b83
      case 12: // 600b4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600b4d, R); }
        ecx = m.s32((eax) >>> 0); // 600b4d: mov ecx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 600b4f: mov eax, dword ptr [0xae2364]
        ecx = ((ecx - eax) | 0) | 0; // 600b54: sub ecx, eax
        fa = ecx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; ecx = (fr) | 0; // 600b56: add ecx, 0x10
        if (((fr) | 0) < 0) { pc = 15; continue; } // 600b59: js 0x600b83
        { pc = 13; continue; }
      case 13: // 600b5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600b5b, R); }
        eax = m.s32((edx + 0x4) >>> 0); // 600b5b: mov eax, dword ptr [edx + 4]
        eax = ((eax - 1) | 0) | 0; // 600b5e: dec eax
        fa = ecx; fb = eax; fk = 2; // 600b5f: cmp ecx, eax
        if (fa > fb) { pc = 15; continue; } // 600b61: jg 0x600b83
        { pc = 14; continue; }
      case 14: // 600b63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600b63, R); }
        eax = (((ecx + ecx * 4) | 0)) | 0; // 600b63: lea eax, [ecx + ecx*4]
        edx = m.s32((edx) >>> 0); // 600b66: mov edx, dword ptr [edx]
        eax = (((eax + eax * 8) | 0)) | 0; // 600b68: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 600b6b: shl eax, 1
        eax = ((eax - ecx) | 0) | 0; // 600b6d: sub eax, ecx
        eax = (eax << 5) | 0; // 600b6f: shl eax, 5
        eax = ((eax + ecx) | 0) | 0; // 600b72: add eax, ecx
        eax = (((eax + eax * 2) | 0)) | 0; // 600b74: lea eax, [eax + eax*2]
        ecx = (((eax + eax * 4) | 0)) | 0; // 600b77: lea ecx, [eax + eax*4]
        fa = m.s32((ecx + edx + 0x9a01) >>> 0); fb = ebx; fk = 2; // 600b7a: cmp dword ptr [ecx + edx + 0x9a01], ebx
        if (fa !== fb) { pc = 23; continue; } // 600b81: jne 0x600be5
        { pc = 15; continue; }
      case 15: // 600b83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600b83, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600b83: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600b84: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 600b89: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 600b8c: test eax, eax
        if (fr === 0) { pc = 20; continue; } // 600b8e: je 0x600bbc
        { pc = 16; continue; }
      case 16: // 600b90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600b90, R); }
        fa = ebp; fb = ebx; fk = 2; // 600b90: cmp ebp, ebx
        if (fa !== fb) { pc = 27; continue; } // 600b92: jne 0x600c78
        { pc = 17; continue; }
      case 17: // 600b98
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600b98, R); }
        fa = m.u8((esp + 0x21c /*arg2*/) >>> 0); fb = (ebx & 0xff); fk = 0; // 600b98: cmp byte ptr [esp + 0x21c], bl
        if (fa !== fb) { pc = 27; continue; } // 600b9f: jne 0x600c78
        { pc = 18; continue; }
      case 18: // 600ba5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ba5, R); }
        ecx = m.s32(0xb63c98); // 600ba5: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600bab: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600bac: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd6b0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600bad: call 0x5fd6b0
        fr = (eax & eax) | 0; fk = 10; // 600bb2: test eax, eax
        if (fr !== 0) { pc = 27; continue; } // 600bb4: jne 0x600c78
        { pc = 19; continue; }
      case 19: // 600bba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600bba, R); }
        { pc = 23; continue; } // 600bba: jmp 0x600be5
      case 20: // 600bbc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600bbc, R); }
        fa = ebp; fb = ebx; fk = 2; // 600bbc: cmp ebp, ebx
        if (fa !== fb) { pc = 27; continue; } // 600bbe: jne 0x600c78
        { pc = 21; continue; }
      case 21: // 600bc4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600bc4, R); }
        fa = m.u8((esp + 0x21c /*arg2*/) >>> 0); fb = (ebx & 0xff); fk = 0; // 600bc4: cmp byte ptr [esp + 0x21c], bl
        if (fa !== fb) { pc = 27; continue; } // 600bcb: jne 0x600c78
        { pc = 22; continue; }
      case 22: // 600bd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600bd1, R); }
        ecx = m.s32(0xb63c98); // 600bd1: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600bd7: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd480, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600bd8: call 0x5fd480
        fr = (eax & eax) | 0; fk = 10; // 600bdd: test eax, eax
        if (fr !== 0) { pc = 27; continue; } // 600bdf: jne 0x600c78
        { pc = 23; continue; }
      case 23: // 600be5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600be5, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600be5: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5409b0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600be6: call 0x5409b0
        esp = ((esp + 0x4) | 0) | 0; // 600beb: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 600bee: test eax, eax
        if (fr === 0) { pc = 26; continue; } // 600bf0: je 0x600c6b
        { pc = 24; continue; }
      case 24: // 600bf2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600bf2, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 600bf2: mov eax, dword ptr [edi + 0x53]
        m.w8((esp + 0x21c /*arg2*/) >>> 0, (ebx & 0xff)); // 600bf5: mov byte ptr [esp + 0x21c], bl
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600bfc: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b3d0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600bfd: call 0x53b3d0
        edi = eax; // 600c02: mov edi, eax
        esp = ((esp + 0x4) | 0) | 0; // 600c04: add esp, 4
        fa = edi; fb = ebx; fk = 2; // 600c07: cmp edi, ebx
        if (fa !== fb) { pc = 2; continue; } // 600c09: jne 0x600a79
        { pc = 25; continue; }
      case 25: // 600c0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600c0f, R); }
        ecx = (((esp + 0x110) | 0)) | 0; // 600c0f: lea ecx, [esp + 0x110]
        edx = (((esp + 0x10) | 0)) | 0; // 600c16: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600c1a: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600c1b: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600c1c: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600c1d: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 600c1e: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600c23: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 600c28: add esp, 0x14
        eax = (((esp + 0x110) | 0)) | 0; // 600c2b: lea eax, [esp + 0x110]
        ecx = (((esp + 0x10) | 0)) | 0; // 600c32: lea ecx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xb0a); // 600c36: push 0xb0a
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600c3b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600c3c: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600c3d: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600c42: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 600c43: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600c48: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600c4d: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600c52: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600c53: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 600c58: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600c5d: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 600c62: add esp, 0x24
        m.w32(0xb67a34, ebx); // 600c65: mov dword ptr [0xb67a34], ebx
        { pc = 26; continue; }
      case 26: // 600c6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600c6b, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c6b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c6c: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c6d: pop ebp
        eax = 0; // 600c6e: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c70: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 600c71: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 600c77: ret
      case 27: // 600c78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600c78, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c78: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c79: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c7a: pop ebp
        eax = 0x1; // 600c7b: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600c80: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 600c81: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 600c87: ret
      default: throw new Error(`f_600a50: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_600a50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_600a50_0(R, 0);
  return R.rv;
}
f_600a50.shared = true;
