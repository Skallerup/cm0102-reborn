// 0x600740 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 9 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF, RAWF } from './lift';

const CV0 = { n: 5, thisEcx: false, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };

function f_600740_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 600740
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600740, R); }
        esp = ((esp - 0x220) | 0) | 0; // 600740: sub esp, 0x220
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600746: push esi
        esi = m.s32((esp + 0x228 /*arg0*/) >>> 0); // 600747: mov esi, dword ptr [esp + 0x228]
        fr = (esi & esi) | 0; fk = 10; // 60074e: test esi, esi
        if (fr === 0) { pc = 8; continue; } // 600750: je 0x600859
        { pc = 1; continue; }
      case 1: // 600756
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600756, R); }
        eax = m.s32((esp + 0x22c /*arg1*/) >>> 0); // 600756: mov eax, dword ptr [esp + 0x22c]
        fr = (eax & eax) | 0; fk = 10; // 60075d: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 60075f: jne 0x60077c
        { pc = 2; continue; }
      case 2: // 600761
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600761, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 600761: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 600768: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 60076b: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 60076e: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 600774: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 600776: je 0x600859
        { pc = 3; continue; }
      case 3: // 60077c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x60077c, R); }
        edx = m.s32((eax) >>> 0); // 60077c: mov edx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 60077e: mov eax, dword ptr [0xae2364]
        edx = ((edx - eax) | 0) | 0; // 600783: sub edx, eax
        fa = edx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 600785: add edx, 0x10
        if (((fr) | 0) < 0) { pc = 7; continue; } // 600788: js 0x6007f6
        { pc = 4; continue; }
      case 4: // 60078a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x60078a, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 60078a: mov eax, dword ptr [ecx + 4]
        eax = ((eax - 1) | 0) | 0; // 60078d: dec eax
        fa = edx; fb = eax; fk = 2; // 60078e: cmp edx, eax
        if (fa > fb) { pc = 7; continue; } // 600790: jg 0x6007f6
        { pc = 5; continue; }
      case 5: // 600792
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600792, R); }
        eax = (((edx + edx * 4) | 0)) | 0; // 600792: lea eax, [edx + edx*4]
        eax = (((eax + eax * 8) | 0)) | 0; // 600795: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 600798: shl eax, 1
        eax = ((eax - edx) | 0) | 0; // 60079a: sub eax, edx
        eax = (eax << 5) | 0; // 60079c: shl eax, 5
        eax = ((eax + edx) | 0) | 0; // 60079f: add eax, edx
        edx = m.s32((ecx) >>> 0); // 6007a1: mov edx, dword ptr [ecx]
        eax = (((eax + eax * 2) | 0)) | 0; // 6007a3: lea eax, [eax + eax*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 6007a6: lea eax, [eax + eax*4]
        eax = ((eax + edx) | 0) | 0; // 6007a9: add eax, edx
        ecx = m.s32((eax + 0xa6e3) >>> 0); // 6007ab: mov ecx, dword ptr [eax + 0xa6e3]
        fr = (ecx & ecx) | 0; fk = 10; // 6007b1: test ecx, ecx
        if (fr === 0) { pc = 8; continue; } // 6007b3: je 0x600859
        { pc = 6; continue; }
      case 6: // 6007b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6007b9, R); }
        ecx = m.s32((esi) >>> 0); // 6007b9: mov ecx, dword ptr [esi]
        m.w8((esp + 0x8 /*loc21c*/) >>> 0, 0x0); // 6007bb: mov byte ptr [esp + 8], 0
        m.w32((esp + 0x4 /*loc220*/) >>> 0, ecx); // 6007c0: mov dword ptr [esp + 4], ecx
        edx = m.s32((eax + 0xa6eb) >>> 0); // 6007c4: mov edx, dword ptr [eax + 0xa6eb]
        eax = m.s32((eax + 0xa6e3) >>> 0); // 6007ca: mov eax, dword ptr [eax + 0xa6e3]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x601a10); // 6007d0: push 0x601a10
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1e); // 6007d5: push 0x1e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6007d7: push edx
        ecx = (((esp + 0x10) | 0)) | 0; // 6007d8: lea ecx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6007dc: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6007dd: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6007de: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 6007e3: add esp, 0x14
        fa = 0; fb = eax; fk = 2; eax = ((-fb) | 0) | 0; // 6007e6: neg eax
        { const c = ((fa >>> 0) < (fb >>> 0)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 6007e8: sbb eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6007ea: pop esi
        eax = ((-eax) | 0) | 0; // 6007eb: neg eax
        esp = ((esp + 0x220) | 0) | 0; // 6007ed: add esp, 0x220
        R.retN = 2; R.rv = eax; pc = -1; break out; // 6007f3: ret 8
      case 7: // 6007f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6007f6, R); }
        edx = (((esp + 0x24) | 0)) | 0; // 6007f6: lea edx, [esp + 0x24]
        eax = (((esp + 0x124) | 0)) | 0; // 6007fa: lea eax, [esp + 0x124]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600801: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 600802: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 600803: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 600805: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 600807: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 60080c: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 600811: add esp, 0x14
        ecx = (((esp + 0x24) | 0)) | 0; // 600814: lea ecx, [esp + 0x24]
        edx = (((esp + 0x124) | 0)) | 0; // 600818: lea edx, [esp + 0x124]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa96); // 60081f: push 0xa96
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 600824: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 600825: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600826: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 60082b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 60082c: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 600831: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600836: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 60083b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 60083d: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 600842: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 600847: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 60084c: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 60084f: mov dword ptr [0xb67a34], 0
        { pc = 8; continue; }
      case 8: // 600859
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600859, R); }
        eax = 0; // 600859: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 60085b: pop esi
        esp = ((esp + 0x220) | 0) | 0; // 60085c: add esp, 0x220
        R.retN = 2; R.rv = eax; pc = -1; break out; // 600862: ret 8
      default: throw new Error(`f_600740: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_600740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_600740_0(R, 0);
  return R.rv;
}
f_600740.shared = true;
