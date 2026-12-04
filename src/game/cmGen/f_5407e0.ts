// 0x5407e0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 20 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5408c0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: false, calleeClean: false };

function f_5407e0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5407e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5407e0, R); }
        eax = m.s32((esp + 0xc /*arg2*/) >>> 0); // 5407e0: mov eax, dword ptr [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5407e4: push esi
        fr = (eax & eax) | 0; fk = 10; // 5407e5: test eax, eax
        if (fr === 0) { pc = 10; continue; } // 5407e7: je 0x54085f
        { pc = 1; continue; }
      case 1: // 5407e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5407e9, R); }
        eax = m.s32((esp + 0xc /*arg1*/) >>> 0); // 5407e9: mov eax, dword ptr [esp + 0xc]
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 5407ed: mov esi, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5407f1: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5407f2: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5408c0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5407f3: call 0x5408c0
        esp = ((esp + 0x8) | 0) | 0; // 5407f8: add esp, 8
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 5407fb: cmp al, 4
        if (fa !== fb) { pc = 3; continue; } // 5407fd: jne 0x540808
        { pc = 2; continue; }
      case 2: // 5407ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5407ff, R); }
        ecx = m.s32((esi + 0x69 /*staff.nonPlayer*/) >>> 0); // 5407ff: mov ecx, dword ptr [esi + 0x69]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540802: pop esi
        eax = (eax & -65536) | (((m.u16((ecx + 0xc /*nonplayer+0xc*/) >>> 0)) & 0xffff) << 0); // 540803: mov ax, word ptr [ecx + 0xc]
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540807: ret
      case 3: // 540808
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540808, R); }
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 540808: cmp al, 2
        if (fa !== fb) { pc = 5; continue; } // 54080a: jne 0x540815
        { pc = 4; continue; }
      case 4: // 54080c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54080c, R); }
        edx = m.s32((esi + 0x69 /*staff.nonPlayer*/) >>> 0); // 54080c: mov edx, dword ptr [esi + 0x69]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54080f: pop esi
        eax = (eax & -65536) | (((m.u16((edx + 0x8 /*nonplayer+0x8*/) >>> 0)) & 0xffff) << 0); // 540810: mov ax, word ptr [edx + 8]
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540814: ret
      case 5: // 540815
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540815, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 540815: test al, al
        if (fr !== 0) { pc = 7; continue; } // 540817: jne 0x540822
        { pc = 6; continue; }
      case 6: // 540819
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540819, R); }
        eax = m.s32((esi + 0x69 /*staff.nonPlayer*/) >>> 0); // 540819: mov eax, dword ptr [esi + 0x69]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54081c: pop esi
        eax = (eax & -65536) | (((m.u16((eax + 0xa /*nonplayer+0xa*/) >>> 0)) & 0xffff) << 0); // 54081d: mov ax, word ptr [eax + 0xa]
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540821: ret
      case 7: // 540822
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540822, R); }
        esi = m.s32((esi + 0x69 /*staff.nonPlayer*/) >>> 0); // 540822: mov esi, dword ptr [esi + 0x69]
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 540825: cmp al, 3
        if (fa !== fb) { pc = 9; continue; } // 540827: jne 0x540844
        { pc = 8; continue; }
      case 8: // 540829
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540829, R); }
        eax = (((m.u16((esi + 0xc /*nonplayer+0xc*/) >>> 0)) << 16 >> 16)) | 0; // 540829: movsx eax, word ptr [esi + 0xc]
        edx = eax >> 31; // 54082d: cdq
        eax = ((eax - edx) | 0) | 0; // 54082e: sub eax, edx
        ecx = eax; // 540830: mov ecx, eax
        eax = (((m.u16((esi + 0x8) >>> 0)) << 16 >> 16)) | 0; // 540832: movsx eax, word ptr [esi + 8]
        edx = eax >> 31; // 540836: cdq
        eax = ((eax - edx) | 0) | 0; // 540837: sub eax, edx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540839: pop esi
        ecx = (ecx >> 1) | 0; // 54083a: sar ecx, 1
        eax = (eax >> 1) | 0; // 54083c: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 54083e: add ecx, eax
        eax = (eax & -65536) | ((((ecx & 0xffff)) & 0xffff) << 0); // 540840: mov ax, cx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540843: ret
      case 9: // 540844
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540844, R); }
        eax = (((m.u16((esi + 0xa /*nonplayer+0xa*/) >>> 0)) << 16 >> 16)) | 0; // 540844: movsx eax, word ptr [esi + 0xa]
        edx = eax >> 31; // 540848: cdq
        eax = ((eax - edx) | 0) | 0; // 540849: sub eax, edx
        ecx = eax; // 54084b: mov ecx, eax
        eax = (((m.u16((esi + 0x8) >>> 0)) << 16 >> 16)) | 0; // 54084d: movsx eax, word ptr [esi + 8]
        edx = eax >> 31; // 540851: cdq
        eax = ((eax - edx) | 0) | 0; // 540852: sub eax, edx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540854: pop esi
        ecx = (ecx >> 1) | 0; // 540855: sar ecx, 1
        eax = (eax >> 1) | 0; // 540857: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 540859: add ecx, eax
        eax = (eax & -65536) | ((((ecx & 0xffff)) & 0xffff) << 0); // 54085b: mov ax, cx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54085e: ret
      case 10: // 54085f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54085f, R); }
        edx = m.s32((esp + 0xc /*arg1*/) >>> 0); // 54085f: mov edx, dword ptr [esp + 0xc]
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 540863: mov esi, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 540867: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 540868: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5408c0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 540869: call 0x5408c0
        esp = ((esp + 0x8) | 0) | 0; // 54086e: add esp, 8
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 540871: cmp al, 4
        if (fa !== fb) { pc = 12; continue; } // 540873: jne 0x54087e
        { pc = 11; continue; }
      case 11: // 540875
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540875, R); }
        eax = m.s32((esi + 0x61 /*staff.player*/) >>> 0); // 540875: mov eax, dword ptr [esi + 0x61]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540878: pop esi
        eax = (eax & -65536) | (((m.u16((eax + 0xd /*player.repWorld*/) >>> 0)) & 0xffff) << 0); // 540879: mov ax, word ptr [eax + 0xd]
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54087d: ret
      case 12: // 54087e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54087e, R); }
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 54087e: cmp al, 2
        if (fa !== fb) { pc = 14; continue; } // 540880: jne 0x54088b
        { pc = 13; continue; }
      case 13: // 540882
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540882, R); }
        ecx = m.s32((esi + 0x61 /*staff.player*/) >>> 0); // 540882: mov ecx, dword ptr [esi + 0x61]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540885: pop esi
        eax = (eax & -65536) | (((m.u16((ecx + 0x9 /*player.repCurrent*/) >>> 0)) & 0xffff) << 0); // 540886: mov ax, word ptr [ecx + 9]
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54088a: ret
      case 14: // 54088b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54088b, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 54088b: test al, al
        if (fr !== 0) { pc = 16; continue; } // 54088d: jne 0x540898
        { pc = 15; continue; }
      case 15: // 54088f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54088f, R); }
        edx = m.s32((esi + 0x61 /*staff.player*/) >>> 0); // 54088f: mov edx, dword ptr [esi + 0x61]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540892: pop esi
        eax = (eax & -65536) | (((m.u16((edx + 0xb /*player.repHome*/) >>> 0)) & 0xffff) << 0); // 540893: mov ax, word ptr [edx + 0xb]
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540897: ret
      case 16: // 540898
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540898, R); }
        esi = m.s32((esi + 0x61 /*staff.player*/) >>> 0); // 540898: mov esi, dword ptr [esi + 0x61]
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 54089b: cmp al, 3
        if (fa !== fb) { pc = 18; continue; } // 54089d: jne 0x5408a5
        { pc = 17; continue; }
      case 17: // 54089f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54089f, R); }
        eax = (((m.u16((esi + 0xd /*player.repWorld*/) >>> 0)) << 16 >> 16)) | 0; // 54089f: movsx eax, word ptr [esi + 0xd]
        { pc = 19; continue; } // 5408a3: jmp 0x5408a9
      case 18: // 5408a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408a5, R); }
        eax = (((m.u16((esi + 0xb /*player.repHome*/) >>> 0)) << 16 >> 16)) | 0; // 5408a5: movsx eax, word ptr [esi + 0xb]
        { pc = 19; continue; }
      case 19: // 5408a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408a9, R); }
        edx = eax >> 31; // 5408a9: cdq
        eax = ((eax - edx) | 0) | 0; // 5408aa: sub eax, edx
        ecx = eax; // 5408ac: mov ecx, eax
        eax = (((m.u16((esi + 0x9) >>> 0)) << 16 >> 16)) | 0; // 5408ae: movsx eax, word ptr [esi + 9]
        edx = eax >> 31; // 5408b2: cdq
        eax = ((eax - edx) | 0) | 0; // 5408b3: sub eax, edx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5408b5: pop esi
        ecx = (ecx >> 1) | 0; // 5408b6: sar ecx, 1
        eax = (eax >> 1) | 0; // 5408b8: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 5408ba: add ecx, eax
        eax = (eax & -65536) | ((((ecx & 0xffff)) & 0xffff) << 0); // 5408bc: mov ax, cx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5408bf: ret
      default: throw new Error(`f_5407e0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5407e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5407e0_0(R, 0);
  return R.rv;
}
f_5407e0.shared = true;
