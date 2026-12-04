// 0x844780 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 595 blokke i 6 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4b02e0=2, 4cf5f0=2tc, 53b900=1, 53d980=3, 53dba0=4, 5407e0=3, 5409b0=1, 547810=2, 547840=2, 547d30=2, 547d60=2, 597db0=1tc, 5986b0=0t, 5a0590=1tc, 7c6830=4tc, 85e410=0t, 864550=6cf, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE, ROT } from './x86';
import { CC, SETF, RAWF } from './lift';

const RO_8468b8_1u = [0x0, 0x0, 0x0, 0x4, 0x1, 0x2, 0x2, 0x3, 0x3, 0x4, 0x4, 0x1, 0x2, 0x2, 0x8b, 0xff, 0xfb, 0x5a, 0x84, 0x0, 0xfb, 0x5a, 0x84, 0x0, 0xfb, 0x5a, 0x84, 0x0, 0xf3, 0x5a, 0x84, 0x0, 0x3, 0x5b, 0x84, 0x0, 0xb, 0x5b, 0x84, 0x0, 0xb, 0x5b, 0x84, 0x0, 0xb, 0x5b, 0x84, 0x0, 0xb, 0x5b, 0x84, 0x0, 0x13, 0x5b, 0x84, 0x0, 0xf3, 0x5a, 0x84, 0x0, 0x3, 0x5b, 0x84, 0x0, 0xb, 0x5b, 0x84, 0x0, 0xb, 0x5b, 0x84, 0x0, 0xc3, 0x5f, 0x84, 0x0, 0xb0, 0x5f, 0x84, 0x0, 0xdb, 0x5f, 0x84, 0x0, 0x8a, 0x5f, 0x84, 0x0, 0x64, 0x5f, 0x84, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x55, 0x8b, 0xec, 0x83, 0xe4, 0xf8, 0x6a, 0xff, 0x68, 0x68, 0x25, 0x96, 0x0, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x50, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0x81, 0xec, 0xe4, 0x0, 0x0, 0x0, 0x53, 0x89, 0x4c, 0x24, 0x1c, 0x56, 0x33, 0xdb, 0x57, 0x8d, 0x8c, 0x24, 0x98, 0x0, 0x0, 0x0, 0x88, 0x5c, 0x24, 0x57, 0x89, 0x9c, 0x24, 0x80, 0x0, 0x0, 0x0, 0x89, 0x5c, 0x24, 0x78, 0xe8, 0xab, 0x37, 0xd0, 0xff, 0x8d, 0x8c, 0x24, 0x90, 0x0, 0x0, 0x0, 0x89, 0x9c, 0x24, 0xf8, 0x0, 0x0, 0x0, 0xe8, 0x98, 0x37, 0xd0, 0xff, 0x8b, 0x45, 0x1c, 0xc6, 0x84, 0x24, 0xf8, 0x0, 0x0, 0x0, 0x1, 0x3b, 0xc3, 0x89, 0x9c, 0x24, 0x84, 0x0, 0x0, 0x0, 0xc7, 0x84, 0x24, 0x88, 0x0, 0x0, 0x0, 0x0, 0x0, 0xf0, 0x3f, 0x74, 0x2, 0x89, 0x18, 0x8b, 0x75, 0x8, 0x39, 0x5e, 0x61, 0xf, 0x84, 0xc9, 0x2, 0x0, 0x0, 0x8b, 0x45, 0xc, 0x39, 0x58, 0x53, 0xf, 0x84, 0xbd, 0x2, 0x0, 0x0, 0x39, 0x5e, 0x1a, 0xf, 0x84];
const JT_8451e3 = new Int32Array([222, 230, 230, 230, 223, 233, 241, 237, 245, 245, 255, 223, 233, 241, 237, 227]);
const JT_84532a = new Int32Array([592, 260, 261, 261, 261, 262, 265, 270, 270, 271, 271, 277, 262, 265, 270, 270]);
const JT_84575c = new Int32Array([340, 339, 342, 337, 335]);
const JT_845a99 = new Int32Array([378, 379, 380, 381, 382]);
const JT_845aec = new Int32Array([387, 387, 387, 386, 388, 389, 389, 389, 389, 390, 386, 388, 389, 389]);
const JT_845f5d = new Int32Array([459, 458, 461, 456, 454]);
const CV0 = { n: 4, thisEcx: false, calleeClean: false };
const CV1 = { n: 3, thisEcx: false, calleeClean: false };
const CV2 = { n: 1, thisEcx: false, calleeClean: false };
const CV3 = { n: 2, thisEcx: true, calleeClean: true };
const CV4 = { n: 2, thisEcx: false, calleeClean: false };
const CV5 = { n: 1, thisEcx: true, calleeClean: true };
const CV6 = { n: 0, thisEcx: true, calleeClean: false };
const CV7 = { n: 4, thisEcx: true, calleeClean: true };
const CV8 = { n: 6, thisEcx: false, calleeClean: true, float: true };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5]);

