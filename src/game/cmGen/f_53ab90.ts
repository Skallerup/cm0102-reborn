// 0x53ab90 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_53ab90_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53ab90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ab90, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 53ab90: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 53ab94: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 53ab9a: test eax, eax
        if (fr !== 0) { pc = 2; continue; } // 53ab9c: jne 0x53ac0a
        { pc = 1; continue; }
      case 1: // 53ab9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ab9e, R); }
        eax = (((esp) | 0)) | 0; // 53ab9e: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 53aba2: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53aba9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53abaa: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53abab: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53abad: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53abaf: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53abb4: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53abb9: add esp, 0x14
        edx = (((esp) | 0)) | 0; // 53abbc: lea edx, [esp]
        eax = (((esp + 0x100) | 0)) | 0; // 53abc0: lea eax, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x312e); // 53abc7: push 0x312e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53abcc: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53abcd: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53abce: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53abd3: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 53abd4: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53abd9: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53abde: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53abe3: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53abe5: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 53abea: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53abef: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 53abf4: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 53abf7: mov dword ptr [0xb67a34], 0
        eax = (eax & -256) | (((((eax & 0xff) | 0xff) & 0xff) & 0xff) << 0); // 53ac01: or al, 0xff
        esp = ((esp + 0x200) | 0) | 0; // 53ac03: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53ac09: ret
      case 2: // 53ac0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ac0a, R); }
        ecx = m.s32((esp + 0x208 /*arg1*/) >>> 0); // 53ac0a: mov ecx, dword ptr [esp + 0x208]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53ac11: push esi
        edx = (((m.u16((eax + 0x10) >>> 0)) << 16 >> 16)) | 0; // 53ac12: movsx edx, word ptr [eax + 0x10]
        esi = (((m.u16((ecx) >>> 0)) << 16 >> 16)) | 0; // 53ac16: movsx esi, word ptr [ecx]
        edx = ((edx - esi) | 0) | 0; // 53ac19: sub edx, esi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53ac1b: pop esi
        fr = (edx & edx) | 0; fk = 10; // 53ac1c: test edx, edx
        edx = (edx & -65536) | (((m.u16((eax + 0x12) >>> 0)) & 0xffff) << 0); // 53ac1e: mov dx, word ptr [eax + 0x12]
        eax = (eax & -65536) | (((m.u16((ecx + 0x2) >>> 0)) & 0xffff) << 0); // 53ac22: mov ax, word ptr [ecx + 2]
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 4; continue; } // 53ac26: jle 0x53ac32
        { pc = 3; continue; }
      case 3: // 53ac28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ac28, R); }
        eax = ((eax - edx) | 0) | 0; // 53ac28: sub eax, edx
        eax = ((eax - 1) | 0) | 0; // 53ac2a: dec eax
        esp = ((esp + 0x200) | 0) | 0; // 53ac2b: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53ac31: ret
      case 4: // 53ac32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ac32, R); }
        eax = ((eax - edx) | 0) | 0; // 53ac32: sub eax, edx
        esp = ((esp + 0x200) | 0) | 0; // 53ac34: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53ac3a: ret
      default: throw new Error(`f_53ab90: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53ab90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_53ab90_0(R, 0);
  return R.rv;
}
f_53ab90.shared = true;
