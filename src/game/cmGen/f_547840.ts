// 0x547840 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_547840_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 547840
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547840, R); }
        ecx = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 547840: mov ecx, dword ptr [esp + 4]
        fr = (ecx & ecx) | 0; fk = 10; // 547844: test ecx, ecx
        if (fr === 0) { pc = 7; continue; } // 547846: je 0x54786c
        { pc = 1; continue; }
      case 1: // 547848
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547848, R); }
        eax = m.s32((esp + 0x8 /*arg1*/) >>> 0); // 547848: mov eax, dword ptr [esp + 8]
        fr = (eax & eax) | 0; fk = 10; // 54784c: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 54784e: je 0x54786c
        { pc = 2; continue; }
      case 2: // 547850
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547850, R); }
        eax = m.s32((eax + 0x65) >>> 0); // 547850: mov eax, dword ptr [eax + 0x65]
        fr = (eax & eax) | 0; fk = 10; // 547853: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 547855: je 0x54786c
        { pc = 3; continue; }
      case 3: // 547857
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547857, R); }
        fa = m.s32((eax + 0x28) >>> 0); fb = ecx; fk = 2; // 547857: cmp dword ptr [eax + 0x28], ecx
        if (fa === fb) { pc = 6; continue; } // 54785a: je 0x547866
        { pc = 4; continue; }
      case 4: // 54785c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54785c, R); }
        fa = m.s32((eax + 0x2c) >>> 0); fb = ecx; fk = 2; // 54785c: cmp dword ptr [eax + 0x2c], ecx
        if (fa === fb) { pc = 6; continue; } // 54785f: je 0x547866
        { pc = 5; continue; }
      case 5: // 547861
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547861, R); }
        fa = m.s32((eax + 0x30) >>> 0); fb = ecx; fk = 2; // 547861: cmp dword ptr [eax + 0x30], ecx
        if (fa !== fb) { pc = 7; continue; } // 547864: jne 0x54786c
        { pc = 6; continue; }
      case 6: // 547866
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x547866, R); }
        eax = 0x1; // 547866: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54786b: ret
      case 7: // 54786c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54786c, R); }
        eax = 0; // 54786c: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54786e: ret
      default: throw new Error(`f_547840: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_547840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_547840_0(R, 0);
  return R.rv;
}
f_547840.shared = true;
