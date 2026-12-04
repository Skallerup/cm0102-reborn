// 0x8c7560 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 15 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 53d740=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };
const CV3 = { n: 2, thisEcx: false, calleeClean: false };
const CV4 = { n: 1, thisEcx: false, calleeClean: true };
const CV5 = { n: 5, thisEcx: false, calleeClean: false };

function f_8c7560_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8c7560
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7560, R); }
        eax = m.s32((esp + 0x8 /*arg1*/) >>> 0); // 8c7560: mov eax, dword ptr [esp + 8]
        esp = ((esp - 0x210) | 0) | 0; // 8c7564: sub esp, 0x210
        fr = (eax & eax) | 0; fk = 10; // 8c756a: test eax, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c756c: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8c756d: push edi
        edi = ecx; // 8c756e: mov edi, ecx
        if (fr === 0) { pc = 4; continue; } // 8c7570: je 0x8c75e0
        { pc = 1; continue; }
      case 1: // 8c7572
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7572, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 8c7572: mov eax, dword ptr [eax + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 8c7575: test eax, eax
        if (fr === 0) { pc = 4; continue; } // 8c7577: je 0x8c75e0
        { pc = 2; continue; }
      case 2: // 8c7579
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7579, R); }
        esi = m.s32((esp + 0x21c /*arg0*/) >>> 0); // 8c7579: mov esi, dword ptr [esp + 0x21c]
        fr = (esi & esi) | 0; fk = 10; // 8c7580: test esi, esi
        if (fr !== 0) { pc = 5; continue; } // 8c7582: jne 0x8c75ed
        { pc = 3; continue; }
      case 3: // 8c7584
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7584, R); }
        eax = (((esp + 0x18) | 0)) | 0; // 8c7584: lea eax, [esp + 0x18]
        ecx = (((esp + 0x118) | 0)) | 0; // 8c7588: lea ecx, [esp + 0x118]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c758f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c7590: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c7591: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c7592: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8d514); // 8c7593: push 0xa8d514
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7598: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8c759d: add esp, 0x14
        edx = (((esp + 0x18) | 0)) | 0; // 8c75a0: lea edx, [esp + 0x18]
        eax = (((esp + 0x118) | 0)) | 0; // 8c75a4: lea eax, [esp + 0x118]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1c23); // 8c75ab: push 0x1c23
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8c75b0: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c75b1: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c75b2: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c75b7: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 8c75b8: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8c75bd: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c75c2: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c75c7: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8c75c8: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 8c75cd: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c75d2: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 8c75d7: add esp, 0x24
        m.w32(0xb67a34, esi); // 8c75da: mov dword ptr [0xb67a34], esi
        { pc = 4; continue; }
      case 4: // 8c75e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c75e0, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c75e0: pop edi
        eax = 0; // 8c75e1: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c75e3: pop esi
        esp = ((esp + 0x210) | 0) | 0; // 8c75e4: add esp, 0x210
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c75ea: ret 0xc
      case 5: // 8c75ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c75ed, R); }
        fa = m.u8((eax + 0x76) >>> 0); fb = 0xe; fk = 0; // 8c75ed: cmp byte ptr [eax + 0x76], 0xe
        if (fa !== fb) { pc = 4; continue; } // 8c75f1: jne 0x8c75e0
        { pc = 6; continue; }
      case 6: // 8c75f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c75f3, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8c75f3: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c75f5: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d740, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c75f6: call 0x53d740
        esp = ((esp + 0x8) | 0) | 0; // 8c75fb: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 8c75fe: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 8c7600: jne 0x8c75e0
        { pc = 7; continue; }
      case 7: // 8c7602
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7602, R); }
        eax = m.s32((esp + 0x224 /*arg2*/) >>> 0); // 8c7602: mov eax, dword ptr [esp + 0x224]
        fr = (eax & eax) | 0; fk = 10; // 8c7609: test eax, eax
        if (fr === 0) { pc = 9; continue; } // 8c760b: je 0x8c761d
        { pc = 8; continue; }
      case 8: // 8c760d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c760d, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c760d: pop edi
        eax = 0x1; // 8c760e: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7613: pop esi
        esp = ((esp + 0x210) | 0) | 0; // 8c7614: add esp, 0x210
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c761a: ret 0xc
      case 9: // 8c761d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c761d, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8c761d: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c7623: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7624: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8c7629: test eax, eax
        if (fr === 0) { pc = 14; continue; } // 8c762b: je 0x8c767e
        { pc = 10; continue; }
      case 10: // 8c762d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c762d, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8c762d: mov cl, byte ptr [eax + 0x35]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8c7630: and cl, 0x3f
        fa = (ecx & 0xff); fb = 0x2; fk = 0; // 8c7633: cmp cl, 2
        if (fa !== fb) { pc = 14; continue; } // 8c7636: jne 0x8c767e
        { pc = 11; continue; }
      case 11: // 8c7638
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7638, R); }
        eax = m.s32((esi) >>> 0); // 8c7638: mov eax, dword ptr [esi]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 8c763a: mov ecx, dword ptr [0xae2364]
        fa = eax; fb = ecx; fk = 2; // 8c7640: cmp eax, ecx
        if (fa >= fb) { pc = 14; continue; } // 8c7642: jge 0x8c767e
        { pc = 12; continue; }
      case 12: // 8c7644
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7644, R); }
        edx = m.s32((edi + 0x86e) >>> 0); // 8c7644: mov edx, dword ptr [edi + 0x86e]
        fr = (m.u8((edx + eax * 8) >>> 0) & 0x20) & 0xff; fk = 8; // 8c764a: test byte ptr [edx + eax*8], 0x20
        if (fr === 0) { pc = 14; continue; } // 8c764e: je 0x8c767e
        { pc = 13; continue; }
      case 13: // 8c7650
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7650, R); }
        ecx = m.s32((edi + 0x93a) >>> 0); // 8c7650: mov ecx, dword ptr [edi + 0x93a]
        m.w32((esp + 0x8 /*loc210*/) >>> 0, eax); // 8c7656: mov dword ptr [esp + 8], eax
        eax = m.s32((edi + 0x93e) >>> 0); // 8c765a: mov eax, dword ptr [edi + 0x93e]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8e55c0); // 8c7660: push 0x8e55c0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xe); // 8c7665: push 0xe
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7667: push eax
        edx = (((esp + 0x14) | 0)) | 0; // 8c7668: lea edx, [esp + 0x14]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c766c: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8c766d: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c766e: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 8c7673: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 8c7676: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 8c7678: jne 0x8c75e0
        { pc = 14; continue; }
      case 14: // 8c767e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c767e, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c767e: pop edi
        eax = 0x1; // 8c767f: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7684: pop esi
        esp = ((esp + 0x210) | 0) | 0; // 8c7685: add esp, 0x210
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8c768b: ret 0xc
      default: throw new Error(`f_8c7560: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8c7560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8c7560_0(R, 0);
  return R.rv;
}
f_8c7560.shared = true;
