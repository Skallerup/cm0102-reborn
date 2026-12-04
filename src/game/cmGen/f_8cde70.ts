// 0x8cde70 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 26 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc9e0=2tc, 4cf5a0=1c, 600c90=3, 68d020=0t, 68d040=0t, 68d1b0=0t, 7f7490=2tc, 8c5cf0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };
const CV2 = { n: 3, thisEcx: true, calleeClean: true };
const CV3 = { n: 3, thisEcx: false, calleeClean: false };
const CV4 = { n: 1, thisEcx: false, calleeClean: true };

function f_8cde70_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8cde70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cde70, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8cde70: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x963f58); // 8cde72: push 0x963f58
        eax = 0; // 8cde77: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cde7d: push eax
        /* fs */ // 8cde7e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x10) | 0) | 0; // 8cde85: sub esp, 0x10
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8cde88: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8cde89: push ebp
        ebx = ecx; // 8cde8a: mov ebx, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8cde8c: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8cde8d: push edi
        ecx = (((esp + 0x10) | 0)) | 0; // 8cde8e: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d020, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cde92: call 0x68d020
        edi = m.s32((esp + 0x30 /*arg0*/) >>> 0); // 8cde97: mov edi, dword ptr [esp + 0x30]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, 0x0); // 8cde9b: mov dword ptr [esp + 0x28], 0
        fr = (edi & edi) | 0; fk = 10; // 8cdea3: test edi, edi
        if (fr === 0) { pc = 2; continue; } // 8cdea5: je 0x8cdeb7
        { pc = 1; continue; }
      case 1: // 8cdea7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdea7, R); }
        eax = m.s32((edi) >>> 0); // 8cdea7: mov eax, dword ptr [edi]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 8cdea9: mov ecx, dword ptr [0xae2364]
        fa = eax; fb = ecx; fk = 2; // 8cdeaf: cmp eax, ecx
        if (fa >= fb) { pc = 24; continue; } // 8cdeb1: jge 0x8ce0b5
        { pc = 2; continue; }
      case 2: // 8cdeb7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdeb7, R); }
        eax = m.s32((esp + 0x34 /*arg1*/) >>> 0); // 8cdeb7: mov eax, dword ptr [esp + 0x34]
        fr = (eax & eax) | 0; fk = 10; // 8cdebb: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 8cdebd: jne 0x8cdeec
        { pc = 3; continue; }
      case 3: // 8cdebf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdebf, R); }
        ecx = m.s32((edi) >>> 0); // 8cdebf: mov ecx, dword ptr [edi]
        edx = m.s32((ebx + 0x86e) >>> 0); // 8cdec1: mov edx, dword ptr [ebx + 0x86e]
        fr = (m.u8((edx + ecx * 8) >>> 0) & 0x1) & 0xff; fk = 8; // 8cdec7: test byte ptr [edx + ecx*8], 1
        if (fr === 0) { pc = 24; continue; } // 8cdecb: je 0x8ce0b5
        { pc = 4; continue; }
      case 4: // 8cded1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cded1, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cded1: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cded5: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdedd: call 0x68d040
        eax = 0x1; // 8cdee2: mov eax, 1
        { pc = 25; continue; } // 8cdee7: jmp 0x8ce0c8
      case 5: // 8cdeec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdeec, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 8cdeec: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 8cdef3: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 8cdef6: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 8cdef9: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 8cdeff: test eax, eax
        if (fr !== 0) { pc = 7; continue; } // 8cdf01: jne 0x8cdf2b
        { pc = 6; continue; }
      case 6: // 8cdf03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdf03, R); }
        ecx = m.s32((edi) >>> 0); // 8cdf03: mov ecx, dword ptr [edi]
        edx = m.s32((ebx + 0x86e) >>> 0); // 8cdf05: mov edx, dword ptr [ebx + 0x86e]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8cdf0b: mov dword ptr [esp + 0x28], 0xffffffff
        eax = (eax & -256) | (((m.u8((edx + ecx * 8) >>> 0)) & 0xff) << 0); // 8cdf13: mov al, byte ptr [edx + ecx*8]
        ecx = (((esp + 0x10) | 0)) | 0; // 8cdf16: lea ecx, [esp + 0x10]
        eax = (eax & 0x1) | 0; // 8cdf1a: and eax, 1
        esi = eax; // 8cdf1d: mov esi, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdf1f: call 0x68d040
        eax = esi; // 8cdf24: mov eax, esi
        { pc = 25; continue; } // 8cdf26: jmp 0x8ce0c8
      case 7: // 8cdf2b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdf2b, R); }
        ecx = m.s32(0xb74448); // 8cdf2b: mov ecx, dword ptr [0xb74448]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cdf31: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8cdf32: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7f7490, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdf33: call 0x7f7490
        ecx = (((esp + 0x10) | 0)) | 0; // 8cdf38: lea ecx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cdf3c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8cdf3e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8cdf3f: push edi
        ecx = ebx; // 8cdf40: mov ecx, ebx
        ebp = eax; // 8cdf42: mov ebp, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c5cf0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdf44: call 0x8c5cf0
        edx = m.s32((esp + 0x12 /*loc1a*/) >>> 0); // 8cdf49: mov edx, dword ptr [esp + 0x12]
        ecx = (((esp + 0x10) | 0)) | 0; // 8cdf4d: lea ecx, [esp + 0x10]
        m.w32((esp + 0x1a /*loc12*/) >>> 0, edx); // 8cdf51: mov dword ptr [esp + 0x1a], edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdf55: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8cdf5a: test eax, eax
        if (fr === 0) { pc = 20; continue; } // 8cdf5c: je 0x8ce065
        { pc = 8; continue; }
      case 8: // 8cdf62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdf62, R); }
        eax = m.s32((eax) >>> 0); // 8cdf62: mov eax, dword ptr [eax]
        ecx = m.s32((ebx) >>> 0); // 8cdf64: mov ecx, dword ptr [ebx]
        esi = m.s32((ecx + eax * 4) >>> 0); // 8cdf66: mov esi, dword ptr [ecx + eax*4]
        eax = (eax & -256) | (((m.u8((esi + 0x2d) >>> 0)) & 0xff) << 0); // 8cdf69: mov al, byte ptr [esi + 0x2d]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8cdf6c: test al, al
        if (fr !== 0) { pc = 23; continue; } // 8cdf6e: jne 0x8ce09d
        { pc = 9; continue; }
      case 9: // 8cdf74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdf74, R); }
        eax = m.s32((esi + 0x8) >>> 0); // 8cdf74: mov eax, dword ptr [esi + 8]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 8cdf77: mov ecx, dword ptr [0xae23b4]
        ecx = ((ecx + eax) | 0) | 0; // 8cdf7d: add ecx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8cdf7f: push 1
        edx = (((eax + eax * 8) | 0)) | 0; // 8cdf81: lea edx, [eax + eax*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cdf84: push 0
        edx = (edx << 4) | 0; // 8cdf86: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 8cdf89: add edx, eax
        edx = (((ecx + edx * 4) | 0)) | 0; // 8cdf8b: lea edx, [ecx + edx*4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8cdf8e: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600c90, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdf8f: call 0x600c90
        esp = ((esp + 0xc) | 0) | 0; // 8cdf94: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 8cdf97: test eax, eax
        if (fr !== 0) { pc = 23; continue; } // 8cdf99: jne 0x8ce09d
        { pc = 10; continue; }
      case 10: // 8cdf9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdf9f, R); }
        eax = m.s32((esi + 0xc) >>> 0); // 8cdf9f: mov eax, dword ptr [esi + 0xc]
        ecx = (((eax + eax * 4) | 0)) | 0; // 8cdfa2: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 8cdfa5: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 8cdfa8: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 8cdfab: mov eax, dword ptr [0xae23bc]
        ecx = (((eax + edx * 2) | 0)) | 0; // 8cdfb0: lea ecx, [eax + edx*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8cdfb3: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8cdfb4: mov ecx, dword ptr [0xae1050]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cdfba: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8cdfbf: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8cdfc1: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 18; continue; } // 8cdfc6: je 0x8ce050
        { pc = 11; continue; }
      case 11: // 8cdfcc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdfcc, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8cdfcc: mov dl, byte ptr [eax + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8cdfcf: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 8cdfd2: cmp dl, 5
        if (fa === fb) { pc = 18; continue; } // 8cdfd5: je 0x8ce050
        { pc = 12; continue; }
      case 12: // 8cdfd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdfd7, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8cdfd7: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8cdfda: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 8cdfe0: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 8cdfe2: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8cdfe5: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8cdfe8: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 8cdfea: lea eax, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 8cdfed: test eax, eax
        if (fr === 0) { pc = 18; continue; } // 8cdfef: je 0x8ce050
        { pc = 13; continue; }
      case 13: // 8cdff1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cdff1, R); }
        eax = m.s32((esi + 0xc) >>> 0); // 8cdff1: mov eax, dword ptr [esi + 0xc]
        ecx = (((eax + eax * 4) | 0)) | 0; // 8cdff4: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 8cdff7: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 8cdffa: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 8cdffd: mov eax, dword ptr [0xae23bc]
        ecx = (((eax + edx * 2) | 0)) | 0; // 8ce002: lea ecx, [eax + edx*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8ce005: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8ce006: mov ecx, dword ptr [0xae1050]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce00c: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8ce011: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8ce013: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 16; continue; } // 8ce018: je 0x8ce03d
        { pc = 14; continue; }
      case 14: // 8ce01a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce01a, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8ce01a: mov dl, byte ptr [eax + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8ce01d: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 8ce020: cmp dl, 5
        if (fa === fb) { pc = 16; continue; } // 8ce023: je 0x8ce03d
        { pc = 15; continue; }
      case 15: // 8ce025
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce025, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8ce025: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8ce028: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 8ce02e: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8ce031: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8ce034: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 8ce036: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 8ce038: lea eax, [edx + ecx*4]
        { pc = 17; continue; } // 8ce03b: jmp 0x8ce03f
      case 16: // 8ce03d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce03d, R); }
        eax = 0; // 8ce03d: xor eax, eax
        { pc = 17; continue; }
      case 17: // 8ce03f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce03f, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8ce03f: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8ce041: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8ce043: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600c90, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce044: call 0x600c90
        esp = ((esp + 0xc) | 0) | 0; // 8ce049: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 8ce04c: test eax, eax
        if (fr !== 0) { pc = 23; continue; } // 8ce04e: jne 0x8ce09d
        { pc = 18; continue; }
      case 18: // 8ce050
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce050, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 8ce050: test ebp, ebp
        if (fr !== 0) { pc = 23; continue; } // 8ce052: jne 0x8ce09d
        { pc = 19; continue; }
      case 19: // 8ce054
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce054, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ce054: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce058: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ce05d: test eax, eax
        if (fr !== 0) { pc = 8; continue; } // 8ce05f: jne 0x8cdf62
        { pc = 20; continue; }
      case 20: // 8ce065
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce065, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 8ce065: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 8ce06c: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 8ce06f: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 8ce072: mov eax, dword ptr [eax + 0xb74c26]
        eax = m.s32((eax + 0x39) >>> 0); // 8ce078: mov eax, dword ptr [eax + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 8ce07b: test eax, eax
        if (fr === 0) { pc = 24; continue; } // 8ce07d: je 0x8ce0b5
        { pc = 21; continue; }
      case 21: // 8ce07f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce07f, R); }
        ecx = m.s32((eax) >>> 0); // 8ce07f: mov ecx, dword ptr [eax]
        edx = m.s32((edi) >>> 0); // 8ce081: mov edx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8ce083: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8ce084: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ce08a: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cc9e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce08b: call 0x4cc9e0
        fr = (eax & eax) | 0; fk = 10; // 8ce090: test eax, eax
        if (fr === 0) { pc = 24; continue; } // 8ce092: je 0x8ce0b5
        { pc = 22; continue; }
      case 22: // 8ce094
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce094, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8ce094: mov al, byte ptr [eax + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8ce097: and al, 0x3f
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 8ce099: cmp al, 5
        if (fa !== fb) { pc = 24; continue; } // 8ce09b: jne 0x8ce0b5
        { pc = 23; continue; }
      case 23: // 8ce09d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce09d, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ce09d: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8ce0a1: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce0a9: call 0x68d040
        eax = 0x1; // 8ce0ae: mov eax, 1
        { pc = 25; continue; } // 8ce0b3: jmp 0x8ce0c8
      case 24: // 8ce0b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce0b5, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ce0b5: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8ce0b9: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ce0c1: call 0x68d040
        eax = 0; // 8ce0c6: xor eax, eax
        { pc = 25; continue; }
      case 25: // 8ce0c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ce0c8, R); }
        ecx = m.s32((esp + 0x20 /*locc*/) >>> 0); // 8ce0c8: mov ecx, dword ptr [esp + 0x20]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ce0cc: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ce0cd: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ce0ce: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ce0cf: pop ebx
        /* fs */ // 8ce0d0: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x1c) | 0) | 0; // 8ce0d7: add esp, 0x1c
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8ce0da: ret 8
      default: throw new Error(`f_8cde70: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8cde70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8cde70_0(R, 0);
  return R.rv;
}
f_8cde70.shared = true;
