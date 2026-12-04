// 0x543540 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 65 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5442f0=2, 544380=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const JT_5435b7 = new Int32Array([7, 14, 15, 16, 19, 20, 21, 24, 8, 27, 28, 51, 31, 32, 35, 36, 37, 59, 38, 41, 44, 45, 46, 47, 50, 54, 55, 56, 57, 58, 60]);
const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: false, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };

function f_543540_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 543540
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543540, R); }
        edx = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 543540: mov edx, dword ptr [esp + 4]
        esp = ((esp - 0x204) | 0) | 0; // 543544: sub esp, 0x204
        fr = (edx & edx) | 0; fk = 10; // 54354a: test edx, edx
        if (fr === 0) { pc = 62; continue; } // 54354c: je 0x543a26
        { pc = 1; continue; }
      case 1: // 543552
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543552, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x210 /*arg2*/) >>> 0)) & 0xff) << 0); // 543552: mov cl, byte ptr [esp + 0x210]
        fa = (ecx & 0xff); fb = 0x1; fk = 0; // 543559: cmp cl, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 62; continue; } // 54355c: jl 0x543a26
        { pc = 2; continue; }
      case 2: // 543562
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543562, R); }
        fa = (ecx & 0xff); fb = 0x1f; fk = 0; // 543562: cmp cl, 0x1f
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 62; continue; } // 543565: jg 0x543a26
        { pc = 3; continue; }
      case 3: // 54356b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54356b, R); }
        eax = m.s32((esp + 0x20c /*arg1*/) >>> 0); // 54356b: mov eax, dword ptr [esp + 0x20c]
        fr = (eax & eax) | 0; fk = 10; // 543572: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 543574: jne 0x5435aa
        { pc = 4; continue; }
      case 4: // 543576
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543576, R); }
        eax = (((esp + 0x4) | 0)) | 0; // 543576: lea eax, [esp + 4]
        ecx = (((esp + 0x104) | 0)) | 0; // 54357a: lea ecx, [esp + 0x104]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543581: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543582: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543583: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543585: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 543587: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54358c: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 543591: add esp, 0x14
        edx = (((esp + 0x4) | 0)) | 0; // 543594: lea edx, [esp + 4]
        eax = (((esp + 0x104) | 0)) | 0; // 543598: lea eax, [esp + 0x104]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4903); // 54359f: push 0x4903
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5435a4: push edx
        { pc = 63; continue; } // 5435a5: jmp 0x543a55
      case 5: // 5435aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5435aa, R); }
        ecx = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 5435aa: movsx ecx, cl
        ecx = ((ecx - 1) | 0) | 0; // 5435ad: dec ecx
        fa = ecx; fb = 0x1e; fk = 2; // 5435ae: cmp ecx, 0x1e
        if ((fa >>> 0) > (fb >>> 0)) { pc = 61; continue; } // 5435b1: ja 0x5439f4
        { pc = 6; continue; }
      case 6: // 5435b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5435b7, R); }
        pc = JT_5435b7[ecx >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 5435b7: jmp dword ptr [ecx*4 + 0x543a94]
      case 7: // 5435be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5435be, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x1b) >>> 0)) & 0xff) << 0); // 5435be: mov al, byte ptr [eax + 0x1b]
        esp = ((esp + 0x204) | 0) | 0; // 5435c1: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5435c7: ret
      case 8: // 5435c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5435c8, R); }
        ecx = (((m.u8((eax + 0x24) >>> 0)) << 24 >> 24)) | 0; // 5435c8: movsx ecx, byte ptr [eax + 0x24]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5435cc: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5435d0: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5435d4: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5435d8: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5435dc: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5435de: fild dword ptr [esp]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5435e2: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 5435e4: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 10.0; // 5435ea: fadd qword ptr [0x9688b0]
        R.fpush(R.st[0]); // 5435f0: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 5435f2: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 5435f4: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5435fa: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5435fc: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 5435fe: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.5; // 543604: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 54360a: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 543610: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 543612: test ah, 0x41
        if (fr !== 0) { pc = 10; continue; } // 543615: jne 0x543626
        { pc = 9; continue; }
      case 9: // 543617
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543617, R); }
        R.fpush(R.st[0]); // 543617: fld st(0)
        R.fcom(R.st[0], 20.0); R.fpop(); // 543619: fcomp qword ptr [0x968ea8]
        eax = (eax & -65536) | R.sw(); // 54361f: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 543621: test ah, 1
        if (fr === 0) { pc = 12; continue; } // 543624: je 0x543647
        { pc = 10; continue; }
      case 10: // 543626
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543626, R); }
        R.fcom(R.st[0], 1.0); // 543626: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 54362c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 54362e: test ah, 0x41
        if (fr === 0) { pc = 13; continue; } // 543631: je 0x54364f
        { pc = 11; continue; }
      case 11: // 543633
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543633, R); }
        R.fpop(); // 543633: fstp st(0)
        R.fpush(1.0); // 543635: fld qword ptr [0x967890]
        R.ftol(); eax = R.eax; edx = R.edx; // 54363b: call 0x945640
        esp = ((esp + 0x204) | 0) | 0; // 543640: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543646: ret
      case 12: // 543647
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543647, R); }
        R.fpop(); // 543647: fstp st(0)
        R.fpush(20.0); // 543649: fld qword ptr [0x968ea8]
        { pc = 13; continue; }
      case 13: // 54364f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54364f, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 54364f: call 0x945640
        esp = ((esp + 0x204) | 0) | 0; // 543654: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54365a: ret
      case 14: // 54365b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54365b, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x1c) >>> 0)) & 0xff) << 0); // 54365b: mov al, byte ptr [eax + 0x1c]
        esp = ((esp + 0x204) | 0) | 0; // 54365e: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543664: ret
      case 15: // 543665
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543665, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x1d) >>> 0)) & 0xff) << 0); // 543665: mov al, byte ptr [eax + 0x1d]
        esp = ((esp + 0x204) | 0) | 0; // 543668: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54366e: ret
      case 16: // 54366f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54366f, R); }
        ecx = (((m.u8((eax + 0x1e) >>> 0)) << 24 >> 24)) | 0; // 54366f: movsx ecx, byte ptr [eax + 0x1e]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543673: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 543677: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 54367b: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 54367f: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543683: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543685: fild dword ptr [esp]
        { pc = 17; continue; }
      case 17: // 543689
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543689, R); }
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 543689: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 54368b: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 10.0; // 543691: fadd qword ptr [0x9688b0]
        R.fpush(R.st[0]); // 543697: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 543699: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 54369b: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5436a1: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5436a3: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 5436a5: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.5; // 5436ab: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 5436b1: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 5436b7: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 5436b9: test ah, 0x41
        if (fr !== 0) { pc = 10; continue; } // 5436bc: jne 0x543626
        { pc = 18; continue; }
      case 18: // 5436c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5436c2, R); }
        { pc = 9; continue; } // 5436c2: jmp 0x543617
      case 19: // 5436c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5436c7, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x1f) >>> 0)) & 0xff) << 0); // 5436c7: mov al, byte ptr [eax + 0x1f]
        esp = ((esp + 0x204) | 0) | 0; // 5436ca: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5436d0: ret
      case 20: // 5436d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5436d1, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x20) >>> 0)) & 0xff) << 0); // 5436d1: mov al, byte ptr [eax + 0x20]
        esp = ((esp + 0x204) | 0) | 0; // 5436d4: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5436da: ret
      case 21: // 5436db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5436db, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 5436db: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 23; continue; } // 5436df: jne 0x543703
        { pc = 22; continue; }
      case 22: // 5436e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5436e1, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5436e1: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x43) >>> 0)) << 24 >> 24)) | 0; // 5436e5: movsx edx, byte ptr [eax + 0x43]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5436e9: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5436ed: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5436f1: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 5436f5: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5436fb: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 5436ff: fadd st(0), st(0)
        { pc = 17; continue; } // 543701: jmp 0x543689
      case 23: // 543703
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543703, R); }
        ecx = (((m.u8((eax + 0x43) >>> 0)) << 24 >> 24)) | 0; // 543703: movsx ecx, byte ptr [eax + 0x43]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543707: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 54370b: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 54370f: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543713: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543717: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543719: fild dword ptr [esp]
        { pc = 17; continue; } // 54371d: jmp 0x543689
      case 24: // 543722
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543722, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 543722: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 26; continue; } // 543726: jne 0x54374d
        { pc = 25; continue; }
      case 25: // 543728
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543728, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543728: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x23) >>> 0)) << 24 >> 24)) | 0; // 54372c: movsx edx, byte ptr [eax + 0x23]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 543730: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543734: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543738: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 54373c: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543742: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 543746: fadd st(0), st(0)
        { pc = 17; continue; } // 543748: jmp 0x543689
      case 26: // 54374d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54374d, R); }
        ecx = (((m.u8((eax + 0x23) >>> 0)) << 24 >> 24)) | 0; // 54374d: movsx ecx, byte ptr [eax + 0x23]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543751: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 543755: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543759: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 54375d: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543761: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543763: fild dword ptr [esp]
        { pc = 17; continue; } // 543767: jmp 0x543689
      case 27: // 54376c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54376c, R); }
        eax = (eax & -256) | (((m.u8((edx + 0x58) >>> 0)) & 0xff) << 0); // 54376c: mov al, byte ptr [edx + 0x58]
        esp = ((esp + 0x204) | 0) | 0; // 54376f: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543775: ret
      case 28: // 543776
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543776, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 543776: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 30; continue; } // 54377a: jne 0x5437a1
        { pc = 29; continue; }
      case 29: // 54377c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54377c, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 54377c: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x26) >>> 0)) << 24 >> 24)) | 0; // 543780: movsx edx, byte ptr [eax + 0x26]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 543784: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543788: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 54378c: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 543790: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543796: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 54379a: fadd st(0), st(0)
        { pc = 17; continue; } // 54379c: jmp 0x543689
      case 30: // 5437a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5437a1, R); }
        ecx = (((m.u8((eax + 0x26) >>> 0)) << 24 >> 24)) | 0; // 5437a1: movsx ecx, byte ptr [eax + 0x26]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5437a5: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5437a9: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5437ad: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5437b1: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5437b5: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5437b7: fild dword ptr [esp]
        { pc = 17; continue; } // 5437bb: jmp 0x543689
      case 31: // 5437c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5437c0, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x28) >>> 0)) & 0xff) << 0); // 5437c0: mov al, byte ptr [eax + 0x28]
        esp = ((esp + 0x204) | 0) | 0; // 5437c3: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5437c9: ret
      case 32: // 5437ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5437ca, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0xf; fk = 0; // 5437ca: cmp byte ptr [eax + 0xf], 0xf
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 34; continue; } // 5437ce: jge 0x5437f5
        { pc = 33; continue; }
      case 33: // 5437d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5437d0, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5437d0: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x2a) >>> 0)) << 24 >> 24)) | 0; // 5437d4: movsx edx, byte ptr [eax + 0x2a]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5437d8: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5437dc: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5437e0: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 5437e4: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5437ea: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 5437ee: fadd st(0), st(0)
        { pc = 17; continue; } // 5437f0: jmp 0x543689
      case 34: // 5437f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5437f5, R); }
        ecx = (((m.u8((eax + 0x2a) >>> 0)) << 24 >> 24)) | 0; // 5437f5: movsx ecx, byte ptr [eax + 0x2a]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5437f9: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5437fd: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543801: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543805: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543809: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 54380b: fild dword ptr [esp]
        { pc = 17; continue; } // 54380f: jmp 0x543689
      case 35: // 543814
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543814, R); }
        ecx = (((m.u8((eax + 0x2b) >>> 0)) << 24 >> 24)) | 0; // 543814: movsx ecx, byte ptr [eax + 0x2b]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543818: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 54381c: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543820: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543824: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543828: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 54382a: fild dword ptr [esp]
        { pc = 17; continue; } // 54382e: jmp 0x543689
      case 36: // 543833
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543833, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x2f) >>> 0)) & 0xff) << 0); // 543833: mov al, byte ptr [eax + 0x2f]
        esp = ((esp + 0x204) | 0) | 0; // 543836: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54383c: ret
      case 37: // 54383d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54383d, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x2e) >>> 0)) & 0xff) << 0); // 54383d: mov al, byte ptr [eax + 0x2e]
        esp = ((esp + 0x204) | 0) | 0; // 543840: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543846: ret
      case 38: // 543847
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543847, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 543847: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 40; continue; } // 54384b: jne 0x543872
        { pc = 39; continue; }
      case 39: // 54384d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54384d, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 54384d: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x32) >>> 0)) << 24 >> 24)) | 0; // 543851: movsx edx, byte ptr [eax + 0x32]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 543855: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543859: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 54385d: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 543861: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543867: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 54386b: fadd st(0), st(0)
        { pc = 17; continue; } // 54386d: jmp 0x543689
      case 40: // 543872
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543872, R); }
        ecx = (((m.u8((eax + 0x32) >>> 0)) << 24 >> 24)) | 0; // 543872: movsx ecx, byte ptr [eax + 0x32]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543876: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 54387a: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 54387e: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543882: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543886: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543888: fild dword ptr [esp]
        { pc = 17; continue; } // 54388c: jmp 0x543689
      case 41: // 543891
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543891, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 543891: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 43; continue; } // 543895: jne 0x5438bc
        { pc = 42; continue; }
      case 42: // 543897
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543897, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543897: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x33) >>> 0)) << 24 >> 24)) | 0; // 54389b: movsx edx, byte ptr [eax + 0x33]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 54389f: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5438a3: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5438a7: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 5438ab: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5438b1: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 5438b5: fadd st(0), st(0)
        { pc = 17; continue; } // 5438b7: jmp 0x543689
      case 43: // 5438bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5438bc, R); }
        ecx = (((m.u8((eax + 0x33) >>> 0)) << 24 >> 24)) | 0; // 5438bc: movsx ecx, byte ptr [eax + 0x33]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5438c0: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5438c4: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5438c8: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5438cc: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5438d0: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5438d2: fild dword ptr [esp]
        { pc = 17; continue; } // 5438d6: jmp 0x543689
      case 44: // 5438db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5438db, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x36) >>> 0)) & 0xff) << 0); // 5438db: mov al, byte ptr [eax + 0x36]
        esp = ((esp + 0x204) | 0) | 0; // 5438de: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5438e4: ret
      case 45: // 5438e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5438e5, R); }
        ecx = (((m.u8((eax + 0x37) >>> 0)) << 24 >> 24)) | 0; // 5438e5: movsx ecx, byte ptr [eax + 0x37]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 5438e9: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 5438ed: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5438f1: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 5438f5: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5438f9: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 5438fb: fild dword ptr [esp]
        { pc = 17; continue; } // 5438ff: jmp 0x543689
      case 46: // 543904
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543904, R); }
        ecx = (((m.u8((eax + 0x39) >>> 0)) << 24 >> 24)) | 0; // 543904: movsx ecx, byte ptr [eax + 0x39]
        edx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543908: movsx edx, word ptr [eax + 5]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 54390c: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543910: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543914: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 543918: fadd st(0), st(0)
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 54391a: fild dword ptr [esp]
        { pc = 17; continue; } // 54391e: jmp 0x543689
      case 47: // 543923
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543923, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0xf; fk = 0; // 543923: cmp byte ptr [eax + 0xf], 0xf
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 49; continue; } // 543927: jge 0x54394e
        { pc = 48; continue; }
      case 48: // 543929
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543929, R); }
        ecx = (((m.u16((eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 543929: movsx ecx, word ptr [eax + 5]
        edx = (((m.u8((eax + 0x3a) >>> 0)) << 24 >> 24)) | 0; // 54392d: movsx edx, byte ptr [eax + 0x3a]
        m.w32((esp /*loc204*/) >>> 0, ecx); // 543931: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543935: fild dword ptr [esp]
        m.w32((esp /*loc204*/) >>> 0, edx); // 543939: mov dword ptr [esp], edx
        R.st[0] = R.st[0] * 0.1; // 54393d: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((esp) | 0) >>> 0)); // 543943: fild dword ptr [esp]
        R.st[0] = R.st[0] + R.st[0]; // 543947: fadd st(0), st(0)
        { pc = 17; continue; } // 543949: jmp 0x543689
      case 49: // 54394e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54394e, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x3a) >>> 0)) & 0xff) << 0); // 54394e: mov cl, byte ptr [eax + 0x3a]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543951: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543952: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544380, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543953: call 0x544380
        esp = ((esp + 0x8) | 0) | 0; // 543958: add esp, 8
        esp = ((esp + 0x204) | 0) | 0; // 54395b: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543961: ret
      case 50: // 543962
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543962, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x29) >>> 0)) & 0xff) << 0); // 543962: mov al, byte ptr [eax + 0x29]
        esp = ((esp + 0x204) | 0) | 0; // 543965: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54396b: ret
      case 51: // 54396c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54396c, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 54396c: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 53; continue; } // 543970: jne 0x543986
        { pc = 52; continue; }
      case 52: // 543972
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543972, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x27) >>> 0)) & 0xff) << 0); // 543972: mov dl, byte ptr [eax + 0x27]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 543975: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543976: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5442f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543977: call 0x5442f0
        esp = ((esp + 0x8) | 0) | 0; // 54397c: add esp, 8
        esp = ((esp + 0x204) | 0) | 0; // 54397f: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543985: ret
      case 53: // 543986
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543986, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x27) >>> 0)) & 0xff) << 0); // 543986: mov cl, byte ptr [eax + 0x27]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543989: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54398a: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544380, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54398b: call 0x544380
        esp = ((esp + 0x8) | 0) | 0; // 543990: add esp, 8
        esp = ((esp + 0x204) | 0) | 0; // 543993: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543999: ret
      case 54: // 54399a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54399a, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x3c) >>> 0)) & 0xff) << 0); // 54399a: mov al, byte ptr [eax + 0x3c]
        esp = ((esp + 0x204) | 0) | 0; // 54399d: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439a3: ret
      case 55: // 5439a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439a4, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x3d) >>> 0)) & 0xff) << 0); // 5439a4: mov al, byte ptr [eax + 0x3d]
        esp = ((esp + 0x204) | 0) | 0; // 5439a7: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439ad: ret
      case 56: // 5439ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439ae, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x3e) >>> 0)) & 0xff) << 0); // 5439ae: mov dl, byte ptr [eax + 0x3e]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5439b1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5439b2: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544380, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5439b3: call 0x544380
        esp = ((esp + 0x8) | 0) | 0; // 5439b8: add esp, 8
        esp = ((esp + 0x204) | 0) | 0; // 5439bb: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439c1: ret
      case 57: // 5439c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439c2, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x3f) >>> 0)) & 0xff) << 0); // 5439c2: mov al, byte ptr [eax + 0x3f]
        esp = ((esp + 0x204) | 0) | 0; // 5439c5: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439cb: ret
      case 58: // 5439cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439cc, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x40) >>> 0)) & 0xff) << 0); // 5439cc: mov al, byte ptr [eax + 0x40]
        esp = ((esp + 0x204) | 0) | 0; // 5439cf: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439d5: ret
      case 59: // 5439d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439d6, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x31) >>> 0)) & 0xff) << 0); // 5439d6: mov cl, byte ptr [eax + 0x31]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5439d9: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5439da: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544380, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5439db: call 0x544380
        esp = ((esp + 0x8) | 0) | 0; // 5439e0: add esp, 8
        esp = ((esp + 0x204) | 0) | 0; // 5439e3: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439e9: ret
      case 60: // 5439ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439ea, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x44) >>> 0)) & 0xff) << 0); // 5439ea: mov al, byte ptr [eax + 0x44]
        esp = ((esp + 0x204) | 0) | 0; // 5439ed: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5439f3: ret
      case 61: // 5439f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5439f4, R); }
        edx = (((esp + 0x104) | 0)) | 0; // 5439f4: lea edx, [esp + 0x104]
        eax = (((esp + 0x4) | 0)) | 0; // 5439fb: lea eax, [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5439ff: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543a00: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543a01: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543a03: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 543a05: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543a0a: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 543a0f: add esp, 0x14
        ecx = (((esp + 0x104) | 0)) | 0; // 543a12: lea ecx, [esp + 0x104]
        edx = (((esp + 0x4) | 0)) | 0; // 543a19: lea edx, [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4981); // 543a1d: push 0x4981
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543a22: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 543a23: push edx
        { pc = 64; continue; } // 543a24: jmp 0x543a56
      case 62: // 543a26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543a26, R); }
        eax = (((esp + 0x104) | 0)) | 0; // 543a26: lea eax, [esp + 0x104]
        ecx = (((esp + 0x4) | 0)) | 0; // 543a2d: lea ecx, [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543a31: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543a32: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543a33: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543a35: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 543a37: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543a3c: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 543a41: add esp, 0x14
        edx = (((esp + 0x104) | 0)) | 0; // 543a44: lea edx, [esp + 0x104]
        eax = (((esp + 0x4) | 0)) | 0; // 543a4b: lea eax, [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x48fc); // 543a4f: push 0x48fc
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 543a54: push edx
        { pc = 63; continue; }
      case 63: // 543a55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543a55, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543a55: push eax
        { pc = 64; continue; }
      case 64: // 543a56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543a56, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543a56: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543a5b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 543a5c: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 543a61: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543a66: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543a6b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 543a6d: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 543a72: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543a77: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 543a7c: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 543a7f: mov dword ptr [0xb67a34], 0
        eax = (eax & -256) | (((((eax & 0xff) | 0xff) & 0xff) & 0xff) << 0); // 543a89: or al, 0xff
        esp = ((esp + 0x204) | 0) | 0; // 543a8b: add esp, 0x204
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543a91: ret
      default: throw new Error(`f_543540: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_543540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_543540_0(R, 0);
  return R.rv;
}
f_543540.shared = true;
