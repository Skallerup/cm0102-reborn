// 0x544670 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 10 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_544670_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 544670
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544670, R); }
        fa = m.u8(0xae233c /*AFTER_2330*/); fb = 0x1; fk = 0; // 544670: cmp byte ptr [0xae233c], 1
        if (fa === fb) { pc = 9; continue; } // 544677: je 0x5446bf
        { pc = 1; continue; }
      case 1: // 544679
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544679, R); }
        ecx = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 544679: mov ecx, dword ptr [esp + 4]
        edx = m.s32(0x9cf260); // 54467d: mov edx, dword ptr [0x9cf260]
        eax = m.s32((ecx) >>> 0); // 544683: mov eax, dword ptr [ecx]
        fa = eax; fb = edx; fk = 2; // 544685: cmp eax, edx
        if (fa === fb) { pc = 9; continue; } // 544687: je 0x5446bf
        { pc = 2; continue; }
      case 2: // 544689
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544689, R); }
        ecx = m.s32((ecx + 0x71) >>> 0); // 544689: mov ecx, dword ptr [ecx + 0x71]
        fr = (ecx & ecx) | 0; fk = 10; // 54468c: test ecx, ecx
        if (fr === 0) { pc = 8; continue; } // 54468e: je 0x5446bc
        { pc = 3; continue; }
      case 3: // 544690
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544690, R); }
        fa = eax; fb = m.s32(0x9cf430); fk = 2; // 544690: cmp eax, dword ptr [0x9cf430]
        if (fa === fb) { pc = 8; continue; } // 544696: je 0x5446bc
        { pc = 4; continue; }
      case 4: // 544698
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544698, R); }
        fa = eax; fb = m.s32(0x9cf4dc); fk = 2; // 544698: cmp eax, dword ptr [0x9cf4dc]
        if (fa === fb) { pc = 8; continue; } // 54469e: je 0x5446bc
        { pc = 5; continue; }
      case 5: // 5446a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446a0, R); }
        fa = eax; fb = m.s32(0x9cf2ac); fk = 2; // 5446a0: cmp eax, dword ptr [0x9cf2ac]
        if (fa === fb) { pc = 8; continue; } // 5446a6: je 0x5446bc
        { pc = 6; continue; }
      case 6: // 5446a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446a8, R); }
        fa = eax; fb = m.s32(0x9cf448); fk = 2; // 5446a8: cmp eax, dword ptr [0x9cf448]
        if (fa === fb) { pc = 8; continue; } // 5446ae: je 0x5446bc
        { pc = 7; continue; }
      case 7: // 5446b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446b0, R); }
        eax = m.s32((ecx) >>> 0); // 5446b0: mov eax, dword ptr [ecx]
        ecx = m.s32(0x9cfa10); // 5446b2: mov ecx, dword ptr [0x9cfa10]
        fa = eax; fb = ecx; fk = 2; // 5446b8: cmp eax, ecx
        if (fa === fb) { pc = 9; continue; } // 5446ba: je 0x5446bf
        { pc = 8; continue; }
      case 8: // 5446bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446bc, R); }
        eax = 0; // 5446bc: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5446be: ret
      case 9: // 5446bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5446bf, R); }
        eax = 0x1; // 5446bf: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5446c4: ret
      default: throw new Error(`f_544670: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_544670(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_544670_0(R, 0);
  return R.rv;
}
f_544670.shared = true;
