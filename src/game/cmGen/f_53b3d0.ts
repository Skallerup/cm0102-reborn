// 0x53b3d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_53b3d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53b3d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b3d0, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 53b3d0: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 53b3d4: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 53b3da: test eax, eax
        if (fr !== 0) { pc = 2; continue; } // 53b3dc: jne 0x53b410
        { pc = 1; continue; }
      case 1: // 53b3de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b3de, R); }
        eax = (((esp) | 0)) | 0; // 53b3de: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 53b3e2: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53b3e9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53b3ea: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b3eb: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b3ed: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53b3ef: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53b3f4: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53b3f9: add esp, 0x14
        edx = (((esp) | 0)) | 0; // 53b3fc: lea edx, [esp]
        eax = (((esp + 0x100) | 0)) | 0; // 53b400: lea eax, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3346); // 53b407: push 0x3346
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53b40c: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53b40d: push eax
        { pc = 6; continue; } // 53b40e: jmp 0x53b486
      case 2: // 53b410
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b410, R); }
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 53b410: mov ecx, dword ptr [0xae23b4]
        fr = (ecx & ecx) | 0; fk = 10; // 53b416: test ecx, ecx
        if (fr !== 0) { pc = 4; continue; } // 53b418: jne 0x53b44c
        { pc = 3; continue; }
      case 3: // 53b41a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b41a, R); }
        ecx = (((esp + 0x100) | 0)) | 0; // 53b41a: lea ecx, [esp + 0x100]
        edx = (((esp) | 0)) | 0; // 53b421: lea edx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53b425: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53b426: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b427: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b429: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53b42b: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53b430: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53b435: add esp, 0x14
        eax = (((esp + 0x100) | 0)) | 0; // 53b438: lea eax, [esp + 0x100]
        ecx = (((esp) | 0)) | 0; // 53b43f: lea ecx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x334d); // 53b443: push 0x334d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53b448: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53b449: push ecx
        { pc = 6; continue; } // 53b44a: jmp 0x53b486
      case 4: // 53b44c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b44c, R); }
        edx = m.s32(0xae23a8); // 53b44c: mov edx, dword ptr [0xae23a8]
        fr = (edx & edx) | 0; fk = 10; // 53b452: test edx, edx
        if (fr !== 0) { pc = 7; continue; } // 53b454: jne 0x53b4c2
        { pc = 5; continue; }
      case 5: // 53b456
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b456, R); }
        edx = (((esp + 0x100) | 0)) | 0; // 53b456: lea edx, [esp + 0x100]
        eax = (((esp) | 0)) | 0; // 53b45d: lea eax, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53b461: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53b462: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b463: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b465: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53b467: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53b46c: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53b471: add esp, 0x14
        ecx = (((esp + 0x100) | 0)) | 0; // 53b474: lea ecx, [esp + 0x100]
        edx = (((esp) | 0)) | 0; // 53b47b: lea edx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3354); // 53b47f: push 0x3354
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53b484: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53b485: push edx
        { pc = 6; continue; }
      case 6: // 53b486
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b486, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53b486: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53b48b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 53b48c: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53b491: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53b496: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53b49b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53b49d: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 53b4a2: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53b4a7: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 53b4ac: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 53b4af: mov dword ptr [0xb67a34], 0
        eax = 0; // 53b4b9: xor eax, eax
        esp = ((esp + 0x200) | 0) | 0; // 53b4bb: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53b4c1: ret
      case 7: // 53b4c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53b4c2, R); }
        edx = m.s32(0xae2350); // 53b4c2: mov edx, dword ptr [0xae2350]
        eax = m.s32((eax) >>> 0); // 53b4c8: mov eax, dword ptr [eax]
        edx = ((edx + edx) | 0) | 0; // 53b4ca: add edx, edx
        eax = ((eax - edx) | 0) | 0; // 53b4cc: sub eax, edx
        edx = m.s32(0xae235c); // 53b4ce: mov edx, dword ptr [0xae235c]
        eax = ((eax + edx) | 0) | 0; // 53b4d4: add eax, edx
        edx = (((eax + eax * 8) | 0)) | 0; // 53b4d6: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 53b4d9: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 53b4dc: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 53b4de: add ecx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 53b4e0: lea eax, [ecx + edx*4]
        esp = ((esp + 0x200) | 0) | 0; // 53b4e3: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53b4e9: ret
      default: throw new Error(`f_53b3d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53b3d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_53b3d0_0(R, 0);
  return R.rv;
}
f_53b3d0.shared = true;
