// 0x8cca10 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 23 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d040=0t, 68d080=0t, 68d1b0=0t, 8c5cf0=3tc, 8c5e40=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 3, thisEcx: true, calleeClean: true };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };

function f_8cca10_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8cca10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca10, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8cca10: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x963e98); // 8cca12: push 0x963e98
        eax = 0; // 8cca17: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8cca1d: push eax
        /* fs */ // 8cca1e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x10) | 0) | 0; // 8cca25: sub esp, 0x10
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8cca28: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8cca29: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8cca2a: push esi
        esi = ecx; // 8cca2b: mov esi, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8cca2d: push edi
        ecx = (((esp + 0x10) | 0)) | 0; // 8cca2e: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d020, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cca32: call 0x68d020
        ebp = m.s32((esp + 0x30 /*arg0*/) >>> 0); // 8cca37: mov ebp, dword ptr [esp + 0x30]
        ecx = m.s32((esi + 0x86e) >>> 0); // 8cca3b: mov ecx, dword ptr [esi + 0x86e]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, 0x0); // 8cca41: mov dword ptr [esp + 0x28], 0
        eax = m.s32((ebp) >>> 0); // 8cca49: mov eax, dword ptr [ebp]
        fr = (m.u8((ecx + eax * 8) >>> 0) & 0x10) & 0xff; fk = 8; // 8cca4c: test byte ptr [ecx + eax*8], 0x10
        if (fr === 0) { pc = 12; continue; } // 8cca50: je 0x8ccb02
        { pc = 1; continue; }
      case 1: // 8cca56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca56, R); }
        edx = (((esp + 0x10) | 0)) | 0; // 8cca56: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8cca5a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8cca5c: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8cca5d: push ebp
        ecx = esi; // 8cca5e: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c5cf0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cca60: call 0x8c5cf0
        fr = (eax & eax) | 0; fk = 10; // 8cca65: test eax, eax
        ebx = (ebx & -256) | (((0x13) & 0xff) << 0); // 8cca67: mov bl, 0x13
        if (fr === 0) { pc = 7; continue; } // 8cca69: je 0x8ccaa6
        { pc = 2; continue; }
      case 2: // 8cca6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca6b, R); }
        eax = m.s32((esp + 0x12 /*loc1a*/) >>> 0); // 8cca6b: mov eax, dword ptr [esp + 0x12]
        ecx = (((esp + 0x10) | 0)) | 0; // 8cca6f: lea ecx, [esp + 0x10]
        m.w32((esp + 0x1a /*loc12*/) >>> 0, eax); // 8cca73: mov dword ptr [esp + 0x1a], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cca77: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8cca7c: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 8cca7e: je 0x8ccaa6
        { pc = 3; continue; }
      case 3: // 8cca80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca80, R); }
        ecx = m.s32((eax) >>> 0); // 8cca80: mov ecx, dword ptr [eax]
        edx = m.s32((esi) >>> 0); // 8cca82: mov edx, dword ptr [esi]
        ecx = m.s32((edx + ecx * 4) >>> 0); // 8cca84: mov ecx, dword ptr [edx + ecx*4]
        fa = m.u8((ecx + 0x2c) >>> 0); fb = (ebx & 0xff); fk = 0; // 8cca87: cmp byte ptr [ecx + 0x2c], bl
        if (fa === fb) { pc = 6; continue; } // 8cca8a: je 0x8cca9b
        { pc = 4; continue; }
      case 4: // 8cca8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca8c, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8cca8c: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8cca90: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8cca95: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 8cca97: jne 0x8cca80
        { pc = 5; continue; }
      case 5: // 8cca99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca99, R); }
        { pc = 7; continue; } // 8cca99: jmp 0x8ccaa6
      case 6: // 8cca9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8cca9b, R); }
        edi = m.s32((eax) >>> 0); // 8cca9b: mov edi, dword ptr [eax]
        fa = edi; fb = -1; fk = 2; // 8cca9d: cmp edi, -1
        if (fa !== fb) { pc = 15; continue; } // 8ccaa0: jne 0x8ccb31
        { pc = 7; continue; }
      case 7: // 8ccaa6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccaa6, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ccaa6: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d080, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccaaa: call 0x68d080
        edx = (((esp + 0x10) | 0)) | 0; // 8ccaaf: lea edx, [esp + 0x10]
        ecx = esi; // 8ccab3: mov ecx, esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8ccab5: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8ccab6: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c5e40, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccab7: call 0x8c5e40
        fr = (eax & eax) | 0; fk = 10; // 8ccabc: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 8ccabe: je 0x8ccaee
        { pc = 8; continue; }
      case 8: // 8ccac0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccac0, R); }
        eax = m.s32((esp + 0x12 /*loc1a*/) >>> 0); // 8ccac0: mov eax, dword ptr [esp + 0x12]
        ecx = (((esp + 0x10) | 0)) | 0; // 8ccac4: lea ecx, [esp + 0x10]
        m.w32((esp + 0x1a /*loc12*/) >>> 0, eax); // 8ccac8: mov dword ptr [esp + 0x1a], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccacc: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ccad1: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 8ccad3: je 0x8ccaee
        { pc = 9; continue; }
      case 9: // 8ccad5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccad5, R); }
        ecx = m.s32((eax) >>> 0); // 8ccad5: mov ecx, dword ptr [eax]
        edx = m.s32((esi) >>> 0); // 8ccad7: mov edx, dword ptr [esi]
        ecx = m.s32((edx + ecx * 4) >>> 0); // 8ccad9: mov ecx, dword ptr [edx + ecx*4]
        fa = m.u8((ecx + 0x2c) >>> 0); fb = (ebx & 0xff); fk = 0; // 8ccadc: cmp byte ptr [ecx + 0x2c], bl
        if (fa === fb) { pc = 14; continue; } // 8ccadf: je 0x8ccb2a
        { pc = 10; continue; }
      case 10: // 8ccae1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccae1, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ccae1: lea ecx, [esp + 0x10]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccae5: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8ccaea: test eax, eax
        if (fr !== 0) { pc = 9; continue; } // 8ccaec: jne 0x8ccad5
        { pc = 11; continue; }
      case 11: // 8ccaee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccaee, R); }
        ecx = m.s32((ebp) >>> 0); // 8ccaee: mov ecx, dword ptr [ebp]
        edx = m.s32((esi + 0x86e) >>> 0); // 8ccaf1: mov edx, dword ptr [esi + 0x86e]
        eax = (((edx + ecx * 8) | 0)) | 0; // 8ccaf7: lea eax, [edx + ecx*8]
        ecx = (ecx & -256) | (((m.u8((edx + ecx * 8) >>> 0)) & 0xff) << 0); // 8ccafa: mov cl, byte ptr [edx + ecx*8]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xef) & 0xff) & 0xff) << 0); // 8ccafd: and cl, 0xef
        m.w8((eax) >>> 0, (ecx & 0xff)); // 8ccb00: mov byte ptr [eax], cl
        { pc = 12; continue; }
      case 12: // 8ccb02
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb02, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ccb02: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8ccb06: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccb0e: call 0x68d040
        eax = 0; // 8ccb13: xor eax, eax
        { pc = 13; continue; }
      case 13: // 8ccb15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb15, R); }
        ecx = m.s32((esp + 0x20 /*locc*/) >>> 0); // 8ccb15: mov ecx, dword ptr [esp + 0x20]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccb19: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccb1a: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccb1b: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8ccb1c: pop ebx
        /* fs */ // 8ccb1d: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x1c) | 0) | 0; // 8ccb24: add esp, 0x1c
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8ccb27: ret 8
      case 14: // 8ccb2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb2a, R); }
        edi = m.s32((eax) >>> 0); // 8ccb2a: mov edi, dword ptr [eax]
        fa = edi; fb = -1; fk = 2; // 8ccb2c: cmp edi, -1
        if (fa === fb) { pc = 11; continue; } // 8ccb2f: je 0x8ccaee
        { pc = 15; continue; }
      case 15: // 8ccb31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb31, R); }
        ebx = m.s32((esp + 0x34 /*arg1*/) >>> 0); // 8ccb31: mov ebx, dword ptr [esp + 0x34]
        fr = (ebx & ebx) | 0; fk = 10; // 8ccb35: test ebx, ebx
        if (fr === 0) { pc = 22; continue; } // 8ccb37: je 0x8ccb64
        { pc = 16; continue; }
      case 16: // 8ccb39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb39, R); }
        edx = m.s32((esi + 0x928) >>> 0); // 8ccb39: mov edx, dword ptr [esi + 0x928]
        eax = 0; // 8ccb3f: xor eax, eax
        fr = (edx & edx) | 0; fk = 10; // 8ccb41: test edx, edx
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 22; continue; } // 8ccb43: jle 0x8ccb64
        { pc = 17; continue; }
      case 17: // 8ccb45
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb45, R); }
        esi = m.s32((esi + 0x920) >>> 0); // 8ccb45: mov esi, dword ptr [esi + 0x920]
        ecx = (((esi + 0x8) | 0)) | 0; // 8ccb4b: lea ecx, [esi + 8]
        { pc = 18; continue; }
      case 18: // 8ccb4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb4e, R); }
        fa = m.s32((ecx) >>> 0); fb = edi; fk = 2; // 8ccb4e: cmp dword ptr [ecx], edi
        if (fa === fb) { pc = 21; continue; } // 8ccb50: je 0x8ccb5c
        { pc = 19; continue; }
      case 19: // 8ccb52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb52, R); }
        eax = ((eax + 1) | 0) | 0; // 8ccb52: inc eax
        ecx = ((ecx + 0xc) | 0) | 0; // 8ccb53: add ecx, 0xc
        fa = eax; fb = edx; fk = 2; // 8ccb56: cmp eax, edx
        if (fa < fb) { pc = 18; continue; } // 8ccb58: jl 0x8ccb4e
        { pc = 20; continue; }
      case 20: // 8ccb5a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb5a, R); }
        { pc = 22; continue; } // 8ccb5a: jmp 0x8ccb64
      case 21: // 8ccb5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb5c, R); }
        edx = (((eax + eax * 2) | 0)) | 0; // 8ccb5c: lea edx, [eax + eax*2]
        eax = (((esi + edx * 4) | 0)) | 0; // 8ccb5f: lea eax, [esi + edx*4]
        m.w32((ebx) >>> 0, eax); // 8ccb62: mov dword ptr [ebx], eax
        { pc = 22; continue; }
      case 22: // 8ccb64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8ccb64, R); }
        ecx = (((esp + 0x10) | 0)) | 0; // 8ccb64: lea ecx, [esp + 0x10]
        m.w32((esp + 0x28 /*loc4*/) >>> 0, -1); // 8ccb68: mov dword ptr [esp + 0x28], 0xffffffff
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d040, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8ccb70: call 0x68d040
        eax = 0x1; // 8ccb75: mov eax, 1
        { pc = 13; continue; } // 8ccb7a: jmp 0x8ccb15
      default: throw new Error(`f_8cca10: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8cca10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8cca10_0(R, 0);
  return R.rv;
}
f_8cca10.shared = true;
