// 0x5409b0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 3 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_5409b0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5409b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5409b0, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5409b0: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 5409b4: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 5409ba: test eax, eax
        if (fr !== 0) { pc = 2; continue; } // 5409bc: jne 0x540a2a
        { pc = 1; continue; }
      case 1: // 5409be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5409be, R); }
        eax = (((esp) | 0)) | 0; // 5409be: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 5409c2: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5409c9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5409ca: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5409cb: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5409cd: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 5409cf: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5409d4: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5409d9: add esp, 0x14
        edx = (((esp) | 0)) | 0; // 5409dc: lea edx, [esp]
        eax = (((esp + 0x100) | 0)) | 0; // 5409e0: lea eax, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x43a8); // 5409e7: push 0x43a8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5409ec: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5409ed: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5409ee: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5409f3: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 5409f4: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5409f9: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5409fe: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 540a03: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 540a05: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 540a0a: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 540a0f: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 540a14: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 540a17: mov dword ptr [0xb67a34], 0
        eax = 0; // 540a21: xor eax, eax
        esp = ((esp + 0x200) | 0) | 0; // 540a23: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540a29: ret
      case 2: // 540a2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540a2a, R); }
        ecx = m.s32(0xae235c); // 540a2a: mov ecx, dword ptr [0xae235c]
        edx = m.s32(0xae2350); // 540a30: mov edx, dword ptr [0xae2350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 540a36: push esi
        esi = m.s32((eax) >>> 0); // 540a37: mov esi, dword ptr [eax]
        ecx = ((ecx - edx) | 0) | 0; // 540a39: sub ecx, edx
        edx = 0; // 540a3b: xor edx, edx
        fa = esi; fb = ecx; fk = 2; // 540a3d: cmp esi, ecx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540a3f: pop esi
        edx = (edx & -256) | ((((fa >= fb) ? 1 : 0) & 0xff) << 0); // 540a40: setge dl
        eax = edx; // 540a43: mov eax, edx
        esp = ((esp + 0x200) | 0) | 0; // 540a45: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540a4b: ret
      default: throw new Error(`f_5409b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5409b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5409b0_0(R, 0);
  return R.rv;
}
f_5409b0.shared = true;
