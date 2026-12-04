// 0x4cbb60 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 40 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b620=1, 540a50=3, 542740=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: false };
const CV1 = { n: 3, thisEcx: false, calleeClean: false };

function f_4cbb60_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4cbb60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbb60, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4cbb60: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4cbb61: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4cbb62: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4cbb63: push esi
        esi = m.s32((esp + 0x14 /*arg0*/) >>> 0); // 4cbb64: mov esi, dword ptr [esp + 0x14]
        ebx = 0; // 4cbb68: xor ebx, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4cbb6a: push edi
        eax = (eax & -256) | (((m.u8((esi + 0x3d) >>> 0)) & 0xff) << 0); // 4cbb6b: mov al, byte ptr [esi + 0x3d]
        m.w32((esp + 0x10 /*loc4*/) >>> 0, ecx); // 4cbb6e: mov dword ptr [esp + 0x10], ecx
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 4cbb72: cmp al, 0xc
        if (fa === fb) { pc = 39; continue; } // 4cbb74: je 0x4cbd0f
        { pc = 1; continue; }
      case 1: // 4cbb7a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbb7a, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4cbb7a: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b620, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cbb7b: call 0x53b620
        esp = ((esp + 0x4) | 0) | 0; // 4cbb80: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 4cbb83: test eax, eax
        if (fr === 0) { pc = 39; continue; } // 4cbb85: je 0x4cbd0f
        { pc = 2; continue; }
      case 2: // 4cbb8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbb8b, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 4cbb8b: mov eax, dword ptr [esi + 0x39]
        edi = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 4cbb8e: mov edi, dword ptr [esp + 0x1c]
        fr = (eax & eax) | 0; fk = 10; // 4cbb92: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 4cbb94: je 0x4cbbc9
        { pc = 3; continue; }
      case 3: // 4cbb96
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbb96, R); }
        fa = eax; fb = edi; fk = 2; // 4cbb96: cmp eax, edi
        if (fa !== fb) { pc = 7; continue; } // 4cbb98: jne 0x4cbbc9
        { pc = 4; continue; }
      case 4: // 4cbb9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbb9a, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x3d) >>> 0)) & 0xff) << 0); // 4cbb9a: mov al, byte ptr [esi + 0x3d]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4cbb9d: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b620, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cbb9e: call 0x53b620
        esp = ((esp + 0x4) | 0) | 0; // 4cbba3: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 4cbba6: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 4cbba8: je 0x4cbbc9
        { pc = 5; continue; }
      case 5: // 4cbbaa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbaa, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4cbbaa: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x542740, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cbbab: call 0x542740
        esp = ((esp + 0x4) | 0) | 0; // 4cbbb0: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 4cbbb3: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 4cbbb5: je 0x4cbbc9
        { pc = 6; continue; }
      case 6: // 4cbbb7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbb7, R); }
        edx = (edx & -256) | (((m.u8((esi + 0x5e) >>> 0)) & 0xff) << 0); // 4cbbb7: mov dl, byte ptr [esi + 0x5e]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbba: pop edi
        fr = ((edx & 0xff) & 0x1) & 0xff; fk = 8; // 4cbbbb: test dl, 1
        eax = (eax & -256) | ((((fr !== 0) ? 1 : 0) & 0xff) << 0); // 4cbbbe: setne al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbc1: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbc2: pop ebp
        eax = ((eax + 1) | 0) | 0; // 4cbbc3: inc eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbc4: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbc5: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cbbc6: ret 8
      case 7: // 4cbbc9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbc9, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 4cbbc9: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 4cbbcc: test eax, eax
        if (fr === 0) { pc = 14; continue; } // 4cbbce: je 0x4cbc0b
        { pc = 8; continue; }
      case 8: // 4cbbd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbd0, R); }
        ecx = (((esp + 0x18) | 0)) | 0; // 4cbbd0: lea ecx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4cbbd4: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4cbbd6: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4cbbd7: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x540a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cbbd8: call 0x540a50
        ebx = eax; // 4cbbdd: mov ebx, eax
        esp = ((esp + 0xc) | 0) | 0; // 4cbbdf: add esp, 0xc
        fr = (ebx & ebx) | 0; fk = 10; // 4cbbe2: test ebx, ebx
        if (fr === 0) { pc = 14; continue; } // 4cbbe4: je 0x4cbc0b
        { pc = 9; continue; }
      case 9: // 4cbbe6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbe6, R); }
        eax = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 4cbbe6: mov eax, dword ptr [esp + 0x18]
        fr = (eax & eax) | 0; fk = 10; // 4cbbea: test eax, eax
        if (fr === 0) { pc = 12; continue; } // 4cbbec: je 0x4cbbfd
        { pc = 10; continue; }
      case 10: // 4cbbee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbee, R); }
        fa = edi; fb = m.s32((esi + 0x39) >>> 0); fk = 2; // 4cbbee: cmp edi, dword ptr [esi + 0x39]
        if (fa !== fb) { pc = 14; continue; } // 4cbbf1: jne 0x4cbc0b
        { pc = 11; continue; }
      case 11: // 4cbbf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbf3, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbf3: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbf4: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbf5: pop ebp
        eax = (eax & -256) | (((0x4) & 0xff) << 0); // 4cbbf6: mov al, 4
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbf8: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbbf9: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cbbfa: ret 8
      case 12: // 4cbbfd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbbfd, R); }
        fa = edi; fb = ebx; fk = 2; // 4cbbfd: cmp edi, ebx
        if (fa !== fb) { pc = 14; continue; } // 4cbbff: jne 0x4cbc0b
        { pc = 13; continue; }
      case 13: // 4cbc01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc01, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbc01: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbc02: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbc03: pop ebp
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 4cbc04: mov al, 3
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbc06: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbc07: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cbc08: ret 8
      case 14: // 4cbc0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc0b, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 4cbc0b: mov edx, dword ptr [0xae2364]
        ecx = m.s32(0xae2d0c /*ROWS*/); // 4cbc11: mov ecx, dword ptr [0xae2d0c]
        fr = (esi & esi) | 0; fk = 10; // 4cbc17: test esi, esi
        if (fr !== 0) { pc = 16; continue; } // 4cbc19: jne 0x4cbc1f
        { pc = 15; continue; }
      case 15: // 4cbc1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc1b, R); }
        eax = 0; // 4cbc1b: xor eax, eax
        { pc = 21; continue; } // 4cbc1d: jmp 0x4cbc4a
      case 16: // 4cbc1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc1f, R); }
        eax = m.s32((esi) >>> 0); // 4cbc1f: mov eax, dword ptr [esi]
        fa = eax; fb = edx; fk = 2; // 4cbc21: cmp eax, edx
        if (fa < fb) { pc = 18; continue; } // 4cbc23: jl 0x4cbc29
        { pc = 17; continue; }
      case 17: // 4cbc25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc25, R); }
        eax = 0; // 4cbc25: xor eax, eax
        { pc = 21; continue; } // 4cbc27: jmp 0x4cbc4a
      case 18: // 4cbc29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc29, R); }
        edi = (((eax + eax * 4) | 0)) | 0; // 4cbc29: lea edi, [eax + eax*4]
        edi = (edi << 4) | 0; // 4cbc2c: shl edi, 4
        edi = ((edi - eax) | 0) | 0; // 4cbc2f: sub edi, eax
        eax = m.s32((edi + ecx) >>> 0); // 4cbc31: mov eax, dword ptr [edi + ecx]
        fr = (eax & eax) | 0; fk = 10; // 4cbc34: test eax, eax
        if (!(((fr) | 0) < 0)) { pc = 20; continue; } // 4cbc36: jge 0x4cbc3c
        { pc = 19; continue; }
      case 19: // 4cbc38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc38, R); }
        eax = 0; // 4cbc38: xor eax, eax
        { pc = 21; continue; } // 4cbc3a: jmp 0x4cbc4a
      case 20: // 4cbc3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc3c, R); }
        edi = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 4cbc3c: mov edi, dword ptr [0xae1050]
        eax = (((eax + eax * 4) | 0)) | 0; // 4cbc42: lea eax, [eax + eax*4]
        eax = (eax << 4) | 0; // 4cbc45: shl eax, 4
        eax = ((eax + m.s32((edi /*contractMgr.contracts*/) >>> 0)) | 0) | 0; // 4cbc48: add eax, dword ptr [edi]
        { pc = 21; continue; }
      case 21: // 4cbc4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc4a, R); }
        fr = (eax & eax) | 0; fk = 10; // 4cbc4a: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 4cbc4c: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 39; continue; } // 4cbc51: je 0x4cbd0f
        { pc = 22; continue; }
      case 22: // 4cbc57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc57, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 4cbc57: mov eax, dword ptr [eax + 4]
        ebp = m.s32(0xae23b4 /*CLUBS*/); // 4cbc5a: mov ebp, dword ptr [0xae23b4]
        ebp = ((ebp + eax) | 0) | 0; // 4cbc60: add ebp, eax
        edi = (((eax + eax * 8) | 0)) | 0; // 4cbc62: lea edi, [eax + eax*8]
        edi = (edi << 4) | 0; // 4cbc65: shl edi, 4
        edi = ((edi + eax) | 0) | 0; // 4cbc68: add edi, eax
        edi = (((ebp + edi * 4) | 0)) | 0; // 4cbc6a: lea edi, [ebp + edi*4]
        fr = (edi & edi) | 0; fk = 10; // 4cbc6e: test edi, edi
        if (fr === 0) { pc = 39; continue; } // 4cbc70: je 0x4cbd0f
        { pc = 23; continue; }
      case 23: // 4cbc76
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc76, R); }
        fa = edi; fb = m.s32((esi + 0x39) >>> 0); fk = 2; // 4cbc76: cmp edi, dword ptr [esi + 0x39]
        if (fa === fb) { pc = 39; continue; } // 4cbc79: je 0x4cbd0f
        { pc = 24; continue; }
      case 24: // 4cbc7f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc7f, R); }
        fa = edi; fb = ebx; fk = 2; // 4cbc7f: cmp edi, ebx
        if (fa === fb) { pc = 39; continue; } // 4cbc81: je 0x4cbd0f
        { pc = 25; continue; }
      case 25: // 4cbc87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc87, R); }
        fr = (esi & esi) | 0; fk = 10; // 4cbc87: test esi, esi
        if (fr !== 0) { pc = 27; continue; } // 4cbc89: jne 0x4cbc8f
        { pc = 26; continue; }
      case 26: // 4cbc8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc8b, R); }
        eax = 0; // 4cbc8b: xor eax, eax
        { pc = 32; continue; } // 4cbc8d: jmp 0x4cbcb8
      case 27: // 4cbc8f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc8f, R); }
        eax = m.s32((esi) >>> 0); // 4cbc8f: mov eax, dword ptr [esi]
        fa = eax; fb = edx; fk = 2; // 4cbc91: cmp eax, edx
        if (fa < fb) { pc = 29; continue; } // 4cbc93: jl 0x4cbc99
        { pc = 28; continue; }
      case 28: // 4cbc95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc95, R); }
        eax = 0; // 4cbc95: xor eax, eax
        { pc = 32; continue; } // 4cbc97: jmp 0x4cbcb8
      case 29: // 4cbc99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbc99, R); }
        edx = (((eax + eax * 4) | 0)) | 0; // 4cbc99: lea edx, [eax + eax*4]
        edx = (edx << 4) | 0; // 4cbc9c: shl edx, 4
        edx = ((edx - eax) | 0) | 0; // 4cbc9f: sub edx, eax
        eax = m.s32((edx + ecx) >>> 0); // 4cbca1: mov eax, dword ptr [edx + ecx]
        fr = (eax & eax) | 0; fk = 10; // 4cbca4: test eax, eax
        if (!(((fr) | 0) < 0)) { pc = 31; continue; } // 4cbca6: jge 0x4cbcac
        { pc = 30; continue; }
      case 30: // 4cbca8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbca8, R); }
        eax = 0; // 4cbca8: xor eax, eax
        { pc = 32; continue; } // 4cbcaa: jmp 0x4cbcb8
      case 31: // 4cbcac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcac, R); }
        ecx = m.s32((esp + 0x10 /*loc4*/) >>> 0); // 4cbcac: mov ecx, dword ptr [esp + 0x10]
        eax = (((eax + eax * 4) | 0)) | 0; // 4cbcb0: lea eax, [eax + eax*4]
        eax = (eax << 4) | 0; // 4cbcb3: shl eax, 4
        eax = ((eax + m.s32((ecx) >>> 0)) | 0) | 0; // 4cbcb6: add eax, dword ptr [ecx]
        { pc = 32; continue; }
      case 32: // 4cbcb8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcb8, R); }
        ebx = (ebx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 4cbcb8: mov bl, byte ptr [eax + 0x35]
        esi = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 4cbcbb: mov esi, dword ptr [esp + 0x1c]
        ebx = (ebx & -256) | (((((ebx & 0xff) << 1) & 0xff) & 0xff) << 0); // 4cbcbf: shl bl, 1
        ebx = (ebx & -256) | (((((((ebx & 0xff)) << 24 >> 24) >> 7) & 0xff) & 0xff) << 0); // 4cbcc1: sar bl, 7
        fa = edi; fb = esi; fk = 2; // 4cbcc4: cmp edi, esi
        if (fa !== fb) { pc = 35; continue; } // 4cbcc6: jne 0x4cbce3
        { pc = 33; continue; }
      case 33: // 4cbcc8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcc8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4cbcc8: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x542740, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cbcc9: call 0x542740
        esp = ((esp + 0x4) | 0) | 0; // 4cbcce: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 4cbcd1: test eax, eax
        if (fr === 0) { pc = 35; continue; } // 4cbcd3: je 0x4cbce3
        { pc = 34; continue; }
      case 34: // 4cbcd5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcd5, R); }
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 4cbcd5: test bl, bl
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbcd7: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbcd8: pop esi
        eax = (eax & -256) | ((((fr === 0) ? 1 : 0) & 0xff) << 0); // 4cbcd9: sete al
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbcdc: pop ebp
        eax = ((eax + 1) | 0) | 0; // 4cbcdd: inc eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbcde: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbcdf: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cbce0: ret 8
      case 35: // 4cbce3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbce3, R); }
        edx = (((esp + 0x18) | 0)) | 0; // 4cbce3: lea edx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4cbce7: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4cbce9: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4cbcea: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x540a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4cbceb: call 0x540a50
        esp = ((esp + 0xc) | 0) | 0; // 4cbcf0: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 4cbcf3: test eax, eax
        if (fr === 0) { pc = 39; continue; } // 4cbcf5: je 0x4cbd0f
        { pc = 36; continue; }
      case 36: // 4cbcf7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcf7, R); }
        fa = eax; fb = esi; fk = 2; // 4cbcf7: cmp eax, esi
        if (fa === fb) { pc = 38; continue; } // 4cbcf9: je 0x4cbcff
        { pc = 37; continue; }
      case 37: // 4cbcfb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcfb, R); }
        fa = edi; fb = esi; fk = 2; // 4cbcfb: cmp edi, esi
        if (fa !== fb) { pc = 39; continue; } // 4cbcfd: jne 0x4cbd0f
        { pc = 38; continue; }
      case 38: // 4cbcff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbcff, R); }
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 4cbcff: test bl, bl
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd01: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd02: pop esi
        eax = (eax & -256) | ((((fr === 0) ? 1 : 0) & 0xff) << 0); // 4cbd03: sete al
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd06: pop ebp
        eax = ((eax + 0x3) | 0) | 0; // 4cbd07: add eax, 3
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd0a: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd0b: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cbd0c: ret 8
      case 39: // 4cbd0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4cbd0f, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd0f: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd10: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd11: pop ebp
        eax = (eax & -256) | (((0) & 0xff) << 0); // 4cbd12: xor al, al
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd14: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4cbd15: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4cbd16: ret 8
      default: throw new Error(`f_4cbb60: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4cbb60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4cbb60_0(R, 0);
  return R.rv;
}
f_4cbb60.shared = true;
