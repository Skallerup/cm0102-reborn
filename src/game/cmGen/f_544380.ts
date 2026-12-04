// 0x544380 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 6 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_544380_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 544380
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544380, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 544380: mov eax, dword ptr [esp + 4]
        edx = (((m.u8((esp + 0x8 /*arg1*/) >>> 0)) << 24 >> 24)) | 0; // 544384: movsx edx, byte ptr [esp + 8]
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 544389: movsx ecx, word ptr [eax + 5]
        m.w32((esp + 0x4 /*arg0*/) >>> 0, ecx); // 54438d: mov dword ptr [esp + 4], ecx
        m.w32((esp + 0x8 /*arg1*/) >>> 0, edx); // 544391: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((esp + 0x4) | 0) >>> 0)); // 544395: fild dword ptr [esp + 4]
        R.fpush(R.m.s32(((esp + 0x8) | 0) >>> 0)); // 544399: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] + R.st[0]; // 54439d: fadd st(0), st(0)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 54439f: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 5443a1: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 10.0; // 5443a7: fadd qword ptr [0x9688b0]
        R.fpush(R.st[0]); // 5443ad: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 5443af: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 5443b1: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5443b7: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5443b9: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 5443bb: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.5; // 5443c1: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 5443c7: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 5443cd: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 5443cf: test ah, 0x41
        if (fr !== 0) { pc = 2; continue; } // 5443d2: jne 0x5443e3
        { pc = 1; continue; }
      case 1: // 5443d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5443d4, R); }
        R.fpush(R.st[0]); // 5443d4: fld st(0)
        R.fcom(R.st[0], 20.0); R.fpop(); // 5443d6: fcomp qword ptr [0x968ea8]
        eax = (eax & -65536) | R.sw(); // 5443dc: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 5443de: test ah, 1
        if (fr === 0) { pc = 4; continue; } // 5443e1: je 0x5443fa
        { pc = 2; continue; }
      case 2: // 5443e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5443e3, R); }
        R.fcom(R.st[0], 1.0); // 5443e3: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 5443e9: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 5443eb: test ah, 0x41
        if (fr === 0) { pc = 5; continue; } // 5443ee: je 0x544402
        { pc = 3; continue; }
      case 3: // 5443f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5443f0, R); }
        R.fpop(); // 5443f0: fstp st(0)
        R.fpush(1.0); // 5443f2: fld qword ptr [0x967890]
        { pc = 5; continue; } // 5443f8: jmp 0x544402
      case 4: // 5443fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5443fa, R); }
        R.fpop(); // 5443fa: fstp st(0)
        R.fpush(20.0); // 5443fc: fld qword ptr [0x968ea8]
        { pc = 5; continue; }
      case 5: // 544402
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544402, R); }
        R.ftol(); eax = R.eax; edx = R.edx; R.retN = 0; R.rv = eax; pc = -1; break out; // 544402: jmp 0x945640
      default: throw new Error(`f_544380: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_544380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_544380_0(R, 0);
  return R.rv;
}
f_544380.shared = true;
