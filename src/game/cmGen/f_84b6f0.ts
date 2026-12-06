// 0x84b6f0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 18 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 867d30=0t, 868210=3tc, 8d0780=3c, 8d0a70=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE, ROT } from './x86';
import { SETF } from './lift';

const RO_84b8a0_1u = [0x0, 0x1, 0x1, 0x2, 0x2, 0x3, 0x3, 0x4, 0x4, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x90, 0x8b, 0x44, 0x24, 0x4, 0x81, 0xec, 0xf4, 0x1, 0x0, 0x0, 0x85, 0xc0, 0x75, 0x7, 0x81, 0xc4, 0xf4, 0x1, 0x0, 0x0, 0xc3, 0x53, 0x56, 0x6a, 0x1, 0x8d, 0x4c, 0x24, 0xc, 0x68, 0xf4, 0x1, 0x0, 0x0, 0x51, 0x50, 0xe8, 0xc7, 0x22, 0xcf, 0xff, 0x8b, 0xb4, 0x24, 0x14, 0x2, 0x0, 0x0, 0x83, 0xc4, 0x10, 0x8d, 0x44, 0x24, 0x8, 0x8a, 0x10, 0x8a, 0x1e, 0x8a, 0xca, 0x3a, 0xd3, 0x75, 0x2e, 0x84, 0xc9, 0x74, 0x16, 0x8a, 0x50, 0x1, 0x8a, 0x5e, 0x1, 0x8a, 0xca, 0x3a, 0xd3, 0x75, 0x1e, 0x83, 0xc0, 0x2, 0x83, 0xc6, 0x2, 0x84, 0xc9, 0x75, 0xdc, 0x33, 0xc0, 0x33, 0xc9, 0x85, 0xc0, 0xf, 0x94, 0xc1, 0x5e, 0x8b, 0xc1, 0x5b, 0x81, 0xc4, 0xf4, 0x1, 0x0, 0x0, 0xc3, 0x1b, 0xc0, 0x5e, 0x83, 0xd8, 0xff, 0x33, 0xc9, 0x85, 0xc0, 0xf, 0x94, 0xc1, 0x8b, 0xc1, 0x5b, 0x81, 0xc4, 0xf4, 0x1, 0x0, 0x0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0xfc, 0x4, 0x0, 0x0, 0xa1, 0x18, 0x71, 0xdd, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8b, 0xe9, 0x33, 0xff, 0x89, 0x6c, 0x24, 0x14, 0x85, 0xc0, 0x89, 0x7c, 0x24, 0x1c, 0xf, 0x85, 0xec, 0x0, 0x0, 0x0, 0x8d, 0x84, 0x24, 0x2c, 0x2, 0x0, 0x0, 0x50, 0x68, 0xc8, 0x0, 0x0, 0x0, 0xff, 0x15, 0xf8, 0x70, 0x96, 0x0, 0x85, 0xc0, 0xf, 0x84, 0x91, 0x0, 0x0, 0x0, 0x8a, 0x84, 0x24, 0x2c, 0x2, 0x0, 0x0, 0x32, 0xdb, 0x84, 0xc0, 0xf, 0x84, 0x80, 0x0, 0x0, 0x0, 0x8d, 0xb4, 0x24, 0x2c, 0x2, 0x0, 0x0, 0x56, 0xff, 0x15, 0x0, 0x71, 0x96, 0x0, 0x83, 0xf8, 0x5];
const JT_84b7fb = new Int32Array([16, 9, 11, 13, 15, 17]);
const CV0 = { n: 3, thisEcx: true, calleeClean: true };
const CV1 = { n: 3, thisEcx: false, calleeClean: true };
const CV2 = { n: 1, thisEcx: false, calleeClean: true };
const CV3 = { n: 0, thisEcx: true, calleeClean: false };

