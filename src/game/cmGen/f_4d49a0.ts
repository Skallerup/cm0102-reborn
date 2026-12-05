// 0x4d49a0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 61 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53ab90=2, 53b620=1, 5e8290=9, 68d020=0t, 68d040=225t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 842180=5tc, 846920=6tcf, 85fa00=0t, 8c61e0=1tc, 8d1da0=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };
const CV2 = { n: 1, thisEcx: false, calleeClean: false };
const CV3 = { n: 1, thisEcx: true, calleeClean: true };
const CV4 = { n: 5, thisEcx: true, calleeClean: false };
const CV5 = { n: 0, thisEcx: false, calleeClean: false };
const CV6 = { n: 9, thisEcx: false, calleeClean: false };
const CV7 = { n: 6, thisEcx: true, calleeClean: true, float: true };
const CV8 = { n: 2, thisEcx: false, calleeClean: false };
const CV9 = { n: 2, thisEcx: false, calleeClean: true };
const CV10 = { n: 5, thisEcx: true, calleeClean: true };
const CV11 = { n: 4, thisEcx: true, calleeClean: true };
const CV12 = { n: 225, thisEcx: true, calleeClean: false };

function f_4d49a0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4d49a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d49a0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 4d49a0: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x956e66); // 4d49a2: push 0x956e66
        eax = 0; // 4d49a7: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d49ad: push eax
        /* fs */ // 4d49ae: mov dword ptr fs:[0], esp
        esp = ((esp - 0x378) | 0) | 0; // 4d49b5: sub esp, 0x378
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d49bb: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d49bc: push ebp
        ebp = ecx; // 4d49bd: mov ebp, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4d49bf: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d49c0: push edi
        ecx = (((esp + 0x1c) | 0)) | 0; // 4d49c1: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d020, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d49c5: call 0x68d020
        esi = m.s32((esp + 0x398 /*arg0*/) >>> 0); // 4d49ca: mov esi, dword ptr [esp + 0x398]
        m.w32((esp + 0x390 /*loc4*/) >>> 0, 0x0); // 4d49d1: mov dword ptr [esp + 0x390], 0
        eax = m.s32((esi) >>> 0); // 4d49dc: mov eax, dword ptr [esi]
        ecx = (((eax + eax * 4) | 0)) | 0; // 4d49de: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 4d49e1: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 4d49e4: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 4d49e7: mov eax, dword ptr [0xae23bc]
        edi = (((eax + edx * 2) | 0)) | 0; // 4d49ec: lea edi, [eax + edx*2]
        eax = m.s32((esi + 0x4) >>> 0); // 4d49ef: mov eax, dword ptr [esi + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 4d49f2: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 4d49f8: lea ecx, [eax + eax*8]
        edx = ((edx + eax) | 0) | 0; // 4d49fb: add edx, eax
        ecx = (ecx << 4) | 0; // 4d49fd: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 4d4a00: add ecx, eax
        ebx = (((edx + ecx * 4) | 0)) | 0; // 4d4a02: lea ebx, [edx + ecx*4]
        ecx = ebp; // 4d4a05: mov ecx, ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d4a07: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4a08: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a09: call 0x4cf5f0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4a0e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xbb8); // 4d4a10: push 0xbb8
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4a15: lea ecx, [esp + 0x38]
        m.w32((esp + 0x18 /*loc384*/) >>> 0, eax); // 4d4a19: mov dword ptr [esp + 0x18], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x77bbe0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a1d: call 0x77bbe0
        eax = m.s32((edi) >>> 0); // 4d4a22: mov eax, dword ptr [edi]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4a24: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4a28: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4a29: push 0
        m.w8((esp + 0x398 /*loc4*/) >>> 0, 0x1); // 4d4a2b: mov byte ptr [esp + 0x398], 1
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a33: call 0x785790
        ecx = m.s32((edi + 0x4) >>> 0); // 4d4a38: mov ecx, dword ptr [edi + 4]
        edx = m.s32((ecx + 0x33) >>> 0); // 4d4a3b: mov edx, dword ptr [ecx + 0x33]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4a3e: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4a42: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4a43: push 1
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a45: call 0x785790
        eax = m.s32((edi + 0x8) >>> 0); // 4d4a4a: mov eax, dword ptr [edi + 8]
        ecx = m.s32((eax + 0x33) >>> 0); // 4d4a4d: mov ecx, dword ptr [eax + 0x33]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4a50: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2); // 4d4a51: push 2
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4a53: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a57: call 0x785790
        edx = m.s32((edi + 0xc) >>> 0); // 4d4a5c: mov edx, dword ptr [edi + 0xc]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4a5f: lea ecx, [esp + 0x30]
        eax = m.s32((edx + 0x33) >>> 0); // 4d4a63: mov eax, dword ptr [edx + 0x33]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4a66: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 4d4a67: push 3
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a69: call 0x785790
        ecx = m.s32((esi + 0x4) >>> 0); // 4d4a6e: mov ecx, dword ptr [esi + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4a71: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 4d4a72: push 4
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4a74: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a78: call 0x785790
        edx = (((m.u8((esi + 0x50) >>> 0)) << 24 >> 24)) | 0; // 4d4a7d: movsx edx, byte ptr [esi + 0x50]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4a81: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x5); // 4d4a82: push 5
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4a84: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a88: call 0x785790
        eax = (((m.u16((esi + 0x2d) >>> 0)) << 16 >> 16)) | 0; // 4d4a8d: movsx eax, word ptr [esi + 0x2d]
        ebp = (((esi + 0x2d) | 0)) | 0; // 4d4a91: lea ebp, [esi + 0x2d]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4a94: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 4d4a95: push 6
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4a97: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4a9b: call 0x785790
        eax = (eax & -65536) | (((m.u16((esi + 0x2f) >>> 0)) & 0xffff) << 0); // 4d4aa0: mov ax, word ptr [esi + 0x2f]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4aa4: lea ecx, [esp + 0x30]
        eax = (eax & 0xffff) | 0; // 4d4aa8: and eax, 0xffff
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4aad: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7); // 4d4aae: push 7
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4ab0: call 0x785790
        ecx = m.s32((esi + 0x59) >>> 0); // 4d4ab5: mov ecx, dword ptr [esi + 0x59]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4ab8: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 4d4ab9: push 8
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4abb: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4abf: call 0x785790
        edx = (edx & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 4d4ac4: mov dl, byte ptr [esi + 0x35]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4ac7: lea ecx, [esp + 0x30]
        edx = (edx & -256) | (((((edx & 0xff) << 2) & 0xff) & 0xff) << 0); // 4d4acb: shl dl, 2
        eax = ((((edx & 0xff)) << 24 >> 24)) | 0; // 4d4ace: movsx eax, dl
        eax = (eax >> 2) | 0; // 4d4ad1: sar eax, 2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4ad4: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa); // 4d4ad5: push 0xa
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4ad7: call 0x785790
        ecx = (ecx & -256) | (((m.u8((esi + 0x61) >>> 0)) & 0xff) << 0); // 4d4adc: mov cl, byte ptr [esi + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4adf: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b620, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4ae0: call 0x53b620
        esp = ((esp + 0x4) | 0) | 0; // 4d4ae5: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 4d4ae8: test eax, eax
        if (fr === 0) { pc = 2; continue; } // 4d4aea: je 0x4d4af0
        { pc = 1; continue; }
      case 1: // 4d4aec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4aec, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4aec: push 0
        { pc = 3; continue; } // 4d4aee: jmp 0x4d4af2
      case 2: // 4d4af0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4af0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4af0: push 1
        { pc = 3; continue; }
      case 3: // 4d4af2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4af2, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xb); // 4d4af2: push 0xb
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4af4: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4af8: call 0x785790
        eax = m.s32((esi + 0x59) >>> 0); // 4d4afd: mov eax, dword ptr [esi + 0x59]
        fa = eax; fb = -1; fk = 2; // 4d4b00: cmp eax, -1
        if (fa === fb) { pc = 7; continue; } // 4d4b03: je 0x4d4b98
        { pc = 4; continue; }
      case 4: // 4d4b09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4b09, R); }
        ecx = m.s32(0xde1f54); // 4d4b09: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4b0f: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c61e0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4b10: call 0x8c61e0
        eax = m.s32((eax) >>> 0); // 4d4b15: mov eax, dword ptr [eax]
        fr = (eax & eax) | 0; fk = 10; // 4d4b17: test eax, eax
        if (fr !== 0) { pc = 6; continue; } // 4d4b19: jne 0x4d4b89
        { pc = 5; continue; }
      case 5: // 4d4b1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4b1b, R); }
        edx = (((esp + 0x188) | 0)) | 0; // 4d4b1b: lea edx, [esp + 0x188]
        eax = (((esp + 0x288) | 0)) | 0; // 4d4b22: lea eax, [esp + 0x288]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4b29: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4b2a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4b2b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4b2d: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9a8190); // 4d4b2f: push 0x9a8190
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4b34: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 4d4b39: add esp, 0x14
        ecx = (((esp + 0x188) | 0)) | 0; // 4d4b3c: lea ecx, [esp + 0x188]
        edx = (((esp + 0x288) | 0)) | 0; // 4d4b43: lea edx, [esp + 0x288]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x20c3); // 4d4b4a: push 0x20c3
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4b4f: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4b50: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4b51: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4b56: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 4d4b57: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 4d4b5c: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4b61: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4b66: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 4d4b68: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 4d4b6d: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4b72: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 4d4b77: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 4d4b7a: mov dword ptr [0xb67a34], 0
        { pc = 60; continue; } // 4d4b84: jmp 0x4d4f80
      case 6: // 4d4b89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4b89, R); }
        eax = m.s32((eax + 0x24) >>> 0); // 4d4b89: mov eax, dword ptr [eax + 0x24]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4b8c: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4b90: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9); // 4d4b91: push 9
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4b93: call 0x785790
        { pc = 7; continue; }
      case 7: // 4d4b98
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4b98, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x4f) >>> 0)) & 0xff) << 0); // 4d4b98: mov al, byte ptr [esi + 0x4f]
        edx = (((esp + 0x2c) | 0)) | 0; // 4d4b9b: lea edx, [esp + 0x2c]
        ecx = m.s32(0xde1f54); // 4d4b9f: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4ba5: push edx
        edx = (edx & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 4d4ba6: mov dl, byte ptr [esi + 0x35]
        ecx = m.s32((ecx + 0x856) >>> 0); // 4d4ba9: mov ecx, dword ptr [ecx + 0x856]
        edx = (edx & -256) | (((((edx & 0xff) << 2) & 0xff) & 0xff) << 0); // 4d4baf: shl dl, 2
        eax = (eax & -256) | ((((eax & 0xff) >>> 4) & 0xff) << 0); // 4d4bb2: shr al, 4
        edx = (edx & -256) | (((((((edx & 0xff)) << 24 >> 24) >> 2) & 0xff) & 0xff) << 0); // 4d4bb5: sar dl, 2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4bb8: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4bb9: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4bba: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 4d4bbc: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4bbd: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4bbe: call 0x846920
        eax = m.s32((esp + 0x2c /*loc368*/) >>> 0); // 4d4bc3: mov eax, dword ptr [esp + 0x2c]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4bc7: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4bcb: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xc); // 4d4bcc: push 0xc
        R.fpop(); // 4d4bce: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4bd0: call 0x785790
        eax = m.s32((ebx + 0xcf) >>> 0); // 4d4bd5: mov eax, dword ptr [ebx + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 4d4bdb: test eax, eax
        if (fr === 0) { pc = 9; continue; } // 4d4bdd: je 0x4d4c2c
        { pc = 8; continue; }
      case 8: // 4d4bdf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4bdf, R); }
        ecx = m.s32((eax) >>> 0); // 4d4bdf: mov ecx, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4be1: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xd); // 4d4be2: push 0xd
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4be4: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4be8: call 0x785790
        edx = m.s32((ebx + 0xcf) >>> 0); // 4d4bed: mov edx, dword ptr [ebx + 0xcf]
        eax = m.s32((edx + 0x4) >>> 0); // 4d4bf3: mov eax, dword ptr [edx + 4]
        ecx = m.s32((eax + 0x33) >>> 0); // 4d4bf6: mov ecx, dword ptr [eax + 0x33]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4bf9: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xe); // 4d4bfa: push 0xe
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4bfc: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4c00: call 0x785790
        edx = m.s32((ebx + 0xcf) >>> 0); // 4d4c05: mov edx, dword ptr [ebx + 0xcf]
        eax = m.s32((edx + 0x8) >>> 0); // 4d4c0b: mov eax, dword ptr [edx + 8]
        ecx = m.s32((eax + 0x33) >>> 0); // 4d4c0e: mov ecx, dword ptr [eax + 0x33]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4c11: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xf); // 4d4c12: push 0xf
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4c14: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4c18: call 0x785790
        edx = m.s32((ebx + 0xcf) >>> 0); // 4d4c1d: mov edx, dword ptr [ebx + 0xcf]
        eax = m.s32((edx + 0xc) >>> 0); // 4d4c23: mov eax, dword ptr [edx + 0xc]
        ecx = m.s32((eax + 0x33) >>> 0); // 4d4c26: mov ecx, dword ptr [eax + 0x33]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4c29: push ecx
        { pc = 10; continue; } // 4d4c2a: jmp 0x4d4c55
      case 9: // 4d4c2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4c2c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 4d4c2c: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xd); // 4d4c2e: push 0xd
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4c30: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4c34: call 0x785790
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 4d4c39: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xe); // 4d4c3b: push 0xe
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4c3d: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4c41: call 0x785790
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 4d4c46: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xf); // 4d4c48: push 0xf
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4c4a: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4c4e: call 0x785790
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 4d4c53: push -1
        { pc = 10; continue; }
      case 10: // 4d4c55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4c55, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x10); // 4d4c55: push 0x10
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4c57: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4c5b: call 0x785790
        eax = m.s32((esp + 0x39c /*arg1*/) >>> 0); // 4d4c60: mov eax, dword ptr [esp + 0x39c]
        fr = (eax & eax) | 0; fk = 10; // 4d4c67: test eax, eax
        if (fr === 0) { pc = 20; continue; } // 4d4c69: je 0x4d4cf3
        { pc = 11; continue; }
      case 11: // 4d4c6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4c6f, R); }
        eax = m.s32((esp + 0x10 /*loc384*/) >>> 0); // 4d4c6f: mov eax, dword ptr [esp + 0x10]
        edx = m.s32((eax + 0x2d) >>> 0); // 4d4c73: mov edx, dword ptr [eax + 0x2d]
        ecx = m.s32((eax + 0x31) >>> 0); // 4d4c76: mov ecx, dword ptr [eax + 0x31]
        m.w32((esp + 0x14 /*loc380*/) >>> 0, edx); // 4d4c79: mov dword ptr [esp + 0x14], edx
        edx = (edx & -65536) | (((m.u16(0xae1012)) & 0xffff) << 0); // 4d4c7d: mov dx, word ptr [0xae1012]
        m.w32((esp + 0x18 /*loc37c*/) >>> 0, ecx); // 4d4c84: mov dword ptr [esp + 0x18], ecx
        ecx = (ecx & -65536) | (((m.u16((esp + 0x16 /*loc37e*/) >>> 0)) & 0xffff) << 0); // 4d4c88: mov cx, word ptr [esp + 0x16]
        fa = (ecx & 0xffff); fb = (edx & 0xffff); fk = 1; // 4d4c8d: cmp cx, dx
        if (fa > fb) { pc = 15; continue; } // 4d4c90: ja 0x4d4cb0
        { pc = 12; continue; }
      case 12: // 4d4c92
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4c92, R); }
        if (fa < fb) { pc = 14; continue; } // 4d4c92: jb 0x4d4ca9
        { pc = 13; continue; }
      case 13: // 4d4c94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4c94, R); }
        edx = (edx & -65536) | (((m.u16((esp + 0x14 /*loc380*/) >>> 0)) & 0xffff) << 0); // 4d4c94: mov dx, word ptr [esp + 0x14]
        ecx = 0; // 4d4c99: xor ecx, ecx
        fa = (edx & 0xffff); fb = m.u16(0xae1010); fk = 1; // 4d4c9b: cmp dx, word ptr [0xae1010]
        ecx = (ecx & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 4d4ca2: setg cl
        fr = (ecx & ecx) | 0; fk = 10; // 4d4ca5: test ecx, ecx
        if (fr !== 0) { pc = 15; continue; } // 4d4ca7: jne 0x4d4cb0
        { pc = 14; continue; }
      case 14: // 4d4ca9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4ca9, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e7); // 4d4ca9: push 0x3e7
        { pc = 21; continue; } // 4d4cae: jmp 0x4d4cf5
      case 15: // 4d4cb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4cb0, R); }
        ecx = m.s32((eax + 0x2d) >>> 0); // 4d4cb0: mov ecx, dword ptr [eax + 0x2d]
        eax = m.s32((eax + 0x31) >>> 0); // 4d4cb3: mov eax, dword ptr [eax + 0x31]
        edx = (edx & -65536) | (((m.u16(0xae106a)) & 0xffff) << 0); // 4d4cb6: mov dx, word ptr [0xae106a]
        m.w32((esp + 0x14 /*loc380*/) >>> 0, ecx); // 4d4cbd: mov dword ptr [esp + 0x14], ecx
        m.w32((esp + 0x18 /*loc37c*/) >>> 0, eax); // 4d4cc1: mov dword ptr [esp + 0x18], eax
        eax = (eax & -65536) | (((m.u16((esp + 0x16 /*loc37e*/) >>> 0)) & 0xffff) << 0); // 4d4cc5: mov ax, word ptr [esp + 0x16]
        fa = (eax & 0xffff); fb = (edx & 0xffff); fk = 1; // 4d4cca: cmp ax, dx
        if (fa > fb) { pc = 19; continue; } // 4d4ccd: ja 0x4d4ce8
        { pc = 16; continue; }
      case 16: // 4d4ccf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4ccf, R); }
        if (fa < fb) { pc = 18; continue; } // 4d4ccf: jb 0x4d4ce1
        { pc = 17; continue; }
      case 17: // 4d4cd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4cd1, R); }
        eax = 0; // 4d4cd1: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16(0xae1068); fk = 1; // 4d4cd3: cmp cx, word ptr [0xae1068]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 4d4cda: setg al
        fr = (eax & eax) | 0; fk = 10; // 4d4cdd: test eax, eax
        if (fr !== 0) { pc = 19; continue; } // 4d4cdf: jne 0x4d4ce8
        { pc = 18; continue; }
      case 18: // 4d4ce1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4ce1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e8); // 4d4ce1: push 0x3e8
        { pc = 21; continue; } // 4d4ce6: jmp 0x4d4cf5
      case 19: // 4d4ce8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4ce8, R); }
        m.w32((esp + 0x39c /*arg1*/) >>> 0, 0x0); // 4d4ce8: mov dword ptr [esp + 0x39c], 0
        { pc = 20; continue; }
      case 20: // 4d4cf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4cf3, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4cf3: push 0
        { pc = 21; continue; }
      case 21: // 4d4cf5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4cf5, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x11); // 4d4cf5: push 0x11
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4cf7: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4cfb: call 0x785790
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x420e9); // 4d4d00: push 0x420e9
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x12); // 4d4d05: push 0x12
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4d07: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d0b: call 0x785790
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 4d4d10: push 3
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 4d4d12: call 0x90cfc0
        esp = ((esp + 0x4) | 0) | 0; // 4d4d17: add esp, 4
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4d1a: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4d1e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x13); // 4d4d1f: push 0x13
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d21: call 0x785790
        fr = (ebx & ebx) | 0; fk = 10; // 4d4d26: test ebx, ebx
        if (fr === 0) { pc = 25; continue; } // 4d4d28: je 0x4d4d3f
        { pc = 22; continue; }
      case 22: // 4d4d2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4d2a, R); }
        eax = m.s32((esp + 0x10 /*loc384*/) >>> 0); // 4d4d2a: mov eax, dword ptr [esp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 4d4d2e: test eax, eax
        if (fr === 0) { pc = 25; continue; } // 4d4d30: je 0x4d4d3f
        { pc = 23; continue; }
      case 23: // 4d4d32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4d32, R); }
        fa = m.u8((esi + 0x50) >>> 0); fb = 0x2; fk = 0; // 4d4d32: cmp byte ptr [esi + 0x50], 2
        if (fa !== fb) { pc = 25; continue; } // 4d4d36: jne 0x4d4d3f
        { pc = 24; continue; }
      case 24: // 4d4d38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4d38, R); }
        eax = 0x1; // 4d4d38: mov eax, 1
        { pc = 26; continue; } // 4d4d3d: jmp 0x4d4d41
      case 25: // 4d4d3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4d3f, R); }
        eax = 0; // 4d4d3f: xor eax, eax
        { pc = 26; continue; }
      case 26: // 4d4d41
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4d41, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4d41: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x14); // 4d4d42: push 0x14
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4d44: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d48: call 0x785790
        ecx = (((m.u8((esi + 0x61) >>> 0)) << 24 >> 24)) | 0; // 4d4d4d: movsx ecx, byte ptr [esi + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4d51: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x15); // 4d4d52: push 0x15
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4d54: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d58: call 0x785790
        edx = m.s32((esi + 0xc) >>> 0); // 4d4d5d: mov edx, dword ptr [esi + 0xc]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4d60: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4d64: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x16); // 4d4d65: push 0x16
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d67: call 0x785790
        eax = m.s32((esi + 0x8) >>> 0); // 4d4d6c: mov eax, dword ptr [esi + 8]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4d6f: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4d73: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x17); // 4d4d74: push 0x17
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d76: call 0x785790
        ecx = (((m.u16((esi + 0x25) >>> 0)) << 16 >> 16)) | 0; // 4d4d7b: movsx ecx, word ptr [esi + 0x25]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4d7f: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x18); // 4d4d80: push 0x18
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4d82: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d86: call 0x785790
        eax = (eax & -65536) | (((m.u16((esi + 0x27) >>> 0)) & 0xffff) << 0); // 4d4d8b: mov ax, word ptr [esi + 0x27]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4d8f: lea ecx, [esp + 0x30]
        eax = (eax & 0xffff) | 0; // 4d4d93: and eax, 0xffff
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4d98: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x19); // 4d4d99: push 0x19
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4d9b: call 0x785790
        eax = m.s32((edi + 0x61) >>> 0); // 4d4da0: mov eax, dword ptr [edi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 4d4da3: test eax, eax
        if (fr === 0) { pc = 40; continue; } // 4d4da5: je 0x4d4e1b
        { pc = 27; continue; }
      case 27: // 4d4da7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4da7, R); }
        edx = (edx & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 4d4da7: mov dl, byte ptr [esi + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 4d4daa: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x2; fk = 0; // 4d4dad: cmp dl, 2
        if (fa !== fb) { pc = 40; continue; } // 4d4db0: jne 0x4d4e1b
        { pc = 28; continue; }
      case 28: // 4d4db2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4db2, R); }
        fa = m.u8((eax + 0xf) >>> 0); fb = 0x14; fk = 0; // 4d4db2: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 31; continue; } // 4d4db6: jne 0x4d4dca
        { pc = 29; continue; }
      case 29: // 4d4db8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4db8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d4db8: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4db9: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ab90, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4dba: call 0x53ab90
        esp = ((esp + 0x8) | 0) | 0; // 4d4dbf: add esp, 8
        fa = (eax & 0xff); fb = 0x25; fk = 0; // 4d4dc2: cmp al, 0x25
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 31; continue; } // 4d4dc4: jle 0x4d4dca
        { pc = 30; continue; }
      case 30: // 4d4dc6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4dc6, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4dc6: push 1
        { pc = 41; continue; } // 4d4dc8: jmp 0x4d4e1d
      case 31: // 4d4dca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4dca, R); }
        eax = m.s32((edi + 0x61) >>> 0); // 4d4dca: mov eax, dword ptr [edi + 0x61]
        fa = m.u8((eax + 0x11) >>> 0); fb = 0xf; fk = 0; // 4d4dcd: cmp byte ptr [eax + 0x11], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 34; continue; } // 4d4dd1: jl 0x4d4de5
        { pc = 32; continue; }
      case 32: // 4d4dd3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4dd3, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d4dd3: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4dd4: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ab90, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4dd5: call 0x53ab90
        esp = ((esp + 0x8) | 0) | 0; // 4d4dda: add esp, 8
        fa = (eax & 0xff); fb = 0x24; fk = 0; // 4d4ddd: cmp al, 0x24
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 34; continue; } // 4d4ddf: jle 0x4d4de5
        { pc = 33; continue; }
      case 33: // 4d4de1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4de1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4de1: push 1
        { pc = 41; continue; } // 4d4de3: jmp 0x4d4e1d
      case 34: // 4d4de5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4de5, R); }
        ecx = m.s32((edi + 0x61) >>> 0); // 4d4de5: mov ecx, dword ptr [edi + 0x61]
        fa = m.u8((ecx + 0x13) >>> 0); fb = 0xf; fk = 0; // 4d4de8: cmp byte ptr [ecx + 0x13], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 37; continue; } // 4d4dec: jl 0x4d4e00
        { pc = 35; continue; }
      case 35: // 4d4dee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4dee, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d4dee: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4def: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ab90, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4df0: call 0x53ab90
        esp = ((esp + 0x8) | 0) | 0; // 4d4df5: add esp, 8
        fa = (eax & 0xff); fb = 0x23; fk = 0; // 4d4df8: cmp al, 0x23
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 37; continue; } // 4d4dfa: jle 0x4d4e00
        { pc = 36; continue; }
      case 36: // 4d4dfc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4dfc, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4dfc: push 1
        { pc = 41; continue; } // 4d4dfe: jmp 0x4d4e1d
      case 37: // 4d4e00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e00, R); }
        edx = m.s32((edi + 0x61) >>> 0); // 4d4e00: mov edx, dword ptr [edi + 0x61]
        fa = m.u8((edx + 0x15) >>> 0); fb = 0xf; fk = 0; // 4d4e03: cmp byte ptr [edx + 0x15], 0xf
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 40; continue; } // 4d4e07: jl 0x4d4e1b
        { pc = 38; continue; }
      case 38: // 4d4e09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e09, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4d4e09: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4e0a: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ab90, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4e0b: call 0x53ab90
        esp = ((esp + 0x8) | 0) | 0; // 4d4e10: add esp, 8
        fa = (eax & 0xff); fb = 0x22; fk = 0; // 4d4e13: cmp al, 0x22
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 40; continue; } // 4d4e15: jle 0x4d4e1b
        { pc = 39; continue; }
      case 39: // 4d4e17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e17, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4e17: push 1
        { pc = 41; continue; } // 4d4e19: jmp 0x4d4e1d
      case 40: // 4d4e1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e1b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4e1b: push 0
        { pc = 41; continue; }
      case 41: // 4d4e1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e1d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1a); // 4d4e1d: push 0x1a
        ecx = (((esp + 0x38) | 0)) | 0; // 4d4e1f: lea ecx, [esp + 0x38]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4e23: call 0x785790
        eax = m.s32((edi) >>> 0); // 4d4e28: mov eax, dword ptr [edi]
        edx = 0; // 4d4e2a: xor edx, edx
        ecx = (((eax + eax * 4) | 0)) | 0; // 4d4e2c: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 4d4e2f: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 4d4e32: sub ecx, eax
        eax = m.s32(0xae2d0c /*ROWS*/); // 4d4e34: mov eax, dword ptr [0xae2d0c]
        edx = (edx & -256) | (((m.u8((ecx + eax + 0xb) >>> 0)) & 0xff) << 0); // 4d4e39: mov dl, byte ptr [ecx + eax + 0xb]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4e3d: lea ecx, [esp + 0x30]
        edx = ((edx >>> 7) | 0) | 0; // 4d4e41: shr edx, 7
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4e44: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1b); // 4d4e45: push 0x1b
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x785790, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4e47: call 0x785790
        eax = m.s32((esp + 0x39c /*arg1*/) >>> 0); // 4d4e4c: mov eax, dword ptr [esp + 0x39c]
        fr = (eax & eax) | 0; fk = 10; // 4d4e53: test eax, eax
        if (fr !== 0) { pc = 53; continue; } // 4d4e55: jne 0x4d4f2f
        { pc = 42; continue; }
      case 42: // 4d4e5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e5b, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 4d4e5b: test ebx, ebx
        if (fr === 0) { pc = 46; continue; } // 4d4e5d: je 0x4d4e7c
        { pc = 43; continue; }
      case 43: // 4d4e5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e5f, R); }
        ecx = m.s32((esp + 0x10 /*loc384*/) >>> 0); // 4d4e5f: mov ecx, dword ptr [esp + 0x10]
        fr = (ecx & ecx) | 0; fk = 10; // 4d4e63: test ecx, ecx
        if (fr === 0) { pc = 46; continue; } // 4d4e65: je 0x4d4e7c
        { pc = 44; continue; }
      case 44: // 4d4e67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e67, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85fa00, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4e67: call 0x85fa00
        fa = (eax & 0xffff); fb = 0xb4; fk = 1; // 4d4e6c: cmp ax, 0xb4
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 46; continue; } // 4d4e70: jge 0x4d4e7c
        { pc = 45; continue; }
      case 45: // 4d4e72
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e72, R); }
        fa = m.u8((esi + 0x50) >>> 0); fb = 0x2; fk = 0; // 4d4e72: cmp byte ptr [esi + 0x50], 2
        if (fa === fb) { pc = 53; continue; } // 4d4e76: je 0x4d4f2f
        { pc = 46; continue; }
      case 46: // 4d4e7c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4e7c, R); }
        eax = m.s32((esi + 0x4) >>> 0); // 4d4e7c: mov eax, dword ptr [esi + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 4d4e7f: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 4d4e85: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 4d4e87: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 4d4e8a: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 4d4e8d: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 4d4e8f: lea eax, [edx + ecx*4]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4e92: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4e96: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4e97: push ecx
        ecx = m.s32(0xb7431c); // 4d4e98: mov ecx, dword ptr [0xb7431c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7861e0, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4e9e: call 0x7861e0
        edx = m.s32(0xde1f54); // 4d4ea3: mov edx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 4d4ea9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4eab: push 1
        eax = (((esp + 0x24) | 0)) | 0; // 4d4ead: lea eax, [esp + 0x24]
        ecx = m.s32((edx + 0x856) >>> 0); // 4d4eb1: mov ecx, dword ptr [edx + 0x856]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 4d4eb7: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4eb9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4eba: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x842180, CV10); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4ebb: call 0x842180
        fa = m.u8((esi + 0x50) >>> 0); fb = 0x2; fk = 0; // 4d4ec0: cmp byte ptr [esi + 0x50], 2
        if (fa !== fb) { pc = 60; continue; } // 4d4ec4: jne 0x4d4f80
        { pc = 47; continue; }
      case 47: // 4d4eca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4eca, R); }
        ecx = (ecx & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 4d4eca: mov cl, byte ptr [esi + 0x35]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 4d4ecd: and cl, 0x3f
        fa = (ecx & 0xff); fb = 0x2; fk = 0; // 4d4ed0: cmp cl, 2
        if (fa !== fb) { pc = 60; continue; } // 4d4ed3: jne 0x4d4f80
        { pc = 48; continue; }
      case 48: // 4d4ed9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4ed9, R); }
        edx = m.s32((esp + 0x1e /*loc376*/) >>> 0); // 4d4ed9: mov edx, dword ptr [esp + 0x1e]
        ecx = (((esp + 0x1c) | 0)) | 0; // 4d4edd: lea ecx, [esp + 0x1c]
        m.w32((esp + 0x26 /*loc36e*/) >>> 0, edx); // 4d4ee1: mov dword ptr [esp + 0x26], edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4ee5: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4d4eea: test eax, eax
        if (fr === 0) { pc = 60; continue; } // 4d4eec: je 0x4d4f80
        { pc = 49; continue; }
      case 49: // 4d4ef2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4ef2, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 4d4ef2: mov eax, dword ptr [eax + 4]
        ecx = m.s32((esi + 0x4) >>> 0); // 4d4ef5: mov ecx, dword ptr [esi + 4]
        fa = eax; fb = ecx; fk = 2; // 4d4ef8: cmp eax, ecx
        if (fa === fb) { pc = 51; continue; } // 4d4efa: je 0x4d4f20
        { pc = 50; continue; }
      case 50: // 4d4efc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4efc, R); }
        edx = m.s32(0xae23b4 /*CLUBS*/); // 4d4efc: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 4d4f02: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 4d4f05: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 4d4f08: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 4d4f0a: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 4d4f0c: lea eax, [edx + ecx*4]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4f0f: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4f13: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4f14: push ecx
        ecx = m.s32(0xb7431c); // 4d4f15: mov ecx, dword ptr [0xb7431c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7861e0, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4f1b: call 0x7861e0
        { pc = 51; continue; }
      case 51: // 4d4f20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f20, R); }
        ecx = (((esp + 0x1c) | 0)) | 0; // 4d4f20: lea ecx, [esp + 0x1c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4f24: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4d4f29: test eax, eax
        if (fr !== 0) { pc = 49; continue; } // 4d4f2b: jne 0x4d4ef2
        { pc = 52; continue; }
      case 52: // 4d4f2d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f2d, R); }
        { pc = 60; continue; } // 4d4f2d: jmp 0x4d4f80
      case 53: // 4d4f2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f2f, R); }
        ecx = m.s32(0xde1f54); // 4d4f2f: mov ecx, dword ptr [0xde1f54]
        fr = (ecx & ecx) | 0; fk = 10; // 4d4f35: test ecx, ecx
        if (fr === 0) { pc = 56; continue; } // 4d4f37: je 0x4d4f57
        { pc = 54; continue; }
      case 54: // 4d4f39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f39, R); }
        eax = m.s32((edi + 0x61) >>> 0); // 4d4f39: mov eax, dword ptr [edi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 4d4f3c: test eax, eax
        if (fr === 0) { pc = 56; continue; } // 4d4f3e: je 0x4d4f57
        { pc = 55; continue; }
      case 55: // 4d4f40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f40, R); }
        edx = (((esp + 0x110) | 0)) | 0; // 4d4f40: lea edx, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1e); // 4d4f47: push 0x1e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 4d4f49: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x21a); // 4d4f4a: push 0x21a
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4d4f4f: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d1da0, CV11); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4f50: call 0x8d1da0
        { pc = 57; continue; } // 4d4f55: jmp 0x4d4f59
      case 56: // 4d4f57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f57, R); }
        eax = (eax & -256) | (((0) & 0xff) << 0); // 4d4f57: xor al, al
        { pc = 57; continue; }
      case 57: // 4d4f59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f59, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 4d4f59: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 60; continue; } // 4d4f5b: jle 0x4d4f80
        { pc = 58; continue; }
      case 58: // 4d4f5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f5d, R); }
        esi = (((esp + 0x110) | 0)) | 0; // 4d4f5d: lea esi, [esp + 0x110]
        edi = ((((eax & 0xff)) << 24 >> 24)) | 0; // 4d4f64: movsx edi, al
        { pc = 59; continue; }
      case 59: // 4d4f67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f67, R); }
        eax = m.s32((esi) >>> 0); // 4d4f67: mov eax, dword ptr [esi]
        ecx = (((esp + 0x30) | 0)) | 0; // 4d4f69: lea ecx, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 4d4f6d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 4d4f6e: push ecx
        ecx = m.s32(0xb7431c); // 4d4f6f: mov ecx, dword ptr [0xb7431c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7861e0, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4f75: call 0x7861e0
        fa = esi; fb = 0x4; fr = (fa + fb) | 0; fk = 6; esi = (fr) | 0; // 4d4f7a: add esi, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (edi - 1) | 0; fk = 18; edi = (fr) | 0; // 4d4f7d: dec edi
        if (fr !== 0) { pc = 59; continue; } // 4d4f7e: jne 0x4d4f67
        { pc = 60; continue; }
      case 60: // 4d4f80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4d4f80, R); }
        ecx = (((esp + 0x1c) | 0)) | 0; // 4d4f80: lea ecx, [esp + 0x1c]
        m.w32((esp + 0x390 /*loc4*/) >>> 0, -1); // 4d4f84: mov dword ptr [esp + 0x390], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4d4f8f: call 0x68d040
        ecx = m.s32((esp + 0x388 /*locc*/) >>> 0); // 4d4f94: mov ecx, dword ptr [esp + 0x388]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4f9b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4f9c: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4f9d: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4d4f9e: pop ebx
        /* fs */ // 4d4f9f: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x384) | 0) | 0; // 4d4fa6: add esp, 0x384
        R.retN = 2; R.rv = eax; pc = -1; break out; // 4d4fac: ret 8
      default: throw new Error(`f_4d49a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4d49a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4d49a0_0(R, 0);
  return R.rv;
}
f_4d49a0.shared = true;
