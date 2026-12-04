// 0x4d42d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 35 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d1600=6tc, 544520=2, 5e8290=9, 600a50=5, 867b50=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: false, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };
const CV4 = { n: 2, thisEcx: true, calleeClean: true };
const CV5 = { n: 0, thisEcx: true, calleeClean: false };
const CV6 = { n: 6, thisEcx: true, calleeClean: true };
const CV7 = { n: 2, thisEcx: false, calleeClean: false };

function f_4d42d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4d42d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d42d0, R); }
        esp = ((esp - 0x200) | 0) | 0; // 4d42d0: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d42d6: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d42d7: push ebp
        ebp = m.s32((esp + 0x214 /*arg2*/) >>> 0); // 4d42d8: mov ebp, dword ptr [esp + 0x214]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4d42df: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d42e0: push edi
        edi = ecx; // 4d42e1: mov edi, ecx
        fr = (ebp & ebp) | 0; fk = 10; // 4d42e3: test ebp, ebp
        if (fr !== 0) { pc = 2; continue; } // 4d42e5: jne 0x4d42eb
        { pc = 1; continue; }
      case 1: // 4d42e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d42e7, R); }
        eax = 0; // 4d42e7: xor eax, eax
        { pc = 7; continue; } // 4d42e9: jmp 0x4d4323
      case 2: // 4d42eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d42eb, R); }
        eax = m.s32((ebp) >>> 0); // 4d42eb: mov eax, dword ptr [ebp]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 4d42ee: mov ecx, dword ptr [0xae2364]
        fa = eax; fb = ecx; fk = 2; // 4d42f4: cmp eax, ecx
        if (fa < fb) { pc = 4; continue; } // 4d42f6: jl 0x4d42fc
        { pc = 3; continue; }
      case 3: // 4d42f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d42f8, R); }
        eax = 0; // 4d42f8: xor eax, eax
        { pc = 7; continue; } // 4d42fa: jmp 0x4d4323
      case 4: // 4d42fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d42fc, R); }
        edx = m.s32(0xae2d0c /*ROWS*/); // 4d42fc: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 4d4302: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 4d4305: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 4d4308: sub ecx, eax
        eax = m.s32((ecx + edx) >>> 0); // 4d430a: mov eax, dword ptr [ecx + edx]
        fr = (eax & eax) | 0; fk = 10; // 4d430d: test eax, eax
        if (!(((fr) | 0) < 0)) { pc = 6; continue; } // 4d430f: jge 0x4d4315
        { pc = 5; continue; }
      case 5: // 4d4311
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4311, R); }
        eax = 0; // 4d4311: xor eax, eax
        { pc = 7; continue; } // 4d4313: jmp 0x4d4323
      case 6: // 4d4315
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4315, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 4d4315: mov ecx, dword ptr [0xae1050]
        eax = (((eax + eax * 4) | 0)) | 0; // 4d431b: lea eax, [eax + eax*4]
        eax = (eax << 4) | 0; // 4d431e: shl eax, 4
        eax = ((eax + m.s32((ecx /*contractMgr.contracts*/) >>> 0)) | 0) | 0; // 4d4321: add eax, dword ptr [ecx]
        { pc = 7; continue; }
      case 7: // 4d4323
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4323, R); }
        fr = (eax & eax) | 0; fk = 10; // 4d4323: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 4d4325: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 9; continue; } // 4d432a: je 0x4d4344
        { pc = 8; continue; }
      case 8: // 4d432c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d432c, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 4d432c: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 4d432f: mov ecx, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 4d4335: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 4d4338: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 4d433b: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 4d433d: add ecx, eax
        esi = (((ecx + edx * 4) | 0)) | 0; // 4d433f: lea esi, [ecx + edx*4]
        { pc = 10; continue; } // 4d4342: jmp 0x4d4346
      case 9: // 4d4344
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4344, R); }
        esi = 0; // 4d4344: xor esi, esi
        { pc = 10; continue; }
      case 10: // 4d4346
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4346, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4346: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4348: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d434a: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d434c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4d434e: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d434f: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 4d4354: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 4d4357: test eax, eax
        if (fr !== 0) { pc = 12; continue; } // 4d4359: jne 0x4d43ce
        { pc = 11; continue; }
      case 11: // 4d435b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d435b, R); }
        edx = (((esp + 0x10) | 0)) | 0; // 4d435b: lea edx, [esp + 0x10]
        eax = (((esp + 0x110) | 0)) | 0; // 4d435f: lea eax, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4366: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4367: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4368: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d436a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a8190); // 4d436c: push 0x9a8190
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4371: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 4d4376: add esp, 0x14
        ecx = (((esp + 0x10) | 0)) | 0; // 4d4379: lea ecx, [esp + 0x10]
        edx = (((esp + 0x110) | 0)) | 0; // 4d437d: lea edx, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1f28); // 4d4384: push 0x1f28
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4389: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d438a: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d438b: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4390: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 4d4391: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 4d4396: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d439b: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d43a0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 4d43a2: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 4d43a7: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d43ac: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 4d43b1: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 4d43b4: mov dword ptr [0xb67a34], 0
        eax = m.s32((ebp + 0x52) >>> 0); // 4d43be: mov eax, dword ptr [ebp + 0x52]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d43c1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d43c2: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d43c3: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d43c4: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 4d43c5: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d43cb: ret 0xc
      case 12: // 4d43ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d43ce, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4d43ce: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d43cf: push ebp
        ecx = edi; // 4d43d0: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d43d2: call 0x4cf5f0
        esi = eax; // 4d43d7: mov esi, eax
        fr = (esi & esi) | 0; fk = 10; // 4d43d9: test esi, esi
        if (fr === 0) { pc = 34; continue; } // 4d43db: je 0x4d44c5
        { pc = 13; continue; }
      case 13: // 4d43e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d43e1, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 4d43e1: mov al, byte ptr [esi + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 4d43e4: and al, 0x3f
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 4d43e6: cmp al, 2
        if (fa !== fb) { pc = 34; continue; } // 4d43e8: jne 0x4d44c5
        { pc = 14; continue; }
      case 14: // 4d43ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d43ee, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x49) >>> 0)) & 0xff) << 0); // 4d43ee: mov al, byte ptr [esi + 0x49]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 4d43f1: test al, al
        if (fr !== 0) { pc = 34; continue; } // 4d43f3: jne 0x4d44c5
        { pc = 15; continue; }
      case 15: // 4d43f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d43f9, R); }
        ebx = m.s32((ebp + 0x52) >>> 0); // 4d43f9: mov ebx, dword ptr [ebp + 0x52]
        ecx = esi; // 4d43fc: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x867b50, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d43fe: call 0x867b50
        fr = (eax & eax) | 0; fk = 10; // 4d4403: test eax, eax
        if (fr === 0) { pc = 18; continue; } // 4d4405: je 0x4d4410
        { pc = 16; continue; }
      case 16: // 4d4407
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4407, R); }
        eax = m.s32((esi + 0x21) >>> 0); // 4d4407: mov eax, dword ptr [esi + 0x21]
        fa = ebx; fb = eax; fk = 2; // 4d440a: cmp ebx, eax
        if (fa < fb) { pc = 18; continue; } // 4d440c: jl 0x4d4410
        { pc = 17; continue; }
      case 17: // 4d440e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d440e, R); }
        ebx = eax; // 4d440e: mov ebx, eax
        { pc = 18; continue; }
      case 18: // 4d4410
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4410, R); }
        ecx = m.s32((esp + 0x218 /*arg1*/) >>> 0); // 4d4410: mov ecx, dword ptr [esp + 0x218]
        edx = m.s32((esp + 0x214 /*arg0*/) >>> 0); // 4d4417: mov edx, dword ptr [esp + 0x214]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d441e: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4420: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4422: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d4424: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4425: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4426: push edx
        ecx = edi; // 4d4427: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d1600, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4429: call 0x4d1600
        edi = eax; // 4d442e: mov edi, eax
        fa = edi; fb = ebx; fk = 2; // 4d4430: cmp edi, ebx
        if (fa > fb) { pc = 20; continue; } // 4d4432: jg 0x4d4436
        { pc = 19; continue; }
      case 19: // 4d4434
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4434, R); }
        edi = ebx; // 4d4434: mov edi, ebx
        { pc = 20; continue; }
      case 20: // 4d4436
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4436, R); }
        ecx = esi; // 4d4436: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x867b50, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4438: call 0x867b50
        fr = (eax & eax) | 0; fk = 10; // 4d443d: test eax, eax
        if (fr === 0) { pc = 23; continue; } // 4d443f: je 0x4d444a
        { pc = 21; continue; }
      case 21: // 4d4441
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4441, R); }
        eax = m.s32((esi + 0x21) >>> 0); // 4d4441: mov eax, dword ptr [esi + 0x21]
        fa = edi; fb = eax; fk = 2; // 4d4444: cmp edi, eax
        if (fa < fb) { pc = 23; continue; } // 4d4446: jl 0x4d444a
        { pc = 22; continue; }
      case 22: // 4d4448
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4448, R); }
        edi = eax; // 4d4448: mov edi, eax
        { pc = 23; continue; }
      case 23: // 4d444a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d444a, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d444a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d444c: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544520, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d444d: call 0x544520
        esp = ((esp + 0x8) | 0) | 0; // 4d4452: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 4d4455: test eax, eax
        if (fr === 0) { pc = 25; continue; } // 4d4457: je 0x4d4468
        { pc = 24; continue; }
      case 24: // 4d4459
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4459, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4459: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d445a: pop esi
        eax = ebx; // 4d445b: mov eax, ebx
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d445d: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d445e: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 4d445f: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d4465: ret 0xc
      case 25: // 4d4468
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4468, R); }
        fr = (m.u8((esi + 0x4e) >>> 0) & 0x4) & 0xff; fk = 8; // 4d4468: test byte ptr [esi + 0x4e], 4
        if (fr !== 0) { pc = 27; continue; } // 4d446c: jne 0x4d447d
        { pc = 26; continue; }
      case 26: // 4d446e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d446e, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d446e: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d446f: pop esi
        eax = ebx; // 4d4470: mov eax, ebx
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4472: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4473: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 4d4474: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d447a: ret 0xc
      case 27: // 4d447d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d447d, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x4f) >>> 0)) & 0xff) << 0); // 4d447d: mov al, byte ptr [esi + 0x4f]
        eax = (eax & -256) | (((((eax & 0xff) & 0xf0) & 0xff) & 0xff) << 0); // 4d4480: and al, 0xf0
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 4d4482: cmp al, 0x10
        if (fa === fb) { pc = 33; continue; } // 4d4484: je 0x4d44b6
        { pc = 28; continue; }
      case 28: // 4d4486
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4486, R); }
        fa = (eax & 0xff); fb = 0x50; fk = 0; // 4d4486: cmp al, 0x50
        if (fa === fb) { pc = 33; continue; } // 4d4488: je 0x4d44b6
        { pc = 29; continue; }
      case 29: // 4d448a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d448a, R); }
        fa = (eax & 0xff); fb = 0x20; fk = 0; // 4d448a: cmp al, 0x20
        if (fa === fb) { pc = 32; continue; } // 4d448c: je 0x4d44a1
        { pc = 30; continue; }
      case 30: // 4d448e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d448e, R); }
        fa = (eax & 0xff); fb = 0x30; fk = 0; // 4d448e: cmp al, 0x30
        if (fa === fb) { pc = 32; continue; } // 4d4490: je 0x4d44a1
        { pc = 31; continue; }
      case 31: // 4d4492
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4492, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4492: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4493: pop esi
        eax = ebx; // 4d4494: mov eax, ebx
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4496: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4497: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 4d4498: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d449e: ret 0xc
      case 32: // 4d44a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d44a1, R); }
        eax = (((edi + ebx) | 0)) | 0; // 4d44a1: lea eax, [edi + ebx]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44a4: pop edi
        edx = eax >> 31; // 4d44a5: cdq
        eax = ((eax - edx) | 0) | 0; // 4d44a6: sub eax, edx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44a8: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44a9: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44aa: pop ebx
        eax = (eax >> 1) | 0; // 4d44ab: sar eax, 1
        esp = ((esp + 0x200) | 0) | 0; // 4d44ad: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d44b3: ret 0xc
      case 33: // 4d44b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d44b6, R); }
        eax = edi; // 4d44b6: mov eax, edi
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44b8: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44b9: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44ba: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44bb: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 4d44bc: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d44c2: ret 0xc
      case 34: // 4d44c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d44c5, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44c5: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44c6: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44c7: pop ebp
        eax = 0; // 4d44c8: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d44ca: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 4d44cb: add esp, 0x200
        R.retN = 3; R.rv = eax; pc = -1; break out; // 4d44d1: ret 0xc
      default: throw new Error(`f_4d42d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4d42d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4d42d0_0(R, 0);
  return R.rv;
}
f_4d42d0.shared = true;
