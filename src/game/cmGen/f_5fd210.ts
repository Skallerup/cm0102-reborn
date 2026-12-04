// 0x5fd210 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 7 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_5fd210_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5fd210
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd210, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5fd210: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 5fd214: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 5fd21a: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 5fd21c: jne 0x5fd2a5
        { pc = 1; continue; }
      case 1: // 5fd222
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd222, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 5fd222: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 5fd229: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 5fd22c: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 5fd22f: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 5fd235: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 5fd237: jne 0x5fd2a5
        { pc = 2; continue; }
      case 2: // 5fd239
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd239, R); }
        ecx = (((esp) | 0)) | 0; // 5fd239: lea ecx, [esp]
        edx = (((esp + 0x100) | 0)) | 0; // 5fd23d: lea edx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd244: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd245: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd246: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd247: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fd248: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd24d: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fd252: add esp, 0x14
        eax = (((esp) | 0)) | 0; // 5fd255: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 5fd259: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e7); // 5fd260: push 0x3e7
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd265: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd266: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd267: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd26c: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 5fd26d: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fd272: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd277: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd27c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fd27e: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 5fd283: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd288: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 5fd28d: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 5fd290: mov dword ptr [0xb67a34], 0
        { pc = 3; continue; }
      case 3: // 5fd29a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd29a, R); }
        eax = 0; // 5fd29a: xor eax, eax
        esp = ((esp + 0x200) | 0) | 0; // 5fd29c: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 5fd2a2: ret 4
      case 4: // 5fd2a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd2a5, R); }
        edx = m.s32((eax) >>> 0); // 5fd2a5: mov edx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 5fd2a7: mov eax, dword ptr [0xae2364]
        edx = ((edx - eax) | 0) | 0; // 5fd2ac: sub edx, eax
        fa = edx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 5fd2ae: add edx, 0x10
        if (((fr) | 0) < 0) { pc = 3; continue; } // 5fd2b1: js 0x5fd29a
        { pc = 5; continue; }
      case 5: // 5fd2b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd2b3, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 5fd2b3: mov eax, dword ptr [ecx + 4]
        eax = ((eax - 1) | 0) | 0; // 5fd2b6: dec eax
        fa = edx; fb = eax; fk = 2; // 5fd2b7: cmp edx, eax
        if (fa > fb) { pc = 3; continue; } // 5fd2b9: jg 0x5fd29a
        { pc = 6; continue; }
      case 6: // 5fd2bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd2bb, R); }
        eax = (((edx + edx * 4) | 0)) | 0; // 5fd2bb: lea eax, [edx + edx*4]
        eax = (((eax + eax * 8) | 0)) | 0; // 5fd2be: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 5fd2c1: shl eax, 1
        eax = ((eax - edx) | 0) | 0; // 5fd2c3: sub eax, edx
        eax = (eax << 5) | 0; // 5fd2c5: shl eax, 5
        eax = ((eax + edx) | 0) | 0; // 5fd2c8: add eax, edx
        eax = (((eax + eax * 2) | 0)) | 0; // 5fd2ca: lea eax, [eax + eax*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 5fd2cd: lea edx, [eax + eax*4]
        eax = m.s32((ecx) >>> 0); // 5fd2d0: mov eax, dword ptr [ecx]
        eax = m.s32((edx + eax + 0x9a01) >>> 0); // 5fd2d2: mov eax, dword ptr [edx + eax + 0x9a01]
        esp = ((esp + 0x200) | 0) | 0; // 5fd2d9: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 5fd2df: ret 4
      default: throw new Error(`f_5fd210: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5fd210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5fd210_0(R, 0);
  return R.rv;
}
f_5fd210.shared = true;
