// 0x547d30 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_547d30_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 547d30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d30, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 547d30: mov eax, dword ptr [esp + 4]
        fr = (eax & eax) | 0; fk = 10; // 547d34: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 547d36: je 0x547d5c
        { pc = 1; continue; }
      case 1: // 547d38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d38, R); }
        eax = m.s32((eax + 0x65) >>> 0); // 547d38: mov eax, dword ptr [eax + 0x65]
        fr = (eax & eax) | 0; fk = 10; // 547d3b: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 547d3d: je 0x547d5c
        { pc = 2; continue; }
      case 2: // 547d3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d3f, R); }
        ecx = m.s32((esp + 0x8 /*arg1*/) >>> 0); // 547d3f: mov ecx, dword ptr [esp + 8]
        fr = (ecx & ecx) | 0; fk = 10; // 547d43: test ecx, ecx
        if (fr === 0) { pc = 7; continue; } // 547d45: je 0x547d5c
        { pc = 3; continue; }
      case 3: // 547d47
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d47, R); }
        fa = m.s32((eax + 0x10) >>> 0); fb = ecx; fk = 2; // 547d47: cmp dword ptr [eax + 0x10], ecx
        if (fa === fb) { pc = 6; continue; } // 547d4a: je 0x547d56
        { pc = 4; continue; }
      case 4: // 547d4c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d4c, R); }
        fa = m.s32((eax + 0x14) >>> 0); fb = ecx; fk = 2; // 547d4c: cmp dword ptr [eax + 0x14], ecx
        if (fa === fb) { pc = 6; continue; } // 547d4f: je 0x547d56
        { pc = 5; continue; }
      case 5: // 547d51
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d51, R); }
        fa = m.s32((eax + 0x18) >>> 0); fb = ecx; fk = 2; // 547d51: cmp dword ptr [eax + 0x18], ecx
        if (fa !== fb) { pc = 7; continue; } // 547d54: jne 0x547d5c
        { pc = 6; continue; }
      case 6: // 547d56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d56, R); }
        eax = 0x1; // 547d56: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 547d5b: ret
      case 7: // 547d5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547d5c, R); }
        eax = 0; // 547d5c: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 547d5e: ret
      default: throw new Error(`f_547d30: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_547d30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_547d30_0(R, 0);
  return R.rv;
}
f_547d30.shared = true;
