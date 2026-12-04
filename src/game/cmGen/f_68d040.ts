// 0x68d040 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 7 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d010=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 1, thisEcx: false, calleeClean: false };

function f_68d040_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 68d040
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d040, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 68d040: push esi
        esi = ecx; // 68d041: mov esi, ecx
        eax = m.s32((esi + 0x2) >>> 0); // 68d043: mov eax, dword ptr [esi + 2]
        fr = (eax & eax) | 0; fk = 10; // 68d046: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 68d048: je 0x68d071
        { pc = 1; continue; }
      case 1: // 68d04a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d04a, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 68d04a: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 68d04b: push edi
        { pc = 2; continue; }
      case 2: // 68d04c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d04c, R); }
        eax = m.s32((esi + 0x2) >>> 0); // 68d04c: mov eax, dword ptr [esi + 2]
        edi = eax; // 68d04f: mov edi, eax
        ebx = m.s32((eax + 0x6) >>> 0); // 68d051: mov ebx, dword ptr [eax + 6]
        fr = (edi & edi) | 0; fk = 10; // 68d054: test edi, edi
        if (fr === 0) { pc = 4; continue; } // 68d056: je 0x68d068
        { pc = 3; continue; }
      case 3: // 68d058
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d058, R); }
        ecx = edi; // 68d058: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d010, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68d05a: call 0x68d010
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 68d05f: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c94, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68d060: call 0x944c94
        esp = ((esp + 0x4) | 0) | 0; // 68d065: add esp, 4
        { pc = 4; continue; }
      case 4: // 68d068
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d068, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 68d068: test ebx, ebx
        m.w32((esi + 0x2) >>> 0, ebx); // 68d06a: mov dword ptr [esi + 2], ebx
        if (fr !== 0) { pc = 2; continue; } // 68d06d: jne 0x68d04c
        { pc = 5; continue; }
      case 5: // 68d06f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d06f, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68d06f: pop edi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68d070: pop ebx
        { pc = 6; continue; }
      case 6: // 68d071
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68d071, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68d071: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 68d072: ret
      default: throw new Error(`f_68d040: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_68d040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_68d040_0(R, 0);
  return R.rv;
}
f_68d040.shared = true;
