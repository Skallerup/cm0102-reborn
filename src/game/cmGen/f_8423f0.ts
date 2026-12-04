// 0x8423f0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 24 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 600a50=13, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=0, 945667=2t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };
const CV4 = { n: 5, thisEcx: false, calleeClean: false };
const CV5 = { n: 2, thisEcx: true, calleeClean: false };
const CV6 = { n: 13, thisEcx: false, calleeClean: false };

function f_8423f0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8423f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8423f0, R); }
        esp = ((esp - 0x208) | 0) | 0; // 8423f0: sub esp, 0x208
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8423f6: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8423f7: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8423f8: push esi
        esi = ecx; // 8423f9: mov esi, ecx
        ebp = 0; // 8423fb: xor ebp, ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8423fd: push edi
        fa = m.s32((esi) >>> 0); fb = ebp; fk = 2; // 8423fe: cmp dword ptr [esi], ebp
        if (fa !== fb) { pc = 4; continue; } // 842400: jne 0x84248d
        { pc = 1; continue; }
      case 1: // 842406
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842406, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x320); // 842406: push 0x320
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944e46, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84240b: call 0x944e46
        esp = ((esp + 0x4) | 0) | 0; // 842410: add esp, 4
        fa = eax; fb = ebp; fk = 2; // 842413: cmp eax, ebp
        m.w32((esi) >>> 0, eax); // 842415: mov dword ptr [esi], eax
        if (fa !== fb) { pc = 3; continue; } // 842417: jne 0x842486
        { pc = 2; continue; }
      case 2: // 842419
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842419, R); }
        eax = (((esp + 0x18) | 0)) | 0; // 842419: lea eax, [esp + 0x18]
        ecx = (((esp + 0x118) | 0)) | 0; // 84241d: lea ecx, [esp + 0x118]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842424: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 842425: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842426: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842427: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa825a4); // 842428: push 0xa825a4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84242d: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 842432: add esp, 0x14
        edx = (((esp + 0x18) | 0)) | 0; // 842435: lea edx, [esp + 0x18]
        eax = (((esp + 0x118) | 0)) | 0; // 842439: lea eax, [esp + 0x118]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1594); // 842440: push 0x1594
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 842445: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842446: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842447: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84244c: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 84244d: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 842452: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842457: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84245c: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 84245d: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 842462: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842467: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 84246c: add esp, 0x24
        m.w32(0xb67a34, ebp); // 84246f: mov dword ptr [0xb67a34], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5cc7d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842475: call 0x5cc7d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a8f60, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84247a: call 0x5a8f60
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 84247f: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 842481: call 0x945934
      case 3: // 842486
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842486, R); }
        m.w32((esi + 0x8) >>> 0, 0x64); // 842486: mov dword ptr [esi + 8], 0x64
        { pc = 4; continue; }
      case 4: // 84248d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84248d, R); }
        fa = m.s32((esi + 0x4) >>> 0); fb = ebp; fk = 2; // 84248d: cmp dword ptr [esi + 4], ebp
        if (fa !== fb) { pc = 8; continue; } // 842490: jne 0x84251e
        { pc = 5; continue; }
      case 5: // 842496
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842496, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x320); // 842496: push 0x320
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944e46, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84249b: call 0x944e46
        esp = ((esp + 0x4) | 0) | 0; // 8424a0: add esp, 4
        fa = eax; fb = ebp; fk = 2; // 8424a3: cmp eax, ebp
        m.w32((esi + 0x4) >>> 0, eax); // 8424a5: mov dword ptr [esi + 4], eax
        if (fa !== fb) { pc = 7; continue; } // 8424a8: jne 0x842517
        { pc = 6; continue; }
      case 6: // 8424aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8424aa, R); }
        ecx = (((esp + 0x118) | 0)) | 0; // 8424aa: lea ecx, [esp + 0x118]
        edx = (((esp + 0x18) | 0)) | 0; // 8424b1: lea edx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8424b5: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8424b6: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8424b7: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8424b8: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa825a4); // 8424b9: push 0xa825a4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8424be: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8424c3: add esp, 0x14
        eax = (((esp + 0x118) | 0)) | 0; // 8424c6: lea eax, [esp + 0x118]
        ecx = (((esp + 0x18) | 0)) | 0; // 8424cd: lea ecx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x159d); // 8424d1: push 0x159d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8424d6: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8424d7: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8424d8: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8424dd: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 8424de: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8424e3: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8424e8: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8424ed: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8424ee: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 8424f3: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8424f8: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 8424fd: add esp, 0x24
        m.w32(0xb67a34, ebp); // 842500: mov dword ptr [0xb67a34], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5cc7d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842506: call 0x5cc7d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a8f60, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84250b: call 0x5a8f60
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 842510: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 842512: call 0x945934
      case 7: // 842517
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842517, R); }
        m.w32((esi + 0xc) >>> 0, 0x64); // 842517: mov dword ptr [esi + 0xc], 0x64
        { pc = 8; continue; }
      case 8: // 84251e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84251e, R); }
        eax = m.s32((esi) >>> 0); // 84251e: mov eax, dword ptr [esi]
        edi = m.s32((esp + 0x220 /*arg1*/) >>> 0); // 842520: mov edi, dword ptr [esp + 0x220]
        ebx = m.s32((esp + 0x21c /*arg0*/) >>> 0); // 842527: mov ebx, dword ptr [esp + 0x21c]
        fa = eax; fb = ebp; fk = 2; // 84252e: cmp eax, ebp
        if (fa === fb) { pc = 13; continue; } // 842530: je 0x84256d
        { pc = 9; continue; }
      case 9: // 842532
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842532, R); }
        edx = m.s32((ebx) >>> 0); // 842532: mov edx, dword ptr [ebx]
        fa = edi; fb = ebp; fk = 2; // 842534: cmp edi, ebp
        m.w32((esp + 0x10 /*loc208*/) >>> 0, edx); // 842536: mov dword ptr [esp + 0x10], edx
        if (fa === fb) { pc = 11; continue; } // 84253a: je 0x842544
        { pc = 10; continue; }
      case 10: // 84253c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84253c, R); }
        ecx = m.s32((edi) >>> 0); // 84253c: mov ecx, dword ptr [edi]
        m.w32((esp + 0x14 /*loc204*/) >>> 0, ecx); // 84253e: mov dword ptr [esp + 0x14], ecx
        { pc = 12; continue; } // 842542: jmp 0x84254c
      case 11: // 842544
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842544, R); }
        m.w32((esp + 0x14 /*loc204*/) >>> 0, -1); // 842544: mov dword ptr [esp + 0x14], 0xffffffff
        { pc = 12; continue; }
      case 12: // 84254c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84254c, R); }
        edx = m.s32((esi + 0x10) >>> 0); // 84254c: mov edx, dword ptr [esi + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 84254f: push 0x757ea0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 842554: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 842556: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842557: push eax
        eax = (((esp + 0x20) | 0)) | 0; // 842558: lea eax, [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84255c: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84255d: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 842562: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 842565: test eax, eax
        if (fr !== 0) { pc = 23; continue; } // 842567: jne 0x842733
        { pc = 13; continue; }
      case 13: // 84256d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84256d, R); }
        eax = m.s32((esi + 0x8) >>> 0); // 84256d: mov eax, dword ptr [esi + 8]
        ecx = m.s32((esi + 0x10) >>> 0); // 842570: mov ecx, dword ptr [esi + 0x10]
        fa = eax; fb = ecx; fk = 2; // 842573: cmp eax, ecx
        if (fa !== fb) { pc = 17; continue; } // 842575: jne 0x842605
        { pc = 14; continue; }
      case 14: // 84257b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84257b, R); }
        edx = m.s32((esi) >>> 0); // 84257b: mov edx, dword ptr [esi]
        ecx = (((eax * 8 + 0x320) | 0)) | 0; // 84257d: lea ecx, [eax*8 + 0x320]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 842584: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 842585: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945667, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842586: call 0x945667
        esp = ((esp + 0x8) | 0) | 0; // 84258b: add esp, 8
        fa = eax; fb = ebp; fk = 2; // 84258e: cmp eax, ebp
        m.w32((esi) >>> 0, eax); // 842590: mov dword ptr [esi], eax
        if (fa !== fb) { pc = 16; continue; } // 842592: jne 0x842601
        { pc = 15; continue; }
      case 15: // 842594
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842594, R); }
        eax = (((esp + 0x118) | 0)) | 0; // 842594: lea eax, [esp + 0x118]
        ecx = (((esp + 0x18) | 0)) | 0; // 84259b: lea ecx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84259f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8425a0: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8425a1: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8425a2: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa825a4); // 8425a3: push 0xa825a4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8425a8: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8425ad: add esp, 0x14
        edx = (((esp + 0x118) | 0)) | 0; // 8425b0: lea edx, [esp + 0x118]
        eax = (((esp + 0x18) | 0)) | 0; // 8425b7: lea eax, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x15b5); // 8425bb: push 0x15b5
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8425c0: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8425c1: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8425c2: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8425c7: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 8425c8: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8425cd: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8425d2: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8425d7: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8425d8: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 8425dd: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8425e2: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 8425e7: add esp, 0x24
        m.w32(0xb67a34, ebp); // 8425ea: mov dword ptr [0xb67a34], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5cc7d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8425f0: call 0x5cc7d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a8f60, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8425f5: call 0x5a8f60
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8425fa: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 8425fc: call 0x945934
      case 16: // 842601
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842601, R); }
        m.w32((esi + 0x8) >>> 0, (m.s32((esi + 0x8) >>> 0) + 0x64) | 0); // 842601: add dword ptr [esi + 8], 0x64
        { pc = 17; continue; }
      case 17: // 842605
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842605, R); }
        eax = m.s32((esi + 0xc) >>> 0); // 842605: mov eax, dword ptr [esi + 0xc]
        ecx = m.s32((esi + 0x14) >>> 0); // 842608: mov ecx, dword ptr [esi + 0x14]
        fa = eax; fb = ecx; fk = 2; // 84260b: cmp eax, ecx
        if (fa !== fb) { pc = 21; continue; } // 84260d: jne 0x84269f
        { pc = 18; continue; }
      case 18: // 842613
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842613, R); }
        edx = m.s32((esi + 0x4) >>> 0); // 842613: mov edx, dword ptr [esi + 4]
        ecx = (((eax * 8 + 0x320) | 0)) | 0; // 842616: lea ecx, [eax*8 + 0x320]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84261d: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84261e: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945667, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84261f: call 0x945667
        esp = ((esp + 0x8) | 0) | 0; // 842624: add esp, 8
        fa = eax; fb = ebp; fk = 2; // 842627: cmp eax, ebp
        m.w32((esi + 0x4) >>> 0, eax); // 842629: mov dword ptr [esi + 4], eax
        if (fa !== fb) { pc = 20; continue; } // 84262c: jne 0x84269b
        { pc = 19; continue; }
      case 19: // 84262e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84262e, R); }
        eax = (((esp + 0x118) | 0)) | 0; // 84262e: lea eax, [esp + 0x118]
        ecx = (((esp + 0x18) | 0)) | 0; // 842635: lea ecx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842639: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84263a: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84263b: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84263c: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa825a4); // 84263d: push 0xa825a4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842642: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 842647: add esp, 0x14
        edx = (((esp + 0x118) | 0)) | 0; // 84264a: lea edx, [esp + 0x118]
        eax = (((esp + 0x18) | 0)) | 0; // 842651: lea eax, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x15be); // 842655: push 0x15be
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84265a: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84265b: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84265c: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842661: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 842662: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 842667: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84266c: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842671: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 842672: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 842677: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84267c: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 842681: add esp, 0x24
        m.w32(0xb67a34, ebp); // 842684: mov dword ptr [0xb67a34], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5cc7d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84268a: call 0x5cc7d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a8f60, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84268f: call 0x5a8f60
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 842694: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 842696: call 0x945934
      case 20: // 84269b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84269b, R); }
        m.w32((esi + 0xc) >>> 0, (m.s32((esi + 0xc) >>> 0) + 0x64) | 0); // 84269b: add dword ptr [esi + 0xc], 0x64
        { pc = 21; continue; }
      case 21: // 84269f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84269f, R); }
        ecx = m.s32((esi + 0x10) >>> 0); // 84269f: mov ecx, dword ptr [esi + 0x10]
        edx = m.s32((esi) >>> 0); // 8426a2: mov edx, dword ptr [esi]
        eax = m.s32((ebx) >>> 0); // 8426a4: mov eax, dword ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 8426a6: push 0x757ea0
        m.w32((edx + ecx * 8) >>> 0, eax); // 8426ab: mov dword ptr [edx + ecx*8], eax
        ecx = m.s32((esi + 0x10) >>> 0); // 8426ae: mov ecx, dword ptr [esi + 0x10]
        edx = m.s32((esi) >>> 0); // 8426b1: mov edx, dword ptr [esi]
        eax = m.s32((edi) >>> 0); // 8426b3: mov eax, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 8426b5: push 8
        m.w32((edx + ecx * 8 + 0x4) >>> 0, eax); // 8426b7: mov dword ptr [edx + ecx*8 + 4], eax
        edx = m.s32((esi + 0x10) >>> 0); // 8426bb: mov edx, dword ptr [esi + 0x10]
        ecx = m.s32((esi) >>> 0); // 8426be: mov ecx, dword ptr [esi]
        edx = ((edx + 1) | 0) | 0; // 8426c0: inc edx
        eax = edx; // 8426c1: mov eax, edx
        m.w32((esi + 0x10) >>> 0, edx); // 8426c3: mov dword ptr [esi + 0x10], edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8426c6: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8426c7: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945333, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8426c8: call 0x945333
        edx = m.s32((esi + 0x14) >>> 0); // 8426cd: mov edx, dword ptr [esi + 0x14]
        eax = m.s32((esi + 0x4) >>> 0); // 8426d0: mov eax, dword ptr [esi + 4]
        ecx = m.s32((ebx) >>> 0); // 8426d3: mov ecx, dword ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x844740); // 8426d5: push 0x844740
        m.w32((eax + edx * 8) >>> 0, ecx); // 8426da: mov dword ptr [eax + edx*8], ecx
        edx = m.s32((esi + 0x14) >>> 0); // 8426dd: mov edx, dword ptr [esi + 0x14]
        eax = m.s32((esi + 0x4) >>> 0); // 8426e0: mov eax, dword ptr [esi + 4]
        ecx = m.s32((edi) >>> 0); // 8426e3: mov ecx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 8426e5: push 8
        m.w32((eax + edx * 8 + 0x4) >>> 0, ecx); // 8426e7: mov dword ptr [eax + edx*8 + 4], ecx
        eax = m.s32((esi + 0x14) >>> 0); // 8426eb: mov eax, dword ptr [esi + 0x14]
        edx = m.s32((esi + 0x4) >>> 0); // 8426ee: mov edx, dword ptr [esi + 4]
        eax = ((eax + 1) | 0) | 0; // 8426f1: inc eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8426f2: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8426f3: push edx
        m.w32((esi + 0x14) >>> 0, eax); // 8426f4: mov dword ptr [esi + 0x14], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945333, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8426f7: call 0x945333
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8426fc: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8426fd: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8426fe: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842700: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842701: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842702: call 0x600a50
        esp = ((esp + 0x34) | 0) | 0; // 842707: add esp, 0x34
        fr = (eax & eax) | 0; fk = 10; // 84270a: test eax, eax
        if (fr !== 0) { pc = 23; continue; } // 84270c: jne 0x842733
        { pc = 22; continue; }
      case 22: // 84270e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84270e, R); }
        eax = m.s32((ebx) >>> 0); // 84270e: mov eax, dword ptr [ebx]
        edx = m.s32(0xae2d0c /*ROWS*/); // 842710: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 842716: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 842719: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 84271c: sub ecx, eax
        eax = (eax & -256) | (((m.u8((ecx + edx + 0xb) >>> 0)) & 0xff) << 0); // 84271e: mov al, byte ptr [ecx + edx + 0xb]
        ecx = (((ecx + edx + 0xb) | 0)) | 0; // 842722: lea ecx, [ecx + edx + 0xb]
        edx = (edx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 842726: mov dl, al
        edx = (edx & -256) | (((((edx & 0xff) + 1) & 0xff) & 0xff) << 0); // 842728: inc dl
        edx = (edx & -256) | (((((edx & 0xff) ^ (eax & 0xff)) & 0xff) & 0xff) << 0); // 84272a: xor dl, al
        edx = (edx & -256) | (((((edx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 84272c: and dl, 0xf
        edx = (edx & -256) | (((((edx & 0xff) ^ (eax & 0xff)) & 0xff) & 0xff) << 0); // 84272f: xor dl, al
        m.w8((ecx) >>> 0, (edx & 0xff)); // 842731: mov byte ptr [ecx], dl
        { pc = 23; continue; }
      case 23: // 842733
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842733, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842733: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842734: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842735: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842736: pop ebx
        esp = ((esp + 0x208) | 0) | 0; // 842737: add esp, 0x208
        R.retN = 2; R.rv = eax; pc = -1; break out; // 84273d: ret 8
      default: throw new Error(`f_8423f0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8423f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8423f0_0(R, 0);
  return R.rv;
}
f_8423f0.shared = true;