function f_844780_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 844780
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844780, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 844780: push ebp
        ebp = esp; // 844781: mov ebp, esp
        esp = (esp & -8) | 0; // 844783: and esp, 0xfffffff8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 844786: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x96253b); // 844788: push 0x96253b
        eax = 0; // 84478d: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844793: push eax
        /* fs */ // 844794: mov dword ptr fs:[0], esp
        esp = ((esp - 0x2d4) | 0) | 0; // 84479b: sub esp, 0x2d4
        eax = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 8447a1: mov eax, dword ptr [ebp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8447a4: push ebx
        ebx = 0; // 8447a5: xor ebx, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8447a7: push esi
        fa = eax; fb = ebx; fk = 2; // 8447a8: cmp eax, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8447aa: push edi
        m.w32((esp + 0x90 /*loc260*/) >>> 0, ecx); // 8447ab: mov dword ptr [esp + 0x90], ecx
        m.w8((esp + 0x47 /*loc2a9*/) >>> 0, 0x0); // 8447b2: mov byte ptr [esp + 0x47], 0
        m.w32((esp + 0x78 /*loc278*/) >>> 0, ebx); // 8447b7: mov dword ptr [esp + 0x78], ebx
        m.w32((esp + 0x70 /*loc280*/) >>> 0, ebx); // 8447bb: mov dword ptr [esp + 0x70], ebx
        m.w32((esp + 0x7c /*loc274*/) >>> 0, ebx); // 8447bf: mov dword ptr [esp + 0x7c], ebx
        m.w32((esp + 0x80 /*loc270*/) >>> 0, 0x3ff00000); // 8447c3: mov dword ptr [esp + 0x80], 0x3ff00000
        if (fa === fb) { pc = 2; continue; } // 8447ce: je 0x8447d2
        { pc = 1; continue; }
      case 1: // 8447d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8447d0, R); }
        m.w32((eax) >>> 0, ebx); // 8447d0: mov dword ptr [eax], ebx
        { pc = 2; continue; }
      case 2: // 8447d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8447d2, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8447d2: mov edi, dword ptr [ebp + 8]
        fa = m.s32((edi + 0x69 /*staff.nonPlayer*/) >>> 0); fb = ebx; fk = 2; // 8447d5: cmp dword ptr [edi + 0x69], ebx
        if (fa === fb) { pc = 593; break out; } // 8447d8: je 0x8467f1
        { pc = 3; continue; }
      case 3: // 8447de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8447de, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8447de: mov eax, dword ptr [ebp + 0xc]
        fa = m.s32((eax + 0x53 /*club.nation*/) >>> 0); fb = ebx; fk = 2; // 8447e1: cmp dword ptr [eax + 0x53], ebx
        if (fa === fb) { pc = 593; break out; } // 8447e4: je 0x8467f1
        { pc = 4; continue; }
      case 4: // 8447ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8447ea, R); }
        fa = m.s32((edi + 0x1a /*staff.nation*/) >>> 0); fb = ebx; fk = 2; // 8447ea: cmp dword ptr [edi + 0x1a], ebx
        if (fa === fb) { pc = 593; break out; } // 8447ed: je 0x8467f1
        { pc = 5; continue; }
      case 5: // 8447f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8447f3, R); }
        fa = edi; fb = ebx; fk = 2; // 8447f3: cmp edi, ebx
        if (fa === fb) { pc = 31; continue; } // 8447f5: je 0x8448fb
        { pc = 6; continue; }
      case 6: // 8447fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8447fb, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8447fb: push 1
        ecx = (((esp + 0xf0) | 0)) | 0; // 8447fd: lea ecx, [esp + 0xf0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1f4); // 844804: push 0x1f4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 844809: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84480a: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53dba0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84480b: call 0x53dba0
        esp = ((esp + 0x10) | 0) | 0; // 844810: add esp, 0x10
        esi = 0xa82620; // 844813: mov esi, 0xa82620
        eax = (((esp + 0xec) | 0)) | 0; // 844818: lea eax, [esp + 0xec]
        { pc = 7; continue; }
      case 7: // 84481f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84481f, R); }
        edx = (edx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 84481f: mov dl, byte ptr [eax]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 844821: mov cl, dl
        fa = (edx & 0xff); fb = m.u8((esi) >>> 0); fk = 0; // 844823: cmp dl, byte ptr [esi]
        if (fa !== fb) { pc = 12; continue; } // 844825: jne 0x844843
        { pc = 8; continue; }
      case 8: // 844827
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844827, R); }
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 844827: test cl, cl
        if (fr === 0) { pc = 11; continue; } // 844829: je 0x84483f
        { pc = 9; continue; }
      case 9: // 84482b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84482b, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x1) >>> 0)) & 0xff) << 0); // 84482b: mov dl, byte ptr [eax + 1]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 84482e: mov cl, dl
        fa = (edx & 0xff); fb = m.u8((esi + 0x1) >>> 0); fk = 0; // 844830: cmp dl, byte ptr [esi + 1]
        if (fa !== fb) { pc = 12; continue; } // 844833: jne 0x844843
        { pc = 10; continue; }
      case 10: // 844835
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844835, R); }
        eax = ((eax + 0x2) | 0) | 0; // 844835: add eax, 2
        esi = ((esi + 0x2) | 0) | 0; // 844838: add esi, 2
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 84483b: test cl, cl
        if (fr !== 0) { pc = 7; continue; } // 84483d: jne 0x84481f
        { pc = 11; continue; }
      case 11: // 84483f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84483f, R); }
        eax = 0; // 84483f: xor eax, eax
        { pc = 13; continue; } // 844841: jmp 0x844848
      case 12: // 844843
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844843, R); }
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 844843: sbb eax, eax
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (-1 >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 844845: sbb eax, -1
        { pc = 13; continue; }
      case 13: // 844848
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844848, R); }
        fa = eax; fb = ebx; fk = 2; // 844848: cmp eax, ebx
        if (fa === fb) { pc = 30; continue; } // 84484a: je 0x8448f2
        { pc = 14; continue; }
      case 14: // 844850
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844850, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 844850: push 1
        eax = (((esp + 0xf0) | 0)) | 0; // 844852: lea eax, [esp + 0xf0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1f4); // 844859: push 0x1f4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84485e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84485f: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53dba0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844860: call 0x53dba0
        esp = ((esp + 0x10) | 0) | 0; // 844865: add esp, 0x10
        esi = 0xa82614; // 844868: mov esi, 0xa82614
        eax = (((esp + 0xec) | 0)) | 0; // 84486d: lea eax, [esp + 0xec]
        { pc = 15; continue; }
      case 15: // 844874
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844874, R); }
        edx = (edx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 844874: mov dl, byte ptr [eax]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 844876: mov cl, dl
        fa = (edx & 0xff); fb = m.u8((esi) >>> 0); fk = 0; // 844878: cmp dl, byte ptr [esi]
        if (fa !== fb) { pc = 20; continue; } // 84487a: jne 0x844898
        { pc = 16; continue; }
      case 16: // 84487c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84487c, R); }
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 84487c: test cl, cl
        if (fr === 0) { pc = 19; continue; } // 84487e: je 0x844894
        { pc = 17; continue; }
      case 17: // 844880
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844880, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x1) >>> 0)) & 0xff) << 0); // 844880: mov dl, byte ptr [eax + 1]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 844883: mov cl, dl
        fa = (edx & 0xff); fb = m.u8((esi + 0x1) >>> 0); fk = 0; // 844885: cmp dl, byte ptr [esi + 1]
        if (fa !== fb) { pc = 20; continue; } // 844888: jne 0x844898
        { pc = 18; continue; }
      case 18: // 84488a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84488a, R); }
        eax = ((eax + 0x2) | 0) | 0; // 84488a: add eax, 2
        esi = ((esi + 0x2) | 0) | 0; // 84488d: add esi, 2
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 844890: test cl, cl
        if (fr !== 0) { pc = 15; continue; } // 844892: jne 0x844874
        { pc = 19; continue; }
      case 19: // 844894
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844894, R); }
        eax = 0; // 844894: xor eax, eax
        { pc = 21; continue; } // 844896: jmp 0x84489d
      case 20: // 844898
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844898, R); }
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 844898: sbb eax, eax
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (-1 >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 84489a: sbb eax, -1
        { pc = 21; continue; }
      case 21: // 84489d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84489d, R); }
        fa = eax; fb = ebx; fk = 2; // 84489d: cmp eax, ebx
        if (fa === fb) { pc = 30; continue; } // 84489f: je 0x8448f2
        { pc = 22; continue; }
      case 22: // 8448a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448a1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8448a1: push 1
        eax = (((esp + 0xf0) | 0)) | 0; // 8448a3: lea eax, [esp + 0xf0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1f4); // 8448aa: push 0x1f4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8448af: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8448b0: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53dba0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8448b1: call 0x53dba0
        esp = ((esp + 0x10) | 0) | 0; // 8448b6: add esp, 0x10
        esi = 0xa82604; // 8448b9: mov esi, 0xa82604
        eax = (((esp + 0xec) | 0)) | 0; // 8448be: lea eax, [esp + 0xec]
        { pc = 23; continue; }
      case 23: // 8448c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448c5, R); }
        edx = (edx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 8448c5: mov dl, byte ptr [eax]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 8448c7: mov cl, dl
        fa = (edx & 0xff); fb = m.u8((esi) >>> 0); fk = 0; // 8448c9: cmp dl, byte ptr [esi]
        if (fa !== fb) { pc = 28; continue; } // 8448cb: jne 0x8448e9
        { pc = 24; continue; }
      case 24: // 8448cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448cd, R); }
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8448cd: test cl, cl
        if (fr === 0) { pc = 27; continue; } // 8448cf: je 0x8448e5
        { pc = 25; continue; }
      case 25: // 8448d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448d1, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x1) >>> 0)) & 0xff) << 0); // 8448d1: mov dl, byte ptr [eax + 1]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 8448d4: mov cl, dl
        fa = (edx & 0xff); fb = m.u8((esi + 0x1) >>> 0); fk = 0; // 8448d6: cmp dl, byte ptr [esi + 1]
        if (fa !== fb) { pc = 28; continue; } // 8448d9: jne 0x8448e9
        { pc = 26; continue; }
      case 26: // 8448db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448db, R); }
        eax = ((eax + 0x2) | 0) | 0; // 8448db: add eax, 2
        esi = ((esi + 0x2) | 0) | 0; // 8448de: add esi, 2
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8448e1: test cl, cl
        if (fr !== 0) { pc = 23; continue; } // 8448e3: jne 0x8448c5
        { pc = 27; continue; }
      case 27: // 8448e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448e5, R); }
        eax = 0; // 8448e5: xor eax, eax
        { pc = 29; continue; } // 8448e7: jmp 0x8448ee
      case 28: // 8448e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448e9, R); }
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8448e9: sbb eax, eax
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (-1 >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8448eb: sbb eax, -1
        { pc = 29; continue; }
      case 29: // 8448ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448ee, R); }
        fa = eax; fb = ebx; fk = 2; // 8448ee: cmp eax, ebx
        if (fa !== fb) { pc = 31; continue; } // 8448f0: jne 0x8448fb
        { pc = 30; continue; }
      case 30: // 8448f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448f2, R); }
        fa = m.s32((edi + 0x39 /*staff.club*/) >>> 0); fb = ebx; fk = 2; // 8448f2: cmp dword ptr [edi + 0x39], ebx
        if (fa !== fb) { pc = 593; break out; } // 8448f5: jne 0x8467f1
        { pc = 31; continue; }
      case 31: // 8448fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8448fb, R); }
        ecx = (ecx & -256) | (((m.u8((edi + 0x3d /*staff.job*/) >>> 0)) & 0xff) << 0); // 8448fb: mov cl, byte ptr [edi + 0x3d]
        fa = (ecx & 0xff); fb = 0x11; fk = 0; // 8448fe: cmp cl, 0x11
        if (fa === fb) { pc = 593; break out; } // 844901: je 0x8467f1
        { pc = 32; continue; }
      case 32: // 844907
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844907, R); }
        ebx = (ebx & -256) | (((m.u8((edi + 0x28 /*staff+0x28*/) >>> 0)) & 0xff) << 0); // 844907: mov bl, byte ptr [edi + 0x28]
        fa = (ebx & 0xff); fb = 0x11; fk = 0; // 84490a: cmp bl, 0x11
        if (fa === fb) { pc = 593; break out; } // 84490d: je 0x8467f1
        { pc = 33; continue; }
      case 33: // 844913
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844913, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 844913: mov al, byte ptr [ebp + 0x14]
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 844916: cmp al, 5
        if (fa === fb) { pc = 35; continue; } // 844918: je 0x84492d
        { pc = 34; continue; }
      case 34: // 84491a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84491a, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 84491a: mov edx, dword ptr [0xae2364]
        esi = m.s32((edi /*staff.id*/) >>> 0); // 844920: mov esi, dword ptr [edi]
        edx = ((edx + -16) | 0) | 0; // 844922: add edx, -0x10
        fa = esi; fb = edx; fk = 2; // 844925: cmp esi, edx
        if (fa >= fb) { pc = 593; break out; } // 844927: jge 0x8467f1
        { pc = 35; continue; }
      case 35: // 84492d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84492d, R); }
        edx = m.s32((edi + 0x24 /*staff.intClub*/) >>> 0); // 84492d: mov edx, dword ptr [edi + 0x24]
        fr = (edx & edx) | 0; fk = 10; // 844930: test edx, edx
        if (fr === 0) { pc = 37; continue; } // 844932: je 0x84493d
        { pc = 36; continue; }
      case 36: // 844934
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844934, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 844934: cmp bl, 5
        if (fa === fb) { pc = 593; break out; } // 844937: je 0x8467f1
        { pc = 37; continue; }
      case 37: // 84493d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84493d, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84493d: test al, al
        if (fr === 0) { pc = 65; continue; } // 84493f: je 0x8449e6
        { pc = 38; continue; }
      case 38: // 844945
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844945, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 844945: cmp al, 5
        if (fa === fb) { pc = 46; continue; } // 844947: je 0x84497d
        { pc = 39; continue; }
      case 39: // 844949
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844949, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 844949: cmp cl, 5
        if (fa === fb) { pc = 43; continue; } // 84494c: je 0x84495d
        { pc = 40; continue; }
      case 40: // 84494e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84494e, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 84494e: cmp cl, 0xc
        if (fa === fb) { pc = 43; continue; } // 844951: je 0x84495d
        { pc = 41; continue; }
      case 41: // 844953
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844953, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 844953: cmp bl, 5
        if (fa === fb) { pc = 43; continue; } // 844956: je 0x84495d
        { pc = 42; continue; }
      case 42: // 844958
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844958, R); }
        fa = (ebx & 0xff); fb = 0xc; fk = 0; // 844958: cmp bl, 0xc
        if (fa !== fb) { pc = 46; continue; } // 84495b: jne 0x84497d
        { pc = 43; continue; }
      case 43: // 84495d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84495d, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84495d: mov eax, dword ptr [ebp + 8]
        eax = m.s32((eax + 0x69 /*staff.nonPlayer*/) >>> 0); // 844960: mov eax, dword ptr [eax + 0x69]
        fa = m.u16((eax + 0xa /*nonplayer+0xa*/) >>> 0); fb = 0x109a; fk = 1; // 844963: cmp word ptr [eax + 0xa], 0x109a
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 593; break out; } // 844969: jg 0x8467f1
        { pc = 44; continue; }
      case 44: // 84496f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84496f, R); }
        fa = m.u16((eax + 0x4 /*nonplayer.ca*/) >>> 0); fb = 0x64; fk = 1; // 84496f: cmp word ptr [eax + 4], 0x64
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 593; break out; } // 844974: jg 0x8467f1
        { pc = 45; continue; }
      case 45: // 84497a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84497a, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 84497a: mov al, byte ptr [ebp + 0x14]
        { pc = 46; continue; }
      case 46: // 84497d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84497d, R); }
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 84497d: cmp al, 0xa
        if (fa !== fb) { pc = 49; continue; } // 84497f: jne 0x84498d
        { pc = 47; continue; }
      case 47: // 844981
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844981, R); }
        fa = (ecx & 0xff); fb = (eax & 0xff); fk = 0; // 844981: cmp cl, al
        if (fa === fb) { pc = 49; continue; } // 844983: je 0x84498d
        { pc = 48; continue; }
      case 48: // 844985
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844985, R); }
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 844985: test cl, cl
        if (fr !== 0) { pc = 593; break out; } // 844987: jne 0x8467f1
        { pc = 49; continue; }
      case 49: // 84498d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84498d, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 84498d: cmp bl, 5
        if (fa !== fb) { pc = 51; continue; } // 844990: jne 0x84499a
        { pc = 50; continue; }
      case 50: // 844992
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844992, R); }
        fr = (edx & edx) | 0; fk = 10; // 844992: test edx, edx
        if (fr !== 0) { pc = 593; break out; } // 844994: jne 0x8467f1
        { pc = 51; continue; }
      case 51: // 84499a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84499a, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 84499a: cmp al, 0xf
        if (fa === fb) { pc = 59; continue; } // 84499c: je 0x8449c8
        { pc = 52; continue; }
      case 52: // 84499e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84499e, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 84499e: cmp al, 0xc
        if (fa === fb) { pc = 59; continue; } // 8449a0: je 0x8449c8
        { pc = 53; continue; }
      case 53: // 8449a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449a2, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 8449a2: cmp al, 5
        if (fa === fb) { pc = 59; continue; } // 8449a4: je 0x8449c8
        { pc = 54; continue; }
      case 54: // 8449a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449a6, R); }
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8449a6: mov esi, dword ptr [ebp + 8]
        edx = m.s32((esi + 0x61 /*staff.player*/) >>> 0); // 8449a9: mov edx, dword ptr [esi + 0x61]
        fr = (edx & edx) | 0; fk = 10; // 8449ac: test edx, edx
        if (fr === 0) { pc = 60; continue; } // 8449ae: je 0x8449d0
        { pc = 55; continue; }
      case 55: // 8449b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449b0, R); }
        fa = (ecx & 0xff); fb = 0xb; fk = 0; // 8449b0: cmp cl, 0xb
        if (fa !== fb) { pc = 60; continue; } // 8449b3: jne 0x8449d0
        { pc = 56; continue; }
      case 56: // 8449b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449b5, R); }
        eax = m.s32((esi + 0x39 /*staff.club*/) >>> 0); // 8449b5: mov eax, dword ptr [esi + 0x39]
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8449b8: mov edi, dword ptr [ebp + 0xc]
        fr = (eax & eax) | 0; fk = 10; // 8449bb: test eax, eax
        if (fr === 0) { pc = 61; continue; } // 8449bd: je 0x8449d5
        { pc = 57; continue; }
      case 57: // 8449bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449bf, R); }
        fa = edi; fb = eax; fk = 2; // 8449bf: cmp edi, eax
        if (fa === fb) { pc = 61; continue; } // 8449c1: je 0x8449d5
        { pc = 58; continue; }
      case 58: // 8449c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449c3, R); }
        { pc = 593; break out; } // 8449c3: jmp 0x8467f1
      case 59: // 8449c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449c8, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8449c8: mov edi, dword ptr [ebp + 0xc]
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8449cb: mov esi, dword ptr [ebp + 8]
        { pc = 62; continue; } // 8449ce: jmp 0x8449d8
      case 60: // 8449d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449d0, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8449d0: mov edi, dword ptr [ebp + 0xc]
        { pc = 62; continue; } // 8449d3: jmp 0x8449d8
      case 61: // 8449d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449d5, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 8449d5: mov al, byte ptr [ebp + 0x14]
        { pc = 62; continue; }
      case 62: // 8449d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449d8, R); }
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 8449d8: cmp al, 0xa
        if (fa === fb) { pc = 66; continue; } // 8449da: je 0x8449ec
        { pc = 63; continue; }
      case 63: // 8449dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449dc, R); }
        fa = (ecx & 0xff); fb = 0xa; fk = 0; // 8449dc: cmp cl, 0xa
        if (fa !== fb) { pc = 66; continue; } // 8449df: jne 0x8449ec
        { pc = 64; continue; }
      case 64: // 8449e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449e1, R); }
        { pc = 593; break out; } // 8449e1: jmp 0x8467f1
      case 65: // 8449e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449e6, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8449e6: mov edi, dword ptr [ebp + 0xc]
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8449e9: mov esi, dword ptr [ebp + 8]
        { pc = 66; continue; }
      case 66: // 8449ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449ec, R); }
        fr = (edi & edi) | 0; fk = 10; // 8449ec: test edi, edi
        if (fr === 0) { pc = 84; continue; } // 8449ee: je 0x844a87
        { pc = 67; continue; }
      case 67: // 8449f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449f4, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 8449f4: cmp al, 5
        if (fa === fb) { pc = 78; continue; } // 8449f6: je 0x844a4e
        { pc = 68; continue; }
      case 68: // 8449f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449f8, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 8449f8: cmp cl, 5
        if (fa === fb) { pc = 72; continue; } // 8449fb: je 0x844a0c
        { pc = 69; continue; }
      case 69: // 8449fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8449fd, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 8449fd: cmp cl, 0xc
        if (fa === fb) { pc = 72; continue; } // 844a00: je 0x844a0c
        { pc = 70; continue; }
      case 70: // 844a02
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a02, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 844a02: cmp bl, 5
        if (fa === fb) { pc = 72; continue; } // 844a05: je 0x844a0c
        { pc = 71; continue; }
      case 71: // 844a07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a07, R); }
        fa = (ebx & 0xff); fb = 0xc; fk = 0; // 844a07: cmp bl, 0xc
        if (fa !== fb) { pc = 78; continue; } // 844a0a: jne 0x844a4e
        { pc = 72; continue; }
      case 72: // 844a0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a0c, R); }
        eax = m.s32((esi + 0x39 /*staff.club*/) >>> 0); // 844a0c: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 844a0f: test eax, eax
        if (fr === 0) { pc = 77; continue; } // 844a11: je 0x844a4b
        { pc = 73; continue; }
      case 73: // 844a13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a13, R); }
        edx = m.s32((edi + 0x57 /*club+0x57*/) >>> 0); // 844a13: mov edx, dword ptr [edi + 0x57]
        fr = (edx & edx) | 0; fk = 10; // 844a16: test edx, edx
        if (fr === 0) { pc = 76; continue; } // 844a18: je 0x844a2f
        { pc = 74; continue; }
      case 74: // 844a1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a1a, R); }
        ecx = m.s32((eax + 0x57 /*club+0x57*/) >>> 0); // 844a1a: mov ecx, dword ptr [eax + 0x57]
        fr = (ecx & ecx) | 0; fk = 10; // 844a1d: test ecx, ecx
        if (fr === 0) { pc = 76; continue; } // 844a1f: je 0x844a2f
        { pc = 75; continue; }
      case 75: // 844a21
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a21, R); }
        ecx = (ecx & -65536) | (((m.u16((ecx + 0x69) >>> 0)) & 0xffff) << 0); // 844a21: mov cx, word ptr [ecx + 0x69]
        fa = (ecx & 0xffff); fb = m.u16((edx + 0x69) >>> 0); fk = 1; // 844a25: cmp cx, word ptr [edx + 0x69]
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 593; break out; } // 844a29: jge 0x8467f1
        { pc = 76; continue; }
      case 76: // 844a2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a2f, R); }
        edx = (((m.u16((edi + 0x80 /*club+0x80*/) >>> 0)) << 16 >> 16)) | 0; // 844a2f: movsx edx, word ptr [edi + 0x80]
        eax = (((m.u16((eax + 0x80 /*club+0x80*/) >>> 0)) << 16 >> 16)) | 0; // 844a36: movsx eax, word ptr [eax + 0x80]
        edx = ((edx - 0x2ee) | 0) | 0; // 844a3d: sub edx, 0x2ee
        fa = eax; fb = edx; fk = 2; // 844a43: cmp eax, edx
        if (fa > fb) { pc = 593; break out; } // 844a45: jg 0x8467f1
        { pc = 77; continue; }
      case 77: // 844a4b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a4b, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 844a4b: mov al, byte ptr [ebp + 0x14]
        { pc = 78; continue; }
      case 78: // 844a4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a4e, R); }
        fa = m.u16((edi + 0x80) >>> 0); fb = 0xabe; fk = 1; // 844a4e: cmp word ptr [edi + 0x80], 0xabe
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 84; continue; } // 844a57: jge 0x844a87
        { pc = 79; continue; }
      case 79: // 844a59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a59, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 844a59: mov eax, dword ptr [edi + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 844a5c: test eax, eax
        if (fr === 0) { pc = 83; continue; } // 844a5e: je 0x844a84
        { pc = 80; continue; }
      case 80: // 844a60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a60, R); }
        ecx = m.s32((esi + 0x39) >>> 0); // 844a60: mov ecx, dword ptr [esi + 0x39]
        fr = (ecx & ecx) | 0; fk = 10; // 844a63: test ecx, ecx
        if (fr === 0) { pc = 82; continue; } // 844a65: je 0x844a70
        { pc = 81; continue; }
      case 81: // 844a67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a67, R); }
        fa = m.s32((ecx + 0x53) >>> 0); fb = eax; fk = 2; // 844a67: cmp dword ptr [ecx + 0x53], eax
        if (fa === fb) { pc = 593; break out; } // 844a6a: je 0x8467f1
        { pc = 82; continue; }
      case 82: // 844a70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a70, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 844a70: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844a72: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 844a73: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844a74: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 844a79: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 844a7c: test eax, eax
        if (fr !== 0) { pc = 593; break out; } // 844a7e: jne 0x8467f1
        { pc = 83; continue; }
      case 83: // 844a84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a84, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 844a84: mov al, byte ptr [ebp + 0x14]
        { pc = 84; continue; }
      case 84: // 844a87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a87, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 844a87: cmp al, 5
        m.w32((esp + 0x74 /*loc27c*/) >>> 0, 0x3f800000); // 844a89: mov dword ptr [esp + 0x74], 0x3f800000
        if (fa === fb) { pc = 86; continue; } // 844a91: je 0x844a97
        { pc = 85; continue; }
      case 85: // 844a93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a93, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 844a93: cmp al, 0xc
        if (fa !== fb) { pc = 87; continue; } // 844a95: jne 0x844a9f
        { pc = 86; continue; }
      case 86: // 844a97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a97, R); }
        m.w32((esp + 0x74 /*loc27c*/) >>> 0, 0x0); // 844a97: mov dword ptr [esp + 0x74], 0
        { pc = 87; continue; }
      case 87: // 844a9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844a9f, R); }
        ecx = (((m.u8((esi + 0x57) >>> 0)) << 24 >> 24)) | 0; // 844a9f: movsx ecx, byte ptr [esi + 0x57]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 844aa3: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844aa7: fild dword ptr [esp + 0x1c]
        edx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 844aab: movsx edx, byte ptr [esi + 0x5b]
        R.fpush(R.st[0]); // 844aaf: fld st(0)
        R.st[0] = R.st[0] * 0.025; // 844ab1: fmul qword ptr [0x967878]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 844ab7: mov dword ptr [esp + 0x1c], edx
        R.st[0] = 1.4 - R.st[0]; // 844abb: fsubr qword ptr [0x968dc0]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844ac1: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.025; // 844ac5: fmul qword ptr [0x967878]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 844acb: fsubp st(1)
        R.m.wf32(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 844acd: fstp dword ptr [esp + 0x88]
        R.fpush(R.st[0]); // 844ad4: fld st(0)
        R.st[0] = R.st[0] * 0.02; // 844ad6: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 0.8; // 844adc: fadd qword ptr [0x9689b0]
        R.m.wf32(((esp + 0x84) | 0) >>> 0, R.st[0]); R.fpop(); // 844ae2: fstp dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.05; // 844ae9: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 0.5; // 844aef: fadd qword ptr [0x968968]
        R.m.wf32(((esp + 0x60) | 0) >>> 0, R.st[0]); // 844af5: fst dword ptr [esp + 0x60]
        R.st[0] = R.st[0] + R.f32(((esp + 0x84) | 0)); // 844af9: fadd dword ptr [esp + 0x84]
        R.st[0] = R.st[0] + R.f32(((esp + 0x88) | 0)); // 844b00: fadd dword ptr [esp + 0x88]
        R.st[0] = R.st[0] + R.f32(((esp + 0x74) | 0)); // 844b07: fadd dword ptr [esp + 0x74]
        R.st[0] = R.st[0] + 1.0; // 844b0b: fadd dword ptr [0x968e70]
        R.m.wf32(((esp + 0x8c) | 0) >>> 0, R.st[0]); // 844b11: fst dword ptr [esp + 0x8c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 844b18: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 844b1e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 844b20: test ah, 0x41
        if (fr === 0) { pc = 89; continue; } // 844b23: je 0x844b30
        { pc = 88; continue; }
      case 88: // 844b25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b25, R); }
        m.w32((esp + 0x8c /*loc264*/) >>> 0, 0x3f000000); // 844b25: mov dword ptr [esp + 0x8c], 0x3f000000
        { pc = 89; continue; }
      case 89: // 844b30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b30, R); }
        ebx = m.s32((esi + 0x39) >>> 0); // 844b30: mov ebx, dword ptr [esi + 0x39]
        eax = (eax & -256) | (((m.u8((esi + 0x3d) >>> 0)) & 0xff) << 0); // 844b33: mov al, byte ptr [esi + 0x3d]
        fr = (ebx & ebx) | 0; fk = 10; // 844b36: test ebx, ebx
        m.w32((esp + 0x48 /*loc2a8*/) >>> 0, ebx); // 844b38: mov dword ptr [esp + 0x48], ebx
        m.w8((esp + 0x13 /*loc2dd*/) >>> 0, (eax & 0xff)); // 844b3c: mov byte ptr [esp + 0x13], al
        if (fr === 0) { pc = 91; continue; } // 844b40: je 0x844b4f
        { pc = 90; continue; }
      case 90: // 844b42
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b42, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844b42: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844b43: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 844b48: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 844b4b: test eax, eax
        if (fr === 0) { pc = 94; continue; } // 844b4d: je 0x844b67
        { pc = 91; continue; }
      case 91: // 844b4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b4f, R); }
        ecx = m.s32((esi + 0x24) >>> 0); // 844b4f: mov ecx, dword ptr [esi + 0x24]
        fr = (ecx & ecx) | 0; fk = 10; // 844b52: test ecx, ecx
        if (fr === 0) { pc = 94; continue; } // 844b54: je 0x844b67
        { pc = 92; continue; }
      case 92: // 844b56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b56, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x28) >>> 0)) & 0xff) << 0); // 844b56: mov al, byte ptr [esi + 0x28]
        fa = (eax & 0xff); fb = 0xb; fk = 0; // 844b59: cmp al, 0xb
        if (fa === fb) { pc = 94; continue; } // 844b5b: je 0x844b67
        { pc = 93; continue; }
      case 93: // 844b5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b5d, R); }
        ebx = ecx; // 844b5d: mov ebx, ecx
        m.w8((esp + 0x13 /*loc2dd*/) >>> 0, (eax & 0xff)); // 844b5f: mov byte ptr [esp + 0x13], al
        m.w32((esp + 0x48 /*loc2a8*/) >>> 0, ebx); // 844b63: mov dword ptr [esp + 0x48], ebx
        { pc = 94; continue; }
      case 94: // 844b67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b67, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 844b67: test ebx, ebx
        if (fr === 0) { pc = 97; continue; } // 844b69: je 0x844b8f
        { pc = 95; continue; }
      case 95: // 844b6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b6b, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 844b6b: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 844b6e: test eax, eax
        if (fr !== 0) { pc = 97; continue; } // 844b70: jne 0x844b8f
        { pc = 96; continue; }
      case 96: // 844b72
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b72, R); }
        R.fpush(3.5); // 844b72: fld qword ptr [0x968e38]
        ecx = m.s32((esp + 0x2e0 /*loc10*/) >>> 0); // 844b78: mov ecx, dword ptr [esp + 0x2e0]
        /* fs */ // 844b7f: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844b86: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844b87: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844b88: pop ebx
        esp = ebp; // 844b89: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 844b8b: pop ebp
        R.retN = 5; R.rv = R.st[0]; pc = -1; break out; // 844b8c: ret 0x14
      case 97: // 844b8f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844b8f, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 844b8f: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 844b95: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 844b96: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844b97: call 0x4cf5f0
        fa = edi; fb = ebx; fk = 2; // 844b9c: cmp edi, ebx
        m.w32((esp + 0x58 /*loc298*/) >>> 0, eax); // 844b9e: mov dword ptr [esp + 0x58], eax
        if (fa === fb) { pc = 121; continue; } // 844ba2: je 0x844d24
        { pc = 98; continue; }
      case 98: // 844ba8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ba8, R); }
        esi = eax; // 844ba8: mov esi, eax
        fr = (esi & esi) | 0; fk = 10; // 844baa: test esi, esi
        if (fr === 0) { pc = 104; continue; } // 844bac: je 0x844bd4
        { pc = 99; continue; }
      case 99: // 844bae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bae, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 844bae: test ebx, ebx
        if (fr === 0) { pc = 104; continue; } // 844bb0: je 0x844bd4
        { pc = 100; continue; }
      case 100: // 844bb2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bb2, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 844bb2: mov ecx, dword ptr [ebx + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 844bb5: test ecx, ecx
        if (fr === 0) { pc = 104; continue; } // 844bb7: je 0x844bd4
        { pc = 101; continue; }
      case 101: // 844bb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bb9, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 844bb9: mov eax, dword ptr [edi + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 844bbc: test eax, eax
        if (fr === 0) { pc = 104; continue; } // 844bbe: je 0x844bd4
        { pc = 102; continue; }
      case 102: // 844bc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bc0, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x77) >>> 0)) & 0xff) << 0); // 844bc0: mov dl, byte ptr [eax + 0x77]
        eax = (eax & -256) | (((m.u8((ecx + 0x77) >>> 0)) & 0xff) << 0); // 844bc3: mov al, byte ptr [ecx + 0x77]
        fa = (edx & 0xff); fb = (eax & 0xff); fk = 0; // 844bc6: cmp dl, al
        if (fa !== fb) { pc = 104; continue; } // 844bc8: jne 0x844bd4
        { pc = 103; continue; }
      case 103: // 844bca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bca, R); }
        fr = (m.u8((esi + 0x45) >>> 0) & 0x20) & 0xff; fk = 8; // 844bca: test byte ptr [esi + 0x45], 0x20
        if (fr !== 0) { pc = 593; break out; } // 844bce: jne 0x8467f1
        { pc = 104; continue; }
      case 104: // 844bd4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bd4, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 844bd4: mov al, byte ptr [ebp + 0x14]
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 844bd7: cmp al, 5
        if (fa === fb) { pc = 107; continue; } // 844bd9: je 0x844bf1
        { pc = 105; continue; }
      case 105: // 844bdb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bdb, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 844bdb: cmp al, 0xc
        if (fa === fb) { pc = 107; continue; } // 844bdd: je 0x844bf1
        { pc = 106; continue; }
      case 106: // 844bdf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bdf, R); }
        m.w32((esp + 0x14 /*loc2dc*/) >>> 0, 0x0); // 844bdf: mov dword ptr [esp + 0x14], 0
        m.w32((esp + 0x18 /*loc2d8*/) >>> 0, 0x3ff80000); // 844be7: mov dword ptr [esp + 0x18], 0x3ff80000
        { pc = 108; continue; } // 844bef: jmp 0x844c01
      case 107: // 844bf1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844bf1, R); }
        m.w32((esp + 0x14 /*loc2dc*/) >>> 0, 0x0); // 844bf1: mov dword ptr [esp + 0x14], 0
        m.w32((esp + 0x18 /*loc2d8*/) >>> 0, 0x40020000); // 844bf9: mov dword ptr [esp + 0x18], 0x40020000
        { pc = 108; continue; }
      case 108: // 844c01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c01, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 844c01: test ebx, ebx
        if (fr !== 0) { pc = 122; continue; } // 844c03: jne 0x844d34
        { pc = 109; continue; }
      case 109: // 844c09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c09, R); }
        edi = m.s32(0xdd6ec8); // 844c09: mov edi, dword ptr [0xdd6ec8]
        eax = m.s32(0xdd6ecc); // 844c0f: mov eax, dword ptr [0xdd6ecc]
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 844c14: mov cx, word ptr [0xae2c92]
        edx = edi; // 844c1b: mov edx, edi
        m.w32((esp + 0x64 /*loc28c*/) >>> 0, edx); // 844c1d: mov dword ptr [esp + 0x64], edx
        m.w32((esp + 0x68 /*loc288*/) >>> 0, eax); // 844c21: mov dword ptr [esp + 0x68], eax
        eax = (eax & -65536) | (((m.u16((esp + 0x66 /*loc28a*/) >>> 0)) & 0xffff) << 0); // 844c25: mov ax, word ptr [esp + 0x66]
        fa = (eax & 0xffff); fb = (ecx & 0xffff); fk = 1; // 844c2a: cmp ax, cx
        if (fa > fb) { pc = 122; continue; } // 844c2d: ja 0x844d34
        { pc = 110; continue; }
      case 110: // 844c33
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c33, R); }
        if (fa < fb) { pc = 112; continue; } // 844c33: jb 0x844c49
        { pc = 111; continue; }
      case 111: // 844c35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c35, R); }
        eax = 0; // 844c35: xor eax, eax
        fa = (edx & 0xffff); fb = m.u16(0xae2c90 /*TODAY*/); fk = 1; // 844c37: cmp dx, word ptr [0xae2c90]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 844c3e: setg al
        fr = (eax & eax) | 0; fk = 10; // 844c41: test eax, eax
        if (fr !== 0) { pc = 122; continue; } // 844c43: jne 0x844d34
        { pc = 112; continue; }
      case 112: // 844c49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c49, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844c49: mov edx, dword ptr [ebp + 8]
        esi = (esi & -65536) | (((m.u16(0xdd6eca)) & 0xffff) << 0); // 844c4c: mov si, word ptr [0xdd6eca]
        eax = m.s32((edx + 0x3e /*staff.joined*/) >>> 0); // 844c53: mov eax, dword ptr [edx + 0x3e]
        m.w32((esp + 0x64 /*loc28c*/) >>> 0, eax); // 844c56: mov dword ptr [esp + 0x64], eax
        eax = m.s32((edx + 0x42 /*staff+0x42*/) >>> 0); // 844c5a: mov eax, dword ptr [edx + 0x42]
        m.w32((esp + 0x68 /*loc288*/) >>> 0, eax); // 844c5d: mov dword ptr [esp + 0x68], eax
        eax = m.s32((edx + 0x3e /*staff.joined*/) >>> 0); // 844c61: mov eax, dword ptr [edx + 0x3e]
        edx = m.s32((edx + 0x42 /*staff+0x42*/) >>> 0); // 844c64: mov edx, dword ptr [edx + 0x42]
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 844c67: mov dword ptr [esp + 0x34], eax
        m.w32((esp + 0x38 /*loc2b8*/) >>> 0, edx); // 844c6b: mov dword ptr [esp + 0x38], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x36 /*loc2ba*/) >>> 0)) & 0xffff) << 0); // 844c6f: mov dx, word ptr [esp + 0x36]
        fa = (edx & 0xffff); fb = (esi & 0xffff); fk = 1; // 844c74: cmp dx, si
        if (fa < fb) { pc = 115; continue; } // 844c77: jb 0x844c89
        { pc = 113; continue; }
      case 113: // 844c79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c79, R); }
        if (fa > fb) { pc = 116; continue; } // 844c79: ja 0x844ca6
        { pc = 114; continue; }
      case 114: // 844c7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c7b, R); }
        edx = 0; // 844c7b: xor edx, edx
        fa = (eax & 0xffff); fb = (edi & 0xffff); fk = 1; // 844c7d: cmp ax, di
        edx = (edx & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 844c80: setl dl
        eax = edx; // 844c83: mov eax, edx
        fr = (eax & eax) | 0; fk = 10; // 844c85: test eax, eax
        if (fr === 0) { pc = 116; continue; } // 844c87: je 0x844ca6
        { pc = 115; continue; }
      case 115: // 844c89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844c89, R); }
        eax = (((esp + 0x94) | 0)) | 0; // 844c89: lea eax, [esp + 0x94]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xdd6ec8); // 844c90: push 0xdd6ec8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844c95: push eax
        ecx = (((esp + 0x6c) | 0)) | 0; // 844c96: lea ecx, [esp + 0x6c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844c9a: call 0x417c10
        ecx = (ecx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 844c9f: mov cx, word ptr [0xae2c92]
        { pc = 116; continue; }
      case 116: // 844ca6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ca6, R); }
        edx = m.s32((esp + 0x66 /*loc28a*/) >>> 0); // 844ca6: mov edx, dword ptr [esp + 0x66]
        eax = 0; // 844caa: xor eax, eax
        edx = (edx & 0xffff) | 0; // 844cac: and edx, 0xffff
        eax = (eax & -65536) | ((((ecx & 0xffff)) & 0xffff) << 0); // 844cb2: mov ax, cx
        eax = ((eax - edx) | 0) | 0; // 844cb5: sub eax, edx
        edx = (((m.u16((esp + 0x64 /*loc28c*/) >>> 0)) << 16 >> 16)) | 0; // 844cb7: movsx edx, word ptr [esp + 0x64]
        ecx = (((eax + eax * 8) | 0)) | 0; // 844cbc: lea ecx, [eax + eax*8]
        eax = (((eax + ecx * 8) | 0)) | 0; // 844cbf: lea eax, [eax + ecx*8]
        ecx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 844cc2: movsx ecx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 844cc9: lea eax, [eax + eax*4]
        eax = ((eax - edx) | 0) | 0; // 844ccc: sub eax, edx
        eax = ((eax + ecx) | 0) | 0; // 844cce: add eax, ecx
        fa = eax; fb = 0x1f4; fk = 2; // 844cd0: cmp eax, 0x1f4
        if (fa <= fb) { pc = 118; continue; } // 844cd5: jle 0x844cdc
        { pc = 117; continue; }
      case 117: // 844cd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844cd7, R); }
        eax = 0x1f4; // 844cd7: mov eax, 0x1f4
        { pc = 118; continue; }
      case 118: // 844cdc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844cdc, R); }
        edx = eax; // 844cdc: mov edx, eax
        edx = (Math.imul(eax, edx)) | 0; // 844cde: imul edx, eax
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844ce1: mov eax, dword ptr [ebp + 8]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 844ce4: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844ce8: fild dword ptr [esp + 0x1c]
        ecx = m.s32((eax + 0x69 /*staff.nonPlayer*/) >>> 0); // 844cec: mov ecx, dword ptr [eax + 0x69]
        edx = (((m.u16((ecx + 0xa /*nonplayer+0xa*/) >>> 0)) << 16 >> 16)) | 0; // 844cef: movsx edx, word ptr [ecx + 0xa]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 844cf3: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844cf7: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 900.0; // 844cfb: fadd qword ptr [0x96f958]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 844d01: fdivp st(1)
        R.fpush(12.0); // 844d03: fld qword ptr [0x96d6a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 844d09: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 844d0b: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 844d0d: test ah, 1
        if (fr === 0) { pc = 120; continue; } // 844d10: je 0x844d1a
        { pc = 119; continue; }
      case 119: // 844d12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d12, R); }
        R.fpop(); // 844d12: fstp st(0)
        R.fpush(12.0); // 844d14: fld qword ptr [0x96d6a0]
        { pc = 120; continue; }
      case 120: // 844d1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d1a, R); }
        R.st[0] = R.st[0] + R.f64(((esp + 0x14) | 0)); // 844d1a: fadd qword ptr [esp + 0x14]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 844d1e: fstp qword ptr [esp + 0x14]
        { pc = 122; continue; } // 844d22: jmp 0x844d34
      case 121: // 844d24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d24, R); }
        m.w32((esp + 0x14 /*loc2dc*/) >>> 0, 0x0); // 844d24: mov dword ptr [esp + 0x14], 0
        m.w32((esp + 0x18 /*loc2d8*/) >>> 0, 0x400c0000); // 844d2c: mov dword ptr [esp + 0x18], 0x400c0000
        { pc = 122; continue; }
      case 122: // 844d34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d34, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 844d34: mov eax, dword ptr [ebp + 0xc]
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844d37: mov ecx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 844d3a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 844d3b: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d30, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844d3c: call 0x547d30
        esp = ((esp + 0x8) | 0) | 0; // 844d41: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 844d44: test eax, eax
        if (fr === 0) { pc = 125; continue; } // 844d46: je 0x844d65
        { pc = 123; continue; }
      case 123: // 844d48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d48, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 844d48: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.33; // 844d4c: fmul qword ptr [0x968f78]
        esi = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 844d52: mov esi, dword ptr [ebp + 0x18]
        fr = (esi & esi) | 0; fk = 10; // 844d55: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 844d57: fstp qword ptr [esp + 0x14]
        if (fr === 0) { pc = 126; continue; } // 844d5b: je 0x844d68
        { pc = 124; continue; }
      case 124: // 844d5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d5d, R); }
        eax = m.s32((esi) >>> 0); // 844d5d: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x2) & 0xff) & 0xff) << 0); // 844d5f: or al, 2
        m.w32((esi) >>> 0, eax); // 844d61: mov dword ptr [esi], eax
        { pc = 126; continue; } // 844d63: jmp 0x844d68
      case 125: // 844d65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d65, R); }
        esi = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 844d65: mov esi, dword ptr [ebp + 0x18]
        { pc = 126; continue; }
      case 126: // 844d68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d68, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844d68: mov edi, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 844d6b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844d6c: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d30, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844d6d: call 0x547d30
        esp = ((esp + 0x8) | 0) | 0; // 844d72: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 844d75: test eax, eax
        if (fr === 0) { pc = 129; continue; } // 844d77: je 0x844d8d
        { pc = 127; continue; }
      case 127: // 844d79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d79, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 844d79: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[0]; // 844d7d: fadd st(0), st(0)
        fr = (esi & esi) | 0; fk = 10; // 844d7f: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 844d81: fstp qword ptr [esp + 0x14]
        if (fr === 0) { pc = 129; continue; } // 844d85: je 0x844d8d
        { pc = 128; continue; }
      case 128: // 844d87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d87, R); }
        eax = m.s32((esi) >>> 0); // 844d87: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x4) & 0xff) & 0xff) << 0); // 844d89: or al, 4
        m.w32((esi) >>> 0, eax); // 844d8b: mov dword ptr [esi], eax
        { pc = 129; continue; }
      case 129: // 844d8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d8d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 844d8d: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844d8e: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d60, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844d8f: call 0x547d60
        esp = ((esp + 0x8) | 0) | 0; // 844d94: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 844d97: test eax, eax
        if (fr === 0) { pc = 138; continue; } // 844d99: je 0x844de0
        { pc = 130; continue; }
      case 130: // 844d9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844d9b, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x64) >>> 0)) & 0xff) << 0); // 844d9b: mov al, byte ptr [ebx + 0x64]
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 844d9e: mov edi, dword ptr [ebp + 0xc]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 844da1: cmp al, 1
        if (fa === fb) { pc = 133; continue; } // 844da3: je 0x844db7
        { pc = 131; continue; }
      case 131: // 844da5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844da5, R); }
        fa = m.u8((edi + 0x64 /*club+0x64*/) >>> 0); fb = 0x1; fk = 0; // 844da5: cmp byte ptr [edi + 0x64], 1
        if (fa !== fb) { pc = 133; continue; } // 844da9: jne 0x844db7
        { pc = 132; continue; }
      case 132: // 844dab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844dab, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 844dab: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 844daf: fmul qword ptr [0x969520]
        { pc = 134; continue; } // 844db5: jmp 0x844dc1
      case 133: // 844db7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844db7, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 844db7: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 844dbb: fmul qword ptr [0x968968]
        { pc = 134; continue; }
      case 134: // 844dc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844dc1, R); }
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 844dc1: fstp qword ptr [esp + 0x14]
        fr = (esi & esi) | 0; fk = 10; // 844dc5: test esi, esi
        if (fr === 0) { pc = 139; break out; } // 844dc7: je 0x844de3
        { pc = 135; continue; }
      case 135: // 844dc9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844dc9, R); }
        eax = m.s32((esp + 0x58 /*loc298*/) >>> 0); // 844dc9: mov eax, dword ptr [esp + 0x58]
        fr = (eax & eax) | 0; fk = 10; // 844dcd: test eax, eax
        if (fr === 0) { pc = 139; break out; } // 844dcf: je 0x844de3
        { pc = 136; continue; }
      case 136: // 844dd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844dd1, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x49) >>> 0)) & 0xff) << 0); // 844dd1: mov cl, byte ptr [eax + 0x49]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 844dd4: test cl, cl
        if (fr !== 0) { pc = 139; break out; } // 844dd6: jne 0x844de3
        { pc = 137; continue; }
      case 137: // 844dd8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844dd8, R); }
        eax = m.s32((esi) >>> 0); // 844dd8: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x8) & 0xff) & 0xff) << 0); // 844dda: or al, 8
        m.w32((esi) >>> 0, eax); // 844ddc: mov dword ptr [esi], eax
        { pc = 139; break out; } // 844dde: jmp 0x844de3
      case 138: // 844de0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844de0, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 844de0: mov edi, dword ptr [ebp + 0xc]
        { pc = 139; break out; }
      default: throw new Error(`f_844780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_844780_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 139: // 844de3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844de3, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844de3: mov edx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844de6: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 844de7: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d60, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844de8: call 0x547d60
        esp = ((esp + 0x8) | 0) | 0; // 844ded: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 844df0: test eax, eax
        if (fr === 0) { pc = 143; continue; } // 844df2: je 0x844e0e
        { pc = 140; continue; }
      case 140: // 844df4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844df4, R); }
        fr = (esi & esi) | 0; fk = 10; // 844df4: test esi, esi
        if (fr === 0) { pc = 142; continue; } // 844df6: je 0x844dfe
        { pc = 141; continue; }
      case 141: // 844df8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844df8, R); }
        eax = m.s32((esi) >>> 0); // 844df8: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x10) & 0xff) & 0xff) << 0); // 844dfa: or al, 0x10
        m.w32((esi) >>> 0, eax); // 844dfc: mov dword ptr [esi], eax
        { pc = 142; continue; }
      case 142: // 844dfe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844dfe, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 844dfe: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 3.0; // 844e02: fmul qword ptr [0x968930]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 844e08: fst qword ptr [esp + 0x14]
        { pc = 144; continue; } // 844e0c: jmp 0x844e12
      case 143: // 844e0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e0e, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 844e0e: fld qword ptr [esp + 0x14]
        { pc = 144; continue; }
      case 144: // 844e12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e12, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 844e12: test ebx, ebx
        if (fr === 0) { pc = 174; continue; } // 844e14: je 0x844fca
        { pc = 145; continue; }
      case 145: // 844e1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e1a, R); }
        fa = ebx; fb = edi; fk = 2; // 844e1a: cmp ebx, edi
        if (fa === fb) { pc = 168; continue; } // 844e1c: je 0x844f81
        { pc = 146; continue; }
      case 146: // 844e22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e22, R); }
        fa = edi; fb = m.s32((ebx + 0xb3) >>> 0); fk = 2; // 844e22: cmp edi, dword ptr [ebx + 0xb3]
        if (fa === fb) { pc = 150; continue; } // 844e28: je 0x844e52
        { pc = 147; continue; }
      case 147: // 844e2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e2a, R); }
        fa = edi; fb = m.s32((ebx + 0xb7) >>> 0); fk = 2; // 844e2a: cmp edi, dword ptr [ebx + 0xb7]
        if (fa === fb) { pc = 150; continue; } // 844e30: je 0x844e52
        { pc = 148; continue; }
      case 148: // 844e32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e32, R); }
        fa = edi; fb = m.s32((ebx + 0xbb) >>> 0); fk = 2; // 844e32: cmp edi, dword ptr [ebx + 0xbb]
        if (fa === fb) { pc = 150; continue; } // 844e38: je 0x844e52
        { pc = 149; continue; }
      case 149: // 844e3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e3a, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 844e3a: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 844e3b: push edi
        R.fpop(); // 844e3c: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4b02e0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844e3e: call 0x4b02e0
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 844e43: fld qword ptr [esp + 0x1c]
        esp = ((esp + 0x8) | 0) | 0; // 844e47: add esp, 8
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 844e4a: test al, al
        if (fr === 0) { pc = 168; continue; } // 844e4c: je 0x844f81
        { pc = 150; continue; }
      case 150: // 844e52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e52, R); }
        eax = m.s32((edi /*club.id*/) >>> 0); // 844e52: mov eax, dword ptr [edi]
        ecx = m.s32(0x9d0118); // 844e54: mov ecx, dword ptr [0x9d0118]
        edx = m.s32(0x9d011c); // 844e5a: mov edx, dword ptr [0x9d011c]
        fa = eax; fb = ecx; fk = 2; // 844e60: cmp eax, ecx
        if (fa === fb) { pc = 152; continue; } // 844e62: je 0x844e68
        { pc = 151; continue; }
      case 151: // 844e64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e64, R); }
        fa = eax; fb = edx; fk = 2; // 844e64: cmp eax, edx
        if (fa !== fb) { pc = 154; continue; } // 844e66: jne 0x844e7a
        { pc = 152; continue; }
      case 152: // 844e68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e68, R); }
        eax = m.s32((ebx) >>> 0); // 844e68: mov eax, dword ptr [ebx]
        fa = eax; fb = ecx; fk = 2; // 844e6a: cmp eax, ecx
        if (fa === fb) { pc = 164; continue; } // 844e6c: je 0x844f3d
        { pc = 153; continue; }
      case 153: // 844e72
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e72, R); }
        fa = eax; fb = edx; fk = 2; // 844e72: cmp eax, edx
        if (fa === fb) { pc = 164; continue; } // 844e74: je 0x844f3d
        { pc = 154; continue; }
      case 154: // 844e7a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e7a, R); }
        eax = m.s32((edi + 0x53 /*club.nation*/) >>> 0); // 844e7a: mov eax, dword ptr [edi + 0x53]
        ecx = m.s32((eax /*nation.id*/) >>> 0); // 844e7d: mov ecx, dword ptr [eax]
        eax = m.s32(0x9cf360); // 844e7f: mov eax, dword ptr [0x9cf360]
        fa = ecx; fb = eax; fk = 2; // 844e84: cmp ecx, eax
        if (fa !== fb) { pc = 156; continue; } // 844e86: jne 0x844ea8
        { pc = 155; continue; }
      case 155: // 844e88
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844e88, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844e88: mov edx, dword ptr [ebp + 8]
        eax = (((m.u8((edx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 844e8b: movsx eax, byte ptr [edx + 0x59]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 844e8f: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844e93: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.016666666666666666; // 844e97: fmul qword ptr [0x968958]
        R.st[0] = 1.0 - R.st[0]; // 844e9d: fsubr qword ptr [0x967890]
        { pc = 165; continue; } // 844ea3: jmp 0x844f58
      case 156: // 844ea8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ea8, R); }
        fa = edi; fb = m.s32((ebx + 0xb3) >>> 0); fk = 2; // 844ea8: cmp edi, dword ptr [ebx + 0xb3]
        if (fa === fb) { pc = 159; continue; } // 844eae: je 0x844ec0
        { pc = 157; continue; }
      case 157: // 844eb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844eb0, R); }
        fa = edi; fb = m.s32((ebx + 0xb7) >>> 0); fk = 2; // 844eb0: cmp edi, dword ptr [ebx + 0xb7]
        if (fa === fb) { pc = 159; continue; } // 844eb6: je 0x844ec0
        { pc = 158; continue; }
      case 158: // 844eb8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844eb8, R); }
        fa = edi; fb = m.s32((ebx + 0xbb) >>> 0); fk = 2; // 844eb8: cmp edi, dword ptr [ebx + 0xbb]
        if (fa !== fb) { pc = 163; continue; } // 844ebe: jne 0x844f20
        { pc = 159; continue; }
      case 159: // 844ec0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ec0, R); }
        ecx = m.s32((edi + 0x57 /*club+0x57*/) >>> 0); // 844ec0: mov ecx, dword ptr [edi + 0x57]
        eax = m.s32((ebx + 0x57) >>> 0); // 844ec3: mov eax, dword ptr [ebx + 0x57]
        fa = ecx; fb = eax; fk = 2; // 844ec6: cmp ecx, eax
        if (fa !== fb) { pc = 163; continue; } // 844ec8: jne 0x844f20
        { pc = 160; continue; }
      case 160: // 844eca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844eca, R); }
        edx = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 844eca: movsx edx, word ptr [ebx + 0x80]
        eax = (((m.u16((edi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 844ed1: movsx eax, word ptr [edi + 0x80]
        eax = ((eax - edx) | 0) | 0; // 844ed8: sub eax, edx
        edx = eax >> 31; // 844eda: cdq
        eax = (eax ^ edx) | 0; // 844edb: xor eax, edx
        eax = ((eax - edx) | 0) | 0; // 844edd: sub eax, edx
        fa = eax; fb = 0x4e2; fk = 2; // 844edf: cmp eax, 0x4e2
        if (fa >= fb) { pc = 162; continue; } // 844ee4: jge 0x844f03
        { pc = 161; continue; }
      case 161: // 844ee6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ee6, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844ee6: mov eax, dword ptr [ebp + 8]
        ecx = (((m.u8((eax + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 844ee9: movsx ecx, byte ptr [eax + 0x59]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 844eed: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844ef1: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.025; // 844ef5: fmul qword ptr [0x967878]
        R.st[0] = 0.75 - R.st[0]; // 844efb: fsubr qword ptr [0x969040]
        { pc = 165; continue; } // 844f01: jmp 0x844f58
      case 162: // 844f03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f03, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844f03: mov edx, dword ptr [ebp + 8]
        eax = (((m.u8((edx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 844f06: movsx eax, byte ptr [edx + 0x59]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 844f0a: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844f0e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.016666666666666666; // 844f12: fmul qword ptr [0x968958]
        R.st[0] = 0.8 - R.st[0]; // 844f18: fsubr qword ptr [0x9689b0]
        { pc = 165; continue; } // 844f1e: jmp 0x844f58
      case 163: // 844f20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f20, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844f20: mov ecx, dword ptr [ebp + 8]
        edx = (((m.u8((ecx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 844f23: movsx edx, byte ptr [ecx + 0x59]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 844f27: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844f2b: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.025; // 844f2f: fmul qword ptr [0x967878]
        R.st[0] = 0.85 - R.st[0]; // 844f35: fsubr qword ptr [0x969520]
        { pc = 165; continue; } // 844f3b: jmp 0x844f58
      case 164: // 844f3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f3d, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844f3d: mov eax, dword ptr [ebp + 8]
        ecx = (((m.u8((eax + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 844f40: movsx ecx, byte ptr [eax + 0x59]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 844f44: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 844f48: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.025; // 844f4c: fmul qword ptr [0x967878]
        R.st[0] = 0.5 - R.st[0]; // 844f52: fsubr qword ptr [0x968968]
        { pc = 165; continue; }
      case 165: // 844f58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f58, R); }
        R.fpush(R.st[0]); // 844f58: fld st(0)
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 844f5a: fmulp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 844f5c: fxch st(1)
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 844f5e: fst qword ptr [esp + 0x14]
        fr = (esi & esi) | 0; fk = 10; // 844f62: test esi, esi
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 844f64: fxch st(1)
        if (fr === 0) { pc = 202; continue; } // 844f66: je 0x845119
        { pc = 166; continue; }
      case 166: // 844f6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f6c, R); }
        R.fcom(R.st[0], 0.7); R.fpop(); // 844f6c: fcomp qword ptr [0x968e40]
        eax = (eax & -65536) | R.sw(); // 844f72: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 844f74: test ah, 1
        if (fr === 0) { pc = 174; continue; } // 844f77: je 0x844fca
        { pc = 167; continue; }
      case 167: // 844f79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f79, R); }
        eax = m.s32((esi) >>> 0); // 844f79: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x20) & 0xff) & 0xff) << 0); // 844f7b: or al, 0x20
        m.w32((esi) >>> 0, eax); // 844f7d: mov dword ptr [esi], eax
        { pc = 174; continue; } // 844f7f: jmp 0x844fca
      case 168: // 844f81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f81, R); }
        edx = m.s32((edi + 0x53 /*club.nation*/) >>> 0); // 844f81: mov edx, dword ptr [edi + 0x53]
        ecx = m.s32(0x9cf2ac); // 844f84: mov ecx, dword ptr [0x9cf2ac]
        eax = m.s32((edx /*nation.id*/) >>> 0); // 844f8a: mov eax, dword ptr [edx]
        edx = m.s32(0x9cf51c); // 844f8c: mov edx, dword ptr [0x9cf51c]
        fa = eax; fb = edx; fk = 2; // 844f92: cmp eax, edx
        if (fa !== fb) { pc = 197; continue; } // 844f94: jne 0x8450db
        { pc = 169; continue; }
      case 169: // 844f9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844f9a, R); }
        edi = m.s32((ebx + 0x53) >>> 0); // 844f9a: mov edi, dword ptr [ebx + 0x53]
        fa = m.s32((edi) >>> 0); fb = ecx; fk = 2; // 844f9d: cmp dword ptr [edi], ecx
        if (fa !== fb) { pc = 196; continue; } // 844f9f: jne 0x8450d8
        { pc = 170; continue; }
      case 170: // 844fa5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fa5, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844fa5: mov edi, dword ptr [ebp + 8]
        edi = m.s32((edi + 0x1a /*staff.nation*/) >>> 0); // 844fa8: mov edi, dword ptr [edi + 0x1a]
        fa = m.s32((edi /*nation.id*/) >>> 0); fb = ecx; fk = 2; // 844fab: cmp dword ptr [edi], ecx
        if (fa !== fb) { pc = 196; continue; } // 844fad: jne 0x8450d8
        { pc = 171; continue; }
      case 171: // 844fb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fb3, R); }
        R.st[0] = R.st[0] * 0.05; // 844fb3: fmul qword ptr [0x967888]
        fr = (esi & esi) | 0; fk = 10; // 844fb9: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 844fbb: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 173; continue; } // 844fbf: je 0x844fc7
        { pc = 172; continue; }
      case 172: // 844fc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fc1, R); }
        eax = m.s32((esi) >>> 0); // 844fc1: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x2) & 0xff) & 0xff) << 0); // 844fc3: or al, 2
        m.w32((esi) >>> 0, eax); // 844fc5: mov dword ptr [esi], eax
        { pc = 173; continue; }
      case 173: // 844fc7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fc7, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 844fc7: mov edi, dword ptr [ebp + 0xc]
        { pc = 174; continue; }
      case 174: // 844fca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fca, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 844fca: mov cl, byte ptr [ebp + 0x14]
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 844fcd: cmp cl, 5
        if (fa === fb) { pc = 184; continue; } // 844fd0: je 0x845040
        { pc = 175; continue; }
      case 175: // 844fd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fd2, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 844fd2: cmp cl, 0xc
        if (fa === fb) { pc = 184; continue; } // 844fd5: je 0x845040
        { pc = 176; continue; }
      case 176: // 844fd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844fd7, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 844fd7: mov ecx, dword ptr [ebp + 8]
        edx = m.s32((edi + 0xcf) >>> 0); // 844fda: mov edx, dword ptr [edi + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 844fe0: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 844fe1: push edx
        R.fpop(); // 844fe2: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547810, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 844fe4: call 0x547810
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 844fe9: fld qword ptr [esp + 0x1c]
        esp = ((esp + 0x8) | 0) | 0; // 844fed: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 844ff0: test eax, eax
        if (fr === 0) { pc = 179; continue; } // 844ff2: je 0x845004
        { pc = 177; continue; }
      case 177: // 844ff4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ff4, R); }
        R.st[0] = R.st[0] + R.st[0]; // 844ff4: fadd st(0), st(0)
        fr = (esi & esi) | 0; fk = 10; // 844ff6: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 844ff8: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 179; continue; } // 844ffc: je 0x845004
        { pc = 178; continue; }
      case 178: // 844ffe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x844ffe, R); }
        eax = m.s32((esi) >>> 0); // 844ffe: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x40) & 0xff) & 0xff) << 0); // 845000: or al, 0x40
        m.w32((esi) >>> 0, eax); // 845002: mov dword ptr [esi], eax
        { pc = 179; continue; }
      case 179: // 845004
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845004, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 845004: mov cl, byte ptr [ebp + 0x14]
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 845007: cmp cl, 0xc
        if (fa === fb) { pc = 184; continue; } // 84500a: je 0x845040
        { pc = 180; continue; }
      case 180: // 84500c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84500c, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84500c: mov eax, dword ptr [ebp + 8]
        ecx = m.s32((edi + 0xcf) >>> 0); // 84500f: mov ecx, dword ptr [edi + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 845015: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 845016: push ecx
        R.fpop(); // 845017: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547840, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845019: call 0x547840
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 84501e: fld qword ptr [esp + 0x1c]
        esp = ((esp + 0x8) | 0) | 0; // 845022: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 845025: test eax, eax
        if (fr === 0) { pc = 183; continue; } // 845027: je 0x84503d
        { pc = 181; continue; }
      case 181: // 845029
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845029, R); }
        R.st[0] = R.st[0] * 0.33; // 845029: fmul qword ptr [0x968f78]
        fr = (esi & esi) | 0; fk = 10; // 84502f: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845031: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 183; continue; } // 845035: je 0x84503d
        { pc = 182; continue; }
      case 182: // 845037
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845037, R); }
        eax = m.s32((esi) >>> 0); // 845037: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x80) & 0xff) & 0xff) << 0); // 845039: or al, 0x80
        m.w32((esi) >>> 0, eax); // 84503b: mov dword ptr [esi], eax
        { pc = 183; continue; }
      case 183: // 84503d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84503d, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 84503d: mov cl, byte ptr [ebp + 0x14]
        { pc = 184; continue; }
      case 184: // 845040
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845040, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 845040: test ebx, ebx
        if (fr === 0) { pc = 192; continue; } // 845042: je 0x8450a5
        { pc = 185; continue; }
      case 185: // 845044
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845044, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 845044: mov edx, dword ptr [ebp + 8]
        eax = m.s32((ebx + 0xcf) >>> 0); // 845047: mov eax, dword ptr [ebx + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84504d: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84504e: push eax
        R.fpop(); // 84504f: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547840, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845051: call 0x547840
        esp = ((esp + 0x8) | 0) | 0; // 845056: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 845059: test eax, eax
        if (fr === 0) { pc = 188; continue; } // 84505b: je 0x845072
        { pc = 186; continue; }
      case 186: // 84505d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84505d, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 84505d: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[0]; // 845061: fadd st(0), st(0)
        fr = (esi & esi) | 0; fk = 10; // 845063: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 845065: fstp qword ptr [esp + 0x14]
        if (fr === 0) { pc = 188; continue; } // 845069: je 0x845072
        { pc = 187; continue; }
      case 187: // 84506b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84506b, R); }
        eax = m.s32((esi) >>> 0); // 84506b: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x1) & 0xff) & 0xff) << 8); // 84506d: or ah, 1
        m.w32((esi) >>> 0, eax); // 845070: mov dword ptr [esi], eax
        { pc = 188; continue; }
      case 188: // 845072
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845072, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 845072: mov ecx, dword ptr [ebp + 8]
        edx = m.s32((ebx + 0xcf) >>> 0); // 845075: mov edx, dword ptr [ebx + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84507b: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84507c: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547810, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84507d: call 0x547810
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 845082: fld qword ptr [esp + 0x1c]
        esp = ((esp + 0x8) | 0) | 0; // 845086: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 845089: test eax, eax
        if (fr === 0) { pc = 191; continue; } // 84508b: je 0x8450a2
        { pc = 189; continue; }
      case 189: // 84508d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84508d, R); }
        R.st[0] = R.st[0] * 0.5; // 84508d: fmul qword ptr [0x968968]
        fr = (esi & esi) | 0; fk = 10; // 845093: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845095: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 191; continue; } // 845099: je 0x8450a2
        { pc = 190; continue; }
      case 190: // 84509b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84509b, R); }
        eax = m.s32((esi) >>> 0); // 84509b: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x2) & 0xff) & 0xff) << 8); // 84509d: or ah, 2
        m.w32((esi) >>> 0, eax); // 8450a0: mov dword ptr [esi], eax
        { pc = 191; continue; }
      case 191: // 8450a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450a2, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 8450a2: mov cl, byte ptr [ebp + 0x14]
        { pc = 192; continue; }
      case 192: // 8450a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450a5, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8450a5: mov eax, dword ptr [ebp + 8]
        edx = m.s32((eax + 0x61 /*staff.player*/) >>> 0); // 8450a8: mov edx, dword ptr [eax + 0x61]
        fr = (edx & edx) | 0; fk = 10; // 8450ab: test edx, edx
        if (fr === 0) { pc = 204; continue; } // 8450ad: je 0x845127
        { pc = 193; continue; }
      case 193: // 8450af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450af, R); }
        ecx = eax; // 8450af: mov ecx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8450b1: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8450b3: push ecx
        ecx = m.s32(0xde1f54); // 8450b4: mov ecx, dword ptr [0xde1f54]
        R.fpop(); // 8450ba: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8cca10, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8450bc: call 0x8cca10
        fr = (eax & eax) | 0; fk = 10; // 8450c1: test eax, eax
        if (fr === 0) { pc = 203; continue; } // 8450c3: je 0x845120
        { pc = 194; continue; }
      case 194: // 8450c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450c5, R); }
        fr = (esi & esi) | 0; fk = 10; // 8450c5: test esi, esi
        if (fr === 0) { pc = 593; break out; } // 8450c7: je 0x8467f1
        { pc = 195; continue; }
      case 195: // 8450cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450cd, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x10000000); // 8450cd: or dword ptr [esi], 0x10000000
        { pc = 593; break out; } // 8450d3: jmp 0x8467f1
      case 196: // 8450d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450d8, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8450d8: mov edi, dword ptr [ebp + 0xc]
        { pc = 197; continue; }
      case 197: // 8450db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450db, R); }
        fa = eax; fb = ecx; fk = 2; // 8450db: cmp eax, ecx
        if (fa !== fb) { pc = 174; continue; } // 8450dd: jne 0x844fca
        { pc = 198; continue; }
      case 198: // 8450e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450e3, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 8450e3: mov eax, dword ptr [ebx + 0x53]
        fa = m.s32((eax) >>> 0); fb = edx; fk = 2; // 8450e6: cmp dword ptr [eax], edx
        if (fa !== fb) { pc = 174; continue; } // 8450e8: jne 0x844fca
        { pc = 199; continue; }
      case 199: // 8450ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450ee, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8450ee: mov ecx, dword ptr [ebp + 8]
        eax = m.s32((ecx + 0x1a /*staff.nation*/) >>> 0); // 8450f1: mov eax, dword ptr [ecx + 0x1a]
        fa = m.s32((eax /*nation.id*/) >>> 0); fb = edx; fk = 2; // 8450f4: cmp dword ptr [eax], edx
        if (fa !== fb) { pc = 174; continue; } // 8450f6: jne 0x844fca
        { pc = 200; continue; }
      case 200: // 8450fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8450fc, R); }
        R.st[0] = R.st[0] * 0.1; // 8450fc: fmul qword ptr [0x967880]
        fr = (esi & esi) | 0; fk = 10; // 845102: test esi, esi
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845104: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 174; continue; } // 845108: je 0x844fca
        { pc = 201; continue; }
      case 201: // 84510e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84510e, R); }
        eax = m.s32((esi) >>> 0); // 84510e: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x2) & 0xff) & 0xff) << 0); // 845110: or al, 2
        m.w32((esi) >>> 0, eax); // 845112: mov dword ptr [esi], eax
        { pc = 174; continue; } // 845114: jmp 0x844fca
      case 202: // 845119
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845119, R); }
        R.fpop(); // 845119: fstp st(0)
        { pc = 174; continue; } // 84511b: jmp 0x844fca
      case 203: // 845120
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845120, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845120: fld qword ptr [esp + 0x14]
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 845124: mov cl, byte ptr [ebp + 0x14]
        { pc = 204; continue; }
      case 204: // 845127
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845127, R); }
        eax = m.s32((esp + 0x58 /*loc298*/) >>> 0); // 845127: mov eax, dword ptr [esp + 0x58]
        fr = (eax & eax) | 0; fk = 10; // 84512b: test eax, eax
        if (fr !== 0) { pc = 207; continue; } // 84512d: jne 0x845142
        { pc = 205; continue; }
      case 205: // 84512f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84512f, R); }
        fa = edi; fb = ebx; fk = 2; // 84512f: cmp edi, ebx
        if (fa !== fb) { pc = 219; continue; } // 845131: jne 0x8451d2
        { pc = 206; continue; }
      case 206: // 845137
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845137, R); }
        edx = (edx & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 845137: mov dl, cl
        m.w8((esp + 0x13 /*loc2dd*/) >>> 0, (edx & 0xff)); // 845139: mov byte ptr [esp + 0x13], dl
        { pc = 217; continue; } // 84513d: jmp 0x8451c8
      case 207: // 845142
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845142, R); }
        edx = (((m.u8((eax + 0x44) >>> 0)) << 24 >> 24)) | 0; // 845142: movsx edx, byte ptr [eax + 0x44]
        fa = edi; fb = ebx; fk = 2; // 845146: cmp edi, ebx
        if (fa !== fb) { pc = 209; continue; } // 845148: jne 0x84516a
        { pc = 208; continue; }
      case 208: // 84514a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84514a, R); }
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 84514a: mov dword ptr [esp + 0x1c], edx
        m.w8((esp + 0x13 /*loc2dd*/) >>> 0, (ecx & 0xff)); // 84514e: mov byte ptr [esp + 0x13], cl
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845152: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.0025; // 845156: fmul qword ptr [0x969028]
        R.st[0] = R.st[0] + 1.0; // 84515c: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 845162: fmulp st(1)
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845164: fst qword ptr [esp + 0x14]
        { pc = 216; continue; } // 845168: jmp 0x8451c4
      case 209: // 84516a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84516a, R); }
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 84516a: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 84516e: fild dword ptr [esp + 0x1c]
        fr = (esi & esi) | 0; fk = 10; // 845172: test esi, esi
        R.st[0] = R.st[0] * 0.0025; // 845174: fmul qword ptr [0x969028]
        R.st[0] = 1.0 - R.st[0]; // 84517a: fsubr qword ptr [0x967890]
        R.fpush(R.st[0]); // 845180: fld st(0)
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 845182: fmulp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 845184: fxch st(1)
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845186: fst qword ptr [esp + 0x14]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 84518a: fxch st(1)
        if (fr === 0) { pc = 215; continue; } // 84518c: je 0x8451c2
        { pc = 210; continue; }
      case 210: // 84518e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84518e, R); }
        fr = (m.u8((eax + 0x4e) >>> 0) & 0x8) & 0xff; fk = 8; // 84518e: test byte ptr [eax + 0x4e], 8
        if (fr !== 0) { pc = 215; continue; } // 845192: jne 0x8451c2
        { pc = 211; continue; }
      case 211: // 845194
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845194, R); }
        R.fcom(R.st[0], 1.5); // 845194: fcom qword ptr [0x968940]
        eax = (eax & -65536) | R.sw(); // 84519a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84519c: test ah, 0x41
        if (fr !== 0) { pc = 213; continue; } // 84519f: jne 0x8451ac
        { pc = 212; continue; }
      case 212: // 8451a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451a1, R); }
        eax = m.s32((esi) >>> 0); // 8451a1: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x4) & 0xff) & 0xff) << 8); // 8451a3: or ah, 4
        R.fpop(); // 8451a6: fstp st(0)
        m.w32((esi) >>> 0, eax); // 8451a8: mov dword ptr [esi], eax
        { pc = 216; continue; } // 8451aa: jmp 0x8451c4
      case 213: // 8451ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451ac, R); }
        R.fcom(R.st[0], 0.5); R.fpop(); // 8451ac: fcomp qword ptr [0x968968]
        eax = (eax & -65536) | R.sw(); // 8451b2: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8451b4: test ah, 1
        if (fr === 0) { pc = 216; continue; } // 8451b7: je 0x8451c4
        { pc = 214; continue; }
      case 214: // 8451b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451b9, R); }
        eax = m.s32((esi) >>> 0); // 8451b9: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x8) & 0xff) & 0xff) << 8); // 8451bb: or ah, 8
        m.w32((esi) >>> 0, eax); // 8451be: mov dword ptr [esi], eax
        { pc = 216; continue; } // 8451c0: jmp 0x8451c4
      case 215: // 8451c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451c2, R); }
        R.fpop(); // 8451c2: fstp st(0)
        { pc = 216; continue; }
      case 216: // 8451c4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451c4, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x13 /*loc2dd*/) >>> 0)) & 0xff) << 0); // 8451c4: mov dl, byte ptr [esp + 0x13]
        { pc = 217; continue; }
      case 217: // 8451c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451c8, R); }
        fa = edi; fb = ebx; fk = 2; // 8451c8: cmp edi, ebx
        if (fa === fb) { pc = 402; break out; } // 8451ca: je 0x845bd4
        { pc = 218; continue; }
      case 218: // 8451d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451d0, R); }
        { pc = 220; continue; } // 8451d0: jmp 0x8451d6
      case 219: // 8451d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451d2, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x13 /*loc2dd*/) >>> 0)) & 0xff) << 0); // 8451d2: mov dl, byte ptr [esp + 0x13]
        { pc = 220; continue; }
      case 220: // 8451d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451d6, R); }
        eax = ((((edx & 0xff)) << 24 >> 24)) | 0; // 8451d6: movsx eax, dl
        eax = ((eax - 1) | 0) | 0; // 8451d9: dec eax
        fa = eax; fb = 0xf; fk = 2; // 8451da: cmp eax, 0xf
        if ((fa >>> 0) > (fb >>> 0)) { pc = 255; continue; } // 8451dd: ja 0x845307
        { pc = 221; continue; }
      case 221: // 8451e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451e3, R); }
        pc = JT_8451e3[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 1) break out; continue; // 8451e3: jmp dword ptr [eax*4 + 0x846810]
      case 222: // 8451ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451ea, R); }
        R.st[0] = R.st[0] * 0.01; // 8451ea: fmul qword ptr [0x967898]
        { pc = 258; continue; } // 8451f0: jmp 0x84531a
      case 223: // 8451f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451f5, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 8451f5: test ebx, ebx
        if (fr === 0) { pc = 226; continue; } // 8451f7: je 0x845213
        { pc = 224; continue; }
      case 224: // 8451f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8451f9, R); }
        R.st[0] = R.st[0] * 0.45; // 8451f9: fmul qword ptr [0x96a6a8]
        fr = (esi & esi) | 0; fk = 10; // 8451ff: test esi, esi
        if (fr === 0) { pc = 258; continue; } // 845201: je 0x84531a
        { pc = 225; continue; }
      case 225: // 845207
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845207, R); }
        eax = m.s32((esi) >>> 0); // 845207: mov eax, dword ptr [esi]
        eax = (eax | 0x4000000) | 0; // 845209: or eax, 0x4000000
        { pc = 257; continue; } // 84520e: jmp 0x845318
      case 226: // 845213
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845213, R); }
        R.st[0] = R.st[0] * 0.65; // 845213: fmul qword ptr [0x96a5d0]
        { pc = 258; continue; } // 845219: jmp 0x84531a
      case 227: // 84521e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84521e, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84521e: mov eax, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((eax + 0x57 /*staff.ambition*/) >>> 0)) & 0xff) << 0); // 845221: mov al, byte ptr [eax + 0x57]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 845224: cmp al, 1
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 229; continue; } // 845226: jle 0x845240
        { pc = 228; continue; }
      case 228: // 845228
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845228, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 845228: movsx eax, al
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, eax); // 84522b: mov dword ptr [esp + 0x4c], eax
        R.fpush(R.m.s32(((esp + 0x4c) | 0) >>> 0)); // 84522f: fild dword ptr [esp + 0x4c]
        R.st[0] = 10.0 / R.st[0]; // 845233: fdivr qword ptr [0x9688b0]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 845239: fmulp st(1)
        { pc = 258; continue; } // 84523b: jmp 0x84531a
      case 229: // 845240
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845240, R); }
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, 0x1); // 845240: mov dword ptr [esp + 0x4c], 1
        R.fpush(R.m.s32(((esp + 0x4c) | 0) >>> 0)); // 845248: fild dword ptr [esp + 0x4c]
        R.st[0] = 10.0 / R.st[0]; // 84524c: fdivr qword ptr [0x9688b0]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 845252: fmulp st(1)
        { pc = 258; continue; } // 845254: jmp 0x84531a
      case 230: // 845259
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845259, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 845259: cmp cl, 5
        if (fa !== fb) { pc = 222; continue; } // 84525c: jne 0x8451ea
        { pc = 231; continue; }
      case 231: // 84525e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84525e, R); }
        fa = m.u16((edi + 0x80) >>> 0); fb = 0x1770; fk = 1; // 84525e: cmp word ptr [edi + 0x80], 0x1770
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 222; continue; } // 845267: jl 0x8451ea
        { pc = 232; continue; }
      case 232: // 845269
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845269, R); }
        R.st[0] = R.st[0] * 0.5; // 845269: fmul qword ptr [0x968968]
        { pc = 258; continue; } // 84526f: jmp 0x84531a
      case 233: // 845274
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845274, R); }
        R.st[0] = R.st[0] * 1.5; // 845274: fmul qword ptr [0x968940]
        fr = (esi & esi) | 0; fk = 10; // 84527a: test esi, esi
        if (fr === 0) { pc = 258; continue; } // 84527c: je 0x84531a
        { pc = 234; continue; }
      case 234: // 845282
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845282, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 845282: cmp cl, 5
        if (fa === fb) { pc = 256; continue; } // 845285: je 0x845311
        { pc = 235; continue; }
      case 235: // 84528b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84528b, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 84528b: cmp cl, 0xc
        if (fa !== fb) { pc = 258; continue; } // 84528e: jne 0x84531a
        { pc = 236; continue; }
      case 236: // 845294
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845294, R); }
        { pc = 256; continue; } // 845294: jmp 0x845311
      case 237: // 845296
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845296, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 845296: mov eax, dword ptr [ebp + 8]
        fr = (esi & esi) | 0; fk = 10; // 845299: test esi, esi
        eax = (((m.u8((eax + 0x57 /*staff.ambition*/) >>> 0)) << 24 >> 24)) | 0; // 84529b: movsx eax, byte ptr [eax + 0x57]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 84529f: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8452a3: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.05; // 8452a7: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 0.8; // 8452ad: fadd qword ptr [0x9689b0]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8452b3: fmulp st(1)
        if (fr === 0) { pc = 258; continue; } // 8452b5: je 0x84531a
        { pc = 238; continue; }
      case 238: // 8452b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452b7, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 8452b7: cmp cl, 5
        if (fa === fb) { pc = 256; continue; } // 8452ba: je 0x845311
        { pc = 239; continue; }
      case 239: // 8452bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452bc, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 8452bc: cmp cl, 0xc
        if (fa !== fb) { pc = 258; continue; } // 8452bf: jne 0x84531a
        { pc = 240; continue; }
      case 240: // 8452c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452c1, R); }
        { pc = 256; continue; } // 8452c1: jmp 0x845311
      case 241: // 8452c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452c3, R); }
        R.st[0] = R.st[0] * 2.2; // 8452c3: fmul qword ptr [0x96d7d0]
        fr = (esi & esi) | 0; fk = 10; // 8452c9: test esi, esi
        if (fr === 0) { pc = 258; continue; } // 8452cb: je 0x84531a
        { pc = 242; continue; }
      case 242: // 8452cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452cd, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 8452cd: cmp cl, 5
        if (fa === fb) { pc = 256; continue; } // 8452d0: je 0x845311
        { pc = 243; continue; }
      case 243: // 8452d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452d2, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 8452d2: cmp cl, 0xc
        if (fa !== fb) { pc = 258; continue; } // 8452d5: jne 0x84531a
        { pc = 244; continue; }
      case 244: // 8452d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452d7, R); }
        { pc = 256; continue; } // 8452d7: jmp 0x845311
      case 245: // 8452d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452d9, R); }
        fr = (esi & esi) | 0; fk = 10; // 8452d9: test esi, esi
        if (fr === 0) { pc = 258; continue; } // 8452db: je 0x84531a
        { pc = 246; continue; }
      case 246: // 8452dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452dd, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 8452dd: cmp cl, 5
        if (fa === fb) { pc = 256; continue; } // 8452e0: je 0x845311
        { pc = 247; continue; }
      case 247: // 8452e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452e2, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 8452e2: cmp cl, 0xc
        if (fa === fb) { pc = 256; continue; } // 8452e5: je 0x845311
        { pc = 248; continue; }
      case 248: // 8452e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452e7, R); }
        fa = (ecx & 0xff); fb = 0x6; fk = 0; // 8452e7: cmp cl, 6
        if (fa === fb) { pc = 256; continue; } // 8452ea: je 0x845311
        { pc = 249; continue; }
      case 249: // 8452ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452ec, R); }
        fa = (ecx & 0xff); fb = 0xd; fk = 0; // 8452ec: cmp cl, 0xd
        if (fa === fb) { pc = 256; continue; } // 8452ef: je 0x845311
        { pc = 250; continue; }
      case 250: // 8452f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452f1, R); }
        fa = (ecx & 0xff); fb = 0xe; fk = 0; // 8452f1: cmp cl, 0xe
        if (fa === fb) { pc = 256; continue; } // 8452f4: je 0x845311
        { pc = 251; continue; }
      case 251: // 8452f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452f6, R); }
        fa = (ecx & 0xff); fb = 0xf; fk = 0; // 8452f6: cmp cl, 0xf
        if (fa === fb) { pc = 256; continue; } // 8452f9: je 0x845311
        { pc = 252; continue; }
      case 252: // 8452fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8452fb, R); }
        fa = (ecx & 0xff); fb = 0x7; fk = 0; // 8452fb: cmp cl, 7
        if (fa === fb) { pc = 256; continue; } // 8452fe: je 0x845311
        { pc = 253; continue; }
      case 253: // 845300
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845300, R); }
        fa = (ecx & 0xff); fb = 0x8; fk = 0; // 845300: cmp cl, 8
        if (fa !== fb) { pc = 258; continue; } // 845303: jne 0x84531a
        { pc = 254; continue; }
      case 254: // 845305
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845305, R); }
        { pc = 256; continue; } // 845305: jmp 0x845311
      case 255: // 845307
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845307, R); }
        R.st[0] = R.st[0] * 10.0; // 845307: fmul qword ptr [0x9688b0]
        fr = (esi & esi) | 0; fk = 10; // 84530d: test esi, esi
        if (fr === 0) { pc = 258; continue; } // 84530f: je 0x84531a
        { pc = 256; continue; }
      case 256: // 845311
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845311, R); }
        eax = m.s32((esi) >>> 0); // 845311: mov eax, dword ptr [esi]
        eax = (eax | 0x8000000) | 0; // 845313: or eax, 0x8000000
        { pc = 257; continue; }
      case 257: // 845318
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845318, R); }
        m.w32((esi) >>> 0, eax); // 845318: mov dword ptr [esi], eax
        { pc = 258; continue; }
      case 258: // 84531a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84531a, R); }
        eax = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 84531a: movsx eax, cl
        fa = eax; fb = 0xf; fk = 2; // 84531d: cmp eax, 0xf
        m.w32((esp + 0x5c /*loc294*/) >>> 0, eax); // 845320: mov dword ptr [esp + 0x5c], eax
        if ((fa >>> 0) > (fb >>> 0)) { pc = 277; continue; } // 845324: ja 0x8453b7
        { pc = 259; continue; }
      case 259: // 84532a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84532a, R); }
        pc = JT_84532a[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 1) break out; continue; // 84532a: jmp dword ptr [eax*4 + 0x846850]
      case 260: // 845331
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845331, R); }
        R.st[0] = R.st[0] * 10.0; // 845331: fmul qword ptr [0x9688b0]
        { pc = 280; continue; } // 845337: jmp 0x8453d5
      case 261: // 84533c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84533c, R); }
        R.st[0] = R.st[0] * 1.1764705882352942; // 84533c: fmul qword ptr [0x96f950]
        { pc = 280; continue; } // 845342: jmp 0x8453d5
      case 262: // 845347
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845347, R); }
        R.st[0] = R.st[0] * 2.2222222222222223; // 845347: fmul qword ptr [0x96f948]
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 84534d: cmp dl, 5
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 845350: fstp qword ptr [esp + 0x14]
        if (fa === fb) { pc = 264; continue; } // 845354: je 0x84535b
        { pc = 263; continue; }
      case 263: // 845356
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845356, R); }
        fa = (edx & 0xff); fb = 0xc; fk = 0; // 845356: cmp dl, 0xc
        if (fa !== fb) { pc = 281; continue; } // 845359: jne 0x8453d9
        { pc = 264; continue; }
      case 264: // 84535b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84535b, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 84535b: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 84535f: fmul qword ptr [0x968940]
        { pc = 280; continue; } // 845365: jmp 0x8453d5
      case 265: // 845367
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845367, R); }
        R.st[0] = R.st[0] * 0.5; // 845367: fmul qword ptr [0x968968]
        { pc = 266; continue; }
      case 266: // 84536d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84536d, R); }
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 84536d: fstp qword ptr [esp + 0x14]
        { pc = 267; continue; }
      case 267: // 845371
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845371, R); }
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 845371: cmp dl, 5
        if (fa === fb) { pc = 279; continue; } // 845374: je 0x8453cb
        { pc = 268; continue; }
      case 268: // 845376
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845376, R); }
        fa = (edx & 0xff); fb = 0xc; fk = 0; // 845376: cmp dl, 0xc
        if (fa !== fb) { pc = 281; continue; } // 845379: jne 0x8453d9
        { pc = 269; continue; }
      case 269: // 84537b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84537b, R); }
        { pc = 279; continue; } // 84537b: jmp 0x8453cb
      case 270: // 84537d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84537d, R); }
        R.st[0] = R.st[0] * 0.4; // 84537d: fmul qword ptr [0x968e00]
        { pc = 266; continue; } // 845383: jmp 0x84536d
      case 271: // 845385
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845385, R); }
        fa = (edx & 0xff); fb = 0x9; fk = 0; // 845385: cmp dl, 9
        if (fa === fb) { pc = 274; continue; } // 845388: je 0x845397
        { pc = 272; continue; }
      case 272: // 84538a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84538a, R); }
        fa = (edx & 0xff); fb = 0xa; fk = 0; // 84538a: cmp dl, 0xa
        if (fa === fb) { pc = 274; continue; } // 84538d: je 0x845397
        { pc = 273; continue; }
      case 273: // 84538f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84538f, R); }
        R.st[0] = R.st[0] * 0.25; // 84538f: fmul qword ptr [0x9689e0]
        { pc = 275; continue; } // 845395: jmp 0x84539d
      case 274: // 845397
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845397, R); }
        R.st[0] = R.st[0] * 0.4; // 845397: fmul qword ptr [0x968e00]
        { pc = 275; continue; }
      case 275: // 84539d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84539d, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84539d: mov ecx, dword ptr [ebp + 8]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8453a0: fstp qword ptr [esp + 0x14]
        eax = m.s32((ecx + 0x61 /*staff.player*/) >>> 0); // 8453a4: mov eax, dword ptr [ecx + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 8453a7: test eax, eax
        if (fr === 0) { pc = 267; continue; } // 8453a9: je 0x845371
        { pc = 276; continue; }
      case 276: // 8453ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453ab, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 8453ab: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 8453af: fmul qword ptr [0x9689e0]
        { pc = 266; continue; } // 8453b5: jmp 0x84536d
      case 277: // 8453b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453b7, R); }
        R.st[0] = R.st[0] * 0.1; // 8453b7: fmul qword ptr [0x967880]
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 8453bd: cmp dl, 5
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8453c0: fstp qword ptr [esp + 0x14]
        if (fa === fb) { pc = 279; continue; } // 8453c4: je 0x8453cb
        { pc = 278; continue; }
      case 278: // 8453c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453c6, R); }
        fa = (edx & 0xff); fb = 0xc; fk = 0; // 8453c6: cmp dl, 0xc
        if (fa !== fb) { pc = 281; continue; } // 8453c9: jne 0x8453d9
        { pc = 279; continue; }
      case 279: // 8453cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453cb, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 8453cb: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.4; // 8453cf: fmul qword ptr [0x968e00]
        { pc = 280; continue; }
      case 280: // 8453d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453d5, R); }
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8453d5: fstp qword ptr [esp + 0x14]
        { pc = 281; continue; }
      case 281: // 8453d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453d9, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 8453d9: test ebx, ebx
        if (fr === 0) { pc = 287; continue; } // 8453db: je 0x84543c
        { pc = 282; continue; }
      case 282: // 8453dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453dd, R); }
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 8453dd: cmp dl, 5
        if (fa === fb) { pc = 284; continue; } // 8453e0: je 0x8453e7
        { pc = 283; continue; }
      case 283: // 8453e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453e2, R); }
        fa = (edx & 0xff); fb = 0xc; fk = 0; // 8453e2: cmp dl, 0xc
        if (fa !== fb) { pc = 287; continue; } // 8453e5: jne 0x84543c
        { pc = 284; continue; }
      case 284: // 8453e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453e7, R); }
        ecx = m.s32(0xb67a44); // 8453e7: mov ecx, dword ptr [0xb67a44]
        fr = (ecx & ecx) | 0; fk = 10; // 8453ed: test ecx, ecx
        if (fr === 0) { pc = 287; continue; } // 8453ef: je 0x84543c
        { pc = 285; continue; }
      case 285: // 8453f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8453f1, R); }
        eax = m.s32((ebx) >>> 0); // 8453f1: mov eax, dword ptr [ebx]
        ecx = m.s32((ecx) >>> 0); // 8453f3: mov ecx, dword ptr [ecx]
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8453f5: mov esi, dword ptr [ebp + 8]
        edx = (((eax + eax * 8) | 0)) | 0; // 8453f8: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 8453fb: lea eax, [eax + edx*8]
        edx = (edx & -65536) | (((m.u16((eax + ecx + 0x8) >>> 0)) & 0xffff) << 0); // 8453fe: mov dx, word ptr [eax + ecx + 8]
        eax = ((eax + ecx) | 0) | 0; // 845403: add eax, ecx
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 845405: movsx edx, dx
        ecx = (ecx & -65536) | (((m.u16((eax + 0x6) >>> 0)) & 0xffff) << 0); // 845408: mov cx, word ptr [eax + 6]
        eax = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 84540c: movsx eax, byte ptr [esi + 0x59]
        esi = (((m.u8((esi + 0x58) >>> 0)) << 24 >> 24)) | 0; // 845410: movsx esi, byte ptr [esi + 0x58]
        eax = ((eax + esi) | 0) | 0; // 845414: add eax, esi
        ecx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 845416: movsx ecx, cx
        eax = (((eax + eax * 4) | 0)) | 0; // 845419: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 84541c: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 84541f: lea eax, [eax + eax*4]
        eax = (((edx + eax * 4) | 0)) | 0; // 845422: lea eax, [edx + eax*4]
        eax = ((eax + ecx) | 0) | 0; // 845425: add eax, ecx
        fa = eax; fb = 0x1f40; fk = 2; // 845427: cmp eax, 0x1f40
        if (fa >= fb) { pc = 287; continue; } // 84542c: jge 0x84543c
        { pc = 286; continue; }
      case 286: // 84542e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84542e, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 84542e: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.4; // 845432: fmul qword ptr [0x968dc0]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 845438: fstp qword ptr [esp + 0x14]
        { pc = 287; continue; }
      case 287: // 84543c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84543c, R); }
        edx = m.s32((edi + 0x53) >>> 0); // 84543c: mov edx, dword ptr [edi + 0x53]
        eax = (eax & -256) | (((m.u8((edx + 0x7e) >>> 0)) & 0xff) << 0); // 84543f: mov al, byte ptr [edx + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 845442: cmp al, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 289; continue; } // 845444: jl 0x84544a
        { pc = 288; continue; }
      case 288: // 845446
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845446, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 845446: cmp al, 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 290; continue; } // 845448: jle 0x84544c
        { pc = 289; continue; }
      case 289: // 84544a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84544a, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 84544a: mov al, 3
        { pc = 290; continue; }
      case 290: // 84544c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84544c, R); }
        { const p = ((eax << 24) >> 24) * (((eax & 0xff)) << 24 >> 24); eax = (eax & -65536) | (p & 0xffff); } // 84544c: imul al
        m.w8((esp + 0x47 /*loc2a9*/) >>> 0, (eax & 0xff)); // 84544e: mov byte ptr [esp + 0x47], al
        eax = m.s32((edi + 0x69) >>> 0); // 845452: mov eax, dword ptr [edi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 845455: test eax, eax
        if (fr === 0) { pc = 297; break out; } // 845457: je 0x8454dd
        { pc = 291; break out; }
      default: throw new Error(`f_844780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_844780_2(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 291: // 84545d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84545d, R); }
        eax = m.s32((eax + 0x38) >>> 0); // 84545d: mov eax, dword ptr [eax + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 845460: test eax, eax
        if (fr === 0) { pc = 297; continue; } // 845462: je 0x8454dd
        { pc = 292; continue; }
      case 292: // 845464
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845464, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x33) >>> 0)) & 0xff) << 0); // 845464: mov al, byte ptr [eax + 0x33]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 845467: test al, al
        if (fr !== 0) { pc = 294; continue; } // 845469: jne 0x845481
        { pc = 293; continue; }
      case 293: // 84546b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84546b, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84546b: mov eax, dword ptr [ebp + 0xc]
        edi = (edi & -65536) | (((m.u16((eax + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 84546e: mov di, word ptr [eax + 0x80]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 845475: movsx esi, di
        eax = esi; // 845478: mov eax, esi
        edx = eax >> 31; // 84547a: cdq
        eax = ((eax - edx) | 0) | 0; // 84547b: sub eax, edx
        eax = (eax >> 1) | 0; // 84547d: sar eax, 1
        { pc = 298; continue; } // 84547f: jmp 0x8454fd
      case 294: // 845481
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845481, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 845481: mov ebx, dword ptr [ebp + 0xc]
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 845484: movsx ecx, al
        edi = (edi & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 845487: mov di, word ptr [ebx + 0x80]
        eax = -2004318071; // 84548e: mov eax, 0x88888889
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 845493: movsx esi, di
        ecx = (Math.imul(esi, ecx)) | 0; // 845496: imul ecx, esi
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 845499: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 84549b: add edx, ecx
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, esi); // 84549d: mov dword ptr [esp + 0x40], esi
        R.fpush(R.m.s32(((esp + 0x40) | 0) >>> 0)); // 8454a1: fild dword ptr [esp + 0x40]
        edx = (edx >> 3) | 0; // 8454a5: sar edx, 3
        ecx = edx; // 8454a8: mov ecx, edx
        R.st[0] = R.st[0] * 0.2857142857142857; // 8454aa: fmul qword ptr [0x96d5e0]
        ecx = ((ecx >>> 31) | 0) | 0; // 8454b0: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 8454b3: add edx, ecx
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 8454b5: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8454b9: fild dword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 8454bd: fstp qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((esp + 0x34) | 0))); // 8454c1: fcom qword ptr [esp + 0x34]
        eax = (eax & -65536) | R.sw(); // 8454c5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8454c7: test ah, 0x41
        if (fr === 0) { pc = 296; continue; } // 8454ca: je 0x8454d2
        { pc = 295; continue; }
      case 295: // 8454cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8454cc, R); }
        R.fpop(); // 8454cc: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 8454ce: fld qword ptr [esp + 0x34]
        { pc = 296; continue; }
      case 296: // 8454d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8454d2, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 8454d2: call 0x945640
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, eax); // 8454d7: mov dword ptr [esp + 0x30], eax
        { pc = 299; continue; } // 8454db: jmp 0x845504
      case 297: // 8454dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8454dd, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8454dd: mov edx, dword ptr [ebp + 0xc]
        edi = (edi & -65536) | (((m.u16((edx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 8454e0: mov di, word ptr [edx + 0x80]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8454e7: movsx esi, di
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, esi); // 8454ea: mov dword ptr [esp + 0x40], esi
        R.fpush(R.m.s32(((esp + 0x40) | 0) >>> 0)); // 8454ee: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.2857142857142857; // 8454f2: fmul qword ptr [0x96d5e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 8454f8: call 0x945640
        { pc = 298; continue; }
      case 298: // 8454fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8454fd, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8454fd: mov ebx, dword ptr [ebp + 0xc]
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, eax); // 845500: mov dword ptr [esp + 0x30], eax
        { pc = 299; continue; }
      case 299: // 845504
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845504, R); }
        eax = m.s32((ebx + 0x57 /*club+0x57*/) >>> 0); // 845504: mov eax, dword ptr [ebx + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 845507: test eax, eax
        if (fr === 0) { pc = 308; continue; } // 845509: je 0x84556e
        { pc = 300; continue; }
      case 300: // 84550b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84550b, R); }
        fa = (edi & 0xffff); fb = 0x1d4c; fk = 1; // 84550b: cmp di, 0x1d4c
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 305; continue; } // 845510: jl 0x84553b
        { pc = 301; continue; }
      case 301: // 845512
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845512, R); }
        fa = m.s32((ebx + 0x73 /*club.crowd*/) >>> 0); fb = 0x88b8; fk = 2; // 845512: cmp dword ptr [ebx + 0x73], 0x88b8
        if (fa <= fb) { pc = 305; continue; } // 845519: jle 0x84553b
        { pc = 302; continue; }
      case 302: // 84551b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84551b, R); }
        eax = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 84551b: movsx eax, word ptr [eax + 0x69]
        eax = (((eax + eax * 4) | 0)) | 0; // 84551f: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845522: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845525: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 845528: shl eax, 2
        fa = eax; fb = esi; fk = 2; // 84552b: cmp eax, esi
        if (fa <= fb) { pc = 304; continue; } // 84552d: jle 0x845535
        { pc = 303; continue; }
      case 303: // 84552f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84552f, R); }
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, eax); // 84552f: mov dword ptr [esp + 0x40], eax
        { pc = 309; continue; } // 845533: jmp 0x845572
      case 304: // 845535
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845535, R); }
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, esi); // 845535: mov dword ptr [esp + 0x40], esi
        { pc = 309; continue; } // 845539: jmp 0x845572
      case 305: // 84553b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84553b, R); }
        ecx = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 84553b: movsx ecx, word ptr [eax + 0x69]
        eax = (((ecx + ecx * 4) | 0)) | 0; // 84553f: lea eax, [ecx + ecx*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845542: lea eax, [eax + eax*4]
        edi = (((eax + eax * 4) | 0)) | 0; // 845545: lea edi, [eax + eax*4]
        eax = esi; // 845548: mov eax, esi
        edx = eax >> 31; // 84554a: cdq
        eax = ((eax - edx) | 0) | 0; // 84554b: sub eax, edx
        eax = (eax >> 1) | 0; // 84554d: sar eax, 1
        edx = (((eax + edi * 2) | 0)) | 0; // 84554f: lea edx, [eax + edi*2]
        eax = (((ecx + ecx * 4) | 0)) | 0; // 845552: lea eax, [ecx + ecx*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845555: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845558: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 84555b: shl eax, 2
        fa = eax; fb = edx; fk = 2; // 84555e: cmp eax, edx
        if (fa <= fb) { pc = 307; continue; } // 845560: jle 0x845568
        { pc = 306; continue; }
      case 306: // 845562
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845562, R); }
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, eax); // 845562: mov dword ptr [esp + 0x40], eax
        { pc = 309; continue; } // 845566: jmp 0x845572
      case 307: // 845568
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845568, R); }
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, edx); // 845568: mov dword ptr [esp + 0x40], edx
        { pc = 309; continue; } // 84556c: jmp 0x845572
      case 308: // 84556e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84556e, R); }
        m.w32((esp + 0x40 /*loc2b0*/) >>> 0, edi); // 84556e: mov dword ptr [esp + 0x40], edi
        { pc = 309; continue; }
      case 309: // 845572
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845572, R); }
        eax = m.s32((ebx + 0x1db /*club.euro*/) >>> 0); // 845572: mov eax, dword ptr [ebx + 0x1db]
        fa = eax; fb = -1; fk = 2; // 845578: cmp eax, -1
        if (fa > fb) { pc = 311; continue; } // 84557b: jg 0x845590
        { pc = 310; continue; }
      case 310: // 84557d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84557d, R); }
        eax = m.s32((ebx /*club.id*/) >>> 0); // 84557d: mov eax, dword ptr [ebx]
        ecx = m.s32(0xae2d14); // 84557f: mov ecx, dword ptr [0xae2d14]
        eax = (((eax + eax * 2) | 0)) | 0; // 845585: lea eax, [eax + eax*2]
        eax = m.s32((ecx + eax * 2) >>> 0); // 845588: mov eax, dword ptr [ecx + eax*2]
        fa = eax; fb = -1; fk = 2; // 84558b: cmp eax, -1
        if (fa <= fb) { pc = 313; continue; } // 84558e: jle 0x8455b9
        { pc = 311; continue; }
      case 311: // 845590
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845590, R); }
        ecx = (((eax + eax * 2) | 0)) | 0; // 845590: lea ecx, [eax + eax*2]
        ecx = (((ecx + ecx * 8) | 0)) | 0; // 845593: lea ecx, [ecx + ecx*8]
        ecx = (ecx << 2) | 0; // 845596: shl ecx, 2
        ecx = ((ecx - eax) | 0) | 0; // 845599: sub ecx, eax
        eax = m.s32(0xae23d0); // 84559b: mov eax, dword ptr [0xae23d0]
        ecx = ((ecx + eax) | 0) | 0; // 8455a0: add ecx, eax
        fr = (ecx & ecx) | 0; fk = 10; // 8455a2: test ecx, ecx
        m.w32((esp + 0x78 /*loc278*/) >>> 0, ecx); // 8455a4: mov dword ptr [esp + 0x78], ecx
        if (fr === 0) { pc = 313; continue; } // 8455a8: je 0x8455b9
        { pc = 312; continue; }
      case 312: // 8455aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455aa, R); }
        ecx = (ecx & -65536) | (((m.u16((ecx + 0x69) >>> 0)) & 0xffff) << 0); // 8455aa: mov cx, word ptr [ecx + 0x69]
        ecx = (ecx & -65536) | (((Math.imul((((ecx & 0xffff)) << 16 >> 16), 0x258) & 0xffff) & 0xffff) << 0); // 8455ae: imul cx, cx, 0x258
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, ecx); // 8455b3: mov dword ptr [esp + 0x4c], ecx
        { pc = 316; continue; } // 8455b7: jmp 0x8455ea
      case 313: // 8455b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455b9, R); }
        edx = (((m.u16((esp + 0x40 /*loc2b0*/) >>> 0)) << 16 >> 16)) | 0; // 8455b9: movsx edx, word ptr [esp + 0x40]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 8455be: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8455c2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.8; // 8455c6: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], 7000.0); // 8455cc: fcom qword ptr [0x96d470]
        eax = (eax & -65536) | R.sw(); // 8455d2: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8455d4: test ah, 1
        if (fr !== 0) { pc = 315; continue; } // 8455d7: jne 0x8455e1
        { pc = 314; continue; }
      case 314: // 8455d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455d9, R); }
        R.fpop(); // 8455d9: fstp st(0)
        R.fpush(7000.0); // 8455db: fld qword ptr [0x96d470]
        { pc = 315; continue; }
      case 315: // 8455e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455e1, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 8455e1: call 0x945640
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, eax); // 8455e6: mov dword ptr [esp + 0x4c], eax
        { pc = 316; continue; }
      case 316: // 8455ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455ea, R); }
        eax = m.s32((ebx + 0xcf /*club.manager*/) >>> 0); // 8455ea: mov eax, dword ptr [ebx + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 8455f0: test eax, eax
        if (fr !== 0) { pc = 318; continue; } // 8455f2: jne 0x8455fb
        { pc = 317; continue; }
      case 317: // 8455f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455f4, R); }
        edi = 0; // 8455f4: xor edi, edi
        { pc = 331; continue; } // 8455f6: jmp 0x84571e
      case 318: // 8455fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8455fb, R); }
        ecx = m.s32((eax + 0x69 /*staff.nonPlayer*/) >>> 0); // 8455fb: mov ecx, dword ptr [eax + 0x69]
        fr = (ecx & ecx) | 0; fk = 10; // 8455fe: test ecx, ecx
        if (fr !== 0) { pc = 320; continue; } // 845600: jne 0x845609
        { pc = 319; continue; }
      case 319: // 845602
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845602, R); }
        edi = 0; // 845602: xor edi, edi
        { pc = 331; continue; } // 845604: jmp 0x84571e
      case 320: // 845609
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845609, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 845609: mov ecx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84560c: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84560e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84560f: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845610: call 0x5407e0
        ecx = m.s32(0xb67a44); // 845615: mov ecx, dword ptr [0xb67a44]
        esp = ((esp + 0xc) | 0) | 0; // 84561b: add esp, 0xc
        fr = (ecx & ecx) | 0; fk = 10; // 84561e: test ecx, ecx
        edi = eax; // 845620: mov edi, eax
        if (fr === 0) { pc = 331; continue; } // 845622: je 0x84571e
        { pc = 321; continue; }
      case 321: // 845628
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845628, R); }
        fa = m.u8((ebp + 0x14 /*arg3*/) >>> 0); fb = 0x5; fk = 0; // 845628: cmp byte ptr [ebp + 0x14], 5
        if (fa === fb) { pc = 331; continue; } // 84562c: je 0x84571e
        { pc = 322; continue; }
      case 322: // 845632
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845632, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 845632: test ebx, ebx
        if (fr !== 0) { pc = 324; continue; } // 845634: jne 0x84563c
        { pc = 323; continue; }
      case 323: // 845636
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845636, R); }
        ecx = 0; // 845636: xor ecx, ecx
        eax = 0; // 845638: xor eax, eax
        { pc = 325; continue; } // 84563a: jmp 0x845650
      case 324: // 84563c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84563c, R); }
        eax = m.s32((ebx /*club.id*/) >>> 0); // 84563c: mov eax, dword ptr [ebx]
        ecx = m.s32((ecx) >>> 0); // 84563e: mov ecx, dword ptr [ecx]
        edx = (((eax + eax * 8) | 0)) | 0; // 845640: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 845643: lea eax, [eax + edx*8]
        eax = ((eax + ecx) | 0) | 0; // 845646: add eax, ecx
        ecx = (ecx & -65536) | (((m.u16((eax + 0x6) >>> 0)) & 0xffff) << 0); // 845648: mov cx, word ptr [eax + 6]
        eax = (eax & -65536) | (((m.u16((eax + 0x8) >>> 0)) & 0xffff) << 0); // 84564c: mov ax, word ptr [eax + 8]
        { pc = 325; continue; }
      case 325: // 845650
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845650, R); }
        edx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 845650: movsx edx, cx
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845653: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845657: fild dword ptr [esp + 0x1c]
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 84565b: movsx eax, ax
        R.st[0] = R.st[0] * 0.67; // 84565e: fmul qword ptr [0x968f80]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 845664: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845668: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.33; // 84566c: fmul qword ptr [0x968f78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 845672: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 845674: call 0x945640
        fa = (eax & 0xffff); fb = 0x1388; fk = 1; // 845679: cmp ax, 0x1388
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 328; continue; } // 84567d: jge 0x8456cc
        { pc = 326; continue; }
      case 326: // 84567f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84567f, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 84567f: movsx ecx, ax
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 845682: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845686: fild dword ptr [esp + 0x1c]
        edx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 84568a: movsx edx, di
        R.st[0] = R.st[0] * 0.0008; // 84568d: fmul qword ptr [0x96a618]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845693: mov dword ptr [esp + 0x1c], edx
        R.st[0] = 5.0 - R.st[0]; // 845697: fsubr qword ptr [0x9688a0]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 84569d: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 8456a1: fld st(0)
        R.st[0] = R.st[0] / R.st[2]; // 8456a3: fdiv st(2)
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 8456a5: fstp qword ptr [esp + 0x34]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8456a9: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 8456ab: fmul qword ptr [0x968908]
        R.st[0] = R.st[1] - R.st[0]; // 8456b1: fsubr st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8456b3: fxch st(1)
        R.fpop(); // 8456b5: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 8456b7: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8456bb: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8456bd: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8456bf: test ah, 0x41
        if (fr !== 0) { pc = 330; continue; } // 8456c2: jne 0x845717
        { pc = 327; continue; }
      case 327: // 8456c4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8456c4, R); }
        R.fpop(); // 8456c4: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 8456c6: fld qword ptr [esp + 0x34]
        { pc = 330; continue; } // 8456ca: jmp 0x845717
      case 328: // 8456cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8456cc, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 8456cc: movsx eax, ax
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 8456cf: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8456d3: fild dword ptr [esp + 0x1c]
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8456d7: movsx ecx, di
        R.st[0] = R.st[0] * 0.0001; // 8456da: fmul qword ptr [0x96a5c0]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 8456e0: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] + 0.5; // 8456e4: fadd qword ptr [0x968968]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8456ea: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 8456ee: fld st(0)
        R.st[0] = R.st[0] * R.st[2]; // 8456f0: fmul st(2)
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 8456f2: fstp qword ptr [esp + 0x34]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8456f6: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 8456f8: fmul qword ptr [0x968908]
        R.st[0] = R.st[0] + R.st[1]; // 8456fe: fadd st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 845700: fxch st(1)
        R.fpop(); // 845702: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 845704: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 845708: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 84570a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84570c: test ah, 1
        if (fr === 0) { pc = 330; continue; } // 84570f: je 0x845717
        { pc = 329; continue; }
      case 329: // 845711
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845711, R); }
        R.fpop(); // 845711: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 845713: fld qword ptr [esp + 0x34]
        { pc = 330; continue; }
      case 330: // 845717
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845717, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 845717: call 0x945640
        edi = eax; // 84571c: mov edi, eax
        { pc = 331; continue; }
      case 331: // 84571e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84571e, R); }
        esi = (esi & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 84571e: mov si, word ptr [ebx + 0x80]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 845725: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845726: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 84572b: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 84572e: test eax, eax
        if (fr !== 0) { pc = 342; continue; } // 845730: jne 0x8457da
        { pc = 332; continue; }
      case 332: // 845736
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845736, R); }
        ecx = m.s32(0xae2a38); // 845736: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84573c: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84573d: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 845742: test eax, eax
        if (fr === 0) { pc = 342; continue; } // 845744: je 0x8457da
        { pc = 333; continue; }
      case 333: // 84574a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84574a, R); }
        ecx = eax; // 84574a: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5986b0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84574c: call 0x5986b0
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 845751: movsx eax, al
        eax = ((eax + 0x2) | 0) | 0; // 845754: add eax, 2
        fa = eax; fb = 0x4; fk = 2; // 845757: cmp eax, 4
        if ((fa >>> 0) > (fb >>> 0)) { pc = 342; continue; } // 84575a: ja 0x8457da
        { pc = 334; continue; }
      case 334: // 84575c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84575c, R); }
        pc = JT_84575c[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 2) break out; continue; // 84575c: jmp dword ptr [eax*4 + 0x846890]
      case 335: // 845763
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845763, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845763: movsx edx, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845766: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 84576a: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 84576e: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 845774: call 0x945640
        esi = eax; // 845779: mov esi, eax
        fa = (esi & 0xffff); fb = 0x1676; fk = 1; // 84577b: cmp si, 0x1676
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 342; continue; } // 845780: jge 0x8457da
        { pc = 336; continue; }
      case 336: // 845782
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845782, R); }
        esi = 0x1676; // 845782: mov esi, 0x1676
        { pc = 342; continue; } // 845787: jmp 0x8457da
      case 337: // 845789
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845789, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845789: movsx eax, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 84578c: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845790: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.25; // 845794: fmul qword ptr [0x968928]
        R.ftol(); eax = R.eax; edx = R.edx; // 84579a: call 0x945640
        esi = eax; // 84579f: mov esi, eax
        fa = (esi & 0xffff); fb = 0x109a; fk = 1; // 8457a1: cmp si, 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 342; continue; } // 8457a6: jge 0x8457da
        { pc = 338; continue; }
      case 338: // 8457a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457a8, R); }
        esi = 0x109a; // 8457a8: mov esi, 0x109a
        { pc = 342; continue; } // 8457ad: jmp 0x8457da
      case 339: // 8457af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457af, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8457af: movsx ecx, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 8457b2: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8457b6: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.85; // 8457ba: fmul qword ptr [0x969520]
        { pc = 341; continue; } // 8457c0: jmp 0x8457d3
      case 340: // 8457c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457c2, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8457c2: movsx edx, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 8457c5: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8457c9: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.7; // 8457cd: fmul qword ptr [0x968e40]
        { pc = 341; continue; }
      case 341: // 8457d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457d3, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 8457d3: call 0x945640
        esi = eax; // 8457d8: mov esi, eax
        { pc = 342; continue; }
      case 342: // 8457da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457da, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8457da: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8457db: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 8457e0: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8457e3: test eax, eax
        if (fr === 0) { pc = 345; continue; } // 8457e5: je 0x845807
        { pc = 343; continue; }
      case 343: // 8457e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457e7, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8457e7: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5409b0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8457e8: call 0x5409b0
        esp = ((esp + 0x4) | 0) | 0; // 8457ed: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8457f0: test eax, eax
        if (fr !== 0) { pc = 345; continue; } // 8457f2: jne 0x845807
        { pc = 344; continue; }
      case 344: // 8457f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8457f4, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8457f4: movsx eax, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 8457f7: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8457fb: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.45; // 8457ff: fmul qword ptr [0x96f940]
        { pc = 346; continue; } // 845805: jmp 0x84583f
      case 345: // 845807
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845807, R); }
        eax = m.s32((ebx /*club.id*/) >>> 0); // 845807: mov eax, dword ptr [ebx]
        edx = m.s32((esp + 0x90 /*loc260*/) >>> 0); // 845809: mov edx, dword ptr [esp + 0x90]
        ecx = (((eax + eax * 8) | 0)) | 0; // 845810: lea ecx, [eax + eax*8]
        eax = m.s32((edx + 0xdc) >>> 0); // 845813: mov eax, dword ptr [edx + 0xdc]
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845819: movsx edx, si
        ecx = (((m.u16((ecx + eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 84581c: movsx ecx, word ptr [ecx + eax + 5]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 845821: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845825: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845829: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * 0.4; // 84582d: fmul qword ptr [0x968e00]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845833: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.6; // 845837: fmul qword ptr [0x968e48]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84583d: faddp st(1)
        { pc = 346; continue; }
      case 346: // 84583f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84583f, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 84583f: call 0x945640
        ecx = (((m.u16((esp + 0x4c /*loc2a4*/) >>> 0)) << 16 >> 16)) | 0; // 845844: movsx ecx, word ptr [esp + 0x4c]
        edx = (((m.u16((esp + 0x40 /*loc2b0*/) >>> 0)) << 16 >> 16)) | 0; // 845849: movsx edx, word ptr [esp + 0x40]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 84584e: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845852: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845856: mov dword ptr [esp + 0x1c], edx
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 84585a: movsx ecx, di
        R.st[0] = R.st[0] * R.f32(((esp + 0x60) | 0)); // 84585d: fmul dword ptr [esp + 0x60]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845861: fild dword ptr [esp + 0x1c]
        edx = (((m.u16((esp + 0x30 /*loc2c0*/) >>> 0)) << 16 >> 16)) | 0; // 845865: movsx edx, word ptr [esp + 0x30]
        R.st[0] = R.st[0] * R.f32(((esp + 0x84) | 0)); // 84586a: fmul dword ptr [esp + 0x84]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 845871: mov dword ptr [esp + 0x1c], ecx
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 845875: movsx eax, ax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 845878: faddp st(1)
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 84587a: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 84587e: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * R.f32(((esp + 0x74) | 0)); // 845882: fmul dword ptr [esp + 0x74]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 845886: faddp st(1)
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845888: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 84588c: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] * R.f32(((esp + 0x88) | 0)); // 845890: fmul dword ptr [esp + 0x88]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 845897: faddp st(1)
        R.st[0] = R.st[0] + R.m.s32(((esp + 0x1c) | 0) >>> 0); // 845899: fiadd dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((esp + 0x8c) | 0)); // 84589d: fdiv dword ptr [esp + 0x8c]
        R.ftol(); eax = R.eax; edx = R.edx; // 8458a4: call 0x945640
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8458a9: push ebx
        esi = eax; // 8458aa: mov esi, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8458ac: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 8458b1: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8458b4: test eax, eax
        if (fr === 0) { pc = 349; continue; } // 8458b6: je 0x8458db
        { pc = 347; continue; }
      case 347: // 8458b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8458b8, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8458b8: mov edx, dword ptr [ebp + 8]
        ecx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 8458bb: mov ecx, dword ptr [ebx + 0x53]
        fa = ecx; fb = m.s32((edx + 0x1a /*staff.nation*/) >>> 0); fk = 2; // 8458be: cmp ecx, dword ptr [edx + 0x1a]
        if (fa !== fb) { pc = 349; continue; } // 8458c1: jne 0x8458db
        { pc = 348; continue; }
      case 348: // 8458c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8458c3, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8458c3: movsx eax, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 8458c6: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8458ca: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.45; // 8458ce: fmul qword ptr [0x96f940]
        R.ftol(); eax = R.eax; edx = R.edx; // 8458d4: call 0x945640
        esi = eax; // 8458d9: mov esi, eax
        { pc = 349; continue; }
      case 349: // 8458db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8458db, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8458db: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8458dc: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 8458e1: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8458e4: test eax, eax
        if (fr !== 0) { pc = 356; continue; } // 8458e6: jne 0x845936
        { pc = 350; continue; }
      case 350: // 8458e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8458e8, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8458e8: mov ecx, dword ptr [ebp + 0xc]
        ebx = (ebx & -256) | (((m.u8((ecx + 0x64 /*club+0x64*/) >>> 0)) & 0xff) << 0); // 8458eb: mov bl, byte ptr [ecx + 0x64]
        fa = (ebx & 0xff); fb = 0x1; fk = 0; // 8458ee: cmp bl, 1
        if (fa === fb) { pc = 356; continue; } // 8458f1: je 0x845936
        { pc = 351; continue; }
      case 351: // 8458f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8458f3, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8458f3: mov edi, dword ptr [ebp + 8]
        ecx = 0; // 8458f6: xor ecx, ecx
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8458f8: movsx eax, si
        ecx = (ecx & -256) | (((m.u8((edi + 0x22) >>> 0)) & 0xff) << 0); // 8458fb: mov cl, byte ptr [edi + 0x22]
        ecx = (Math.imul(ecx, ecx)) | 0; // 8458fe: imul ecx, ecx
        ecx = ((ecx + 0x190) | 0) | 0; // 845901: add ecx, 0x190
        edx = (((ecx + ecx * 4) | 0)) | 0; // 845907: lea edx, [ecx + ecx*4]
        ecx = eax; // 84590a: mov ecx, eax
        ecx = ((ecx - edx) | 0) | 0; // 84590c: sub ecx, edx
        edx = eax >> 31; // 84590e: cdq
        eax = ((eax - edx) | 0) | 0; // 84590f: sub eax, edx
        eax = (eax >> 1) | 0; // 845911: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 845913: cmp eax, ecx
        esi = eax; // 845915: mov esi, eax
        if (fa < fb) { pc = 353; continue; } // 845917: jl 0x84591b
        { pc = 352; continue; }
      case 352: // 845919
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845919, R); }
        esi = ecx; // 845919: mov esi, ecx
        { pc = 353; continue; }
      case 353: // 84591b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84591b, R); }
        fa = (ebx & 0xff); fb = 0x3; fk = 0; // 84591b: cmp bl, 3
        if (fa !== fb) { pc = 357; continue; } // 84591e: jne 0x845939
        { pc = 354; continue; }
      case 354: // 845920
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845920, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845920: movsx eax, si
        esi = (((eax + -0x7d0) | 0)) | 0; // 845923: lea esi, [eax - 0x7d0]
        edx = eax >> 31; // 845929: cdq
        eax = ((eax - edx) | 0) | 0; // 84592a: sub eax, edx
        eax = (eax >> 1) | 0; // 84592c: sar eax, 1
        fa = eax; fb = esi; fk = 2; // 84592e: cmp eax, esi
        if (fa >= fb) { pc = 357; continue; } // 845930: jge 0x845939
        { pc = 355; continue; }
      case 355: // 845932
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845932, R); }
        esi = eax; // 845932: mov esi, eax
        { pc = 357; continue; } // 845934: jmp 0x845939
      case 356: // 845936
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845936, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 845936: mov edi, dword ptr [ebp + 8]
        { pc = 357; continue; }
      case 357: // 845939
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845939, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845939: movsx eax, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 84593c: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845940: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 845944: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 5000.0; // 84594a: fsub qword ptr [0x9688e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 845950: call 0x945640
        esi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 845955: mov esi, dword ptr [ebp + 0xc]
        ecx = eax; // 845958: mov ecx, eax
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, ecx); // 84595a: mov dword ptr [esp + 0x34], ecx
        eax = m.s32((esi + 0x53 /*club.nation*/) >>> 0); // 84595e: mov eax, dword ptr [esi + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 845961: test eax, eax
        if (fr === 0) { pc = 366; continue; } // 845963: je 0x845a18
        { pc = 358; continue; }
      case 358: // 845969
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845969, R); }
        ecx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 845969: movsx ecx, cx
        ecx = ((ecx + 0x1388) | 0) | 0; // 84596c: add ecx, 0x1388
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 845972: mov dword ptr [esp + 0x1c], ecx
        ecx = m.s32((edi + 0x61) >>> 0); // 845976: mov ecx, dword ptr [edi + 0x61]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845979: fild dword ptr [esp + 0x1c]
        fr = (ecx & ecx) | 0; fk = 10; // 84597d: test ecx, ecx
        R.fpush(R.st[0]); // 84597f: fld st(0)
        R.st[0] = R.st[0] * 6.666666666666667e-05; // 845981: fmul qword ptr [0x968d78]
        R.st[0] = R.st[0] * R.st[1]; // 845987: fmul st(1)
        R.m.wf64(((esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 845989: fstp qword ptr [esp + 0x4c]
        R.fpop(); // 84598d: fstp st(0)
        if (fr === 0) { pc = 360; continue; } // 84598f: je 0x8459b1
        { pc = 359; continue; }
      case 359: // 845991
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845991, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x77 /*nation.language*/) >>> 0)) & 0xff) << 0); // 845991: mov dl, byte ptr [eax + 0x77]
        ecx = m.s32(0xb74350); // 845994: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84599a: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84599c: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84599d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84599e: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c6830, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84599f: call 0x7c6830
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 8459a4: movsx eax, al
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 8459a7: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8459ab: fild dword ptr [esp + 0x1c]
        { pc = 361; continue; } // 8459af: jmp 0x8459b7
      case 360: // 8459b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8459b1, R); }
        R.fpush(10.0); // 8459b1: fld qword ptr [0x9688b0]
        { pc = 361; continue; }
      case 361: // 8459b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8459b7, R); }
        R.fpush(R.st[0]); // 8459b7: fld st(0)
        R.st[0] = R.st[0] * 0.1; // 8459b9: fmul qword ptr [0x967880]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 8459bf: fstp qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 200.0; // 8459c3: fmul qword ptr [0x96a648]
        R.st[0] = 12000.0 - R.st[0]; // 8459c9: fsubr qword ptr [0x96f938]
        R.st[0] = R.f64(((esp + 0x4c) | 0)) / R.st[0]; // 8459cf: fdivr qword ptr [esp + 0x4c]
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8459d3: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8459d7: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8459d9: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8459db: test ah, 0x41
        if (fr !== 0) { pc = 363; continue; } // 8459de: jne 0x8459e6
        { pc = 362; continue; }
      case 362: // 8459e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8459e0, R); }
        R.fpop(); // 8459e0: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8459e2: fld qword ptr [esp + 0x24]
        { pc = 363; continue; }
      case 363: // 8459e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8459e6, R); }
        R.st[0] = R.st[0] + 0.2; // 8459e6: fadd qword ptr [0x968918]
        ecx = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 8459ec: mov ecx, dword ptr [ebp + 0x18]
        fr = (ecx & ecx) | 0; fk = 10; // 8459ef: test ecx, ecx
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); // 8459f1: fst qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((esp + 0x14) | 0)); // 8459f5: fmul qword ptr [esp + 0x14]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 8459f9: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 367; continue; } // 8459fd: je 0x845a1c
        { pc = 364; continue; }
      case 364: // 8459ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8459ff, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8459ff: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.6); R.fpop(); // 845a03: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 845a09: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 845a0b: test ah, 1
        if (fr === 0) { pc = 367; continue; } // 845a0e: je 0x845a1c
        { pc = 365; continue; }
      case 365: // 845a10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a10, R); }
        m.w32((ecx) >>> 0, m.s32((ecx) >>> 0) | 0x10000); // 845a10: or dword ptr [ecx], 0x10000
        { pc = 367; continue; } // 845a16: jmp 0x845a1c
      case 366: // 845a18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a18, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845a18: fld qword ptr [esp + 0x14]
        { pc = 367; continue; }
      case 367: // 845a1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a1c, R); }
        ebx = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 845a1c: mov ebx, dword ptr [esp + 0x48]
        fr = (ebx & ebx) | 0; fk = 10; // 845a20: test ebx, ebx
        if (fr === 0) { pc = 371; continue; } // 845a22: je 0x845a53
        { pc = 368; continue; }
      case 368: // 845a24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a24, R); }
        eax = m.s32((esi + 0x53) >>> 0); // 845a24: mov eax, dword ptr [esi + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 845a27: test eax, eax
        if (fr === 0) { pc = 370; continue; } // 845a29: je 0x845a45
        { pc = 369; continue; }
      case 369: // 845a2b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a2b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 845a2b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 845a2d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 845a2e: push edi
        R.fpop(); // 845a2f: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845a31: call 0x53d980
        R.fpush(R.f64(((esp + 0x20) | 0))); // 845a36: fld qword ptr [esp + 0x20]
        esp = ((esp + 0xc) | 0) | 0; // 845a3a: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 845a3d: test eax, eax
        if (fr === 0) { pc = 392; break out; } // 845a3f: je 0x845b1d
        { pc = 370; continue; }
      case 370: // 845a45
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a45, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 845a45: mov ecx, dword ptr [ebx + 0x53]
        eax = m.s32((esi + 0x53) >>> 0); // 845a48: mov eax, dword ptr [esi + 0x53]
        fa = ecx; fb = eax; fk = 2; // 845a4b: cmp ecx, eax
        if (fa === fb) { pc = 392; break out; } // 845a4d: je 0x845b1d
        { pc = 371; continue; }
      case 371: // 845a53
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a53, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 845a53: mov al, byte ptr [ebp + 0x14]
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 845a56: cmp al, 5
        if (fa === fb) { pc = 384; break out; } // 845a58: je 0x845ae0
        { pc = 372; continue; }
      case 372: // 845a5e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a5e, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 845a5e: cmp al, 0xc
        if (fa === fb) { pc = 384; break out; } // 845a60: je 0x845ae0
        { pc = 373; continue; }
      case 373: // 845a62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a62, R); }
        eax = m.s32((esi + 0xcf) >>> 0); // 845a62: mov eax, dword ptr [esi + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 845a68: test eax, eax
        if (fr === 0) { pc = 384; break out; } // 845a6a: je 0x845ae0
        { pc = 374; continue; }
      case 374: // 845a6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a6c, R); }
        eax = m.s32((eax + 0x1a) >>> 0); // 845a6c: mov eax, dword ptr [eax + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 845a6f: test eax, eax
        if (fr === 0) { pc = 384; break out; } // 845a71: je 0x845ae0
        { pc = 375; continue; }
      case 375: // 845a73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a73, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 845a73: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 845a75: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 845a76: push edi
        R.fpop(); // 845a77: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845a79: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 845a7e: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 845a81: test eax, eax
        if (fr !== 0) { pc = 383; continue; } // 845a83: jne 0x845adc
        { pc = 376; continue; }
      case 376: // 845a85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a85, R); }
        edx = m.s32((esp + 0x5c /*loc294*/) >>> 0); // 845a85: mov edx, dword ptr [esp + 0x5c]
        eax = (((edx + -0x2) | 0)) | 0; // 845a89: lea eax, [edx - 2]
        fa = eax; fb = 0xd; fk = 2; // 845a8c: cmp eax, 0xd
        if ((fa >>> 0) > (fb >>> 0)) { pc = 382; continue; } // 845a8f: ja 0x845ad0
        { pc = 377; continue; }
      case 377: // 845a91
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845a91, R); }
        ecx = 0; // 845a91: xor ecx, ecx
        ecx = (ecx & -256) | (((ROT(RO_8468b8_1u, 0x8468b8, 1, ((eax + 0x8468b8) | 0))) & 0xff) << 0); // 845a93: mov cl, byte ptr [eax + 0x8468b8]
        pc = JT_845a99[ecx >>> 0]; if (!(pc >= 0) || PCH[pc] !== 2) break out; continue; // 845a99: jmp dword ptr [ecx*4 + 0x8468a4]
      case 378: // 845aa0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845aa0, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845aa0: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 845aa4: fmul qword ptr [0x969520]
        { pc = 391; break out; } // 845aaa: jmp 0x845b19
      case 379: // 845aac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845aac, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845aac: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 845ab0: fmul qword ptr [0x969040]
        { pc = 391; break out; } // 845ab6: jmp 0x845b19
      case 380: // 845ab8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ab8, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845ab8: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 845abc: fmul qword ptr [0x96a5d0]
        { pc = 391; break out; } // 845ac2: jmp 0x845b19
      case 381: // 845ac4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ac4, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845ac4: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 845ac8: fmul qword ptr [0x968968]
        { pc = 391; break out; } // 845ace: jmp 0x845b19
      case 382: // 845ad0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ad0, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845ad0: fld qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.01; // 845ad4: fmul qword ptr [0x967898]
        { pc = 391; break out; } // 845ada: jmp 0x845b19
      case 383: // 845adc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845adc, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 845adc: fld qword ptr [esp + 0x14]
        { pc = 384; break out; }
      default: throw new Error(`f_844780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_844780_3(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 384: // 845ae0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ae0, R); }
        edx = m.s32((esp + 0x5c /*loc294*/) >>> 0); // 845ae0: mov edx, dword ptr [esp + 0x5c]
        eax = (((edx + -0x2) | 0)) | 0; // 845ae4: lea eax, [edx - 2]
        fa = eax; fb = 0xd; fk = 2; // 845ae7: cmp eax, 0xd
        if ((fa >>> 0) > (fb >>> 0)) { pc = 390; continue; } // 845aea: ja 0x845b13
        { pc = 385; continue; }
      case 385: // 845aec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845aec, R); }
        pc = JT_845aec[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 3) break out; continue; // 845aec: jmp dword ptr [eax*4 + 0x8468c8]
      case 386: // 845af3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845af3, R); }
        R.st[0] = R.st[0] * 0.3; // 845af3: fmul qword ptr [0x968e80]
        { pc = 391; continue; } // 845af9: jmp 0x845b19
      case 387: // 845afb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845afb, R); }
        R.st[0] = R.st[0] * 0.25; // 845afb: fmul qword ptr [0x9689e0]
        { pc = 391; continue; } // 845b01: jmp 0x845b19
      case 388: // 845b03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b03, R); }
        R.st[0] = R.st[0] * 0.225; // 845b03: fmul qword ptr [0x96d6d8]
        { pc = 391; continue; } // 845b09: jmp 0x845b19
      case 389: // 845b0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b0b, R); }
        R.st[0] = R.st[0] * 0.2; // 845b0b: fmul qword ptr [0x968918]
        { pc = 391; continue; } // 845b11: jmp 0x845b19
      case 390: // 845b13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b13, R); }
        R.st[0] = R.st[0] * 0.001; // 845b13: fmul qword ptr [0x96a350]
        { pc = 391; continue; }
      case 391: // 845b19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b19, R); }
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845b19: fst qword ptr [esp + 0x14]
        { pc = 392; continue; }
      case 392: // 845b1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b1d, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 845b1d: test ebx, ebx
        if (fr !== 0) { pc = 394; continue; } // 845b1f: jne 0x845b30
        { pc = 393; continue; }
      case 393: // 845b21
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b21, R); }
        R.st[0] = R.st[0] * 2.5; // 845b21: fmul qword ptr [0x968e18]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 845b27: fst qword ptr [esp + 0x14]
        { pc = 403; continue; } // 845b2b: jmp 0x845bd8
      case 394: // 845b30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b30, R); }
        ecx = (ecx & -65536) | (((m.u16((edi + 0x40) >>> 0)) & 0xffff) << 0); // 845b30: mov cx, word ptr [edi + 0x40]
        eax = 0; // 845b34: xor eax, eax
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 845b36: mov ax, word ptr [0xae2c92]
        edx = (edx & -65536) | (((m.u16((edi + 0x3e) >>> 0)) & 0xffff) << 0); // 845b3c: mov dx, word ptr [edi + 0x3e]
        ecx = (ecx & 0xffff) | 0; // 845b40: and ecx, 0xffff
        eax = ((eax - ecx) | 0) | 0; // 845b46: sub eax, ecx
        esi = (((m.u8((edi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 845b48: movsx esi, byte ptr [edi + 0x59]
        ecx = (((eax + eax * 8) | 0)) | 0; // 845b4c: lea ecx, [eax + eax*8]
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 845b4f: movsx edx, dx
        eax = (((eax + ecx * 8) | 0)) | 0; // 845b52: lea eax, [eax + ecx*8]
        ecx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 845b55: movsx ecx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 845b5c: lea eax, [eax + eax*4]
        eax = ((eax - edx) | 0) | 0; // 845b5f: sub eax, edx
        eax = ((eax + ecx) | 0) | 0; // 845b61: add eax, ecx
        ecx = (((esi + 0x8) | 0)) | 0; // 845b63: lea ecx, [esi + 8]
        edx = ecx; // 845b66: mov edx, ecx
        edx = (edx << 4) | 0; // 845b68: shl edx, 4
        edx = ((edx - ecx) | 0) | 0; // 845b6b: sub edx, ecx
        fa = eax; fb = edx; fk = 2; // 845b6d: cmp eax, edx
        if (fa < fb) { pc = 592; break out; } // 845b6f: jl 0x8467ef
        { pc = 395; continue; }
      case 395: // 845b75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b75, R); }
        ecx = eax; // 845b75: mov ecx, eax
        ecx = (Math.imul(eax, ecx)) | 0; // 845b77: imul ecx, eax
        eax = 0x66666667; // 845b7a: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 845b7f: imul ecx
        edx = (edx >> 3) | 0; // 845b81: sar edx, 3
        eax = edx; // 845b84: mov eax, edx
        ecx = (((esi + 0x6) | 0)) | 0; // 845b86: lea ecx, [esi + 6]
        eax = ((eax >>> 31) | 0) | 0; // 845b89: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 845b8c: add edx, eax
        fa = ecx; fb = 0x1; fk = 2; // 845b8e: cmp ecx, 1
        eax = edx; // 845b91: mov eax, edx
        if (fa >= fb) { pc = 397; continue; } // 845b93: jge 0x845b9a
        { pc = 396; continue; }
      case 396: // 845b95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b95, R); }
        ecx = 0x1; // 845b95: mov ecx, 1
        { pc = 397; continue; }
      case 397: // 845b9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845b9a, R); }
        edx = eax >> 31; // 845b9a: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 845b9b: idiv ecx
        fr = (eax & eax) | 0; fk = 10; // 845b9d: test eax, eax
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, eax); // 845b9f: mov dword ptr [esp + 0x4c], eax
        if (((fr) | 0) < 0) { pc = 592; break out; } // 845ba3: jl 0x8467ef
        { pc = 398; continue; }
      case 398: // 845ba9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ba9, R); }
        fa = eax; fb = 0x190; fk = 2; // 845ba9: cmp eax, 0x190
        if (fa <= fb) { pc = 400; continue; } // 845bae: jle 0x845bba
        { pc = 399; continue; }
      case 399: // 845bb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845bb0, R); }
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, 0x190); // 845bb0: mov dword ptr [esp + 0x4c], 0x190
        { pc = 401; continue; } // 845bb8: jmp 0x845bc2
      case 400: // 845bba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845bba, R); }
        fr = (eax & eax) | 0; fk = 10; // 845bba: test eax, eax
        if (fr === 0) { pc = 592; break out; } // 845bbc: je 0x8467ef
        { pc = 401; continue; }
      case 401: // 845bc2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845bc2, R); }
        R.fpush(R.m.s32(((esp + 0x4c) | 0) >>> 0)); // 845bc2: fild dword ptr [esp + 0x4c]
        ebx = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 845bc6: mov ebx, dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.0025; // 845bca: fmul qword ptr [0x969028]
        R.m.wf64(((esp + 0x7c) | 0) >>> 0, R.st[0]); R.fpop(); // 845bd0: fstp qword ptr [esp + 0x7c]
        { pc = 402; continue; }
      case 402: // 845bd4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845bd4, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 845bd4: test ebx, ebx
        if (fr !== 0) { pc = 407; continue; } // 845bd6: jne 0x845c35
        { pc = 403; continue; }
      case 403: // 845bd8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845bd8, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 845bd8: mov ecx, dword ptr [ebp + 8]
        edx = m.s32((ecx + 0x1a /*staff.nation*/) >>> 0); // 845bdb: mov edx, dword ptr [ecx + 0x1a]
        eax = (eax & -256) | (((m.u8((edx + 0x7e /*nation.b7e*/) >>> 0)) & 0xff) << 0); // 845bde: mov al, byte ptr [edx + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 845be1: cmp al, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 405; continue; } // 845be3: jl 0x845be9
        { pc = 404; continue; }
      case 404: // 845be5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845be5, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 845be5: cmp al, 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 406; continue; } // 845be7: jle 0x845beb
        { pc = 405; continue; }
      case 405: // 845be9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845be9, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 845be9: mov al, 3
        { pc = 406; continue; }
      case 406: // 845beb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845beb, R); }
        { const p = ((eax << 24) >> 24) * (((eax & 0xff)) << 24 >> 24); eax = (eax & -65536) | (p & 0xffff); } // 845beb: imul al
        m.w8((esp + 0x46 /*loc2aa*/) >>> 0, (eax & 0xff)); // 845bed: mov byte ptr [esp + 0x46], al
        eax = m.s32((ecx + 0x69 /*staff.nonPlayer*/) >>> 0); // 845bf1: mov eax, dword ptr [ecx + 0x69]
        ecx = (((m.u16((eax + 0xc /*nonplayer+0xc*/) >>> 0)) << 16 >> 16)) | 0; // 845bf4: movsx ecx, word ptr [eax + 0xc]
        edx = (((m.u16((eax + 0xa /*nonplayer+0xa*/) >>> 0)) << 16 >> 16)) | 0; // 845bf8: movsx edx, word ptr [eax + 0xa]
        eax = (((m.u16((eax + 0x8 /*nonplayer+0x8*/) >>> 0)) << 16 >> 16)) | 0; // 845bfc: movsx eax, word ptr [eax + 8]
        ecx = ((ecx + edx) | 0) | 0; // 845c00: add ecx, edx
        ecx = ((ecx + eax) | 0) | 0; // 845c02: add ecx, eax
        eax = 0x55555556; // 845c04: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 845c09: imul ecx
        ecx = edx; // 845c0b: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 845c0d: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 845c10: add edx, ecx
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 845c12: movsx edx, dx
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845c15: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845c19: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 845c1d: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 5000.0; // 845c23: fsub qword ptr [0x9688e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 845c29: call 0x945640
        esi = eax; // 845c2e: mov esi, eax
        { pc = 481; break out; } // 845c30: jmp 0x8461d4
      case 407: // 845c35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c35, R); }
        edi = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 845c35: mov edi, dword ptr [esp + 0x48]
        R.fpop(); // 845c39: fstp st(0)
        eax = m.s32((edi + 0x53) >>> 0); // 845c3b: mov eax, dword ptr [edi + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 845c3e: test eax, eax
        if (fr === 0) { pc = 410; continue; } // 845c40: je 0x845c4d
        { pc = 408; continue; }
      case 408: // 845c42
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c42, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x7e) >>> 0)) & 0xff) << 0); // 845c42: mov al, byte ptr [eax + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 845c45: cmp al, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 410; continue; } // 845c47: jl 0x845c4d
        { pc = 409; continue; }
      case 409: // 845c49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c49, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 845c49: cmp al, 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 411; continue; } // 845c4b: jle 0x845c4f
        { pc = 410; continue; }
      case 410: // 845c4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c4d, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 845c4d: mov al, 3
        { pc = 411; continue; }
      case 411: // 845c4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c4f, R); }
        { const p = ((eax << 24) >> 24) * (((eax & 0xff)) << 24 >> 24); eax = (eax & -65536) | (p & 0xffff); } // 845c4f: imul al
        m.w8((esp + 0x46 /*loc2aa*/) >>> 0, (eax & 0xff)); // 845c51: mov byte ptr [esp + 0x46], al
        eax = m.s32((edi + 0x69) >>> 0); // 845c55: mov eax, dword ptr [edi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 845c58: test eax, eax
        if (fr === 0) { pc = 417; continue; } // 845c5a: je 0x845cc7
        { pc = 412; continue; }
      case 412: // 845c5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c5c, R); }
        eax = m.s32((eax + 0x38) >>> 0); // 845c5c: mov eax, dword ptr [eax + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 845c5f: test eax, eax
        if (fr === 0) { pc = 417; continue; } // 845c61: je 0x845cc7
        { pc = 413; continue; }
      case 413: // 845c63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c63, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x33) >>> 0)) & 0xff) << 0); // 845c63: mov al, byte ptr [eax + 0x33]
        ebx = (ebx & -65536) | (((m.u16((edi + 0x80) >>> 0)) & 0xffff) << 0); // 845c66: mov bx, word ptr [edi + 0x80]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 845c6d: test al, al
        m.w32((esp + 0x5c /*loc294*/) >>> 0, ebx); // 845c6f: mov dword ptr [esp + 0x5c], ebx
        esi = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 845c73: movsx esi, bx
        if (fr !== 0) { pc = 415; continue; } // 845c76: jne 0x845c81
        { pc = 414; continue; }
      case 414: // 845c78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c78, R); }
        eax = esi; // 845c78: mov eax, esi
        edx = eax >> 31; // 845c7a: cdq
        eax = ((eax - edx) | 0) | 0; // 845c7b: sub eax, edx
        eax = (eax >> 1) | 0; // 845c7d: sar eax, 1
        { pc = 419; continue; } // 845c7f: jmp 0x845ce8
      case 415: // 845c81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845c81, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 845c81: movsx ecx, al
        ecx = (Math.imul(esi, ecx)) | 0; // 845c84: imul ecx, esi
        eax = -2004318071; // 845c87: mov eax, 0x88888889
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, esi); // 845c8c: mov dword ptr [esp + 0x30], esi
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 845c90: imul ecx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 845c92: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.2857142857142857; // 845c96: fmul qword ptr [0x96d5e0]
        edx = ((edx + ecx) | 0) | 0; // 845c9c: add edx, ecx
        edx = (edx >> 3) | 0; // 845c9e: sar edx, 3
        eax = edx; // 845ca1: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 845ca3: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 845ca6: add edx, eax
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, edx); // 845ca8: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845cac: fild dword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 845cb0: fstp qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((esp + 0x24) | 0))); // 845cb4: fcom qword ptr [esp + 0x24]
        eax = (eax & -65536) | R.sw(); // 845cb8: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 845cba: test ah, 0x41
        if (fr === 0) { pc = 418; continue; } // 845cbd: je 0x845ce3
        { pc = 416; continue; }
      case 416: // 845cbf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845cbf, R); }
        R.fpop(); // 845cbf: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 845cc1: fld qword ptr [esp + 0x24]
        { pc = 418; continue; } // 845cc5: jmp 0x845ce3
      case 417: // 845cc7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845cc7, R); }
        ebx = (ebx & -65536) | (((m.u16((edi + 0x80) >>> 0)) & 0xffff) << 0); // 845cc7: mov bx, word ptr [edi + 0x80]
        esi = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 845cce: movsx esi, bx
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, esi); // 845cd1: mov dword ptr [esp + 0x30], esi
        m.w32((esp + 0x5c /*loc294*/) >>> 0, ebx); // 845cd5: mov dword ptr [esp + 0x5c], ebx
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 845cd9: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.2857142857142857; // 845cdd: fmul qword ptr [0x96d5e0]
        { pc = 418; continue; }
      case 418: // 845ce3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ce3, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 845ce3: call 0x945640
        { pc = 419; continue; }
      case 419: // 845ce8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ce8, R); }
        m.w32((esp + 0x4c /*loc2a4*/) >>> 0, eax); // 845ce8: mov dword ptr [esp + 0x4c], eax
        eax = m.s32((edi + 0x57) >>> 0); // 845cec: mov eax, dword ptr [edi + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 845cef: test eax, eax
        if (fr === 0) { pc = 428; continue; } // 845cf1: je 0x845d58
        { pc = 420; continue; }
      case 420: // 845cf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845cf3, R); }
        fa = (ebx & 0xffff); fb = 0x1d4c; fk = 1; // 845cf3: cmp bx, 0x1d4c
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 425; continue; } // 845cf8: jl 0x845d23
        { pc = 421; continue; }
      case 421: // 845cfa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845cfa, R); }
        fa = m.s32((edi + 0x73) >>> 0); fb = 0x88b8; fk = 2; // 845cfa: cmp dword ptr [edi + 0x73], 0x88b8
        if (fa <= fb) { pc = 425; continue; } // 845d01: jle 0x845d23
        { pc = 422; continue; }
      case 422: // 845d03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d03, R); }
        eax = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 845d03: movsx eax, word ptr [eax + 0x69]
        eax = (((eax + eax * 4) | 0)) | 0; // 845d07: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845d0a: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845d0d: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 845d10: shl eax, 2
        fa = eax; fb = esi; fk = 2; // 845d13: cmp eax, esi
        if (fa <= fb) { pc = 424; continue; } // 845d15: jle 0x845d1d
        { pc = 423; continue; }
      case 423: // 845d17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d17, R); }
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, eax); // 845d17: mov dword ptr [esp + 0x30], eax
        { pc = 429; continue; } // 845d1b: jmp 0x845d5c
      case 424: // 845d1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d1d, R); }
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, esi); // 845d1d: mov dword ptr [esp + 0x30], esi
        { pc = 429; continue; } // 845d21: jmp 0x845d5c
      case 425: // 845d23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d23, R); }
        ecx = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 845d23: movsx ecx, word ptr [eax + 0x69]
        eax = esi; // 845d27: mov eax, esi
        edx = eax >> 31; // 845d29: cdq
        eax = ((eax - edx) | 0) | 0; // 845d2a: sub eax, edx
        edx = eax; // 845d2c: mov edx, eax
        eax = (((ecx + ecx * 4) | 0)) | 0; // 845d2e: lea eax, [ecx + ecx*4]
        edx = (edx >> 1) | 0; // 845d31: sar edx, 1
        eax = (((eax + eax * 4) | 0)) | 0; // 845d33: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845d36: lea eax, [eax + eax*4]
        edx = (((edx + eax * 2) | 0)) | 0; // 845d39: lea edx, [edx + eax*2]
        eax = (((ecx + ecx * 4) | 0)) | 0; // 845d3c: lea eax, [ecx + ecx*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845d3f: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 845d42: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 845d45: shl eax, 2
        fa = eax; fb = edx; fk = 2; // 845d48: cmp eax, edx
        if (fa <= fb) { pc = 427; continue; } // 845d4a: jle 0x845d52
        { pc = 426; continue; }
      case 426: // 845d4c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d4c, R); }
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, eax); // 845d4c: mov dword ptr [esp + 0x30], eax
        { pc = 429; continue; } // 845d50: jmp 0x845d5c
      case 427: // 845d52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d52, R); }
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, edx); // 845d52: mov dword ptr [esp + 0x30], edx
        { pc = 429; continue; } // 845d56: jmp 0x845d5c
      case 428: // 845d58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d58, R); }
        m.w32((esp + 0x30 /*loc2c0*/) >>> 0, ebx); // 845d58: mov dword ptr [esp + 0x30], ebx
        { pc = 429; continue; }
      case 429: // 845d5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d5c, R); }
        eax = m.s32((edi + 0x1db) >>> 0); // 845d5c: mov eax, dword ptr [edi + 0x1db]
        fa = eax; fb = -1; fk = 2; // 845d62: cmp eax, -1
        if (fa <= fb) { pc = 432; continue; } // 845d65: jle 0x845d76
        { pc = 430; continue; }
      case 430: // 845d67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d67, R); }
        fa = eax; fb = m.s32(0x9cf6f8); fk = 2; // 845d67: cmp eax, dword ptr [0x9cf6f8]
        if (fa !== fb) { pc = 433; continue; } // 845d6d: jne 0x845d89
        { pc = 431; continue; }
      case 431: // 845d6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d6f, R); }
        fa = (ebx & 0xffff); fb = 0x1388; fk = 1; // 845d6f: cmp bx, 0x1388
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 433; continue; } // 845d74: jl 0x845d89
        { pc = 432; continue; }
      case 432: // 845d76
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d76, R); }
        eax = m.s32((edi) >>> 0); // 845d76: mov eax, dword ptr [edi]
        edx = m.s32(0xae2d14); // 845d78: mov edx, dword ptr [0xae2d14]
        ecx = (((eax + eax * 2) | 0)) | 0; // 845d7e: lea ecx, [eax + eax*2]
        eax = m.s32((edx + ecx * 2) >>> 0); // 845d81: mov eax, dword ptr [edx + ecx*2]
        fa = eax; fb = -1; fk = 2; // 845d84: cmp eax, -1
        if (fa <= fb) { pc = 435; continue; } // 845d87: jle 0x845db2
        { pc = 433; continue; }
      case 433: // 845d89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845d89, R); }
        ecx = (((eax + eax * 2) | 0)) | 0; // 845d89: lea ecx, [eax + eax*2]
        ecx = (((ecx + ecx * 8) | 0)) | 0; // 845d8c: lea ecx, [ecx + ecx*8]
        ecx = (ecx << 2) | 0; // 845d8f: shl ecx, 2
        ecx = ((ecx - eax) | 0) | 0; // 845d92: sub ecx, eax
        eax = m.s32(0xae23d0); // 845d94: mov eax, dword ptr [0xae23d0]
        ecx = ((ecx + eax) | 0) | 0; // 845d99: add ecx, eax
        fr = (ecx & ecx) | 0; fk = 10; // 845d9b: test ecx, ecx
        m.w32((esp + 0x70 /*loc280*/) >>> 0, ecx); // 845d9d: mov dword ptr [esp + 0x70], ecx
        if (fr === 0) { pc = 435; continue; } // 845da1: je 0x845db2
        { pc = 434; continue; }
      case 434: // 845da3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845da3, R); }
        ecx = (ecx & -65536) | (((m.u16((ecx + 0x69) >>> 0)) & 0xffff) << 0); // 845da3: mov cx, word ptr [ecx + 0x69]
        ecx = (ecx & -65536) | (((Math.imul((((ecx & 0xffff)) << 16 >> 16), 0x258) & 0xffff) & 0xffff) << 0); // 845da7: imul cx, cx, 0x258
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, ecx); // 845dac: mov dword ptr [esp + 0x1c], ecx
        { pc = 438; continue; } // 845db0: jmp 0x845de3
      case 435: // 845db2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845db2, R); }
        eax = (((m.u16((esp + 0x30 /*loc2c0*/) >>> 0)) << 16 >> 16)) | 0; // 845db2: movsx eax, word ptr [esp + 0x30]
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 845db7: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 845dbb: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.8; // 845dbf: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], 7000.0); // 845dc5: fcom qword ptr [0x96d470]
        eax = (eax & -65536) | R.sw(); // 845dcb: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 845dcd: test ah, 1
        if (fr !== 0) { pc = 437; continue; } // 845dd0: jne 0x845dda
        { pc = 436; continue; }
      case 436: // 845dd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845dd2, R); }
        R.fpop(); // 845dd2: fstp st(0)
        R.fpush(7000.0); // 845dd4: fld qword ptr [0x96d470]
        { pc = 437; continue; }
      case 437: // 845dda
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845dda, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 845dda: call 0x945640
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, eax); // 845ddf: mov dword ptr [esp + 0x1c], eax
        { pc = 438; continue; }
      case 438: // 845de3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845de3, R); }
        eax = m.s32((edi + 0xcf) >>> 0); // 845de3: mov eax, dword ptr [edi + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 845de9: test eax, eax
        if (fr !== 0) { pc = 440; continue; } // 845deb: jne 0x845e05
        { pc = 439; continue; }
      case 439: // 845ded
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ded, R); }
        ecx = (((m.u16((esp + 0x30 /*loc2c0*/) >>> 0)) << 16 >> 16)) | 0; // 845ded: movsx ecx, word ptr [esp + 0x30]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 845df2: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845df6: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.75; // 845dfa: fmul qword ptr [0x969040]
        { pc = 449; continue; } // 845e00: jmp 0x845f1b
      case 440: // 845e05
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845e05, R); }
        eax = m.s32((eax + 0x69) >>> 0); // 845e05: mov eax, dword ptr [eax + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 845e08: test eax, eax
        if (fr !== 0) { pc = 442; continue; } // 845e0a: jne 0x845e24
        { pc = 441; continue; }
      case 441: // 845e0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845e0c, R); }
        edx = (((m.u16((esp + 0x30 /*loc2c0*/) >>> 0)) << 16 >> 16)) | 0; // 845e0c: movsx edx, word ptr [esp + 0x30]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 845e11: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845e15: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.75; // 845e19: fmul qword ptr [0x969040]
        { pc = 449; continue; } // 845e1f: jmp 0x845f1b
      case 442: // 845e24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845e24, R); }
        ecx = m.s32(0xb67a44); // 845e24: mov ecx, dword ptr [0xb67a44]
        ebx = (ebx & -65536) | (((m.u16((eax + 0xa) >>> 0)) & 0xffff) << 0); // 845e2a: mov bx, word ptr [eax + 0xa]
        fr = (ecx & ecx) | 0; fk = 10; // 845e2e: test ecx, ecx
        if (fr === 0) { pc = 450; continue; } // 845e30: je 0x845f22
        { pc = 443; continue; }
      case 443: // 845e36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845e36, R); }
        fa = m.u8((ebp + 0x14 /*arg3*/) >>> 0); fb = 0x5; fk = 0; // 845e36: cmp byte ptr [ebp + 0x14], 5
        if (fa === fb) { pc = 450; continue; } // 845e3a: je 0x845f22
        { pc = 444; continue; }
      case 444: // 845e40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845e40, R); }
        eax = m.s32((edi) >>> 0); // 845e40: mov eax, dword ptr [edi]
        ecx = m.s32((ecx) >>> 0); // 845e42: mov ecx, dword ptr [ecx]
        edx = (((eax + eax * 8) | 0)) | 0; // 845e44: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 845e47: lea eax, [eax + edx*8]
        eax = ((eax + ecx) | 0) | 0; // 845e4a: add eax, ecx
        ecx = (ecx & -65536) | (((m.u16((eax + 0x6) >>> 0)) & 0xffff) << 0); // 845e4c: mov cx, word ptr [eax + 6]
        eax = (eax & -65536) | (((m.u16((eax + 0x8) >>> 0)) & 0xffff) << 0); // 845e50: mov ax, word ptr [eax + 8]
        edx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 845e54: movsx edx, cx
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 845e57: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845e5b: fild dword ptr [esp + 0x24]
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 845e5f: movsx eax, ax
        R.st[0] = R.st[0] * 0.67; // 845e62: fmul qword ptr [0x968f80]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 845e68: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845e6c: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.33; // 845e70: fmul qword ptr [0x968f78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 845e76: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 845e78: call 0x945640
        fa = (eax & 0xffff); fb = 0x1388; fk = 1; // 845e7d: cmp ax, 0x1388
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 447; continue; } // 845e81: jge 0x845ed0
        { pc = 445; continue; }
      case 445: // 845e83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845e83, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 845e83: movsx ecx, ax
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 845e86: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845e8a: fild dword ptr [esp + 0x24]
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 845e8e: movsx edx, bx
        R.st[0] = R.st[0] * 0.0008; // 845e91: fmul qword ptr [0x96a618]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 845e97: mov dword ptr [esp + 0x24], edx
        R.st[0] = 5.0 - R.st[0]; // 845e9b: fsubr qword ptr [0x9688a0]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845ea1: fild dword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 845ea5: fld st(0)
        R.st[0] = R.st[0] / R.st[2]; // 845ea7: fdiv st(2)
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 845ea9: fstp qword ptr [esp + 0x24]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 845ead: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 845eaf: fmul qword ptr [0x968908]
        R.st[0] = R.st[1] - R.st[0]; // 845eb5: fsubr st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 845eb7: fxch st(1)
        R.fpop(); // 845eb9: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 845ebb: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 845ebf: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 845ec1: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 845ec3: test ah, 0x41
        if (fr !== 0) { pc = 449; continue; } // 845ec6: jne 0x845f1b
        { pc = 446; continue; }
      case 446: // 845ec8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ec8, R); }
        R.fpop(); // 845ec8: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 845eca: fld qword ptr [esp + 0x24]
        { pc = 449; continue; } // 845ece: jmp 0x845f1b
      case 447: // 845ed0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ed0, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 845ed0: movsx eax, ax
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 845ed3: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845ed7: fild dword ptr [esp + 0x24]
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 845edb: movsx ecx, bx
        R.st[0] = R.st[0] * 0.0001; // 845ede: fmul qword ptr [0x96a5c0]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 845ee4: mov dword ptr [esp + 0x24], ecx
        R.st[0] = R.st[0] + 0.5; // 845ee8: fadd qword ptr [0x968968]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845eee: fild dword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 845ef2: fld st(0)
        R.st[0] = R.st[0] * R.st[2]; // 845ef4: fmul st(2)
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 845ef6: fstp qword ptr [esp + 0x24]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 845efa: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 845efc: fmul qword ptr [0x968908]
        R.st[0] = R.st[0] + R.st[1]; // 845f02: fadd st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 845f04: fxch st(1)
        R.fpop(); // 845f06: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 845f08: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 845f0c: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 845f0e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 845f10: test ah, 1
        if (fr === 0) { pc = 449; continue; } // 845f13: je 0x845f1b
        { pc = 448; continue; }
      case 448: // 845f15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f15, R); }
        R.fpop(); // 845f15: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 845f17: fld qword ptr [esp + 0x24]
        { pc = 449; continue; }
      case 449: // 845f1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f1b, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 845f1b: call 0x945640
        ebx = eax; // 845f20: mov ebx, eax
        { pc = 450; continue; }
      case 450: // 845f22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f22, R); }
        esi = m.s32((esp + 0x5c /*loc294*/) >>> 0); // 845f22: mov esi, dword ptr [esp + 0x5c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 845f26: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845f27: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 845f2c: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 845f2f: test eax, eax
        if (fr !== 0) { pc = 461; continue; } // 845f31: jne 0x845fdb
        { pc = 451; continue; }
      case 451: // 845f37
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f37, R); }
        ecx = m.s32(0xae2a38); // 845f37: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 845f3d: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845f3e: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 845f43: test eax, eax
        if (fr === 0) { pc = 461; continue; } // 845f45: je 0x845fdb
        { pc = 452; continue; }
      case 452: // 845f4b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f4b, R); }
        ecx = eax; // 845f4b: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5986b0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845f4d: call 0x5986b0
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 845f52: movsx eax, al
        eax = ((eax + 0x2) | 0) | 0; // 845f55: add eax, 2
        fa = eax; fb = 0x4; fk = 2; // 845f58: cmp eax, 4
        if ((fa >>> 0) > (fb >>> 0)) { pc = 461; continue; } // 845f5b: ja 0x845fdb
        { pc = 453; continue; }
      case 453: // 845f5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f5d, R); }
        pc = JT_845f5d[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 3) break out; continue; // 845f5d: jmp dword ptr [eax*4 + 0x846900]
      case 454: // 845f64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f64, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845f64: movsx edx, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 845f67: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845f6b: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 845f6f: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 845f75: call 0x945640
        esi = eax; // 845f7a: mov esi, eax
        fa = (esi & 0xffff); fb = 0x1676; fk = 1; // 845f7c: cmp si, 0x1676
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 461; continue; } // 845f81: jge 0x845fdb
        { pc = 455; continue; }
      case 455: // 845f83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f83, R); }
        esi = 0x1676; // 845f83: mov esi, 0x1676
        { pc = 461; continue; } // 845f88: jmp 0x845fdb
      case 456: // 845f8a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845f8a, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845f8a: movsx eax, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 845f8d: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845f91: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.25; // 845f95: fmul qword ptr [0x968928]
        R.ftol(); eax = R.eax; edx = R.edx; // 845f9b: call 0x945640
        esi = eax; // 845fa0: mov esi, eax
        fa = (esi & 0xffff); fb = 0x128e; fk = 1; // 845fa2: cmp si, 0x128e
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 461; continue; } // 845fa7: jge 0x845fdb
        { pc = 457; continue; }
      case 457: // 845fa9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845fa9, R); }
        esi = 0x128e; // 845fa9: mov esi, 0x128e
        { pc = 461; continue; } // 845fae: jmp 0x845fdb
      case 458: // 845fb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845fb0, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845fb0: movsx ecx, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 845fb3: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845fb7: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.9; // 845fbb: fmul qword ptr [0x9689d8]
        { pc = 460; continue; } // 845fc1: jmp 0x845fd4
      case 459: // 845fc3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845fc3, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845fc3: movsx edx, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 845fc6: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845fca: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.75; // 845fce: fmul qword ptr [0x969040]
        { pc = 460; continue; }
      case 460: // 845fd4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845fd4, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 845fd4: call 0x945640
        esi = eax; // 845fd9: mov esi, eax
        { pc = 461; continue; }
      case 461: // 845fdb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845fdb, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 845fdb: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845fdc: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 845fe1: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 845fe4: test eax, eax
        if (fr === 0) { pc = 464; continue; } // 845fe6: je 0x846008
        { pc = 462; continue; }
      case 462: // 845fe8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845fe8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 845fe8: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5409b0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 845fe9: call 0x5409b0
        esp = ((esp + 0x4) | 0) | 0; // 845fee: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 845ff1: test eax, eax
        if (fr !== 0) { pc = 464; continue; } // 845ff3: jne 0x846008
        { pc = 463; continue; }
      case 463: // 845ff5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x845ff5, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 845ff5: movsx eax, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 845ff8: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 845ffc: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.35; // 846000: fmul qword ptr [0x969588]
        { pc = 465; continue; } // 846006: jmp 0x846040
      case 464: // 846008
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846008, R); }
        eax = m.s32((edi) >>> 0); // 846008: mov eax, dword ptr [edi]
        edx = m.s32((esp + 0x90 /*loc260*/) >>> 0); // 84600a: mov edx, dword ptr [esp + 0x90]
        ecx = (((eax + eax * 8) | 0)) | 0; // 846011: lea ecx, [eax + eax*8]
        eax = m.s32((edx + 0xdc) >>> 0); // 846014: mov eax, dword ptr [edx + 0xdc]
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84601a: movsx edx, si
        ecx = (((m.u16((ecx + eax + 0x5) >>> 0)) << 16 >> 16)) | 0; // 84601d: movsx ecx, word ptr [ecx + eax + 5]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 846022: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846026: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 84602a: mov dword ptr [esp + 0x24], edx
        R.st[0] = R.st[0] * 0.4; // 84602e: fmul qword ptr [0x968e00]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846034: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.6; // 846038: fmul qword ptr [0x968e48]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84603e: faddp st(1)
        { pc = 465; continue; }
      case 465: // 846040
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846040, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 846040: call 0x945640
        ecx = (((m.u16((esp + 0x1c /*loc2d4*/) >>> 0)) << 16 >> 16)) | 0; // 846045: movsx ecx, word ptr [esp + 0x1c]
        edx = (((m.u16((esp + 0x30 /*loc2c0*/) >>> 0)) << 16 >> 16)) | 0; // 84604a: movsx edx, word ptr [esp + 0x30]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 84604f: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846053: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 846057: mov dword ptr [esp + 0x24], edx
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 84605b: movsx ecx, bx
        R.st[0] = R.st[0] * R.f32(((esp + 0x60) | 0)); // 84605e: fmul dword ptr [esp + 0x60]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846062: fild dword ptr [esp + 0x24]
        edx = (((m.u16((esp + 0x4c /*loc2a4*/) >>> 0)) << 16 >> 16)) | 0; // 846066: movsx edx, word ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.f32(((esp + 0x84) | 0)); // 84606b: fmul dword ptr [esp + 0x84]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 846072: mov dword ptr [esp + 0x24], ecx
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 846076: movsx eax, ax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 846079: faddp st(1)
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84607b: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, edx); // 84607f: mov dword ptr [esp + 0x24], edx
        R.st[0] = R.st[0] * R.f32(((esp + 0x74) | 0)); // 846083: fmul dword ptr [esp + 0x74]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 846087: faddp st(1)
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846089: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 84608d: mov dword ptr [esp + 0x24], eax
        R.st[0] = R.st[0] * R.f32(((esp + 0x88) | 0)); // 846091: fmul dword ptr [esp + 0x88]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 846098: faddp st(1)
        R.st[0] = R.st[0] + R.m.s32(((esp + 0x24) | 0) >>> 0); // 84609a: fiadd dword ptr [esp + 0x24]
        R.st[0] = R.st[0] / R.f32(((esp + 0x8c) | 0)); // 84609e: fdiv dword ptr [esp + 0x8c]
        R.ftol(); eax = R.eax; edx = R.edx; // 8460a5: call 0x945640
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8460aa: push edi
        esi = eax; // 8460ab: mov esi, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8460ad: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 8460b2: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8460b5: test eax, eax
        if (fr !== 0) { pc = 472; continue; } // 8460b7: jne 0x846106
        { pc = 466; continue; }
      case 466: // 8460b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8460b9, R); }
        ecx = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 8460b9: mov ecx, dword ptr [esp + 0x48]
        ebx = (ebx & -256) | (((m.u8((ecx + 0x64) >>> 0)) & 0xff) << 0); // 8460bd: mov bl, byte ptr [ecx + 0x64]
        fa = (ebx & 0xff); fb = 0x1; fk = 0; // 8460c0: cmp bl, 1
        if (fa === fb) { pc = 472; continue; } // 8460c3: je 0x846106
        { pc = 467; continue; }
      case 467: // 8460c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8460c5, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8460c5: mov edx, dword ptr [ebp + 8]
        ecx = 0; // 8460c8: xor ecx, ecx
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8460ca: movsx eax, si
        ecx = (ecx & -256) | (((m.u8((edx + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 8460cd: mov cl, byte ptr [edx + 0x22]
        ecx = (Math.imul(ecx, ecx)) | 0; // 8460d0: imul ecx, ecx
        ecx = ((ecx + 0x190) | 0) | 0; // 8460d3: add ecx, 0x190
        edx = (((ecx + ecx * 4) | 0)) | 0; // 8460d9: lea edx, [ecx + ecx*4]
        ecx = eax; // 8460dc: mov ecx, eax
        ecx = ((ecx - edx) | 0) | 0; // 8460de: sub ecx, edx
        edx = eax >> 31; // 8460e0: cdq
        eax = ((eax - edx) | 0) | 0; // 8460e1: sub eax, edx
        eax = (eax >> 1) | 0; // 8460e3: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 8460e5: cmp eax, ecx
        esi = eax; // 8460e7: mov esi, eax
        if (fa < fb) { pc = 469; continue; } // 8460e9: jl 0x8460ed
        { pc = 468; continue; }
      case 468: // 8460eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8460eb, R); }
        esi = ecx; // 8460eb: mov esi, ecx
        { pc = 469; continue; }
      case 469: // 8460ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8460ed, R); }
        fa = (ebx & 0xff); fb = 0x3; fk = 0; // 8460ed: cmp bl, 3
        if (fa !== fb) { pc = 472; continue; } // 8460f0: jne 0x846106
        { pc = 470; continue; }
      case 470: // 8460f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8460f2, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8460f2: movsx eax, si
        esi = (((eax + -0x7d0) | 0)) | 0; // 8460f5: lea esi, [eax - 0x7d0]
        edx = eax >> 31; // 8460fb: cdq
        eax = ((eax - edx) | 0) | 0; // 8460fc: sub eax, edx
        eax = (eax >> 1) | 0; // 8460fe: sar eax, 1
        fa = eax; fb = esi; fk = 2; // 846100: cmp eax, esi
        if (fa >= fb) { pc = 472; continue; } // 846102: jge 0x846106
        { pc = 471; continue; }
      case 471: // 846104
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846104, R); }
        esi = eax; // 846104: mov esi, eax
        { pc = 472; continue; }
      case 472: // 846106
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846106, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 846106: movsx eax, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 846109: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84610d: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 846111: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 5000.0; // 846117: fsub qword ptr [0x9688e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 84611d: call 0x945640
        ecx = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 846122: mov ecx, dword ptr [esp + 0x48]
        esi = eax; // 846126: mov esi, eax
        eax = m.s32((ecx + 0x53) >>> 0); // 846128: mov eax, dword ptr [ecx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 84612b: test eax, eax
        if (fr === 0) { pc = 480; break out; } // 84612d: je 0x8461d0
        { pc = 473; continue; }
      case 473: // 846133
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846133, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846133: mov edi, dword ptr [ebp + 0xc]
        edx = ecx; // 846136: mov edx, ecx
        fa = edi; fb = edx; fk = 2; // 846138: cmp edi, edx
        if (fa === fb) { pc = 570; break out; } // 84613a: je 0x84662a
        { pc = 474; continue; }
      case 474: // 846140
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846140, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 846140: movsx ecx, si
        ecx = ((ecx + 0x1388) | 0) | 0; // 846143: add ecx, 0x1388
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 846149: mov dword ptr [esp + 0x24], ecx
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84614d: mov ecx, dword ptr [ebp + 8]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846150: fild dword ptr [esp + 0x24]
        ebx = m.s32((ecx + 0x61 /*staff.player*/) >>> 0); // 846154: mov ebx, dword ptr [ecx + 0x61]
        fr = (ebx & ebx) | 0; fk = 10; // 846157: test ebx, ebx
        R.fpush(R.st[0]); // 846159: fld st(0)
        R.st[0] = R.st[0] * 6.666666666666667e-05; // 84615b: fmul qword ptr [0x968d78]
        R.st[0] = R.st[0] * R.st[1]; // 846161: fmul st(1)
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 846163: fstp qword ptr [esp + 0x1c]
        R.fpop(); // 846167: fstp st(0)
        if (fr === 0) { pc = 476; break out; } // 846169: je 0x84618b
        { pc = 475; break out; }
      default: throw new Error(`f_844780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_844780_4(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 475: // 84616b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84616b, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x77) >>> 0)) & 0xff) << 0); // 84616b: mov al, byte ptr [eax + 0x77]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84616e: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 846170: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 846171: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 846172: push ecx
        ecx = m.s32(0xb74350); // 846173: mov ecx, dword ptr [0xb74350]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c6830, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846179: call 0x7c6830
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 84617e: movsx ecx, al
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, ecx); // 846181: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846185: fild dword ptr [esp + 0x24]
        { pc = 477; continue; } // 846189: jmp 0x846191
      case 476: // 84618b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84618b, R); }
        R.fpush(10.0); // 84618b: fld qword ptr [0x9688b0]
        { pc = 477; continue; }
      case 477: // 846191
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846191, R); }
        R.fpush(R.st[0]); // 846191: fld st(0)
        R.st[0] = R.st[0] * 0.1; // 846193: fmul qword ptr [0x967880]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 846199: fstp qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 200.0; // 84619d: fmul qword ptr [0x96a648]
        R.st[0] = 12000.0 - R.st[0]; // 8461a3: fsubr qword ptr [0x96f938]
        R.st[0] = R.f64(((esp + 0x1c) | 0)) / R.st[0]; // 8461a9: fdivr qword ptr [esp + 0x1c]
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8461ad: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8461b1: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8461b3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8461b5: test ah, 0x41
        if (fr !== 0) { pc = 479; continue; } // 8461b8: jne 0x8461c0
        { pc = 478; continue; }
      case 478: // 8461ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461ba, R); }
        R.fpop(); // 8461ba: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8461bc: fld qword ptr [esp + 0x24]
        { pc = 479; continue; }
      case 479: // 8461c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461c0, R); }
        R.st[0] = R.st[0] + 0.2; // 8461c0: fadd qword ptr [0x968918]
        R.st[0] = R.f64(((esp + 0x14) | 0)) / R.st[0]; // 8461c6: fdivr qword ptr [esp + 0x14]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 8461ca: fst qword ptr [esp + 0x14]
        { pc = 482; continue; } // 8461ce: jmp 0x8461d7
      case 480: // 8461d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461d0, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 8461d0: fld qword ptr [esp + 0x14]
        { pc = 481; continue; }
      case 481: // 8461d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461d4, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8461d4: mov edi, dword ptr [ebp + 0xc]
        { pc = 482; continue; }
      case 482: // 8461d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461d7, R); }
        eax = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 8461d7: mov eax, dword ptr [esp + 0x48]
        ebx = (ebx & -256) | (((m.u8((esp + 0x13 /*loc2dd*/) >>> 0)) & 0xff) << 0); // 8461db: mov bl, byte ptr [esp + 0x13]
        fa = edi; fb = eax; fk = 2; // 8461df: cmp edi, eax
        if (fa === fb) { pc = 571; continue; } // 8461e1: je 0x84662e
        { pc = 483; continue; }
      case 483: // 8461e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461e7, R); }
        eax = m.s32((edi + 0x57) >>> 0); // 8461e7: mov eax, dword ptr [edi + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 8461ea: test eax, eax
        if (fr === 0) { pc = 485; continue; } // 8461ec: je 0x8461f9
        { pc = 484; continue; }
      case 484: // 8461ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461ee, R); }
        edx = m.s32((eax) >>> 0); // 8461ee: mov edx, dword ptr [eax]
        eax = m.s32(0x9cf764); // 8461f0: mov eax, dword ptr [0x9cf764]
        fa = edx; fb = eax; fk = 2; // 8461f5: cmp edx, eax
        if (fa !== fb) { pc = 486; continue; } // 8461f7: jne 0x8461ff
        { pc = 485; continue; }
      case 485: // 8461f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461f9, R); }
        R.st[0] = R.st[0] * 0.1; // 8461f9: fmul qword ptr [0x967880]
        { pc = 486; continue; }
      case 486: // 8461ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8461ff, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8461ff: mov eax, dword ptr [ebp + 8]
        eax = m.s32((eax + 0x69 /*staff.nonPlayer*/) >>> 0); // 846202: mov eax, dword ptr [eax + 0x69]
        ecx = (((m.u16((eax + 0xc /*nonplayer+0xc*/) >>> 0)) << 16 >> 16)) | 0; // 846205: movsx ecx, word ptr [eax + 0xc]
        edx = (((m.u16((eax + 0xa /*nonplayer+0xa*/) >>> 0)) << 16 >> 16)) | 0; // 846209: movsx edx, word ptr [eax + 0xa]
        eax = (((m.u16((eax + 0x8 /*nonplayer+0x8*/) >>> 0)) << 16 >> 16)) | 0; // 84620d: movsx eax, word ptr [eax + 8]
        ecx = ((ecx + edx) | 0) | 0; // 846211: add ecx, edx
        ecx = ((ecx + eax) | 0) | 0; // 846213: add ecx, eax
        eax = 0x55555556; // 846215: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 84621a: imul ecx
        eax = (((m.u16((edi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84621c: movsx eax, word ptr [edi + 0x80]
        ecx = edx; // 846223: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 846225: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 846228: add edx, ecx
        ecx = m.s32((esp + 0x34 /*loc2bc*/) >>> 0); // 84622a: mov ecx, dword ptr [esp + 0x34]
        eax = ((eax - edx) | 0) | 0; // 84622e: sub eax, edx
        fa = (ecx & 0xffff); fb = (esi & 0xffff); fk = 1; // 846230: cmp cx, si
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, eax); // 846233: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 846237: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.000125; // 84623b: fmul qword ptr [0x96a6b8]
        R.st[0] = R.st[0] + 1.0; // 846241: fadd qword ptr [0x967890]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 846247: fstp qword ptr [esp + 0x24]
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 488; continue; } // 84624b: jle 0x84627f
        { pc = 487; continue; }
      case 487: // 84624d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84624d, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84624d: movsx edx, si
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 846250: movsx eax, cx
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846253: mov ecx, dword ptr [ebp + 8]
        eax = ((eax - edx) | 0) | 0; // 846256: sub eax, edx
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 846258: mov dword ptr [esp + 0x34], eax
        edx = (((m.u8((ecx + 0x57 /*staff.ambition*/) >>> 0)) << 24 >> 24)) | 0; // 84625c: movsx edx, byte ptr [ecx + 0x57]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 846260: fild dword ptr [esp + 0x34]
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, edx); // 846264: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 846268: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.08771929824561403; // 84626c: fmul qword ptr [0x96f930]
        R.st[0] = R.st[0] + 0.75; // 846272: fadd qword ptr [0x969040]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 846278: fmulp st(1)
        { pc = 498; continue; } // 84627a: jmp 0x84630f
      case 488: // 84627f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84627f, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 84627f: mov al, byte ptr [ebp + 0x14]
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 846282: cmp al, 5
        if (fa === fb) { pc = 491; continue; } // 846284: je 0x8462a2
        { pc = 489; continue; }
      case 489: // 846286
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846286, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 846286: cmp al, 0xc
        if (fa === fb) { pc = 491; continue; } // 846288: je 0x8462a2
        { pc = 490; continue; }
      case 490: // 84628a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84628a, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84628a: movsx eax, si
        ecx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 84628d: movsx ecx, cx
        ecx = ((ecx - eax) | 0) | 0; // 846290: sub ecx, eax
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, ecx); // 846292: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 846296: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 1.5; // 84629a: fmul qword ptr [0x968940]
        { pc = 498; continue; } // 8462a0: jmp 0x84630f
      case 491: // 8462a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462a2, R); }
        R.fcom(R.st[0], 10.0); // 8462a2: fcom qword ptr [0x9688b0]
        eax = (eax & -65536) | R.sw(); // 8462a8: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8462aa: test ah, 0x41
        if (fr !== 0) { pc = 497; continue; } // 8462ad: jne 0x8462ff
        { pc = 492; continue; }
      case 492: // 8462af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462af, R); }
        R.fpush(R.st[0]); // 8462af: fld st(0)
        R.st[0] = R.st[0] * 0.01; // 8462b1: fmul qword ptr [0x967898]
        R.st[0] = 1.1 - R.st[0]; // 8462b7: fsubr qword ptr [0x9689c0]
        R.fpush(R.st[0]); // 8462bd: fld st(0)
        R.fcom(R.st[0], 0.1); R.fpop(); // 8462bf: fcomp qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 8462c5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8462c7: test ah, 1
        if (fr === 0) { pc = 494; continue; } // 8462ca: je 0x8462d6
        { pc = 493; continue; }
      case 493: // 8462cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462cc, R); }
        R.fpop(); // 8462cc: fstp st(0)
        R.fpush(0.1); // 8462ce: fld qword ptr [0x967880]
        { pc = 496; continue; } // 8462d4: jmp 0x8462ed
      case 494: // 8462d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462d6, R); }
        R.fpush(R.st[0]); // 8462d6: fld st(0)
        R.fcom(R.st[0], 1.0); R.fpop(); // 8462d8: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 8462de: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8462e0: test ah, 0x41
        if (fr !== 0) { pc = 496; continue; } // 8462e3: jne 0x8462ed
        { pc = 495; continue; }
      case 495: // 8462e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462e5, R); }
        R.fpop(); // 8462e5: fstp st(0)
        R.fpush(1.0); // 8462e7: fld qword ptr [0x967890]
        { pc = 496; continue; }
      case 496: // 8462ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462ed, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8462ed: movsx edx, si
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 8462f0: movsx eax, cx
        eax = ((eax - edx) | 0) | 0; // 8462f3: sub eax, edx
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 8462f5: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x34) | 0) >>> 0); // 8462f9: fimul dword ptr [esp + 0x34]
        { pc = 498; continue; } // 8462fd: jmp 0x84630f
      case 497: // 8462ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8462ff, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8462ff: movsx edx, si
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 846302: movsx eax, cx
        eax = ((eax - edx) | 0) | 0; // 846305: sub eax, edx
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 846307: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 84630b: fild dword ptr [esp + 0x34]
        { pc = 498; continue; }
      case 498: // 84630f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84630f, R); }
        R.fcom(R.st[0], 0.0); // 84630f: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 846315: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 846317: test ah, 0x41
        if (fr !== 0) { pc = 506; continue; } // 84631a: jne 0x846386
        { pc = 499; continue; }
      case 499: // 84631c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84631c, R); }
        R.fpush(R.f64(((esp + 0x7c) | 0))); // 84631c: fld qword ptr [esp + 0x7c]
        R.fcom(R.st[0], 1.0); R.fpop(); // 846320: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 846326: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846328: test ah, 1
        if (fr === 0) { pc = 506; continue; } // 84632b: je 0x846386
        { pc = 500; continue; }
      case 500: // 84632d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84632d, R); }
        R.fpush(R.st[0]); // 84632d: fld st(0)
        R.st[0] = R.st[0] * 0.02; // 84632f: fmul qword ptr [0x968a98]
        R.fpush(100.0); // 846335: fld qword ptr [0x9688a8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 84633b: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 84633d: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84633f: test ah, 1
        if (fr === 0) { pc = 502; continue; } // 846342: je 0x84634c
        { pc = 501; continue; }
      case 501: // 846344
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846344, R); }
        R.fpop(); // 846344: fstp st(0)
        R.fpush(100.0); // 846346: fld qword ptr [0x9688a8]
        { pc = 502; continue; }
      case 502: // 84634c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84634c, R); }
        R.fpush(150.0); // 84634c: fld qword ptr [0x968f50]
        R.st[0] = R.st[0] - R.st[1]; // 846352: fsub st(1)
        edx = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 846354: mov edx, dword ptr [ebp + 0x18]
        fr = (edx & edx) | 0; fk = 10; // 846357: test edx, edx
        R.st[0] = R.st[0] * R.f64(((esp + 0x7c) | 0)); // 846359: fmul qword ptr [esp + 0x7c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84635d: faddp st(1)
        R.st[0] = R.st[0] * 0.006666666666666667; // 84635f: fmul qword ptr [0x96d1d0]
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 846365: fxch st(2)
        R.st[0] = R.st[0] * R.st[2]; // 846367: fmul st(2)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 846369: fxch st(2)
        if (fr === 0) { pc = 505; continue; } // 84636b: je 0x846382
        { pc = 503; continue; }
      case 503: // 84636d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84636d, R); }
        R.fcom(R.st[0], 0.6); R.fpop(); // 84636d: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 846373: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846375: test ah, 1
        if (fr === 0) { pc = 507; continue; } // 846378: je 0x846389
        { pc = 504; continue; }
      case 504: // 84637a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84637a, R); }
        m.w32((edx) >>> 0, m.s32((edx) >>> 0) | 0x100000); // 84637a: or dword ptr [edx], 0x100000
        { pc = 507; continue; } // 846380: jmp 0x846389
      case 505: // 846382
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846382, R); }
        R.fpop(); // 846382: fstp st(0)
        { pc = 507; continue; } // 846384: jmp 0x846389
      case 506: // 846386
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846386, R); }
        edx = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 846386: mov edx, dword ptr [ebp + 0x18]
        { pc = 507; continue; }
      case 507: // 846389
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846389, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 846389: cmp bl, 5
        if (fa === fb) { pc = 521; continue; } // 84638c: je 0x84640a
        { pc = 508; continue; }
      case 508: // 84638e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84638e, R); }
        fa = (ebx & 0xff); fb = 0xc; fk = 0; // 84638e: cmp bl, 0xc
        if (fa === fb) { pc = 521; continue; } // 846391: je 0x84640a
        { pc = 509; continue; }
      case 509: // 846393
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846393, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 846393: mov cl, byte ptr [ebp + 0x14]
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 846396: cmp cl, 5
        if (fa === fb) { pc = 511; continue; } // 846399: je 0x8463a0
        { pc = 510; continue; }
      case 510: // 84639b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84639b, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 84639b: cmp cl, 0xc
        if (fa !== fb) { pc = 522; continue; } // 84639e: jne 0x84640d
        { pc = 511; continue; }
      case 511: // 8463a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463a0, R); }
        R.fcom(R.st[0], 0.0); // 8463a0: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 8463a6: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8463a8: test ah, 1
        if (fr === 0) { pc = 522; continue; } // 8463ab: je 0x84640d
        { pc = 512; continue; }
      case 512: // 8463ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463ad, R); }
        fa = (ebx & 0xff); fb = 0x8; fk = 0; // 8463ad: cmp bl, 8
        if (fa === fb) { pc = 518; continue; } // 8463b0: je 0x8463e3
        { pc = 513; continue; }
      case 513: // 8463b2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463b2, R); }
        fa = (ebx & 0xff); fb = 0xf; fk = 0; // 8463b2: cmp bl, 0xf
        if (fa === fb) { pc = 518; continue; } // 8463b5: je 0x8463e3
        { pc = 514; continue; }
      case 514: // 8463b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463b7, R); }
        fa = (ebx & 0xff); fb = 0x6; fk = 0; // 8463b7: cmp bl, 6
        if (fa === fb) { pc = 518; continue; } // 8463ba: je 0x8463e3
        { pc = 515; continue; }
      case 515: // 8463bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463bc, R); }
        R.fpush(R.st[1]); // 8463bc: fld st(1)
        R.st[0] = R.st[0] * 0.1; // 8463be: fmul qword ptr [0x967880]
        R.st[0] = 1.0 - R.st[0]; // 8463c4: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 0.2); // 8463ca: fcom qword ptr [0x968918]
        eax = (eax & -65536) | R.sw(); // 8463d0: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8463d2: test ah, 1
        if (fr === 0) { pc = 517; continue; } // 8463d5: je 0x8463df
        { pc = 516; continue; }
      case 516: // 8463d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463d7, R); }
        R.fpop(); // 8463d7: fstp st(0)
        R.fpush(0.2); // 8463d9: fld qword ptr [0x968918]
        { pc = 517; continue; }
      case 517: // 8463df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463df, R); }
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8463df: fmulp st(1)
        { pc = 522; continue; } // 8463e1: jmp 0x84640d
      case 518: // 8463e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463e3, R); }
        R.fpush(R.st[1]); // 8463e3: fld st(1)
        R.st[0] = R.st[0] * 0.04; // 8463e5: fmul qword ptr [0x968a90]
        R.st[0] = 1.0 - R.st[0]; // 8463eb: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 0.4); // 8463f1: fcom qword ptr [0x968e00]
        eax = (eax & -65536) | R.sw(); // 8463f7: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8463f9: test ah, 1
        if (fr === 0) { pc = 520; continue; } // 8463fc: je 0x846406
        { pc = 519; continue; }
      case 519: // 8463fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8463fe, R); }
        R.fpop(); // 8463fe: fstp st(0)
        R.fpush(0.4); // 846400: fld qword ptr [0x968e00]
        { pc = 520; continue; }
      case 520: // 846406
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846406, R); }
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 846406: fmulp st(1)
        { pc = 522; continue; } // 846408: jmp 0x84640d
      case 521: // 84640a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84640a, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 84640a: mov cl, byte ptr [ebp + 0x14]
        { pc = 522; continue; }
      case 522: // 84640d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84640d, R); }
        R.st[0] = R.st[0] * 0.00022222222222222223; // 84640d: fmul qword ptr [0x96f928]
        R.st[0] = R.st[0] + 1.0; // 846413: fadd qword ptr [0x967890]
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 846419: fst qword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.001); R.fpop(); // 84641d: fcomp qword ptr [0x96a350]
        eax = (eax & -65536) | R.sw(); // 846423: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846425: test ah, 1
        if (fr === 0) { pc = 524; continue; } // 846428: je 0x84643a
        { pc = 523; continue; }
      case 523: // 84642a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84642a, R); }
        m.w32((esp + 0x14 /*loc2dc*/) >>> 0, -755914244); // 84642a: mov dword ptr [esp + 0x14], 0xd2f1a9fc
        m.w32((esp + 0x18 /*loc2d8*/) >>> 0, 0x3f50624d); // 846432: mov dword ptr [esp + 0x18], 0x3f50624d
        { pc = 524; continue; }
      case 524: // 84643a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84643a, R); }
        R.st[0] = R.st[0] * R.f64(((esp + 0x14) | 0)); // 84643a: fmul qword ptr [esp + 0x14]
        fr = (edx & edx) | 0; fk = 10; // 84643e: test edx, edx
        if (fr === 0) { pc = 546; continue; } // 846440: je 0x846504
        { pc = 525; continue; }
      case 525: // 846446
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846446, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 846446: fld qword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.6); R.fpop(); // 84644a: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 846450: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846452: test ah, 1
        if (fr === 0) { pc = 536; continue; } // 846455: je 0x8464b0
        { pc = 526; continue; }
      case 526: // 846457
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846457, R); }
        R.fpush(R.f32(((esp + 0x60) | 0))); // 846457: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 1.2); R.fpop(); // 84645b: fcomp qword ptr [0x968978]
        eax = (eax & -65536) | R.sw(); // 846461: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 846463: test ah, 0x41
        if (fr !== 0) { pc = 535; continue; } // 846466: jne 0x8464a7
        { pc = 527; continue; }
      case 527: // 846468
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846468, R); }
        eax = m.s32((esp + 0x70 /*loc280*/) >>> 0); // 846468: mov eax, dword ptr [esp + 0x70]
        fr = (eax & eax) | 0; fk = 10; // 84646c: test eax, eax
        if (fr === 0) { pc = 535; continue; } // 84646e: je 0x8464a7
        { pc = 528; continue; }
      case 528: // 846470
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846470, R); }
        eax = m.s32((esp + 0x78 /*loc278*/) >>> 0); // 846470: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 846474: test eax, eax
        if (fr !== 0) { pc = 535; continue; } // 846476: jne 0x8464a7
        { pc = 529; continue; }
      case 529: // 846478
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846478, R); }
        R.fcom(R.st[0], 1.25); // 846478: fcom qword ptr [0x968928]
        eax = (eax & -65536) | R.sw(); // 84647e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 846480: test ah, 0x41
        if (fr !== 0) { pc = 535; continue; } // 846483: jne 0x8464a7
        { pc = 530; continue; }
      case 530: // 846485
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846485, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 846485: cmp bl, 5
        if (fa === fb) { pc = 532; continue; } // 846488: je 0x84648f
        { pc = 531; continue; }
      case 531: // 84648a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84648a, R); }
        fa = (ebx & 0xff); fb = 0xc; fk = 0; // 84648a: cmp bl, 0xc
        if (fa !== fb) { pc = 535; continue; } // 84648d: jne 0x8464a7
        { pc = 532; continue; }
      case 532: // 84648f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84648f, R); }
        eax = m.s32((esp + 0x58 /*loc298*/) >>> 0); // 84648f: mov eax, dword ptr [esp + 0x58]
        fr = (eax & eax) | 0; fk = 10; // 846493: test eax, eax
        if (fr === 0) { pc = 534; continue; } // 846495: je 0x84649e
        { pc = 533; continue; }
      case 533: // 846497
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846497, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x49) >>> 0)) & 0xff) << 0); // 846497: mov cl, byte ptr [eax + 0x49]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 84649a: test cl, cl
        if (fr !== 0) { pc = 535; continue; } // 84649c: jne 0x8464a7
        { pc = 534; continue; }
      case 534: // 84649e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84649e, R); }
        eax = m.s32((edx) >>> 0); // 84649e: mov eax, dword ptr [edx]
        eax = (eax | 0x400000) | 0; // 8464a0: or eax, 0x400000
        { pc = 545; continue; } // 8464a5: jmp 0x846502
      case 535: // 8464a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464a7, R); }
        eax = m.s32((edx) >>> 0); // 8464a7: mov eax, dword ptr [edx]
        eax = (eax | 0x800000) | 0; // 8464a9: or eax, 0x800000
        { pc = 545; continue; } // 8464ae: jmp 0x846502
      case 536: // 8464b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464b0, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 8464b0: fld qword ptr [esp + 0x14]
        R.fcom(R.st[0], 1.5); R.fpop(); // 8464b4: fcomp qword ptr [0x968940]
        eax = (eax & -65536) | R.sw(); // 8464ba: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8464bc: test ah, 0x41
        if (fr !== 0) { pc = 546; continue; } // 8464bf: jne 0x846504
        { pc = 537; continue; }
      case 537: // 8464c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464c1, R); }
        R.fpush(R.f32(((esp + 0x60) | 0))); // 8464c1: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 1.2); R.fpop(); // 8464c5: fcomp qword ptr [0x968978]
        eax = (eax & -65536) | R.sw(); // 8464cb: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8464cd: test ah, 0x41
        if (fr !== 0) { pc = 546; continue; } // 8464d0: jne 0x846504
        { pc = 538; continue; }
      case 538: // 8464d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464d2, R); }
        eax = m.s32((esp + 0x70 /*loc280*/) >>> 0); // 8464d2: mov eax, dword ptr [esp + 0x70]
        fr = (eax & eax) | 0; fk = 10; // 8464d6: test eax, eax
        if (fr !== 0) { pc = 546; continue; } // 8464d8: jne 0x846504
        { pc = 539; continue; }
      case 539: // 8464da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464da, R); }
        eax = m.s32((esp + 0x78 /*loc278*/) >>> 0); // 8464da: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 8464de: test eax, eax
        if (fr === 0) { pc = 546; continue; } // 8464e0: je 0x846504
        { pc = 540; continue; }
      case 540: // 8464e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464e2, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 8464e2: cmp cl, 5
        if (fa === fb) { pc = 542; continue; } // 8464e5: je 0x8464ec
        { pc = 541; continue; }
      case 541: // 8464e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464e7, R); }
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 8464e7: cmp cl, 0xc
        if (fa !== fb) { pc = 546; continue; } // 8464ea: jne 0x846504
        { pc = 542; continue; }
      case 542: // 8464ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464ec, R); }
        eax = m.s32((esp + 0x58 /*loc298*/) >>> 0); // 8464ec: mov eax, dword ptr [esp + 0x58]
        fr = (eax & eax) | 0; fk = 10; // 8464f0: test eax, eax
        if (fr === 0) { pc = 544; continue; } // 8464f2: je 0x8464fb
        { pc = 543; continue; }
      case 543: // 8464f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464f4, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x49) >>> 0)) & 0xff) << 0); // 8464f4: mov cl, byte ptr [eax + 0x49]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8464f7: test cl, cl
        if (fr !== 0) { pc = 546; continue; } // 8464f9: jne 0x846504
        { pc = 544; continue; }
      case 544: // 8464fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8464fb, R); }
        eax = m.s32((edx) >>> 0); // 8464fb: mov eax, dword ptr [edx]
        eax = (eax | 0x200000) | 0; // 8464fd: or eax, 0x200000
        { pc = 545; continue; }
      case 545: // 846502
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846502, R); }
        m.w32((edx) >>> 0, eax); // 846502: mov dword ptr [edx], eax
        { pc = 546; continue; }
      case 546: // 846504
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846504, R); }
        ebx = m.s32((esp + 0x48 /*loc2a8*/) >>> 0); // 846504: mov ebx, dword ptr [esp + 0x48]
        fr = (ebx & ebx) | 0; fk = 10; // 846508: test ebx, ebx
        if (fr === 0) { pc = 567; continue; } // 84650a: je 0x846605
        { pc = 547; continue; }
      case 547: // 846510
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846510, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x46 /*loc2aa*/) >>> 0)) & 0xff) << 0); // 846510: mov al, byte ptr [esp + 0x46]
        ecx = (ecx & -256) | (((m.u8((esp + 0x47 /*loc2a9*/) >>> 0)) & 0xff) << 0); // 846514: mov cl, byte ptr [esp + 0x47]
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 846518: cmp al, cl
        if (fa === fb) { pc = 558; continue; } // 84651a: je 0x8465c2
        { pc = 548; continue; }
      case 548: // 846520
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846520, R); }
        esi = m.s32((esp + 0x30 /*loc2c0*/) >>> 0); // 846520: mov esi, dword ptr [esp + 0x30]
        fa = (esi & 0xffff); fb = 0x1f4; fk = 1; // 846524: cmp si, 0x1f4
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 550; continue; } // 846529: jle 0x846534
        { pc = 549; continue; }
      case 549: // 84652b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84652b, R); }
        esi = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84652b: movsx esi, si
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, esi); // 84652e: mov dword ptr [esp + 0x1c], esi
        { pc = 551; continue; } // 846532: jmp 0x84653c
      case 550: // 846534
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846534, R); }
        m.w32((esp + 0x1c /*loc2d4*/) >>> 0, 0x1f4); // 846534: mov dword ptr [esp + 0x1c], 0x1f4
        { pc = 551; continue; }
      case 551: // 84653c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84653c, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 84653c: movsx eax, al
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 84653f: mov dword ptr [esp + 0x34], eax
        eax = (((m.u16((esp + 0x40 /*loc2b0*/) >>> 0)) << 16 >> 16)) | 0; // 846543: movsx eax, word ptr [esp + 0x40]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 846548: fild dword ptr [esp + 0x34]
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 84654c: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 846550: fild dword ptr [esp + 0x34]
        ecx = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 846554: movsx ecx, cl
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 846557: fmulp st(1)
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 846559: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, ecx); // 84655d: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 846561: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 846565: fmulp st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 846567: fdivp st(1)
        R.fpush(0.01); // 846569: fld qword ptr [0x967898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 84656f: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 846571: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 846573: test ah, 0x41
        if (fr !== 0) { pc = 553; continue; } // 846576: jne 0x846582
        { pc = 552; continue; }
      case 552: // 846578
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846578, R); }
        R.fpop(); // 846578: fstp st(0)
        R.fpush(0.01); // 84657a: fld qword ptr [0x967898]
        { pc = 555; continue; } // 846580: jmp 0x846599
      case 553: // 846582
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846582, R); }
        R.fpush(10.0); // 846582: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 846588: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 84658a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84658c: test ah, 1
        if (fr === 0) { pc = 555; continue; } // 84658f: je 0x846599
        { pc = 554; continue; }
      case 554: // 846591
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846591, R); }
        R.fpop(); // 846591: fstp st(0)
        R.fpush(10.0); // 846593: fld qword ptr [0x9688b0]
        { pc = 555; continue; }
      case 555: // 846599
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846599, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 846599: mov eax, dword ptr [ebx + 0x53]
        ecx = m.s32((edi + 0x53) >>> 0); // 84659c: mov ecx, dword ptr [edi + 0x53]
        R.fpush(R.st[0]); // 84659f: fld st(0)
        ecx = m.s32((ecx + 0x71) >>> 0); // 8465a1: mov ecx, dword ptr [ecx + 0x71]
        esi = m.s32((eax + 0x71) >>> 0); // 8465a4: mov esi, dword ptr [eax + 0x71]
        fa = ecx; fb = esi; fk = 2; // 8465a7: cmp ecx, esi
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 8465a9: fmulp st(2)
        if (fa === fb) { pc = 566; continue; } // 8465ab: je 0x846603
        { pc = 556; continue; }
      case 556: // 8465ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465ad, R); }
        R.fcom(R.st[0], 1.0); R.fpop(); // 8465ad: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 8465b3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8465b5: test ah, 1
        if (fr === 0) { pc = 567; continue; } // 8465b8: je 0x846605
        { pc = 557; continue; }
      case 557: // 8465ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465ba, R); }
        R.st[0] = R.st[0] * 0.2; // 8465ba: fmul qword ptr [0x968918]
        { pc = 564; continue; } // 8465c0: jmp 0x8465f7
      case 558: // 8465c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465c2, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8465c2: mov eax, dword ptr [ebp + 8]
        ecx = m.s32((eax + 0x1a /*staff.nation*/) >>> 0); // 8465c5: mov ecx, dword ptr [eax + 0x1a]
        eax = m.s32((ecx + 0x71 /*nation.continent*/) >>> 0); // 8465c8: mov eax, dword ptr [ecx + 0x71]
        fr = (eax & eax) | 0; fk = 10; // 8465cb: test eax, eax
        if (fr === 0) { pc = 567; continue; } // 8465cd: je 0x846605
        { pc = 559; continue; }
      case 559: // 8465cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465cf, R); }
        ecx = m.s32(0x9cfa10); // 8465cf: mov ecx, dword ptr [0x9cfa10]
        esi = m.s32((eax) >>> 0); // 8465d5: mov esi, dword ptr [eax]
        fa = esi; fb = ecx; fk = 2; // 8465d7: cmp esi, ecx
        if (fa !== fb) { pc = 567; continue; } // 8465d9: jne 0x846605
        { pc = 560; continue; }
      case 560: // 8465db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465db, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 8465db: mov eax, dword ptr [edi + 0x53]
        eax = m.s32((eax + 0x71) >>> 0); // 8465de: mov eax, dword ptr [eax + 0x71]
        fr = (eax & eax) | 0; fk = 10; // 8465e1: test eax, eax
        if (fr === 0) { pc = 567; continue; } // 8465e3: je 0x846605
        { pc = 561; continue; }
      case 561: // 8465e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465e5, R); }
        fa = m.s32((eax) >>> 0); fb = ecx; fk = 2; // 8465e5: cmp dword ptr [eax], ecx
        if (fa === fb) { pc = 567; continue; } // 8465e7: je 0x846605
        { pc = 562; continue; }
      case 562: // 8465e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465e9, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 8465e9: mov ecx, dword ptr [ebx + 0x53]
        fa = eax; fb = m.s32((ecx + 0x71) >>> 0); fk = 2; // 8465ec: cmp eax, dword ptr [ecx + 0x71]
        if (fa === fb) { pc = 567; continue; } // 8465ef: je 0x846605
        { pc = 563; continue; }
      case 563: // 8465f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465f1, R); }
        R.st[0] = R.st[0] * 0.4; // 8465f1: fmul qword ptr [0x968e00]
        { pc = 564; continue; }
      case 564: // 8465f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465f7, R); }
        fr = (edx & edx) | 0; fk = 10; // 8465f7: test edx, edx
        if (fr === 0) { pc = 567; continue; } // 8465f9: je 0x846605
        { pc = 565; continue; }
      case 565: // 8465fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8465fb, R); }
        m.w32((edx) >>> 0, m.s32((edx) >>> 0) | 0x2000000); // 8465fb: or dword ptr [edx], 0x2000000
        { pc = 567; continue; } // 846601: jmp 0x846605
      case 566: // 846603
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846603, R); }
        R.fpop(); // 846603: fstp st(0)
        { pc = 567; continue; }
      case 567: // 846605
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846605, R); }
        R.st[0] = R.st[0] * R.f64(((esp + 0x24) | 0)); // 846605: fmul qword ptr [esp + 0x24]
        fr = (edx & edx) | 0; fk = 10; // 846609: test edx, edx
        R.m.wf64(((esp + 0x14) | 0) >>> 0, R.st[0]); // 84660b: fst qword ptr [esp + 0x14]
        if (fr === 0) { pc = 571; continue; } // 84660f: je 0x84662e
        { pc = 568; continue; }
      case 568: // 846611
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846611, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 846611: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.6); R.fpop(); // 846615: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 84661b: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84661d: test ah, 1
        if (fr === 0) { pc = 571; continue; } // 846620: je 0x84662e
        { pc = 569; continue; }
      case 569: // 846622
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846622, R); }
        m.w32((edx) >>> 0, m.s32((edx) >>> 0) | 0x800000); // 846622: or dword ptr [edx], 0x800000
        { pc = 571; continue; } // 846628: jmp 0x84662e
      case 570: // 84662a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84662a, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 84662a: fld qword ptr [esp + 0x14]
        { pc = 571; continue; }
      case 571: // 84662e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84662e, R); }
        eax = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 84662e: mov eax, dword ptr [ebp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 846631: test eax, eax
        if (fr === 0) { pc = 594; break out; } // 846633: je 0x8467f7
        { pc = 572; continue; }
      case 572: // 846639
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846639, R); }
        R.fcom(R.st[0], 1.75); // 846639: fcom qword ptr [0x968f98]
        eax = (eax & -65536) | R.sw(); // 84663f: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846641: test ah, 1
        if (fr !== 0) { pc = 594; break out; } // 846644: jne 0x8467f7
        { pc = 573; continue; }
      case 573: // 84664a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84664a, R); }
        ecx = (((esp + 0x9c) | 0)) | 0; // 84664a: lea ecx, [esp + 0x9c]
        R.fpop(); // 846651: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85e410, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846653: call 0x85e410
        ecx = m.s32(0xae2a38); // 846658: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84665e: push edi
        m.w32((esp + 0x2ec /*loc8*/) >>> 0, 0x0); // 84665f: mov dword ptr [esp + 0x2ec], 0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84666a: call 0x5a0590
        esi = eax; // 84666f: mov esi, eax
        fr = (esi & esi) | 0; fk = 10; // 846671: test esi, esi
        if (fr === 0) { pc = 593; break out; } // 846673: je 0x8467f1
        { pc = 574; continue; }
      case 574: // 846679
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846679, R); }
        ebx = m.s32((ebp + 0x14 /*arg3*/) >>> 0); // 846679: mov ebx, dword ptr [ebp + 0x14]
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84667c: mov edx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84667f: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846681: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 846682: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 846684: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 846686: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 846687: push edx
        ecx = (((esp + 0xb4) | 0)) | 0; // 846688: lea ecx, [esp + 0xb4]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x864550, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84668f: call 0x864550
        R.fpush(0.1); // 846694: fld qword ptr [0x967880]
        R.fcom(R.st[0], R.f64(((esp + 0x14) | 0))); R.fpop(); // 84669a: fcomp qword ptr [esp + 0x14]
        eax = (eax & -65536) | R.sw(); // 84669e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8466a0: test ah, 0x41
        if (fr !== 0) { pc = 576; continue; } // 8466a3: jne 0x8466ad
        { pc = 575; continue; }
      case 575: // 8466a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8466a5, R); }
        R.fpush(0.1); // 8466a5: fld qword ptr [0x967880]
        { pc = 577; continue; } // 8466ab: jmp 0x8466b1
      case 576: // 8466ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8466ad, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 8466ad: fld qword ptr [esp + 0x14]
        { pc = 577; continue; }
      case 577: // 8466b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8466b1, R); }
        R.fpush(3.5); // 8466b1: fld qword ptr [0x968e38]
        R.st[0] = R.st[0] / R.st[1]; // 8466b7: fdiv st(1)
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 8466b9: fstp qword ptr [esp + 0x24]
        R.fpop(); // 8466bd: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8466bf: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.9); R.fpop(); // 8466c3: fcomp qword ptr [0x9689d8]
        eax = (eax & -65536) | R.sw(); // 8466c9: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8466cb: test ah, 1
        if (fr === 0) { pc = 579; continue; } // 8466ce: je 0x8466e0
        { pc = 578; continue; }
      case 578: // 8466d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8466d0, R); }
        m.w32((esp + 0x24 /*loc2cc*/) >>> 0, -858993459); // 8466d0: mov dword ptr [esp + 0x24], 0xcccccccd
        m.w32((esp + 0x28 /*loc2c8*/) >>> 0, 0x3feccccc); // 8466d8: mov dword ptr [esp + 0x28], 0x3feccccc
        { pc = 579; continue; }
      case 579: // 8466e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8466e0, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 8466e0: fld qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.st[1]; // 8466e4: fmul st(1)
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8466e6: push ebx
        ecx = esi; // 8466e7: mov ecx, esi
        R.m.wf64(((esp + 0x80) | 0) >>> 0, R.st[0]); R.fpop(); // 8466e9: fstp qword ptr [esp + 0x80]
        R.fpop(); // 8466f0: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x597db0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8466f2: call 0x597db0
        m.w32((esp + 0x34 /*loc2bc*/) >>> 0, eax); // 8466f7: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 8466fb: fild dword ptr [esp + 0x34]
        R.m.wf64(((esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 8466ff: fstp qword ptr [esp + 0x64]
        R.fpush(R.f64(((esp + 0x7c) | 0))); // 846703: fld qword ptr [esp + 0x7c]
        R.fcom(R.st[0], R.f64(((esp + 0x64) | 0))); R.fpop(); // 846707: fcomp qword ptr [esp + 0x64]
        eax = (eax & -65536) | R.sw(); // 84670b: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84670d: test ah, 0x41
        if (fr !== 0) { pc = 582; continue; } // 846710: jne 0x846735
        { pc = 580; continue; }
      case 580: // 846712
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846712, R); }
        R.fpush(R.f64(((esp + 0x7c) | 0))); // 846712: fld qword ptr [esp + 0x7c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 846716: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 84671c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84671e: test ah, 0x41
        if (fr !== 0) { pc = 582; continue; } // 846721: jne 0x846735
        { pc = 581; continue; }
      case 581: // 846723
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846723, R); }
        R.fpush(R.f64(((esp + 0x64) | 0))); // 846723: fld qword ptr [esp + 0x64]
        R.st[0] = R.st[0] / R.f64(((esp + 0x7c) | 0)); // 846727: fdiv qword ptr [esp + 0x7c]
        R.st[0] = R.st[0] * R.f64(((esp + 0x14) | 0)); // 84672b: fmul qword ptr [esp + 0x14]
        R.fpush(R.f64(((esp + 0x64) | 0))); // 84672f: fld qword ptr [esp + 0x64]
        { pc = 583; continue; } // 846733: jmp 0x84673d
      case 582: // 846735
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846735, R); }
        R.fpush(R.f64(((esp + 0x14) | 0))); // 846735: fld qword ptr [esp + 0x14]
        R.fpush(R.f64(((esp + 0x7c) | 0))); // 846739: fld qword ptr [esp + 0x7c]
        { pc = 583; continue; }
      case 583: // 84673d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84673d, R); }
        eax = m.s32((esp + 0x58 /*loc298*/) >>> 0); // 84673d: mov eax, dword ptr [esp + 0x58]
        fr = (eax & eax) | 0; fk = 10; // 846741: test eax, eax
        if (fr === 0) { pc = 591; break out; } // 846743: je 0x8467d6
        { pc = 584; continue; }
      case 584: // 846749
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846749, R); }
        R.fpush(R.m.s32(((eax + 0xc) | 0) >>> 0)); // 846749: fild dword ptr [eax + 0xc]
        R.fcom(R.st[0], 10.0); // 84674c: fcom qword ptr [0x9688b0]
        eax = (eax & -65536) | R.sw(); // 846752: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846754: test ah, 1
        if (fr === 0) { pc = 586; continue; } // 846757: je 0x846761
        { pc = 585; continue; }
      case 585: // 846759
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846759, R); }
        R.fpop(); // 846759: fstp st(0)
        R.fpush(10.0); // 84675b: fld qword ptr [0x9688b0]
        { pc = 586; continue; }
      case 586: // 846761
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846761, R); }
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 846761: fxch st(1)
        R.st[0] = R.st[0] / R.st[1]; // 846763: fdiv st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 846765: fxch st(1)
        R.fpop(); // 846767: fstp st(0)
        R.fpush(0.1); // 846769: fld qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 84676f: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 846771: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 846773: test ah, 0x41
        if (fr === 0) { pc = 591; break out; } // 846776: je 0x8467d6
        { pc = 587; continue; }
      case 587: // 846778
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846778, R); }
        R.fpush(10.0); // 846778: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 84677e: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 846780: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846782: test ah, 1
        if (fr === 0) { pc = 589; continue; } // 846785: je 0x8467ac
        { pc = 588; continue; }
      case 588: // 846787
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846787, R); }
        R.fpop(); // 846787: fstp st(0)
        R.fpush(10.0); // 846789: fld qword ptr [0x9688b0]
        R.st[0] = R.st[0] / R.f64(((esp + 0x24) | 0)); // 84678f: fdiv qword ptr [esp + 0x24]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 846793: fmulp st(1)
        ecx = m.s32((esp + 0x2e0 /*loc10*/) >>> 0); // 846795: mov ecx, dword ptr [esp + 0x2e0]
        /* fs */ // 84679c: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467a3: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467a4: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467a5: pop ebx
        esp = ebp; // 8467a6: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467a8: pop ebp
        R.retN = 5; R.rv = R.st[0]; pc = -1; break out; // 8467a9: ret 0x14
      case 589: // 8467ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8467ac, R); }
        R.fcom(R.st[0], 1.0); // 8467ac: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 8467b2: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8467b4: test ah, 1
        if (fr !== 0) { pc = 591; break out; } // 8467b7: jne 0x8467d6
        { pc = 590; continue; }
      case 590: // 8467b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8467b9, R); }
        R.st[0] = R.st[0] / R.f64(((esp + 0x24) | 0)); // 8467b9: fdiv qword ptr [esp + 0x24]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8467bd: fmulp st(1)
        ecx = m.s32((esp + 0x2e0 /*loc10*/) >>> 0); // 8467bf: mov ecx, dword ptr [esp + 0x2e0]
        /* fs */ // 8467c6: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467cd: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467ce: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467cf: pop ebx
        esp = ebp; // 8467d0: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467d2: pop ebp
        R.retN = 5; R.rv = R.st[0]; pc = -1; break out; // 8467d3: ret 0x14
      default: throw new Error(`f_844780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_844780_5(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 591: // 8467d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8467d6, R); }
        R.fpop(); // 8467d6: fstp st(0)
        ecx = m.s32((esp + 0x2e0 /*loc10*/) >>> 0); // 8467d8: mov ecx, dword ptr [esp + 0x2e0]
        /* fs */ // 8467df: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467e6: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467e7: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467e8: pop ebx
        esp = ebp; // 8467e9: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467eb: pop ebp
        R.retN = 5; R.rv = R.st[0]; pc = -1; break out; // 8467ec: ret 0x14
      case 592: // 8467ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8467ef, R); }
        R.fpop(); // 8467ef: fstp st(0)
        { pc = 593; continue; }
      case 593: // 8467f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8467f1, R); }
        R.fpush(0.0); // 8467f1: fld qword ptr [0x9689a0]
        { pc = 594; continue; }
      case 594: // 8467f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8467f7, R); }
        ecx = m.s32((esp + 0x2e0 /*loc10*/) >>> 0); // 8467f7: mov ecx, dword ptr [esp + 0x2e0]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467fe: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8467ff: pop esi
        /* fs */ // 846800: mov dword ptr fs:[0], ecx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846807: pop ebx
        esp = ebp; // 846808: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84680a: pop ebp
        R.retN = 5; R.rv = R.st[0]; pc = -1; break out; // 84680b: ret 0x14
      default: throw new Error(`f_844780: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_844780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_844780_0, f_844780_1, f_844780_2, f_844780_3, f_844780_4, f_844780_5];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_844780: blok ${pc}`);
  return R.rv;
}
f_844780.shared = false;
