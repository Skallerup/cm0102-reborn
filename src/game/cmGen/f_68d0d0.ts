// 0x68d0d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 13 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68cfc0=2tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };

function f_68d0d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 68d0d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d0d0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 68d0d0: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x95cb56); // 68d0d2: push 0x95cb56
        eax = 0; // 68d0d7: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 68d0dd: push eax
        /* fs */ // 68d0de: mov dword ptr fs:[0], esp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 68d0e5: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 68d0e6: push esi
        esi = ecx; // 68d0e7: mov esi, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xe); // 68d0e9: push 0xe
        fa = m.u16((esi) >>> 0); fb = 0x0; fk = 1; // 68d0eb: cmp word ptr [esi], 0
        if (fa !== fb) { pc = 6; continue; } // 68d0ef: jne 0x68d137
        { pc = 1; continue; }
      case 1: // 68d0f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d0f1, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cf1, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68d0f1: call 0x944cf1
        esp = ((esp + 0x4) | 0) | 0; // 68d0f6: add esp, 4
        m.w32((esp + 0x4 /*loc10*/) >>> 0, eax); // 68d0f9: mov dword ptr [esp + 4], eax
        fr = (eax & eax) | 0; fk = 10; // 68d0fd: test eax, eax
        m.w32((esp + 0x10 /*loc4*/) >>> 0, 0x0); // 68d0ff: mov dword ptr [esp + 0x10], 0
        if (fr === 0) { pc = 3; continue; } // 68d107: je 0x68d11c
        { pc = 2; continue; }
      case 2: // 68d109
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d109, R); }
        ecx = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 68d109: mov ecx, dword ptr [esp + 0x1c]
        edx = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 68d10d: mov edx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 68d111: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 68d112: push edx
        ecx = eax; // 68d113: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68cfc0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68d115: call 0x68cfc0
        { pc = 4; continue; } // 68d11a: jmp 0x68d11e
      case 3: // 68d11c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d11c, R); }
        eax = 0; // 68d11c: xor eax, eax
        { pc = 4; continue; }
      case 4: // 68d11e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d11e, R); }
        fr = (eax & eax) | 0; fk = 10; // 68d11e: test eax, eax
        m.w32((esi + 0x2) >>> 0, eax); // 68d120: mov dword ptr [esi + 2], eax
        if (fr !== 0) { pc = 12; continue; } // 68d123: jne 0x68d191
        { pc = 5; continue; }
      case 5: // 68d125
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d125, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68d125: pop esi
        ecx = m.s32((esp + 0x4 /*locc*/) >>> 0); // 68d126: mov ecx, dword ptr [esp + 4]
        /* fs */ // 68d12a: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x10) | 0) | 0; // 68d131: add esp, 0x10
        R.retN = 2; R.rv = eax; pc = -1; break out; // 68d134: ret 8
      case 6: // 68d137
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d137, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cf1, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68d137: call 0x944cf1
        esp = ((esp + 0x4) | 0) | 0; // 68d13c: add esp, 4
        m.w32((esp + 0x4 /*loc10*/) >>> 0, eax); // 68d13f: mov dword ptr [esp + 4], eax
        fr = (eax & eax) | 0; fk = 10; // 68d143: test eax, eax
        m.w32((esp + 0x10 /*loc4*/) >>> 0, 0x1); // 68d145: mov dword ptr [esp + 0x10], 1
        if (fr === 0) { pc = 8; continue; } // 68d14d: je 0x68d162
        { pc = 7; continue; }
      case 7: // 68d14f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d14f, R); }
        ecx = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 68d14f: mov ecx, dword ptr [esp + 0x1c]
        edx = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 68d153: mov edx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 68d157: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 68d158: push edx
        ecx = eax; // 68d159: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68cfc0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68d15b: call 0x68cfc0
        { pc = 9; continue; } // 68d160: jmp 0x68d164
      case 8: // 68d162
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d162, R); }
        eax = 0; // 68d162: xor eax, eax
        { pc = 9; continue; }
      case 9: // 68d164
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d164, R); }
        ecx = m.s32((esi + 0x6) >>> 0); // 68d164: mov ecx, dword ptr [esi + 6]
        m.w32((ecx + 0x6) >>> 0, eax); // 68d167: mov dword ptr [ecx + 6], eax
        eax = m.s32((esi + 0x6) >>> 0); // 68d16a: mov eax, dword ptr [esi + 6]
        ecx = m.s32((eax + 0x6) >>> 0); // 68d16d: mov ecx, dword ptr [eax + 6]
        fr = (ecx & ecx) | 0; fk = 10; // 68d170: test ecx, ecx
        if (fr !== 0) { pc = 11; continue; } // 68d172: jne 0x68d188
        { pc = 10; continue; }
      case 10: // 68d174
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d174, R); }
        eax = 0; // 68d174: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68d176: pop esi
        ecx = m.s32((esp + 0x4 /*locc*/) >>> 0); // 68d177: mov ecx, dword ptr [esp + 4]
        /* fs */ // 68d17b: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x10) | 0) | 0; // 68d182: add esp, 0x10
        R.retN = 2; R.rv = eax; pc = -1; break out; // 68d185: ret 8
      case 11: // 68d188
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d188, R); }
        m.w32((ecx + 0xa) >>> 0, eax); // 68d188: mov dword ptr [ecx + 0xa], eax
        edx = m.s32((esi + 0x6) >>> 0); // 68d18b: mov edx, dword ptr [esi + 6]
        eax = m.s32((edx + 0x6) >>> 0); // 68d18e: mov eax, dword ptr [edx + 6]
        { pc = 12; continue; }
      case 12: // 68d191
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d191, R); }
        m.w16((esi) >>> 0, (m.u16((esi) >>> 0) + 1) & 0xffff); // 68d191: inc word ptr [esi]
        ecx = eax; // 68d194: mov ecx, eax
        m.w32((esi + 0x6) >>> 0, eax); // 68d196: mov dword ptr [esi + 6], eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68d199: pop esi
        eax = m.s32((ecx) >>> 0); // 68d19a: mov eax, dword ptr [ecx]
        ecx = m.s32((esp + 0x4 /*locc*/) >>> 0); // 68d19c: mov ecx, dword ptr [esp + 4]
        /* fs */ // 68d1a0: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x10) | 0) | 0; // 68d1a7: add esp, 0x10
        R.retN = 2; R.rv = eax; pc = -1; break out; // 68d1aa: ret 8
      default: throw new Error(`f_68d0d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_68d0d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_68d0d0_0(R, 0);
  return R.rv;
}
f_68d0d0.shared = true;
