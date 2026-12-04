// 0x85fa00 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 1 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cdb0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: true, calleeClean: true };

function f_85fa00_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 85fa00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x85fa00, R); }
        eax = m.s32(0xae2c94); // 85fa00: mov eax, dword ptr [0xae2c94]
        edx = m.s32(0xae2c90 /*TODAY*/); // 85fa05: mov edx, dword ptr [0xae2c90]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 85fa0b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 85fa0c: push edx
        ecx = ((ecx + 0x2d) | 0) | 0; // 85fa0d: add ecx, 0x2d
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cdb0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 85fa10: call 0x54cdb0
        R.retN = 0; R.rv = eax; pc = -1; break out; // 85fa15: ret
      default: throw new Error(`f_85fa00: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_85fa00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_85fa00_0(R, 0);
  return R.rv;
}
f_85fa00.shared = true;
