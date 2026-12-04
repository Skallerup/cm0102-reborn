// 0x8c5fc0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 30 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 68d0d0=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 0, thisEcx: true, calleeClean: false };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };

function f_8c5fc0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8c5fc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5fc0, R); }
        esp = ((esp - 0xc) | 0) | 0; // 8c5fc0: sub esp, 0xc
        eax = m.s32((esp + 0x10 /*arg0*/) >>> 0); // 8c5fc3: mov eax, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c5fc7: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c5fc8: push esi
        esi = 0; // 8c5fc9: xor esi, esi
        fa = eax; fb = esi; fk = 2; // 8c5fcb: cmp eax, esi
        ebp = ecx; // 8c5fcd: mov ebp, ecx
        m.w32((esp + 0x8 /*locc*/) >>> 0, esi); // 8c5fcf: mov dword ptr [esp + 8], esi
        if (fa === fb) { pc = 3; continue; } // 8c5fd3: je 0x8c5feb
        { pc = 1; continue; }
      case 1: // 8c5fd5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5fd5, R); }
        ecx = m.s32((eax) >>> 0); // 8c5fd5: mov ecx, dword ptr [eax]
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 8c5fd7: mov edx, dword ptr [0xae2364]
        fa = ecx; fb = edx; fk = 2; // 8c5fdd: cmp ecx, edx
        if (fa < fb) { pc = 3; continue; } // 8c5fdf: jl 0x8c5feb
        { pc = 2; continue; }
      case 2: // 8c5fe1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5fe1, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fe1: pop esi
        eax = 0; // 8c5fe2: xor eax, eax
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fe4: pop ebp
        esp = ((esp + 0xc) | 0) | 0; // 8c5fe5: add esp, 0xc
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c5fe8: ret 8
      case 3: // 8c5feb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5feb, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8c5feb: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c5ff1: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5ff2: call 0x4cf5a0
        fa = eax; fb = esi; fk = 2; // 8c5ff7: cmp eax, esi
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8c5ff9: mov dword ptr [0xae1080], eax
        if (fa === fb) { pc = 5; continue; } // 8c5ffe: je 0x8c601a
        { pc = 4; continue; }
      case 4: // 8c6000
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6000, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8c6000: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 8c6003: mov ecx, dword ptr [0xae23b4]
        ecx = ((ecx + eax) | 0) | 0; // 8c6009: add ecx, eax
        edx = (((eax + eax * 8) | 0)) | 0; // 8c600b: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 8c600e: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 8c6011: add edx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 8c6013: lea eax, [ecx + edx*4]
        fa = eax; fb = esi; fk = 2; // 8c6016: cmp eax, esi
        if (fa !== fb) { pc = 6; continue; } // 8c6018: jne 0x8c6024
        { pc = 5; continue; }
      case 5: // 8c601a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c601a, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c601a: pop esi
        eax = 0; // 8c601b: xor eax, eax
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c601d: pop ebp
        esp = ((esp + 0xc) | 0) | 0; // 8c601e: add esp, 0xc
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c6021: ret 8
      case 6: // 8c6024
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6024, R); }
        edx = m.s32((eax) >>> 0); // 8c6024: mov edx, dword ptr [eax]
        eax = m.s32((ebp + 0x10) >>> 0); // 8c6026: mov eax, dword ptr [ebp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8c6029: push ebx
        ebx = m.s32((ebp + 0xc) >>> 0); // 8c602a: mov ebx, dword ptr [ebp + 0xc]
        fa = eax; fb = esi; fk = 2; // 8c602d: cmp eax, esi
        m.w32((esp + 0x14 /*loc4*/) >>> 0, edx); // 8c602f: mov dword ptr [esp + 0x14], edx
        m.w32((esp + 0x10 /*loc8*/) >>> 0, esi); // 8c6033: mov dword ptr [esp + 0x10], esi
        if (fa <= fb) { pc = 29; continue; } // 8c6037: jle 0x8c60e5
        { pc = 7; continue; }
      case 7: // 8c603d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c603d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8c603d: push edi
        { pc = 8; continue; }
      case 8: // 8c603e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c603e, R); }
        esi = m.s32((ebx) >>> 0); // 8c603e: mov esi, dword ptr [ebx]
        fr = (esi & esi) | 0; fk = 10; // 8c6040: test esi, esi
        if (fr === 0) { pc = 27; continue; } // 8c6042: je 0x8c60cd
        { pc = 9; continue; }
      case 9: // 8c6048
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6048, R); }
        eax = m.s32((esp + 0x18 /*loc4*/) >>> 0); // 8c6048: mov eax, dword ptr [esp + 0x18]
        ecx = m.s32((esi + 0x8) >>> 0); // 8c604c: mov ecx, dword ptr [esi + 8]
        fa = ecx; fb = eax; fk = 2; // 8c604f: cmp ecx, eax
        if (fa !== fb) { pc = 27; continue; } // 8c6051: jne 0x8c60cd
        { pc = 10; continue; }
      case 10: // 8c6053
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6053, R); }
        ecx = m.s32((esi + 0x20) >>> 0); // 8c6053: mov ecx, dword ptr [esi + 0x20]
        edx = m.s32((ebp) >>> 0); // 8c6056: mov edx, dword ptr [ebp]
        edi = (((esi + 0x20) | 0)) | 0; // 8c6059: lea edi, [esi + 0x20]
        ecx = m.s32((edx + ecx * 4) >>> 0); // 8c605c: mov ecx, dword ptr [edx + ecx*4]
        fr = (ecx & ecx) | 0; fk = 10; // 8c605f: test ecx, ecx
        if (fr === 0) { pc = 27; continue; } // 8c6061: je 0x8c60cd
        { pc = 11; continue; }
      case 11: // 8c6063
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6063, R); }
        eax = (eax & -256) | (((m.u8((ecx + 0x2c) >>> 0)) & 0xff) << 0); // 8c6063: mov al, byte ptr [ecx + 0x2c]
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8c6066: cmp al, 2
        if (fa === fb) { pc = 17; continue; } // 8c6068: je 0x8c607e
        { pc = 12; continue; }
      case 12: // 8c606a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c606a, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8c606a: cmp al, 3
        if (fa === fb) { pc = 17; continue; } // 8c606c: je 0x8c607e
        { pc = 13; continue; }
      case 13: // 8c606e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c606e, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 8c606e: cmp al, 0x14
        if (fa === fb) { pc = 17; continue; } // 8c6070: je 0x8c607e
        { pc = 14; continue; }
      case 14: // 8c6072
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6072, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8c6072: cmp al, 0xf
        if (fa === fb) { pc = 18; continue; } // 8c6074: je 0x8c6082
        { pc = 15; continue; }
      case 15: // 8c6076
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6076, R); }
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 8c6076: cmp al, 0x10
        if (fa === fb) { pc = 17; continue; } // 8c6078: je 0x8c607e
        { pc = 16; continue; }
      case 16: // 8c607a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c607a, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8c607a: cmp al, 4
        if (fa !== fb) { pc = 19; continue; } // 8c607c: jne 0x8c6088
        { pc = 17; continue; }
      case 17: // 8c607e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c607e, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8c607e: cmp al, 0xf
        if (fa !== fb) { pc = 27; continue; } // 8c6080: jne 0x8c60cd
        { pc = 18; continue; }
      case 18: // 8c6082
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6082, R); }
        fa = m.u8((ecx + 0x2e) >>> 0); fb = 0x3; fk = 0; // 8c6082: cmp byte ptr [ecx + 0x2e], 3
        if (fa >= fb) { pc = 27; continue; } // 8c6086: jae 0x8c60cd
        { pc = 19; continue; }
      case 19: // 8c6088
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c6088, R); }
        eax = m.s32((esi + 0x4) >>> 0); // 8c6088: mov eax, dword ptr [esi + 4]
        fr = (eax & eax) | 0; fk = 10; // 8c608b: test eax, eax
        if (fr === 0) { pc = 27; continue; } // 8c608d: je 0x8c60cd
        { pc = 20; continue; }
      case 20: // 8c608f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c608f, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 8c608f: mov ecx, dword ptr [eax + 2]
        m.w32((eax + 0xa) >>> 0, ecx); // 8c6092: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((esi + 0x4) >>> 0); // 8c6095: mov ecx, dword ptr [esi + 4]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c6098: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8c609d: test eax, eax
        if (fr === 0) { pc = 27; continue; } // 8c609f: je 0x8c60cd
        { pc = 21; continue; }
      case 21: // 8c60a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60a1, R); }
        edx = m.s32((eax) >>> 0); // 8c60a1: mov edx, dword ptr [eax]
        eax = m.s32((esp + 0x20 /*arg0*/) >>> 0); // 8c60a3: mov eax, dword ptr [esp + 0x20]
        fa = edx; fb = m.s32((eax) >>> 0); fk = 2; // 8c60a7: cmp edx, dword ptr [eax]
        if (fa === fb) { pc = 24; continue; } // 8c60a9: je 0x8c60b9
        { pc = 22; continue; }
      case 22: // 8c60ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60ab, R); }
        ecx = m.s32((esi + 0x4) >>> 0); // 8c60ab: mov ecx, dword ptr [esi + 4]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c60ae: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8c60b3: test eax, eax
        if (fr !== 0) { pc = 21; continue; } // 8c60b5: jne 0x8c60a1
        { pc = 23; continue; }
      case 23: // 8c60b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60b7, R); }
        { pc = 27; continue; } // 8c60b7: jmp 0x8c60cd
      case 24: // 8c60b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60b9, R); }
        ecx = m.s32((esp + 0x24 /*arg1*/) >>> 0); // 8c60b9: mov ecx, dword ptr [esp + 0x24]
        fr = (ecx & ecx) | 0; fk = 10; // 8c60bd: test ecx, ecx
        if (fr === 0) { pc = 26; continue; } // 8c60bf: je 0x8c60c9
        { pc = 25; continue; }
      case 25: // 8c60c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60c1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 8c60c1: push 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8c60c3: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c60c4: call 0x68d0d0
        { pc = 26; continue; }
      case 26: // 8c60c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60c9, R); }
        m.w32((esp + 0x10 /*locc*/) >>> 0, (m.s32((esp + 0x10 /*locc*/) >>> 0) + 1) | 0); // 8c60c9: inc dword ptr [esp + 0x10]
        { pc = 27; continue; }
      case 27: // 8c60cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60cd, R); }
        eax = m.s32((esp + 0x14 /*loc8*/) >>> 0); // 8c60cd: mov eax, dword ptr [esp + 0x14]
        ecx = m.s32((ebp + 0x10) >>> 0); // 8c60d1: mov ecx, dword ptr [ebp + 0x10]
        eax = ((eax + 1) | 0) | 0; // 8c60d4: inc eax
        ebx = ((ebx + 0x4) | 0) | 0; // 8c60d5: add ebx, 4
        fa = eax; fb = ecx; fk = 2; // 8c60d8: cmp eax, ecx
        m.w32((esp + 0x14 /*loc8*/) >>> 0, eax); // 8c60da: mov dword ptr [esp + 0x14], eax
        if (fa < fb) { pc = 8; continue; } // 8c60de: jl 0x8c603e
        { pc = 28; continue; }
      case 28: // 8c60e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60e4, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c60e4: pop edi
        { pc = 29; continue; }
      case 29: // 8c60e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c60e5, R); }
        eax = m.s32((esp + 0xc /*locc*/) >>> 0); // 8c60e5: mov eax, dword ptr [esp + 0xc]
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c60e9: pop ebx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c60ea: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c60eb: pop ebp
        esp = ((esp + 0xc) | 0) | 0; // 8c60ec: add esp, 0xc
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c60ef: ret 8
      default: throw new Error(`f_8c5fc0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8c5fc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8c5fc0_0(R, 0);
  return R.rv;
}
f_8c5fc0.shared = true;
