// 0x8ce990 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 74 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca30=1tc, 53d7f0=1, 53d980=3, 68d020=0t, 68d040=0t, 68d1b0=0t, 8c5cf0=3tc, 8c5e40=2tc, 8c5fc0=2tc, 8cde70=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 1, thisEcx: true, calleeClean: true };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };
const CV3 = { n: 3, thisEcx: true, calleeClean: true };
const CV4 = { n: 1, thisEcx: false, calleeClean: false };
const CV5 = { n: 3, thisEcx: false, calleeClean: false };

function f_8ce990_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8ce990
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce990, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8ce990: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x963f78); // 8ce992: push 0x963f78
        eax = 0; // 8ce997: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ce99d: push eax
        /* fs */ // 8ce99e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x10) | 0) | 0; // 8ce9a5: sub esp, 0x10
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8ce9a8: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8ce9a9: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8ce9aa: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8ce9ab: push edi
        edi = ecx; // 8ce9ac: mov edi, ecx
        ecx = (((esp + 0x10) | 0)) | 0; // 8ce9ae: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d020, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce9b2: call 0x68d020
        ebx = m.s32((esp + 0x30 /*arg0*/) >>> 0); // 8ce9b7: mov ebx, dword ptr [esp + 0x30]
        ebp = m.s32((esp + 0x34 /*arg1*/) >>> 0); // 8ce9bb: mov ebp, dword ptr [esp + 0x34]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, 0x0); // 8ce9bf: mov dword ptr [esp + 0x28], 0
        eax = m.s32((ebx + 0x1a) >>> 0); // 8ce9c7: mov eax, dword ptr [ebx + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 8ce9ca: test eax, eax
        if (fr === 0) { pc = 9; continue; } // 8ce9cc: je 0x8cea14
        { pc = 1; continue; }
      case 1: // 8ce9ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9ce, R); }
        ecx = m.s32((eax) >>> 0); // 8ce9ce: mov ecx, dword ptr [eax]
        edx = m.s32(0x9cf458); // 8ce9d0: mov edx, dword ptr [0x9cf458]
        fa = ecx; fb = edx; fk = 2; // 8ce9d6: cmp ecx, edx
        if (fa !== fb) { pc = 9; continue; } // 8ce9d8: jne 0x8cea14
        { pc = 2; continue; }
      case 2: // 8ce9da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9da, R); }
        ecx = m.s32((ebx + 0x39) >>> 0); // 8ce9da: mov ecx, dword ptr [ebx + 0x39]
        fr = (ecx & ecx) | 0; fk = 10; // 8ce9dd: test ecx, ecx
        if (fr === 0) { pc = 4; continue; } // 8ce9df: je 0x8ce9e6
        { pc = 3; continue; }
      case 3: // 8ce9e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9e1, R); }
        fa = m.s32((ecx + 0x53) >>> 0); fb = eax; fk = 2; // 8ce9e1: cmp dword ptr [ecx + 0x53], eax
        if (fa !== fb) { pc = 9; continue; } // 8ce9e4: jne 0x8cea14
        { pc = 4; continue; }
      case 4: // 8ce9e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9e6, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 8ce9e6: test ebp, ebp
        if (fr === 0) { pc = 9; continue; } // 8ce9e8: je 0x8cea14
        { pc = 5; continue; }
      case 5: // 8ce9ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9ea, R); }
        fa = m.s32((ebp + 0x53) >>> 0); fb = eax; fk = 2; // 8ce9ea: cmp dword ptr [ebp + 0x53], eax
        if (fa === fb) { pc = 9; continue; } // 8ce9ed: je 0x8cea14
        { pc = 6; continue; }
      case 6: // 8ce9ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9ef, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8ce9ef: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8ce9f3: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 8ce9f5: je 0x8ce9fc
        { pc = 7; continue; }
      case 7: // 8ce9f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9f7, R); }
        m.w16((eax) >>> 0, 0x27); // 8ce9f7: mov word ptr [eax], 0x27
        { pc = 8; continue; }
      case 8: // 8ce9fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce9fc, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ce9fc: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cea00: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cea08: call 0x68d040
        eax = 0; // 8cea0d: xor eax, eax
        { pc = 73; continue; } // 8cea0f: jmp 0x8ced28
      case 9: // 8cea14
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea14, R); }
        eax = m.s32((ebx) >>> 0); // 8cea14: mov eax, dword ptr [ebx]
        edx = m.s32((edi + 0x86e) >>> 0); // 8cea16: mov edx, dword ptr [edi + 0x86e]
        fr = (m.u8((edx + eax * 8) >>> 0) & 0x40) & 0xff; fk = 8; // 8cea1c: test byte ptr [edx + eax*8], 0x40
        if (fr === 0) { pc = 12; continue; } // 8cea20: je 0x8cea40
        { pc = 10; continue; }
      case 10: // 8cea22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea22, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8cea22: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cea28: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cca30, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cea29: call 0x4cca30
        fr = (eax & eax) | 0; fk = 10; // 8cea2e: test eax, eax
        if (fr !== 0) { pc = 18; continue; } // 8cea30: jne 0x8cea88
        { pc = 11; continue; }
      case 11: // 8cea32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea32, R); }
        eax = m.s32((ebx) >>> 0); // 8cea32: mov eax, dword ptr [ebx]
        ecx = m.s32((edi + 0x86e) >>> 0); // 8cea34: mov ecx, dword ptr [edi + 0x86e]
        eax = (((ecx + eax * 8) | 0)) | 0; // 8cea3a: lea eax, [ecx + eax*8]
        m.w8((eax) >>> 0, (m.u8((eax) >>> 0) & 0xbf) & 0xff); // 8cea3d: and byte ptr [eax], 0xbf
        { pc = 12; continue; }
      case 12: // 8cea40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea40, R); }
        eax = m.s32((esp + 0x3c /*arg3*/) >>> 0); // 8cea40: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 8cea44: test eax, eax
        if (fr !== 0) { pc = 21; continue; } // 8cea46: jne 0x8ceaad
        { pc = 13; continue; }
      case 13: // 8cea48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea48, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cea48: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8cea4a: push ebx
        ecx = edi; // 8cea4b: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c5e40, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cea4d: call 0x8c5e40
        fr = (eax & eax) | 0; fk = 10; // 8cea52: test eax, eax
        if (fr !== 0) { pc = 15; continue; } // 8cea54: jne 0x8cea63
        { pc = 14; continue; }
      case 14: // 8cea56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea56, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cea56: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8cea57: push ebx
        ecx = edi; // 8cea58: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c5fc0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cea5a: call 0x8c5fc0
        fr = (eax & eax) | 0; fk = 10; // 8cea5f: test eax, eax
        if (fr === 0) { pc = 21; continue; } // 8cea61: je 0x8ceaad
        { pc = 15; continue; }
      case 15: // 8cea63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea63, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cea63: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8cea67: test eax, eax
        if (fr === 0) { pc = 17; continue; } // 8cea69: je 0x8cea70
        { pc = 16; continue; }
      case 16: // 8cea6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea6b, R); }
        m.w16((eax) >>> 0, 0x7); // 8cea6b: mov word ptr [eax], 7
        { pc = 17; continue; }
      case 17: // 8cea70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea70, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cea70: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cea74: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cea7c: call 0x68d040
        eax = 0; // 8cea81: xor eax, eax
        { pc = 73; continue; } // 8cea83: jmp 0x8ced28
      case 18: // 8cea88
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea88, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cea88: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8cea8c: test eax, eax
        if (fr === 0) { pc = 20; continue; } // 8cea8e: je 0x8cea95
        { pc = 19; continue; }
      case 19: // 8cea90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea90, R); }
        m.w16((eax) >>> 0, 0x21); // 8cea90: mov word ptr [eax], 0x21
        { pc = 20; continue; }
      case 20: // 8cea95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cea95, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cea95: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cea99: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceaa1: call 0x68d040
        eax = 0; // 8ceaa6: xor eax, eax
        { pc = 73; continue; } // 8ceaa8: jmp 0x8ced28
      case 21: // 8ceaad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceaad, R); }
        edx = m.s32((edi + 0x92e) >>> 0); // 8ceaad: mov edx, dword ptr [edi + 0x92e]
        esi = (((edi + 0x92c) | 0)) | 0; // 8ceab3: lea esi, [edi + 0x92c]
        ecx = esi; // 8ceab9: mov ecx, esi
        m.w32((esi + 0xa) >>> 0, edx); // 8ceabb: mov dword ptr [esi + 0xa], edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceabe: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ceac3: test eax, eax
        if (fr === 0) { pc = 24; continue; } // 8ceac5: je 0x8ceada
        { pc = 22; continue; }
      case 22: // 8ceac7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceac7, R); }
        ecx = m.s32((ebx) >>> 0); // 8ceac7: mov ecx, dword ptr [ebx]
        edx = m.s32((eax) >>> 0); // 8ceac9: mov edx, dword ptr [eax]
        fa = ecx; fb = edx; fk = 2; // 8ceacb: cmp ecx, edx
        if (fa === fb) { pc = 28; continue; } // 8ceacd: je 0x8ceb20
        { pc = 23; continue; }
      case 23: // 8ceacf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceacf, R); }
        ecx = esi; // 8ceacf: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cead1: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8cead6: test eax, eax
        if (fr !== 0) { pc = 22; continue; } // 8cead8: jne 0x8ceac7
        { pc = 24; continue; }
      case 24: // 8ceada
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceada, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8ceada: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8ceadc: push ebx
        ecx = edi; // 8ceadd: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8cde70, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceadf: call 0x8cde70
        fr = (eax & eax) | 0; fk = 10; // 8ceae4: test eax, eax
        if (fr === 0) { pc = 39; continue; } // 8ceae6: je 0x8ceb89
        { pc = 25; continue; }
      case 25: // 8ceaec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceaec, R); }
        edx = (((esp + 0x10) | 0)) | 0; // 8ceaec: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8ceaf0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ceaf2: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8ceaf3: push ebx
        ecx = edi; // 8ceaf4: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c5cf0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceaf6: call 0x8c5cf0
        eax = m.s32((esp + 0x12 /*loc1a*/) >>> 0); // 8ceafb: mov eax, dword ptr [esp + 0x12]
        ecx = (((esp + 0x10) | 0)) | 0; // 8ceaff: lea ecx, [esp + 0x10]
        m.w32((esp + 0x1a /*loc12*/) >>> 0, eax); // 8ceb03: mov dword ptr [esp + 0x1a], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceb07: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ceb0c: test eax, eax
        if (fr === 0) { pc = 39; continue; } // 8ceb0e: je 0x8ceb89
        { pc = 26; continue; }
      case 26: // 8ceb10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb10, R); }
        eax = m.s32((eax) >>> 0); // 8ceb10: mov eax, dword ptr [eax]
        ecx = m.s32((edi + 0x4) >>> 0); // 8ceb12: mov ecx, dword ptr [edi + 4]
        fa = eax; fb = ecx; fk = 2; // 8ceb15: cmp eax, ecx
        if (fa >= fb) { pc = 31; continue; } // 8ceb17: jge 0x8ceb45
        { pc = 27; continue; }
      case 27: // 8ceb19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb19, R); }
        ecx = m.s32((edi) >>> 0); // 8ceb19: mov ecx, dword ptr [edi]
        eax = (((ecx + eax * 4) | 0)) | 0; // 8ceb1b: lea eax, [ecx + eax*4]
        { pc = 32; continue; } // 8ceb1e: jmp 0x8ceb47
      case 28: // 8ceb20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb20, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8ceb20: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8ceb24: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 8ceb26: je 0x8ceb2d
        { pc = 29; continue; }
      case 29: // 8ceb28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb28, R); }
        m.w16((eax) >>> 0, 0x1); // 8ceb28: mov word ptr [eax], 1
        { pc = 30; continue; }
      case 30: // 8ceb2d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb2d, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ceb2d: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8ceb31: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceb39: call 0x68d040
        eax = 0; // 8ceb3e: xor eax, eax
        { pc = 73; continue; } // 8ceb40: jmp 0x8ced28
      case 31: // 8ceb45
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb45, R); }
        eax = m.s32((edi) >>> 0); // 8ceb45: mov eax, dword ptr [edi]
        { pc = 32; continue; }
      case 32: // 8ceb47
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb47, R); }
        ecx = m.s32((eax) >>> 0); // 8ceb47: mov ecx, dword ptr [eax]
        eax = (eax & -256) | (((m.u8((ecx + 0x2c) >>> 0)) & 0xff) << 0); // 8ceb49: mov al, byte ptr [ecx + 0x2c]
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 8ceb4c: cmp al, 0xa
        if (fa === fb) { pc = 50; continue; } // 8ceb4e: je 0x8cec28
        { pc = 33; continue; }
      case 33: // 8ceb54
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb54, R); }
        fa = (eax & 0xff); fb = 0xb; fk = 0; // 8ceb54: cmp al, 0xb
        if (fa === fb) { pc = 50; continue; } // 8ceb56: je 0x8cec28
        { pc = 34; continue; }
      case 34: // 8ceb5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb5c, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 8ceb5c: cmp al, 0xc
        if (fa === fb) { pc = 50; continue; } // 8ceb5e: je 0x8cec28
        { pc = 35; continue; }
      case 35: // 8ceb64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb64, R); }
        fa = (eax & 0xff); fb = 0xd; fk = 0; // 8ceb64: cmp al, 0xd
        if (fa === fb) { pc = 50; continue; } // 8ceb66: je 0x8cec28
        { pc = 36; continue; }
      case 36: // 8ceb6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb6c, R); }
        fa = (eax & 0xff); fb = 0xe; fk = 0; // 8ceb6c: cmp al, 0xe
        if (fa === fb) { pc = 50; continue; } // 8ceb6e: je 0x8cec28
        { pc = 37; continue; }
      case 37: // 8ceb74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb74, R); }
        fa = (eax & 0xff); fb = 0x13; fk = 0; // 8ceb74: cmp al, 0x13
        if (fa === fb) { pc = 47; continue; } // 8ceb76: je 0x8cec03
        { pc = 38; continue; }
      case 38: // 8ceb7c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb7c, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ceb7c: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceb80: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ceb85: test eax, eax
        if (fr !== 0) { pc = 26; continue; } // 8ceb87: jne 0x8ceb10
        { pc = 39; continue; }
      case 39: // 8ceb89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb89, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 8ceb89: test ebp, ebp
        if (fr === 0) { pc = 70; continue; } // 8ceb8b: je 0x8ced05
        { pc = 40; continue; }
      case 40: // 8ceb91
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb91, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 8ceb91: test ebx, ebx
        if (fr === 0) { pc = 70; continue; } // 8ceb93: je 0x8ced05
        { pc = 41; continue; }
      case 41: // 8ceb99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceb99, R); }
        eax = m.s32((ebx + 0x61) >>> 0); // 8ceb99: mov eax, dword ptr [ebx + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 8ceb9c: test eax, eax
        if (fr === 0) { pc = 70; continue; } // 8ceb9e: je 0x8ced05
        { pc = 42; continue; }
      case 42: // 8ceba4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceba4, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8ceba4: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d7f0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceba5: call 0x53d7f0
        esp = ((esp + 0x4) | 0) | 0; // 8cebaa: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8cebad: test eax, eax
        if (fr === 0) { pc = 53; continue; } // 8cebaf: je 0x8cec51
        { pc = 43; continue; }
      case 43: // 8cebb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cebb5, R); }
        eax = m.s32(0x9cf424); // 8cebb5: mov eax, dword ptr [0x9cf424]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8cebba: push 1
        edx = (((eax + eax * 8) | 0)) | 0; // 8cebbc: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 8cebbf: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 8cebc2: add edx, eax
        eax = m.s32(0xae23a8); // 8cebc4: mov eax, dword ptr [0xae23a8]
        ecx = (((eax + edx * 2) | 0)) | 0; // 8cebc9: lea ecx, [eax + edx*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8cebcc: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8cebcd: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cebce: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 8cebd3: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 8cebd6: test eax, eax
        if (fr === 0) { pc = 70; continue; } // 8cebd8: je 0x8ced05
        { pc = 44; continue; }
      case 44: // 8cebde
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cebde, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cebde: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8cebe2: test eax, eax
        if (fr === 0) { pc = 46; continue; } // 8cebe4: je 0x8cebeb
        { pc = 45; continue; }
      case 45: // 8cebe6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cebe6, R); }
        m.w16((eax) >>> 0, 0x19); // 8cebe6: mov word ptr [eax], 0x19
        { pc = 46; continue; }
      case 46: // 8cebeb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cebeb, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cebeb: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cebef: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cebf7: call 0x68d040
        eax = 0; // 8cebfc: xor eax, eax
        { pc = 73; continue; } // 8cebfe: jmp 0x8ced28
      case 47: // 8cec03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec03, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cec03: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8cec07: test eax, eax
        if (fr === 0) { pc = 49; continue; } // 8cec09: je 0x8cec10
        { pc = 48; continue; }
      case 48: // 8cec0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec0b, R); }
        m.w16((eax) >>> 0, 0x20); // 8cec0b: mov word ptr [eax], 0x20
        { pc = 49; continue; }
      case 49: // 8cec10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec10, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cec10: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cec14: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cec1c: call 0x68d040
        eax = 0; // 8cec21: xor eax, eax
        { pc = 73; continue; } // 8cec23: jmp 0x8ced28
      case 50: // 8cec28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec28, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cec28: mov eax, dword ptr [esp + 0x38]
        m.w8((ecx + 0x2d) >>> 0, 0x1); // 8cec2c: mov byte ptr [ecx + 0x2d], 1
        fr = (eax & eax) | 0; fk = 10; // 8cec30: test eax, eax
        if (fr === 0) { pc = 52; continue; } // 8cec32: je 0x8cec39
        { pc = 51; continue; }
      case 51: // 8cec34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec34, R); }
        m.w16((eax) >>> 0, 0x12); // 8cec34: mov word ptr [eax], 0x12
        { pc = 52; continue; }
      case 52: // 8cec39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec39, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cec39: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cec3d: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cec45: call 0x68d040
        eax = 0; // 8cec4a: xor eax, eax
        { pc = 73; continue; } // 8cec4c: jmp 0x8ced28
      case 53: // 8cec51
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec51, R); }
        eax = m.s32((ebp + 0x53) >>> 0); // 8cec51: mov eax, dword ptr [ebp + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 8cec54: test eax, eax
        if (fr === 0) { pc = 61; continue; } // 8cec56: je 0x8ceca9
        { pc = 54; continue; }
      case 54: // 8cec58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec58, R); }
        edx = m.s32((eax) >>> 0); // 8cec58: mov edx, dword ptr [eax]
        ecx = m.s32(0x9cf4dc); // 8cec5a: mov ecx, dword ptr [0x9cf4dc]
        fa = edx; fb = ecx; fk = 2; // 8cec60: cmp edx, ecx
        if (fa !== fb) { pc = 61; continue; } // 8cec62: jne 0x8ceca9
        { pc = 55; continue; }
      case 55: // 8cec64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec64, R); }
        ecx = m.s32((ebp + 0x57) >>> 0); // 8cec64: mov ecx, dword ptr [ebp + 0x57]
        fr = (ecx & ecx) | 0; fk = 10; // 8cec67: test ecx, ecx
        if (fr === 0) { pc = 57; continue; } // 8cec69: je 0x8cec77
        { pc = 56; continue; }
      case 56: // 8cec6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec6b, R); }
        ecx = m.s32((ecx) >>> 0); // 8cec6b: mov ecx, dword ptr [ecx]
        edx = m.s32(0x9cf8d8); // 8cec6d: mov edx, dword ptr [0x9cf8d8]
        fa = ecx; fb = edx; fk = 2; // 8cec73: cmp ecx, edx
        if (fa === fb) { pc = 61; continue; } // 8cec75: je 0x8ceca9
        { pc = 57; continue; }
      case 57: // 8cec77
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec77, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8cec77: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cec79: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8cec7a: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cec7b: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 8cec80: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 8cec83: test eax, eax
        if (fr === 0) { pc = 70; continue; } // 8cec85: je 0x8ced05
        { pc = 58; continue; }
      case 58: // 8cec87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec87, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cec87: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8cec8b: test eax, eax
        if (fr === 0) { pc = 60; continue; } // 8cec8d: je 0x8cec94
        { pc = 59; continue; }
      case 59: // 8cec8f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec8f, R); }
        m.w16((eax) >>> 0, 0x28); // 8cec8f: mov word ptr [eax], 0x28
        { pc = 60; continue; }
      case 60: // 8cec94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cec94, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cec94: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cec98: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ceca0: call 0x68d040
        eax = 0; // 8ceca5: xor eax, eax
        { pc = 73; continue; } // 8ceca7: jmp 0x8ced28
      case 61: // 8ceca9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceca9, R); }
        eax = m.s32((ebp) >>> 0); // 8ceca9: mov eax, dword ptr [ebp]
        ecx = m.s32(0x9d0128); // 8cecac: mov ecx, dword ptr [0x9d0128]
        fa = eax; fb = ecx; fk = 2; // 8cecb2: cmp eax, ecx
        if (fa === fb) { pc = 63; continue; } // 8cecb4: je 0x8cecbe
        { pc = 62; continue; }
      case 62: // 8cecb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cecb6, R); }
        fa = eax; fb = m.s32(0x9d01a0); fk = 2; // 8cecb6: cmp eax, dword ptr [0x9d01a0]
        if (fa !== fb) { pc = 70; continue; } // 8cecbc: jne 0x8ced05
        { pc = 63; continue; }
      case 63: // 8cecbe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cecbe, R); }
        eax = m.s32((ebx + 0x1a) >>> 0); // 8cecbe: mov eax, dword ptr [ebx + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 8cecc1: test eax, eax
        if (fr === 0) { pc = 65; continue; } // 8cecc3: je 0x8cecd0
        { pc = 64; continue; }
      case 64: // 8cecc5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cecc5, R); }
        edx = m.s32((eax) >>> 0); // 8cecc5: mov edx, dword ptr [eax]
        eax = m.s32(0x9cf488); // 8cecc7: mov eax, dword ptr [0x9cf488]
        fa = edx; fb = eax; fk = 2; // 8ceccc: cmp edx, eax
        if (fa !== fb) { pc = 70; continue; } // 8cecce: jne 0x8ced05
        { pc = 65; continue; }
      case 65: // 8cecd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cecd0, R); }
        eax = m.s32((ebx + 0x1e) >>> 0); // 8cecd0: mov eax, dword ptr [ebx + 0x1e]
        fr = (eax & eax) | 0; fk = 10; // 8cecd3: test eax, eax
        if (fr === 0) { pc = 67; continue; } // 8cecd5: je 0x8cece3
        { pc = 66; continue; }
      case 66: // 8cecd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cecd7, R); }
        eax = m.s32((eax) >>> 0); // 8cecd7: mov eax, dword ptr [eax]
        ecx = m.s32(0x9cf424); // 8cecd9: mov ecx, dword ptr [0x9cf424]
        fa = eax; fb = ecx; fk = 2; // 8cecdf: cmp eax, ecx
        if (fa === fb) { pc = 70; continue; } // 8cece1: je 0x8ced05
        { pc = 67; continue; }
      case 67: // 8cece3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cece3, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8cece3: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8cece7: test eax, eax
        if (fr === 0) { pc = 69; continue; } // 8cece9: je 0x8cecf0
        { pc = 68; continue; }
      case 68: // 8ceceb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ceceb, R); }
        m.w16((eax) >>> 0, 0x1a); // 8ceceb: mov word ptr [eax], 0x1a
        { pc = 69; continue; }
      case 69: // 8cecf0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cecf0, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cecf0: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cecf4: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cecfc: call 0x68d040
        eax = 0; // 8ced01: xor eax, eax
        { pc = 73; continue; } // 8ced03: jmp 0x8ced28
      case 70: // 8ced05
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ced05, R); }
        eax = m.s32((esp + 0x38 /*arg2*/) >>> 0); // 8ced05: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8ced09: test eax, eax
        if (fr === 0) { pc = 72; continue; } // 8ced0b: je 0x8ced12
        { pc = 71; continue; }
      case 71: // 8ced0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ced0d, R); }
        m.w16((eax) >>> 0, 0x0); // 8ced0d: mov word ptr [eax], 0
        { pc = 72; continue; }
      case 72: // 8ced12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ced12, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ced12: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8ced16: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ced1e: call 0x68d040
        eax = 0x1; // 8ced23: mov eax, 1
        { pc = 73; continue; }
      case 73: // 8ced28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ced28, R); }
        ecx = m.s32((esp + 0x20 /*locc*/) >>> 0); // 8ced28: mov ecx, dword ptr [esp + 0x20]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ced2c: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ced2d: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ced2e: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ced2f: pop ebx
        /* fs */ // 8ced30: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x1c) | 0) | 0; // 8ced37: add esp, 0x1c
        R.retN = 4; R.rv = eax; pc = -1; break out; // 8ced3a: ret 0x10
      default: throw new Error(`f_8ce990: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8ce990(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8ce990_0(R, 0);
  return R.rv;
}
f_8ce990.shared = true;
