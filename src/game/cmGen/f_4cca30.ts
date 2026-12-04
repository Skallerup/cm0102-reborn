// 0x4cca30 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };

function f_4cca30_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4cca30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca30, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4cca30: push esi
        esi = ecx; // 4cca31: mov esi, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4cca33: push edi
        eax = m.s32((esi + 0x34) >>> 0); // 4cca34: mov eax, dword ptr [esi + 0x34]
        fr = (eax & eax) | 0; fk = 10; // 4cca37: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 4cca39: je 0x4cca67
        { pc = 1; continue; }
      case 1: // 4cca3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca3b, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 4cca3b: mov ecx, dword ptr [eax + 2]
        m.w32((eax + 0xa) >>> 0, ecx); // 4cca3e: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((esi + 0x34) >>> 0); // 4cca41: mov ecx, dword ptr [esi + 0x34]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cca44: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4cca49: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 4cca4b: je 0x4cca67
        { pc = 2; continue; }
      case 2: // 4cca4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca4d, R); }
        edi = m.s32((esp + 0xc /*arg0*/) >>> 0); // 4cca4d: mov edi, dword ptr [esp + 0xc]
        { pc = 3; continue; }
      case 3: // 4cca51
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca51, R); }
        fa = m.s32((eax) >>> 0); fb = edi; fk = 2; // 4cca51: cmp dword ptr [eax], edi
        if (fa !== fb) { pc = 5; continue; } // 4cca53: jne 0x4cca5b
        { pc = 4; continue; }
      case 4: // 4cca55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca55, R); }
        fa = m.u8((eax + 0x50) >>> 0); fb = 0x2; fk = 0; // 4cca55: cmp byte ptr [eax + 0x50], 2
        if (fa === fb) { pc = 7; continue; } // 4cca59: je 0x4cca69
        { pc = 5; continue; }
      case 5: // 4cca5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca5b, R); }
        ecx = m.s32((esi + 0x34) >>> 0); // 4cca5b: mov ecx, dword ptr [esi + 0x34]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cca5e: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4cca63: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 4cca65: jne 0x4cca51
        { pc = 6; continue; }
      case 6: // 4cca67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca67, R); }
        eax = 0; // 4cca67: xor eax, eax
        { pc = 7; continue; }
      case 7: // 4cca69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca69, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cca69: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cca6a: pop esi
        R.retN = 1; R.rv = eax; pc = -1; break out; // 4cca6b: ret 4
      default: throw new Error(`f_4cca30: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4cca30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4cca30_0(R, 0);
  return R.rv;
}
f_4cca30.shared = true;
