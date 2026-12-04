// 0x53ca90 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 10 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 540a50=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 3, thisEcx: false, calleeClean: false };
const CV1 = { n: 1, thisEcx: false, calleeClean: false };
const CV2 = { n: 5, thisEcx: true, calleeClean: false };
const CV3 = { n: 0, thisEcx: false, calleeClean: false };
const CV4 = { n: 9, thisEcx: false, calleeClean: false };

function f_53ca90_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53ca90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ca90, R); }
        esp = ((esp - 0x200) | 0) | 0; // 53ca90: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53ca96: push esi
        esi = m.s32((esp + 0x208 /*arg0*/) >>> 0); // 53ca97: mov esi, dword ptr [esp + 0x208]
        fr = (esi & esi) | 0; fk = 10; // 53ca9e: test esi, esi
        if (fr === 0) { pc = 6; continue; } // 53caa0: je 0x53caf4
        { pc = 1; continue; }
      case 1: // 53caa2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53caa2, R); }
        eax = m.s32((esi + 0xcf) >>> 0); // 53caa2: mov eax, dword ptr [esi + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 53caa8: test eax, eax
        if (fr !== 0) { pc = 8; continue; } // 53caaa: jne 0x53cb61
        { pc = 2; continue; }
      case 2: // 53cab0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cab0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 53cab0: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53cab2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53cab4: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x540a50, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53cab5: call 0x540a50
        esp = ((esp + 0xc) | 0) | 0; // 53caba: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 53cabd: test eax, eax
        if (fr === 0) { pc = 4; continue; } // 53cabf: je 0x53cacf
        { pc = 3; continue; }
      case 3: // 53cac1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cac1, R); }
        ecx = m.s32((eax + 0xcf) >>> 0); // 53cac1: mov ecx, dword ptr [eax + 0xcf]
        fr = (ecx & ecx) | 0; fk = 10; // 53cac7: test ecx, ecx
        if (fr !== 0) { pc = 9; continue; } // 53cac9: jne 0x53cb6f
        { pc = 4; continue; }
      case 4: // 53cacf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cacf, R); }
        eax = m.s32(0xae235c); // 53cacf: mov eax, dword ptr [0xae235c]
        edx = m.s32(0xae2350); // 53cad4: mov edx, dword ptr [0xae2350]
        ecx = m.s32((esi) >>> 0); // 53cada: mov ecx, dword ptr [esi]
        eax = ((eax - edx) | 0) | 0; // 53cadc: sub eax, edx
        fa = ecx; fb = eax; fk = 2; // 53cade: cmp ecx, eax
        if (fa < fb) { pc = 7; continue; } // 53cae0: jl 0x53cb57
        { pc = 5; continue; }
      case 5: // 53cae2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cae2, R); }
        ecx = m.s32((esi + 0x53) >>> 0); // 53cae2: mov ecx, dword ptr [esi + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53cae5: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b3d0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53cae6: call 0x53b3d0
        esi = eax; // 53caeb: mov esi, eax
        esp = ((esp + 0x4) | 0) | 0; // 53caed: add esp, 4
        fr = (esi & esi) | 0; fk = 10; // 53caf0: test esi, esi
        if (fr !== 0) { pc = 1; continue; } // 53caf2: jne 0x53caa2
        { pc = 6; continue; }
      case 6: // 53caf4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53caf4, R); }
        edx = (((esp + 0x4) | 0)) | 0; // 53caf4: lea edx, [esp + 4]
        eax = (((esp + 0x104) | 0)) | 0; // 53caf8: lea eax, [esp + 0x104]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53caff: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53cb00: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53cb01: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53cb03: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53cb05: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53cb0a: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53cb0f: add esp, 0x14
        ecx = (((esp + 0x4) | 0)) | 0; // 53cb12: lea ecx, [esp + 4]
        edx = (((esp + 0x104) | 0)) | 0; // 53cb16: lea edx, [esp + 0x104]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x394a); // 53cb1d: push 0x394a
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53cb22: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53cb23: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53cb24: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53cb29: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 53cb2a: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53cb2f: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53cb34: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53cb39: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53cb3b: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 53cb40: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53cb45: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 53cb4a: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 53cb4d: mov dword ptr [0xb67a34], 0
        { pc = 7; continue; }
      case 7: // 53cb57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cb57, R); }
        eax = 0; // 53cb57: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53cb59: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 53cb5a: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53cb60: ret
      case 8: // 53cb61
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cb61, R); }
        eax = m.s32((esi + 0xcf) >>> 0); // 53cb61: mov eax, dword ptr [esi + 0xcf]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53cb67: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 53cb68: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53cb6e: ret
      case 9: // 53cb6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53cb6f, R); }
        eax = m.s32((eax + 0xcf) >>> 0); // 53cb6f: mov eax, dword ptr [eax + 0xcf]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53cb75: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 53cb76: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53cb7c: ret
      default: throw new Error(`f_53ca90: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53ca90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_53ca90_0(R, 0);
  return R.rv;
}
f_53ca90.shared = true;
