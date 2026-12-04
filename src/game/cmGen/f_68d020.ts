// 0x68d020 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 1 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_68d020_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 68d020
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d020, R); }
        eax = ecx; // 68d020: mov eax, ecx
        ecx = 0; // 68d022: xor ecx, ecx
        m.w32((eax + 0x2) >>> 0, ecx); // 68d024: mov dword ptr [eax + 2], ecx
        m.w32((eax + 0x6) >>> 0, ecx); // 68d027: mov dword ptr [eax + 6], ecx
        m.w32((eax + 0xa) >>> 0, ecx); // 68d02a: mov dword ptr [eax + 0xa], ecx
        m.w16((eax) >>> 0, (ecx & 0xffff)); // 68d02d: mov word ptr [eax], cx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 68d030: ret
      default: throw new Error(`f_68d020: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_68d020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_68d020_0(R, 0);
  return R.rv;
}
f_68d020.shared = true;
