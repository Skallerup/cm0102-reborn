// 0x669340 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_669340_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 669340
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669340, R); }
        edx = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 669340: mov edx, dword ptr [esp + 4]
        eax = (eax & -256) | (((0) & 0xff) << 0); // 669344: xor al, al
        { pc = 1; continue; }
      case 1: // 669346
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669346, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 669346: movsx ecx, al
        ecx = (((ecx + ecx * 8) | 0)) | 0; // 669349: lea ecx, [ecx + ecx*8]
        fa = m.s32((ecx * 8 + 0xb63d60) >>> 0); fb = edx; fk = 2; // 66934c: cmp dword ptr [ecx*8 + 0xb63d60], edx
        if (fa === fb) { pc = 4; continue; } // 669353: je 0x66935d
        { pc = 2; continue; }
      case 2: // 669355
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x669355, R); }
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 669355: inc al
        fa = (eax & 0xff); fb = 0x23; fk = 0; // 669357: cmp al, 0x23
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 1; continue; } // 669359: jl 0x669346
        { pc = 3; continue; }
      case 3: // 66935b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x66935b, R); }
        eax = (eax & -256) | (((0x4) & 0xff) << 0); // 66935b: mov al, 4
        { pc = 4; continue; }
      case 4: // 66935d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x66935d, R); }
        R.retN = 0; R.rv = eax; pc = -1; break out; // 66935d: ret
      default: throw new Error(`f_669340: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_669340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_669340_0(R, 0);
  return R.rv;
}
f_669340.shared = true;