function f_84b6f0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 84b6f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b6f0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84b6f0: push ebx
        ebx = m.s32((esp + 0x14 /*arg3*/) >>> 0); // 84b6f1: mov ebx, dword ptr [esp + 0x14]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84b6f5: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84b6f6: push esi
        esi = m.s32((esp + 0x14 /*arg1*/) >>> 0); // 84b6f7: mov esi, dword ptr [esp + 0x14]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84b6fb: push edi
        fr = (esi & esi) | 0; fk = 10; // 84b6fc: test esi, esi
        m.w32((ebx) >>> 0, 0x0); // 84b6fe: mov dword ptr [ebx], 0
        if (fr === 0) { pc = 17; continue; } // 84b704: je 0x84b87a
        { pc = 1; continue; }
      case 1: // 84b70a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b70a, R); }
        ebp = m.s32((esp + 0x14 /*arg0*/) >>> 0); // 84b70a: mov ebp, dword ptr [esp + 0x14]
        fr = (ebp & ebp) | 0; fk = 10; // 84b70e: test ebp, ebp
        if (fr === 0) { pc = 17; continue; } // 84b710: je 0x84b87a
        { pc = 2; continue; }
      case 2: // 84b716
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b716, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x49) >>> 0)) & 0xff) << 0); // 84b716: mov al, byte ptr [esi + 0x49]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84b719: test al, al
        if (fr !== 0) { pc = 17; continue; } // 84b71b: jne 0x84b87a
        { pc = 3; continue; }
      case 3: // 84b721
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b721, R); }
        edi = m.s32((esp + 0x1c /*arg2*/) >>> 0); // 84b721: mov edi, dword ptr [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b725: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b727: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84b729: push edi
        ecx = esi; // 84b72a: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x868210, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b72c: call 0x868210
        fr = (eax & eax) | 0; fk = 10; // 84b731: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 84b733: jne 0x84b77d
        { pc = 4; continue; }
      case 4: // 84b735
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b735, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84b735: push eax
        eax = m.s32((esi) >>> 0); // 84b736: mov eax, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84b738: push edi
        ecx = (((eax + eax * 4) | 0)) | 0; // 84b739: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 84b73c: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 84b73f: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 84b742: mov eax, dword ptr [0xae23bc]
        ecx = (((eax + edx * 2) | 0)) | 0; // 84b747: lea ecx, [eax + edx*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84b74a: push ecx
        ecx = m.s32(0xde1f54); // 84b74b: mov ecx, dword ptr [0xde1f54]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d0780, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b751: call 0x8d0780
        m.w32((ebx) >>> 0, eax); // 84b756: mov dword ptr [ebx], eax
        esi = m.s32((esi) >>> 0); // 84b758: mov esi, dword ptr [esi]
        edx = (((esi + esi * 4) | 0)) | 0; // 84b75a: lea edx, [esi + esi*4]
        ecx = (((esi + edx * 2) | 0)) | 0; // 84b75d: lea ecx, [esi + edx*2]
        esi = m.s32(0xae23bc /*STAFF*/); // 84b760: mov esi, dword ptr [0xae23bc]
        edx = 0; // 84b766: xor edx, edx
        ecx = (((ecx + ecx * 4) | 0)) | 0; // 84b768: lea ecx, [ecx + ecx*4]
        edi = m.s32((esi + ecx * 2 + 0x52) >>> 0); // 84b76b: mov edi, dword ptr [esi + ecx*2 + 0x52]
        fa = eax; fb = edi; fk = 2; // 84b76f: cmp eax, edi
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b771: pop edi
        edx = (edx & -256) | ((((fa < fb) ? 1 : 0) & 0xff) << 0); // 84b772: setl dl
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b775: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b776: pop ebp
        eax = edx; // 84b777: mov eax, edx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b779: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 84b77a: ret 0x10
      case 5: // 84b77d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b77d, R); }
        eax = m.s32((esi) >>> 0); // 84b77d: mov eax, dword ptr [esi]
        ecx = (((eax + eax * 4) | 0)) | 0; // 84b77f: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 84b782: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 84b785: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 84b788: mov eax, dword ptr [0xae23bc]
        ecx = (((eax + edx * 2) | 0)) | 0; // 84b78d: lea ecx, [eax + edx*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84b790: push ecx
        ecx = m.s32(0xde1f54); // 84b791: mov ecx, dword ptr [0xde1f54]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d0a70, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b797: call 0x8d0a70
        fr = (eax & eax) | 0; fk = 10; // 84b79c: test eax, eax
        if (fr === 0) { pc = 16; continue; } // 84b79e: je 0x84b871
        { pc = 6; continue; }
      case 6: // 84b7a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b7a4, R); }
        eax = m.s32((esi) >>> 0); // 84b7a4: mov eax, dword ptr [esi]
        ecx = m.s32(0xae23bc /*STAFF*/); // 84b7a6: mov ecx, dword ptr [0xae23bc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84b7ac: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84b7ae: push edi
        edx = (((eax + eax * 4) | 0)) | 0; // 84b7af: lea edx, [eax + eax*4]
        eax = (((eax + edx * 2) | 0)) | 0; // 84b7b2: lea eax, [eax + edx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 84b7b5: lea eax, [eax + eax*4]
        edx = (((ecx + eax * 2) | 0)) | 0; // 84b7b8: lea edx, [ecx + eax*2]
        ecx = m.s32(0xde1f54); // 84b7bb: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84b7c1: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d0780, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b7c2: call 0x8d0780
        m.w32((ebx) >>> 0, eax); // 84b7c7: mov dword ptr [ebx], eax
        ecx = m.s32((esi) >>> 0); // 84b7c9: mov ecx, dword ptr [esi]
        edx = (((ecx + ecx * 4) | 0)) | 0; // 84b7cb: lea edx, [ecx + ecx*4]
        ecx = (((ecx + edx * 2) | 0)) | 0; // 84b7ce: lea ecx, [ecx + edx*2]
        edx = m.s32(0xae23bc /*STAFF*/); // 84b7d1: mov edx, dword ptr [0xae23bc]
        ecx = (((ecx + ecx * 4) | 0)) | 0; // 84b7d7: lea ecx, [ecx + ecx*4]
        fa = eax; fb = m.s32((edx + ecx * 2 + 0x52) >>> 0); fk = 2; // 84b7da: cmp eax, dword ptr [edx + ecx*2 + 0x52]
        if (fa > fb) { pc = 16; continue; } // 84b7de: jg 0x84b871
        { pc = 7; continue; }
      case 7: // 84b7e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b7e4, R); }
        ecx = esi; // 84b7e4: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x867d30, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b7e6: call 0x867d30
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 84b7eb: movsx eax, al
        fa = eax; fb = 0xe; fk = 2; // 84b7ee: cmp eax, 0xe
        if ((fa >>> 0) > (fb >>> 0)) { pc = 16; continue; } // 84b7f1: ja 0x84b871
        { pc = 8; continue; }
      case 8: // 84b7f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b7f3, R); }
        ecx = 0; // 84b7f3: xor ecx, ecx
        ecx = (ecx & -256) | (((ROT(RO_84b8a0_1u, 0x84b8a0, 1, ((eax + 0x84b8a0) | 0))) & 0xff) << 0); // 84b7f5: mov cl, byte ptr [eax + 0x84b8a0]
        pc = JT_84b7fb[ecx >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 84b7fb: jmp dword ptr [ecx*4 + 0x84b888]
      case 9: // 84b802
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b802, R); }
        R.fpush(R.m.s32(((ebp + 0xb) | 0) >>> 0)); // 84b802: fild dword ptr [ebp + 0xb]
        R.fpush(R.m.s32(((ebp + 0x3) | 0) >>> 0)); // 84b805: fild dword ptr [ebp + 3]
        R.st[0] = R.st[0] * 0.5; // 84b808: fmul qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84b80e: fcompp
        eax = (eax & -65536) | R.sw(); // 84b810: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84b812: test ah, 0x41
        if (fr === 0) { pc = 17; continue; } // 84b815: je 0x84b87a
        { pc = 10; continue; }
      case 10: // 84b817
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b817, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b817: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b818: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b819: pop ebp
        eax = 0; // 84b81a: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b81c: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 84b81d: ret 0x10
      case 11: // 84b820
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b820, R); }
        R.fpush(R.m.s32(((ebp + 0xb) | 0) >>> 0)); // 84b820: fild dword ptr [ebp + 0xb]
        R.fpush(R.m.s32(((ebp + 0x3) | 0) >>> 0)); // 84b823: fild dword ptr [ebp + 3]
        R.st[0] = R.st[0] * 0.65; // 84b826: fmul qword ptr [0x96a5d0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84b82c: fcompp
        eax = (eax & -65536) | R.sw(); // 84b82e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84b830: test ah, 0x41
        if (fr === 0) { pc = 17; continue; } // 84b833: je 0x84b87a
        { pc = 12; continue; }
      case 12: // 84b835
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b835, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b835: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b836: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b837: pop ebp
        eax = 0; // 84b838: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b83a: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 84b83b: ret 0x10
      case 13: // 84b83e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b83e, R); }
        R.fpush(R.m.s32(((ebp + 0xb) | 0) >>> 0)); // 84b83e: fild dword ptr [ebp + 0xb]
        R.fpush(R.m.s32(((ebp + 0x3) | 0) >>> 0)); // 84b841: fild dword ptr [ebp + 3]
        R.st[0] = R.st[0] * 0.8; // 84b844: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84b84a: fcompp
        eax = (eax & -65536) | R.sw(); // 84b84c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84b84e: test ah, 0x41
        if (fr === 0) { pc = 17; continue; } // 84b851: je 0x84b87a
        { pc = 14; continue; }
      case 14: // 84b853
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b853, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b853: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b854: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b855: pop ebp
        eax = 0; // 84b856: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b858: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 84b859: ret 0x10
      case 15: // 84b85c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b85c, R); }
        R.fpush(R.m.s32(((ebp + 0xb) | 0) >>> 0)); // 84b85c: fild dword ptr [ebp + 0xb]
        R.fpush(R.m.s32(((ebp + 0x3) | 0) >>> 0)); // 84b85f: fild dword ptr [ebp + 3]
        R.st[0] = R.st[0] * 0.9; // 84b862: fmul qword ptr [0x9689d8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84b868: fcompp
        eax = (eax & -65536) | R.sw(); // 84b86a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84b86c: test ah, 0x41
        if (fr === 0) { pc = 17; continue; } // 84b86f: je 0x84b87a
        { pc = 16; continue; }
      case 16: // 84b871
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b871, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b871: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b872: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b873: pop ebp
        eax = 0; // 84b874: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b876: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 84b877: ret 0x10
      case 17: // 84b87a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b87a, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b87a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b87b: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b87c: pop ebp
        eax = 0x1; // 84b87d: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b882: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 84b883: ret 0x10
      default: throw new Error(`f_84b6f0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_84b6f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_84b6f0_0(R, 0);
  return R.rv;
}
f_84b6f0.shared = true;
