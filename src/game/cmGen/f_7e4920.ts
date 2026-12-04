// 0x7e4920 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 15 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };
const CV3 = { n: 2, thisEcx: true, calleeClean: true };

function f_7e4920_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 7e4920
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e4920, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 7e4920: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x208) | 0) | 0; // 7e4924: sub esp, 0x208
        fr = (eax & eax) | 0; fk = 10; // 7e492a: test eax, eax
        if (fr !== 0) { pc = 2; continue; } // 7e492c: jne 0x7e4960
        { pc = 1; continue; }
      case 1: // 7e492e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e492e, R); }
        eax = (((esp + 0x8) | 0)) | 0; // 7e492e: lea eax, [esp + 8]
        ecx = (((esp + 0x108) | 0)) | 0; // 7e4932: lea ecx, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7e4939: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7e493a: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7e493b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7e493d: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7a088); // 7e493f: push 0xa7a088
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7e4944: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7e4949: add esp, 0x14
        edx = (((esp + 0x8) | 0)) | 0; // 7e494c: lea edx, [esp + 8]
        eax = (((esp + 0x108) | 0)) | 0; // 7e4950: lea eax, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x80); // 7e4957: push 0x80
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7e495c: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7e495d: push eax
        { pc = 4; continue; } // 7e495e: jmp 0x7e499b
      case 2: // 7e4960
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e4960, R); }
        ecx = m.s32((esp + 0x210 /*arg1*/) >>> 0); // 7e4960: mov ecx, dword ptr [esp + 0x210]
        fr = (ecx & ecx) | 0; fk = 10; // 7e4967: test ecx, ecx
        if (fr !== 0) { pc = 5; continue; } // 7e4969: jne 0x7e49d7
        { pc = 3; continue; }
      case 3: // 7e496b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e496b, R); }
        ecx = (((esp + 0x108) | 0)) | 0; // 7e496b: lea ecx, [esp + 0x108]
        edx = (((esp + 0x8) | 0)) | 0; // 7e4972: lea edx, [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7e4976: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7e4977: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7e4978: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7e497a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7a088); // 7e497c: push 0xa7a088
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7e4981: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7e4986: add esp, 0x14
        eax = (((esp + 0x108) | 0)) | 0; // 7e4989: lea eax, [esp + 0x108]
        ecx = (((esp + 0x8) | 0)) | 0; // 7e4990: lea ecx, [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x88); // 7e4994: push 0x88
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7e4999: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7e499a: push ecx
        { pc = 4; continue; }
      case 4: // 7e499b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e499b, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7e499b: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7e49a0: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 7e49a1: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7e49a6: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7e49ab: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7e49b0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7e49b2: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 7e49b7: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7e49bc: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 7e49c1: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 7e49c4: mov dword ptr [0xb67a34], 0
        eax = 0; // 7e49ce: xor eax, eax
        esp = ((esp + 0x208) | 0) | 0; // 7e49d0: add esp, 0x208
        R.retN = 0; R.rv = eax; pc = -1; break out; // 7e49d6: ret
      case 5: // 7e49d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49d7, R); }
        edx = m.s32((eax + 0x4) >>> 0); // 7e49d7: mov edx, dword ptr [eax + 4]
        fr = (edx & edx) | 0; fk = 10; // 7e49da: test edx, edx
        if (fr === 0) { pc = 7; continue; } // 7e49dc: je 0x7e49e3
        { pc = 6; continue; }
      case 6: // 7e49de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49de, R); }
        edx = m.s32((edx + 0x33) >>> 0); // 7e49de: mov edx, dword ptr [edx + 0x33]
        { pc = 8; continue; } // 7e49e1: jmp 0x7e49e6
      case 7: // 7e49e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49e3, R); }
        edx = (edx | -1) | 0; // 7e49e3: or edx, 0xffffffff
        { pc = 8; continue; }
      case 8: // 7e49e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49e6, R); }
        m.w32((ecx) >>> 0, edx); // 7e49e6: mov dword ptr [ecx], edx
        edx = m.s32((eax + 0x8) >>> 0); // 7e49e8: mov edx, dword ptr [eax + 8]
        fr = (edx & edx) | 0; fk = 10; // 7e49eb: test edx, edx
        if (fr === 0) { pc = 10; continue; } // 7e49ed: je 0x7e49f4
        { pc = 9; continue; }
      case 9: // 7e49ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49ef, R); }
        edx = m.s32((edx + 0x33) >>> 0); // 7e49ef: mov edx, dword ptr [edx + 0x33]
        { pc = 11; continue; } // 7e49f2: jmp 0x7e49f7
      case 10: // 7e49f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49f4, R); }
        edx = (edx | -1) | 0; // 7e49f4: or edx, 0xffffffff
        { pc = 11; continue; }
      case 11: // 7e49f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e49f7, R); }
        m.w32((ecx + 0x4) >>> 0, edx); // 7e49f7: mov dword ptr [ecx + 4], edx
        edx = m.s32((eax + 0xc) >>> 0); // 7e49fa: mov edx, dword ptr [eax + 0xc]
        fr = (edx & edx) | 0; fk = 10; // 7e49fd: test edx, edx
        if (fr === 0) { pc = 13; continue; } // 7e49ff: je 0x7e4a06
        { pc = 12; continue; }
      case 12: // 7e4a01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e4a01, R); }
        edx = m.s32((edx + 0x33) >>> 0); // 7e4a01: mov edx, dword ptr [edx + 0x33]
        { pc = 14; continue; } // 7e4a04: jmp 0x7e4a09
      case 13: // 7e4a06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e4a06, R); }
        edx = (edx | -1) | 0; // 7e4a06: or edx, 0xffffffff
        { pc = 14; continue; }
      case 14: // 7e4a09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7e4a09, R); }
        m.w32((ecx + 0x8) >>> 0, edx); // 7e4a09: mov dword ptr [ecx + 8], edx
        edx = m.s32((eax) >>> 0); // 7e4a0c: mov edx, dword ptr [eax]
        eax = ((eax + 0x10) | 0) | 0; // 7e4a0e: add eax, 0x10
        m.w32((ecx + 0xc) >>> 0, edx); // 7e4a11: mov dword ptr [ecx + 0xc], edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7e4a14: push eax
        eax = (((esp + 0x4) | 0)) | 0; // 7e4a15: lea eax, [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7e4a19: push eax
        ecx = ((ecx + 0x10) | 0) | 0; // 7e4a1a: add ecx, 0x10
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7e4a1d: call 0x417c10
        eax = 0x1; // 7e4a22: mov eax, 1
        esp = ((esp + 0x208) | 0) | 0; // 7e4a27: add esp, 0x208
        R.retN = 0; R.rv = eax; pc = -1; break out; // 7e4a2d: ret
      default: throw new Error(`f_7e4920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_7e4920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_7e4920_0(R, 0);
  return R.rv;
}
f_7e4920.shared = true;
