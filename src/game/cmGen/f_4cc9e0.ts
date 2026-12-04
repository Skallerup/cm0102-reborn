// 0x4cc9e0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };

function f_4cc9e0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4cc9e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cc9e0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4cc9e0: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4cc9e1: push esi
        esi = ecx; // 4cc9e2: mov esi, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4cc9e4: push edi
        eax = m.s32((esi + 0x34) >>> 0); // 4cc9e5: mov eax, dword ptr [esi + 0x34]
        fr = (eax & eax) | 0; fk = 10; // 4cc9e8: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 4cc9ea: je 0x4cca1b
        { pc = 1; continue; }
      case 1: // 4cc9ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cc9ec, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 4cc9ec: mov ecx, dword ptr [eax + 2]
        m.w32((eax + 0xa) >>> 0, ecx); // 4cc9ef: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((esi + 0x34) >>> 0); // 4cc9f2: mov ecx, dword ptr [esi + 0x34]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cc9f5: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4cc9fa: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 4cc9fc: je 0x4cca1b
        { pc = 2; continue; }
      case 2: // 4cc9fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cc9fe, R); }
        edi = m.s32((esp + 0x14 /*arg1*/) >>> 0); // 4cc9fe: mov edi, dword ptr [esp + 0x14]
        ebx = m.s32((esp + 0x10 /*arg0*/) >>> 0); // 4cca02: mov ebx, dword ptr [esp + 0x10]
        { pc = 3; continue; }
      case 3: // 4cca06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca06, R); }
        fa = m.s32((eax) >>> 0); fb = ebx; fk = 2; // 4cca06: cmp dword ptr [eax], ebx
        if (fa !== fb) { pc = 5; continue; } // 4cca08: jne 0x4cca0f
        { pc = 4; continue; }
      case 4: // 4cca0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca0a, R); }
        fa = m.s32((eax + 0x4) >>> 0); fb = edi; fk = 2; // 4cca0a: cmp dword ptr [eax + 4], edi
        if (fa === fb) { pc = 7; continue; } // 4cca0d: je 0x4cca1d
        { pc = 5; continue; }
      case 5: // 4cca0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca0f, R); }
        ecx = m.s32((esi + 0x34) >>> 0); // 4cca0f: mov ecx, dword ptr [esi + 0x34]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cca12: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4cca17: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 4cca19: jne 0x4cca06
        { pc = 6; continue; }
      case 6: // 4cca1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca1b, R); }
        eax = 0; // 4cca1b: xor eax, eax
        { pc = 7; continue; }
      case 7: // 4cca1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cca1d, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cca1d: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cca1e: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cca1f: pop ebx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cca20: ret 8
      default: throw new Error(`f_4cc9e0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4cc9e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4cc9e0_0(R, 0);
  return R.rv;
}
f_4cc9e0.shared = true;
