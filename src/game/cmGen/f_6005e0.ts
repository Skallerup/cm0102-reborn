// 0x6005e0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 12 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 5, thisEcx: false, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };

function f_6005e0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 6005e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6005e0, R); }
        esp = ((esp - 0x220) | 0) | 0; // 6005e0: sub esp, 0x220
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6005e6: push esi
        esi = m.s32((esp + 0x228 /*arg0*/) >>> 0); // 6005e7: mov esi, dword ptr [esp + 0x228]
        fr = (esi & esi) | 0; fk = 10; // 6005ee: test esi, esi
        if (fr === 0) { pc = 11; continue; } // 6005f0: je 0x600729
        { pc = 1; continue; }
      case 1: // 6005f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6005f6, R); }
        eax = m.s32((esp + 0x22c /*arg1*/) >>> 0); // 6005f6: mov eax, dword ptr [esp + 0x22c]
        fr = (eax & eax) | 0; fk = 10; // 6005fd: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 6005ff: jne 0x60064b
        { pc = 2; continue; }
      case 2: // 600601
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600601, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 600601: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 600608: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 60060b: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 60060e: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 600614: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 600616: jne 0x60064b
        { pc = 3; continue; }
      case 3: // 600618
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600618, R); }
        ecx = (((esp + 0x24) | 0)) | 0; // 600618: lea ecx, [esp + 0x24]
        edx = (((esp + 0x124) | 0)) | 0; // 60061c: lea edx, [esp + 0x124]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600623: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600624: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600625: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600626: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 600627: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 60062c: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 600631: add esp, 0x14
        eax = (((esp + 0x24) | 0)) | 0; // 600634: lea eax, [esp + 0x24]
        ecx = (((esp + 0x124) | 0)) | 0; // 600638: lea ecx, [esp + 0x124]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa4b); // 60063f: push 0xa4b
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600644: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600645: push ecx
        { pc = 10; continue; } // 600646: jmp 0x6006f6
      case 4: // 60064b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x60064b, R); }
        edx = m.s32((eax) >>> 0); // 60064b: mov edx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 60064d: mov eax, dword ptr [0xae2364]
        edx = ((edx - eax) | 0) | 0; // 600652: sub edx, eax
        fa = edx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 600654: add edx, 0x10
        if (((fr) | 0) < 0) { pc = 9; continue; } // 600657: js 0x6006c6
        { pc = 5; continue; }
      case 5: // 600659
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600659, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 600659: mov eax, dword ptr [ecx + 4]
        eax = ((eax - 1) | 0) | 0; // 60065c: dec eax
        fa = edx; fb = eax; fk = 2; // 60065d: cmp edx, eax
        if (fa > fb) { pc = 9; continue; } // 60065f: jg 0x6006c6
        { pc = 6; continue; }
      case 6: // 600661
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600661, R); }
        eax = (((edx + edx * 4) | 0)) | 0; // 600661: lea eax, [edx + edx*4]
        eax = (((eax + eax * 8) | 0)) | 0; // 600664: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 600667: shl eax, 1
        eax = ((eax - edx) | 0) | 0; // 600669: sub eax, edx
        eax = (eax << 5) | 0; // 60066b: shl eax, 5
        eax = ((eax + edx) | 0) | 0; // 60066e: add eax, edx
        edx = m.s32((ecx) >>> 0); // 600670: mov edx, dword ptr [ecx]
        eax = (((eax + eax * 2) | 0)) | 0; // 600672: lea eax, [eax + eax*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 600675: lea eax, [eax + eax*4]
        eax = ((eax + edx) | 0) | 0; // 600678: add eax, edx
        ecx = m.s32((eax + 0xa6e3) >>> 0); // 60067a: mov ecx, dword ptr [eax + 0xa6e3]
        fr = (ecx & ecx) | 0; fk = 10; // 600680: test ecx, ecx
        if (fr === 0) { pc = 11; continue; } // 600682: je 0x600729
        { pc = 7; continue; }
      case 7: // 600688
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600688, R); }
        ecx = m.s32((esi) >>> 0); // 600688: mov ecx, dword ptr [esi]
        m.w8((esp + 0x8 /*loc21c*/) >>> 0, 0x0); // 60068a: mov byte ptr [esp + 8], 0
        m.w32((esp + 0x4 /*loc220*/) >>> 0, ecx); // 60068f: mov dword ptr [esp + 4], ecx
        edx = m.s32((eax + 0xa6eb) >>> 0); // 600693: mov edx, dword ptr [eax + 0xa6eb]
        eax = m.s32((eax + 0xa6e3) >>> 0); // 600699: mov eax, dword ptr [eax + 0xa6e3]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x601a10); // 60069f: push 0x601a10
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1e); // 6006a4: push 0x1e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6006a6: push edx
        ecx = (((esp + 0x10) | 0)) | 0; // 6006a7: lea ecx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6006ab: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6006ac: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6006ad: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 6006b2: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 6006b5: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 6006b7: je 0x600729
        { pc = 8; continue; }
      case 8: // 6006b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6006b9, R); }
        eax = ((eax + 0x4) | 0) | 0; // 6006b9: add eax, 4
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6006bc: pop esi
        esp = ((esp + 0x220) | 0) | 0; // 6006bd: add esp, 0x220
        R.retN = 2; R.rv = eax; pc = -1; break out; // 6006c3: ret 8
      case 9: // 6006c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6006c6, R); }
        edx = (((esp + 0x124) | 0)) | 0; // 6006c6: lea edx, [esp + 0x124]
        eax = (((esp + 0x24) | 0)) | 0; // 6006cd: lea eax, [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6006d1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6006d2: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 6006d3: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 6006d5: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 6006d7: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6006dc: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 6006e1: add esp, 0x14
        ecx = (((esp + 0x124) | 0)) | 0; // 6006e4: lea ecx, [esp + 0x124]
        edx = (((esp + 0x24) | 0)) | 0; // 6006eb: lea edx, [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa57); // 6006ef: push 0xa57
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6006f4: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6006f5: push edx
        { pc = 10; continue; }
      case 10: // 6006f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6006f6, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6006f6: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6006fb: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 6006fc: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600701: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600706: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 60070b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 60070d: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 600712: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600717: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 60071c: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 60071f: mov dword ptr [0xb67a34], 0
        { pc = 11; continue; }
      case 11: // 600729
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600729, R); }
        eax = 0; // 600729: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 60072b: pop esi
        esp = ((esp + 0x220) | 0) | 0; // 60072c: add esp, 0x220
        R.retN = 2; R.rv = eax; pc = -1; break out; // 600732: ret 8
      default: throw new Error(`f_6005e0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_6005e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_6005e0_0(R, 0);
  return R.rv;
}
f_6005e0.shared = true;
