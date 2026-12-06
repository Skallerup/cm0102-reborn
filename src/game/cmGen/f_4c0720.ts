// 0x4c0720 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 16 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 541f90=3, 5a0590=1tc, 6e2000=15, 6e6340=6, 945e80=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const CV0 = { n: 1, thisEcx: true, calleeClean: true };
const CV1 = { n: 4, thisEcx: false, calleeClean: true };
const CV2 = { n: 3, thisEcx: false, calleeClean: false };
const CV3 = { n: 15, thisEcx: false, calleeClean: false };
const CV4 = { n: 6, thisEcx: false, calleeClean: false };

function f_4c0720_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4c0720
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0720, R); }
        esp = ((esp - 0x1f0) | 0) | 0; // 4c0720: sub esp, 0x1f0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4c0726: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4c0727: push esi
        esi = m.s32((esp + 0x1fc /*arg0*/) >>> 0); // 4c0728: mov esi, dword ptr [esp + 0x1fc]
        ebp = 0; // 4c072f: xor ebp, ebp
        fr = (esi & esi) | 0; fk = 10; // 4c0731: test esi, esi
        if (fr !== 0) { pc = 2; continue; } // 4c0733: jne 0x4c0743
        { pc = 1; continue; }
      case 1: // 4c0735
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0735, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4c0735: pop esi
        eax = -10000000; // 4c0736: mov eax, 0xff676980
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4c073b: pop ebp
        esp = ((esp + 0x1f0) | 0) | 0; // 4c073c: add esp, 0x1f0
        R.retN = 0; R.rv = eax; pc = -1; break out; // 4c0742: ret
      case 2: // 4c0743
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0743, R); }
        ecx = m.s32(0xae2a38); // 4c0743: mov ecx, dword ptr [0xae2a38]
        fr = (ecx & ecx) | 0; fk = 10; // 4c0749: test ecx, ecx
        if (fr !== 0) { pc = 4; continue; } // 4c074b: jne 0x4c0765
        { pc = 3; continue; }
      case 3: // 4c074d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c074d, R); }
        ecx = m.s32((esi + 0x65) >>> 0); // 4c074d: mov ecx, dword ptr [esi + 0x65]
        eax = 0x51eb851f; // 4c0750: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 4c0755: imul ecx
        edx = (edx >> 7) | 0; // 4c0757: sar edx, 7
        eax = edx; // 4c075a: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 4c075c: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 4c075f: add edx, eax
        ebp = edx; // 4c0761: mov ebp, edx
        { pc = 6; continue; } // 4c0763: jmp 0x4c0784
      case 4: // 4c0765
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0765, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4c0765: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4c0766: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 4c076b: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 4c076d: je 0x4c0784
        { pc = 5; continue; }
      case 5: // 4c076f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c076f, R); }
        ecx = m.s32((eax + 0x4) >>> 0); // 4c076f: mov ecx, dword ptr [eax + 4]
        edx = m.s32((eax) >>> 0); // 4c0772: mov edx, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c0774: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x12c); // 4c0776: push 0x12c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4c077b: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4c077c: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945e80, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4c077d: call 0x945e80
        ebp = eax; // 4c0782: mov ebp, eax
        { pc = 6; continue; }
      case 6: // 4c0784
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0784, R); }
        eax = (((m.u16((esi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 4c0784: movsx eax, word ptr [esi + 0x80]
        eax = (eax << 4) | 0; // 4c078b: shl eax, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4c078e: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4c078f: push edi
        ebp = ((ebp + eax) | 0) | 0; // 4c0790: add ebp, eax
        ecx = 0x32; // 4c0792: mov ecx, 0x32
        eax = 0; // 4c0797: xor eax, eax
        edi = (((esp + 0x138) | 0)) | 0; // 4c0799: lea edi, [esp + 0x138]
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep stosd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 4c07a0: rep stosd dword ptr es:[edi], eax
        ecx = 0x32; // 4c07a2: mov ecx, 0x32
        edi = (((esp + 0x70) | 0)) | 0; // 4c07a7: lea edi, [esp + 0x70]
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep stosd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 4c07ab: rep stosd dword ptr es:[edi], eax
        ecx = 0xf; // 4c07ad: mov ecx, 0xf
        edi = (((esp + 0x34) | 0)) | 0; // 4c07b2: lea edi, [esp + 0x34]
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep stosd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 4c07b6: rep stosd dword ptr es:[edi], eax
        eax = 0x204; // 4c07b8: mov eax, 0x204
        ecx = (((esp + 0x70) | 0)) | 0; // 4c07bd: lea ecx, [esp + 0x70]
        m.w16((esp + 0x1a /*loc1e6*/) >>> 0, (eax & 0xffff)); // 4c07c1: mov word ptr [esp + 0x1a], ax
        m.w16((esp + 0x1c /*loc1e4*/) >>> 0, (eax & 0xffff)); // 4c07c6: mov word ptr [esp + 0x1c], ax
        m.w16((esp + 0x1e /*loc1e2*/) >>> 0, (eax & 0xffff)); // 4c07cb: mov word ptr [esp + 0x1e], ax
        eax = 0x210; // 4c07d0: mov eax, 0x210
        m.w16((esp + 0x24 /*loc1dc*/) >>> 0, (eax & 0xffff)); // 4c07d5: mov word ptr [esp + 0x24], ax
        m.w16((esp + 0x26 /*loc1da*/) >>> 0, (eax & 0xffff)); // 4c07da: mov word ptr [esp + 0x26], ax
        m.w16((esp + 0x28 /*loc1d8*/) >>> 0, (eax & 0xffff)); // 4c07df: mov word ptr [esp + 0x28], ax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c07e4: push 0
        eax = 0x40; // 4c07e6: mov eax, 0x40
        ebx = (ebx & -256) | (((0) & 0xff) << 0); // 4c07eb: xor bl, bl
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4c07ed: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4c07ee: push esi
        m.w16((esp + 0x20 /*loc1ec*/) >>> 0, 0x1); // 4c07ef: mov word ptr [esp + 0x20], 1
        m.w16((esp + 0x22 /*loc1ea*/) >>> 0, 0x804); // 4c07f6: mov word ptr [esp + 0x22], 0x804
        m.w16((esp + 0x24 /*loc1e8*/) >>> 0, 0x84); // 4c07fd: mov word ptr [esp + 0x24], 0x84
        m.w16((esp + 0x2c /*loc1e0*/) >>> 0, 0x810); // 4c0804: mov word ptr [esp + 0x2c], 0x810
        m.w16((esp + 0x2e /*loc1de*/) >>> 0, 0x90); // 4c080b: mov word ptr [esp + 0x2e], 0x90
        m.w16((esp + 0x36 /*loc1d6*/) >>> 0, (eax & 0xffff)); // 4c0812: mov word ptr [esp + 0x36], ax
        m.w16((esp + 0x38 /*loc1d4*/) >>> 0, (eax & 0xffff)); // 4c0817: mov word ptr [esp + 0x38], ax
        m.w16((esp + 0x3a /*loc1d2*/) >>> 0, (eax & 0xffff)); // 4c081c: mov word ptr [esp + 0x3a], ax
        m.w16((esp + 0x3c /*loc1d0*/) >>> 0, (eax & 0xffff)); // 4c0821: mov word ptr [esp + 0x3c], ax
        m.w8((esp + 0x1c /*loc1f0*/) >>> 0, (ebx & 0xff)); // 4c0826: mov byte ptr [esp + 0x1c], bl
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x541f90, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4c082a: call 0x541f90
        esp = ((esp + 0xc) | 0) | 0; // 4c082f: add esp, 0xc
        ecx = (((esp + 0x70) | 0)) | 0; // 4c0832: lea ecx, [esp + 0x70]
        edx = 0x32; // 4c0836: mov edx, 0x32
        { pc = 7; continue; }
      case 7: // 4c083b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c083b, R); }
        eax = m.s32((ecx) >>> 0); // 4c083b: mov eax, dword ptr [ecx]
        fr = (eax & eax) | 0; fk = 10; // 4c083d: test eax, eax
        if (fr === 0) { pc = 10; continue; } // 4c083f: je 0x4c0854
        { pc = 8; continue; }
      case 8: // 4c0841
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0841, R); }
        edi = m.s32((eax + 0x61) >>> 0); // 4c0841: mov edi, dword ptr [eax + 0x61]
        fr = (edi & edi) | 0; fk = 10; // 4c0844: test edi, edi
        if (fr === 0) { pc = 10; continue; } // 4c0846: je 0x4c0854
        { pc = 9; continue; }
      case 9: // 4c0848
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0848, R); }
        edi = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 4c0848: movsx edi, bl
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 4c084b: inc bl
        m.w32((esp + edi * 4 + 0x138) >>> 0, eax); // 4c084d: mov dword ptr [esp + edi*4 + 0x138], eax
        { pc = 10; continue; }
      case 10: // 4c0854
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c0854, R); }
        fa = ecx; fb = 0x4; fr = (fa + fb) | 0; fk = 6; ecx = (fr) | 0; // 4c0854: add ecx, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (edx - 1) | 0; fk = 18; edx = (fr) | 0; // 4c0857: dec edx
        if (fr !== 0) { pc = 7; continue; } // 4c0858: jne 0x4c083b
        { pc = 11; continue; }
      case 11: // 4c085a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c085a, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c085a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c085c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c085e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c0860: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c0862: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c0864: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c0866: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4c0868: push esi
        edx = (((esp + 0x54) | 0)) | 0; // 4c0869: lea edx, [esp + 0x54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x840); // 4c086d: push 0x840
        m.w8((esp + 0x34 /*loc1f0*/) >>> 0, (ebx & 0xff)); // 4c0872: mov byte ptr [esp + 0x34], bl
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4c0876: push edx
        ecx = m.s32((esp + 0x38 /*loc1f0*/) >>> 0); // 4c0877: mov ecx, dword ptr [esp + 0x38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c087b: push 0
        eax = (((esp + 0x40) | 0)) | 0; // 4c087d: lea eax, [esp + 0x40]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xf); // 4c0881: push 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4c0883: push eax
        edx = (((esp + 0x16c) | 0)) | 0; // 4c0884: lea edx, [esp + 0x16c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4c088b: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4c088c: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e2000, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4c088d: call 0x6e2000
        esp = ((esp + 0x3c) | 0) | 0; // 4c0892: add esp, 0x3c
        ebx = (((esp + 0x34) | 0)) | 0; // 4c0895: lea ebx, [esp + 0x34]
        edi = (((esp + 0x14) | 0)) | 0; // 4c0899: lea edi, [esp + 0x14]
        m.w32((esp + 0x10 /*loc1f0*/) >>> 0, 0xf); // 4c089d: mov dword ptr [esp + 0x10], 0xf
        { pc = 12; continue; }
      case 12: // 4c08a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c08a5, R); }
        eax = m.s32((ebx) >>> 0); // 4c08a5: mov eax, dword ptr [ebx]
        fr = (eax & eax) | 0; fk = 10; // 4c08a7: test eax, eax
        if (fr === 0) { pc = 14; continue; } // 4c08a9: je 0x4c08c4
        { pc = 13; continue; }
      case 13: // 4c08ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c08ab, R); }
        ecx = (ecx & -65536) | (((m.u16((edi) >>> 0)) & 0xffff) << 0); // 4c08ab: mov cx, word ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4c08ae: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 4c08b0: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4c08b2: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x840); // 4c08b3: push 0x840
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4c08b8: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4c08b9: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e6340, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4c08ba: call 0x6e6340
        esp = ((esp + 0x18) | 0) | 0; // 4c08bf: add esp, 0x18
        ebp = ((ebp + eax) | 0) | 0; // 4c08c2: add ebp, eax
        { pc = 14; continue; }
      case 14: // 4c08c4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c08c4, R); }
        eax = m.s32((esp + 0x10 /*loc1f0*/) >>> 0); // 4c08c4: mov eax, dword ptr [esp + 0x10]
        edi = ((edi + 0x2) | 0) | 0; // 4c08c8: add edi, 2
        fa = ebx; fb = 0x4; fr = (fa + fb) | 0; fk = 6; ebx = (fr) | 0; // 4c08cb: add ebx, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 4c08ce: dec eax
        m.w32((esp + 0x10 /*loc1f0*/) >>> 0, eax); // 4c08cf: mov dword ptr [esp + 0x10], eax
        if (fr !== 0) { pc = 12; continue; } // 4c08d3: jne 0x4c08a5
        { pc = 15; continue; }
      case 15: // 4c08d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4c08d5, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4c08d5: pop edi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4c08d6: pop ebx
        eax = ebp; // 4c08d7: mov eax, ebp
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4c08d9: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4c08da: pop ebp
        esp = ((esp + 0x1f0) | 0) | 0; // 4c08db: add esp, 0x1f0
        R.retN = 0; R.rv = eax; pc = -1; break out; // 4c08e1: ret
      default: throw new Error(`f_4c0720: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4c0720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4c0720_0(R, 0);
  return R.rv;
}
f_4c0720.shared = true;
