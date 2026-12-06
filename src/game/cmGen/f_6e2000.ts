// 0x6e2000 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 197 blokke i 3 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5fed50=1c, 6e2000=15, 6e2f20=30, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const CV0 = { n: 2, thisEcx: false, calleeClean: false };
const CV1 = { n: 1, thisEcx: true, calleeClean: false };
const CV2 = { n: 1, thisEcx: false, calleeClean: true };
const CV3 = { n: 15, thisEcx: false, calleeClean: false };
const CV4 = { n: 0, thisEcx: false, calleeClean: false };
const CV5 = { n: 30, thisEcx: false, calleeClean: false };
const CV6 = { n: 0, thisEcx: true, calleeClean: false };
const CV7 = { n: 2, thisEcx: true, calleeClean: false };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]);

function f_6e2000_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 6e2000
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2000, R); }
        esp = ((esp - 0x124) | 0) | 0; // 6e2000: sub esp, 0x124
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2006: push ebx
        ebx = (ebx & -256) | (((m.u8((esp + 0x138 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e2007: mov bl, byte ptr [esp + 0x138]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e200e: push ebp
        ebp = m.s32((esp + 0x15c /*arg11*/) >>> 0); // 6e200f: mov ebp, dword ptr [esp + 0x15c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e2016: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e2017: push edi
        edi = 0; // 6e2018: xor edi, edi
        m.w32((esp + 0x64 /*locd0*/) >>> 0, 0x2710); // 6e201a: mov dword ptr [esp + 0x64], 0x2710
        fa = ebp; fb = edi; fk = 2; // 6e2022: cmp ebp, edi
        m.w32((esp + 0x44 /*locf0*/) >>> 0, edi); // 6e2024: mov dword ptr [esp + 0x44], edi
        m.w8((esp + 0x13 /*loc121*/) >>> 0, 0x0); // 6e2028: mov byte ptr [esp + 0x13], 0
        m.w8((esp + 0x1e /*loc116*/) >>> 0, 0x0); // 6e202d: mov byte ptr [esp + 0x1e], 0
        m.w8((esp + 0x1f /*loc115*/) >>> 0, 0x0); // 6e2032: mov byte ptr [esp + 0x1f], 0
        m.w8((esp + 0x16 /*loc11e*/) >>> 0, 0x0); // 6e2037: mov byte ptr [esp + 0x16], 0
        m.w32((esp + 0x34 /*loc100*/) >>> 0, edi); // 6e203c: mov dword ptr [esp + 0x34], edi
        if (fa !== fb) { pc = 5; continue; } // 6e2040: jne 0x6e2069
        { pc = 1; continue; }
      case 1: // 6e2042
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2042, R); }
        ecx = (((m.u8((esp + 0x148 /*arg4*/) >>> 0)) << 24 >> 24)) | 0; // 6e2042: movsx ecx, byte ptr [esp + 0x148]
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e204a: movsx eax, bl
        eax = ((eax + ecx) | 0) | 0; // 6e204d: add eax, ecx
        fa = eax; fb = edi; fk = 2; // 6e204f: cmp eax, edi
        if (fa === fb) { pc = 3; continue; } // 6e2051: je 0x6e2062
        { pc = 2; continue; }
      case 2: // 6e2053
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2053, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 6e2053: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2055: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945501, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2056: call 0x945501
        esp = ((esp + 0x8) | 0) | 0; // 6e205b: add esp, 8
        ebp = eax; // 6e205e: mov ebp, eax
        { pc = 4; continue; } // 6e2060: jmp 0x6e2064
      case 3: // 6e2062
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2062, R); }
        ebp = 0; // 6e2062: xor ebp, ebp
        { pc = 4; continue; }
      case 4: // 6e2064
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2064, R); }
        m.w8((esp + 0x1f /*loc115*/) >>> 0, 0x1); // 6e2064: mov byte ptr [esp + 0x1f], 1
        { pc = 5; continue; }
      case 5: // 6e2069
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2069, R); }
        esi = m.s32((esp + 0x168 /*arg12*/) >>> 0); // 6e2069: mov esi, dword ptr [esp + 0x168]
        fa = esi; fb = edi; fk = 2; // 6e2070: cmp esi, edi
        if (fa !== fb) { pc = 10; continue; } // 6e2072: jne 0x6e20a2
        { pc = 6; continue; }
      case 6: // 6e2074
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2074, R); }
        eax = (((m.u8((esp + 0x148 /*arg4*/) >>> 0)) << 24 >> 24)) | 0; // 6e2074: movsx eax, byte ptr [esp + 0x148]
        edx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e207c: movsx edx, bl
        eax = ((eax + edx) | 0) | 0; // 6e207f: add eax, edx
        fa = eax; fb = edi; fk = 2; // 6e2081: cmp eax, edi
        if (fa === fb) { pc = 8; continue; } // 6e2083: je 0x6e2094
        { pc = 7; continue; }
      case 7: // 6e2085
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2085, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e2085: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2087: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945501, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2088: call 0x945501
        esp = ((esp + 0x8) | 0) | 0; // 6e208d: add esp, 8
        esi = eax; // 6e2090: mov esi, eax
        { pc = 9; continue; } // 6e2092: jmp 0x6e2096
      case 8: // 6e2094
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2094, R); }
        esi = 0; // 6e2094: xor esi, esi
        { pc = 9; continue; }
      case 9: // 6e2096
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2096, R); }
        m.w32((esp + 0x168 /*arg12*/) >>> 0, esi); // 6e2096: mov dword ptr [esp + 0x168], esi
        m.w8((esp + 0x1e /*loc116*/) >>> 0, 0x1); // 6e209d: mov byte ptr [esp + 0x1e], 1
        { pc = 10; continue; }
      case 10: // 6e20a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20a2, R); }
        fa = m.s32((esp + 0x170 /*arg14*/) >>> 0); fb = edi; fk = 2; // 6e20a2: cmp dword ptr [esp + 0x170], edi
        if (fa !== fb) { pc = 15; continue; } // 6e20a9: jne 0x6e20dd
        { pc = 11; continue; }
      case 11: // 6e20ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20ab, R); }
        edx = (((m.u8((esp + 0x148 /*arg4*/) >>> 0)) << 24 >> 24)) | 0; // 6e20ab: movsx edx, byte ptr [esp + 0x148]
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e20b3: movsx ecx, bl
        eax = (((ecx + edx) | 0)) | 0; // 6e20b6: lea eax, [ecx + edx]
        fa = eax; fb = edi; fk = 2; // 6e20b9: cmp eax, edi
        if (fa === fb) { pc = 13; continue; } // 6e20bb: je 0x6e20d1
        { pc = 12; continue; }
      case 12: // 6e20bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20bd, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2); // 6e20bd: push 2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e20bf: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945501, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e20c0: call 0x945501
        esp = ((esp + 0x8) | 0) | 0; // 6e20c5: add esp, 8
        m.w32((esp + 0x170 /*arg14*/) >>> 0, eax); // 6e20c8: mov dword ptr [esp + 0x170], eax
        { pc = 14; continue; } // 6e20cf: jmp 0x6e20d8
      case 13: // 6e20d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20d1, R); }
        m.w32((esp + 0x170 /*arg14*/) >>> 0, edi); // 6e20d1: mov dword ptr [esp + 0x170], edi
        { pc = 14; continue; }
      case 14: // 6e20d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20d8, R); }
        m.w8((esp + 0x16 /*loc11e*/) >>> 0, 0x1); // 6e20d8: mov byte ptr [esp + 0x16], 1
        { pc = 15; continue; }
      case 15: // 6e20dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20dd, R); }
        fa = m.u8((esp + 0x13c /*arg1*/) >>> 0); fb = 0x1; fk = 0; // 6e20dd: cmp byte ptr [esp + 0x13c], 1
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 28; continue; } // 6e20e5: jge 0x6e2156
        { pc = 16; continue; }
      case 16: // 6e20e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20e7, R); }
        ecx = (((m.u8((esp + 0x148 /*arg4*/) >>> 0)) << 24 >> 24)) | 0; // 6e20e7: movsx ecx, byte ptr [esp + 0x148]
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e20ef: movsx eax, bl
        ecx = ((ecx + eax) | 0) | 0; // 6e20f2: add ecx, eax
        fa = ecx; fb = edi; fk = 2; // 6e20f4: cmp ecx, edi
        if (fa === fb) { pc = 18; continue; } // 6e20f6: je 0x6e2103
        { pc = 17; continue; }
      case 17: // 6e20f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e20f8, R); }
        edi = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e20f8: mov edi, dword ptr [esp + 0x14c]
        eax = 0; // 6e20ff: xor eax, eax
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep stosd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 6e2101: rep stosd dword ptr es:[edi], eax
        { pc = 18; continue; }
      case 18: // 6e2103
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2103, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1e /*loc116*/) >>> 0)) & 0xff) << 0); // 6e2103: mov al, byte ptr [esp + 0x1e]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2107: test al, al
        if (fr === 0) { pc = 21; continue; } // 6e2109: je 0x6e2118
        { pc = 19; continue; }
      case 19: // 6e210b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e210b, R); }
        fr = (esi & esi) | 0; fk = 10; // 6e210b: test esi, esi
        if (fr === 0) { pc = 21; continue; } // 6e210d: je 0x6e2118
        { pc = 20; continue; }
      case 20: // 6e210f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e210f, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e210f: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2110: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e2115: add esp, 4
        { pc = 21; continue; }
      case 21: // 6e2118
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2118, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1f /*loc115*/) >>> 0)) & 0xff) << 0); // 6e2118: mov al, byte ptr [esp + 0x1f]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e211c: test al, al
        if (fr === 0) { pc = 24; continue; } // 6e211e: je 0x6e212d
        { pc = 22; continue; }
      case 22: // 6e2120
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2120, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 6e2120: test ebp, ebp
        if (fr === 0) { pc = 24; continue; } // 6e2122: je 0x6e212d
        { pc = 23; continue; }
      case 23: // 6e2124
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2124, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e2124: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2125: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e212a: add esp, 4
        { pc = 24; continue; }
      case 24: // 6e212d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e212d, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x16 /*loc11e*/) >>> 0)) & 0xff) << 0); // 6e212d: mov al, byte ptr [esp + 0x16]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2131: test al, al
        if (fr === 0) { pc = 27; continue; } // 6e2133: je 0x6e2149
        { pc = 25; continue; }
      case 25: // 6e2135
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2135, R); }
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2135: mov eax, dword ptr [esp + 0x170]
        fr = (eax & eax) | 0; fk = 10; // 6e213c: test eax, eax
        if (fr === 0) { pc = 27; continue; } // 6e213e: je 0x6e2149
        { pc = 26; continue; }
      case 26: // 6e2140
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2140, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2140: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2141: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e2146: add esp, 4
        { pc = 27; continue; }
      case 27: // 6e2149
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2149, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2149: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e214a: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e214b: pop ebp
        eax = (eax & -256) | (((0) & 0xff) << 0); // 6e214c: xor al, al
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e214e: pop ebx
        esp = ((esp + 0x124) | 0) | 0; // 6e214f: add esp, 0x124
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e2155: ret
      case 28: // 6e2156
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2156, R); }
        esi = (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) << 24 >> 24)) | 0; // 6e2156: movsx esi, byte ptr [esp + 0x13c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 6e215e: push 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e2160: push esi
        m.w32((esp + 0x50 /*locec*/) >>> 0, esi); // 6e2161: mov dword ptr [esp + 0x50], esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945501, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2165: call 0x945501
        ebx = m.s32((esp + 0x160 /*arg8*/) >>> 0); // 6e216a: mov ebx, dword ptr [esp + 0x160]
        esp = ((esp + 0x8) | 0) | 0; // 6e2171: add esp, 8
        fa = ebx; fb = edi; fk = 2; // 6e2174: cmp ebx, edi
        m.w32((esp + 0x5c /*locd8*/) >>> 0, eax); // 6e2176: mov dword ptr [esp + 0x5c], eax
        if (fa === fb) { pc = 36; continue; } // 6e217a: je 0x6e21c1
        { pc = 29; continue; }
      case 29: // 6e217c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e217c, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e217c: mov cl, byte ptr [esp + 0x13c]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e2183: test cl, cl
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 36; continue; } // 6e2185: jle 0x6e21c1
        { pc = 30; continue; }
      case 30: // 6e2187
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2187, R); }
        edi = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e2187: mov edi, dword ptr [esp + 0x138]
        edx = eax; // 6e218e: mov edx, eax
        edi = ((edi - eax) | 0) | 0; // 6e2190: sub edi, eax
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, esi); // 6e2192: mov dword ptr [esp + 0x18], esi
        { pc = 31; continue; }
      case 31: // 6e2196
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2196, R); }
        ecx = m.s32((ebx + 0x23) >>> 0); // 6e2196: mov ecx, dword ptr [ebx + 0x23]
        esi = m.s32((edi + edx) >>> 0); // 6e2199: mov esi, dword ptr [edi + edx]
        eax = (eax & -256) | (((0) & 0xff) << 0); // 6e219c: xor al, al
        { pc = 32; continue; }
      case 32: // 6e219e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e219e, R); }
        fa = m.s32((ecx + 0x69) >>> 0); fb = esi; fk = 2; // 6e219e: cmp dword ptr [ecx + 0x69], esi
        if (fa === fb) { pc = 35; continue; } // 6e21a1: je 0x6e21b1
        { pc = 33; continue; }
      case 33: // 6e21a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21a3, R); }
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e21a3: inc al
        ecx = ((ecx + 0x1be) | 0) | 0; // 6e21a5: add ecx, 0x1be
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 6e21ab: cmp al, 0x14
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 32; continue; } // 6e21ad: jl 0x6e219e
        { pc = 34; continue; }
      case 34: // 6e21af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21af, R); }
        ecx = 0; // 6e21af: xor ecx, ecx
        { pc = 35; continue; }
      case 35: // 6e21b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21b1, R); }
        eax = m.s32((esp + 0x18 /*loc11c*/) >>> 0); // 6e21b1: mov eax, dword ptr [esp + 0x18]
        m.w32((edx) >>> 0, ecx); // 6e21b5: mov dword ptr [edx], ecx
        fa = edx; fb = 0x4; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 6e21b7: add edx, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 6e21ba: dec eax
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, eax); // 6e21bb: mov dword ptr [esp + 0x18], eax
        if (fr !== 0) { pc = 31; continue; } // 6e21bf: jne 0x6e2196
        { pc = 36; continue; }
      case 36: // 6e21c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21c1, R); }
        fr = (m.s32((esp + 0x150 /*arg6*/) >>> 0) & 0x400000) | 0; fk = 10; // 6e21c1: test dword ptr [esp + 0x150], 0x400000
        eax = m.s32((esp + 0x154 /*arg7*/) >>> 0); // 6e21cc: mov eax, dword ptr [esp + 0x154]
        if (fr === 0) { pc = 43; continue; } // 6e21d3: je 0x6e220d
        { pc = 37; continue; }
      case 37: // 6e21d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21d5, R); }
        fr = (eax & eax) | 0; fk = 10; // 6e21d5: test eax, eax
        if (fr === 0) { pc = 43; continue; } // 6e21d7: je 0x6e220d
        { pc = 38; continue; }
      case 38: // 6e21d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21d9, R); }
        eax = m.s32((eax + 0xcf) >>> 0); // 6e21d9: mov eax, dword ptr [eax + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 6e21df: test eax, eax
        if (fr === 0) { pc = 43; continue; } // 6e21e1: je 0x6e220d
        { pc = 39; continue; }
      case 39: // 6e21e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21e3, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e21e3: mov edx, dword ptr [0xae2364]
        ecx = m.s32((eax) >>> 0); // 6e21e9: mov ecx, dword ptr [eax]
        esi = (((edx + -0x10) | 0)) | 0; // 6e21eb: lea esi, [edx - 0x10]
        fa = ecx; fb = esi; fk = 2; // 6e21ee: cmp ecx, esi
        if (fa < fb) { pc = 43; continue; } // 6e21f0: jl 0x6e220d
        { pc = 40; continue; }
      case 40: // 6e21f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21f2, R); }
        fa = ecx; fb = edx; fk = 2; // 6e21f2: cmp ecx, edx
        if (fa >= fb) { pc = 43; continue; } // 6e21f4: jge 0x6e220d
        { pc = 41; continue; }
      case 41: // 6e21f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21f6, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x5f) >>> 0)) & 0xff) << 0); // 6e21f6: mov cl, byte ptr [eax + 0x5f]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e21f9: test cl, cl
        if (fr === 0) { pc = 43; continue; } // 6e21fb: je 0x6e220d
        { pc = 42; continue; }
      case 42: // 6e21fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e21fd, R); }
        ecx = m.s32(0xb63c98); // 6e21fd: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2203: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fed50, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2204: call 0x5fed50
        m.w32((esp + 0x34 /*loc100*/) >>> 0, eax); // 6e2209: mov dword ptr [esp + 0x34], eax
        { pc = 43; continue; }
      case 43: // 6e220d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e220d, R); }
        edx = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e220d: mov edx, dword ptr [esp + 0x48]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e2211: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2213: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945501, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2214: call 0x945501
        ebx = (ebx & -256) | (((m.u8((esp + 0x14c /*arg3*/) >>> 0)) & 0xff) << 0); // 6e2219: mov bl, byte ptr [esp + 0x14c]
        esi = eax; // 6e2220: mov esi, eax
        eax = (((m.u8((esp + 0x150 /*arg4*/) >>> 0)) << 24 >> 24)) | 0; // 6e2222: movsx eax, byte ptr [esp + 0x150]
        edx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e222a: movsx edx, bl
        esp = ((esp + 0x8) | 0) | 0; // 6e222d: add esp, 8
        m.w32((esp + 0x3c /*locf8*/) >>> 0, esi); // 6e2230: mov dword ptr [esp + 0x3c], esi
        ecx = (((eax + edx) | 0)) | 0; // 6e2234: lea ecx, [eax + edx]
        m.w32((esp + 0x60 /*locd4*/) >>> 0, edx); // 6e2237: mov dword ptr [esp + 0x60], edx
        fr = (ecx & ecx) | 0; fk = 10; // 6e223b: test ecx, ecx
        m.w32((esp + 0x68 /*loccc*/) >>> 0, ecx); // 6e223d: mov dword ptr [esp + 0x68], ecx
        if (fr === 0) { pc = 45; continue; } // 6e2241: je 0x6e224e
        { pc = 44; continue; }
      case 44: // 6e2243
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2243, R); }
        edi = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2243: mov edi, dword ptr [esp + 0x14c]
        eax = 0; // 6e224a: xor eax, eax
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep stosd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 6e224c: rep stosd dword ptr es:[edi], eax
        { pc = 45; continue; }
      case 45: // 6e224e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e224e, R); }
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 6e224e: test bl, bl
        if (fr !== 0) { pc = 57; continue; } // 6e2250: jne 0x6e22cd
        { pc = 46; continue; }
      case 46: // 6e2252
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2252, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x148 /*arg4*/) >>> 0)) & 0xff) << 0); // 6e2252: mov al, byte ptr [esp + 0x148]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2259: test al, al
        if (fr !== 0) { pc = 57; continue; } // 6e225b: jne 0x6e22cd
        { pc = 47; continue; }
      case 47: // 6e225d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e225d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e225d: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e225e: call 0x9452ca
        eax = (eax & -256) | (((m.u8((esp + 0x22 /*loc116*/) >>> 0)) & 0xff) << 0); // 6e2263: mov al, byte ptr [esp + 0x22]
        esp = ((esp + 0x4) | 0) | 0; // 6e2267: add esp, 4
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e226a: test al, al
        if (fr === 0) { pc = 50; continue; } // 6e226c: je 0x6e2282
        { pc = 48; continue; }
      case 48: // 6e226e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e226e, R); }
        eax = m.s32((esp + 0x168 /*arg12*/) >>> 0); // 6e226e: mov eax, dword ptr [esp + 0x168]
        fr = (eax & eax) | 0; fk = 10; // 6e2275: test eax, eax
        if (fr === 0) { pc = 50; continue; } // 6e2277: je 0x6e2282
        { pc = 49; continue; }
      case 49: // 6e2279
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2279, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2279: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e227a: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e227f: add esp, 4
        { pc = 50; continue; }
      case 50: // 6e2282
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2282, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1f /*loc115*/) >>> 0)) & 0xff) << 0); // 6e2282: mov al, byte ptr [esp + 0x1f]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2286: test al, al
        if (fr === 0) { pc = 53; continue; } // 6e2288: je 0x6e2297
        { pc = 51; continue; }
      case 51: // 6e228a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e228a, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 6e228a: test ebp, ebp
        if (fr === 0) { pc = 53; continue; } // 6e228c: je 0x6e2297
        { pc = 52; continue; }
      case 52: // 6e228e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e228e, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e228e: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e228f: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e2294: add esp, 4
        { pc = 53; continue; }
      case 53: // 6e2297
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2297, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x16 /*loc11e*/) >>> 0)) & 0xff) << 0); // 6e2297: mov al, byte ptr [esp + 0x16]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e229b: test al, al
        if (fr === 0) { pc = 56; continue; } // 6e229d: je 0x6e22b3
        { pc = 54; continue; }
      case 54: // 6e229f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e229f, R); }
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e229f: mov eax, dword ptr [esp + 0x170]
        fr = (eax & eax) | 0; fk = 10; // 6e22a6: test eax, eax
        if (fr === 0) { pc = 56; continue; } // 6e22a8: je 0x6e22b3
        { pc = 55; continue; }
      case 55: // 6e22aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e22aa, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e22aa: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e22ab: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e22b0: add esp, 4
        { pc = 56; continue; }
      case 56: // 6e22b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e22b3, R); }
        ecx = m.s32((esp + 0x5c /*locd8*/) >>> 0); // 6e22b3: mov ecx, dword ptr [esp + 0x5c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e22b7: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e22b8: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e22bd: add esp, 4
        eax = (eax & -256) | (((0) & 0xff) << 0); // 6e22c0: xor al, al
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e22c2: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e22c3: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e22c4: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e22c5: pop ebx
        esp = ((esp + 0x124) | 0) | 0; // 6e22c6: add esp, 0x124
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e22cc: ret
      case 57: // 6e22cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e22cd, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e22cd: mov cl, byte ptr [esp + 0x144]
        ebx = (ebx & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e22d4: mov bl, byte ptr [esp + 0x13c]
        eax = 0; // 6e22db: xor eax, eax
        fa = (ebx & 0xff); fb = (ecx & 0xff); fk = 0; // 6e22dd: cmp bl, cl
        m.w8((esp + 0x14 /*loc120*/) >>> 0, 0x0); // 6e22df: mov byte ptr [esp + 0x14], 0
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 103; continue; } // 6e22e4: jge 0x6e260f
        { pc = 58; continue; }
      case 58: // 6e22ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e22ea, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e22ea: mov cl, byte ptr [esp + 0x13c]
        ebx = (ebx & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e22f1: mov bl, byte ptr [esp + 0x14]
        fa = (ebx & 0xff); fb = (ecx & 0xff); fk = 0; // 6e22f5: cmp bl, cl
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 83; continue; } // 6e22f7: jge 0x6e255b
        { pc = 59; continue; }
      case 59: // 6e22fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e22fd, R); }
        fa = eax; fb = 0x2710; fk = 2; // 6e22fd: cmp eax, 0x2710
        if (fa >= fb) { pc = 83; continue; } // 6e2302: jge 0x6e255b
        { pc = 60; continue; }
      case 60: // 6e2308
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2308, R); }
        eax = ((eax + 1) | 0) | 0; // 6e2308: inc eax
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e2309: test cl, cl
        m.w32((esp + 0x50 /*loce4*/) >>> 0, eax); // 6e230b: mov dword ptr [esp + 0x50], eax
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 58; continue; } // 6e230f: jle 0x6e22ea
        { pc = 61; continue; }
      case 61: // 6e2311
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2311, R); }
        ecx = m.s32((esp + 0x5c /*locd8*/) >>> 0); // 6e2311: mov ecx, dword ptr [esp + 0x5c]
        eax = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e2315: mov eax, dword ptr [esp + 0x138]
        edx = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e231c: mov edx, dword ptr [esp + 0x3c]
        m.w32((esp + 0x20 /*loc114*/) >>> 0, ecx); // 6e2320: mov dword ptr [esp + 0x20], ecx
        eax = ((eax - ecx) | 0) | 0; // 6e2324: sub eax, ecx
        ecx = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e2326: mov ecx, dword ptr [esp + 0x48]
        m.w32((esp + 0x28 /*loc10c*/) >>> 0, edx); // 6e232a: mov dword ptr [esp + 0x28], edx
        m.w32((esp + 0x58 /*locdc*/) >>> 0, eax); // 6e232e: mov dword ptr [esp + 0x58], eax
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, ecx); // 6e2332: mov dword ptr [esp + 0x18], ecx
        { pc = 63; continue; } // 6e2336: jmp 0x6e233c
      case 62: // 6e2338
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2338, R); }
        eax = m.s32((esp + 0x58 /*locdc*/) >>> 0); // 6e2338: mov eax, dword ptr [esp + 0x58]
        { pc = 63; continue; }
      case 63: // 6e233c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e233c, R); }
        edx = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e233c: mov edx, dword ptr [esp + 0x28]
        fa = m.u8((edx) >>> 0); fb = 0x0; fk = 0; // 6e2340: cmp byte ptr [edx], 0
        if (fa !== fb) { pc = 81; continue; } // 6e2343: jne 0x6e252b
        { pc = 64; continue; }
      case 64: // 6e2349
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2349, R); }
        ecx = m.s32((esp + 0x20 /*loc114*/) >>> 0); // 6e2349: mov ecx, dword ptr [esp + 0x20]
        m.w8((esp + 0x13 /*loc121*/) >>> 0, 0xff); // 6e234d: mov byte ptr [esp + 0x13], 0xff
        eax = m.s32((ecx + eax) >>> 0); // 6e2352: mov eax, dword ptr [ecx + eax]
        fr = (eax & eax) | 0; fk = 10; // 6e2355: test eax, eax
        m.w32((esp + 0x54 /*loce0*/) >>> 0, eax); // 6e2357: mov dword ptr [esp + 0x54], eax
        if (fr === 0) { pc = 81; continue; } // 6e235b: je 0x6e252b
        { pc = 65; continue; }
      case 65: // 6e2361
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2361, R); }
        eax = m.s32((eax + 0x61) >>> 0); // 6e2361: mov eax, dword ptr [eax + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 6e2364: test eax, eax
        m.w32((esp + 0x40 /*locf4*/) >>> 0, eax); // 6e2366: mov dword ptr [esp + 0x40], eax
        if (fr === 0) { pc = 81; continue; } // 6e236a: je 0x6e252b
        { pc = 66; continue; }
      case 66: // 6e2370
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2370, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e2370: mov al, byte ptr [esp + 0x144]
        m.w8((esp + 0x15 /*loc11f*/) >>> 0, 0x0); // 6e2377: mov byte ptr [esp + 0x15], 0
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e237c: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 81; continue; } // 6e237e: jle 0x6e252b
        { pc = 67; continue; }
      case 67: // 6e2384
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2384, R); }
        edi = m.s32((esp + 0x140 /*arg2*/) >>> 0); // 6e2384: mov edi, dword ptr [esp + 0x140]
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e238b: mov eax, dword ptr [esp + 0x170]
        edx = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2392: mov edx, dword ptr [esp + 0x14c]
        ebx = m.s32((esp + 0x168 /*arg12*/) >>> 0); // 6e2399: mov ebx, dword ptr [esp + 0x168]
        eax = ((eax - edi) | 0) | 0; // 6e23a0: sub eax, edi
        m.w32((esp + 0x2c /*loc108*/) >>> 0, edx); // 6e23a2: mov dword ptr [esp + 0x2c], edx
        esi = ebp; // 6e23a6: mov esi, ebp
        m.w32((esp + 0x24 /*loc110*/) >>> 0, eax); // 6e23a8: mov dword ptr [esp + 0x24], eax
        { pc = 68; continue; }
      case 68: // 6e23ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e23ac, R); }
        ecx = m.s32((esp + 0x24 /*loc110*/) >>> 0); // 6e23ac: mov ecx, dword ptr [esp + 0x24]
        eax = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e23b0: mov eax, dword ptr [esp + 0x34]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e23b4: push eax
        eax = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e23b5: mov eax, dword ptr [esp + 0x170]
        edx = (edx & -65536) | (((m.u16((ecx + edi) >>> 0)) & 0xffff) << 0); // 6e23bc: mov dx, word ptr [ecx + edi]
        ecx = (ecx & -256) | (((m.u8((ebx) >>> 0)) & 0xff) << 0); // 6e23c0: mov cl, byte ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e23c2: push edx
        edx = m.s32((esi + 0x4) >>> 0); // 6e23c3: mov edx, dword ptr [esi + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e23c6: push eax
        eax = m.s32((esi) >>> 0); // 6e23c7: mov eax, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e23c9: push ecx
        ecx = m.s32((esp + 0x16c /*arg9*/) >>> 0); // 6e23ca: mov ecx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e23d1: push edx
        edx = m.s32((esp + 0x16c /*arg8*/) >>> 0); // 6e23d2: mov edx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e23d9: push eax
        eax = m.s32((esp + 0x16c /*arg7*/) >>> 0); // 6e23da: mov eax, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e23e1: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e23e3: push ecx
        ecx = m.s32((esp + 0x170 /*arg6*/) >>> 0); // 6e23e4: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e23eb: push edx
        edx = (edx & -65536) | (((m.u16((edi) >>> 0)) & 0xffff) << 0); // 6e23ec: mov dx, word ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e23ef: push eax
        eax = m.s32((esp + 0x48 /*loc114*/) >>> 0); // 6e23f0: mov eax, dword ptr [esp + 0x48]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e23f4: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e23f5: push edx
        edx = m.s32((esp + 0x70 /*locf4*/) >>> 0); // 6e23f6: mov edx, dword ptr [esp + 0x70]
        ecx = m.s32((eax) >>> 0); // 6e23fa: mov ecx, dword ptr [eax]
        eax = m.s32((esp + 0x84 /*loce0*/) >>> 0); // 6e23fc: mov eax, dword ptr [esp + 0x84]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2403: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2404: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2405: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2406: call 0x6e2f20
        m.w32((esp + 0x74 /*locfc*/) >>> 0, eax); // 6e240b: mov dword ptr [esp + 0x74], eax
        eax = (eax & -256) | (((m.u8((esp + 0x4f /*loc121*/) >>> 0)) & 0xff) << 0); // 6e240f: mov al, byte ptr [esp + 0x4f]
        esp = ((esp + 0x3c) | 0) | 0; // 6e2413: add esp, 0x3c
        fa = (eax & 0xff); fb = 0xff; fk = 0; // 6e2416: cmp al, 0xff
        if (fa === fb) { pc = 70; continue; } // 6e2418: je 0x6e2426
        { pc = 69; continue; }
      case 69: // 6e241a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e241a, R); }
        ecx = m.s32((esp + 0x38 /*locfc*/) >>> 0); // 6e241a: mov ecx, dword ptr [esp + 0x38]
        eax = m.s32((esp + 0x44 /*locf0*/) >>> 0); // 6e241e: mov eax, dword ptr [esp + 0x44]
        fa = ecx; fb = eax; fk = 2; // 6e2422: cmp ecx, eax
        if (fa <= fb) { pc = 73; continue; } // 6e2424: jle 0x6e24a2
        { pc = 70; continue; }
      case 70: // 6e2426
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2426, R); }
        edx = m.s32((esp + 0x2c /*loc108*/) >>> 0); // 6e2426: mov edx, dword ptr [esp + 0x2c]
        eax = m.s32((edx) >>> 0); // 6e242a: mov eax, dword ptr [edx]
        fr = (eax & eax) | 0; fk = 10; // 6e242c: test eax, eax
        if (fr === 0) { pc = 72; continue; } // 6e242e: je 0x6e2492
        { pc = 71; continue; }
      case 71: // 6e2430
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2430, R); }
        ecx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e2430: mov ecx, dword ptr [esp + 0x34]
        edx = m.s32((esp + 0x24 /*loc110*/) >>> 0); // 6e2434: mov edx, dword ptr [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2438: push ecx
        ecx = (ecx & -65536) | (((m.u16((edx + edi) >>> 0)) & 0xffff) << 0); // 6e2439: mov cx, word ptr [edx + edi]
        edx = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e243d: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2444: push ecx
        ecx = (ecx & -256) | (((m.u8((ebx) >>> 0)) & 0xff) << 0); // 6e2445: mov cl, byte ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2447: push edx
        edx = m.s32((esi + 0x4) >>> 0); // 6e2448: mov edx, dword ptr [esi + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e244b: push ecx
        ecx = m.s32((esi) >>> 0); // 6e244c: mov ecx, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e244e: push edx
        edx = m.s32((esp + 0x170 /*arg9*/) >>> 0); // 6e244f: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2456: push ecx
        ecx = m.s32((esp + 0x170 /*arg8*/) >>> 0); // 6e2457: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e245e: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2460: push edx
        edx = m.s32((esp + 0x174 /*arg7*/) >>> 0); // 6e2461: mov edx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2468: push ecx
        ecx = m.s32((esp + 0x174 /*arg6*/) >>> 0); // 6e2469: mov ecx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2470: push edx
        edx = (edx & -65536) | (((m.u16((edi) >>> 0)) & 0xffff) << 0); // 6e2471: mov dx, word ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2474: push ecx
        ecx = m.s32((esp + 0x4c /*loc114*/) >>> 0); // 6e2475: mov ecx, dword ptr [esp + 0x4c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2479: push edx
        edx = m.s32((ecx) >>> 0); // 6e247a: mov edx, dword ptr [ecx]
        ecx = m.s32((eax + 0x61) >>> 0); // 6e247c: mov ecx, dword ptr [eax + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e247f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2480: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2481: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2482: call 0x6e2f20
        ecx = m.s32((esp + 0x74 /*locfc*/) >>> 0); // 6e2487: mov ecx, dword ptr [esp + 0x74]
        esp = ((esp + 0x3c) | 0) | 0; // 6e248b: add esp, 0x3c
        fa = eax; fb = ecx; fk = 2; // 6e248e: cmp eax, ecx
        if (fa >= fb) { pc = 73; continue; } // 6e2490: jge 0x6e24a2
        { pc = 72; continue; }
      case 72: // 6e2492
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2492, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x15 /*loc11f*/) >>> 0)) & 0xff) << 0); // 6e2492: mov dl, byte ptr [esp + 0x15]
        eax = m.s32((esp + 0x38 /*locfc*/) >>> 0); // 6e2496: mov eax, dword ptr [esp + 0x38]
        m.w8((esp + 0x13 /*loc121*/) >>> 0, (edx & 0xff)); // 6e249a: mov byte ptr [esp + 0x13], dl
        m.w32((esp + 0x44 /*locf0*/) >>> 0, eax); // 6e249e: mov dword ptr [esp + 0x44], eax
        { pc = 73; continue; }
      case 73: // 6e24a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e24a2, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x15 /*loc11f*/) >>> 0)) & 0xff) << 0); // 6e24a2: mov al, byte ptr [esp + 0x15]
        edx = m.s32((esp + 0x2c /*loc108*/) >>> 0); // 6e24a6: mov edx, dword ptr [esp + 0x2c]
        ecx = (ecx & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e24aa: mov cl, byte ptr [esp + 0x144]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e24b1: inc al
        ebx = ((ebx + 1) | 0) | 0; // 6e24b3: inc ebx
        esi = ((esi + 0x8) | 0) | 0; // 6e24b4: add esi, 8
        edi = ((edi + 0x2) | 0) | 0; // 6e24b7: add edi, 2
        edx = ((edx + 0x4) | 0) | 0; // 6e24ba: add edx, 4
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e24bd: cmp al, cl
        m.w8((esp + 0x15 /*loc11f*/) >>> 0, (eax & 0xff)); // 6e24bf: mov byte ptr [esp + 0x15], al
        m.w32((esp + 0x2c /*loc108*/) >>> 0, edx); // 6e24c3: mov dword ptr [esp + 0x2c], edx
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 68; continue; } // 6e24c7: jl 0x6e23ac
        { pc = 74; continue; }
      case 74: // 6e24cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e24cd, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e24cd: mov al, byte ptr [esp + 0x13]
        fa = (eax & 0xff); fb = 0xff; fk = 0; // 6e24d1: cmp al, 0xff
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 81; continue; } // 6e24d3: jle 0x6e252b
        { pc = 75; continue; }
      case 75: // 6e24d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e24d5, R); }
        edx = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e24d5: mov edx, dword ptr [esp + 0x14c]
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e24dc: movsx ecx, al
        eax = m.s32((edx + ecx * 4) >>> 0); // 6e24df: mov eax, dword ptr [edx + ecx*4]
        edi = (((edx + ecx * 4) | 0)) | 0; // 6e24e2: lea edi, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 6e24e5: test eax, eax
        if (fr === 0) { pc = 80; continue; } // 6e24e7: je 0x6e2514
        { pc = 76; continue; }
      case 76: // 6e24e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e24e9, R); }
        eax = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e24e9: mov eax, dword ptr [esp + 0x3c]
        ecx = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e24ed: mov ecx, dword ptr [esp + 0x138]
        esi = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e24f4: mov esi, dword ptr [esp + 0x48]
        { pc = 77; continue; }
      case 77: // 6e24f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e24f8, R); }
        edx = m.s32((ecx) >>> 0); // 6e24f8: mov edx, dword ptr [ecx]
        ebx = m.s32((edi) >>> 0); // 6e24fa: mov ebx, dword ptr [edi]
        fa = edx; fb = ebx; fk = 2; // 6e24fc: cmp edx, ebx
        if (fa !== fb) { pc = 79; continue; } // 6e24fe: jne 0x6e250d
        { pc = 78; continue; }
      case 78: // 6e2500
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2500, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2500: mov dl, byte ptr [esp + 0x14]
        m.w8((eax) >>> 0, 0x0); // 6e2504: mov byte ptr [eax], 0
        edx = (edx & -256) | (((((edx & 0xff) - 1) & 0xff) & 0xff) << 0); // 6e2507: dec dl
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (edx & 0xff)); // 6e2509: mov byte ptr [esp + 0x14], dl
        { pc = 79; continue; }
      case 79: // 6e250d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e250d, R); }
        fa = ecx; fb = 0x4; fr = (fa + fb) | 0; fk = 6; ecx = (fr) | 0; // 6e250d: add ecx, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax + 1) | 0; fk = 14; eax = (fr) | 0; // 6e2510: inc eax
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (esi - 1) | 0; fk = 18; esi = (fr) | 0; // 6e2511: dec esi
        if (fr !== 0) { pc = 77; continue; } // 6e2512: jne 0x6e24f8
        { pc = 80; continue; }
      case 80: // 6e2514
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2514, R); }
        eax = m.s32((esp + 0x54 /*loce0*/) >>> 0); // 6e2514: mov eax, dword ptr [esp + 0x54]
        ecx = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e2518: mov ecx, dword ptr [esp + 0x28]
        m.w32((edi) >>> 0, eax); // 6e251c: mov dword ptr [edi], eax
        eax = (eax & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e251e: mov al, byte ptr [esp + 0x14]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2522: inc al
        m.w8((ecx) >>> 0, 0x1); // 6e2524: mov byte ptr [ecx], 1
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (eax & 0xff)); // 6e2527: mov byte ptr [esp + 0x14], al
        { pc = 81; continue; }
      case 81: // 6e252b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e252b, R); }
        edx = m.s32((esp + 0x20 /*loc114*/) >>> 0); // 6e252b: mov edx, dword ptr [esp + 0x20]
        ecx = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e252f: mov ecx, dword ptr [esp + 0x28]
        eax = m.s32((esp + 0x18 /*loc11c*/) >>> 0); // 6e2533: mov eax, dword ptr [esp + 0x18]
        fa = edx; fb = 0x4; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 6e2537: add edx, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx + 1) | 0; fk = 14; ecx = (fr) | 0; // 6e253a: inc ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 6e253b: dec eax
        m.w32((esp + 0x20 /*loc114*/) >>> 0, edx); // 6e253c: mov dword ptr [esp + 0x20], edx
        m.w32((esp + 0x28 /*loc10c*/) >>> 0, ecx); // 6e2540: mov dword ptr [esp + 0x28], ecx
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, eax); // 6e2544: mov dword ptr [esp + 0x18], eax
        if (fr !== 0) { pc = 62; continue; } // 6e2548: jne 0x6e2338
        { pc = 82; continue; }
      case 82: // 6e254e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e254e, R); }
        eax = m.s32((esp + 0x50 /*loce4*/) >>> 0); // 6e254e: mov eax, dword ptr [esp + 0x50]
        edx = m.s32((esp + 0x60 /*locd4*/) >>> 0); // 6e2552: mov edx, dword ptr [esp + 0x60]
        { pc = 58; continue; } // 6e2556: jmp 0x6e22ea
      case 83: // 6e255b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e255b, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e255b: mov al, byte ptr [esp + 0x144]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2562: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 150; break out; } // 6e2564: jle 0x6e2a87
        { pc = 84; continue; }
      case 84: // 6e256a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e256a, R); }
        esi = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e256a: mov esi, dword ptr [esp + 0x14c]
        edi = m.s32((esp + 0x140 /*arg2*/) >>> 0); // 6e2571: mov edi, dword ptr [esp + 0x140]
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, edx); // 6e2578: mov dword ptr [esp + 0x18], edx
        { pc = 85; continue; }
      case 85: // 6e257c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e257c, R); }
        eax = m.s32((esi) >>> 0); // 6e257c: mov eax, dword ptr [esi]
        fr = (eax & eax) | 0; fk = 10; // 6e257e: test eax, eax
        if (fr === 0) { pc = 101; continue; } // 6e2580: je 0x6e25f5
        { pc = 86; continue; }
      case 86: // 6e2582
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2582, R); }
        fr = (m.u8((edi) >>> 0) & 0x1) & 0xff; fk = 8; // 6e2582: test byte ptr [edi], 1
        if (fr === 0) { pc = 94; continue; } // 6e2585: je 0x6e25bc
        { pc = 87; continue; }
      case 87: // 6e2587
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2587, R); }
        edx = m.s32((eax + 0x61) >>> 0); // 6e2587: mov edx, dword ptr [eax + 0x61]
        fa = m.u8((edx + 0xf) >>> 0); fb = 0xa; fk = 0; // 6e258a: cmp byte ptr [edx + 0xf], 0xa
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 101; continue; } // 6e258e: jge 0x6e25f5
        { pc = 88; continue; }
      case 88: // 6e2590
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2590, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e2590: mov al, byte ptr [esp + 0x13c]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2597: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 100; continue; } // 6e2599: jle 0x6e25ef
        { pc = 89; continue; }
      case 89: // 6e259b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e259b, R); }
        ecx = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e259b: mov ecx, dword ptr [esp + 0x3c]
        eax = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e259f: mov eax, dword ptr [esp + 0x138]
        edx = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e25a6: mov edx, dword ptr [esp + 0x48]
        { pc = 90; continue; }
      case 90: // 6e25aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25aa, R); }
        ebx = m.s32((eax) >>> 0); // 6e25aa: mov ebx, dword ptr [eax]
        fa = ebx; fb = m.s32((esi) >>> 0); fk = 2; // 6e25ac: cmp ebx, dword ptr [esi]
        if (fa !== fb) { pc = 92; continue; } // 6e25ae: jne 0x6e25b3
        { pc = 91; continue; }
      case 91: // 6e25b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25b0, R); }
        m.w8((ecx) >>> 0, 0x0); // 6e25b0: mov byte ptr [ecx], 0
        { pc = 92; continue; }
      case 92: // 6e25b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25b3, R); }
        fa = eax; fb = 0x4; fr = (fa + fb) | 0; fk = 6; eax = (fr) | 0; // 6e25b3: add eax, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx + 1) | 0; fk = 14; ecx = (fr) | 0; // 6e25b6: inc ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (edx - 1) | 0; fk = 18; edx = (fr) | 0; // 6e25b7: dec edx
        if (fr !== 0) { pc = 90; continue; } // 6e25b8: jne 0x6e25aa
        { pc = 93; continue; }
      case 93: // 6e25ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25ba, R); }
        { pc = 100; continue; } // 6e25ba: jmp 0x6e25ef
      case 94: // 6e25bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25bc, R); }
        eax = m.s32((eax + 0x61) >>> 0); // 6e25bc: mov eax, dword ptr [eax + 0x61]
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 6e25bf: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 101; continue; } // 6e25c3: jne 0x6e25f5
        { pc = 95; continue; }
      case 95: // 6e25c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25c5, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e25c5: mov al, byte ptr [esp + 0x13c]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e25cc: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 100; continue; } // 6e25ce: jle 0x6e25ef
        { pc = 96; continue; }
      case 96: // 6e25d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25d0, R); }
        ecx = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e25d0: mov ecx, dword ptr [esp + 0x3c]
        eax = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e25d4: mov eax, dword ptr [esp + 0x138]
        edx = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e25db: mov edx, dword ptr [esp + 0x48]
        { pc = 97; continue; }
      case 97: // 6e25df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25df, R); }
        ebx = m.s32((eax) >>> 0); // 6e25df: mov ebx, dword ptr [eax]
        fa = ebx; fb = m.s32((esi) >>> 0); fk = 2; // 6e25e1: cmp ebx, dword ptr [esi]
        if (fa !== fb) { pc = 99; continue; } // 6e25e3: jne 0x6e25e8
        { pc = 98; continue; }
      case 98: // 6e25e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25e5, R); }
        m.w8((ecx) >>> 0, 0x0); // 6e25e5: mov byte ptr [ecx], 0
        { pc = 99; continue; }
      case 99: // 6e25e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25e8, R); }
        fa = eax; fb = 0x4; fr = (fa + fb) | 0; fk = 6; eax = (fr) | 0; // 6e25e8: add eax, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx + 1) | 0; fk = 14; ecx = (fr) | 0; // 6e25eb: inc ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (edx - 1) | 0; fk = 18; edx = (fr) | 0; // 6e25ec: dec edx
        if (fr !== 0) { pc = 97; continue; } // 6e25ed: jne 0x6e25df
        { pc = 100; continue; }
      case 100: // 6e25ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25ef, R); }
        m.w32((esi) >>> 0, 0x0); // 6e25ef: mov dword ptr [esi], 0
        { pc = 101; continue; }
      case 101: // 6e25f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e25f5, R); }
        eax = m.s32((esp + 0x18 /*loc11c*/) >>> 0); // 6e25f5: mov eax, dword ptr [esp + 0x18]
        edi = ((edi + 0x2) | 0) | 0; // 6e25f9: add edi, 2
        fa = esi; fb = 0x4; fr = (fa + fb) | 0; fk = 6; esi = (fr) | 0; // 6e25fc: add esi, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 6e25ff: dec eax
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, eax); // 6e2600: mov dword ptr [esp + 0x18], eax
        if (fr !== 0) { pc = 85; continue; } // 6e2604: jne 0x6e257c
        { pc = 102; continue; }
      case 102: // 6e260a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e260a, R); }
        { pc = 150; break out; } // 6e260a: jmp 0x6e2a87
      case 103: // 6e260f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e260f, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e260f: mov al, byte ptr [esp + 0x144]
        ebx = m.s32((esp + 0x140 /*arg2*/) >>> 0); // 6e2616: mov ebx, dword ptr [esp + 0x140]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e261d: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 117; break out; } // 6e261f: jle 0x6e2789
        { pc = 104; continue; }
      case 104: // 6e2625
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2625, R); }
        eax = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2625: mov eax, dword ptr [esp + 0x14c]
        ecx = m.s32((esp + 0x168 /*arg12*/) >>> 0); // 6e262c: mov ecx, dword ptr [esp + 0x168]
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, eax); // 6e2633: mov dword ptr [esp + 0x18], eax
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2637: mov eax, dword ptr [esp + 0x170]
        eax = ((eax - ebx) | 0) | 0; // 6e263e: sub eax, ebx
        m.w32((esp + 0x2c /*loc108*/) >>> 0, ecx); // 6e2640: mov dword ptr [esp + 0x2c], ecx
        edi = ebp; // 6e2644: mov edi, ebp
        m.w32((esp + 0x24 /*loc110*/) >>> 0, eax); // 6e2646: mov dword ptr [esp + 0x24], eax
        m.w32((esp + 0x38 /*locfc*/) >>> 0, edx); // 6e264a: mov dword ptr [esp + 0x38], edx
        { pc = 105; continue; }
      case 105: // 6e264e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e264e, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e264e: mov al, byte ptr [esp + 0x13c]
        m.w32((esp + 0x20 /*loc114*/) >>> 0, 0x0); // 6e2655: mov dword ptr [esp + 0x20], 0
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e265d: test al, al
        m.w8((esp + 0x14 /*loc120*/) >>> 0, 0x0); // 6e265f: mov byte ptr [esp + 0x14], 0
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 116; break out; } // 6e2664: jle 0x6e275a
        { pc = 106; continue; }
      case 106: // 6e266a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e266a, R); }
        ecx = m.s32((esp + 0x5c /*locd8*/) >>> 0); // 6e266a: mov ecx, dword ptr [esp + 0x5c]
        eax = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e266e: mov eax, dword ptr [esp + 0x138]
        eax = ((eax - ecx) | 0) | 0; // 6e2675: sub eax, ecx
        m.w32((esp + 0x28 /*loc10c*/) >>> 0, ecx); // 6e2677: mov dword ptr [esp + 0x28], ecx
        m.w32((esp + 0x58 /*locdc*/) >>> 0, eax); // 6e267b: mov dword ptr [esp + 0x58], eax
        { pc = 107; continue; }
      case 107: // 6e267f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e267f, R); }
        ecx = m.s32((esp + 0x58 /*locdc*/) >>> 0); // 6e267f: mov ecx, dword ptr [esp + 0x58]
        edx = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e2683: mov edx, dword ptr [esp + 0x28]
        esi = m.s32((edx + ecx) >>> 0); // 6e2687: mov esi, dword ptr [edx + ecx]
        fr = (esi & esi) | 0; fk = 10; // 6e268a: test esi, esi
        if (fr === 0) { pc = 112; break out; } // 6e268c: je 0x6e2712
        { pc = 108; continue; }
      case 108: // 6e2692
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2692, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 6e2692: mov eax, dword ptr [esi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 6e2695: test eax, eax
        if (fr === 0) { pc = 112; break out; } // 6e2697: je 0x6e2712
        { pc = 109; break out; }
      default: throw new Error(`f_6e2000: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2000_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 109: // 6e2699
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2699, R); }
        ecx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e2699: mov ecx, dword ptr [esp + 0x34]
        edx = m.s32((esp + 0x24 /*loc110*/) >>> 0); // 6e269d: mov edx, dword ptr [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26a1: push ecx
        ecx = (ecx & -65536) | (((m.u16((edx + ebx) >>> 0)) & 0xffff) << 0); // 6e26a2: mov cx, word ptr [edx + ebx]
        edx = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e26a6: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26ad: push ecx
        ecx = m.s32((esp + 0x34 /*loc108*/) >>> 0); // 6e26ae: mov ecx, dword ptr [esp + 0x34]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e26b2: push edx
        edx = (edx & -256) | (((m.u8((ecx) >>> 0)) & 0xff) << 0); // 6e26b3: mov dl, byte ptr [ecx]
        ecx = m.s32((edi + 0x4) >>> 0); // 6e26b5: mov ecx, dword ptr [edi + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e26b8: push edx
        edx = m.s32((edi) >>> 0); // 6e26b9: mov edx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26bb: push ecx
        ecx = m.s32((esp + 0x170 /*arg9*/) >>> 0); // 6e26bc: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e26c3: push edx
        edx = m.s32((esp + 0x170 /*arg8*/) >>> 0); // 6e26c4: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e26cb: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26cd: push ecx
        ecx = m.s32((esp + 0x174 /*arg7*/) >>> 0); // 6e26ce: mov ecx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e26d5: push edx
        edx = m.s32((esp + 0x174 /*arg6*/) >>> 0); // 6e26d6: mov edx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26dd: push ecx
        ecx = (ecx & -65536) | (((m.u16((ebx) >>> 0)) & 0xffff) << 0); // 6e26de: mov cx, word ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e26e1: push edx
        edx = m.s32((esp + 0x54 /*loc10c*/) >>> 0); // 6e26e2: mov edx, dword ptr [esp + 0x54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26e6: push ecx
        ecx = m.s32((edx) >>> 0); // 6e26e7: mov ecx, dword ptr [edx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e26e9: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e26ea: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e26eb: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e26ec: call 0x6e2f20
        ecx = m.s32((esp + 0x5c /*loc114*/) >>> 0); // 6e26f1: mov ecx, dword ptr [esp + 0x5c]
        esp = ((esp + 0x3c) | 0) | 0; // 6e26f5: add esp, 0x3c
        fr = (ecx & ecx) | 0; fk = 10; // 6e26f8: test ecx, ecx
        if (fr === 0) { pc = 111; continue; } // 6e26fa: je 0x6e2702
        { pc = 110; continue; }
      case 110: // 6e26fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e26fc, R); }
        fa = eax; fb = m.s32((esp + 0x44 /*locf0*/) >>> 0); fk = 2; // 6e26fc: cmp eax, dword ptr [esp + 0x44]
        if (fa <= fb) { pc = 112; continue; } // 6e2700: jle 0x6e2712
        { pc = 111; continue; }
      case 111: // 6e2702
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2702, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2702: mov dl, byte ptr [esp + 0x14]
        m.w32((esp + 0x20 /*loc114*/) >>> 0, esi); // 6e2706: mov dword ptr [esp + 0x20], esi
        m.w32((esp + 0x44 /*locf0*/) >>> 0, eax); // 6e270a: mov dword ptr [esp + 0x44], eax
        m.w8((esp + 0x17 /*loc11d*/) >>> 0, (edx & 0xff)); // 6e270e: mov byte ptr [esp + 0x17], dl
        { pc = 112; continue; }
      case 112: // 6e2712
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2712, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2712: mov al, byte ptr [esp + 0x14]
        edx = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e2716: mov edx, dword ptr [esp + 0x28]
        ecx = (ecx & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e271a: mov cl, byte ptr [esp + 0x13c]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2721: inc al
        edx = ((edx + 0x4) | 0) | 0; // 6e2723: add edx, 4
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e2726: cmp al, cl
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (eax & 0xff)); // 6e2728: mov byte ptr [esp + 0x14], al
        m.w32((esp + 0x28 /*loc10c*/) >>> 0, edx); // 6e272c: mov dword ptr [esp + 0x28], edx
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 107; break out; } // 6e2730: jl 0x6e267f
        { pc = 113; continue; }
      case 113: // 6e2736
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2736, R); }
        eax = m.s32((esp + 0x20 /*loc114*/) >>> 0); // 6e2736: mov eax, dword ptr [esp + 0x20]
        fr = (eax & eax) | 0; fk = 10; // 6e273a: test eax, eax
        if (fr === 0) { pc = 116; continue; } // 6e273c: je 0x6e275a
        { pc = 114; continue; }
      case 114: // 6e273e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e273e, R); }
        eax = (((m.u8((esp + 0x17 /*loc11d*/) >>> 0)) << 24 >> 24)) | 0; // 6e273e: movsx eax, byte ptr [esp + 0x17]
        ecx = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e2743: mov ecx, dword ptr [esp + 0x3c]
        eax = ((eax + ecx) | 0) | 0; // 6e2747: add eax, ecx
        edx = (edx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 6e2749: mov dl, byte ptr [eax]
        edx = (edx & -256) | (((((edx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e274b: inc dl
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 6e274d: mov cl, dl
        m.w8((eax) >>> 0, (edx & 0xff)); // 6e274f: mov byte ptr [eax], dl
        fa = (ecx & 0xff); fb = 0x1; fk = 0; // 6e2751: cmp cl, 1
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 116; continue; } // 6e2754: jle 0x6e275a
        { pc = 115; continue; }
      case 115: // 6e2756
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2756, R); }
        m.w8((esp + 0x13 /*loc121*/) >>> 0, (m.u8((esp + 0x13 /*loc121*/) >>> 0) + 1) & 0xff); // 6e2756: inc byte ptr [esp + 0x13]
        { pc = 116; continue; }
      case 116: // 6e275a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e275a, R); }
        eax = m.s32((esp + 0x18 /*loc11c*/) >>> 0); // 6e275a: mov eax, dword ptr [esp + 0x18]
        edx = m.s32((esp + 0x20 /*loc114*/) >>> 0); // 6e275e: mov edx, dword ptr [esp + 0x20]
        ecx = m.s32((esp + 0x2c /*loc108*/) >>> 0); // 6e2762: mov ecx, dword ptr [esp + 0x2c]
        edi = ((edi + 0x8) | 0) | 0; // 6e2766: add edi, 8
        m.w32((eax) >>> 0, edx); // 6e2769: mov dword ptr [eax], edx
        eax = ((eax + 0x4) | 0) | 0; // 6e276b: add eax, 4
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, eax); // 6e276e: mov dword ptr [esp + 0x18], eax
        eax = m.s32((esp + 0x38 /*locfc*/) >>> 0); // 6e2772: mov eax, dword ptr [esp + 0x38]
        ecx = ((ecx + 1) | 0) | 0; // 6e2776: inc ecx
        fa = ebx; fb = 0x2; fr = (fa + fb) | 0; fk = 6; ebx = (fr) | 0; // 6e2777: add ebx, 2
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 6e277a: dec eax
        m.w32((esp + 0x2c /*loc108*/) >>> 0, ecx); // 6e277b: mov dword ptr [esp + 0x2c], ecx
        m.w32((esp + 0x38 /*locfc*/) >>> 0, eax); // 6e277f: mov dword ptr [esp + 0x38], eax
        if (fr !== 0) { pc = 105; break out; } // 6e2783: jne 0x6e264e
        { pc = 117; continue; }
      case 117: // 6e2789
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2789, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e2789: mov cl, byte ptr [esp + 0x13]
        eax = 0; // 6e278d: xor eax, eax
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e278f: test cl, cl
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 150; continue; } // 6e2791: jle 0x6e2a87
        { pc = 118; continue; }
      case 118: // 6e2797
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2797, R); }
        fa = eax; fb = 0x2710; fk = 2; // 6e2797: cmp eax, 0x2710
        if (fa >= fb) { pc = 150; continue; } // 6e279c: jge 0x6e2a87
        { pc = 119; continue; }
      case 119: // 6e27a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e27a2, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e27a2: mov cl, byte ptr [esp + 0x13c]
        eax = ((eax + 1) | 0) | 0; // 6e27a9: inc eax
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e27aa: test cl, cl
        m.w8((esp + 0x17 /*loc11d*/) >>> 0, 0xff); // 6e27ac: mov byte ptr [esp + 0x17], 0xff
        m.w8((esp + 0x33 /*loc101*/) >>> 0, 0xff); // 6e27b1: mov byte ptr [esp + 0x33], 0xff
        m.w32((esp + 0x50 /*loce4*/) >>> 0, eax); // 6e27b6: mov dword ptr [esp + 0x50], eax
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 149; continue; } // 6e27ba: jle 0x6e2a7b
        { pc = 120; continue; }
      case 120: // 6e27c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e27c0, R); }
        eax = m.s32((esp + 0x5c /*locd8*/) >>> 0); // 6e27c0: mov eax, dword ptr [esp + 0x5c]
        edx = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e27c4: mov edx, dword ptr [esp + 0x138]
        ecx = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e27cb: mov ecx, dword ptr [esp + 0x3c]
        m.w32((esp + 0x24 /*loc110*/) >>> 0, eax); // 6e27cf: mov dword ptr [esp + 0x24], eax
        edx = ((edx - eax) | 0) | 0; // 6e27d3: sub edx, eax
        eax = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e27d5: mov eax, dword ptr [esp + 0x48]
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, ecx); // 6e27d9: mov dword ptr [esp + 0x18], ecx
        m.w32((esp + 0x58 /*locdc*/) >>> 0, edx); // 6e27dd: mov dword ptr [esp + 0x58], edx
        m.w32((esp + 0x40 /*locf4*/) >>> 0, eax); // 6e27e1: mov dword ptr [esp + 0x40], eax
        { pc = 122; continue; } // 6e27e5: jmp 0x6e27eb
      case 121: // 6e27e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e27e7, R); }
        edx = m.s32((esp + 0x58 /*locdc*/) >>> 0); // 6e27e7: mov edx, dword ptr [esp + 0x58]
        { pc = 122; continue; }
      case 122: // 6e27eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e27eb, R); }
        eax = m.s32((esp + 0x24 /*loc110*/) >>> 0); // 6e27eb: mov eax, dword ptr [esp + 0x24]
        m.w32((esp + 0x28 /*loc10c*/) >>> 0, 0x0); // 6e27ef: mov dword ptr [esp + 0x28], 0
        m.w8((esp + 0x15 /*loc11f*/) >>> 0, 0x0); // 6e27f7: mov byte ptr [esp + 0x15], 0
        eax = m.s32((edx + eax) >>> 0); // 6e27fc: mov eax, dword ptr [edx + eax]
        edx = (edx & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e27ff: mov dl, byte ptr [esp + 0x144]
        fr = ((edx & 0xff) & (edx & 0xff)) & 0xff; fk = 8; // 6e2806: test dl, dl
        m.w32((esp + 0x54 /*loce0*/) >>> 0, eax); // 6e2808: mov dword ptr [esp + 0x54], eax
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 147; continue; } // 6e280c: jle 0x6e2a58
        { pc = 123; continue; }
      case 123: // 6e2812
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2812, R); }
        { pc = 125; continue; } // 6e2812: jmp 0x6e281c
      case 124: // 6e2814
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2814, R); }
        eax = m.s32((esp + 0x54 /*loce0*/) >>> 0); // 6e2814: mov eax, dword ptr [esp + 0x54]
        ecx = m.s32((esp + 0x18 /*loc11c*/) >>> 0); // 6e2818: mov ecx, dword ptr [esp + 0x18]
        { pc = 125; continue; }
      case 125: // 6e281c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e281c, R); }
        fr = (eax & eax) | 0; fk = 10; // 6e281c: test eax, eax
        if (fr === 0) { pc = 143; continue; } // 6e281e: je 0x6e2a17
        { pc = 126; continue; }
      case 126: // 6e2824
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2824, R); }
        fa = m.u8((ecx) >>> 0); fb = 0x1; fk = 0; // 6e2824: cmp byte ptr [ecx], 1
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 143; continue; } // 6e2827: jle 0x6e2a17
        { pc = 127; continue; }
      case 127: // 6e282d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e282d, R); }
        esi = (((m.u8((esp + 0x15 /*loc11f*/) >>> 0)) << 24 >> 24)) | 0; // 6e282d: movsx esi, byte ptr [esp + 0x15]
        ecx = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2832: mov ecx, dword ptr [esp + 0x14c]
        fa = eax; fb = m.s32((ecx + esi * 4) >>> 0); fk = 2; // 6e2839: cmp eax, dword ptr [ecx + esi*4]
        if (fa !== fb) { pc = 141; continue; } // 6e283c: jne 0x6e29fa
        { pc = 128; continue; }
      case 128: // 6e2842
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2842, R); }
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2842: mov eax, dword ptr [esp + 0x170]
        edx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e2849: mov edx, dword ptr [esp + 0x34]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e284d: push edx
        edx = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e284e: mov edx, dword ptr [esp + 0x170]
        ecx = (ecx & -65536) | (((m.u16((eax + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2855: mov cx, word ptr [eax + esi*2]
        eax = m.s32((esp + 0x16c /*arg12*/) >>> 0); // 6e2859: mov eax, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2860: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2861: push edx
        ecx = (ecx & -256) | (((m.u8((esi + eax) >>> 0)) & 0xff) << 0); // 6e2862: mov cl, byte ptr [esi + eax]
        edx = m.s32((ebp + esi * 8 + 0x4) >>> 0); // 6e2865: mov edx, dword ptr [ebp + esi*8 + 4]
        eax = m.s32((ebp + esi * 8) >>> 0); // 6e2869: mov eax, dword ptr [ebp + esi*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e286d: push ecx
        ecx = m.s32((esp + 0x16c /*arg9*/) >>> 0); // 6e286e: mov ecx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2875: push edx
        edx = m.s32((esp + 0x16c /*arg8*/) >>> 0); // 6e2876: mov edx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e287d: push eax
        eax = m.s32((esp + 0x16c /*arg7*/) >>> 0); // 6e287e: mov eax, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e2885: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2887: push ecx
        ecx = m.s32((esp + 0x170 /*arg6*/) >>> 0); // 6e2888: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e288f: push edx
        edx = m.s32((esp + 0x164 /*arg2*/) >>> 0); // 6e2890: mov edx, dword ptr [esp + 0x164]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2897: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2898: push ecx
        eax = (eax & -65536) | (((m.u16((edx + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2899: mov ax, word ptr [edx + esi*2]
        ecx = m.s32((esp + 0x50 /*loc110*/) >>> 0); // 6e289d: mov ecx, dword ptr [esp + 0x50]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e28a1: push eax
        eax = m.s32((esp + 0x84 /*loce0*/) >>> 0); // 6e28a2: mov eax, dword ptr [esp + 0x84]
        edx = m.s32((ecx) >>> 0); // 6e28a9: mov edx, dword ptr [ecx]
        ecx = m.s32((eax + 0x61) >>> 0); // 6e28ab: mov ecx, dword ptr [eax + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e28ae: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e28af: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e28b0: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e28b1: call 0x6e2f20
        edx = m.s32((esp + 0x78 /*locf8*/) >>> 0); // 6e28b6: mov edx, dword ptr [esp + 0x78]
        ebx = m.s32((esp + 0x98 /*locd8*/) >>> 0); // 6e28ba: mov ebx, dword ptr [esp + 0x98]
        esp = ((esp + 0x3c) | 0) | 0; // 6e28c1: add esp, 0x3c
        m.w32((esp + 0x38 /*locfc*/) >>> 0, eax); // 6e28c4: mov dword ptr [esp + 0x38], eax
        eax = 0; // 6e28c8: xor eax, eax
        m.w32((esp + 0x2c /*loc108*/) >>> 0, edx); // 6e28ca: mov dword ptr [esp + 0x2c], edx
        m.w32((esp + 0x20 /*loc114*/) >>> 0, eax); // 6e28ce: mov dword ptr [esp + 0x20], eax
        m.w32((esp + 0x44 /*locf0*/) >>> 0, eax); // 6e28d2: mov dword ptr [esp + 0x44], eax
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (eax & 0xff)); // 6e28d6: mov byte ptr [esp + 0x14], al
        { pc = 129; continue; }
      case 129: // 6e28da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e28da, R); }
        eax = m.s32((esp + 0x58 /*locdc*/) >>> 0); // 6e28da: mov eax, dword ptr [esp + 0x58]
        edi = m.s32((eax + ebx) >>> 0); // 6e28de: mov edi, dword ptr [eax + ebx]
        fr = (edi & edi) | 0; fk = 10; // 6e28e1: test edi, edi
        if (fr === 0) { pc = 137; continue; } // 6e28e3: je 0x6e2994
        { pc = 130; continue; }
      case 130: // 6e28e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e28e9, R); }
        eax = m.s32((edi + 0x61) >>> 0); // 6e28e9: mov eax, dword ptr [edi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 6e28ec: test eax, eax
        if (fr === 0) { pc = 137; continue; } // 6e28ee: je 0x6e2994
        { pc = 131; continue; }
      case 131: // 6e28f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e28f4, R); }
        fa = edi; fb = m.s32((esp + 0x54 /*loce0*/) >>> 0); fk = 2; // 6e28f4: cmp edi, dword ptr [esp + 0x54]
        if (fa === fb) { pc = 137; continue; } // 6e28f8: je 0x6e2994
        { pc = 132; continue; }
      case 132: // 6e28fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e28fe, R); }
        ecx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e28fe: mov ecx, dword ptr [esp + 0x34]
        edx = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2902: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2909: push ecx
        ecx = (ecx & -65536) | (((m.u16((edx + esi * 2) >>> 0)) & 0xffff) << 0); // 6e290a: mov cx, word ptr [edx + esi*2]
        edx = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e290e: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2915: push ecx
        ecx = m.s32((esp + 0x170 /*arg12*/) >>> 0); // 6e2916: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e291d: push edx
        edx = (edx & -256) | (((m.u8((esi + ecx) >>> 0)) & 0xff) << 0); // 6e291e: mov dl, byte ptr [esi + ecx]
        ecx = m.s32((ebp + esi * 8 + 0x4) >>> 0); // 6e2921: mov ecx, dword ptr [ebp + esi*8 + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2925: push edx
        edx = m.s32((ebp + esi * 8) >>> 0); // 6e2926: mov edx, dword ptr [ebp + esi*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e292a: push ecx
        ecx = m.s32((esp + 0x170 /*arg9*/) >>> 0); // 6e292b: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2932: push edx
        edx = m.s32((esp + 0x170 /*arg8*/) >>> 0); // 6e2933: mov edx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e293a: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e293c: push ecx
        ecx = m.s32((esp + 0x174 /*arg7*/) >>> 0); // 6e293d: mov ecx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2944: push edx
        edx = m.s32((esp + 0x174 /*arg6*/) >>> 0); // 6e2945: mov edx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e294c: push ecx
        ecx = m.s32((esp + 0x168 /*arg2*/) >>> 0); // 6e294d: mov ecx, dword ptr [esp + 0x168]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2954: push edx
        edx = (edx & -65536) | (((m.u16((ecx + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2955: mov dx, word ptr [ecx + esi*2]
        ecx = m.s32((ebx) >>> 0); // 6e2959: mov ecx, dword ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e295b: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e295c: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e295d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e295e: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e295f: call 0x6e2f20
        ecx = m.s32((esp + 0x5c /*loc114*/) >>> 0); // 6e2964: mov ecx, dword ptr [esp + 0x5c]
        esp = ((esp + 0x3c) | 0) | 0; // 6e2968: add esp, 0x3c
        fr = (ecx & ecx) | 0; fk = 10; // 6e296b: test ecx, ecx
        if (fr === 0) { pc = 134; continue; } // 6e296d: je 0x6e2975
        { pc = 133; continue; }
      case 133: // 6e296f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e296f, R); }
        fa = eax; fb = m.s32((esp + 0x44 /*locf0*/) >>> 0); fk = 2; // 6e296f: cmp eax, dword ptr [esp + 0x44]
        if (fa <= fb) { pc = 137; continue; } // 6e2973: jle 0x6e2994
        { pc = 134; continue; }
      case 134: // 6e2975
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2975, R); }
        fa = eax; fb = m.s32((esp + 0x38 /*locfc*/) >>> 0); fk = 2; // 6e2975: cmp eax, dword ptr [esp + 0x38]
        if (fa < fb) { pc = 136; continue; } // 6e2979: jl 0x6e2984
        { pc = 135; continue; }
      case 135: // 6e297b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e297b, R); }
        edx = m.s32((esp + 0x2c /*loc108*/) >>> 0); // 6e297b: mov edx, dword ptr [esp + 0x2c]
        fa = m.u8((edx) >>> 0); fb = 0x0; fk = 0; // 6e297f: cmp byte ptr [edx], 0
        if (fa !== fb) { pc = 137; continue; } // 6e2982: jne 0x6e2994
        { pc = 136; continue; }
      case 136: // 6e2984
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2984, R); }
        m.w32((esp + 0x44 /*locf0*/) >>> 0, eax); // 6e2984: mov dword ptr [esp + 0x44], eax
        eax = (eax & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2988: mov al, byte ptr [esp + 0x14]
        m.w32((esp + 0x20 /*loc114*/) >>> 0, edi); // 6e298c: mov dword ptr [esp + 0x20], edi
        m.w8((esp + 0x4f /*loce5*/) >>> 0, (eax & 0xff)); // 6e2990: mov byte ptr [esp + 0x4f], al
        { pc = 137; continue; }
      case 137: // 6e2994
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2994, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2994: mov al, byte ptr [esp + 0x14]
        edx = m.s32((esp + 0x2c /*loc108*/) >>> 0); // 6e2998: mov edx, dword ptr [esp + 0x2c]
        ecx = (ecx & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e299c: mov cl, byte ptr [esp + 0x13c]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e29a3: inc al
        ebx = ((ebx + 0x4) | 0) | 0; // 6e29a5: add ebx, 4
        edx = ((edx + 1) | 0) | 0; // 6e29a8: inc edx
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e29a9: cmp al, cl
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (eax & 0xff)); // 6e29ab: mov byte ptr [esp + 0x14], al
        m.w32((esp + 0x2c /*loc108*/) >>> 0, edx); // 6e29af: mov dword ptr [esp + 0x2c], edx
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 129; continue; } // 6e29b3: jl 0x6e28da
        { pc = 138; continue; }
      case 138: // 6e29b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e29b9, R); }
        eax = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e29b9: mov eax, dword ptr [esp + 0x28]
        fr = (eax & eax) | 0; fk = 10; // 6e29bd: test eax, eax
        eax = m.s32((esp + 0x38 /*locfc*/) >>> 0); // 6e29bf: mov eax, dword ptr [esp + 0x38]
        if (fr === 0) { pc = 140; continue; } // 6e29c3: je 0x6e29d5
        { pc = 139; continue; }
      case 139: // 6e29c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e29c5, R); }
        esi = m.s32((esp + 0x44 /*locf0*/) >>> 0); // 6e29c5: mov esi, dword ptr [esp + 0x44]
        edx = m.s32((esp + 0x64 /*locd0*/) >>> 0); // 6e29c9: mov edx, dword ptr [esp + 0x64]
        ecx = eax; // 6e29cd: mov ecx, eax
        ecx = ((ecx - esi) | 0) | 0; // 6e29cf: sub ecx, esi
        fa = ecx; fb = edx; fk = 2; // 6e29d1: cmp ecx, edx
        if (fa >= fb) { pc = 141; continue; } // 6e29d3: jge 0x6e29fa
        { pc = 140; continue; }
      case 140: // 6e29d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e29d5, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x15 /*loc11f*/) >>> 0)) & 0xff) << 0); // 6e29d5: mov cl, byte ptr [esp + 0x15]
        edx = m.s32((esp + 0x20 /*loc114*/) >>> 0); // 6e29d9: mov edx, dword ptr [esp + 0x20]
        m.w8((esp + 0x17 /*loc11d*/) >>> 0, (ecx & 0xff)); // 6e29dd: mov byte ptr [esp + 0x17], cl
        ecx = m.s32((esp + 0x44 /*locf0*/) >>> 0); // 6e29e1: mov ecx, dword ptr [esp + 0x44]
        eax = ((eax - ecx) | 0) | 0; // 6e29e5: sub eax, ecx
        m.w32((esp + 0x28 /*loc10c*/) >>> 0, edx); // 6e29e7: mov dword ptr [esp + 0x28], edx
        edx = (edx & -256) | (((m.u8((esp + 0x4f /*loce5*/) >>> 0)) & 0xff) << 0); // 6e29eb: mov dl, byte ptr [esp + 0x4f]
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e29ef: movsx eax, ax
        m.w8((esp + 0x33 /*loc101*/) >>> 0, (edx & 0xff)); // 6e29f2: mov byte ptr [esp + 0x33], dl
        m.w32((esp + 0x64 /*locd0*/) >>> 0, eax); // 6e29f6: mov dword ptr [esp + 0x64], eax
        { pc = 141; continue; }
      case 141: // 6e29fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e29fa, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x15 /*loc11f*/) >>> 0)) & 0xff) << 0); // 6e29fa: mov al, byte ptr [esp + 0x15]
        ecx = (ecx & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e29fe: mov cl, byte ptr [esp + 0x144]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2a05: inc al
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e2a07: cmp al, cl
        m.w8((esp + 0x15 /*loc11f*/) >>> 0, (eax & 0xff)); // 6e2a09: mov byte ptr [esp + 0x15], al
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 124; continue; } // 6e2a0d: jl 0x6e2814
        { pc = 142; continue; }
      case 142: // 6e2a13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a13, R); }
        ecx = m.s32((esp + 0x18 /*loc11c*/) >>> 0); // 6e2a13: mov ecx, dword ptr [esp + 0x18]
        { pc = 143; continue; }
      case 143: // 6e2a17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a17, R); }
        edx = m.s32((esp + 0x28 /*loc10c*/) >>> 0); // 6e2a17: mov edx, dword ptr [esp + 0x28]
        fr = (edx & edx) | 0; fk = 10; // 6e2a1b: test edx, edx
        if (fr === 0) { pc = 147; continue; } // 6e2a1d: je 0x6e2a58
        { pc = 144; continue; }
      case 144: // 6e2a1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a1f, R); }
        eax = (((m.u8((esp + 0x33 /*loc101*/) >>> 0)) << 24 >> 24)) | 0; // 6e2a1f: movsx eax, byte ptr [esp + 0x33]
        esi = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e2a24: mov esi, dword ptr [esp + 0x3c]
        eax = ((eax + esi) | 0) | 0; // 6e2a28: add eax, esi
        ebx = (ebx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 6e2a2a: mov bl, byte ptr [eax]
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2a2c: inc bl
        fa = (ebx & 0xff); fb = 0x1; fk = 0; // 6e2a2e: cmp bl, 1
        m.w8((eax) >>> 0, (ebx & 0xff)); // 6e2a31: mov byte ptr [eax], bl
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 146; continue; } // 6e2a33: jle 0x6e2a39
        { pc = 145; continue; }
      case 145: // 6e2a35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a35, R); }
        m.w8((esp + 0x13 /*loc121*/) >>> 0, (m.u8((esp + 0x13 /*loc121*/) >>> 0) + 1) & 0xff); // 6e2a35: inc byte ptr [esp + 0x13]
        { pc = 146; continue; }
      case 146: // 6e2a39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a39, R); }
        eax = (((m.u8((esp + 0x17 /*loc11d*/) >>> 0)) << 24 >> 24)) | 0; // 6e2a39: movsx eax, byte ptr [esp + 0x17]
        esi = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2a3e: mov esi, dword ptr [esp + 0x14c]
        m.w32((esi + eax * 4) >>> 0, edx); // 6e2a45: mov dword ptr [esi + eax*4], edx
        edx = (edx & -256) | (((m.u8((ecx) >>> 0)) & 0xff) << 0); // 6e2a48: mov dl, byte ptr [ecx]
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e2a4a: mov al, byte ptr [esp + 0x13]
        edx = (edx & -256) | (((((edx & 0xff) - 1) & 0xff) & 0xff) << 0); // 6e2a4e: dec dl
        eax = (eax & -256) | (((((eax & 0xff) - 1) & 0xff) & 0xff) << 0); // 6e2a50: dec al
        m.w8((ecx) >>> 0, (edx & 0xff)); // 6e2a52: mov byte ptr [ecx], dl
        m.w8((esp + 0x13 /*loc121*/) >>> 0, (eax & 0xff)); // 6e2a54: mov byte ptr [esp + 0x13], al
        { pc = 147; continue; }
      case 147: // 6e2a58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a58, R); }
        esi = m.s32((esp + 0x24 /*loc110*/) >>> 0); // 6e2a58: mov esi, dword ptr [esp + 0x24]
        eax = m.s32((esp + 0x40 /*locf4*/) >>> 0); // 6e2a5c: mov eax, dword ptr [esp + 0x40]
        fa = esi; fb = 0x4; fr = (fa + fb) | 0; fk = 6; esi = (fr) | 0; // 6e2a60: add esi, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx + 1) | 0; fk = 14; ecx = (fr) | 0; // 6e2a63: inc ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 6e2a64: dec eax
        m.w32((esp + 0x24 /*loc110*/) >>> 0, esi); // 6e2a65: mov dword ptr [esp + 0x24], esi
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, ecx); // 6e2a69: mov dword ptr [esp + 0x18], ecx
        m.w32((esp + 0x40 /*locf4*/) >>> 0, eax); // 6e2a6d: mov dword ptr [esp + 0x40], eax
        if (fr !== 0) { pc = 121; continue; } // 6e2a71: jne 0x6e27e7
        { pc = 148; continue; }
      case 148: // 6e2a77
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a77, R); }
        eax = m.s32((esp + 0x50 /*loce4*/) >>> 0); // 6e2a77: mov eax, dword ptr [esp + 0x50]
        { pc = 149; continue; }
      case 149: // 6e2a7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a7b, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e2a7b: mov cl, byte ptr [esp + 0x13]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e2a7f: test cl, cl
        if ((fr !== 0 && !(((fr) & 0x80) !== 0))) { pc = 118; continue; } // 6e2a81: jg 0x6e2797
        { pc = 150; continue; }
      case 150: // 6e2a87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a87, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x148 /*arg4*/) >>> 0)) & 0xff) << 0); // 6e2a87: mov al, byte ptr [esp + 0x148]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2a8e: test al, al
        if (fr === 0) { pc = 158; continue; } // 6e2a90: je 0x6e2b58
        { pc = 151; continue; }
      case 151: // 6e2a96
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2a96, R); }
        ecx = 0x32; // 6e2a96: mov ecx, 0x32
        eax = 0; // 6e2a9b: xor eax, eax
        edi = (((esp + 0x6c) | 0)) | 0; // 6e2a9d: lea edi, [esp + 0x6c]
        edx = (edx & -256) | (((0) & 0xff) << 0); // 6e2aa1: xor dl, dl
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep stosd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 6e2aa3: rep stosd dword ptr es:[edi], eax
        eax = (eax & -256) | (((m.u8((esp + 0x13c /*arg1*/) >>> 0)) & 0xff) << 0); // 6e2aa5: mov al, byte ptr [esp + 0x13c]
        m.w8((esp + 0x40 /*locf4*/) >>> 0, (edx & 0xff)); // 6e2aac: mov byte ptr [esp + 0x40], dl
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2ab0: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 157; continue; } // 6e2ab2: jle 0x6e2ade
        { pc = 152; continue; }
      case 152: // 6e2ab4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ab4, R); }
        eax = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e2ab4: mov eax, dword ptr [esp + 0x3c]
        ecx = m.s32((esp + 0x138 /*arg0*/) >>> 0); // 6e2ab8: mov ecx, dword ptr [esp + 0x138]
        esi = m.s32((esp + 0x48 /*locec*/) >>> 0); // 6e2abf: mov esi, dword ptr [esp + 0x48]
        { pc = 153; continue; }
      case 153: // 6e2ac3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ac3, R); }
        fa = m.u8((eax) >>> 0); fb = 0x0; fk = 0; // 6e2ac3: cmp byte ptr [eax], 0
        if (fa !== fb) { pc = 155; continue; } // 6e2ac6: jne 0x6e2ad3
        { pc = 154; continue; }
      case 154: // 6e2ac8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ac8, R); }
        ebx = m.s32((ecx) >>> 0); // 6e2ac8: mov ebx, dword ptr [ecx]
        edi = ((((edx & 0xff)) << 24 >> 24)) | 0; // 6e2aca: movsx edi, dl
        edx = (edx & -256) | (((((edx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2acd: inc dl
        m.w32((esp + edi * 4 + 0x6c) >>> 0, ebx); // 6e2acf: mov dword ptr [esp + edi*4 + 0x6c], ebx
        { pc = 155; continue; }
      case 155: // 6e2ad3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ad3, R); }
        eax = ((eax + 1) | 0) | 0; // 6e2ad3: inc eax
        fa = ecx; fb = 0x4; fr = (fa + fb) | 0; fk = 6; ecx = (fr) | 0; // 6e2ad4: add ecx, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (esi - 1) | 0; fk = 18; esi = (fr) | 0; // 6e2ad7: dec esi
        if (fr !== 0) { pc = 153; continue; } // 6e2ad8: jne 0x6e2ac3
        { pc = 156; continue; }
      case 156: // 6e2ada
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ada, R); }
        m.w8((esp + 0x40 /*locf4*/) >>> 0, (edx & 0xff)); // 6e2ada: mov byte ptr [esp + 0x40], dl
        { pc = 157; continue; }
      case 157: // 6e2ade
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ade, R); }
        eax = m.s32((esp + 0x60 /*locd4*/) >>> 0); // 6e2ade: mov eax, dword ptr [esp + 0x60]
        ecx = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2ae2: mov ecx, dword ptr [esp + 0x170]
        edx = (((ecx + eax * 2) | 0)) | 0; // 6e2ae9: lea edx, [ecx + eax*2]
        ecx = m.s32((esp + 0x16c /*arg13*/) >>> 0); // 6e2aec: mov ecx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2af3: push edx
        edx = m.s32((esp + 0x16c /*arg12*/) >>> 0); // 6e2af4: mov edx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2afb: push ecx
        ecx = m.s32((esp + 0x164 /*arg9*/) >>> 0); // 6e2afc: mov ecx, dword ptr [esp + 0x164]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2b03: push edx
        edx = m.s32((esp + 0x164 /*arg8*/) >>> 0); // 6e2b04: mov edx, dword ptr [esp + 0x164]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e2b0b: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 6e2b0c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2b0e: push ecx
        ecx = m.s32((esp + 0x16c /*arg7*/) >>> 0); // 6e2b0f: mov ecx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2b16: push edx
        edx = m.s32((esp + 0x16c /*arg6*/) >>> 0); // 6e2b17: mov edx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2b1e: push ecx
        ecx = m.s32((esp + 0x16c /*arg5*/) >>> 0); // 6e2b1f: mov ecx, dword ptr [esp + 0x16c]
        edx = (edx & -65281) | ((((((edx >>> 8) & 0xff) | 0x2) & 0xff) & 0xff) << 8); // 6e2b26: or dh, 2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2b29: push edx
        edx = (((ecx + eax * 4) | 0)) | 0; // 6e2b2a: lea edx, [ecx + eax*4]
        ecx = m.s32((esp + 0x16c /*arg4*/) >>> 0); // 6e2b2d: mov ecx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2b34: push edx
        edx = m.s32((esp + 0x168 /*arg2*/) >>> 0); // 6e2b35: mov edx, dword ptr [esp + 0x168]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 6e2b3c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2b3e: push ecx
        ecx = m.s32((esp + 0x70 /*locf4*/) >>> 0); // 6e2b3f: mov ecx, dword ptr [esp + 0x70]
        eax = (((edx + eax * 2) | 0)) | 0; // 6e2b43: lea eax, [edx + eax*2]
        edx = (((esp + 0x9c) | 0)) | 0; // 6e2b46: lea edx, [esp + 0x9c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2b4d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2b4e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2b4f: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2000, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2b50: call 0x6e2000
        esp = ((esp + 0x3c) | 0) | 0; // 6e2b55: add esp, 0x3c
        { pc = 158; continue; }
      case 158: // 6e2b58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2b58, R); }
        m.w32((esp + 0x50 /*loce4*/) >>> 0, 0x0); // 6e2b58: mov dword ptr [esp + 0x50], 0
        { pc = 159; continue; }
      case 159: // 6e2b60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2b60, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e2b60: mov cl, byte ptr [esp + 0x144]
        eax = (eax & -256) | (((0) & 0xff) << 0); // 6e2b67: xor al, al
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e2b69: test cl, cl
        m.w8((esp + 0x13 /*loc121*/) >>> 0, 0x0); // 6e2b6b: mov byte ptr [esp + 0x13], 0
        m.w8((esp + 0x15 /*loc11f*/) >>> 0, (eax & 0xff)); // 6e2b70: mov byte ptr [esp + 0x15], al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 185; break out; } // 6e2b74: jle 0x6e2e92
        { pc = 160; continue; }
      case 160: // 6e2b7a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2b7a, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e2b7a: mov cl, byte ptr [esp + 0x13]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e2b7e: test cl, cl
        if (fr !== 0) { pc = 185; break out; } // 6e2b80: jne 0x6e2e92
        { pc = 161; continue; }
      case 161: // 6e2b86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2b86, R); }
        edi = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e2b86: movsx edi, al
        eax = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2b89: mov eax, dword ptr [esp + 0x14c]
        eax = m.s32((eax + edi * 4) >>> 0); // 6e2b90: mov eax, dword ptr [eax + edi*4]
        fr = (eax & eax) | 0; fk = 10; // 6e2b93: test eax, eax
        m.w32((esp + 0x64 /*locd0*/) >>> 0, eax); // 6e2b95: mov dword ptr [esp + 0x64], eax
        if (fr === 0) { pc = 184; break out; } // 6e2b99: je 0x6e2e79
        { pc = 162; continue; }
      case 162: // 6e2b9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2b9f, R); }
        esi = m.s32((eax + 0x61) >>> 0); // 6e2b9f: mov esi, dword ptr [eax + 0x61]
        fr = (esi & esi) | 0; fk = 10; // 6e2ba2: test esi, esi
        if (fr === 0) { pc = 184; break out; } // 6e2ba4: je 0x6e2e79
        { pc = 163; continue; }
      case 163: // 6e2baa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2baa, R); }
        ebx = m.s32((esp + 0x158 /*arg8*/) >>> 0); // 6e2baa: mov ebx, dword ptr [esp + 0x158]
        fr = (ebx & ebx) | 0; fk = 10; // 6e2bb1: test ebx, ebx
        if (fr === 0) { pc = 167; continue; } // 6e2bb3: je 0x6e2bcc
        { pc = 164; continue; }
      case 164: // 6e2bb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2bb5, R); }
        ecx = m.s32((ebx + 0x23) >>> 0); // 6e2bb5: mov ecx, dword ptr [ebx + 0x23]
        edx = (edx & -256) | (((0) & 0xff) << 0); // 6e2bb8: xor dl, dl
        { pc = 165; continue; }
      case 165: // 6e2bba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2bba, R); }
        fa = m.s32((ecx + 0x69) >>> 0); fb = eax; fk = 2; // 6e2bba: cmp dword ptr [ecx + 0x69], eax
        if (fa === fb) { pc = 168; continue; } // 6e2bbd: je 0x6e2bce
        { pc = 166; continue; }
      case 166: // 6e2bbf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2bbf, R); }
        edx = (edx & -256) | (((((edx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2bbf: inc dl
        ecx = ((ecx + 0x1be) | 0) | 0; // 6e2bc1: add ecx, 0x1be
        fa = (edx & 0xff); fb = 0x14; fk = 0; // 6e2bc7: cmp dl, 0x14
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 165; continue; } // 6e2bca: jl 0x6e2bba
        { pc = 167; continue; }
      case 167: // 6e2bcc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2bcc, R); }
        ecx = 0; // 6e2bcc: xor ecx, ecx
        { pc = 168; continue; }
      case 168: // 6e2bce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2bce, R); }
        edx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e2bce: mov edx, dword ptr [esp + 0x34]
        m.w32((esp + 0x18 /*loc11c*/) >>> 0, ecx); // 6e2bd2: mov dword ptr [esp + 0x18], ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2bd6: push edx
        edx = m.s32((esp + 0x174 /*arg14*/) >>> 0); // 6e2bd7: mov edx, dword ptr [esp + 0x174]
        edx = (edx & -65536) | (((m.u16((edx + edi * 2) >>> 0)) & 0xffff) << 0); // 6e2bde: mov dx, word ptr [edx + edi*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2be2: push edx
        edx = m.s32((esp + 0x174 /*arg13*/) >>> 0); // 6e2be3: mov edx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2bea: push edx
        edx = m.s32((esp + 0x174 /*arg12*/) >>> 0); // 6e2beb: mov edx, dword ptr [esp + 0x174]
        edx = (edx & -256) | (((m.u8((edi + edx) >>> 0)) & 0xff) << 0); // 6e2bf2: mov dl, byte ptr [edi + edx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2bf5: push edx
        edx = m.s32((ebp + edi * 8 + 0x4) >>> 0); // 6e2bf6: mov edx, dword ptr [ebp + edi*8 + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2bfa: push edx
        edx = m.s32((ebp + edi * 8) >>> 0); // 6e2bfb: mov edx, dword ptr [ebp + edi*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2bff: push edx
        edx = m.s32((esp + 0x174 /*arg9*/) >>> 0); // 6e2c00: mov edx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e2c07: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2c09: push edx
        edx = m.s32((esp + 0x174 /*arg7*/) >>> 0); // 6e2c0a: mov edx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2c11: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2c12: push edx
        edx = m.s32((esp + 0x178 /*arg6*/) >>> 0); // 6e2c13: mov edx, dword ptr [esp + 0x178]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2c1a: push edx
        edx = m.s32((esp + 0x16c /*arg2*/) >>> 0); // 6e2c1b: mov edx, dword ptr [esp + 0x16c]
        edx = (edx & -65536) | (((m.u16((edx + edi * 2) >>> 0)) & 0xffff) << 0); // 6e2c22: mov dx, word ptr [edx + edi*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2c26: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2c27: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e2c28: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2c29: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2c2a: call 0x6e2f20
        m.w32((esp + 0x9c /*locd4*/) >>> 0, eax); // 6e2c2f: mov dword ptr [esp + 0x9c], eax
        eax = (eax & -256) | (((m.u8((esp + 0x51 /*loc11f*/) >>> 0)) & 0xff) << 0); // 6e2c36: mov al, byte ptr [esp + 0x51]
        esp = ((esp + 0x3c) | 0) | 0; // 6e2c3a: add esp, 0x3c
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2c3d: inc al
        esi = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e2c3f: movsx esi, al
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (eax & 0xff)); // 6e2c42: mov byte ptr [esp + 0x14], al
        eax = m.s32((esp + 0x68 /*loccc*/) >>> 0); // 6e2c46: mov eax, dword ptr [esp + 0x68]
        fa = esi; fb = eax; fk = 2; // 6e2c4a: cmp esi, eax
        if (fa >= fb) { pc = 184; break out; } // 6e2c4c: jge 0x6e2e79
        { pc = 169; continue; }
      case 169: // 6e2c52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c52, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e2c52: mov al, byte ptr [esp + 0x13]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2c56: test al, al
        if (fr !== 0) { pc = 184; break out; } // 6e2c58: jne 0x6e2e79
        { pc = 170; continue; }
      case 170: // 6e2c5e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c5e, R); }
        eax = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2c5e: mov eax, dword ptr [esp + 0x14c]
        ebx = m.s32((eax + esi * 4) >>> 0); // 6e2c65: mov ebx, dword ptr [eax + esi*4]
        fr = (ebx & ebx) | 0; fk = 10; // 6e2c68: test ebx, ebx
        if (fr === 0) { pc = 183; break out; } // 6e2c6a: je 0x6e2e60
        { pc = 171; continue; }
      case 171: // 6e2c70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c70, R); }
        edx = m.s32((ebx + 0x61) >>> 0); // 6e2c70: mov edx, dword ptr [ebx + 0x61]
        fr = (edx & edx) | 0; fk = 10; // 6e2c73: test edx, edx
        if (fr === 0) { pc = 183; break out; } // 6e2c75: je 0x6e2e60
        { pc = 172; continue; }
      case 172: // 6e2c7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c7b, R); }
        eax = m.s32((esp + 0x158 /*arg8*/) >>> 0); // 6e2c7b: mov eax, dword ptr [esp + 0x158]
        fr = (eax & eax) | 0; fk = 10; // 6e2c82: test eax, eax
        if (fr === 0) { pc = 176; continue; } // 6e2c84: je 0x6e2ca0
        { pc = 173; continue; }
      case 173: // 6e2c86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c86, R); }
        ecx = m.s32((eax + 0x23) >>> 0); // 6e2c86: mov ecx, dword ptr [eax + 0x23]
        eax = (eax & -256) | (((0) & 0xff) << 0); // 6e2c89: xor al, al
        { pc = 174; continue; }
      case 174: // 6e2c8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c8b, R); }
        fa = m.s32((ecx + 0x69) >>> 0); fb = ebx; fk = 2; // 6e2c8b: cmp dword ptr [ecx + 0x69], ebx
        if (fa === fb) { pc = 180; continue; } // 6e2c8e: je 0x6e2d3b
        { pc = 175; continue; }
      case 175: // 6e2c94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2c94, R); }
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2c94: inc al
        ecx = ((ecx + 0x1be) | 0) | 0; // 6e2c96: add ecx, 0x1be
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 6e2c9c: cmp al, 0x14
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 174; continue; } // 6e2c9e: jl 0x6e2c8b
        { pc = 176; continue; }
      case 176: // 6e2ca0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ca0, R); }
        m.w32((esp + 0x24 /*loc110*/) >>> 0, 0x0); // 6e2ca0: mov dword ptr [esp + 0x24], 0
        { pc = 177; continue; }
      case 177: // 6e2ca8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ca8, R); }
        ecx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e2ca8: mov ecx, dword ptr [esp + 0x34]
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2cac: mov eax, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2cb3: push ecx
        ecx = (ecx & -65536) | (((m.u16((eax + edi * 2) >>> 0)) & 0xffff) << 0); // 6e2cb4: mov cx, word ptr [eax + edi*2]
        eax = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e2cb8: mov eax, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2cbf: push ecx
        ecx = m.s32((esp + 0x170 /*arg12*/) >>> 0); // 6e2cc0: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2cc7: push eax
        eax = (eax & -256) | (((m.u8((edi + ecx) >>> 0)) & 0xff) << 0); // 6e2cc8: mov al, byte ptr [edi + ecx]
        ecx = m.s32((ebp + edi * 8 + 0x4) >>> 0); // 6e2ccb: mov ecx, dword ptr [ebp + edi*8 + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2ccf: push eax
        eax = m.s32((ebp + edi * 8) >>> 0); // 6e2cd0: mov eax, dword ptr [ebp + edi*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2cd4: push ecx
        ecx = m.s32((esp + 0x170 /*arg9*/) >>> 0); // 6e2cd5: mov ecx, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2cdc: push eax
        eax = m.s32((esp + 0x170 /*arg8*/) >>> 0); // 6e2cdd: mov eax, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e2ce4: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2ce6: push ecx
        ecx = m.s32((esp + 0x174 /*arg7*/) >>> 0); // 6e2ce7: mov ecx, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2cee: push eax
        eax = m.s32((esp + 0x174 /*arg6*/) >>> 0); // 6e2cef: mov eax, dword ptr [esp + 0x174]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2cf6: push ecx
        ecx = m.s32((esp + 0x168 /*arg2*/) >>> 0); // 6e2cf7: mov ecx, dword ptr [esp + 0x168]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2cfe: push eax
        eax = (eax & -65536) | (((m.u16((ecx + edi * 2) >>> 0)) & 0xffff) << 0); // 6e2cff: mov ax, word ptr [ecx + edi*2]
        ecx = m.s32((esp + 0x50 /*loc110*/) >>> 0); // 6e2d03: mov ecx, dword ptr [esp + 0x50]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2d07: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2d08: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2d09: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2d0a: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2d0b: call 0x6e2f20
        edx = (edx & -256) | (((m.u8((esp + 0x180 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e2d10: mov dl, byte ptr [esp + 0x180]
        m.w32((esp + 0x7c /*locf4*/) >>> 0, eax); // 6e2d17: mov dword ptr [esp + 0x7c], eax
        eax = (eax & -256) | (((m.u8((esp + 0x50 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2d1b: mov al, byte ptr [esp + 0x50]
        esp = ((esp + 0x3c) | 0) | 0; // 6e2d1f: add esp, 0x3c
        fa = (eax & 0xff); fb = (edx & 0xff); fk = 0; // 6e2d22: cmp al, dl
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 181; break out; } // 6e2d24: jl 0x6e2d44
        { pc = 178; continue; }
      case 178: // 6e2d26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2d26, R); }
        eax = m.s32((esp + 0x40 /*locf4*/) >>> 0); // 6e2d26: mov eax, dword ptr [esp + 0x40]
        ecx = m.s32((esp + 0x60 /*locd4*/) >>> 0); // 6e2d2a: mov ecx, dword ptr [esp + 0x60]
        fa = ecx; fb = eax; fk = 2; // 6e2d2e: cmp ecx, eax
        if (fa >= fb) { pc = 183; break out; } // 6e2d30: jge 0x6e2e60
        { pc = 179; continue; }
      case 179: // 6e2d36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2d36, R); }
        { pc = 182; break out; } // 6e2d36: jmp 0x6e2e48
      case 180: // 6e2d3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2d3b, R); }
        m.w32((esp + 0x24 /*loc110*/) >>> 0, ecx); // 6e2d3b: mov dword ptr [esp + 0x24], ecx
        { pc = 177; continue; } // 6e2d3f: jmp 0x6e2ca8
      default: throw new Error(`f_6e2000: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2000_2(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 181: // 6e2d44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2d44, R); }
        edx = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2d44: mov edx, dword ptr [esp + 0x170]
        ecx = m.s32((esp + 0x34 /*loc100*/) >>> 0); // 6e2d4b: mov ecx, dword ptr [esp + 0x34]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2d4f: push ecx
        ecx = m.s32((esp + 0x170 /*arg13*/) >>> 0); // 6e2d50: mov ecx, dword ptr [esp + 0x170]
        eax = (eax & -65536) | (((m.u16((edx + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2d57: mov ax, word ptr [edx + esi*2]
        edx = m.s32((esp + 0x16c /*arg12*/) >>> 0); // 6e2d5b: mov edx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2d62: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2d63: push ecx
        eax = (eax & -256) | (((m.u8((esi + edx) >>> 0)) & 0xff) << 0); // 6e2d64: mov al, byte ptr [esi + edx]
        ecx = m.s32((ebp + esi * 8 + 0x4) >>> 0); // 6e2d67: mov ecx, dword ptr [ebp + esi*8 + 4]
        edx = m.s32((ebp + esi * 8) >>> 0); // 6e2d6b: mov edx, dword ptr [ebp + esi*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2d6f: push eax
        eax = m.s32((esp + 0x16c /*arg9*/) >>> 0); // 6e2d70: mov eax, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2d77: push ecx
        ecx = m.s32((esp + 0x16c /*arg8*/) >>> 0); // 6e2d78: mov ecx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2d7f: push edx
        edx = m.s32((esp + 0x16c /*arg7*/) >>> 0); // 6e2d80: mov edx, dword ptr [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e2d87: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2d89: push eax
        eax = m.s32((esp + 0x170 /*arg6*/) >>> 0); // 6e2d8a: mov eax, dword ptr [esp + 0x170]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2d91: push ecx
        ecx = m.s32((esp + 0x164 /*arg2*/) >>> 0); // 6e2d92: mov ecx, dword ptr [esp + 0x164]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2d99: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2d9a: push eax
        edx = (edx & -65536) | (((m.u16((ecx + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2d9b: mov dx, word ptr [ecx + esi*2]
        eax = m.s32((esp + 0x44 /*loc11c*/) >>> 0); // 6e2d9f: mov eax, dword ptr [esp + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2da3: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2da4: push eax
        eax = m.s32((esp + 0x98 /*locd0*/) >>> 0); // 6e2da5: mov eax, dword ptr [esp + 0x98]
        ecx = m.s32((eax + 0x61) >>> 0); // 6e2dac: mov ecx, dword ptr [eax + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2daf: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2db0: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2db1: call 0x6e2f20
        edx = m.s32((esp + 0x70 /*loc100*/) >>> 0); // 6e2db6: mov edx, dword ptr [esp + 0x70]
        m.w32((esp + 0x68 /*loc108*/) >>> 0, eax); // 6e2dba: mov dword ptr [esp + 0x68], eax
        eax = m.s32((esp + 0x1ac /*arg14*/) >>> 0); // 6e2dbe: mov eax, dword ptr [esp + 0x1ac]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2dc5: push edx
        edx = m.s32((esp + 0x1ac /*arg13*/) >>> 0); // 6e2dc6: mov edx, dword ptr [esp + 0x1ac]
        ecx = (ecx & -65536) | (((m.u16((eax + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2dcd: mov cx, word ptr [eax + esi*2]
        eax = m.s32((esp + 0x1a8 /*arg12*/) >>> 0); // 6e2dd1: mov eax, dword ptr [esp + 0x1a8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2dd8: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2dd9: push edx
        ecx = (ecx & -256) | (((m.u8((esi + eax) >>> 0)) & 0xff) << 0); // 6e2dda: mov cl, byte ptr [esi + eax]
        edx = m.s32((ebp + esi * 8 + 0x4) >>> 0); // 6e2ddd: mov edx, dword ptr [ebp + esi*8 + 4]
        eax = m.s32((ebp + esi * 8) >>> 0); // 6e2de1: mov eax, dword ptr [ebp + esi*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2de5: push ecx
        ecx = m.s32((esp + 0x1a8 /*arg9*/) >>> 0); // 6e2de6: mov ecx, dword ptr [esp + 0x1a8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2ded: push edx
        edx = m.s32((esp + 0x1a8 /*arg8*/) >>> 0); // 6e2dee: mov edx, dword ptr [esp + 0x1a8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2df5: push eax
        eax = m.s32((esp + 0x1a8 /*arg7*/) >>> 0); // 6e2df6: mov eax, dword ptr [esp + 0x1a8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 6e2dfd: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2dff: push ecx
        ecx = m.s32((esp + 0x1ac /*arg6*/) >>> 0); // 6e2e00: mov ecx, dword ptr [esp + 0x1ac]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2e07: push edx
        edx = m.s32((esp + 0x1a0 /*arg2*/) >>> 0); // 6e2e08: mov edx, dword ptr [esp + 0x1a0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2e0f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2e10: push ecx
        eax = (eax & -65536) | (((m.u16((edx + esi * 2) >>> 0)) & 0xffff) << 0); // 6e2e11: mov ax, word ptr [edx + esi*2]
        ecx = m.s32((esp + 0x8c /*loc110*/) >>> 0); // 6e2e15: mov ecx, dword ptr [esp + 0x8c]
        edx = m.s32((ebx + 0x61) >>> 0); // 6e2e1c: mov edx, dword ptr [ebx + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2e1f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2e20: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2e21: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2e22: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2f20, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2e23: call 0x6e2f20
        ebx = m.s32((esp + 0xd8 /*locd4*/) >>> 0); // 6e2e28: mov ebx, dword ptr [esp + 0xd8]
        ecx = m.s32((esp + 0xa4 /*loc108*/) >>> 0); // 6e2e2f: mov ecx, dword ptr [esp + 0xa4]
        edx = m.s32((esp + 0xb8 /*locf4*/) >>> 0); // 6e2e36: mov edx, dword ptr [esp + 0xb8]
        eax = ((eax + ebx) | 0) | 0; // 6e2e3d: add eax, ebx
        ecx = ((ecx + edx) | 0) | 0; // 6e2e3f: add ecx, edx
        esp = ((esp + 0x78) | 0) | 0; // 6e2e41: add esp, 0x78
        fa = eax; fb = ecx; fk = 2; // 6e2e44: cmp eax, ecx
        if (fa >= fb) { pc = 183; continue; } // 6e2e46: jge 0x6e2e60
        { pc = 182; continue; }
      case 182: // 6e2e48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2e48, R); }
        eax = m.s32((esp + 0x14c /*arg5*/) >>> 0); // 6e2e48: mov eax, dword ptr [esp + 0x14c]
        m.w8((esp + 0x13 /*loc121*/) >>> 0, 0x1); // 6e2e4f: mov byte ptr [esp + 0x13], 1
        edx = m.s32((eax + esi * 4) >>> 0); // 6e2e54: mov edx, dword ptr [eax + esi*4]
        ecx = m.s32((eax + edi * 4) >>> 0); // 6e2e57: mov ecx, dword ptr [eax + edi*4]
        m.w32((eax + edi * 4) >>> 0, edx); // 6e2e5a: mov dword ptr [eax + edi*4], edx
        m.w32((eax + esi * 4) >>> 0, ecx); // 6e2e5d: mov dword ptr [eax + esi*4], ecx
        { pc = 183; continue; }
      case 183: // 6e2e60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2e60, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x14 /*loc120*/) >>> 0)) & 0xff) << 0); // 6e2e60: mov al, byte ptr [esp + 0x14]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2e64: inc al
        esi = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e2e66: movsx esi, al
        m.w8((esp + 0x14 /*loc120*/) >>> 0, (eax & 0xff)); // 6e2e69: mov byte ptr [esp + 0x14], al
        eax = m.s32((esp + 0x68 /*loccc*/) >>> 0); // 6e2e6d: mov eax, dword ptr [esp + 0x68]
        fa = esi; fb = eax; fk = 2; // 6e2e71: cmp esi, eax
        if (fa < fb) { pc = 169; break out; } // 6e2e73: jl 0x6e2c52
        { pc = 184; continue; }
      case 184: // 6e2e79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2e79, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x15 /*loc11f*/) >>> 0)) & 0xff) << 0); // 6e2e79: mov al, byte ptr [esp + 0x15]
        ecx = (ecx & -256) | (((m.u8((esp + 0x144 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e2e7d: mov cl, byte ptr [esp + 0x144]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e2e84: inc al
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e2e86: cmp al, cl
        m.w8((esp + 0x15 /*loc11f*/) >>> 0, (eax & 0xff)); // 6e2e88: mov byte ptr [esp + 0x15], al
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 160; break out; } // 6e2e8c: jl 0x6e2b7a
        { pc = 185; continue; }
      case 185: // 6e2e92
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2e92, R); }
        ecx = m.s32((esp + 0x50 /*loce4*/) >>> 0); // 6e2e92: mov ecx, dword ptr [esp + 0x50]
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc121*/) >>> 0)) & 0xff) << 0); // 6e2e96: mov al, byte ptr [esp + 0x13]
        ecx = ((ecx + 1) | 0) | 0; // 6e2e9a: inc ecx
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2e9b: test al, al
        m.w32((esp + 0x50 /*loce4*/) >>> 0, ecx); // 6e2e9d: mov dword ptr [esp + 0x50], ecx
        if (fr === 0) { pc = 187; continue; } // 6e2ea1: je 0x6e2eae
        { pc = 186; continue; }
      case 186: // 6e2ea3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ea3, R); }
        eax = ecx; // 6e2ea3: mov eax, ecx
        fa = eax; fb = 0x64; fk = 2; // 6e2ea5: cmp eax, 0x64
        if (fa < fb) { pc = 159; break out; } // 6e2ea8: jl 0x6e2b60
        { pc = 187; continue; }
      case 187: // 6e2eae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2eae, R); }
        eax = m.s32((esp + 0x3c /*locf8*/) >>> 0); // 6e2eae: mov eax, dword ptr [esp + 0x3c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2eb2: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2eb3: call 0x9452ca
        ecx = m.s32((esp + 0x60 /*locd8*/) >>> 0); // 6e2eb8: mov ecx, dword ptr [esp + 0x60]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e2ebc: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2ebd: call 0x9452ca
        eax = (eax & -256) | (((m.u8((esp + 0x26 /*loc116*/) >>> 0)) & 0xff) << 0); // 6e2ec2: mov al, byte ptr [esp + 0x26]
        esp = ((esp + 0x8) | 0) | 0; // 6e2ec6: add esp, 8
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2ec9: test al, al
        if (fr === 0) { pc = 190; continue; } // 6e2ecb: je 0x6e2ee1
        { pc = 188; continue; }
      case 188: // 6e2ecd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ecd, R); }
        eax = m.s32((esp + 0x168 /*arg12*/) >>> 0); // 6e2ecd: mov eax, dword ptr [esp + 0x168]
        fr = (eax & eax) | 0; fk = 10; // 6e2ed4: test eax, eax
        if (fr === 0) { pc = 190; continue; } // 6e2ed6: je 0x6e2ee1
        { pc = 189; continue; }
      case 189: // 6e2ed8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ed8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2ed8: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2ed9: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e2ede: add esp, 4
        { pc = 190; continue; }
      case 190: // 6e2ee1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ee1, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1f /*loc115*/) >>> 0)) & 0xff) << 0); // 6e2ee1: mov al, byte ptr [esp + 0x1f]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2ee5: test al, al
        if (fr === 0) { pc = 193; continue; } // 6e2ee7: je 0x6e2ef6
        { pc = 191; continue; }
      case 191: // 6e2ee9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ee9, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 6e2ee9: test ebp, ebp
        if (fr === 0) { pc = 193; continue; } // 6e2eeb: je 0x6e2ef6
        { pc = 192; continue; }
      case 192: // 6e2eed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2eed, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e2eed: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2eee: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e2ef3: add esp, 4
        { pc = 193; continue; }
      case 193: // 6e2ef6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ef6, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x16 /*loc11e*/) >>> 0)) & 0xff) << 0); // 6e2ef6: mov al, byte ptr [esp + 0x16]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e2efa: test al, al
        if (fr === 0) { pc = 196; continue; } // 6e2efc: je 0x6e2f12
        { pc = 194; continue; }
      case 194: // 6e2efe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2efe, R); }
        eax = m.s32((esp + 0x170 /*arg14*/) >>> 0); // 6e2efe: mov eax, dword ptr [esp + 0x170]
        fr = (eax & eax) | 0; fk = 10; // 6e2f05: test eax, eax
        if (fr === 0) { pc = 196; continue; } // 6e2f07: je 0x6e2f12
        { pc = 195; continue; }
      case 195: // 6e2f09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f09, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e2f09: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x9452ca, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2f0a: call 0x9452ca
        esp = ((esp + 0x4) | 0) | 0; // 6e2f0f: add esp, 4
        { pc = 196; continue; }
      case 196: // 6e2f12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f12, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f12: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f13: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f14: pop ebp
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 6e2f15: mov al, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f17: pop ebx
        esp = ((esp + 0x124) | 0) | 0; // 6e2f18: add esp, 0x124
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e2f1e: ret
      default: throw new Error(`f_6e2000: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_6e2000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_6e2000_0, f_6e2000_1, f_6e2000_2];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_6e2000: blok ${pc}`);
  return R.rv;
}
f_6e2000.shared = true;
