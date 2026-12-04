// 0x842180 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 37 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600c90=3, 68d080=0t, 68d0d0=2tc, 7f7490=2tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 3, thisEcx: false, calleeClean: false };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };
const CV3 = { n: 5, thisEcx: false, calleeClean: false };

function f_842180_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 842180
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842180, R); }
        esp = ((esp - 0x14) | 0) | 0; // 842180: sub esp, 0x14
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842183: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842184: push ebp
        ebp = ecx; // 842185: mov ebp, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842187: push esi
        ecx = m.s32((esp + 0x28 /*arg1*/) >>> 0); // 842188: mov ecx, dword ptr [esp + 0x28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84218c: push edi
        fr = (ecx & ecx) | 0; fk = 10; // 84218d: test ecx, ecx
        m.w32((esp + 0x10 /*loc14*/) >>> 0, ebp); // 84218f: mov dword ptr [esp + 0x10], ebp
        if (fr === 0) { pc = 2; continue; } // 842193: je 0x84219a
        { pc = 1; continue; }
      case 1: // 842195
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842195, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d080, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842195: call 0x68d080
        { pc = 2; continue; }
      case 2: // 84219a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84219a, R); }
        edi = m.s32((esp + 0x28 /*arg0*/) >>> 0); // 84219a: mov edi, dword ptr [esp + 0x28]
        ebx = 0; // 84219e: xor ebx, ebx
        { pc = 3; continue; }
      case 3: // 8421a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421a0, R); }
        fa = m.u8((esp + 0x34 /*arg3*/) >>> 0); fb = 0x3; fk = 0; // 8421a0: cmp byte ptr [esp + 0x34], 3
        if (fa === fb) { pc = 11; continue; } // 8421a5: je 0x842226
        { pc = 4; continue; }
      case 4: // 8421a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421a7, R); }
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 8421a7: mov eax, dword ptr [0xae2364]
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 8421ac: movsx ecx, bx
        eax = ((eax - ecx) | 0) | 0; // 8421af: sub eax, ecx
        ecx = m.s32(0xae23bc /*STAFF*/); // 8421b1: mov ecx, dword ptr [0xae23bc]
        eax = ((eax - 1) | 0) | 0; // 8421b7: dec eax
        edx = (((eax + eax * 4) | 0)) | 0; // 8421b8: lea edx, [eax + eax*4]
        eax = (((eax + edx * 2) | 0)) | 0; // 8421bb: lea eax, [eax + edx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 8421be: lea eax, [eax + eax*4]
        esi = (((ecx + eax * 2) | 0)) | 0; // 8421c1: lea esi, [ecx + eax*2]
        eax = (eax & -256) | (((m.u8((ecx + eax * 2 + 0x5f) >>> 0)) & 0xff) << 0); // 8421c4: mov al, byte ptr [ecx + eax*2 + 0x5f]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8421c8: test al, al
        if (fr === 0) { pc = 10; continue; } // 8421ca: je 0x84221b
        { pc = 5; continue; }
      case 5: // 8421cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421cc, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 8421cc: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 8421cf: test eax, eax
        if (fr === 0) { pc = 10; continue; } // 8421d1: je 0x84221b
        { pc = 6; continue; }
      case 6: // 8421d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421d3, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8421d3: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8421d5: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8421d7: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600c90, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8421d8: call 0x600c90
        esp = ((esp + 0xc) | 0) | 0; // 8421dd: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 8421e0: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 8421e2: je 0x8421eb
        { pc = 7; continue; }
      case 7: // 8421e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421e4, R); }
        fa = m.u8((esp + 0x34 /*arg3*/) >>> 0); fb = 0x2; fk = 0; // 8421e4: cmp byte ptr [esp + 0x34], 2
        if (fa === fb) { pc = 10; continue; } // 8421e9: je 0x84221b
        { pc = 8; continue; }
      case 8: // 8421eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421eb, R); }
        ecx = m.s32(0xb74448); // 8421eb: mov ecx, dword ptr [0xb74448]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8421f1: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8421f2: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7f7490, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8421f3: call 0x7f7490
        fr = (eax & eax) | 0; fk = 10; // 8421f8: test eax, eax
        if (fr === 0) { pc = 10; continue; } // 8421fa: je 0x84221b
        { pc = 9; continue; }
      case 9: // 8421fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8421fc, R); }
        edx = m.s32((edi) >>> 0); // 8421fc: mov edx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 8421fe: push 8
        m.w32((esp + 0x18 /*loc10*/) >>> 0, edx); // 842200: mov dword ptr [esp + 0x18], edx
        eax = m.s32((esi + 0x39) >>> 0); // 842204: mov eax, dword ptr [esi + 0x39]
        edx = (((esp + 0x18) | 0)) | 0; // 842207: lea edx, [esp + 0x18]
        ecx = m.s32((eax) >>> 0); // 84220b: mov ecx, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84220d: push edx
        m.w32((esp + 0x20 /*locc*/) >>> 0, ecx); // 84220e: mov dword ptr [esp + 0x20], ecx
        ecx = m.s32((esp + 0x34 /*arg1*/) >>> 0); // 842212: mov ecx, dword ptr [esp + 0x34]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842216: call 0x68d0d0
        { pc = 10; continue; }
      case 10: // 84221b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84221b, R); }
        ebx = ((ebx + 1) | 0) | 0; // 84221b: inc ebx
        fa = (ebx & 0xffff); fb = 0x10; fk = 1; // 84221c: cmp bx, 0x10
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 3; continue; } // 842220: jl 0x8421a0
        { pc = 11; continue; }
      case 11: // 842226
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842226, R); }
        eax = m.s32((esp + 0x38 /*arg4*/) >>> 0); // 842226: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 84222a: test eax, eax
        if (fr !== 0) { pc = 36; continue; } // 84222c: jne 0x842313
        { pc = 12; continue; }
      case 12: // 842232
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842232, R); }
        eax = m.s32((edi) >>> 0); // 842232: mov eax, dword ptr [edi]
        ecx = m.s32((ebp + 0x10) >>> 0); // 842234: mov ecx, dword ptr [ebp + 0x10]
        edx = m.s32((ebp) >>> 0); // 842237: mov edx, dword ptr [ebp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 84223a: push 0x757ea0
        m.w32((esp + 0x20 /*loc8*/) >>> 0, eax); // 84223f: mov dword ptr [esp + 0x20], eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 842243: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 842245: push ecx
        eax = (((esp + 0x28) | 0)) | 0; // 842246: lea eax, [esp + 0x28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84224a: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84224b: push eax
        m.w32((esp + 0x34 /*loc4*/) >>> 0, -1); // 84224c: mov dword ptr [esp + 0x34], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842254: call 0x946464
        esi = eax; // 842259: mov esi, eax
        esp = ((esp + 0x14) | 0) | 0; // 84225b: add esp, 0x14
        fr = (esi & esi) | 0; fk = 10; // 84225e: test esi, esi
        if (fr === 0) { pc = 36; continue; } // 842260: je 0x842313
        { pc = 13; continue; }
      case 13: // 842266
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842266, R); }
        eax = m.s32((ebp) >>> 0); // 842266: mov eax, dword ptr [ebp]
        ecx = m.s32((ebp + 0x10) >>> 0); // 842269: mov ecx, dword ptr [ebp + 0x10]
        fa = esi; fb = eax; fk = 2; // 84226c: cmp esi, eax
        edx = (((eax + ecx * 8 + -0x8) | 0)) | 0; // 84226e: lea edx, [eax + ecx*8 - 8]
        m.w32((esp + 0x34 /*arg3*/) >>> 0, edx); // 842272: mov dword ptr [esp + 0x34], edx
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 19; continue; } // 842276: jbe 0x84228d
        { pc = 14; continue; }
      case 14: // 842278
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842278, R); }
        ecx = m.s32((edi) >>> 0); // 842278: mov ecx, dword ptr [edi]
        { pc = 15; continue; }
      case 15: // 84227a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84227a, R); }
        edx = m.s32((esi + -0x8) >>> 0); // 84227a: mov edx, dword ptr [esi - 8]
        esi = ((esi - 0x8) | 0) | 0; // 84227d: sub esi, 8
        fa = edx; fb = ecx; fk = 2; // 842280: cmp edx, ecx
        if (fa !== fb) { pc = 18; continue; } // 842282: jne 0x84228a
        { pc = 16; continue; }
      case 16: // 842284
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842284, R); }
        fa = esi; fb = eax; fk = 2; // 842284: cmp esi, eax
        if ((fa >>> 0) > (fb >>> 0)) { pc = 15; continue; } // 842286: ja 0x84227a
        { pc = 17; continue; }
      case 17: // 842288
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842288, R); }
        { pc = 19; continue; } // 842288: jmp 0x84228d
      case 18: // 84228a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84228a, R); }
        esi = ((esi + 0x8) | 0) | 0; // 84228a: add esi, 8
        { pc = 19; continue; }
      case 19: // 84228d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84228d, R); }
        ebx = m.s32((edi) >>> 0); // 84228d: mov ebx, dword ptr [edi]
        eax = m.s32((esi) >>> 0); // 84228f: mov eax, dword ptr [esi]
        fa = eax; fb = ebx; fk = 2; // 842291: cmp eax, ebx
        if (fa !== fb) { pc = 36; continue; } // 842293: jne 0x842313
        { pc = 20; continue; }
      case 20: // 842295
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842295, R); }
        { pc = 22; continue; } // 842295: jmp 0x84229b
      case 21: // 842297
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842297, R); }
        ebp = m.s32((esp + 0x10 /*loc14*/) >>> 0); // 842297: mov ebp, dword ptr [esp + 0x10]
        { pc = 22; continue; }
      case 22: // 84229b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84229b, R); }
        edi = m.s32((esi + 0x4) >>> 0); // 84229b: mov edi, dword ptr [esi + 4]
        ecx = m.s32((ebp + 0xdc) >>> 0); // 84229e: mov ecx, dword ptr [ebp + 0xdc]
        eax = (((edi + edi * 8) | 0)) | 0; // 8422a4: lea eax, [edi + edi*8]
        edx = m.s32((eax + ecx) >>> 0); // 8422a7: mov edx, dword ptr [eax + ecx]
        ebp = (((eax + ecx) | 0)) | 0; // 8422aa: lea ebp, [eax + ecx]
        eax = 0; // 8422ad: xor eax, eax
        ecx = (((edx + 0xf) | 0)) | 0; // 8422af: lea ecx, [edx + 0xf]
        { pc = 23; continue; }
      case 23: // 8422b2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422b2, R); }
        fa = m.s32((ecx) >>> 0); fb = ebx; fk = 2; // 8422b2: cmp dword ptr [ecx], ebx
        if (fa === fb) { pc = 32; continue; } // 8422b4: je 0x8422f2
        { pc = 24; continue; }
      case 24: // 8422b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422b6, R); }
        eax = ((eax + 1) | 0) | 0; // 8422b6: inc eax
        ecx = ((ecx + 0x25) | 0) | 0; // 8422b7: add ecx, 0x25
        fa = eax; fb = 0x28; fk = 2; // 8422ba: cmp eax, 0x28
        if (fa < fb) { pc = 23; continue; } // 8422bd: jl 0x8422b2
        { pc = 25; continue; }
      case 25: // 8422bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422bf, R); }
        edx = m.s32((edx + 0x7) >>> 0); // 8422bf: mov edx, dword ptr [edx + 7]
        { pc = 26; continue; }
      case 26: // 8422c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422c2, R); }
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8422c2: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8422c6: test eax, eax
        if (fr !== 0) { pc = 28; continue; } // 8422c8: jne 0x8422d0
        { pc = 27; continue; }
      case 27: // 8422ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422ca, R); }
        fa = m.u8((ebp + 0x8) >>> 0); fb = 0x64; fk = 0; // 8422ca: cmp byte ptr [ebp + 8], 0x64
        if (fa >= fb) { pc = 33; continue; } // 8422ce: jae 0x8422fd
        { pc = 28; continue; }
      case 28: // 8422d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422d0, R); }
        ebx = m.s32((esp + 0x28 /*arg0*/) >>> 0); // 8422d0: mov ebx, dword ptr [esp + 0x28]
        fa = edx; fb = m.s32((ebx + 0x52) >>> 0); fk = 2; // 8422d4: cmp edx, dword ptr [ebx + 0x52]
        if (fa <= fb) { pc = 34; continue; } // 8422d7: jle 0x842301
        { pc = 29; continue; }
      case 29: // 8422d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422d9, R); }
        eax = m.s32((ebx + 0x39) >>> 0); // 8422d9: mov eax, dword ptr [ebx + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 8422dc: test eax, eax
        if (fr === 0) { pc = 31; continue; } // 8422de: je 0x8422e4
        { pc = 30; continue; }
      case 30: // 8422e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422e0, R); }
        fa = m.s32((eax) >>> 0); fb = edi; fk = 2; // 8422e0: cmp dword ptr [eax], edi
        if (fa === fb) { pc = 34; continue; } // 8422e2: je 0x842301
        { pc = 31; continue; }
      case 31: // 8422e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422e4, R); }
        ecx = m.s32((esp + 0x2c /*arg1*/) >>> 0); // 8422e4: mov ecx, dword ptr [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 8422e8: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8422ea: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8422eb: call 0x68d0d0
        { pc = 34; continue; } // 8422f0: jmp 0x842301
      case 32: // 8422f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422f2, R); }
        ecx = (((eax + eax * 8) | 0)) | 0; // 8422f2: lea ecx, [eax + eax*8]
        edx = ((edx + eax) | 0) | 0; // 8422f5: add edx, eax
        edx = m.s32((edx + ecx * 4 + 0x7) >>> 0); // 8422f7: mov edx, dword ptr [edx + ecx*4 + 7]
        { pc = 26; continue; } // 8422fb: jmp 0x8422c2
      case 33: // 8422fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8422fd, R); }
        ebx = m.s32((esp + 0x28 /*arg0*/) >>> 0); // 8422fd: mov ebx, dword ptr [esp + 0x28]
        { pc = 34; continue; }
      case 34: // 842301
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842301, R); }
        fa = esi; fb = m.s32((esp + 0x34 /*arg3*/) >>> 0); fk = 2; // 842301: cmp esi, dword ptr [esp + 0x34]
        if (fa === fb) { pc = 36; continue; } // 842305: je 0x842313
        { pc = 35; continue; }
      case 35: // 842307
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842307, R); }
        ebx = m.s32((ebx) >>> 0); // 842307: mov ebx, dword ptr [ebx]
        eax = m.s32((esi + 0x8) >>> 0); // 842309: mov eax, dword ptr [esi + 8]
        esi = ((esi + 0x8) | 0) | 0; // 84230c: add esi, 8
        fa = eax; fb = ebx; fk = 2; // 84230f: cmp eax, ebx
        if (fa === fb) { pc = 21; continue; } // 842311: je 0x842297
        { pc = 36; continue; }
      case 36: // 842313
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842313, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842313: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842314: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842315: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 842316: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 842317: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 84231a: ret 0x14
      default: throw new Error(`f_842180: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_842180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_842180_0(R, 0);
  return R.rv;
}
f_842180.shared = true;
