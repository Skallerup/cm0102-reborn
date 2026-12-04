// 0x4d0c60 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 161 blokke i 2 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 5407e0=3, 6e86d0=5t, 867b50=0t, 8d0780=3c, 8d0a70=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: true, calleeClean: true };
const CV1 = { n: 3, thisEcx: false, calleeClean: false };
const CV2 = { n: 5, thisEcx: true, calleeClean: false };
const CV3 = { n: 0, thisEcx: true, calleeClean: false };
const CV4 = { n: 1, thisEcx: false, calleeClean: true };
const CV5 = { n: 3, thisEcx: false, calleeClean: true };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);

function f_4d0c60_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4d0c60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c60, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d0c60: push ebp
        ebp = esp; // 4d0c61: mov ebp, esp
        esp = (esp & -8) | 0; // 4d0c63: and esp, 0xfffffff8
        esp = ((esp - 0x34) | 0) | 0; // 4d0c66: sub esp, 0x34
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d0c69: push ebx
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 4d0c6a: mov ebx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4d0c6d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d0c6e: push edi
        fr = (ebx & ebx) | 0; fk = 10; // 4d0c6f: test ebx, ebx
        if (fr !== 0) { pc = 2; continue; } // 4d0c71: jne 0x4d0c77
        { pc = 1; continue; }
      case 1: // 4d0c73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c73, R); }
        eax = 0; // 4d0c73: xor eax, eax
        { pc = 7; continue; } // 4d0c75: jmp 0x4d0cad
      case 2: // 4d0c77
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c77, R); }
        eax = m.s32((ebx) >>> 0); // 4d0c77: mov eax, dword ptr [ebx]
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 4d0c79: mov edx, dword ptr [0xae2364]
        fa = eax; fb = edx; fk = 2; // 4d0c7f: cmp eax, edx
        if (fa < fb) { pc = 4; continue; } // 4d0c81: jl 0x4d0c87
        { pc = 3; continue; }
      case 3: // 4d0c83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c83, R); }
        eax = 0; // 4d0c83: xor eax, eax
        { pc = 7; continue; } // 4d0c85: jmp 0x4d0cad
      case 4: // 4d0c87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c87, R); }
        edx = (((eax + eax * 4) | 0)) | 0; // 4d0c87: lea edx, [eax + eax*4]
        edx = (edx << 4) | 0; // 4d0c8a: shl edx, 4
        edx = ((edx - eax) | 0) | 0; // 4d0c8d: sub edx, eax
        eax = m.s32(0xae2d0c /*ROWS*/); // 4d0c8f: mov eax, dword ptr [0xae2d0c]
        eax = m.s32((edx + eax) >>> 0); // 4d0c94: mov eax, dword ptr [edx + eax]
        fr = (eax & eax) | 0; fk = 10; // 4d0c97: test eax, eax
        if (!(((fr) | 0) < 0)) { pc = 6; continue; } // 4d0c99: jge 0x4d0c9f
        { pc = 5; continue; }
      case 5: // 4d0c9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c9b, R); }
        eax = 0; // 4d0c9b: xor eax, eax
        { pc = 7; continue; } // 4d0c9d: jmp 0x4d0cad
      case 6: // 4d0c9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0c9f, R); }
        edx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 4d0c9f: mov edx, dword ptr [0xae1050]
        eax = (((eax + eax * 4) | 0)) | 0; // 4d0ca5: lea eax, [eax + eax*4]
        eax = (eax << 4) | 0; // 4d0ca8: shl eax, 4
        eax = ((eax + m.s32((edx /*contractMgr.contracts*/) >>> 0)) | 0) | 0; // 4d0cab: add eax, dword ptr [edx]
        { pc = 7; continue; }
      case 7: // 4d0cad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0cad, R); }
        fr = (eax & eax) | 0; fk = 10; // 4d0cad: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 4d0caf: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 9; continue; } // 4d0cb4: je 0x4d0cce
        { pc = 8; continue; }
      case 8: // 4d0cb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0cb6, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 4d0cb6: mov eax, dword ptr [eax + 4]
        esi = m.s32(0xae23b4 /*CLUBS*/); // 4d0cb9: mov esi, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 4d0cbf: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 4d0cc2: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 4d0cc5: add edx, eax
        esi = ((esi + eax) | 0) | 0; // 4d0cc7: add esi, eax
        edi = (((esi + edx * 4) | 0)) | 0; // 4d0cc9: lea edi, [esi + edx*4]
        { pc = 10; continue; } // 4d0ccc: jmp 0x4d0cd0
      case 9: // 4d0cce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0cce, R); }
        edi = 0; // 4d0cce: xor edi, edi
        { pc = 10; continue; }
      case 10: // 4d0cd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0cd0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d0cd0: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d0cd1: push ebx
        m.w32((esp + 0x28 /*loc24*/) >>> 0, edi); // 4d0cd2: mov dword ptr [esp + 0x28], edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d0cd6: call 0x4cf5f0
        esi = m.s32((ebx + 0x61) >>> 0); // 4d0cdb: mov esi, dword ptr [ebx + 0x61]
        m.w32((esp + 0x1c /*loc28*/) >>> 0, eax); // 4d0cde: mov dword ptr [esp + 0x1c], eax
        fr = (esi & esi) | 0; fk = 10; // 4d0ce2: test esi, esi
        if (fr === 0) { pc = 158; break out; } // 4d0ce4: je 0x4d15cb
        { pc = 11; continue; }
      case 11: // 4d0cea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0cea, R); }
        fa = m.u8((esi + 0x15) >>> 0); fb = 0xf; fk = 0; // 4d0cea: cmp byte ptr [esi + 0x15], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 13; continue; } // 4d0cee: jl 0x4d0d0a
        { pc = 12; continue; }
      case 12: // 4d0cf0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0cf0, R); }
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d0cf0: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x4168cba8); // 4d0cf8: mov dword ptr [esp + 0x3c], 0x4168cba8
        m.w8((esp + 0x12 /*loc32*/) >>> 0, 0x1c); // 4d0d00: mov byte ptr [esp + 0x12], 0x1c
        { pc = 25; continue; } // 4d0d05: jmp 0x4d0d8d
      case 13: // 4d0d0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d0a, R); }
        fa = m.u8((esi + 0x14) >>> 0); fb = 0xf; fk = 0; // 4d0d0a: cmp byte ptr [esi + 0x14], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 15; continue; } // 4d0d0e: jl 0x4d0d22
        { pc = 14; continue; }
      case 14: // 4d0d10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d10, R); }
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d0d10: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x4164fb18); // 4d0d18: mov dword ptr [esp + 0x3c], 0x4164fb18
        { pc = 24; continue; } // 4d0d20: jmp 0x4d0d88
      case 15: // 4d0d22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d22, R); }
        fa = m.u8((esi + 0x13) >>> 0); fb = 0xf; fk = 0; // 4d0d22: cmp byte ptr [esi + 0x13], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 17; continue; } // 4d0d26: jl 0x4d0d3a
        { pc = 16; continue; }
      case 16: // 4d0d28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d28, R); }
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d0d28: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x416312d0); // 4d0d30: mov dword ptr [esp + 0x3c], 0x416312d0
        { pc = 24; continue; } // 4d0d38: jmp 0x4d0d88
      case 17: // 4d0d3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d3a, R); }
        fa = m.u8((esi + 0x12) >>> 0); fb = 0xf; fk = 0; // 4d0d3a: cmp byte ptr [esi + 0x12], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 19; continue; } // 4d0d3e: jl 0x4d0d52
        { pc = 18; continue; }
      case 18: // 4d0d40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d40, R); }
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d0d40: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x41612a88); // 4d0d48: mov dword ptr [esp + 0x3c], 0x41612a88
        { pc = 24; continue; } // 4d0d50: jmp 0x4d0d88
      case 19: // 4d0d52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d52, R); }
        fa = m.u8((esi + 0xf) >>> 0); fb = 0x14; fk = 0; // 4d0d52: cmp byte ptr [esi + 0xf], 0x14
        if (fa !== fb) { pc = 21; continue; } // 4d0d56: jne 0x4d0d6f
        { pc = 20; continue; }
      case 20: // 4d0d58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d58, R); }
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d0d58: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x4156e360); // 4d0d60: mov dword ptr [esp + 0x3c], 0x4156e360
        m.w8((esp + 0x12 /*loc32*/) >>> 0, 0x21); // 4d0d68: mov byte ptr [esp + 0x12], 0x21
        { pc = 25; continue; } // 4d0d6d: jmp 0x4d0d8d
      case 21: // 4d0d6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d6f, R); }
        fa = m.u8((esi + 0x10) >>> 0); fb = 0xf; fk = 0; // 4d0d6f: cmp byte ptr [esi + 0x10], 0xf
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 23; continue; } // 4d0d73: jge 0x4d0d78
        { pc = 22; continue; }
      case 22: // 4d0d75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d75, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x11) >>> 0)) & 0xff) << 0); // 4d0d75: mov al, byte ptr [esi + 0x11]
        { pc = 23; continue; }
      case 23: // 4d0d78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d78, R); }
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d0d78: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x415e8480); // 4d0d80: mov dword ptr [esp + 0x3c], 0x415e8480
        { pc = 24; continue; }
      case 24: // 4d0d88
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d88, R); }
        m.w8((esp + 0x12 /*loc32*/) >>> 0, 0x1d); // 4d0d88: mov byte ptr [esp + 0x12], 0x1d
        { pc = 25; continue; }
      case 25: // 4d0d8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0d8d, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x18) >>> 0)) & 0xff) << 0); // 4d0d8d: mov al, byte ptr [ebx + 0x18]
        ecx = (((m.u8((esp + 0x12 /*loc32*/) >>> 0)) << 24 >> 24)) | 0; // 4d0d90: movsx ecx, byte ptr [esp + 0x12]
        m.w8((esp + 0x13 /*loc31*/) >>> 0, (eax & 0xff)); // 4d0d95: mov byte ptr [esp + 0x13], al
        m.w32((esp + 0x2c /*loc18*/) >>> 0, ecx); // 4d0d99: mov dword ptr [esp + 0x2c], ecx
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 4d0d9d: movsx eax, al
        ecx = ((ecx - eax) | 0) | 0; // 4d0da0: sub ecx, eax
        m.w32((esp + 0x30 /*loc14*/) >>> 0, eax); // 4d0da2: mov dword ptr [esp + 0x30], eax
        m.w32((esp + 0x18 /*loc2c*/) >>> 0, ecx); // 4d0da6: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 4d0daa: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5.0); // 4d0dae: fcom qword ptr [0x9688a0]
        eax = (eax & -65536) | R.sw(); // 4d0db4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d0db6: test ah, 0x41
        if (fr !== 0) { pc = 27; continue; } // 4d0db9: jne 0x4d0dc7
        { pc = 26; continue; }
      case 26: // 4d0dbb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0dbb, R); }
        R.st[0] = R.st[0] * 0.5; // 4d0dbb: fmul dword ptr [0x968f18]
        R.st[0] = 8.0 - R.st[0]; // 4d0dc1: fsubr qword ptr [0x968f10]
        { pc = 27; continue; }
      case 27: // 4d0dc7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0dc7, R); }
        R.fpush(R.st[0]); // 4d0dc7: fld st(0)
        R.ftol(); eax = R.eax; edx = R.edx; // 4d0dc9: call 0x945640
        edx = eax >> 31; // 4d0dce: cdq
        eax = (eax ^ edx) | 0; // 4d0dcf: xor eax, edx
        eax = ((eax - edx) | 0) | 0; // 4d0dd1: sub eax, edx
        m.w32((esp + 0x14 /*loc30*/) >>> 0, eax); // 4d0dd3: mov dword ptr [esp + 0x14], eax
        eax = (eax & -256) | (((m.u8((esi + 0xf) >>> 0)) & 0xff) << 0); // 4d0dd7: mov al, byte ptr [esi + 0xf]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 4d0dda: fimul dword ptr [esp + 0x14]
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 4d0dde: cmp al, 0xf
        R.st[0] = R.st[0] * 0.3333333432674408; // 4d0de0: fmul dword ptr [0x968f08]
        R.st[0] = R.st[0] * 0.08333333333333333; // 4d0de6: fmul qword ptr [0x968f00]
        R.st[0] = R.st[0] + 1.0; // 4d0dec: fadd qword ptr [0x967890]
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 29; continue; } // 4d0df2: jge 0x4d0e95
        { pc = 28; continue; }
      case 28: // 4d0df8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0df8, R); }
        eax = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 4d0df8: movsx eax, byte ptr [esi + 0x28]
        ecx = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 4d0dfc: movsx ecx, byte ptr [esi + 0x27]
        eax = ((eax - 0xf) | 0) | 0; // 4d0e00: sub eax, 0xf
        m.w32((esp + 0x14 /*loc30*/) >>> 0, eax); // 4d0e03: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d0e07: fild dword ptr [esp + 0x14]
        m.w32((esp + 0x14 /*loc30*/) >>> 0, ecx); // 4d0e0b: mov dword ptr [esp + 0x14], ecx
        edx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 4d0e0f: movsx edx, byte ptr [esi + 0x43]
        R.st[0] = R.st[0] * 0.013333333333333334; // 4d0e13: fmul qword ptr [0x968ef8]
        eax = (((m.u8((esi + 0x36) >>> 0)) << 24 >> 24)) | 0; // 4d0e19: movsx eax, byte ptr [esi + 0x36]
        R.st[0] = R.st[0] + 1.0; // 4d0e1d: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d0e23: fild dword ptr [esp + 0x14]
        m.w32((esp + 0x14 /*loc30*/) >>> 0, edx); // 4d0e27: mov dword ptr [esp + 0x14], edx
        eax = ((eax - 0xf) | 0) | 0; // 4d0e2b: sub eax, 0xf
        ecx = (((m.u8((esi + 0x2f) >>> 0)) << 24 >> 24)) | 0; // 4d0e2e: movsx ecx, byte ptr [esi + 0x2f]
        R.st[0] = R.st[0] * 0.005; // 4d0e32: fmul qword ptr [0x968ef0]
        ecx = ((ecx - 0xf) | 0) | 0; // 4d0e38: sub ecx, 0xf
        R.st[0] = R.st[0] + 1.0; // 4d0e3b: fadd qword ptr [0x967890]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4d0e41: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4d0e43: fxch st(1)
        R.st[0] = R.st[0] * R.st[2]; // 4d0e45: fmul st(2)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d0e47: fmulp st(1)
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d0e49: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.0033333333333333335; // 4d0e4d: fmul qword ptr [0x968e60]
        R.st[0] = R.st[0] + 1.0; // 4d0e53: fadd qword ptr [0x967890]
        R.m.wf32(((esp + 0x14) | 0) >>> 0, R.st[0]); // 4d0e59: fst dword ptr [esp + 0x14]
        m.w32((esp + 0x14 /*loc30*/) >>> 0, eax); // 4d0e5d: mov dword ptr [esp + 0x14], eax
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d0e61: fmulp st(1)
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d0e63: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.013333333333333334; // 4d0e67: fmul qword ptr [0x968ef8]
        R.st[0] = R.st[0] + 1.0; // 4d0e6d: fadd qword ptr [0x967890]
        R.m.wf32(((esp + 0x14) | 0) >>> 0, R.st[0]); // 4d0e73: fst dword ptr [esp + 0x14]
        m.w32((esp + 0x14 /*loc30*/) >>> 0, ecx); // 4d0e77: mov dword ptr [esp + 0x14], ecx
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d0e7b: fmulp st(1)
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d0e7d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.013333333333333334; // 4d0e81: fmul qword ptr [0x968ef8]
        R.st[0] = R.st[0] + 1.0; // 4d0e87: fadd qword ptr [0x967890]
        R.m.wf32(((esp + 0x14) | 0) >>> 0, R.st[0]); // 4d0e8d: fst dword ptr [esp + 0x14]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d0e91: fmulp st(1)
        R.st[1] = R.st[0]; R.fpop(); // 4d0e93: fstp st(1)
        { pc = 29; continue; }
      case 29: // 4d0e95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0e95, R); }
        eax = (((m.u8((esi + 0x2d) >>> 0)) << 24 >> 24)) | 0; // 4d0e95: movsx eax, byte ptr [esi + 0x2d]
        edx = eax; // 4d0e99: mov edx, eax
        edx = (Math.imul(eax, edx)) | 0; // 4d0e9b: imul edx, eax
        m.w32((esp + 0x14 /*loc30*/) >>> 0, edx); // 4d0e9e: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d0ea2: fild dword ptr [esp + 0x14]
        eax = (((m.u16((esi + 0x9) >>> 0)) << 16 >> 16)) | 0; // 4d0ea6: movsx eax, word ptr [esi + 9]
        R.st[0] = R.st[0] * 0.05; // 4d0eaa: fmul qword ptr [0x967888]
        m.w32((esp + 0x24 /*loc20*/) >>> 0, eax); // 4d0eb0: mov dword ptr [esp + 0x24], eax
        R.st[0] = R.st[0] * 0.034; // 4d0eb4: fmul qword ptr [0x968ee8]
        R.st[0] = 1.33 - R.st[0]; // 4d0eba: fsubr qword ptr [0x968ee0]
        R.st[0] = R.st[0] * R.st[1]; // 4d0ec0: fmul st(1)
        R.m.wf32(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 4d0ec2: fstp dword ptr [esp + 0x14]
        R.fpop(); // 4d0ec6: fstp st(0)
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 4d0ec8: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.0003333333333333333; // 4d0ecc: fmul qword ptr [0x968ed8]
        R.st[0] = R.st[0] + 0.17; // 4d0ed2: fadd qword ptr [0x968ed0]
        R.fcom(R.st[0], 1.1); // 4d0ed8: fcom qword ptr [0x9689c0]
        eax = (eax & -65536) | R.sw(); // 4d0ede: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d0ee0: test ah, 1
        if (fr === 0) { pc = 31; continue; } // 4d0ee3: je 0x4d0eed
        { pc = 30; continue; }
      case 30: // 4d0ee5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0ee5, R); }
        R.fpop(); // 4d0ee5: fstp st(0)
        R.fpush(1.1); // 4d0ee7: fld qword ptr [0x9689c0]
        { pc = 31; continue; }
      case 31: // 4d0eed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0eed, R); }
        R.fpush(R.f32(((esp + 0x14) | 0))); // 4d0eed: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.01); R.fpop(); // 4d0ef1: fcomp qword ptr [0x967898]
        eax = (eax & -65536) | R.sw(); // 4d0ef7: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d0ef9: test ah, 1
        if (fr === 0) { pc = 33; continue; } // 4d0efc: je 0x4d0f08
        { pc = 32; continue; }
      case 32: // 4d0efe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0efe, R); }
        R.fpop(); // 4d0efe: fstp st(0)
        R.fpush(0.01); // 4d0f00: fld qword ptr [0x967898]
        { pc = 35; continue; } // 4d0f06: jmp 0x4d0f1d
      case 33: // 4d0f08
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f08, R); }
        R.fpush(R.f32(((esp + 0x14) | 0))); // 4d0f08: fld dword ptr [esp + 0x14]
        R.fpush(R.st[1]); // 4d0f0c: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4d0f0e: fcompp
        eax = (eax & -65536) | R.sw(); // 4d0f10: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d0f12: test ah, 1
        if (fr !== 0) { pc = 35; continue; } // 4d0f15: jne 0x4d0f1d
        { pc = 34; continue; }
      case 34: // 4d0f17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f17, R); }
        R.fpop(); // 4d0f17: fstp st(0)
        R.fpush(R.f32(((esp + 0x14) | 0))); // 4d0f19: fld dword ptr [esp + 0x14]
        { pc = 35; continue; }
      case 35: // 4d0f1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f1d, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 4d0f1d: mov ebx, dword ptr [ebp + 0xc]
        R.m.wf32(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 4d0f20: fstp dword ptr [esp + 0x14]
        fr = (ebx & ebx) | 0; fk = 10; // 4d0f24: test ebx, ebx
        if (fr !== 0) { pc = 37; continue; } // 4d0f26: jne 0x4d0f31
        { pc = 36; continue; }
      case 36: // 4d0f28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f28, R); }
        eax = (((m.u16((esi + 0xb) >>> 0)) << 16 >> 16)) | 0; // 4d0f28: movsx eax, word ptr [esi + 0xb]
        { pc = 47; continue; } // 4d0f2c: jmp 0x4d0fcf
      case 37: // 4d0f31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f31, R); }
        ecx = m.s32((ebx + 0xcf) >>> 0); // 4d0f31: mov ecx, dword ptr [ebx + 0xcf]
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 4d0f37: mov edx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d0f3a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d0f3c: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d0f3d: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d0f3e: call 0x5407e0
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 4d0f43: movsx edi, ax
        eax = m.s32((ebp + 0x14 /*arg3*/) >>> 0); // 4d0f46: mov eax, dword ptr [ebp + 0x14]
        esp = ((esp + 0xc) | 0) | 0; // 4d0f49: add esp, 0xc
        fa = (eax & 0xffff); fb = 0xffff; fk = 1; // 4d0f4c: cmp ax, 0xffff
        if (fa !== fb) { pc = 39; continue; } // 4d0f50: jne 0x4d0f69
        { pc = 38; continue; }
      case 38: // 4d0f52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f52, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 4d0f52: mov eax, dword ptr [ebp + 8]
        ecx = m.s32((ebx + 0xcf) >>> 0); // 4d0f55: mov ecx, dword ptr [ebx + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d0f5b: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d0f5c: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d0f5e: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d0f5f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d0f60: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e86d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d0f61: call 0x6e86d0
        esp = ((esp + 0x14) | 0) | 0; // 4d0f66: add esp, 0x14
        { pc = 39; continue; }
      case 39: // 4d0f69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f69, R); }
        edx = (((eax + eax * 2) | 0)) | 0; // 4d0f69: lea edx, [eax + eax*2]
        eax = (((eax + edx * 8) | 0)) | 0; // 4d0f6c: lea eax, [eax + edx*8]
        eax = (eax << 1) | 0; // 4d0f6f: shl eax, 1
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 4d0f71: test ax, ax
        if (!(((fr) & 0x8000) !== 0)) { pc = 41; continue; } // 4d0f74: jge 0x4d0f78
        { pc = 40; continue; }
      case 40: // 4d0f76
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f76, R); }
        eax = 0; // 4d0f76: xor eax, eax
        { pc = 41; continue; }
      case 41: // 4d0f78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f78, R); }
        fa = edi; fb = 0x1388; fk = 2; // 4d0f78: cmp edi, 0x1388
        ecx = edi; // 4d0f7e: mov ecx, edi
        if ((fa >>> 0) < (fb >>> 0)) { pc = 43; continue; } // 4d0f80: jb 0x4d0f87
        { pc = 42; continue; }
      case 42: // 4d0f82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f82, R); }
        ecx = 0x1388; // 4d0f82: mov ecx, 0x1388
        { pc = 43; continue; }
      case 43: // 4d0f87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0f87, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 4d0f87: movsx eax, ax
        eax = ((eax + edi) | 0) | 0; // 4d0f8a: add eax, edi
        m.w32((esp + 0x24 /*loc20*/) >>> 0, eax); // 4d0f8c: mov dword ptr [esp + 0x24], eax
        eax = 0; // 4d0f90: xor eax, eax
        m.w32((esp + 0x28 /*loc1c*/) >>> 0, eax); // 4d0f92: mov dword ptr [esp + 0x28], eax
        R.fpush(R.i64(((esp + 0x24) | 0))); // 4d0f96: fild qword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*loc20*/) >>> 0, ecx); // 4d0f9a: mov dword ptr [esp + 0x24], ecx
        m.w32((esp + 0x28 /*loc1c*/) >>> 0, eax); // 4d0f9e: mov dword ptr [esp + 0x28], eax
        R.fpush(R.i64(((esp + 0x24) | 0))); // 4d0fa2: fild qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f32(((esp + 0x14) | 0)); // 4d0fa6: fmul dword ptr [esp + 0x14]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4d0faa: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333432674408; // 4d0fac: fmul dword ptr [0x968f08]
        R.ftol(); eax = R.eax; edx = R.edx; // 4d0fb2: call 0x945640
        fa = eax; fb = 0x1; fk = 2; // 4d0fb7: cmp eax, 1
        if ((fa >>> 0) > (fb >>> 0)) { pc = 45; continue; } // 4d0fba: ja 0x4d0fc3
        { pc = 44; continue; }
      case 44: // 4d0fbc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0fbc, R); }
        eax = 0x1; // 4d0fbc: mov eax, 1
        { pc = 47; continue; } // 4d0fc1: jmp 0x4d0fcf
      case 45: // 4d0fc3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0fc3, R); }
        fa = eax; fb = 0x2ee0; fk = 2; // 4d0fc3: cmp eax, 0x2ee0
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 47; continue; } // 4d0fc8: jbe 0x4d0fcf
        { pc = 46; continue; }
      case 46: // 4d0fca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0fca, R); }
        eax = 0x2ee0; // 4d0fca: mov eax, 0x2ee0
        { pc = 47; continue; }
      case 47: // 4d0fcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0fcf, R); }
        esi = (esi & -65536) | (((m.u16((esi + 0xd) >>> 0)) & 0xffff) << 0); // 4d0fcf: mov si, word ptr [esi + 0xd]
        fa = (esi & 0xffff); fb = 0x1388; fk = 1; // 4d0fd3: cmp si, 0x1388
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 56; continue; } // 4d0fd8: jle 0x4d1062
        { pc = 48; continue; }
      case 48: // 4d0fde
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0fde, R); }
        ecx = m.s32((esp + 0x2c /*loc18*/) >>> 0); // 4d0fde: mov ecx, dword ptr [esp + 0x2c]
        edx = m.s32((esp + 0x30 /*loc14*/) >>> 0); // 4d0fe2: mov edx, dword ptr [esp + 0x30]
        ecx = ((ecx + 0x4) | 0) | 0; // 4d0fe6: add ecx, 4
        fa = edx; fb = ecx; fk = 2; // 4d0fe9: cmp edx, ecx
        if (fa >= fb) { pc = 56; continue; } // 4d0feb: jge 0x4d1062
        { pc = 49; continue; }
      case 49: // 4d0fed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d0fed, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 4d0fed: movsx ecx, si
        edx = eax; // 4d0ff0: mov edx, eax
        m.w32((esp + 0x30 /*loc14*/) >>> 0, ecx); // 4d0ff2: mov dword ptr [esp + 0x30], ecx
        edx = ((edx >>> 1) | 0) | 0; // 4d0ff6: shr edx, 1
        ecx = (((edx + ecx + -0x9c4) | 0)) | 0; // 4d0ff8: lea ecx, [edx + ecx - 0x9c4]
        fa = ecx; fb = eax; fk = 2; // 4d0fff: cmp ecx, eax
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 51; continue; } // 4d1001: jbe 0x4d1005
        { pc = 50; continue; }
      case 50: // 4d1003
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1003, R); }
        eax = ecx; // 4d1003: mov eax, ecx
        { pc = 51; continue; }
      case 51: // 4d1005
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1005, R); }
        fa = (esi & 0xffff); fb = 0x1f40; fk = 1; // 4d1005: cmp si, 0x1f40
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 56; continue; } // 4d100a: jle 0x4d1062
        { pc = 52; continue; }
      case 52: // 4d100c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d100c, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x13 /*loc31*/) >>> 0)) & 0xff) << 0); // 4d100c: mov cl, byte ptr [esp + 0x13]
        edx = (edx & -256) | (((m.u8((esp + 0x12 /*loc32*/) >>> 0)) & 0xff) << 0); // 4d1010: mov dl, byte ptr [esp + 0x12]
        fa = (ecx & 0xff); fb = (edx & 0xff); fk = 0; // 4d1014: cmp cl, dl
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 56; continue; } // 4d1016: jg 0x4d1062
        { pc = 53; continue; }
      case 53: // 4d1018
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1018, R); }
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d1018: fild dword ptr [esp + 0x30]
        edx = eax; // 4d101c: mov edx, eax
        ecx = 0; // 4d101e: xor ecx, ecx
        edx = ((edx >>> 1) | 0) | 0; // 4d1020: shr edx, 1
        R.st[0] = R.st[0] * 2.25; // 4d1022: fmul qword ptr [0x968ec8]
        m.w32((esp + 0x30 /*loc14*/) >>> 0, edx); // 4d1028: mov dword ptr [esp + 0x30], edx
        m.w32((esp + 0x34 /*loc10*/) >>> 0, ecx); // 4d102c: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.i64(((esp + 0x30) | 0))); // 4d1030: fild qword ptr [esp + 0x30]
        m.w32((esp + 0x30 /*loc14*/) >>> 0, eax); // 4d1034: mov dword ptr [esp + 0x30], eax
        m.w32((esp + 0x34 /*loc10*/) >>> 0, ecx); // 4d1038: mov dword ptr [esp + 0x34], ecx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4d103c: faddp st(1)
        R.st[0] = R.st[0] - 12500.0; // 4d103e: fsub qword ptr [0x968ec0]
        R.fpush(R.i64(((esp + 0x30) | 0))); // 4d1044: fild qword ptr [esp + 0x30]
        R.m.wf64(((esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 4d1048: fstp qword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f64(((esp + 0x30) | 0))); // 4d104c: fcom qword ptr [esp + 0x30]
        eax = (eax & -65536) | R.sw(); // 4d1050: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d1052: test ah, 0x41
        if (fr === 0) { pc = 55; continue; } // 4d1055: je 0x4d105d
        { pc = 54; continue; }
      case 54: // 4d1057
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1057, R); }
        R.fpop(); // 4d1057: fstp st(0)
        R.fpush(R.f64(((esp + 0x30) | 0))); // 4d1059: fld qword ptr [esp + 0x30]
        { pc = 55; continue; }
      case 55: // 4d105d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d105d, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 4d105d: call 0x945640
        { pc = 56; continue; }
      case 56: // 4d1062
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1062, R); }
        ecx = eax; // 4d1062: mov ecx, eax
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 4d1064: mov edi, dword ptr [ebp + 8]
        ecx = (Math.imul(eax, ecx)) | 0; // 4d1067: imul ecx, eax
        eax = (eax & -256) | (((m.u8((edi + 0x22) >>> 0)) & 0xff) << 0); // 4d106a: mov al, byte ptr [edi + 0x22]
        m.w32((esp + 0x30 /*loc14*/) >>> 0, ecx); // 4d106d: mov dword ptr [esp + 0x30], ecx
        m.w32((esp + 0x34 /*loc10*/) >>> 0, 0x0); // 4d1071: mov dword ptr [esp + 0x34], 0
        R.fpush(R.i64(((esp + 0x30) | 0))); // 4d1079: fild qword ptr [esp + 0x30]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 4d107d: test al, al
        R.st[0] = R.st[0] * R.f64(((esp + 0x38) | 0)); // 4d107f: fmul qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 1e-08; // 4d1083: fmul qword ptr [0x968eb8]
        if (fr === 0) { pc = 65; continue; } // 4d1089: je 0x4d10d3
        { pc = 57; continue; }
      case 57: // 4d108b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d108b, R); }
        ecx = m.s32((edi + 0x1a) >>> 0); // 4d108b: mov ecx, dword ptr [edi + 0x1a]
        fr = (ecx & ecx) | 0; fk = 10; // 4d108e: test ecx, ecx
        if (fr === 0) { pc = 65; continue; } // 4d1090: je 0x4d10d3
        { pc = 58; continue; }
      case 58: // 4d1092
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1092, R); }
        ecx = (((m.u16((ecx + 0x8e) >>> 0)) << 16 >> 16)) | 0; // 4d1092: movsx ecx, word ptr [ecx + 0x8e]
        eax = (eax & 0xff) | 0; // 4d1099: and eax, 0xff
        ecx = (Math.imul(eax, ecx)) | 0; // 4d109e: imul ecx, eax
        eax = 0x38e38e39; // 4d10a1: mov eax, 0x38e38e39
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 4d10a6: imul ecx
        edx = (edx >> 2) | 0; // 4d10a8: sar edx, 2
        eax = edx; // 4d10ab: mov eax, edx
        ecx = m.s32((esp + 0x18 /*loc2c*/) >>> 0); // 4d10ad: mov ecx, dword ptr [esp + 0x18]
        eax = ((eax >>> 31) | 0) | 0; // 4d10b1: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 4d10b4: add edx, eax
        eax = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 4d10b6: movsx eax, dx
        fa = eax; fb = ecx; fk = 2; // 4d10b9: cmp eax, ecx
        edx = eax; // 4d10bb: mov edx, eax
        if (fa < fb) { pc = 60; continue; } // 4d10bd: jl 0x4d10c1
        { pc = 59; continue; }
      case 59: // 4d10bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10bf, R); }
        edx = ecx; // 4d10bf: mov edx, ecx
        { pc = 60; continue; }
      case 60: // 4d10c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10c1, R); }
        fr = (edx & edx) | 0; fk = 10; // 4d10c1: test edx, edx
        if (!(((fr) | 0) < 0)) { pc = 62; continue; } // 4d10c3: jge 0x4d10c9
        { pc = 61; continue; }
      case 61: // 4d10c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10c5, R); }
        eax = 0; // 4d10c5: xor eax, eax
        { pc = 64; continue; } // 4d10c7: jmp 0x4d10cf
      case 62: // 4d10c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10c9, R); }
        fa = eax; fb = ecx; fk = 2; // 4d10c9: cmp eax, ecx
        if (fa < fb) { pc = 64; continue; } // 4d10cb: jl 0x4d10cf
        { pc = 63; continue; }
      case 63: // 4d10cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10cd, R); }
        eax = ecx; // 4d10cd: mov eax, ecx
        { pc = 64; continue; }
      case 64: // 4d10cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10cf, R); }
        m.w8((esp + 0x13 /*loc31*/) >>> 0, (m.u8((esp + 0x13 /*loc31*/) >>> 0) + (eax & 0xff)) & 0xff); // 4d10cf: add byte ptr [esp + 0x13], al
        { pc = 65; continue; }
      case 65: // 4d10d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10d3, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x12 /*loc32*/) >>> 0)) & 0xff) << 0); // 4d10d3: mov al, byte ptr [esp + 0x12]
        edx = (edx & -256) | (((m.u8((esp + 0x13 /*loc31*/) >>> 0)) & 0xff) << 0); // 4d10d7: mov dl, byte ptr [esp + 0x13]
        eax = (eax & -256) | (((((eax & 0xff) - (edx & 0xff)) & 0xff) & 0xff) << 0); // 4d10db: sub al, dl
        fa = (eax & 0xff); fb = 0xa; fr = (fa + fb) & 0xff; fk = 4; eax = (eax & -256) | (((fr) & 0xff) << 0); // 4d10dd: add al, 0xa
        if (!(((fr) & 0x80) !== 0)) { pc = 67; continue; } // 4d10df: jns 0x4d10e5
        { pc = 66; continue; }
      case 66: // 4d10e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10e1, R); }
        eax = (eax & -256) | (((0) & 0xff) << 0); // 4d10e1: xor al, al
        { pc = 69; continue; } // 4d10e3: jmp 0x4d10eb
      case 67: // 4d10e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10e5, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 4d10e5: cmp al, 0x14
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 69; continue; } // 4d10e7: jl 0x4d10eb
        { pc = 68; continue; }
      case 68: // 4d10e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10e9, R); }
        eax = (eax & -256) | (((0x13) & 0xff) << 0); // 4d10e9: mov al, 0x13
        { pc = 69; continue; }
      case 69: // 4d10eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d10eb, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 4d10eb: movsx ecx, al
        fr = (ebx & ebx) | 0; fk = 10; // 4d10ee: test ebx, ebx
        edx = (((m.u8((ecx + 0x9a7f30) >>> 0)) << 24 >> 24)) | 0; // 4d10f0: movsx edx, byte ptr [ecx + 0x9a7f30]
        m.w32((esp + 0x30 /*loc14*/) >>> 0, edx); // 4d10f7: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d10fb: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * R.st[1]; // 4d10ff: fmul st(1)
        R.st[0] = R.st[0] * 0.01; // 4d1101: fmul qword ptr [0x967898]
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 4d1107: fstp qword ptr [esp + 0x38]
        R.fpop(); // 4d110b: fstp st(0)
        if (fr === 0) { pc = 90; continue; } // 4d110d: je 0x4d1225
        { pc = 70; continue; }
      case 70: // 4d1113
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1113, R); }
        ecx = m.s32((ebx + 0x57) >>> 0); // 4d1113: mov ecx, dword ptr [ebx + 0x57]
        fr = (ecx & ecx) | 0; fk = 10; // 4d1116: test ecx, ecx
        if (fr === 0) { pc = 81; continue; } // 4d1118: je 0x4d11ad
        { pc = 71; continue; }
      case 71: // 4d111e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d111e, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 4d111e: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 4d1121: test eax, eax
        if (fr === 0) { pc = 80; continue; } // 4d1123: je 0x4d11a2
        { pc = 72; continue; }
      case 72: // 4d1125
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1125, R); }
        eax = (((m.u8((eax + 0x7e) >>> 0)) << 24 >> 24)) | 0; // 4d1125: movsx eax, byte ptr [eax + 0x7e]
        m.w32((esp + 0x30 /*loc14*/) >>> 0, eax); // 4d1129: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d112d: fild dword ptr [esp + 0x30]
        R.fcom(R.st[0], 1.0); // 4d1131: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 4d1137: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d1139: test ah, 1
        if (fr !== 0) { pc = 74; continue; } // 4d113c: jne 0x4d114b
        { pc = 73; continue; }
      case 73: // 4d113e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d113e, R); }
        R.fcom(R.st[0], 3.0); // 4d113e: fcom qword ptr [0x968930]
        eax = (eax & -65536) | R.sw(); // 4d1144: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d1146: test ah, 0x41
        if (fr !== 0) { pc = 75; continue; } // 4d1149: jne 0x4d1153
        { pc = 74; continue; }
      case 74: // 4d114b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d114b, R); }
        R.fpop(); // 4d114b: fstp st(0)
        R.fpush(3.0); // 4d114d: fld qword ptr [0x968930]
        { pc = 75; continue; }
      case 75: // 4d1153
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1153, R); }
        R.st[0] = R.st[0] + 1.0; // 4d1153: fadd qword ptr [0x967890]
        eax = (((m.u8((ebx + 0x64) >>> 0)) << 24 >> 24)) | 0; // 4d1159: movsx eax, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * 0.5; // 4d115d: fmul qword ptr [0x968968]
        fa = eax; fb = 0x2; fk = 2; eax = ((fa - fb) | 0) | 0; // 4d1163: sub eax, 2
        if (fa === fb) { pc = 78; continue; } // 4d1166: je 0x4d1173
        { pc = 76; continue; }
      case 76: // 4d1168
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1168, R); }
        fb = ((fa >>> 0) < (fb >>> 0)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 4d1168: dec eax
        if (fr !== 0) { pc = 79; continue; } // 4d1169: jne 0x4d1175
        { pc = 77; continue; }
      case 77: // 4d116b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d116b, R); }
        R.st[0] = R.st[0] * 7.5; // 4d116b: fmul qword ptr [0x968eb0]
        { pc = 79; continue; } // 4d1171: jmp 0x4d1175
      case 78: // 4d1173
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1173, R); }
        R.st[0] = R.st[0] + R.st[0]; // 4d1173: fadd st(0), st(0)
        { pc = 79; continue; }
      case 79: // 4d1175
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1175, R); }
        eax = (((m.u16((ecx + 0x69) >>> 0)) << 16 >> 16)) | 0; // 4d1175: movsx eax, word ptr [ecx + 0x69]
        eax = (Math.imul(eax, eax)) | 0; // 4d1179: imul eax, eax
        ecx = (((eax + eax * 2) | 0)) | 0; // 4d117c: lea ecx, [eax + eax*2]
        edx = (((eax + ecx * 8) | 0)) | 0; // 4d117f: lea edx, [eax + ecx*8]
        eax = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 4d1182: movsx eax, word ptr [ebx + 0x80]
        edx = ((edx + eax) | 0) | 0; // 4d1189: add edx, eax
        m.w32((esp + 0x30 /*loc14*/) >>> 0, edx); // 4d118b: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d118f: fild dword ptr [esp + 0x30]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4d1193: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 4d1195: fmul qword ptr [0x968908]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4d119b: fdivp st(1)
        { pc = 91; continue; } // 4d119d: jmp 0x4d1238
      case 80: // 4d11a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11a2, R); }
        R.fpush(1.0); // 4d11a2: fld qword ptr [0x967890]
        { pc = 91; continue; } // 4d11a8: jmp 0x4d1238
      case 81: // 4d11ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11ad, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 4d11ad: mov ecx, dword ptr [ebx + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 4d11b0: test ecx, ecx
        if (fr === 0) { pc = 80; continue; } // 4d11b2: je 0x4d11a2
        { pc = 82; continue; }
      case 82: // 4d11b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11b4, R); }
        edx = (((m.u8((ecx + 0x7e) >>> 0)) << 24 >> 24)) | 0; // 4d11b4: movsx edx, byte ptr [ecx + 0x7e]
        m.w32((esp + 0x30 /*loc14*/) >>> 0, edx); // 4d11b8: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d11bc: fild dword ptr [esp + 0x30]
        R.fcom(R.st[0], 1.0); // 4d11c0: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 4d11c6: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d11c8: test ah, 1
        if (fr !== 0) { pc = 84; continue; } // 4d11cb: jne 0x4d11da
        { pc = 83; continue; }
      case 83: // 4d11cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11cd, R); }
        R.fcom(R.st[0], 3.0); // 4d11cd: fcom qword ptr [0x968930]
        eax = (eax & -65536) | R.sw(); // 4d11d3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d11d5: test ah, 0x41
        if (fr !== 0) { pc = 85; continue; } // 4d11d8: jne 0x4d11e2
        { pc = 84; continue; }
      case 84: // 4d11da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11da, R); }
        R.fpop(); // 4d11da: fstp st(0)
        R.fpush(3.0); // 4d11dc: fld qword ptr [0x968930]
        { pc = 85; continue; }
      case 85: // 4d11e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11e2, R); }
        eax = (((m.u8((ebx + 0x64) >>> 0)) << 24 >> 24)) | 0; // 4d11e2: movsx eax, byte ptr [ebx + 0x64]
        fa = eax; fb = 0x2; fk = 2; eax = ((fa - fb) | 0) | 0; // 4d11e6: sub eax, 2
        if (fa === fb) { pc = 88; continue; } // 4d11e9: je 0x4d11f6
        { pc = 86; continue; }
      case 86: // 4d11eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11eb, R); }
        fb = ((fa >>> 0) < (fb >>> 0)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 4d11eb: dec eax
        if (fr !== 0) { pc = 89; continue; } // 4d11ec: jne 0x4d11f8
        { pc = 87; continue; }
      case 87: // 4d11ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11ee, R); }
        R.st[0] = R.st[0] * 7.5; // 4d11ee: fmul qword ptr [0x968eb0]
        { pc = 89; continue; } // 4d11f4: jmp 0x4d11f8
      case 88: // 4d11f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11f6, R); }
        R.st[0] = R.st[0] + R.st[0]; // 4d11f6: fadd st(0), st(0)
        { pc = 89; continue; }
      case 89: // 4d11f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d11f8, R); }
        eax = (((m.u8((ecx + 0x85) >>> 0)) << 24 >> 24)) | 0; // 4d11f8: movsx eax, byte ptr [ecx + 0x85]
        eax = (Math.imul(eax, eax)) | 0; // 4d11ff: imul eax, eax
        ecx = (((eax + eax * 2) | 0)) | 0; // 4d1202: lea ecx, [eax + eax*2]
        edx = (((eax + ecx * 8) | 0)) | 0; // 4d1205: lea edx, [eax + ecx*8]
        eax = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 4d1208: movsx eax, word ptr [ebx + 0x80]
        edx = ((edx + eax) | 0) | 0; // 4d120f: add edx, eax
        m.w32((esp + 0x30 /*loc14*/) >>> 0, edx); // 4d1211: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d1215: fild dword ptr [esp + 0x30]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4d1219: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 4d121b: fmul qword ptr [0x968908]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4d1221: fdivp st(1)
        { pc = 91; continue; } // 4d1223: jmp 0x4d1238
      case 90: // 4d1225
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1225, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 4d1225: push 3
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 4d1227: call 0x90cfc0
        esp = ((esp + 0x4) | 0) | 0; // 4d122c: add esp, 4
        eax = ((eax + 1) | 0) | 0; // 4d122f: inc eax
        m.w32((esp + 0x30 /*loc14*/) >>> 0, eax); // 4d1230: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d1234: fild dword ptr [esp + 0x30]
        { pc = 91; continue; }
      case 91: // 4d1238
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1238, R); }
        R.fpush(20.0); // 4d1238: fld qword ptr [0x968ea8]
        R.st[0] = R.st[0] - R.st[1]; // 4d123e: fsub st(1)
        R.fpush(R.st[0]); // 4d1240: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d1242: fmulp st(1)
        R.st[0] = R.st[0] * 0.2; // 4d1244: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] * 0.02; // 4d124a: fmul qword ptr [0x968a98]
        R.st[0] = 1.0 - R.st[0]; // 4d1250: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 0.1); // 4d1256: fcom qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 4d125c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d125e: test ah, 1
        if (fr === 0) { pc = 93; continue; } // 4d1261: je 0x4d126d
        { pc = 92; continue; }
      case 92: // 4d1263
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1263, R); }
        R.fpop(); // 4d1263: fstp st(0)
        R.fpush(0.1); // 4d1265: fld qword ptr [0x967880]
        { pc = 95; continue; } // 4d126b: jmp 0x4d1282
      case 93: // 4d126d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d126d, R); }
        R.fcom(R.st[0], 1.1); // 4d126d: fcom qword ptr [0x9689c0]
        eax = (eax & -65536) | R.sw(); // 4d1273: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d1275: test ah, 0x41
        if (fr !== 0) { pc = 95; continue; } // 4d1278: jne 0x4d1282
        { pc = 94; continue; }
      case 94: // 4d127a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d127a, R); }
        R.fpop(); // 4d127a: fstp st(0)
        R.fpush(1.1); // 4d127c: fld qword ptr [0x9689c0]
        { pc = 95; continue; }
      case 95: // 4d1282
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1282, R); }
        R.st[0] = R.st[0] * R.f64(((esp + 0x38) | 0)); // 4d1282: fmul qword ptr [esp + 0x38]
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 4d1286: fstp qword ptr [esp + 0x38]
        R.fpush(R.st[0]); // 4d128a: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 4d128c: fmul st(1)
        R.fpush(R.st[0]); // 4d128e: fld st(0)
        R.st[0] = R.st[0] * 65000.0; // 4d1290: fmul qword ptr [0x968ea0]
        R.fcom(R.st[0], R.f64(((esp + 0x38) | 0))); R.fpop(); // 4d1296: fcomp qword ptr [esp + 0x38]
        eax = (eax & -65536) | R.sw(); // 4d129a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d129c: test ah, 1
        if (fr === 0) { pc = 97; continue; } // 4d129f: je 0x4d12bb
        { pc = 96; continue; }
      case 96: // 4d12a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12a1, R); }
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d12a1: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.25; // 4d12a5: fmul qword ptr [0x9689e0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4d12ab: fxch st(1)
        R.st[0] = R.st[0] * 32500.0; // 4d12ad: fmul qword ptr [0x968e98]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4d12b3: faddp st(1)
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 4d12b5: fstp qword ptr [esp + 0x38]
        { pc = 98; continue; } // 4d12b9: jmp 0x4d12bd
      case 97: // 4d12bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12bb, R); }
        R.fpop(); // 4d12bb: fstp st(0)
        { pc = 98; continue; }
      case 98: // 4d12bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12bd, R); }
        R.st[0] = R.st[0] * 5000.0; // 4d12bd: fmul qword ptr [0x9688e8]
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d12c3: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4d12c7: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 4d12c9: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d12cb: test ah, 1
        if (fr === 0) { pc = 100; continue; } // 4d12ce: je 0x4d12d6
        { pc = 99; continue; }
      case 99: // 4d12d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12d0, R); }
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 4d12d0: fstp qword ptr [esp + 0x38]
        { pc = 101; continue; } // 4d12d4: jmp 0x4d12d8
      case 100: // 4d12d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12d6, R); }
        R.fpop(); // 4d12d6: fstp st(0)
        { pc = 101; continue; }
      case 101: // 4d12d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12d8, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x10 /*arg2*/) >>> 0)) & 0xff) << 0); // 4d12d8: mov al, byte ptr [ebp + 0x10]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 4d12db: test al, al
        if (fr === 0) { pc = 115; break out; } // 4d12dd: je 0x4d1390
        { pc = 102; continue; }
      case 102: // 4d12e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12e3, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 4d12e3: test ebx, ebx
        if (fr === 0) { pc = 110; break out; } // 4d12e5: je 0x4d1351
        { pc = 103; continue; }
      case 103: // 4d12e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12e7, R); }
        ebx = m.s32((ebx + 0x53) >>> 0); // 4d12e7: mov ebx, dword ptr [ebx + 0x53]
        fr = (ebx & ebx) | 0; fk = 10; // 4d12ea: test ebx, ebx
        if (fr === 0) { pc = 110; break out; } // 4d12ec: je 0x4d1351
        { pc = 104; continue; }
      case 104: // 4d12ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12ee, R); }
        ecx = m.s32((ebx) >>> 0); // 4d12ee: mov ecx, dword ptr [ebx]
        eax = m.s32(0x9cf434); // 4d12f0: mov eax, dword ptr [0x9cf434]
        fa = ecx; fb = eax; fk = 2; // 4d12f5: cmp ecx, eax
        if (fa !== fb) { pc = 110; break out; } // 4d12f7: jne 0x4d1351
        { pc = 105; continue; }
      case 105: // 4d12f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d12f9, R); }
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d12f9: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], 6000000.0); R.fpop(); // 4d12fd: fcomp qword ptr [0x968e90]
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d1303: fld qword ptr [esp + 0x38]
        eax = (eax & -65536) | R.sw(); // 4d1307: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d1309: test ah, 1
        if (fr === 0) { pc = 108; break out; } // 4d130c: je 0x4d1347
        { pc = 106; break out; }
      default: throw new Error(`f_4d0c60: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_4d0c60_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 106: // 4d130e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d130e, R); }
        R.st[0] = R.st[0] * 1.6666666666666668e-07; // 4d130e: fmul qword ptr [0x968e88]
        R.st[0] = R.st[0] * 0.6; // 4d1314: fmul qword ptr [0x968e48]
        R.st[0] = R.st[0] + 0.3; // 4d131a: fadd qword ptr [0x968e80]
        R.st[0] = R.st[0] * R.f64(((esp + 0x38) | 0)); // 4d1320: fmul qword ptr [esp + 0x38]
        R.fpush(5000.0); // 4d1324: fld qword ptr [0x9688e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4d132a: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 4d132c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d132e: test ah, 0x41
        if (fr !== 0) { pc = 109; continue; } // 4d1331: jne 0x4d134d
        { pc = 107; continue; }
      case 107: // 4d1333
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1333, R); }
        R.fpop(); // 4d1333: fstp st(0)
        m.w32((esp + 0x38 /*locc*/) >>> 0, 0x0); // 4d1335: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc8*/) >>> 0, 0x40b38800); // 4d133d: mov dword ptr [esp + 0x3c], 0x40b38800
        { pc = 110; continue; } // 4d1345: jmp 0x4d1351
      case 108: // 4d1347
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1347, R); }
        R.st[0] = R.st[0] * 0.9; // 4d1347: fmul qword ptr [0x9689d8]
        { pc = 109; continue; }
      case 109: // 4d134d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d134d, R); }
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 4d134d: fstp qword ptr [esp + 0x38]
        { pc = 110; continue; }
      case 110: // 4d1351
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1351, R); }
        esi = m.s32((esp + 0x1c /*loc28*/) >>> 0); // 4d1351: mov esi, dword ptr [esp + 0x1c]
        fr = (esi & esi) | 0; fk = 10; // 4d1355: test esi, esi
        if (fr === 0) { pc = 156; continue; } // 4d1357: je 0x4d15b9
        { pc = 111; continue; }
      case 111: // 4d135d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d135d, R); }
        ecx = esi; // 4d135d: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x867b50, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d135f: call 0x867b50
        fr = (eax & eax) | 0; fk = 10; // 4d1364: test eax, eax
        if (fr === 0) { pc = 156; continue; } // 4d1366: je 0x4d15b9
        { pc = 112; continue; }
      case 112: // 4d136c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d136c, R); }
        R.fpush(R.m.s32(((esi + 0x21) | 0) >>> 0)); // 4d136c: fild dword ptr [esi + 0x21]
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d136f: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4d1373: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 4d1375: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d1377: test ah, 1
        if (fr === 0) { pc = 114; continue; } // 4d137a: je 0x4d1382
        { pc = 113; continue; }
      case 113: // 4d137c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d137c, R); }
        R.fpop(); // 4d137c: fstp st(0)
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d137e: fld qword ptr [esp + 0x38]
        { pc = 114; continue; }
      case 114: // 4d1382
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1382, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 4d1382: call 0x945640
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d1387: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d1388: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d1389: pop ebx
        esp = ebp; // 4d138a: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d138c: pop ebp
        R.retN = 5; R.rv = eax; pc = -1; break out; // 4d138d: ret 0x14
      case 115: // 4d1390
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1390, R); }
        esi = m.s32((esp + 0x1c /*loc28*/) >>> 0); // 4d1390: mov esi, dword ptr [esp + 0x1c]
        fr = (esi & esi) | 0; fk = 10; // 4d1394: test esi, esi
        if (fr === 0) { pc = 131; continue; } // 4d1396: je 0x4d1476
        { pc = 116; continue; }
      case 116: // 4d139c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d139c, R); }
        ecx = m.s32(0xde1f54); // 4d139c: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d13a2: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d0a70, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d13a3: call 0x8d0a70
        fr = (eax & eax) | 0; fk = 10; // 4d13a8: test eax, eax
        if (fr === 0) { pc = 136; continue; } // 4d13aa: je 0x4d14a9
        { pc = 117; continue; }
      case 117: // 4d13b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d13b0, R); }
        eax = 0; // 4d13b0: xor eax, eax
        edx = 0; // 4d13b2: xor edx, edx
        eax = (eax & -65536) | (((m.u16((esi + 0x2f) >>> 0)) & 0xffff) << 0); // 4d13b4: mov ax, word ptr [esi + 0x2f]
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 4d13b8: mov dx, word ptr [0xae2c92]
        eax = ((eax - edx) | 0) | 0; // 4d13bf: sub eax, edx
        edx = (((m.u16((esi + 0x2d) >>> 0)) << 16 >> 16)) | 0; // 4d13c1: movsx edx, word ptr [esi + 0x2d]
        ecx = (((eax + eax * 8) | 0)) | 0; // 4d13c5: lea ecx, [eax + eax*8]
        eax = (((eax + ecx * 8) | 0)) | 0; // 4d13c8: lea eax, [eax + ecx*8]
        ecx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 4d13cb: movsx ecx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 4d13d2: lea eax, [eax + eax*4]
        eax = ((eax + edx) | 0) | 0; // 4d13d5: add eax, edx
        eax = ((eax - ecx) | 0) | 0; // 4d13d7: sub eax, ecx
        fa = eax; fb = 0x1; fk = 2; // 4d13d9: cmp eax, 1
        m.w32((esp + 0x14 /*loc30*/) >>> 0, eax); // 4d13dc: mov dword ptr [esp + 0x14], eax
        if (fa < fb) { pc = 160; continue; } // 4d13e0: jl 0x4d15e7
        { pc = 118; continue; }
      case 118: // 4d13e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d13e6, R); }
        fa = ebx; fb = m.s32((esp + 0x20 /*loc24*/) >>> 0); fk = 2; // 4d13e6: cmp ebx, dword ptr [esp + 0x20]
        if (fa !== fb) { pc = 122; continue; } // 4d13ea: jne 0x4d1415
        { pc = 119; continue; }
      case 119: // 4d13ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d13ec, R); }
        ecx = (ecx & -256) | (((m.u8((esi + 0x3d) >>> 0)) & 0xff) << 0); // 4d13ec: mov cl, byte ptr [esi + 0x3d]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 4d13ef: test cl, cl
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 122; continue; } // 4d13f1: jle 0x4d1415
        { pc = 120; continue; }
      case 120: // 4d13f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d13f3, R); }
        edx = (edx & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 4d13f3: mov dl, byte ptr [esi + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 4d13f6: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x2; fk = 0; // 4d13f9: cmp dl, 2
        if (fa !== fb) { pc = 125; continue; } // 4d13fc: jne 0x4d1432
        { pc = 121; continue; }
      case 121: // 4d13fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d13fe, R); }
        ecx = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 4d13fe: movsx ecx, cl
        edx = (((ecx * 8) | 0)) | 0; // 4d1401: lea edx, [ecx*8]
        edx = ((edx - ecx) | 0) | 0; // 4d1408: sub edx, ecx
        eax = (((eax + edx + 0xc8) | 0)) | 0; // 4d140a: lea eax, [eax + edx + 0xc8]
        m.w32((esp + 0x14 /*loc30*/) >>> 0, eax); // 4d1411: mov dword ptr [esp + 0x14], eax
        { pc = 122; continue; }
      case 122: // 4d1415
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1415, R); }
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d1415: fld qword ptr [esp + 0x38]
        { pc = 123; continue; }
      case 123: // 4d1419
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1419, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 4d1419: fild dword ptr [esp + 0x14]
        fa = eax; fb = 0x15e; fk = 2; // 4d141d: cmp eax, 0x15e
        R.st[0] = R.st[0] * 0.0014285714285714286; // 4d1422: fmul qword ptr [0x968e78]
        if (fa >= fb) { pc = 126; continue; } // 4d1428: jge 0x4d143e
        { pc = 124; continue; }
      case 124: // 4d142a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d142a, R); }
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d142a: fmulp st(1)
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 4d142c: fst qword ptr [esp + 0x38]
        { pc = 137; continue; } // 4d1430: jmp 0x4d14ad
      case 125: // 4d1432
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1432, R); }
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d1432: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.5; // 4d1436: fmul qword ptr [0x968968]
        { pc = 123; continue; } // 4d143c: jmp 0x4d1419
      case 126: // 4d143e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d143e, R); }
        R.st[0] = 2.5 - R.st[0]; // 4d143e: fsubr qword ptr [0x968e18]
        R.fcom(R.st[0], 1.0); // 4d1444: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 4d144a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d144c: test ah, 1
        if (fr === 0) { pc = 128; continue; } // 4d144f: je 0x4d1459
        { pc = 127; continue; }
      case 127: // 4d1451
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1451, R); }
        R.fpop(); // 4d1451: fstp st(0)
        R.fpush(1.0); // 4d1453: fld dword ptr [0x968e70]
        { pc = 128; continue; }
      case 128: // 4d1459
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1459, R); }
        R.fcom(R.st[0], 2.0); // 4d1459: fcom qword ptr [0x968950]
        eax = (eax & -65536) | R.sw(); // 4d145f: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d1461: test ah, 0x41
        if (fr !== 0) { pc = 130; continue; } // 4d1464: jne 0x4d146e
        { pc = 129; continue; }
      case 129: // 4d1466
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1466, R); }
        R.fpop(); // 4d1466: fstp st(0)
        R.fpush(2.0); // 4d1468: fld dword ptr [0x9689a8]
        { pc = 130; continue; }
      case 130: // 4d146e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d146e, R); }
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4d146e: fdivp st(1)
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 4d1470: fst qword ptr [esp + 0x38]
        { pc = 137; continue; } // 4d1474: jmp 0x4d14ad
      case 131: // 4d1476
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1476, R); }
        R.fpush(0.0); // 4d1476: fld qword ptr [0x9689a0]
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 4d147c: fst qword ptr [esp + 0x38]
        { pc = 132; continue; }
      case 132: // 4d1480
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1480, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 4d1480: test ebx, ebx
        if (fr === 0) { pc = 152; continue; } // 4d1482: je 0x4d1596
        { pc = 133; continue; }
      case 133: // 4d1488
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1488, R); }
        ebx = m.s32((ebx + 0x53) >>> 0); // 4d1488: mov ebx, dword ptr [ebx + 0x53]
        fr = (ebx & ebx) | 0; fk = 10; // 4d148b: test ebx, ebx
        if (fr === 0) { pc = 152; continue; } // 4d148d: je 0x4d1596
        { pc = 134; continue; }
      case 134: // 4d1493
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1493, R); }
        ecx = m.s32((ebx) >>> 0); // 4d1493: mov ecx, dword ptr [ebx]
        eax = m.s32(0x9cf300); // 4d1495: mov eax, dword ptr [0x9cf300]
        fa = ecx; fb = eax; fk = 2; // 4d149a: cmp ecx, eax
        if (fa !== fb) { pc = 145; continue; } // 4d149c: jne 0x4d151d
        { pc = 135; continue; }
      case 135: // 4d149e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d149e, R); }
        R.st[0] = R.st[0] * 0.8; // 4d149e: fmul qword ptr [0x9689b0]
        { pc = 151; continue; } // 4d14a4: jmp 0x4d1592
      case 136: // 4d14a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14a9, R); }
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d14a9: fld qword ptr [esp + 0x38]
        { pc = 137; continue; }
      case 137: // 4d14ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14ad, R); }
        R.fcom(R.st[0], 0.0); // 4d14ad: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 4d14b3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x40) & 0xff; fk = 8; // 4d14b5: test ah, 0x40
        if (fr !== 0) { pc = 132; continue; } // 4d14b8: jne 0x4d1480
        { pc = 138; continue; }
      case 138: // 4d14ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14ba, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 4d14ba: test ebx, ebx
        if (fr === 0) { pc = 152; continue; } // 4d14bc: je 0x4d1596
        { pc = 139; continue; }
      case 139: // 4d14c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14c2, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 4d14c2: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 4d14c5: test eax, eax
        if (fr === 0) { pc = 132; continue; } // 4d14c7: je 0x4d1480
        { pc = 140; continue; }
      case 140: // 4d14c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14c9, R); }
        eax = m.s32((eax) >>> 0); // 4d14c9: mov eax, dword ptr [eax]
        ecx = m.s32(0x9cf434); // 4d14cb: mov ecx, dword ptr [0x9cf434]
        fa = eax; fb = ecx; fk = 2; // 4d14d1: cmp eax, ecx
        if (fa !== fb) { pc = 132; continue; } // 4d14d3: jne 0x4d1480
        { pc = 141; continue; }
      case 141: // 4d14d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14d5, R); }
        R.fcom(R.st[0], 6000000.0); // 4d14d5: fcom qword ptr [0x968e90]
        eax = (eax & -65536) | R.sw(); // 4d14db: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d14dd: test ah, 1
        if (fr === 0) { pc = 144; continue; } // 4d14e0: je 0x4d1515
        { pc = 142; continue; }
      case 142: // 4d14e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d14e2, R); }
        R.fpush(R.st[0]); // 4d14e2: fld st(0)
        R.st[0] = R.st[0] * 1.6666666666666668e-07; // 4d14e4: fmul qword ptr [0x968e88]
        R.st[0] = R.st[0] * 0.6; // 4d14ea: fmul qword ptr [0x968e48]
        R.st[0] = R.st[0] + 0.3; // 4d14f0: fadd qword ptr [0x968e80]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4d14f6: fmulp st(1)
        R.fpush(5000.0); // 4d14f8: fld qword ptr [0x9688e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4d14fe: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 4d1500: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d1502: test ah, 0x41
        if (fr !== 0) { pc = 151; continue; } // 4d1505: jne 0x4d1592
        { pc = 143; continue; }
      case 143: // 4d150b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d150b, R); }
        R.fpop(); // 4d150b: fstp st(0)
        R.fpush(5000.0); // 4d150d: fld qword ptr [0x9688e8]
        { pc = 151; continue; } // 4d1513: jmp 0x4d1592
      case 144: // 4d1515
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1515, R); }
        R.st[0] = R.st[0] * 0.9; // 4d1515: fmul qword ptr [0x9689d8]
        { pc = 151; continue; } // 4d151b: jmp 0x4d1592
      case 145: // 4d151d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d151d, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 4d151d: test ebx, ebx
        if (fr === 0) { pc = 152; continue; } // 4d151f: je 0x4d1596
        { pc = 146; continue; }
      case 146: // 4d1521
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1521, R); }
        edx = m.s32((ebx) >>> 0); // 4d1521: mov edx, dword ptr [ebx]
        eax = m.s32(0x9cf484); // 4d1523: mov eax, dword ptr [0x9cf484]
        fa = edx; fb = eax; fk = 2; // 4d1528: cmp edx, eax
        if (fa !== fb) { pc = 152; continue; } // 4d152a: jne 0x4d1596
        { pc = 147; continue; }
      case 147: // 4d152c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d152c, R); }
        R.st[0] = R.st[0] * 0.25; // 4d152c: fmul qword ptr [0x9689e0]
        R.fcom(R.st[0], 125000.0); // 4d1532: fcom qword ptr [0x968e68]
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 4d1538: fst qword ptr [esp + 0x38]
        eax = (eax & -65536) | R.sw(); // 4d153c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d153e: test ah, 0x41
        if (fr !== 0) { pc = 149; continue; } // 4d1541: jne 0x4d1566
        { pc = 148; continue; }
      case 148: // 4d1543
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1543, R); }
        R.st[0] = R.st[0] - 125000.0; // 4d1543: fsub qword ptr [0x968e68]
        R.st[0] = R.st[0] * 0.5; // 4d1549: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 125000.0; // 4d154f: fadd qword ptr [0x968e68]
        R.ftol(); eax = R.eax; edx = R.edx; // 4d1555: call 0x945640
        m.w32((esp + 0x30 /*loc14*/) >>> 0, eax); // 4d155a: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d155e: fild dword ptr [esp + 0x30]
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 4d1562: fst qword ptr [esp + 0x38]
        { pc = 149; continue; }
      case 149: // 4d1566
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1566, R); }
        R.fcom(R.st[0], 250000.0); // 4d1566: fcom qword ptr [0x9688e0]
        eax = (eax & -65536) | R.sw(); // 4d156c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 4d156e: test ah, 0x41
        if (fr !== 0) { pc = 152; continue; } // 4d1571: jne 0x4d1596
        { pc = 150; continue; }
      case 150: // 4d1573
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1573, R); }
        R.st[0] = R.st[0] - 250000.0; // 4d1573: fsub qword ptr [0x9688e0]
        R.st[0] = R.st[0] * 0.5; // 4d1579: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 250000.0; // 4d157f: fadd qword ptr [0x9688e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 4d1585: call 0x945640
        m.w32((esp + 0x30 /*loc14*/) >>> 0, eax); // 4d158a: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 4d158e: fild dword ptr [esp + 0x30]
        { pc = 151; continue; }
      case 151: // 4d1592
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1592, R); }
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 4d1592: fst qword ptr [esp + 0x38]
        { pc = 152; continue; }
      case 152: // 4d1596
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d1596, R); }
        fr = (esi & esi) | 0; fk = 10; // 4d1596: test esi, esi
        if (fr === 0) { pc = 157; continue; } // 4d1598: je 0x4d15bd
        { pc = 153; continue; }
      case 153: // 4d159a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d159a, R); }
        ecx = esi; // 4d159a: mov ecx, esi
        R.fpop(); // 4d159c: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x867b50, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d159e: call 0x867b50
        fr = (eax & eax) | 0; fk = 10; // 4d15a3: test eax, eax
        if (fr === 0) { pc = 156; continue; } // 4d15a5: je 0x4d15b9
        { pc = 154; continue; }
      case 154: // 4d15a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15a7, R); }
        R.fpush(R.m.s32(((esi + 0x21) | 0) >>> 0)); // 4d15a7: fild dword ptr [esi + 0x21]
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d15aa: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4d15ae: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 4d15b0: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 4d15b2: test ah, 1
        if (fr === 0) { pc = 157; continue; } // 4d15b5: je 0x4d15bd
        { pc = 155; continue; }
      case 155: // 4d15b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15b7, R); }
        R.fpop(); // 4d15b7: fstp st(0)
        { pc = 156; continue; }
      case 156: // 4d15b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15b9, R); }
        R.fpush(R.f64(((esp + 0x38) | 0))); // 4d15b9: fld qword ptr [esp + 0x38]
        { pc = 157; continue; }
      case 157: // 4d15bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15bd, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 4d15bd: call 0x945640
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15c2: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15c3: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15c4: pop ebx
        esp = ebp; // 4d15c5: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15c7: pop ebp
        R.retN = 5; R.rv = eax; pc = -1; break out; // 4d15c8: ret 0x14
      case 158: // 4d15cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15cb, R); }
        fr = (edi & edi) | 0; fk = 10; // 4d15cb: test edi, edi
        if (fr === 0) { pc = 160; continue; } // 4d15cd: je 0x4d15e7
        { pc = 159; continue; }
      case 159: // 4d15cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15cf, R); }
        ecx = m.s32(0xde1f54); // 4d15cf: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d15d5: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d15d7: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d15d8: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d0780, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d15d9: call 0x8d0780
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15de: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15df: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15e0: pop ebx
        esp = ebp; // 4d15e1: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15e3: pop ebp
        R.retN = 5; R.rv = eax; pc = -1; break out; // 4d15e4: ret 0x14
      case 160: // 4d15e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d15e7, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15e7: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15e8: pop esi
        eax = 0; // 4d15e9: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15eb: pop ebx
        esp = ebp; // 4d15ec: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d15ee: pop ebp
        R.retN = 5; R.rv = eax; pc = -1; break out; // 4d15ef: ret 0x14
      default: throw new Error(`f_4d0c60: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4d0c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_4d0c60_0, f_4d0c60_1];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_4d0c60: blok ${pc}`);
  return R.rv;
}
f_4d0c60.shared = true;
