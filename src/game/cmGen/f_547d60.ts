// 0x547d60 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_547d60_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 547d60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d60, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 547d60: mov eax, dword ptr [esp + 4]
        fr = (eax & eax) | 0; fk = 10; // 547d64: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 547d66: je 0x547d8c
        { pc = 1; continue; }
      case 1: // 547d68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d68, R); }
        eax = m.s32((eax + 0x65) >>> 0); // 547d68: mov eax, dword ptr [eax + 0x65]
        fr = (eax & eax) | 0; fk = 10; // 547d6b: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 547d6d: je 0x547d8c
        { pc = 2; continue; }
      case 2: // 547d6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d6f, R); }
        ecx = m.s32((esp + 0x8 /*arg1*/) >>> 0); // 547d6f: mov ecx, dword ptr [esp + 8]
        fr = (ecx & ecx) | 0; fk = 10; // 547d73: test ecx, ecx
        if (fr === 0) { pc = 7; continue; } // 547d75: je 0x547d8c
        { pc = 3; continue; }
      case 3: // 547d77
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d77, R); }
        fa = m.s32((eax + 0x4) >>> 0); fb = ecx; fk = 2; // 547d77: cmp dword ptr [eax + 4], ecx
        if (fa === fb) { pc = 6; continue; } // 547d7a: je 0x547d86
        { pc = 4; continue; }
      case 4: // 547d7c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d7c, R); }
        fa = m.s32((eax + 0x8) >>> 0); fb = ecx; fk = 2; // 547d7c: cmp dword ptr [eax + 8], ecx
        if (fa === fb) { pc = 6; continue; } // 547d7f: je 0x547d86
        { pc = 5; continue; }
      case 5: // 547d81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d81, R); }
        fa = m.s32((eax + 0xc) >>> 0); fb = ecx; fk = 2; // 547d81: cmp dword ptr [eax + 0xc], ecx
        if (fa !== fb) { pc = 7; continue; } // 547d84: jne 0x547d8c
        { pc = 6; continue; }
      case 6: // 547d86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d86, R); }
        eax = 0x1; // 547d86: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 547d8b: ret
      case 7: // 547d8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d8c, R); }
        eax = 0; // 547d8c: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 547d8e: ret
      default: throw new Error(`f_547d60: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_547d60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_547d60_0(R, 0);
  return R.rv;
}
f_547d60.shared = true;
