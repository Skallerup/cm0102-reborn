// 0x8c5cf0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 42 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d0d0=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };

function f_8c5cf0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8c5cf0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5cf0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c5cf0: push ecx
        eax = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 8c5cf1: mov eax, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8c5cf5: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c5cf6: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c5cf7: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8c5cf8: push edi
        edi = m.s32((eax) >>> 0); // 8c5cf9: mov edi, dword ptr [eax]
        fr = (eax & eax) | 0; fk = 10; // 8c5cfb: test eax, eax
        ebp = ecx; // 8c5cfd: mov ebp, ecx
        m.w32((esp + 0x10 /*loc4*/) >>> 0, edi); // 8c5cff: mov dword ptr [esp + 0x10], edi
        if (fr === 0) { pc = 3; continue; } // 8c5d03: je 0x8c5d17
        { pc = 1; continue; }
      case 1: // 8c5d05
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d05, R); }
        fa = edi; fb = m.s32(0xae2364 /*STAFF_COUNT*/); fk = 2; // 8c5d05: cmp edi, dword ptr [0xae2364]
        if (fa < fb) { pc = 3; continue; } // 8c5d0b: jl 0x8c5d17
        { pc = 2; continue; }
      case 2: // 8c5d0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d0d, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d0d: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d0e: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d0f: pop ebp
        eax = 0; // 8c5d10: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d12: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d13: pop ecx
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c5d14: ret 0xc
      case 3: // 8c5d17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d17, R); }
        esi = m.s32((ebp + 0x4) >>> 0); // 8c5d17: mov esi, dword ptr [ebp + 4]
        eax = m.s32((ebp) >>> 0); // 8c5d1a: mov eax, dword ptr [ebp]
        edx = 0; // 8c5d1d: xor edx, edx
        fr = (esi & esi) | 0; fk = 10; // 8c5d1f: test esi, esi
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 9; continue; } // 8c5d21: jle 0x8c5d46
        { pc = 4; continue; }
      case 4: // 8c5d23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d23, R); }
        ecx = m.s32((eax) >>> 0); // 8c5d23: mov ecx, dword ptr [eax]
        fr = (ecx & ecx) | 0; fk = 10; // 8c5d25: test ecx, ecx
        if (fr === 0) { pc = 6; continue; } // 8c5d27: je 0x8c5d2e
        { pc = 5; continue; }
      case 5: // 8c5d29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d29, R); }
        fa = m.s32((ecx + 0xc) >>> 0); fb = edi; fk = 2; // 8c5d29: cmp dword ptr [ecx + 0xc], edi
        if (fa === fb) { pc = 8; continue; } // 8c5d2c: je 0x8c5d40
        { pc = 6; continue; }
      case 6: // 8c5d2e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d2e, R); }
        edx = ((edx + 1) | 0) | 0; // 8c5d2e: inc edx
        eax = ((eax + 0x4) | 0) | 0; // 8c5d2f: add eax, 4
        fa = edx; fb = esi; fk = 2; // 8c5d32: cmp edx, esi
        if (fa < fb) { pc = 4; continue; } // 8c5d34: jl 0x8c5d23
        { pc = 7; continue; }
      case 7: // 8c5d36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d36, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d36: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d37: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d38: pop ebp
        eax = 0; // 8c5d39: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d3b: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d3c: pop ecx
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c5d3d: ret 0xc
      case 8: // 8c5d40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d40, R); }
        esi = m.s32((eax) >>> 0); // 8c5d40: mov esi, dword ptr [eax]
        fr = (esi & esi) | 0; fk = 10; // 8c5d42: test esi, esi
        if (fr !== 0) { pc = 10; continue; } // 8c5d44: jne 0x8c5d50
        { pc = 9; continue; }
      case 9: // 8c5d46
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d46, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d46: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d47: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d48: pop ebp
        eax = 0; // 8c5d49: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d4b: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5d4c: pop ecx
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c5d4d: ret 0xc
      case 10: // 8c5d50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d50, R); }
        eax = m.s32((esi) >>> 0); // 8c5d50: mov eax, dword ptr [esi]
        fr = (eax & eax) | 0; fk = 10; // 8c5d52: test eax, eax
        if (fr === 0) { pc = 29; continue; } // 8c5d54: je 0x8c5de9
        { pc = 11; continue; }
      case 11: // 8c5d5a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d5a, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 8c5d5a: mov ecx, dword ptr [eax + 2]
        m.w32((esp + 0x18 /*arg0*/) >>> 0, 0x0); // 8c5d5d: mov dword ptr [esp + 0x18], 0
        m.w32((eax + 0xa) >>> 0, ecx); // 8c5d65: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((esi) >>> 0); // 8c5d68: mov ecx, dword ptr [esi]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5d6a: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8c5d6f: test eax, eax
        if (fr === 0) { pc = 28; continue; } // 8c5d71: je 0x8c5ddd
        { pc = 12; continue; }
      case 12: // 8c5d73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d73, R); }
        ebx = m.s32((esp + 0x20 /*arg2*/) >>> 0); // 8c5d73: mov ebx, dword ptr [esp + 0x20]
        edi = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 8c5d77: mov edi, dword ptr [esp + 0x1c]
        { pc = 13; continue; }
      case 13: // 8c5d7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d7b, R); }
        edx = m.s32((eax) >>> 0); // 8c5d7b: mov edx, dword ptr [eax]
        ecx = m.s32((ebp) >>> 0); // 8c5d7d: mov ecx, dword ptr [ebp]
        edx = m.s32((ecx + edx * 4) >>> 0); // 8c5d80: mov edx, dword ptr [ecx + edx*4]
        fr = (edx & edx) | 0; fk = 10; // 8c5d83: test edx, edx
        if (fr === 0) { pc = 27; continue; } // 8c5d85: je 0x8c5dd2
        { pc = 14; continue; }
      case 14: // 8c5d87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d87, R); }
        ecx = m.s32((esp + 0x10 /*loc4*/) >>> 0); // 8c5d87: mov ecx, dword ptr [esp + 0x10]
        fa = m.s32((edx + 0xc) >>> 0); fb = ecx; fk = 2; // 8c5d8b: cmp dword ptr [edx + 0xc], ecx
        if (fa !== fb) { pc = 27; continue; } // 8c5d8e: jne 0x8c5dd2
        { pc = 15; continue; }
      case 15: // 8c5d90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d90, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 8c5d90: test ebx, ebx
        if (fr !== 0) { pc = 24; continue; } // 8c5d92: jne 0x8c5dc0
        { pc = 16; continue; }
      case 16: // 8c5d94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d94, R); }
        ecx = (ecx & -256) | (((m.u8((edx + 0x2c) >>> 0)) & 0xff) << 0); // 8c5d94: mov cl, byte ptr [edx + 0x2c]
        fa = (ecx & 0xff); fb = 0x2; fk = 0; // 8c5d97: cmp cl, 2
        if (fa === fb) { pc = 22; continue; } // 8c5d9a: je 0x8c5db5
        { pc = 17; continue; }
      case 17: // 8c5d9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5d9c, R); }
        fa = (ecx & 0xff); fb = 0x3; fk = 0; // 8c5d9c: cmp cl, 3
        if (fa === fb) { pc = 22; continue; } // 8c5d9f: je 0x8c5db5
        { pc = 18; continue; }
      case 18: // 8c5da1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5da1, R); }
        fa = (ecx & 0xff); fb = 0x14; fk = 0; // 8c5da1: cmp cl, 0x14
        if (fa === fb) { pc = 22; continue; } // 8c5da4: je 0x8c5db5
        { pc = 19; continue; }
      case 19: // 8c5da6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5da6, R); }
        fa = (ecx & 0xff); fb = 0xf; fk = 0; // 8c5da6: cmp cl, 0xf
        if (fa === fb) { pc = 23; continue; } // 8c5da9: je 0x8c5dba
        { pc = 20; continue; }
      case 20: // 8c5dab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dab, R); }
        fa = (ecx & 0xff); fb = 0x10; fk = 0; // 8c5dab: cmp cl, 0x10
        if (fa === fb) { pc = 22; continue; } // 8c5dae: je 0x8c5db5
        { pc = 21; continue; }
      case 21: // 8c5db0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5db0, R); }
        fa = (ecx & 0xff); fb = 0x4; fk = 0; // 8c5db0: cmp cl, 4
        if (fa !== fb) { pc = 24; continue; } // 8c5db3: jne 0x8c5dc0
        { pc = 22; continue; }
      case 22: // 8c5db5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5db5, R); }
        fa = (ecx & 0xff); fb = 0xf; fk = 0; // 8c5db5: cmp cl, 0xf
        if (fa !== fb) { pc = 27; continue; } // 8c5db8: jne 0x8c5dd2
        { pc = 23; continue; }
      case 23: // 8c5dba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dba, R); }
        fa = m.u8((edx + 0x2e) >>> 0); fb = 0x3; fk = 0; // 8c5dba: cmp byte ptr [edx + 0x2e], 3
        if (fa >= fb) { pc = 27; continue; } // 8c5dbe: jae 0x8c5dd2
        { pc = 24; continue; }
      case 24: // 8c5dc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dc0, R); }
        fr = (edi & edi) | 0; fk = 10; // 8c5dc0: test edi, edi
        if (fr === 0) { pc = 26; continue; } // 8c5dc2: je 0x8c5dce
        { pc = 25; continue; }
      case 25: // 8c5dc4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dc4, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 8c5dc4: push 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c5dc6: push eax
        ecx = edi; // 8c5dc7: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5dc9: call 0x68d0d0
        { pc = 26; continue; }
      case 26: // 8c5dce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dce, R); }
        m.w32((esp + 0x18 /*arg0*/) >>> 0, (m.s32((esp + 0x18 /*arg0*/) >>> 0) + 1) | 0); // 8c5dce: inc dword ptr [esp + 0x18]
        { pc = 27; continue; }
      case 27: // 8c5dd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dd2, R); }
        ecx = m.s32((esi) >>> 0); // 8c5dd2: mov ecx, dword ptr [esi]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5dd4: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8c5dd9: test eax, eax
        if (fr !== 0) { pc = 13; continue; } // 8c5ddb: jne 0x8c5d7b
        { pc = 28; continue; }
      case 28: // 8c5ddd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5ddd, R); }
        eax = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 8c5ddd: mov eax, dword ptr [esp + 0x18]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5de1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5de2: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5de3: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5de4: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5de5: pop ecx
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c5de6: ret 0xc
      case 29: // 8c5de9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5de9, R); }
        eax = m.s32((esp + 0x20 /*arg2*/) >>> 0); // 8c5de9: mov eax, dword ptr [esp + 0x20]
        fr = (eax & eax) | 0; fk = 10; // 8c5ded: test eax, eax
        if (fr !== 0) { pc = 39; continue; } // 8c5def: jne 0x8c5e20
        { pc = 30; continue; }
      case 30: // 8c5df1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5df1, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x2c) >>> 0)) & 0xff) << 0); // 8c5df1: mov al, byte ptr [esi + 0x2c]
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8c5df4: cmp al, 2
        if (fa === fb) { pc = 36; continue; } // 8c5df6: je 0x8c5e0c
        { pc = 31; continue; }
      case 31: // 8c5df8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5df8, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8c5df8: cmp al, 3
        if (fa === fb) { pc = 36; continue; } // 8c5dfa: je 0x8c5e0c
        { pc = 32; continue; }
      case 32: // 8c5dfc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5dfc, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 8c5dfc: cmp al, 0x14
        if (fa === fb) { pc = 36; continue; } // 8c5dfe: je 0x8c5e0c
        { pc = 33; continue; }
      case 33: // 8c5e00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e00, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8c5e00: cmp al, 0xf
        if (fa === fb) { pc = 37; continue; } // 8c5e02: je 0x8c5e10
        { pc = 34; continue; }
      case 34: // 8c5e04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e04, R); }
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 8c5e04: cmp al, 0x10
        if (fa === fb) { pc = 36; continue; } // 8c5e06: je 0x8c5e0c
        { pc = 35; continue; }
      case 35: // 8c5e08
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e08, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8c5e08: cmp al, 4
        if (fa !== fb) { pc = 39; continue; } // 8c5e0a: jne 0x8c5e20
        { pc = 36; continue; }
      case 36: // 8c5e0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e0c, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8c5e0c: cmp al, 0xf
        if (fa !== fb) { pc = 38; continue; } // 8c5e0e: jne 0x8c5e16
        { pc = 37; continue; }
      case 37: // 8c5e10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e10, R); }
        fa = m.u8((esi + 0x2e) >>> 0); fb = 0x3; fk = 0; // 8c5e10: cmp byte ptr [esi + 0x2e], 3
        if (fa < fb) { pc = 39; continue; } // 8c5e14: jb 0x8c5e20
        { pc = 38; continue; }
      case 38: // 8c5e16
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e16, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e16: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e17: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e18: pop ebp
        eax = 0; // 8c5e19: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e1b: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e1c: pop ecx
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c5e1d: ret 0xc
      case 39: // 8c5e20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e20, R); }
        ecx = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 8c5e20: mov ecx, dword ptr [esp + 0x1c]
        fr = (ecx & ecx) | 0; fk = 10; // 8c5e24: test ecx, ecx
        if (fr === 0) { pc = 41; continue; } // 8c5e26: je 0x8c5e33
        { pc = 40; continue; }
      case 40: // 8c5e28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e28, R); }
        esi = ((esi + 0x20) | 0) | 0; // 8c5e28: add esi, 0x20
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 8c5e2b: push 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c5e2d: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5e2e: call 0x68d0d0
        { pc = 41; continue; }
      case 41: // 8c5e33
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e33, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e33: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e34: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e35: pop ebp
        eax = 0x1; // 8c5e36: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e3b: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e3c: pop ecx
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c5e3d: ret 0xc
      default: throw new Error(`f_8c5cf0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8c5cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8c5cf0_0(R, 0);
  return R.rv;
}
f_8c5cf0.shared = true;
