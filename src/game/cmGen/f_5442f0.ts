// 0x5442f0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 6 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_5442f0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5442f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5442f0, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5442f0: mov eax, dword ptr [esp + 4]
        edx = (((m.u8((esp + 0x8 /*arg1*/) >>> 0)) << 24 >> 24)) | 0; // 5442f4: movsx edx, byte ptr [esp + 8]
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5442f9: movsx ecx, word ptr [eax + 5]
        m.w32((esp + 0x4 /*arg0*/) >>> 0, ecx); // 5442fd: mov dword ptr [esp + 4], ecx
        m.w32((esp + 0x8 /*arg1*/) >>> 0, edx); // 544301: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((esp + 0x4) | 0) >>> 0)); // 544305: fild dword ptr [esp + 4]
        R.st[0] = R.st[0] * 0.1; // 544309: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp + 0x8) | 0) >>> 0)); // 54430f: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] + R.st[0]; // 544313: fadd st(0), st(0)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 544315: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 544317: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 10.0; // 54431d: fadd qword ptr [0x9688b0]
        R.fpush(R.st[0]); // 544323: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 544325: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 544327: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 54432d: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 54432f: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 544331: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.5; // 544337: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 54433d: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 544343: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 544345: test ah, 0x41
        if (fr !== 0) { pc = 2; continue; } // 544348: jne 0x544359
        { pc = 1; continue; }
      case 1: // 54434a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54434a, R); }
        R.fpush(R.st[0]); // 54434a: fld st(0)
        R.fcom(R.st[0], 20.0); R.fpop(); // 54434c: fcomp qword ptr [0x968ea8]
        eax = (eax & -65536) | R.sw(); // 544352: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 544354: test ah, 1
        if (fr === 0) { pc = 4; continue; } // 544357: je 0x544370
        { pc = 2; continue; }
      case 2: // 544359
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544359, R); }
        R.fcom(R.st[0], 1.0); // 544359: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 54435f: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 544361: test ah, 0x41
        if (fr === 0) { pc = 5; continue; } // 544364: je 0x544378
        { pc = 3; continue; }
      case 3: // 544366
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544366, R); }
        R.fpop(); // 544366: fstp st(0)
        R.fpush(1.0); // 544368: fld qword ptr [0x967890]
        { pc = 5; continue; } // 54436e: jmp 0x544378
      case 4: // 544370
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544370, R); }
        R.fpop(); // 544370: fstp st(0)
        R.fpush(20.0); // 544372: fld qword ptr [0x968ea8]
        { pc = 5; continue; }
      case 5: // 544378
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544378, R); }
        R.ftol(); eax = R.eax; edx = R.edx; R.retN = 0; R.rv = eax; pc = -1; break out; // 544378: jmp 0x945640
      default: throw new Error(`f_5442f0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5442f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5442f0_0(R, 0);
  return R.rv;
}
f_5442f0.shared = true;
