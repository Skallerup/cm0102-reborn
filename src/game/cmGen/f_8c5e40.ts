// 0x8c5e40 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 33 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 68d0d0=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 0, thisEcx: true, calleeClean: false };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };

function f_8c5e40_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8c5e40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e40, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c5e40: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8c5e41: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c5e42: push ebp
        ebp = m.s32((esp + 0x10 /*arg0*/) >>> 0); // 8c5e43: mov ebp, dword ptr [esp + 0x10]
        ebx = 0; // 8c5e47: xor ebx, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8c5e49: push edi
        fa = ebp; fb = ebx; fk = 2; // 8c5e4a: cmp ebp, ebx
        edi = ecx; // 8c5e4c: mov edi, ecx
        m.w32((esp + 0xc /*loc4*/) >>> 0, ebx); // 8c5e4e: mov dword ptr [esp + 0xc], ebx
        if (fa === fb) { pc = 3; continue; } // 8c5e52: je 0x8c5e6a
        { pc = 1; continue; }
      case 1: // 8c5e54
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e54, R); }
        eax = m.s32((ebp) >>> 0); // 8c5e54: mov eax, dword ptr [ebp]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 8c5e57: mov ecx, dword ptr [0xae2364]
        fa = eax; fb = ecx; fk = 2; // 8c5e5d: cmp eax, ecx
        if (fa < fb) { pc = 3; continue; } // 8c5e5f: jl 0x8c5e6a
        { pc = 2; continue; }
      case 2: // 8c5e61
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e61, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e61: pop edi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e62: pop ebp
        eax = 0; // 8c5e63: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e65: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e66: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c5e67: ret 8
      case 3: // 8c5e6a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e6a, R); }
        ecx = m.s32((ebp) >>> 0); // 8c5e6a: mov ecx, dword ptr [ebp]
        edx = m.s32((edi + 0x86e) >>> 0); // 8c5e6d: mov edx, dword ptr [edi + 0x86e]
        eax = (eax & -256) | (((m.u8((edx + ecx * 8 + 0x2) >>> 0)) & 0xff) << 0); // 8c5e73: mov al, byte ptr [edx + ecx*8 + 2]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8c5e77: test al, al
        if (fr !== 0) { pc = 5; continue; } // 8c5e79: jne 0x8c5e84
        { pc = 4; continue; }
      case 4: // 8c5e7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e7b, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e7b: pop edi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e7c: pop ebp
        eax = 0; // 8c5e7d: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e7f: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5e80: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c5e81: ret 8
      case 5: // 8c5e84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e84, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8c5e84: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c5e8a: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5e8b: call 0x4cf5a0
        fa = eax; fb = ebx; fk = 2; // 8c5e90: cmp eax, ebx
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8c5e92: mov dword ptr [0xae1080], eax
        if (fa === fb) { pc = 7; continue; } // 8c5e97: je 0x8c5eb3
        { pc = 6; continue; }
      case 6: // 8c5e99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5e99, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8c5e99: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8c5e9c: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 8c5ea2: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 8c5ea4: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8c5ea7: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8c5eaa: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 8c5eac: lea eax, [edx + ecx*4]
        fa = eax; fb = ebx; fk = 2; // 8c5eaf: cmp eax, ebx
        if (fa !== fb) { pc = 8; continue; } // 8c5eb1: jne 0x8c5ebc
        { pc = 7; continue; }
      case 7: // 8c5eb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5eb3, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5eb3: pop edi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5eb4: pop ebp
        eax = 0; // 8c5eb5: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5eb7: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5eb8: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c5eb9: ret 8
      case 8: // 8c5ebc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5ebc, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8c5ebc: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c5ec2: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5ec3: call 0x4cf5a0
        fa = eax; fb = ebx; fk = 2; // 8c5ec8: cmp eax, ebx
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8c5eca: mov dword ptr [0xae1080], eax
        if (fa === fb) { pc = 10; continue; } // 8c5ecf: je 0x8c5ee9
        { pc = 9; continue; }
      case 9: // 8c5ed1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5ed1, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8c5ed1: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8c5ed4: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 8c5eda: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8c5edd: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8c5ee0: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 8c5ee2: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 8c5ee4: lea eax, [edx + ecx*4]
        { pc = 11; continue; } // 8c5ee7: jmp 0x8c5eeb
      case 10: // 8c5ee9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5ee9, R); }
        eax = 0; // 8c5ee9: xor eax, eax
        { pc = 11; continue; }
      case 11: // 8c5eeb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5eeb, R); }
        eax = m.s32((eax) >>> 0); // 8c5eeb: mov eax, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c5eed: push esi
        esi = m.s32((edi) >>> 0); // 8c5eee: mov esi, dword ptr [edi]
        m.w32((esp + 0x18 /*arg0*/) >>> 0, eax); // 8c5ef0: mov dword ptr [esp + 0x18], eax
        eax = m.s32((edi + 0x4) >>> 0); // 8c5ef4: mov eax, dword ptr [edi + 4]
        fr = (eax & eax) | 0; fk = 10; // 8c5ef7: test eax, eax
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 32; continue; } // 8c5ef9: jle 0x8c5fb0
        { pc = 12; continue; }
      case 12: // 8c5eff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5eff, R); }
        ecx = m.s32((esi) >>> 0); // 8c5eff: mov ecx, dword ptr [esi]
        fr = (ecx & ecx) | 0; fk = 10; // 8c5f01: test ecx, ecx
        if (fr === 0) { pc = 31; continue; } // 8c5f03: je 0x8c5fa1
        { pc = 13; continue; }
      case 13: // 8c5f09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f09, R); }
        edx = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 8c5f09: mov edx, dword ptr [esp + 0x18]
        eax = m.s32((ecx + 0x8) >>> 0); // 8c5f0d: mov eax, dword ptr [ecx + 8]
        fa = eax; fb = edx; fk = 2; // 8c5f10: cmp eax, edx
        if (fa !== fb) { pc = 31; continue; } // 8c5f12: jne 0x8c5fa1
        { pc = 14; continue; }
      case 14: // 8c5f18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f18, R); }
        eax = (eax & -256) | (((m.u8((ecx + 0x2c) >>> 0)) & 0xff) << 0); // 8c5f18: mov al, byte ptr [ecx + 0x2c]
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8c5f1b: cmp al, 2
        if (fa === fb) { pc = 20; continue; } // 8c5f1d: je 0x8c5f33
        { pc = 15; continue; }
      case 15: // 8c5f1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f1f, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8c5f1f: cmp al, 3
        if (fa === fb) { pc = 20; continue; } // 8c5f21: je 0x8c5f33
        { pc = 16; continue; }
      case 16: // 8c5f23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f23, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 8c5f23: cmp al, 0x14
        if (fa === fb) { pc = 20; continue; } // 8c5f25: je 0x8c5f33
        { pc = 17; continue; }
      case 17: // 8c5f27
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f27, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8c5f27: cmp al, 0xf
        if (fa === fb) { pc = 21; continue; } // 8c5f29: je 0x8c5f37
        { pc = 18; continue; }
      case 18: // 8c5f2b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f2b, R); }
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 8c5f2b: cmp al, 0x10
        if (fa === fb) { pc = 20; continue; } // 8c5f2d: je 0x8c5f33
        { pc = 19; continue; }
      case 19: // 8c5f2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f2f, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8c5f2f: cmp al, 4
        if (fa !== fb) { pc = 22; continue; } // 8c5f31: jne 0x8c5f3d
        { pc = 20; continue; }
      case 20: // 8c5f33
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f33, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 8c5f33: cmp al, 0xf
        if (fa !== fb) { pc = 31; continue; } // 8c5f35: jne 0x8c5fa1
        { pc = 21; continue; }
      case 21: // 8c5f37
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f37, R); }
        fa = m.u8((ecx + 0x2e) >>> 0); fb = 0x3; fk = 0; // 8c5f37: cmp byte ptr [ecx + 0x2e], 3
        if (fa >= fb) { pc = 31; continue; } // 8c5f3b: jae 0x8c5fa1
        { pc = 22; continue; }
      case 22: // 8c5f3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f3d, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 8c5f3d: mov eax, dword ptr [ecx + 4]
        fr = (eax & eax) | 0; fk = 10; // 8c5f40: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 8c5f42: je 0x8c5f8a
        { pc = 23; continue; }
      case 23: // 8c5f44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f44, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 8c5f44: mov ecx, dword ptr [eax + 2]
        m.w32((eax + 0xa) >>> 0, ecx); // 8c5f47: mov dword ptr [eax + 0xa], ecx
        edx = m.s32((esi) >>> 0); // 8c5f4a: mov edx, dword ptr [esi]
        ecx = m.s32((edx + 0x4) >>> 0); // 8c5f4c: mov ecx, dword ptr [edx + 4]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5f4f: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8c5f54: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 8c5f56: je 0x8c5f8a
        { pc = 24; continue; }
      case 24: // 8c5f58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f58, R); }
        eax = m.s32((eax) >>> 0); // 8c5f58: mov eax, dword ptr [eax]
        ecx = m.s32((ebp) >>> 0); // 8c5f5a: mov ecx, dword ptr [ebp]
        fa = eax; fb = ecx; fk = 2; // 8c5f5d: cmp eax, ecx
        if (fa === fb) { pc = 27; continue; } // 8c5f5f: je 0x8c5f71
        { pc = 25; continue; }
      case 25: // 8c5f61
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f61, R); }
        ecx = m.s32((esi) >>> 0); // 8c5f61: mov ecx, dword ptr [esi]
        ecx = m.s32((ecx + 0x4) >>> 0); // 8c5f63: mov ecx, dword ptr [ecx + 4]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5f66: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 8c5f6b: test eax, eax
        if (fr !== 0) { pc = 24; continue; } // 8c5f6d: jne 0x8c5f58
        { pc = 26; continue; }
      case 26: // 8c5f6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f6f, R); }
        { pc = 30; continue; } // 8c5f6f: jmp 0x8c5f8a
      case 27: // 8c5f71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f71, R); }
        ecx = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 8c5f71: mov ecx, dword ptr [esp + 0x1c]
        fr = (ecx & ecx) | 0; fk = 10; // 8c5f75: test ecx, ecx
        if (fr === 0) { pc = 29; continue; } // 8c5f77: je 0x8c5f86
        { pc = 28; continue; }
      case 28: // 8c5f79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f79, R); }
        edx = m.s32((esi) >>> 0); // 8c5f79: mov edx, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 8c5f7b: push 4
        edx = ((edx + 0x20) | 0) | 0; // 8c5f7d: add edx, 0x20
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8c5f80: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d0d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c5f81: call 0x68d0d0
        { pc = 29; continue; }
      case 29: // 8c5f86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f86, R); }
        m.w32((esp + 0x10 /*loc4*/) >>> 0, (m.s32((esp + 0x10 /*loc4*/) >>> 0) + 1) | 0); // 8c5f86: inc dword ptr [esp + 0x10]
        { pc = 30; continue; }
      case 30: // 8c5f8a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5f8a, R); }
        eax = m.s32((ebp) >>> 0); // 8c5f8a: mov eax, dword ptr [ebp]
        ecx = m.s32((edi + 0x86e) >>> 0); // 8c5f8d: mov ecx, dword ptr [edi + 0x86e]
        edx = 0; // 8c5f93: xor edx, edx
        edx = (edx & -256) | (((m.u8((ecx + eax * 8 + 0x2) >>> 0)) & 0xff) << 0); // 8c5f95: mov dl, byte ptr [ecx + eax*8 + 2]
        eax = m.s32((esp + 0x10 /*loc4*/) >>> 0); // 8c5f99: mov eax, dword ptr [esp + 0x10]
        fa = eax; fb = edx; fk = 2; // 8c5f9d: cmp eax, edx
        if (fa === fb) { pc = 32; continue; } // 8c5f9f: je 0x8c5fb0
        { pc = 31; continue; }
      case 31: // 8c5fa1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5fa1, R); }
        eax = m.s32((edi + 0x4) >>> 0); // 8c5fa1: mov eax, dword ptr [edi + 4]
        ebx = ((ebx + 1) | 0) | 0; // 8c5fa4: inc ebx
        esi = ((esi + 0x4) | 0) | 0; // 8c5fa5: add esi, 4
        fa = ebx; fb = eax; fk = 2; // 8c5fa8: cmp ebx, eax
        if (fa < fb) { pc = 12; continue; } // 8c5faa: jl 0x8c5eff
        { pc = 32; continue; }
      case 32: // 8c5fb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c5fb0, R); }
        eax = m.s32((esp + 0x10 /*loc4*/) >>> 0); // 8c5fb0: mov eax, dword ptr [esp + 0x10]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fb4: pop esi
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fb5: pop edi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fb6: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fb7: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c5fb8: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 8c5fb9: ret 8
      default: throw new Error(`f_8c5e40: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8c5e40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8c5e40_0(R, 0);
  return R.rv;
}
f_8c5e40.shared = true;
