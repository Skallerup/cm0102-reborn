// 0x600c90 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 20 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b900=1, 5409b0=1, 5e8290=9, 5fd480=1c, 5fe040=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };
const CV4 = { n: 1, thisEcx: false, calleeClean: false };

function f_600c90_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 600c90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600c90, R); }
        esp = ((esp - 0x200) | 0) | 0; // 600c90: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 600c96: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600c97: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600c98: push edi
        edi = m.s32((esp + 0x210 /*arg0*/) >>> 0); // 600c99: mov edi, dword ptr [esp + 0x210]
        fr = (edi & edi) | 0; fk = 10; // 600ca0: test edi, edi
        if (fr === 0) { pc = 17; continue; } // 600ca2: je 0x600e04
        { pc = 1; continue; }
      case 1: // 600ca8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ca8, R); }
        ebp = m.s32((esp + 0x214 /*arg1*/) >>> 0); // 600ca8: mov ebp, dword ptr [esp + 0x214]
        { pc = 2; continue; }
      case 2: // 600caf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600caf, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 600caf: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 600cb6: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 600cb9: shl eax, 8
        esi = m.s32((eax + 0xb74c26) >>> 0); // 600cbc: mov esi, dword ptr [eax + 0xb74c26]
        eax = m.s32((edi + 0xcf) >>> 0); // 600cc2: mov eax, dword ptr [edi + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 600cc8: test eax, eax
        if (fr === 0) { pc = 15; continue; } // 600cca: je 0x600de1
        { pc = 3; continue; }
      case 3: // 600cd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600cd0, R); }
        fa = esi; fb = eax; fk = 2; // 600cd0: cmp esi, eax
        if (fa !== fb) { pc = 15; continue; } // 600cd2: jne 0x600de1
        { pc = 4; continue; }
      case 4: // 600cd8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600cd8, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 600cd8: test ebp, ebp
        if (fr !== 0) { pc = 12; continue; } // 600cda: jne 0x600dad
        { pc = 5; continue; }
      case 5: // 600ce0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ce0, R); }
        ecx = m.s32(0xb63c98); // 600ce0: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600ce6: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fe040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600ce7: call 0x5fe040
        fr = (eax & eax) | 0; fk = 10; // 600cec: test eax, eax
        if (fr !== 0) { pc = 15; continue; } // 600cee: jne 0x600de1
        { pc = 6; continue; }
      case 6: // 600cf4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600cf4, R); }
        edx = m.s32(0xb63c98); // 600cf4: mov edx, dword ptr [0xb63c98]
        eax = esi; // 600cfa: mov eax, esi
        fr = (esi & esi) | 0; fk = 10; // 600cfc: test esi, esi
        if (fr !== 0) { pc = 9; continue; } // 600cfe: jne 0x600d75
        { pc = 7; continue; }
      case 7: // 600d00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600d00, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 600d00: movsx eax, word ptr [0xb77c7a]
        ecx = (((eax + eax * 2) | 0)) | 0; // 600d07: lea ecx, [eax + eax*2]
        ecx = (ecx << 8) | 0; // 600d0a: shl ecx, 8
        eax = m.s32((ecx + 0xb74c26) >>> 0); // 600d0d: mov eax, dword ptr [ecx + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 600d13: test eax, eax
        if (fr !== 0) { pc = 9; continue; } // 600d15: jne 0x600d75
        { pc = 8; continue; }
      case 8: // 600d17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600d17, R); }
        edx = (((esp + 0xc) | 0)) | 0; // 600d17: lea edx, [esp + 0xc]
        eax = (((esp + 0x10c) | 0)) | 0; // 600d1b: lea eax, [esp + 0x10c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600d22: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600d23: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600d24: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600d25: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 600d26: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600d2b: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 600d30: add esp, 0x14
        ecx = (((esp + 0xc) | 0)) | 0; // 600d33: lea ecx, [esp + 0xc]
        edx = (((esp + 0x10c) | 0)) | 0; // 600d37: lea edx, [esp + 0x10c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e7); // 600d3e: push 0x3e7
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600d43: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600d44: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600d45: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600d4a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 600d4b: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600d50: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600d55: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600d5a: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600d5b: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 600d60: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600d65: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 600d6a: add esp, 0x24
        m.w32(0xb67a34, esi); // 600d6d: mov dword ptr [0xb67a34], esi
        { pc = 12; continue; } // 600d73: jmp 0x600dad
      case 9: // 600d75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600d75, R); }
        ecx = m.s32((eax) >>> 0); // 600d75: mov ecx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 600d77: mov eax, dword ptr [0xae2364]
        ecx = ((ecx - eax) | 0) | 0; // 600d7c: sub ecx, eax
        fa = ecx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; ecx = (fr) | 0; // 600d7e: add ecx, 0x10
        if (((fr) | 0) < 0) { pc = 12; continue; } // 600d81: js 0x600dad
        { pc = 10; continue; }
      case 10: // 600d83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600d83, R); }
        eax = m.s32((edx + 0x4) >>> 0); // 600d83: mov eax, dword ptr [edx + 4]
        eax = ((eax - 1) | 0) | 0; // 600d86: dec eax
        fa = ecx; fb = eax; fk = 2; // 600d87: cmp ecx, eax
        if (fa > fb) { pc = 12; continue; } // 600d89: jg 0x600dad
        { pc = 11; continue; }
      case 11: // 600d8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600d8b, R); }
        eax = (((ecx + ecx * 4) | 0)) | 0; // 600d8b: lea eax, [ecx + ecx*4]
        edx = m.s32((edx) >>> 0); // 600d8e: mov edx, dword ptr [edx]
        eax = (((eax + eax * 8) | 0)) | 0; // 600d90: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 600d93: shl eax, 1
        eax = ((eax - ecx) | 0) | 0; // 600d95: sub eax, ecx
        eax = (eax << 5) | 0; // 600d97: shl eax, 5
        eax = ((eax + ecx) | 0) | 0; // 600d9a: add eax, ecx
        eax = (((eax + eax * 2) | 0)) | 0; // 600d9c: lea eax, [eax + eax*2]
        ecx = (((eax + eax * 4) | 0)) | 0; // 600d9f: lea ecx, [eax + eax*4]
        eax = m.s32((ecx + edx + 0x9a01) >>> 0); // 600da2: mov eax, dword ptr [ecx + edx + 0x9a01]
        fr = (eax & eax) | 0; fk = 10; // 600da9: test eax, eax
        if (fr !== 0) { pc = 15; continue; } // 600dab: jne 0x600de1
        { pc = 12; continue; }
      case 12: // 600dad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600dad, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x218 /*arg2*/) >>> 0)) & 0xff) << 0); // 600dad: mov al, byte ptr [esp + 0x218]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 600db4: test al, al
        if (fr !== 0) { pc = 19; continue; } // 600db6: jne 0x600e73
        { pc = 13; continue; }
      case 13: // 600dbc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600dbc, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600dbc: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600dbd: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 600dc2: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 600dc5: test eax, eax
        if (fr !== 0) { pc = 19; continue; } // 600dc7: jne 0x600e73
        { pc = 14; continue; }
      case 14: // 600dcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600dcd, R); }
        ecx = m.s32(0xb63c98); // 600dcd: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600dd3: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd480, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600dd4: call 0x5fd480
        fr = (eax & eax) | 0; fk = 10; // 600dd9: test eax, eax
        if (fr !== 0) { pc = 19; continue; } // 600ddb: jne 0x600e73
        { pc = 15; continue; }
      case 15: // 600de1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600de1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600de1: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5409b0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600de2: call 0x5409b0
        esp = ((esp + 0x4) | 0) | 0; // 600de7: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 600dea: test eax, eax
        if (fr === 0) { pc = 18; continue; } // 600dec: je 0x600e67
        { pc = 16; continue; }
      case 16: // 600dee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600dee, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 600dee: mov eax, dword ptr [edi + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600df1: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b3d0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600df2: call 0x53b3d0
        edi = eax; // 600df7: mov edi, eax
        esp = ((esp + 0x4) | 0) | 0; // 600df9: add esp, 4
        fr = (edi & edi) | 0; fk = 10; // 600dfc: test edi, edi
        if (fr !== 0) { pc = 2; continue; } // 600dfe: jne 0x600caf
        { pc = 17; continue; }
      case 17: // 600e04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600e04, R); }
        ecx = (((esp + 0x10c) | 0)) | 0; // 600e04: lea ecx, [esp + 0x10c]
        edx = (((esp + 0xc) | 0)) | 0; // 600e0b: lea edx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600e0f: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600e10: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 600e11: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 600e13: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 600e15: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600e1a: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 600e1f: add esp, 0x14
        eax = (((esp + 0x10c) | 0)) | 0; // 600e22: lea eax, [esp + 0x10c]
        ecx = (((esp + 0xc) | 0)) | 0; // 600e29: lea ecx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xb3f); // 600e2d: push 0xb3f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600e32: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600e33: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600e34: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600e39: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 600e3a: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600e3f: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600e44: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 600e49: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600e4b: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 600e50: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600e55: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 600e5a: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 600e5d: mov dword ptr [0xb67a34], 0
        { pc = 18; continue; }
      case 18: // 600e67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600e67, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600e67: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600e68: pop esi
        eax = 0; // 600e69: xor eax, eax
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600e6b: pop ebp
        esp = ((esp + 0x200) | 0) | 0; // 600e6c: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 600e72: ret
      case 19: // 600e73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600e73, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600e73: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600e74: pop esi
        eax = 0x1; // 600e75: mov eax, 1
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600e7a: pop ebp
        esp = ((esp + 0x200) | 0) | 0; // 600e7b: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 600e81: ret
      default: throw new Error(`f_600c90: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_600c90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_600c90_0(R, 0);
  return R.rv;
}
f_600c90.shared = true;
