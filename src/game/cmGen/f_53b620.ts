// 0x53b620 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 6 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_53b620_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53b620
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b620, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x4 /*arg0*/) >>> 0)) & 0xff) << 0); // 53b620: mov al, byte ptr [esp + 4]
        fa = (eax & 0xff); fb = 0xb; fk = 0; // 53b624: cmp al, 0xb
        if (fa === fb) { pc = 5; continue; } // 53b626: je 0x53b637
        { pc = 1; continue; }
      case 1: // 53b628
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b628, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 53b628: cmp al, 0xc
        if (fa === fb) { pc = 5; continue; } // 53b62a: je 0x53b637
        { pc = 2; continue; }
      case 2: // 53b62c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b62c, R); }
        fa = (eax & 0xff); fb = 0xd; fk = 0; // 53b62c: cmp al, 0xd
        if (fa === fb) { pc = 5; continue; } // 53b62e: je 0x53b637
        { pc = 3; continue; }
      case 3: // 53b630
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b630, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 53b630: cmp al, 0xf
        if (fa === fb) { pc = 5; continue; } // 53b632: je 0x53b637
        { pc = 4; continue; }
      case 4: // 53b634
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b634, R); }
        eax = 0; // 53b634: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53b636: ret
      case 5: // 53b637
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b637, R); }
        eax = 0x1; // 53b637: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53b63c: ret
      default: throw new Error(`f_53b620: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53b620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_53b620_0(R, 0);
  return R.rv;
}
f_53b620.shared = true;
