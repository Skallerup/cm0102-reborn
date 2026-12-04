// 0x867b50 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_867b50_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 867b50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x867b50, R); }
        edx = (edx & -256) | (((m.u8((ecx + 0x1c) >>> 0)) & 0xff) << 0); // 867b50: mov dl, byte ptr [ecx + 0x1c]
        eax = (eax & -256) | (((0x2) & 0xff) << 0); // 867b53: mov al, 2
        fa = (edx & 0xff); fb = (eax & 0xff); fk = 0; // 867b55: cmp dl, al
        if (fa === fb) { pc = 4; continue; } // 867b57: je 0x867b67
        { pc = 1; continue; }
      case 1: // 867b59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x867b59, R); }
        fa = m.u8((ecx + 0x1d) >>> 0); fb = 0x1; fk = 0; // 867b59: cmp byte ptr [ecx + 0x1d], 1
        if (fa === fb) { pc = 4; continue; } // 867b5d: je 0x867b67
        { pc = 2; continue; }
      case 2: // 867b5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x867b5f, R); }
        fa = m.u8((ecx + 0x1f) >>> 0); fb = (eax & 0xff); fk = 0; // 867b5f: cmp byte ptr [ecx + 0x1f], al
        if (fa === fb) { pc = 4; continue; } // 867b62: je 0x867b67
        { pc = 3; continue; }
      case 3: // 867b64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x867b64, R); }
        eax = 0; // 867b64: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 867b66: ret
      case 4: // 867b67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x867b67, R); }
        eax = 0x1; // 867b67: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 867b6c: ret
      default: throw new Error(`f_867b50: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_867b50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_867b50_0(R, 0);
  return R.rv;
}
f_867b50.shared = true;
