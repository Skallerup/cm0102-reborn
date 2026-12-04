// 0x68d1b0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 3 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_68d1b0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 68d1b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d1b0, R); }
        edx = m.s32((ecx + 0xa) >>> 0); // 68d1b0: mov edx, dword ptr [ecx + 0xa]
        fr = (edx & edx) | 0; fk = 10; // 68d1b3: test edx, edx
        if (fr === 0) { pc = 2; continue; } // 68d1b5: je 0x68d1c0
        { pc = 1; continue; }
      case 1: // 68d1b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d1b7, R); }
        eax = m.s32((edx) >>> 0); // 68d1b7: mov eax, dword ptr [edx]
        edx = m.s32((edx + 0x6) >>> 0); // 68d1b9: mov edx, dword ptr [edx + 6]
        m.w32((ecx + 0xa) >>> 0, edx); // 68d1bc: mov dword ptr [ecx + 0xa], edx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 68d1bf: ret
      case 2: // 68d1c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d1c0, R); }
        eax = 0; // 68d1c0: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 68d1c2: ret
      default: throw new Error(`f_68d1b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_68d1b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_68d1b0_0(R, 0);
  return R.rv;
}
f_68d1b0.shared = true;
