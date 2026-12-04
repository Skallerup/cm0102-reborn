// 0x5fd6b0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 15 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_5fd6b0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5fd6b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd6b0, R); }
        esp = ((esp - 0x200) | 0) | 0; // 5fd6b0: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5fd6b6: push esi
        esi = m.s32((esp + 0x20c /*arg1*/) >>> 0); // 5fd6b7: mov esi, dword ptr [esp + 0x20c]
        fr = (esi & esi) | 0; fk = 10; // 5fd6be: test esi, esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 5fd6c0: push edi
        if (fr === 0) { pc = 2; continue; } // 5fd6c1: je 0x5fd6c9
        { pc = 1; continue; }
      case 1: // 5fd6c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd6c3, R); }
        m.w32((esi) >>> 0, 0x0); // 5fd6c3: mov dword ptr [esi], 0
        { pc = 2; continue; }
      case 2: // 5fd6c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd6c9, R); }
        eax = m.s32((esp + 0x20c /*arg0*/) >>> 0); // 5fd6c9: mov eax, dword ptr [esp + 0x20c]
        fr = (eax & eax) | 0; fk = 10; // 5fd6d0: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 5fd6d2: jne 0x5fd71e
        { pc = 3; continue; }
      case 3: // 5fd6d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd6d4, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 5fd6d4: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 5fd6db: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 5fd6de: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 5fd6e1: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 5fd6e7: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 5fd6e9: jne 0x5fd71e
        { pc = 4; continue; }
      case 4: // 5fd6eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd6eb, R); }
        ecx = (((esp + 0x8) | 0)) | 0; // 5fd6eb: lea ecx, [esp + 8]
        edx = (((esp + 0x108) | 0)) | 0; // 5fd6ef: lea edx, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd6f6: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd6f7: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd6f8: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd6f9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fd6fa: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd6ff: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fd704: add esp, 0x14
        eax = (((esp + 0x8) | 0)) | 0; // 5fd707: lea eax, [esp + 8]
        ecx = (((esp + 0x108) | 0)) | 0; // 5fd70b: lea ecx, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4b4); // 5fd712: push 0x4b4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd717: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd718: push ecx
        { pc = 13; continue; } // 5fd719: jmp 0x5fd7ca
      case 5: // 5fd71e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd71e, R); }
        edx = m.s32((eax) >>> 0); // 5fd71e: mov edx, dword ptr [eax]
        edi = m.s32(0xae2364 /*STAFF_COUNT*/); // 5fd720: mov edi, dword ptr [0xae2364]
        edx = ((edx - edi) | 0) | 0; // 5fd726: sub edx, edi
        fa = edx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 5fd728: add edx, 0x10
        if (((fr) | 0) < 0) { pc = 12; continue; } // 5fd72b: js 0x5fd79a
        { pc = 6; continue; }
      case 6: // 5fd72d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd72d, R); }
        edi = m.s32((ecx + 0x4) >>> 0); // 5fd72d: mov edi, dword ptr [ecx + 4]
        edi = ((edi - 1) | 0) | 0; // 5fd730: dec edi
        fa = edx; fb = edi; fk = 2; // 5fd731: cmp edx, edi
        if (fa > fb) { pc = 12; continue; } // 5fd733: jg 0x5fd79a
        { pc = 7; continue; }
      case 7: // 5fd735
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd735, R); }
        eax = m.s32((eax + 0x24) >>> 0); // 5fd735: mov eax, dword ptr [eax + 0x24]
        fr = (eax & eax) | 0; fk = 10; // 5fd738: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 5fd73a: je 0x5fd766
        { pc = 8; continue; }
      case 8: // 5fd73c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd73c, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 5fd73c: mov eax, dword ptr [eax + 0x53]
        fa = m.s32((eax + 0x88) >>> 0); fb = 0x190; fk = 2; // 5fd73f: cmp dword ptr [eax + 0x88], 0x190
        if (fa >= fb) { pc = 11; continue; } // 5fd749: jge 0x5fd766
        { pc = 9; continue; }
      case 9: // 5fd74b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd74b, R); }
        fr = (esi & esi) | 0; fk = 10; // 5fd74b: test esi, esi
        if (fr === 0) { pc = 14; continue; } // 5fd74d: je 0x5fd7fd
        { pc = 10; continue; }
      case 10: // 5fd753
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd753, R); }
        m.w32((esi) >>> 0, 0x1); // 5fd753: mov dword ptr [esi], 1
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd759: pop edi
        eax = 0; // 5fd75a: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd75c: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 5fd75d: add esp, 0x200
        R.retN = 2; R.rv = eax; pc = -1; break out; // 5fd763: ret 8
      case 11: // 5fd766
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd766, R); }
        eax = (((edx + edx * 4) | 0)) | 0; // 5fd766: lea eax, [edx + edx*4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 5fd769: push ebx
        eax = (((eax + eax * 8) | 0)) | 0; // 5fd76a: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 5fd76d: shl eax, 1
        eax = ((eax - edx) | 0) | 0; // 5fd76f: sub eax, edx
        eax = (eax << 5) | 0; // 5fd771: shl eax, 5
        eax = ((eax + edx) | 0) | 0; // 5fd774: add eax, edx
        eax = (((eax + eax * 2) | 0)) | 0; // 5fd776: lea eax, [eax + eax*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 5fd779: lea edx, [eax + eax*4]
        eax = m.s32((ecx) >>> 0); // 5fd77c: mov eax, dword ptr [ecx]
        ecx = 0; // 5fd77e: xor ecx, ecx
        ebx = (ebx & -256) | (((m.u8((edx + eax + 0x9a06) >>> 0)) & 0xff) << 0); // 5fd780: mov bl, byte ptr [edx + eax + 0x9a06]
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 5fd787: test bl, bl
        ecx = (ecx & -256) | ((((fr !== 0) ? 1 : 0) & 0xff) << 0); // 5fd789: setne cl
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd78c: pop ebx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd78d: pop edi
        eax = ecx; // 5fd78e: mov eax, ecx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd790: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 5fd791: add esp, 0x200
        R.retN = 2; R.rv = eax; pc = -1; break out; // 5fd797: ret 8
      case 12: // 5fd79a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd79a, R); }
        edx = (((esp + 0x108) | 0)) | 0; // 5fd79a: lea edx, [esp + 0x108]
        eax = (((esp + 0x8) | 0)) | 0; // 5fd7a1: lea eax, [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd7a5: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd7a6: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd7a7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd7a9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fd7ab: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd7b0: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fd7b5: add esp, 0x14
        ecx = (((esp + 0x108) | 0)) | 0; // 5fd7b8: lea ecx, [esp + 0x108]
        edx = (((esp + 0x8) | 0)) | 0; // 5fd7bf: lea edx, [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4c0); // 5fd7c3: push 0x4c0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd7c8: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd7c9: push edx
        { pc = 13; continue; }
      case 13: // 5fd7ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd7ca, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd7ca: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd7cf: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 5fd7d0: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fd7d5: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd7da: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd7df: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fd7e1: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 5fd7e6: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd7eb: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 5fd7f0: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 5fd7f3: mov dword ptr [0xb67a34], 0
        { pc = 14; continue; }
      case 14: // 5fd7fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd7fd, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd7fd: pop edi
        eax = 0; // 5fd7fe: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd800: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 5fd801: add esp, 0x200
        R.retN = 2; R.rv = eax; pc = -1; break out; // 5fd807: ret 8
      default: throw new Error(`f_5fd6b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5fd6b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5fd6b0_0(R, 0);
  return R.rv;
}
f_5fd6b0.shared = true;
