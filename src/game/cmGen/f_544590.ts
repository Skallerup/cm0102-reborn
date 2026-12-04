// 0x544590 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4cf5f0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };

function f_544590_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 544590
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544590, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 544590: push esi
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 544591: mov esi, dword ptr [esp + 8]
        fr = (esi & esi) | 0; fk = 10; // 544595: test esi, esi
        if (fr === 0) { pc = 7; continue; } // 544597: je 0x5445ee
        { pc = 1; continue; }
      case 1: // 544599
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544599, R); }
        eax = m.s32((esp + 0xc /*arg1*/) >>> 0); // 544599: mov eax, dword ptr [esp + 0xc]
        fr = (eax & eax) | 0; fk = 10; // 54459d: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 54459f: jne 0x5445d0
        { pc = 2; continue; }
      case 2: // 5445a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5445a1, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 5445a1: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5445a7: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5445a8: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 5445ad: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 5445af: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 7; continue; } // 5445b4: je 0x5445ee
        { pc = 3; continue; }
      case 3: // 5445b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5445b6, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 5445b6: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 5445b9: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 5445bf: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 5445c1: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 5445c4: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 5445c7: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 5445c9: lea eax, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 5445cc: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 5445ce: je 0x5445ee
        { pc = 4; continue; }
      case 4: // 5445d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5445d0, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 5445d0: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5445d6: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5445d7: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5445d8: call 0x4cf5f0
        fr = (eax & eax) | 0; fk = 10; // 5445dd: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 5445df: je 0x5445ee
        { pc = 5; continue; }
      case 5: // 5445e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5445e1, R); }
        fr = (m.u8((eax + 0x4e) >>> 0) & 0x2) & 0xff; fk = 8; // 5445e1: test byte ptr [eax + 0x4e], 2
        if (fr === 0) { pc = 7; continue; } // 5445e5: je 0x5445ee
        { pc = 6; continue; }
      case 6: // 5445e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5445e7, R); }
        eax = 0x1; // 5445e7: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5445ec: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5445ed: ret
      case 7: // 5445ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5445ee, R); }
        eax = 0; // 5445ee: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5445f0: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5445f1: ret
      default: throw new Error(`f_544590: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_544590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_544590_0(R, 0);
  return R.rv;
}
f_544590.shared = true;
