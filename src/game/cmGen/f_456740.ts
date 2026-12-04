// 0x456740 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_456740_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 456740
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x456740, R); }
        eax = (eax & -65536) | (((m.u16((ecx + 0x2) >>> 0)) & 0xffff) << 0); // 456740: mov ax, word ptr [ecx + 2]
        edx = (edx & -65536) | (((m.u16((esp + 0x6 /*a+0x6*/) >>> 0)) & 0xffff) << 0); // 456744: mov dx, word ptr [esp + 6]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 456749: cmp dx, ax
        if (fa >= fb) { pc = 2; continue; } // 45674c: jae 0x456756
        { pc = 1; continue; }
      case 1: // 45674e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x45674e, R); }
        eax = 0x1; // 45674e: mov eax, 1
        R.retN = 2; R.rv = eax; pc = -1; break out; // 456753: ret 8
      case 2: // 456756
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x456756, R); }
        if (fa <= fb) { pc = 4; continue; } // 456756: jbe 0x45675d
        { pc = 3; continue; }
      case 3: // 456758
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x456758, R); }
        eax = 0; // 456758: xor eax, eax
        R.retN = 2; R.rv = eax; pc = -1; break out; // 45675a: ret 8
      case 4: // 45675d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x45675d, R); }
        edx = (edx & -65536) | (((m.u16((esp + 0x4 /*arg0*/) >>> 0)) & 0xffff) << 0); // 45675d: mov dx, word ptr [esp + 4]
        eax = 0; // 456762: xor eax, eax
        fa = (edx & 0xffff); fb = m.u16((ecx) >>> 0); fk = 1; // 456764: cmp dx, word ptr [ecx]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 456767: setl al
        R.retN = 2; R.rv = eax; pc = -1; break out; // 45676a: ret 8
      default: throw new Error(`f_456740: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_456740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_456740_0(R, 0);
  return R.rv;
}
f_456740.shared = true;
