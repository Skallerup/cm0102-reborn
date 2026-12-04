// 0x7af600 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 5e8290=9, 7e4920=0, 90d130=0, 944c9f=0, 944cff=5t, 946464=7
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };
const CV4 = { n: 7, thisEcx: false, calleeClean: false };

function f_7af600_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 7af600
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af600, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 7af600: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x95f386); // 7af602: push 0x95f386
        eax = 0; // 7af607: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7af60d: push eax
        /* fs */ // 7af60e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x230) | 0) | 0; // 7af615: sub esp, 0x230
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7af61b: push esi
        esi = ecx; // 7af61c: mov esi, ecx
        ecx = (((esp + 0x14) | 0)) | 0; // 7af61e: lea ecx, [esp + 0x14]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af622: call 0x54a110
        ecx = (((esp + 0x1c) | 0)) | 0; // 7af627: lea ecx, [esp + 0x1c]
        m.w32((esp + 0x23c /*loc4*/) >>> 0, 0x0); // 7af62b: mov dword ptr [esp + 0x23c], 0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af636: call 0x54a110
        eax = m.s32((esp + 0x244 /*arg0*/) >>> 0); // 7af63b: mov eax, dword ptr [esp + 0x244]
        m.w32((esp + 0x23c /*loc4*/) >>> 0, 0x1); // 7af642: mov dword ptr [esp + 0x23c], 1
        fr = (eax & eax) | 0; fk = 10; // 7af64d: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 7af64f: jne 0x7af6ce
        { pc = 1; continue; }
      case 1: // 7af651
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af651, R); }
        eax = (((esp + 0x34) | 0)) | 0; // 7af651: lea eax, [esp + 0x34]
        ecx = (((esp + 0x134) | 0)) | 0; // 7af655: lea ecx, [esp + 0x134]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7af65c: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7af65d: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7af65e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7af660: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa701b0); // 7af662: push 0xa701b0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af667: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7af66c: add esp, 0x14
        edx = (((esp + 0x34) | 0)) | 0; // 7af66f: lea edx, [esp + 0x34]
        eax = (((esp + 0x134) | 0)) | 0; // 7af673: lea eax, [esp + 0x134]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x33e); // 7af67a: push 0x33e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7af67f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7af680: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af681: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7af686: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 7af687: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7af68c: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af691: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7af696: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7af698: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 7af69d: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af6a2: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 7af6a7: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 7af6aa: mov dword ptr [0xb67a34], 0
        { pc = 2; continue; }
      case 2: // 7af6b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af6b4, R); }
        eax = 0; // 7af6b4: xor eax, eax
        { pc = 3; continue; }
      case 3: // 7af6b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af6b6, R); }
        ecx = m.s32((esp + 0x234 /*locc*/) >>> 0); // 7af6b6: mov ecx, dword ptr [esp + 0x234]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7af6bd: pop esi
        /* fs */ // 7af6be: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x23c) | 0) | 0; // 7af6c5: add esp, 0x23c
        R.retN = 1; R.rv = eax; pc = -1; break out; // 7af6cb: ret 4
      case 4: // 7af6ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af6ce, R); }
        ecx = m.s32((esi + 0x1f6) >>> 0); // 7af6ce: mov ecx, dword ptr [esi + 0x1f6]
        fr = (ecx & ecx) | 0; fk = 10; // 7af6d4: test ecx, ecx
        if (fr === 0) { pc = 2; continue; } // 7af6d6: je 0x7af6b4
        { pc = 5; continue; }
      case 5: // 7af6d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af6d8, R); }
        ecx = (((esp + 0x4) | 0)) | 0; // 7af6d8: lea ecx, [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7af6dc: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7af6dd: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7e4920, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af6de: call 0x7e4920
        edx = m.s32((esi + 0x1f6) >>> 0); // 7af6e3: mov edx, dword ptr [esi + 0x1f6]
        eax = m.s32((esi + 0x1ee) >>> 0); // 7af6e9: mov eax, dword ptr [esi + 0x1ee]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7bce50); // 7af6ef: push 0x7bce50
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2d); // 7af6f4: push 0x2d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7af6f6: push edx
        ecx = (((esp + 0x18) | 0)) | 0; // 7af6f7: lea ecx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7af6fb: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7af6fc: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7af6fd: call 0x946464
        esp = ((esp + 0x1c) | 0) | 0; // 7af702: add esp, 0x1c
        fr = (eax & eax) | 0; fk = 10; // 7af705: test eax, eax
        if (fr === 0) { pc = 2; continue; } // 7af707: je 0x7af6b4
        { pc = 6; continue; }
      case 6: // 7af709
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af709, R); }
        fr = (m.u8((eax + 0x20) >>> 0) & 0x1) & 0xff; fk = 8; // 7af709: test byte ptr [eax + 0x20], 1
        if (fr !== 0) { pc = 2; continue; } // 7af70d: jne 0x7af6b4
        { pc = 7; continue; }
      case 7: // 7af70f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7af70f, R); }
        eax = 0x1; // 7af70f: mov eax, 1
        { pc = 3; continue; } // 7af714: jmp 0x7af6b6
      default: throw new Error(`f_7af600: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_7af600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_7af600_0(R, 0);
  return R.rv;
}
f_7af600.shared = true;
