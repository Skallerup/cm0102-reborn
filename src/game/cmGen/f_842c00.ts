// 0x842c00 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 39 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 53b900=1, 54c8e0=2tc, 5b7d20=1, 842e10=3tc, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, PC_HOOK, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const CV0 = { n: 2, thisEcx: true, calleeClean: true };
const CV1 = { n: 1, thisEcx: false, calleeClean: true };
const CV2 = { n: 1, thisEcx: false, calleeClean: false };
const CV3 = { n: 3, thisEcx: true, calleeClean: true };
const IX = new Map<number, number>([[0x842c00, 0], [0x842c1c, 1], [0x842c22, 2], [0x842c2e, 3], [0x842c4c, 4], [0x842c56, 5], [0x842c5b, 6], [0x842c65, 7], [0x842c6c, 8], [0x842c7b, 9], [0x842c90, 10], [0x842c95, 11], [0x842cc4, 12], [0x842cc6, 13], [0x842cd3, 14], [0x842ce3, 15], [0x842cee, 16], [0x842cf7, 17], [0x842d0c, 18], [0x842d28, 19], [0x842d2c, 20], [0x842d59, 21], [0x842d5c, 22], [0x842d61, 23], [0x842d64, 24], [0x842d69, 25], [0x842d6c, 26], [0x842d71, 27], [0x842d74, 28], [0x842d81, 29], [0x842d84, 30], [0x842d97, 31], [0x842db5, 32], [0x842dc2, 33], [0x842dc8, 34], [0x842dcd, 35], [0x842ddd, 36], [0x842de1, 37], [0x842df7, 38]]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

function f_842c00_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 842c00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c00, R); }
        esp = ((esp - 0x14) | 0) | 0; // 842c00: sub esp, 0x14
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842c03: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842c04: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842c05: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842c06: push edi
        edi = m.s32((esp + 0x28 /*arg0*/) >>> 0); // 842c07: mov edi, dword ptr [esp + 0x28]
        esi = 0; // 842c0b: xor esi, esi
        m.w32((esp + 0x18 /*locc*/) >>> 0, ecx); // 842c0d: mov dword ptr [esp + 0x18], ecx
        eax = m.s32((edi + 0x61) >>> 0); // 842c11: mov eax, dword ptr [edi + 0x61]
        fa = eax; fb = esi; fk = 2; // 842c14: cmp eax, esi
        if (fa === fb) { pc = 38; continue; } // 842c16: je 0x842df7
        { pc = 1; continue; }
      case 1: // 842c1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c1c, R); }
        fa = m.s32((esp + 0x2c /*arg1*/) >>> 0); fb = esi; fk = 2; // 842c1c: cmp dword ptr [esp + 0x2c], esi
        if (fa !== fb) { pc = 3; continue; } // 842c20: jne 0x842c2e
        { pc = 2; continue; }
      case 2: // 842c22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c22, R); }
        fa = m.u16((eax + 0xb) >>> 0); fb = 0x157c; fk = 1; // 842c22: cmp word ptr [eax + 0xb], 0x157c
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 38; continue; } // 842c28: jl 0x842df7
        { pc = 3; continue; }
      case 3: // 842c2e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c2e, R); }
        eax = m.s32((edi) >>> 0); // 842c2e: mov eax, dword ptr [edi]
        edx = m.s32(0xae2d0c /*ROWS*/); // 842c30: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 842c36: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 842c39: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 842c3c: sub ecx, eax
        eax = (eax & -256) | (((m.u8((ecx + edx + 0xb) >>> 0)) & 0xff) << 0); // 842c3e: mov al, byte ptr [ecx + edx + 0xb]
        eax = (eax & -256) | (((((eax & 0xff) & 0x30) & 0xff) & 0xff) << 0); // 842c42: and al, 0x30
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 842c44: cmp al, 0x10
        if (fa === fb) { pc = 38; continue; } // 842c46: je 0x842df7
        { pc = 4; continue; }
      case 4: // 842c4c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c4c, R); }
        fa = m.u8((edi + 0x3d) >>> 0); fb = 0xb; fk = 0; // 842c4c: cmp byte ptr [edi + 0x3d], 0xb
        if (fa !== fb) { pc = 38; continue; } // 842c50: jne 0x842df7
        { pc = 5; continue; }
      case 5: // 842c56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c56, R); }
        fa = m.s32((edi + 0x24) >>> 0); fb = esi; fk = 2; // 842c56: cmp dword ptr [edi + 0x24], esi
        if (fa === fb) { pc = 7; continue; } // 842c59: je 0x842c65
        { pc = 6; continue; }
      case 6: // 842c5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c5b, R); }
        fa = m.u8((edi + 0x28) >>> 0); fb = 0x5; fk = 0; // 842c5b: cmp byte ptr [edi + 0x28], 5
        if (fa === fb) { pc = 38; continue; } // 842c5f: je 0x842df7
        { pc = 7; continue; }
      case 7: // 842c65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c65, R); }
        eax = m.s32((edi + 0x1a) >>> 0); // 842c65: mov eax, dword ptr [edi + 0x1a]
        fa = eax; fb = esi; fk = 2; // 842c68: cmp eax, esi
        if (fa === fb) { pc = 9; continue; } // 842c6a: je 0x842c7b
        { pc = 8; continue; }
      case 8: // 842c6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c6c, R); }
        ecx = m.s32((eax) >>> 0); // 842c6c: mov ecx, dword ptr [eax]
        eax = m.s32(0x9cf458); // 842c6e: mov eax, dword ptr [0x9cf458]
        fa = ecx; fb = eax; fk = 2; // 842c73: cmp ecx, eax
        if (fa === fb) { pc = 38; continue; } // 842c75: je 0x842df7
        { pc = 9; continue; }
      case 9: // 842c7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c7b, R); }
        ecx = m.s32(0xde1f54); // 842c7b: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842c81: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842c82: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8cca10, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842c83: call 0x8cca10
        fr = (eax & eax) | 0; fk = 10; // 842c88: test eax, eax
        if (fr !== 0) { pc = 38; continue; } // 842c8a: jne 0x842df7
        { pc = 10; continue; }
      case 10: // 842c90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c90, R); }
        fa = m.s32((edi + 0x39) >>> 0); fb = esi; fk = 2; // 842c90: cmp dword ptr [edi + 0x39], esi
        if (fa === fb) { pc = 17; continue; } // 842c93: je 0x842cf7
        { pc = 11; continue; }
      case 11: // 842c95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842c95, R); }
        edx = (((esp + 0x1c) | 0)) | 0; // 842c95: lea edx, [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xc8); // 842c99: push 0xc8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 842c9e: push edx
        ecx = 0xae2c90; // 842c9f: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842ca4: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 842ca9: mov ecx, dword ptr [eax]
        eax = m.s32((eax + 0x4) >>> 0); // 842cab: mov eax, dword ptr [eax + 4]
        m.w32((esp + 0x10 /*loc14*/) >>> 0, ecx); // 842cae: mov dword ptr [esp + 0x10], ecx
        edx = (edx & -65536) | (((m.u16((esp + 0x12 /*loc12*/) >>> 0)) & 0xffff) << 0); // 842cb2: mov dx, word ptr [esp + 0x12]
        m.w32((esp + 0x14 /*loc10*/) >>> 0, eax); // 842cb7: mov dword ptr [esp + 0x14], eax
        eax = (eax & -65536) | (((m.u16((edi + 0x40) >>> 0)) & 0xffff) << 0); // 842cbb: mov ax, word ptr [edi + 0x40]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 842cbf: cmp dx, ax
        if (fa < fb) { pc = 14; continue; } // 842cc2: jb 0x842cd3
        { pc = 12; continue; }
      case 12: // 842cc4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842cc4, R); }
        if (CC(7, fk, fa, fb, fr)) { pc = 17; continue; } // 842cc4: ja 0x842cf7
        { pc = 13; continue; }
      case 13: // 842cc6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842cc6, R); }
        eax = 0; // 842cc6: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((edi + 0x3e) >>> 0); fk = 1; // 842cc8: cmp cx, word ptr [edi + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 842ccc: setl al
        fa = eax; fb = esi; fk = 2; // 842ccf: cmp eax, esi
        if (fa === fb) { pc = 17; continue; } // 842cd1: je 0x842cf7
        { pc = 14; continue; }
      case 14: // 842cd3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842cd3, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 842cd3: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842cd9: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842cda: call 0x4cf5a0
        fa = eax; fb = esi; fk = 2; // 842cdf: cmp eax, esi
        if (fa === fb) { pc = 17; continue; } // 842ce1: je 0x842cf7
        { pc = 15; continue; }
      case 15: // 842ce3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842ce3, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x4f) >>> 0)) & 0xff) << 0); // 842ce3: mov cl, byte ptr [eax + 0x4f]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf0) & 0xff) & 0xff) << 0); // 842ce6: and cl, 0xf0
        fa = (ecx & 0xff); fb = 0x70; fk = 0; // 842ce9: cmp cl, 0x70
        if (fa === fb) { pc = 17; continue; } // 842cec: je 0x842cf7
        { pc = 16; continue; }
      case 16: // 842cee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842cee, R); }
        fa = m.s32((eax + 0x45) >>> 0); fb = esi; fk = 2; // 842cee: cmp dword ptr [eax + 0x45], esi
        if (fa === fb) { pc = 38; continue; } // 842cf1: je 0x842df7
        { pc = 17; continue; }
      case 17: // 842cf7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842cf7, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 842cf7: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842cfd: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842cfe: call 0x4cf5a0
        fa = eax; fb = esi; fk = 2; // 842d03: cmp eax, esi
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 842d05: mov dword ptr [0xae1080], eax
        if (fa === fb) { pc = 19; continue; } // 842d0a: je 0x842d28
        { pc = 18; continue; }
      case 18: // 842d0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d0c, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 842d0c: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 842d0f: mov ecx, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 842d15: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 842d18: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 842d1b: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 842d1d: add ecx, eax
        edx = (((ecx + edx * 4) | 0)) | 0; // 842d1f: lea edx, [ecx + edx*4]
        m.w32((esp + 0x2c /*arg1*/) >>> 0, edx); // 842d22: mov dword ptr [esp + 0x2c], edx
        { pc = 20; continue; } // 842d26: jmp 0x842d2c
      case 19: // 842d28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d28, R); }
        m.w32((esp + 0x2c /*arg1*/) >>> 0, esi); // 842d28: mov dword ptr [esp + 0x2c], esi
        { pc = 20; continue; }
      case 20: // 842d2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d2c, R); }
        eax = m.s32((edi) >>> 0); // 842d2c: mov eax, dword ptr [edi]
        edx = m.s32(0xae2d0c /*ROWS*/); // 842d2e: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 842d34: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 842d37: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 842d3a: sub ecx, eax
        eax = (eax & -256) | (((m.u8((ecx + edx + 0xb) >>> 0)) & 0xff) << 0); // 842d3c: mov al, byte ptr [ecx + edx + 0xb]
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 842d40: and al, 0xf
        m.w8((esp + 0x28 /*arg0*/) >>> 0, (eax & 0xff)); // 842d42: mov byte ptr [esp + 0x28], al
        eax = m.s32((edi + 0x61) >>> 0); // 842d46: mov eax, dword ptr [edi + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842d49: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5b7d20, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842d4a: call 0x5b7d20
        ebx = eax; // 842d4f: mov ebx, eax
        esp = ((esp + 0x4) | 0) | 0; // 842d51: add esp, 4
        fr = ((ebx & 0xff) & 0x2) & 0xff; fk = 8; // 842d54: test bl, 2
        if (fr === 0) { pc = 22; continue; } // 842d57: je 0x842d5c
        { pc = 21; continue; }
      case 21: // 842d59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d59, R); }
        ebx = (ebx | 0x4) | 0; // 842d59: or ebx, 4
        { pc = 22; continue; }
      case 22: // 842d5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d5c, R); }
        fr = ((ebx & 0xff) & 0x8) & 0xff; fk = 8; // 842d5c: test bl, 8
        if (fr === 0) { pc = 24; continue; } // 842d5f: je 0x842d64
        { pc = 23; continue; }
      case 23: // 842d61
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d61, R); }
        ebx = (ebx | 0x10) | 0; // 842d61: or ebx, 0x10
        { pc = 24; continue; }
      case 24: // 842d64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d64, R); }
        fr = ((ebx & 0xff) & 0x20) & 0xff; fk = 8; // 842d64: test bl, 0x20
        if (fr === 0) { pc = 26; continue; } // 842d67: je 0x842d6c
        { pc = 25; continue; }
      case 25: // 842d69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d69, R); }
        ebx = (ebx | 0x10) | 0; // 842d69: or ebx, 0x10
        { pc = 26; continue; }
      case 26: // 842d6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d6c, R); }
        fr = ((ebx & 0xff) & 0x80) & 0xff; fk = 8; // 842d6c: test bl, 0x80
        if (fr === 0) { pc = 28; continue; } // 842d6f: je 0x842d74
        { pc = 27; continue; }
      case 27: // 842d71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d71, R); }
        ebx = (ebx & -65281) | ((((((ebx >>> 8) & 0xff) | 0x1) & 0xff) & 0xff) << 8); // 842d71: or bh, 1
        { pc = 28; continue; }
      case 28: // 842d74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d74, R); }
        ecx = ebx; // 842d74: mov ecx, ebx
        ecx = (ecx & 0x800) | 0; // 842d76: and ecx, 0x800
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 842d7c: test cx, cx
        if (fr === 0) { pc = 30; continue; } // 842d7f: je 0x842d84
        { pc = 29; continue; }
      case 29: // 842d81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d81, R); }
        ebx = (ebx & -65281) | ((((((ebx >>> 8) & 0xff) | 0x4) & 0xff) & 0xff) << 8); // 842d81: or bh, 4
        { pc = 30; continue; }
      case 30: // 842d84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d84, R); }
        eax = m.s32(0xae235c); // 842d84: mov eax, dword ptr [0xae235c]
        ebp = m.s32(0xae2d1c); // 842d89: mov ebp, dword ptr [0xae2d1c]
        fa = eax; fb = esi; fk = 2; // 842d8f: cmp eax, esi
        m.w32((esp + 0x10 /*loc14*/) >>> 0, esi); // 842d91: mov dword ptr [esp + 0x10], esi
        if (fa <= fb) { pc = 38; continue; } // 842d95: jle 0x842df7
        { pc = 31; continue; }
      case 31: // 842d97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842d97, R); }
        { const h = PC_HOOK[0x842d97]; if (h) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); const np = h(R); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; fr = RAWF(R); fk = 20; if (np) { pc = IX.get(np) ?? -2; if (CH[pc] === 0) continue; break out; } } }
        eax = m.s32((ebp) >>> 0); // 842d97: mov eax, dword ptr [ebp]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 842d9a: mov ecx, dword ptr [0xae23b4]
        ecx = ((ecx + eax) | 0) | 0; // 842da0: add ecx, eax
        edx = (((eax + eax * 8) | 0)) | 0; // 842da2: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 842da5: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 842da8: add edx, eax
        eax = (eax & -256) | (((m.u8((esp + 0x28 /*arg0*/) >>> 0)) & 0xff) << 0); // 842daa: mov al, byte ptr [esp + 0x28]
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 842dae: cmp al, 5
        esi = (((ecx + edx * 4) | 0)) | 0; // 842db0: lea esi, [ecx + edx*4]
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 38; continue; } // 842db3: jge 0x842df7
        { pc = 32; continue; }
      case 32: // 842db5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842db5, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842db5: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842db6: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 842dbb: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 842dbe: test eax, eax
        if (fr !== 0) { pc = 37; continue; } // 842dc0: jne 0x842de1
        { pc = 33; continue; }
      case 33: // 842dc2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842dc2, R); }
        fa = m.s32((esp + 0x2c /*arg1*/) >>> 0); fb = esi; fk = 2; // 842dc2: cmp dword ptr [esp + 0x2c], esi
        if (fa === fb) { pc = 37; continue; } // 842dc6: je 0x842de1
        { pc = 34; continue; }
      case 34: // 842dc8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842dc8, R); }
        fa = m.s32((edi + 0x39) >>> 0); fb = esi; fk = 2; // 842dc8: cmp dword ptr [edi + 0x39], esi
        if (fa === fb) { pc = 37; continue; } // 842dcb: je 0x842de1
        { pc = 35; continue; }
      case 35: // 842dcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842dcd, R); }
        ecx = m.s32((esp + 0x18 /*locc*/) >>> 0); // 842dcd: mov ecx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842dd1: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842dd2: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842dd3: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x842e10, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842dd4: call 0x842e10
        fr = (eax & eax) | 0; fk = 10; // 842dd9: test eax, eax
        if (fr === 0) { pc = 37; continue; } // 842ddb: je 0x842de1
        { pc = 36; continue; }
      case 36: // 842ddd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842ddd, R); }
        m.w8((esp + 0x28 /*arg0*/) >>> 0, (m.u8((esp + 0x28 /*arg0*/) >>> 0) + 1) & 0xff); // 842ddd: inc byte ptr [esp + 0x28]
        { pc = 37; continue; }
      case 37: // 842de1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842de1, R); }
        eax = m.s32((esp + 0x10 /*loc14*/) >>> 0); // 842de1: mov eax, dword ptr [esp + 0x10]
        ecx = m.s32(0xae235c); // 842de5: mov ecx, dword ptr [0xae235c]
        eax = ((eax + 1) | 0) | 0; // 842deb: inc eax
        ebp = ((ebp + 0x4) | 0) | 0; // 842dec: add ebp, 4
        fa = eax; fb = ecx; fk = 2; // 842def: cmp eax, ecx
        m.w32((esp + 0x10 /*loc14*/) >>> 0, eax); // 842df1: mov dword ptr [esp + 0x10], eax
        if (fa < fb) { pc = 31; continue; } // 842df5: jl 0x842d97
        { pc = 38; continue; }
      case 38: // 842df7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842df7, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842df7: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842df8: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842df9: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842dfa: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 842dfb: add esp, 0x14
        R.retN = 2; R.rv = eax; pc = -1; break out; // 842dfe: ret 8
      default: throw new Error(`f_842c00: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_842c00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_842c00_0(R, 0);
  return R.rv;
}
f_842c00.shared = true;
