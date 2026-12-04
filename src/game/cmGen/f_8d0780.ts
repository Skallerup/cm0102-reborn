// 0x8d0780 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 32 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1c, 4d0c60=5c, 53ab90=2, 5446d0=1, 54a110=0t, 54cdb0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 1, thisEcx: false, calleeClean: true };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };
const CV3 = { n: 5, thisEcx: false, calleeClean: true };
const CV4 = { n: 2, thisEcx: false, calleeClean: false };
const CV5 = { n: 1, thisEcx: false, calleeClean: false };
const CV6 = { n: 5, thisEcx: true, calleeClean: false };
const CV7 = { n: 0, thisEcx: false, calleeClean: false };
const CV8 = { n: 9, thisEcx: false, calleeClean: false };

function f_8d0780_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8d0780
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0780, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8d0780: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x96403b); // 8d0782: push 0x96403b
        eax = 0; // 8d0787: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d078d: push eax
        /* fs */ // 8d078e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x210) | 0) | 0; // 8d0795: sub esp, 0x210
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8d079b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8d079c: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8d079d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d079e: push edi
        ecx = (((esp + 0x10) | 0)) | 0; // 8d079f: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d07a3: call 0x54a110
        edi = m.s32((esp + 0x230 /*arg0*/) >>> 0); // 8d07a8: mov edi, dword ptr [esp + 0x230]
        ebp = 0; // 8d07af: xor ebp, ebp
        fa = edi; fb = ebp; fk = 2; // 8d07b1: cmp edi, ebp
        m.w32((esp + 0x228 /*loc4*/) >>> 0, ebp); // 8d07b3: mov dword ptr [esp + 0x228], ebp
        if (fa === fb) { pc = 29; continue; } // 8d07ba: je 0x8d09ed
        { pc = 1; continue; }
      case 1: // 8d07c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d07c0, R); }
        ebx = m.s32((esp + 0x234 /*arg1*/) >>> 0); // 8d07c0: mov ebx, dword ptr [esp + 0x234]
        fa = ebx; fb = ebp; fk = 2; // 8d07c7: cmp ebx, ebp
        if (fa === fb) { pc = 29; continue; } // 8d07c9: je 0x8d09ed
        { pc = 2; continue; }
      case 2: // 8d07cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d07cf, R); }
        fa = m.s32((edi + 0x61) >>> 0); fb = ebp; fk = 2; // 8d07cf: cmp dword ptr [edi + 0x61], ebp
        if (fa !== fb) { pc = 10; continue; } // 8d07d2: jne 0x8d0853
        { pc = 3; continue; }
      case 3: // 8d07d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d07d4, R); }
        fa = m.s32((edi + 0x69) >>> 0); fb = ebp; fk = 2; // 8d07d4: cmp dword ptr [edi + 0x69], ebp
        if (fa === fb) { pc = 10; continue; } // 8d07d7: je 0x8d0853
        { pc = 4; continue; }
      case 4: // 8d07d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d07d9, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d07d9: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d07df: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d07e0: call 0x4cf5a0
        esi = eax; // 8d07e5: mov esi, eax
        fa = esi; fb = ebp; fk = 2; // 8d07e7: cmp esi, ebp
        if (fa === fb) { pc = 30; continue; } // 8d07e9: je 0x8d0a49
        { pc = 5; continue; }
      case 5: // 8d07ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d07ef, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 8d07ef: mov al, byte ptr [esi + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8d07f2: and al, 0x3f
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8d07f4: cmp al, 2
        if (fa !== fb) { pc = 30; continue; } // 8d07f6: jne 0x8d0a49
        { pc = 6; continue; }
      case 6: // 8d07fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d07fc, R); }
        ecx = m.s32(0xae2c94); // 8d07fc: mov ecx, dword ptr [0xae2c94]
        edx = m.s32(0xae2c90 /*TODAY*/); // 8d0802: mov edx, dword ptr [0xae2c90]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8d0808: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d0809: push edx
        ecx = (((esi + 0x2d) | 0)) | 0; // 8d080a: lea ecx, [esi + 0x2d]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cdb0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d080d: call 0x54cdb0
        ecx = eax; // 8d0812: mov ecx, eax
        eax = -1840700269; // 8d0814: mov eax, 0x92492493
        ecx = (Math.imul(m.s32((esi + 0xc) >>> 0), ecx)) | 0; // 8d0819: imul ecx, dword ptr [esi + 0xc]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 8d081d: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 8d081f: add edx, ecx
        edx = (edx >> 2) | 0; // 8d0821: sar edx, 2
        eax = edx; // 8d0824: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 8d0826: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 8d0829: add edx, eax
        eax = edx; // 8d082b: mov eax, edx
        fa = eax; fb = 0x3e8; fk = 2; // 8d082d: cmp eax, 0x3e8
        if (fa >= fb) { pc = 8; continue; } // 8d0832: jge 0x8d083e
        { pc = 7; continue; }
      case 7: // 8d0834
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0834, R); }
        eax = 0x3e8; // 8d0834: mov eax, 0x3e8
        { pc = 31; continue; } // 8d0839: jmp 0x8d0a4b
      case 8: // 8d083e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d083e, R); }
        fa = eax; fb = 0xf4240; fk = 2; // 8d083e: cmp eax, 0xf4240
        if (fa <= fb) { pc = 31; continue; } // 8d0843: jle 0x8d0a4b
        { pc = 9; continue; }
      case 9: // 8d0849
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0849, R); }
        eax = 0xf4240; // 8d0849: mov eax, 0xf4240
        { pc = 31; continue; } // 8d084e: jmp 0x8d0a4b
      case 10: // 8d0853
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0853, R); }
        fa = m.u8(0xae233c /*AFTER_2330*/); fb = 0x1; fk = 0; // 8d0853: cmp byte ptr [0xae233c], 1
        if (fa !== fb) { pc = 15; continue; } // 8d085a: jne 0x8d08f6
        { pc = 11; continue; }
      case 11: // 8d0860
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0860, R); }
        fa = m.s32((esp + 0x238 /*arg2*/) >>> 0); fb = ebp; fk = 2; // 8d0860: cmp dword ptr [esp + 0x238], ebp
        if (fa !== fb) { pc = 15; continue; } // 8d0867: jne 0x8d08f6
        { pc = 12; continue; }
      case 12: // 8d086d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d086d, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d086d: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d0873: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0874: call 0x4cf5a0
        esi = eax; // 8d0879: mov esi, eax
        fa = esi; fb = ebp; fk = 2; // 8d087b: cmp esi, ebp
        if (fa === fb) { pc = 30; continue; } // 8d087d: je 0x8d0a49
        { pc = 13; continue; }
      case 13: // 8d0883
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0883, R); }
        ecx = (ecx & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 8d0883: mov cl, byte ptr [esi + 0x35]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8d0886: and cl, 0x3f
        fa = (ecx & 0xff); fb = 0x2; fk = 0; // 8d0889: cmp cl, 2
        if (fa !== fb) { pc = 30; continue; } // 8d088c: jne 0x8d0a49
        { pc = 14; continue; }
      case 14: // 8d0892
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0892, R); }
        edx = m.s32(0xae2c94); // 8d0892: mov edx, dword ptr [0xae2c94]
        eax = m.s32(0xae2c90 /*TODAY*/); // 8d0898: mov eax, dword ptr [0xae2c90]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d089d: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d089e: push eax
        ecx = (((esi + 0x2d) | 0)) | 0; // 8d089f: lea ecx, [esi + 0x2d]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cdb0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d08a2: call 0x54cdb0
        ecx = eax; // 8d08a7: mov ecx, eax
        eax = -1840700269; // 8d08a9: mov eax, 0x92492493
        ecx = (Math.imul(m.s32((esi + 0xc) >>> 0), ecx)) | 0; // 8d08ae: imul ecx, dword ptr [esi + 0xc]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 8d08b2: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 8d08b4: add edx, ecx
        eax = m.s32((esi + 0x4) >>> 0); // 8d08b6: mov eax, dword ptr [esi + 4]
        edx = (edx >> 2) | 0; // 8d08b9: sar edx, 2
        ecx = edx; // 8d08bc: mov ecx, edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8d08be: push ebp
        ecx = ((ecx >>> 31) | 0) | 0; // 8d08bf: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 8d08c2: add edx, ecx
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 8d08c4: mov ecx, dword ptr [0xae23b4]
        ebx = edx; // 8d08ca: mov ebx, edx
        edx = (((eax + eax * 8) | 0)) | 0; // 8d08cc: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 8d08cf: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 8d08d2: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 8d08d4: add ecx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8d08d6: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8d08d8: push 1
        edx = (((ecx + edx * 4) | 0)) | 0; // 8d08da: lea edx, [ecx + edx*4]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d08dd: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d08e3: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d08e4: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d08e5: call 0x4d0c60
        eax = ((eax + ebx) | 0) | 0; // 8d08ea: add eax, ebx
        edx = eax >> 31; // 8d08ec: cdq
        eax = ((eax - edx) | 0) | 0; // 8d08ed: sub eax, edx
        eax = (eax >> 1) | 0; // 8d08ef: sar eax, 1
        { pc = 31; continue; } // 8d08f1: jmp 0x8d0a4b
      case 15: // 8d08f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d08f6, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d08f6: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d08fc: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d08fd: call 0x4cf5a0
        fa = eax; fb = ebp; fk = 2; // 8d0902: cmp eax, ebp
        if (fa === fb) { pc = 30; continue; } // 8d0904: je 0x8d0a49
        { pc = 16; continue; }
      case 16: // 8d090a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d090a, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8d090a: mov dl, byte ptr [eax + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8d090d: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 8d0910: cmp dl, 5
        if (fa === fb) { pc = 30; continue; } // 8d0913: je 0x8d0a49
        { pc = 17; continue; }
      case 17: // 8d0919
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0919, R); }
        ecx = m.s32((eax + 0x4) >>> 0); // 8d0919: mov ecx, dword ptr [eax + 4]
        ebp = m.s32(0xae23b4 /*CLUBS*/); // 8d091c: mov ebp, dword ptr [0xae23b4]
        ebp = ((ebp + ecx) | 0) | 0; // 8d0922: add ebp, ecx
        esi = (((ecx + ecx * 8) | 0)) | 0; // 8d0924: lea esi, [ecx + ecx*8]
        esi = (esi << 4) | 0; // 8d0927: shl esi, 4
        esi = ((esi + ecx) | 0) | 0; // 8d092a: add esi, ecx
        ecx = m.s32((ebx + 0x53) >>> 0); // 8d092c: mov ecx, dword ptr [ebx + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 8d092f: test ecx, ecx
        esi = (((ebp + esi * 4) | 0)) | 0; // 8d0931: lea esi, [ebp + esi*4]
        if (fr === 0) { pc = 30; continue; } // 8d0935: je 0x8d0a49
        { pc = 18; continue; }
      case 18: // 8d093b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d093b, R); }
        ecx = m.s32((esi + 0x53) >>> 0); // 8d093b: mov ecx, dword ptr [esi + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 8d093e: test ecx, ecx
        if (fr === 0) { pc = 30; continue; } // 8d0940: je 0x8d0a49
        { pc = 19; continue; }
      case 19: // 8d0946
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0946, R); }
        fa = (edx & 0xff); fb = 0x2; fk = 0; // 8d0946: cmp dl, 2
        if (fa !== fb) { pc = 21; continue; } // 8d0949: jne 0x8d0956
        { pc = 20; continue; }
      case 20: // 8d094b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d094b, R); }
        eax = ((eax + 0x2d) | 0) | 0; // 8d094b: add eax, 0x2d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d094e: push eax
        eax = (((esp + 0x1c) | 0)) | 0; // 8d094f: lea eax, [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0953: push eax
        { pc = 22; continue; } // 8d0954: jmp 0x8d0960
      case 21: // 8d0956
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0956, R); }
        ecx = (((esp + 0x18) | 0)) | 0; // 8d0956: lea ecx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae2c90); // 8d095a: push 0xae2c90
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8d095f: push ecx
        { pc = 22; continue; }
      case 22: // 8d0960
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0960, R); }
        ecx = (((esp + 0x18) | 0)) | 0; // 8d0960: lea ecx, [esp + 0x18]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0964: call 0x417c10
        edx = m.s32((esi + 0x53) >>> 0); // 8d0969: mov edx, dword ptr [esi + 0x53]
        eax = m.s32(0x9cf4a8); // 8d096c: mov eax, dword ptr [0x9cf4a8]
        fa = m.s32((edx) >>> 0); fb = eax; fk = 2; // 8d0971: cmp dword ptr [edx], eax
        if (fa !== fb) { pc = 25; continue; } // 8d0973: jne 0x8d0999
        { pc = 23; continue; }
      case 23: // 8d0975
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0975, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 8d0975: mov ecx, dword ptr [ebx + 0x53]
        fa = m.s32((ecx) >>> 0); fb = eax; fk = 2; // 8d0978: cmp dword ptr [ecx], eax
        if (fa !== fb) { pc = 25; continue; } // 8d097a: jne 0x8d0999
        { pc = 24; continue; }
      case 24: // 8d097c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d097c, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d097c: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8d0982: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8d0984: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8d0986: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8d0988: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d0989: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d098a: call 0x4d0c60
        edx = eax >> 31; // 8d098f: cdq
        eax = ((eax - edx) | 0) | 0; // 8d0990: sub eax, edx
        eax = (eax >> 1) | 0; // 8d0992: sar eax, 1
        { pc = 31; continue; } // 8d0994: jmp 0x8d0a4b
      case 25: // 8d0999
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0999, R); }
        edx = (((esp + 0x10) | 0)) | 0; // 8d0999: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d099d: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d099e: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ab90, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d099f: call 0x53ab90
        esp = ((esp + 0x8) | 0) | 0; // 8d09a4: add esp, 8
        fa = (eax & 0xff); fb = 0x18; fk = 0; // 8d09a7: cmp al, 0x18
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 30; continue; } // 8d09a9: jge 0x8d0a49
        { pc = 26; continue; }
      case 26: // 8d09af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d09af, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 8d09af: mov eax, dword ptr [ebx + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d09b2: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5446d0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d09b3: call 0x5446d0
        esp = ((esp + 0x4) | 0) | 0; // 8d09b8: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8d09bb: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 8d09bd: je 0x8d0a49
        { pc = 27; continue; }
      case 27: // 8d09c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d09c3, R); }
        ecx = m.s32((esi + 0x53) >>> 0); // 8d09c3: mov ecx, dword ptr [esi + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8d09c6: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5446d0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d09c7: call 0x5446d0
        esp = ((esp + 0x4) | 0) | 0; // 8d09cc: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8d09cf: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 8d09d1: je 0x8d0a49
        { pc = 28; continue; }
      case 28: // 8d09d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d09d3, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d09d3: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8d09d9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8d09db: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8d09dd: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8d09df: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8d09e0: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d09e1: call 0x4d0c60
        edx = eax >> 31; // 8d09e6: cdq
        eax = ((eax - edx) | 0) | 0; // 8d09e7: sub eax, edx
        eax = (eax >> 1) | 0; // 8d09e9: sar eax, 1
        { pc = 31; continue; } // 8d09eb: jmp 0x8d0a4b
      case 29: // 8d09ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d09ed, R); }
        edx = (((esp + 0x20) | 0)) | 0; // 8d09ed: lea edx, [esp + 0x20]
        eax = (((esp + 0x120) | 0)) | 0; // 8d09f1: lea eax, [esp + 0x120]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d09f8: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d09f9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8d09fa: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8d09fb: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8d514); // 8d09fc: push 0xa8d514
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0a01: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8d0a06: add esp, 0x14
        ecx = (((esp + 0x20) | 0)) | 0; // 8d0a09: lea ecx, [esp + 0x20]
        edx = (((esp + 0x120) | 0)) | 0; // 8d0a0d: lea edx, [esp + 0x120]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x372e); // 8d0a14: push 0x372e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8d0a19: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d0a1a: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0a1b: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0a20: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 8d0a21: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8d0a26: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0a2b: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8d0a30: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8d0a31: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 8d0a36: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0a3b: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 8d0a40: add esp, 0x24
        m.w32(0xb67a34, ebp); // 8d0a43: mov dword ptr [0xb67a34], ebp
        { pc = 30; continue; }
      case 30: // 8d0a49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0a49, R); }
        eax = 0; // 8d0a49: xor eax, eax
        { pc = 31; continue; }
      case 31: // 8d0a4b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0a4b, R); }
        ecx = m.s32((esp + 0x220 /*locc*/) >>> 0); // 8d0a4b: mov ecx, dword ptr [esp + 0x220]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8d0a52: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8d0a53: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8d0a54: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8d0a55: pop ebx
        /* fs */ // 8d0a56: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x21c) | 0) | 0; // 8d0a5d: add esp, 0x21c
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8d0a63: ret 0xc
      default: throw new Error(`f_8d0780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8d0780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8d0780_0(R, 0);
  return R.rv;
}
f_8d0780.shared = true;
