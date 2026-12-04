// 0x5fe040 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_5fe040_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5fe040
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe040, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5fe040: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 5fe044: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 5fe04a: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 5fe04c: jne 0x5fe094
        { pc = 1; continue; }
      case 1: // 5fe04e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe04e, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 5fe04e: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 5fe055: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 5fe058: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 5fe05b: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 5fe061: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 5fe063: jne 0x5fe094
        { pc = 2; continue; }
      case 2: // 5fe065
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe065, R); }
        ecx = (((esp) | 0)) | 0; // 5fe065: lea ecx, [esp]
        edx = (((esp + 0x100) | 0)) | 0; // 5fe069: lea edx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fe070: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fe071: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fe072: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fe073: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fe074: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fe079: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fe07e: add esp, 0x14
        eax = (((esp) | 0)) | 0; // 5fe081: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 5fe085: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x61b); // 5fe08c: push 0x61b
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fe091: push eax
        { pc = 7; continue; } // 5fe092: jmp 0x5fe100
      case 3: // 5fe094
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe094, R); }
        edx = m.s32((eax) >>> 0); // 5fe094: mov edx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 5fe096: mov eax, dword ptr [0xae2364]
        edx = ((edx - eax) | 0) | 0; // 5fe09b: sub edx, eax
        fa = edx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 5fe09d: add edx, 0x10
        if (((fr) | 0) < 0) { pc = 6; continue; } // 5fe0a0: js 0x5fe0d1
        { pc = 4; continue; }
      case 4: // 5fe0a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe0a2, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 5fe0a2: mov eax, dword ptr [ecx + 4]
        eax = ((eax - 1) | 0) | 0; // 5fe0a5: dec eax
        fa = edx; fb = eax; fk = 2; // 5fe0a6: cmp edx, eax
        if (fa > fb) { pc = 6; continue; } // 5fe0a8: jg 0x5fe0d1
        { pc = 5; continue; }
      case 5: // 5fe0aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe0aa, R); }
        eax = (((edx + edx * 4) | 0)) | 0; // 5fe0aa: lea eax, [edx + edx*4]
        eax = (((eax + eax * 8) | 0)) | 0; // 5fe0ad: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 5fe0b0: shl eax, 1
        eax = ((eax - edx) | 0) | 0; // 5fe0b2: sub eax, edx
        eax = (eax << 5) | 0; // 5fe0b4: shl eax, 5
        eax = ((eax + edx) | 0) | 0; // 5fe0b7: add eax, edx
        eax = (((eax + eax * 2) | 0)) | 0; // 5fe0b9: lea eax, [eax + eax*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 5fe0bc: lea edx, [eax + eax*4]
        eax = m.s32((ecx) >>> 0); // 5fe0bf: mov eax, dword ptr [ecx]
        eax = m.s32((edx + eax + 0x9ace) >>> 0); // 5fe0c1: mov eax, dword ptr [edx + eax + 0x9ace]
        esp = ((esp + 0x200) | 0) | 0; // 5fe0c8: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 5fe0ce: ret 4
      case 6: // 5fe0d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe0d1, R); }
        ecx = (((esp + 0x100) | 0)) | 0; // 5fe0d1: lea ecx, [esp + 0x100]
        edx = (((esp) | 0)) | 0; // 5fe0d8: lea edx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fe0dc: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fe0dd: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fe0de: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fe0e0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fe0e2: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fe0e7: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fe0ec: add esp, 0x14
        eax = (((esp + 0x100) | 0)) | 0; // 5fe0ef: lea eax, [esp + 0x100]
        ecx = (((esp) | 0)) | 0; // 5fe0f6: lea ecx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x627); // 5fe0fa: push 0x627
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fe0ff: push eax
        { pc = 7; continue; }
      case 7: // 5fe100
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fe100, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fe100: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fe101: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fe106: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 5fe107: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fe10c: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fe111: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fe116: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fe118: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 5fe11d: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fe122: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 5fe127: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 5fe12a: mov dword ptr [0xb67a34], 0
        eax = 0; // 5fe134: xor eax, eax
        esp = ((esp + 0x200) | 0) | 0; // 5fe136: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 5fe13c: ret 4
      default: throw new Error(`f_5fe040: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5fe040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5fe040_0(R, 0);
  return R.rv;
}
f_5fe040.shared = true;
