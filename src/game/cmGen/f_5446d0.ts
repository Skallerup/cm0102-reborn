// 0x5446d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 7 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_5446d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5446d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446d0, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5446d0: mov eax, dword ptr [esp + 4]
        ecx = m.s32(0x9cf2e4); // 5446d4: mov ecx, dword ptr [0x9cf2e4]
        eax = m.s32((eax) >>> 0); // 5446da: mov eax, dword ptr [eax]
        fa = eax; fb = ecx; fk = 2; // 5446dc: cmp eax, ecx
        if (fa === fb) { pc = 6; continue; } // 5446de: je 0x544703
        { pc = 1; continue; }
      case 1: // 5446e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446e0, R); }
        fa = eax; fb = m.s32(0x9cf45c); fk = 2; // 5446e0: cmp eax, dword ptr [0x9cf45c]
        if (fa === fb) { pc = 6; continue; } // 5446e6: je 0x544703
        { pc = 2; continue; }
      case 2: // 5446e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446e8, R); }
        fa = eax; fb = m.s32(0x9cf2dc); fk = 2; // 5446e8: cmp eax, dword ptr [0x9cf2dc]
        if (fa === fb) { pc = 6; continue; } // 5446ee: je 0x544703
        { pc = 3; continue; }
      case 3: // 5446f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446f0, R); }
        fa = eax; fb = m.s32(0x9cf510); fk = 2; // 5446f0: cmp eax, dword ptr [0x9cf510]
        if (fa === fb) { pc = 6; continue; } // 5446f6: je 0x544703
        { pc = 4; continue; }
      case 4: // 5446f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446f8, R); }
        fa = eax; fb = m.s32(0x9cf3e4); fk = 2; // 5446f8: cmp eax, dword ptr [0x9cf3e4]
        if (fa === fb) { pc = 6; continue; } // 5446fe: je 0x544703
        { pc = 5; continue; }
      case 5: // 544700
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544700, R); }
        eax = 0; // 544700: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 544702: ret
      case 6: // 544703
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544703, R); }
        eax = 0x1; // 544703: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 544708: ret
      default: throw new Error(`f_5446d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5446d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5446d0_0(R, 0);
  return R.rv;
}
f_5446d0.shared = true;
