// 0x84af00 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 44 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d1600=6tc, 4d42d0=3tc, 53ca90=1, 5444a0=2, 544590=2, 5fd210=1c, 5fea50=2c, 600a50=5, 867b50=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const CV0 = { n: 2, thisEcx: true, calleeClean: true };
const CV1 = { n: 5, thisEcx: false, calleeClean: false };
const CV2 = { n: 2, thisEcx: false, calleeClean: false };
const CV3 = { n: 3, thisEcx: true, calleeClean: true };
const CV4 = { n: 0, thisEcx: true, calleeClean: false };
const CV5 = { n: 1, thisEcx: false, calleeClean: false };
const CV6 = { n: 1, thisEcx: false, calleeClean: true };
const CV7 = { n: 2, thisEcx: false, calleeClean: true };
const CV8 = { n: 6, thisEcx: true, calleeClean: true };

function f_84af00_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 84af00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af00, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 84af00: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84af06: push ebx
        ebx = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 84af07: mov ebx, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84af0b: push ebp
        ebp = m.s32((esp + 0x10 /*arg1*/) >>> 0); // 84af0c: mov ebp, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84af10: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84af11: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84af12: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84af13: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84af14: call 0x4cf5f0
        fr = (ebx & ebx) | 0; fk = 10; // 84af19: test ebx, ebx
        edi = eax; // 84af1b: mov edi, eax
        if (fr === 0) { pc = 43; continue; } // 84af1d: je 0x84b174
        { pc = 1; continue; }
      case 1: // 84af23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af23, R); }
        fr = (edi & edi) | 0; fk = 10; // 84af23: test edi, edi
        if (fr === 0) { pc = 3; continue; } // 84af25: je 0x84af32
        { pc = 2; continue; }
      case 2: // 84af27
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af27, R); }
        eax = (eax & -256) | (((m.u8((edi + 0x49) >>> 0)) & 0xff) << 0); // 84af27: mov al, byte ptr [edi + 0x49]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84af2a: test al, al
        if (fr !== 0) { pc = 43; continue; } // 84af2c: jne 0x84b174
        { pc = 3; continue; }
      case 3: // 84af32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af32, R); }
        fa = m.s32((ebx + 0xcf) >>> 0); fb = ebp; fk = 2; // 84af32: cmp dword ptr [ebx + 0xcf], ebp
        if (fa !== fb) { pc = 5; continue; } // 84af38: jne 0x84af43
        { pc = 4; continue; }
      case 4: // 84af3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af3a, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84af3a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84af3b: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84af3c: pop ebp
        eax = (eax & -256) | (((0x2) & 0xff) << 0); // 84af3d: mov al, 2
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84af3f: pop ebx
        R.retN = 8; R.rv = eax; pc = -1; break out; // 84af40: ret 0x20
      case 5: // 84af43
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af43, R); }
        fr = (edi & edi) | 0; fk = 10; // 84af43: test edi, edi
        if (fr === 0) { pc = 42; continue; } // 84af45: je 0x84b162
        { pc = 6; continue; }
      case 6: // 84af4b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af4b, R); }
        eax = (eax & -256) | (((m.u8((edi + 0x35) >>> 0)) & 0xff) << 0); // 84af4b: mov al, byte ptr [edi + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 84af4e: and al, 0x3f
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 84af50: cmp al, 2
        if (fa !== fb) { pc = 42; continue; } // 84af52: jne 0x84b162
        { pc = 7; continue; }
      case 7: // 84af58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af58, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x30 /*arg7*/) >>> 0)) & 0xff) << 0); // 84af58: mov al, byte ptr [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84af5c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84af5e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84af60: push 1
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84af62: test al, al
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84af64: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84af66: push ebx
        if (fr === 0) { pc = 18; continue; } // 84af67: je 0x84b025
        { pc = 8; continue; }
      case 8: // 84af6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af6d, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84af6d: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 84af72: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 84af75: test eax, eax
        if (fr !== 0) { pc = 43; continue; } // 84af77: jne 0x84b174
        { pc = 9; continue; }
      case 9: // 84af7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af7d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84af7d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84af7e: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84af7f: call 0x544590
        ecx = m.s32((esp + 0x2c /*arg4*/) >>> 0); // 84af84: mov ecx, dword ptr [esp + 0x2c]
        esp = ((esp + 0x8) | 0) | 0; // 84af88: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 84af8b: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 84af8d: je 0x84afc0
        { pc = 10; continue; }
      case 10: // 84af8f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84af8f, R); }
        edx = m.s32((ebp + 0x61) >>> 0); // 84af8f: mov edx, dword ptr [ebp + 0x61]
        eax = (((m.u16((edx + 0xb) >>> 0)) << 16 >> 16)) | 0; // 84af92: movsx eax, word ptr [edx + 0xb]
        edx = (((m.u16((ecx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84af96: movsx edx, word ptr [ecx + 0x80]
        m.w32((esp + 0x30 /*arg7*/) >>> 0, eax); // 84af9d: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 84afa1: fild dword ptr [esp + 0x30]
        m.w32((esp + 0x30 /*arg7*/) >>> 0, edx); // 84afa5: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 84afa9: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 1.25; // 84afad: fmul qword ptr [0x968928]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84afb3: fcompp
        eax = (eax & -65536) | R.sw(); // 84afb5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84afb7: test ah, 0x41
        if (fr === 0) { pc = 43; continue; } // 84afba: je 0x84b174
        { pc = 11; continue; }
      case 11: // 84afc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84afc0, R); }
        eax = (eax & -256) | (((m.u8((edi + 0x4f) >>> 0)) & 0xff) << 0); // 84afc0: mov al, byte ptr [edi + 0x4f]
        eax = (eax & -256) | (((((eax & 0xff) & 0xf0) & 0xff) & 0xff) << 0); // 84afc3: and al, 0xf0
        fa = (eax & 0xff); fb = 0x60; fk = 0; // 84afc5: cmp al, 0x60
        if (fa === fb) { pc = 14; continue; } // 84afc7: je 0x84afd6
        { pc = 12; continue; }
      case 12: // 84afc9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84afc9, R); }
        fa = (eax & 0xff); fb = 0x70; fk = 0; // 84afc9: cmp al, 0x70
        if (fa === fb) { pc = 14; continue; } // 84afcb: je 0x84afd6
        { pc = 13; continue; }
      case 13: // 84afcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84afcd, R); }
        eax = m.s32((ebp + 0x61) >>> 0); // 84afcd: mov eax, dword ptr [ebp + 0x61]
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 84afd0: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 17; continue; } // 84afd4: jne 0x84b01c
        { pc = 14; continue; }
      case 14: // 84afd6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84afd6, R); }
        edx = m.s32((ebp + 0x61) >>> 0); // 84afd6: mov edx, dword ptr [ebp + 0x61]
        ecx = (((m.u16((ecx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84afd9: movsx ecx, word ptr [ecx + 0x80]
        eax = (((m.u16((edx + 0xb) >>> 0)) << 16 >> 16)) | 0; // 84afe0: movsx eax, word ptr [edx + 0xb]
        m.w32((esp + 0x30 /*arg7*/) >>> 0, eax); // 84afe4: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 84afe8: fild dword ptr [esp + 0x30]
        m.w32((esp + 0x30 /*arg7*/) >>> 0, ecx); // 84afec: mov dword ptr [esp + 0x30], ecx
        R.st[0] = R.st[0] * 0.75; // 84aff0: fmul qword ptr [0x969040]
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 84aff6: fild dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84affa: fcompp
        eax = (eax & -65536) | R.sw(); // 84affc: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84affe: test ah, 0x41
        if (fr !== 0) { pc = 17; continue; } // 84b001: jne 0x84b01c
        { pc = 15; continue; }
      case 15: // 84b003
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b003, R); }
        fa = m.u8((edi + 0x3d) >>> 0); fb = 0xce; fk = 0; // 84b003: cmp byte ptr [edi + 0x3d], 0xce
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 17; continue; } // 84b007: jge 0x84b01c
        { pc = 16; continue; }
      case 16: // 84b009
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b009, R); }
        edx = m.s32((ebx + 0x1db) >>> 0); // 84b009: mov edx, dword ptr [ebx + 0x1db]
        eax = m.s32(0x9cf6e8); // 84b00f: mov eax, dword ptr [0x9cf6e8]
        fa = edx; fb = eax; fk = 2; // 84b014: cmp edx, eax
        if (fa !== fb) { pc = 43; continue; } // 84b016: jne 0x84b174
        { pc = 17; continue; }
      case 17: // 84b01c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b01c, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b01c: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b01d: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b01e: pop ebp
        eax = (eax & -256) | (((0x2) & 0xff) << 0); // 84b01f: mov al, 2
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b021: pop ebx
        R.retN = 8; R.rv = eax; pc = -1; break out; // 84b022: ret 0x20
      case 18: // 84b025
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b025, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b025: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 84b02a: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 84b02d: test eax, eax
        if (fr === 0) { pc = 24; continue; } // 84b02f: je 0x84b0ad
        { pc = 19; continue; }
      case 19: // 84b031
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b031, R); }
        eax = m.s32((esp + 0x24 /*arg4*/) >>> 0); // 84b031: mov eax, dword ptr [esp + 0x24]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 84b035: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84b03b: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84b03c: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84b03d: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d42d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b03e: call 0x4d42d0
        m.w32((esp + 0x30 /*arg7*/) >>> 0, eax); // 84b043: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 84b047: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.8; // 84b04b: fmul qword ptr [0x9689b0]
        R.ftol(); eax = R.eax; edx = R.edx; // 84b051: call 0x945640
        esi = eax; // 84b056: mov esi, eax
        ecx = edi; // 84b058: mov ecx, edi
        m.w32((esp + 0x30 /*arg7*/) >>> 0, esi); // 84b05a: mov dword ptr [esp + 0x30], esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x867b50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b05e: call 0x867b50
        fr = (eax & eax) | 0; fk = 10; // 84b063: test eax, eax
        if (fr !== 0) { pc = 31; continue; } // 84b065: jne 0x84b0eb
        { pc = 20; continue; }
      case 20: // 84b06b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b06b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84b06b: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b06c: call 0x53ca90
        ecx = m.s32(0xb63c98); // 84b071: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 84b077: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84b07a: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd210, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b07b: call 0x5fd210
        fr = (eax & eax) | 0; fk = 10; // 84b080: test eax, eax
        if (fr === 0) { pc = 31; continue; } // 84b082: je 0x84b0eb
        { pc = 21; continue; }
      case 21: // 84b084
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b084, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84b084: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b085: call 0x53ca90
        ecx = m.s32(0xb63c98); // 84b08a: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 84b090: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84b093: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b094: push 0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fea50, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b096: call 0x5fea50
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 84b09b: movsx eax, al
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 84b09e: dec eax
        if (fr === 0) { pc = 17; continue; } // 84b09f: je 0x84b01c
        { pc = 22; continue; }
      case 22: // 84b0a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0a5, R); }
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 84b0a5: dec eax
        if (fr !== 0) { pc = 31; continue; } // 84b0a6: jne 0x84b0eb
        { pc = 23; continue; }
      case 23: // 84b0a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0a8, R); }
        esi = m.s32((ebp + 0x52) >>> 0); // 84b0a8: mov esi, dword ptr [ebp + 0x52]
        { pc = 30; continue; } // 84b0ab: jmp 0x84b0e7
      case 24: // 84b0ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0ad, R); }
        eax = m.s32((esp + 0x2c /*arg6*/) >>> 0); // 84b0ad: mov eax, dword ptr [esp + 0x2c]
        esi = m.s32((esp + 0x28 /*arg5*/) >>> 0); // 84b0b1: mov esi, dword ptr [esp + 0x28]
        fa = eax; fb = -1; fk = 2; // 84b0b5: cmp eax, -1
        if (fa < fb) { pc = 27; continue; } // 84b0b8: jl 0x84b0c1
        { pc = 25; continue; }
      case 25: // 84b0ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0ba, R); }
        if (fa > fb) { pc = 30; continue; } // 84b0ba: jg 0x84b0e7
        { pc = 26; continue; }
      case 26: // 84b0bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0bc, R); }
        fa = esi; fb = -1; fk = 2; // 84b0bc: cmp esi, -1
        if ((fa >>> 0) > (fb >>> 0)) { pc = 30; continue; } // 84b0bf: ja 0x84b0e7
        { pc = 27; continue; }
      case 27: // 84b0c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0c1, R); }
        eax = m.s32((ebp + 0x61) >>> 0); // 84b0c1: mov eax, dword ptr [ebp + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 84b0c4: test eax, eax
        if (fr !== 0) { pc = 29; continue; } // 84b0c6: jne 0x84b0cd
        { pc = 28; continue; }
      case 28: // 84b0c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0c8, R); }
        esi = m.s32((ebp + 0x52) >>> 0); // 84b0c8: mov esi, dword ptr [ebp + 0x52]
        { pc = 30; continue; } // 84b0cb: jmp 0x84b0e7
      case 29: // 84b0cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0cd, R); }
        ecx = m.s32((esp + 0x24 /*arg4*/) >>> 0); // 84b0cd: mov ecx, dword ptr [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84b0d1: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84b0d3: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b0d5: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84b0d7: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84b0d8: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 84b0d9: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84b0df: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d1600, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b0e0: call 0x4d1600
        esi = eax; // 84b0e5: mov esi, eax
        { pc = 30; continue; }
      case 30: // 84b0e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0e7, R); }
        m.w32((esp + 0x30 /*arg7*/) >>> 0, esi); // 84b0e7: mov dword ptr [esp + 0x30], esi
        { pc = 31; continue; }
      case 31: // 84b0eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0eb, R); }
        edi = m.s32((esp + 0x20 /*arg3*/) >>> 0); // 84b0eb: mov edi, dword ptr [esp + 0x20]
        eax = esi; // 84b0ef: mov eax, esi
        edx = eax >> 31; // 84b0f1: cdq
        fa = edi; fb = edx; fk = 2; // 84b0f2: cmp edi, edx
        if (fa < fb) { pc = 34; continue; } // 84b0f4: jl 0x84b0fe
        { pc = 32; continue; }
      case 32: // 84b0f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0f6, R); }
        if (fa > fb) { pc = 43; continue; } // 84b0f6: jg 0x84b174
        { pc = 33; continue; }
      case 33: // 84b0f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0f8, R); }
        fa = m.s32((esp + 0x1c /*arg2*/) >>> 0); fb = eax; fk = 2; // 84b0f8: cmp dword ptr [esp + 0x1c], eax
        if ((fa >>> 0) >= (fb >>> 0)) { pc = 43; continue; } // 84b0fc: jae 0x84b174
        { pc = 34; continue; }
      case 34: // 84b0fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b0fe, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b0fe: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b100: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84b102: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b104: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84b106: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b107: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 84b10c: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 84b10f: test eax, eax
        if (fr === 0) { pc = 40; continue; } // 84b111: je 0x84b13e
        { pc = 35; continue; }
      case 35: // 84b113
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b113, R); }
        eax = (((esi + -0x16e360) | 0)) | 0; // 84b113: lea eax, [esi - 0x16e360]
        edx = eax >> 31; // 84b119: cdq
        fa = edx; fb = edi; fk = 2; // 84b11a: cmp edx, edi
        if (fa > fb) { pc = 40; continue; } // 84b11c: jg 0x84b13e
        { pc = 36; continue; }
      case 36: // 84b11e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b11e, R); }
        if (fa < fb) { pc = 38; continue; } // 84b11e: jl 0x84b126
        { pc = 37; continue; }
      case 37: // 84b120
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b120, R); }
        fa = eax; fb = m.s32((esp + 0x1c /*arg2*/) >>> 0); fk = 2; // 84b120: cmp eax, dword ptr [esp + 0x1c]
        if ((fa >>> 0) >= (fb >>> 0)) { pc = 40; continue; } // 84b124: jae 0x84b13e
        { pc = 38; continue; }
      case 38: // 84b126
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b126, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b126: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84b128: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5444a0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b129: call 0x5444a0
        esp = ((esp + 0x8) | 0) | 0; // 84b12e: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 84b131: test eax, eax
        if (fr === 0) { pc = 40; continue; } // 84b133: je 0x84b13e
        { pc = 39; continue; }
      case 39: // 84b135
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b135, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b135: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b136: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b137: pop ebp
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 84b138: mov al, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b13a: pop ebx
        R.retN = 8; R.rv = eax; pc = -1; break out; // 84b13b: ret 0x20
      case 40: // 84b13e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b13e, R); }
        R.fpush(R.i64(((esp + 0x1c) | 0))); // 84b13e: fild qword ptr [esp + 0x1c]
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 84b142: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.7142857142857143; // 84b146: fmul qword ptr [0x96f9c0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84b14c: fcompp
        eax = (eax & -65536) | R.sw(); // 84b14e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84b150: test ah, 0x41
        if (fr === 0) { pc = 17; continue; } // 84b153: je 0x84b01c
        { pc = 41; continue; }
      case 41: // 84b159
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b159, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b159: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b15a: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b15b: pop ebp
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 84b15c: mov al, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b15e: pop ebx
        R.retN = 8; R.rv = eax; pc = -1; break out; // 84b15f: ret 0x20
      case 42: // 84b162
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b162, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x30 /*arg7*/) >>> 0)) & 0xff) << 0); // 84b162: mov al, byte ptr [esp + 0x30]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b166: pop edi
        fa = 0; fb = (eax & 0xff); fk = 0; eax = (eax & -256) | ((((-fb) & 0xff) & 0xff) << 0); // 84b167: neg al
        { const c = (fa < fb) ? 1 : 0; eax = (eax & -256) | (((R.sub((eax & 0xff), (eax & 0xff), 8, c)) & 0xff) << 0); fr = RAWF(R); fk = 20; } // 84b169: sbb al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b16b: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b16c: pop ebp
        eax = (eax & 0x2) | 0; // 84b16d: and eax, 2
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b170: pop ebx
        R.retN = 8; R.rv = eax; pc = -1; break out; // 84b171: ret 0x20
      case 43: // 84b174
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b174, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b174: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b175: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b176: pop ebp
        eax = (eax & -256) | (((0) & 0xff) << 0); // 84b177: xor al, al
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b179: pop ebx
        R.retN = 8; R.rv = eax; pc = -1; break out; // 84b17a: ret 0x20
      default: throw new Error(`f_84af00: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_84af00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_84af00_0(R, 0);
  return R.rv;
}
f_84af00.shared = true;
