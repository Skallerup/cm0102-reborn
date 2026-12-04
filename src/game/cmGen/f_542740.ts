// 0x542740 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 23 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };
const CV3 = { n: 3, thisEcx: false, calleeClean: false };

function f_542740_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 542740
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542740, R); }
        esp = ((esp - 0x200) | 0) | 0; // 542740: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 542746: push esi
        esi = m.s32((esp + 0x208 /*arg0*/) >>> 0); // 542747: mov esi, dword ptr [esp + 0x208]
        fr = (esi & esi) | 0; fk = 10; // 54274e: test esi, esi
        if (fr !== 0) { pc = 2; continue; } // 542750: jne 0x5427b8
        { pc = 1; continue; }
      case 1: // 542752
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542752, R); }
        eax = (((esp + 0x4) | 0)) | 0; // 542752: lea eax, [esp + 4]
        ecx = (((esp + 0x104) | 0)) | 0; // 542756: lea ecx, [esp + 0x104]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54275d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54275e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54275f: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 542760: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 542761: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 542766: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 54276b: add esp, 0x14
        edx = (((esp + 0x4) | 0)) | 0; // 54276e: lea edx, [esp + 4]
        eax = (((esp + 0x104) | 0)) | 0; // 542772: lea eax, [esp + 0x104]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x46fa); // 542779: push 0x46fa
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 54277e: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54277f: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 542780: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 542785: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 542786: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 54278b: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 542790: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 542795: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 542796: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 54279b: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5427a0: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 5427a5: add esp, 0x24
        m.w32(0xb67a34, esi); // 5427a8: mov dword ptr [0xb67a34], esi
        eax = 0; // 5427ae: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5427b0: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 5427b1: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5427b7: ret
      case 2: // 5427b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5427b8, R); }
        ecx = m.s32(0xae235c); // 5427b8: mov ecx, dword ptr [0xae235c]
        edx = m.s32(0xae2350); // 5427be: mov edx, dword ptr [0xae2350]
        eax = m.s32((esi) >>> 0); // 5427c4: mov eax, dword ptr [esi]
        ecx = ((ecx - edx) | 0) | 0; // 5427c6: sub ecx, edx
        fa = eax; fb = ecx; fk = 2; // 5427c8: cmp eax, ecx
        if (fa < fb) { pc = 4; continue; } // 5427ca: jl 0x5427d6
        { pc = 3; continue; }
      case 3: // 5427cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5427cc, R); }
        eax = 0; // 5427cc: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5427ce: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 5427cf: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5427d5: ret
      case 4: // 5427d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5427d6, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 5427d6: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5427d8: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5427da: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x540a50, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5427db: call 0x540a50
        esp = ((esp + 0xc) | 0) | 0; // 5427e0: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 5427e3: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 5427e5: je 0x5427f1
        { pc = 5; continue; }
      case 5: // 5427e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5427e7, R); }
        eax = 0; // 5427e7: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5427e9: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 5427ea: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5427f0: ret
      case 6: // 5427f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5427f1, R); }
        edx = m.s32(0xae2350); // 5427f1: mov edx, dword ptr [0xae2350]
        ecx = m.s32(0xae235c); // 5427f7: mov ecx, dword ptr [0xae235c]
        eax = (((edx + edx) | 0)) | 0; // 5427fd: lea eax, [edx + edx]
        ecx = ((ecx - eax) | 0) | 0; // 542800: sub ecx, eax
        eax = m.s32((esi) >>> 0); // 542802: mov eax, dword ptr [esi]
        fa = eax; fb = ecx; fk = 2; // 542804: cmp eax, ecx
        if (fa < fb) { pc = 17; continue; } // 542806: jl 0x542860
        { pc = 7; continue; }
      case 7: // 542808
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542808, R); }
        eax = m.s32((esi + 0x53) >>> 0); // 542808: mov eax, dword ptr [esi + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 54280b: test eax, eax
        if (fr === 0) { pc = 17; continue; } // 54280d: je 0x542860
        { pc = 8; continue; }
      case 8: // 54280f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54280f, R); }
        ecx = m.s32((eax) >>> 0); // 54280f: mov ecx, dword ptr [eax]
        edx = m.s32(0x9cf488); // 542811: mov edx, dword ptr [0x9cf488]
        fa = ecx; fb = edx; fk = 2; // 542817: cmp ecx, edx
        if (fa === fb) { pc = 21; continue; } // 542819: je 0x542882
        { pc = 9; continue; }
      case 9: // 54281b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54281b, R); }
        fa = ecx; fb = m.s32(0x9cf408); fk = 2; // 54281b: cmp ecx, dword ptr [0x9cf408]
        if (fa === fb) { pc = 21; continue; } // 542821: je 0x542882
        { pc = 10; continue; }
      case 10: // 542823
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542823, R); }
        fa = ecx; fb = m.s32(0x9cf360); fk = 2; // 542823: cmp ecx, dword ptr [0x9cf360]
        if (fa === fb) { pc = 21; continue; } // 542829: je 0x542882
        { pc = 11; continue; }
      case 11: // 54282b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54282b, R); }
        fa = ecx; fb = m.s32(0x9cf260); fk = 2; // 54282b: cmp ecx, dword ptr [0x9cf260]
        if (fa === fb) { pc = 21; continue; } // 542831: je 0x542882
        { pc = 12; continue; }
      case 12: // 542833
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542833, R); }
        fa = ecx; fb = m.s32(0x9cf218); fk = 2; // 542833: cmp ecx, dword ptr [0x9cf218]
        if (fa === fb) { pc = 21; continue; } // 542839: je 0x542882
        { pc = 13; continue; }
      case 13: // 54283b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54283b, R); }
        eax = m.s32((eax + 0x71) >>> 0); // 54283b: mov eax, dword ptr [eax + 0x71]
        fr = (eax & eax) | 0; fk = 10; // 54283e: test eax, eax
        if (fr === 0) { pc = 22; continue; } // 542840: je 0x54288c
        { pc = 14; continue; }
      case 14: // 542842
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542842, R); }
        eax = m.s32((eax) >>> 0); // 542842: mov eax, dword ptr [eax]
        ecx = m.s32(0x9cfa18); // 542844: mov ecx, dword ptr [0x9cfa18]
        fa = eax; fb = ecx; fk = 2; // 54284a: cmp eax, ecx
        if (fa === fb) { pc = 16; continue; } // 54284c: je 0x542856
        { pc = 15; continue; }
      case 15: // 54284e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54284e, R); }
        fa = eax; fb = m.s32(0x9cfa08); fk = 2; // 54284e: cmp eax, dword ptr [0x9cfa08]
        if (fa !== fb) { pc = 22; continue; } // 542854: jne 0x54288c
        { pc = 16; continue; }
      case 16: // 542856
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542856, R); }
        eax = 0; // 542856: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 542858: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 542859: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54285f: ret
      case 17: // 542860
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542860, R); }
        esi = m.s32((esi + 0x53) >>> 0); // 542860: mov esi, dword ptr [esi + 0x53]
        fr = (esi & esi) | 0; fk = 10; // 542863: test esi, esi
        if (fr === 0) { pc = 22; continue; } // 542865: je 0x54288c
        { pc = 18; continue; }
      case 18: // 542867
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542867, R); }
        esi = m.s32((esi) >>> 0); // 542867: mov esi, dword ptr [esi]
        eax = m.s32(0x9cf488); // 542869: mov eax, dword ptr [0x9cf488]
        fa = esi; fb = eax; fk = 2; // 54286e: cmp esi, eax
        if (fa === fb) { pc = 21; continue; } // 542870: je 0x542882
        { pc = 19; continue; }
      case 19: // 542872
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542872, R); }
        fa = esi; fb = m.s32(0x9cf314); fk = 2; // 542872: cmp esi, dword ptr [0x9cf314]
        if (fa === fb) { pc = 21; continue; } // 542878: je 0x542882
        { pc = 20; continue; }
      case 20: // 54287a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54287a, R); }
        fa = esi; fb = m.s32(0x9cf434); fk = 2; // 54287a: cmp esi, dword ptr [0x9cf434]
        if (fa !== fb) { pc = 22; continue; } // 542880: jne 0x54288c
        { pc = 21; continue; }
      case 21: // 542882
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x542882, R); }
        eax = 0; // 542882: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 542884: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 542885: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54288b: ret
      case 22: // 54288c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54288c, R); }
        eax = 0x1; // 54288c: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 542891: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 542892: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 542898: ret
      default: throw new Error(`f_542740: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_542740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_542740_0(R, 0);
  return R.rv;
}
f_542740.shared = true;
