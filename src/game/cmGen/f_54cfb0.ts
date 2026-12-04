// 0x54cfb0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 7 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_54cfb0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 54cfb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfb0, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 54cfb0: mov eax, dword ptr [ecx + 4]
        edx = 0x9b8460; // 54cfb3: mov edx, 0x9b8460
        fr = (eax & eax) | 0; fk = 10; // 54cfb8: test eax, eax
        if (fr !== 0) { pc = 2; continue; } // 54cfba: jne 0x54cfc1
        { pc = 1; continue; }
      case 1: // 54cfbc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfbc, R); }
        edx = 0x9b8448; // 54cfbc: mov edx, 0x9b8448
        { pc = 2; continue; }
      case 2: // 54cfc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfc1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54cfc1: push esi
        esi = (esi & -65536) | (((m.u16((ecx) >>> 0)) & 0xffff) << 0); // 54cfc2: mov si, word ptr [ecx]
        eax = 0xb; // 54cfc5: mov eax, 0xb
        ecx = (((edx + 0x16) | 0)) | 0; // 54cfca: lea ecx, [edx + 0x16]
        { pc = 3; continue; }
      case 3: // 54cfcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfcd, R); }
        fa = m.u16((ecx) >>> 0); fb = (esi & 0xffff); fk = 1; // 54cfcd: cmp word ptr [ecx], si
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 6; continue; } // 54cfd0: jl 0x54cfdc
        { pc = 4; continue; }
      case 4: // 54cfd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfd2, R); }
        eax = ((eax - 1) | 0) | 0; // 54cfd2: dec eax
        ecx = ((ecx - 0x2) | 0) | 0; // 54cfd3: sub ecx, 2
        fr = (eax & eax) | 0; fk = 10; // 54cfd6: test eax, eax
        if (!(((fr) | 0) < 0)) { pc = 3; continue; } // 54cfd8: jge 0x54cfcd
        { pc = 5; continue; }
      case 5: // 54cfda
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfda, R); }
        eax = (eax & -256) | (((((eax & 0xff) | 0xff) & 0xff) & 0xff) << 0); // 54cfda: or al, 0xff
        { pc = 6; continue; }
      case 6: // 54cfdc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54cfdc, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54cfdc: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54cfdd: ret
      default: throw new Error(`f_54cfb0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_54cfb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_54cfb0_0(R, 0);
  return R.rv;
}
f_54cfb0.shared = true;
