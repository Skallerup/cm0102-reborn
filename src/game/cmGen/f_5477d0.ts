// 0x5477d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 7 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_5477d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5477d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477d0, R); }
        ecx = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5477d0: mov ecx, dword ptr [esp + 4]
        fr = (ecx & ecx) | 0; fk = 10; // 5477d4: test ecx, ecx
        if (fr === 0) { pc = 6; continue; } // 5477d6: je 0x5477fe
        { pc = 1; continue; }
      case 1: // 5477d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477d8, R); }
        eax = m.s32((esp + 0x8 /*arg1*/) >>> 0); // 5477d8: mov eax, dword ptr [esp + 8]
        fr = (eax & eax) | 0; fk = 10; // 5477dc: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 5477de: je 0x5477fe
        { pc = 2; continue; }
      case 2: // 5477e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477e0, R); }
        fa = m.s32((eax + 0xa7) >>> 0); fb = ecx; fk = 2; // 5477e0: cmp dword ptr [eax + 0xa7], ecx
        if (fa === fb) { pc = 5; continue; } // 5477e6: je 0x5477f8
        { pc = 3; continue; }
      case 3: // 5477e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477e8, R); }
        fa = m.s32((eax + 0xab) >>> 0); fb = ecx; fk = 2; // 5477e8: cmp dword ptr [eax + 0xab], ecx
        if (fa === fb) { pc = 5; continue; } // 5477ee: je 0x5477f8
        { pc = 4; continue; }
      case 4: // 5477f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477f0, R); }
        fa = m.s32((eax + 0xaf) >>> 0); fb = ecx; fk = 2; // 5477f0: cmp dword ptr [eax + 0xaf], ecx
        if (fa !== fb) { pc = 6; continue; } // 5477f6: jne 0x5477fe
        { pc = 5; continue; }
      case 5: // 5477f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477f8, R); }
        eax = 0x1; // 5477f8: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5477fd: ret
      case 6: // 5477fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5477fe, R); }
        eax = 0; // 5477fe: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 547800: ret
      default: throw new Error(`f_5477d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5477d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5477d0_0(R, 0);
  return R.rv;
}
f_5477d0.shared = true;
