// 0x7875e0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53ca90=1, 5fd210=1c, 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: false, calleeClean: false };
const CV1 = { n: 1, thisEcx: false, calleeClean: false };
const CV2 = { n: 1, thisEcx: false, calleeClean: true };

function f_7875e0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 7875e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7875e0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7875e0: push esi
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 7875e1: mov esi, dword ptr [esp + 8]
        fr = (esi & esi) | 0; fk = 10; // 7875e5: test esi, esi
        if (fr !== 0) { pc = 2; continue; } // 7875e7: jne 0x7875ef
        { pc = 1; continue; }
      case 1: // 7875e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7875e9, R); }
        eax = 0; // 7875e9: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7875eb: pop esi
        R.retN = 1; R.rv = eax; pc = -1; break out; // 7875ec: ret 4
      case 2: // 7875ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7875ef, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7875ef: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7875f1: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 7875f3: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 7875f5: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7875f7: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7875f8: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 7875fd: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 787600: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 787602: jne 0x787608
        { pc = 3; continue; }
      case 3: // 787604
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x787604, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 787604: pop esi
        R.retN = 1; R.rv = eax; pc = -1; break out; // 787605: ret 4
      case 4: // 787608
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x787608, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 787608: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 787609: call 0x53ca90
        ecx = m.s32(0xb63c98); // 78760e: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 787614: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 787617: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd210, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 787618: call 0x5fd210
        eax = 0x1; // 78761d: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 787622: pop esi
        R.retN = 1; R.rv = eax; pc = -1; break out; // 787623: ret 4
      default: throw new Error(`f_7875e0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_7875e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_7875e0_0(R, 0);
  return R.rv;
}
f_7875e0.shared = true;
