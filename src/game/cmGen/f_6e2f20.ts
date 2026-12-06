// 0x6e2f20 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 756 blokke i 8 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4cf5f0=2tc, 53b900=1, 5407e0=0, 5444a0=2, 547810=2, 547840=2, 547d30=2, 547d60=2, 54c8e0=2tc, 54cdb0=2tc, 5b7d20=4, 5fd210=1c, 5fd480=1c, 5fea50=2c, 62c3d0=1c, 62c590=2tc, 62ed70=1tc, 6e86d0=5t, 7c1950=1c, 7c1e30=4tcf, 7c6830=4tc, 8c7260=1c, 8c7560=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const JT_6e4f53 = new Int32Array([517, 515, 513, 511, 509, 507, 505, 503, 501, 498]);
const JT_6e5c1f = new Int32Array([647, 653, 654, 667, 667, 667, 665]);
const JT_6e5e4a = new Int32Array([676, 676, 676, 686, 686, 687, 687, 686]);
const CV0 = { n: 2, thisEcx: true, calleeClean: true };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 4, thisEcx: false, calleeClean: false };
const CV3 = { n: 1, thisEcx: false, calleeClean: true };
const CV4 = { n: 1, thisEcx: false, calleeClean: false };
const CV5 = { n: 4, thisEcx: true, calleeClean: true, float: true };
const CV6 = { n: 5, thisEcx: true, calleeClean: false };
const CV7 = { n: 2, thisEcx: false, calleeClean: false };
const CV8 = { n: 1, thisEcx: true, calleeClean: true };
const CV9 = { n: 4, thisEcx: true, calleeClean: true };
const CV10 = { n: 3, thisEcx: true, calleeClean: true };
const CV11 = { n: 2, thisEcx: false, calleeClean: true };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]);

function f_6e2f20_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 6e2f20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f20, R); }
        esp = ((esp - 0x50) | 0) | 0; // 6e2f20: sub esp, 0x50
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2f23: push ebx
        ebx = m.s32((esp + 0x58 /*arg0*/) >>> 0); // 6e2f24: mov ebx, dword ptr [esp + 0x58]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e2f28: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e2f29: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e2f2a: push edi
        edx = 0; // 6e2f2b: xor edx, edx
        edi = 0; // 6e2f2d: xor edi, edi
        ebp = 0; // 6e2f2f: xor ebp, ebp
        fa = ebx; fb = edx; fk = 2; // 6e2f31: cmp ebx, edx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e2f33: mov dword ptr [esp + 0x14], edx
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e2f37: mov dword ptr [esp + 0x18], edi
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, 0x0); // 6e2f3b: mov byte ptr [esp + 0x12], 0
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edx); // 6e2f40: mov dword ptr [esp + 0x1c], edx
        m.w32((esp + 0x34 /*loc2c*/) >>> 0, -1); // 6e2f44: mov dword ptr [esp + 0x34], 0xffffffff
        m.w8((esp + 0x13 /*loc4d*/) >>> 0, 0x0); // 6e2f4c: mov byte ptr [esp + 0x13], 0
        m.w32((esp + 0x44 /*loc1c*/) >>> 0, 0x2710); // 6e2f51: mov dword ptr [esp + 0x44], 0x2710
        m.w32((esp + 0x3c /*loc24*/) >>> 0, 0x64); // 6e2f59: mov dword ptr [esp + 0x3c], 0x64
        if (fa !== fb) { pc = 2; continue; } // 6e2f61: jne 0x6e2f70
        { pc = 1; continue; }
      case 1: // 6e2f63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f63, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f63: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f64: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f65: pop ebp
        eax = -10000; // 6e2f66: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f6b: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e2f6c: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e2f6f: ret
      case 2: // 6e2f70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f70, R); }
        esi = m.s32((esp + 0x68 /*arg1*/) >>> 0); // 6e2f70: mov esi, dword ptr [esp + 0x68]
        fa = esi; fb = edx; fk = 2; // 6e2f74: cmp esi, edx
        if (fa !== fb) { pc = 4; continue; } // 6e2f76: jne 0x6e2f85
        { pc = 3; continue; }
      case 3: // 6e2f78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f78, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f78: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f79: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f7a: pop ebp
        eax = -10000; // 6e2f7b: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e2f80: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e2f81: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e2f84: ret
      case 4: // 6e2f85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f85, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 6e2f85: mov ecx, dword ptr [0xae1050]
        eax = (eax & -256) | (((m.u8((ebx + 0x18) >>> 0)) & 0xff) << 0); // 6e2f8b: mov al, byte ptr [ebx + 0x18]
        fa = ecx; fb = edx; fk = 2; // 6e2f8e: cmp ecx, edx
        m.w8((esp + 0x68 /*arg1*/) >>> 0, (eax & 0xff)); // 6e2f90: mov byte ptr [esp + 0x68], al
        if (fa === fb) { pc = 6; continue; } // 6e2f94: je 0x6e2fa9
        { pc = 5; continue; }
      case 5: // 6e2f96
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2f96, R); }
        edx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e2f96: mov edx, dword ptr [esp + 0x78]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2f9a: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2f9b: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2f9c: call 0x4cf5f0
        m.w32((esp + 0x30 /*loc30*/) >>> 0, eax); // 6e2fa1: mov dword ptr [esp + 0x30], eax
        edx = 0; // 6e2fa5: xor edx, edx
        { pc = 7; continue; } // 6e2fa7: jmp 0x6e2fad
      case 6: // 6e2fa9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2fa9, R); }
        m.w32((esp + 0x30 /*loc30*/) >>> 0, edx); // 6e2fa9: mov dword ptr [esp + 0x30], edx
        { pc = 7; continue; }
      case 7: // 6e2fad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2fad, R); }
        ecx = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e2fad: mov ecx, dword ptr [esp + 0x74]
        eax = ecx; // 6e2fb1: mov eax, ecx
        fr = (eax & 0x800) | 0; fk = 10; eax = (fr) | 0; // 6e2fb3: and eax, 0x800
        m.w32((esp + 0x40 /*loc20*/) >>> 0, eax); // 6e2fb8: mov dword ptr [esp + 0x40], eax
        if (fr === 0) { pc = 9; continue; } // 6e2fbc: je 0x6e2fc6
        { pc = 8; continue; }
      case 8: // 6e2fbe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2fbe, R); }
        fr = (ecx & 0x210000) | 0; fk = 10; // 6e2fbe: test ecx, 0x210000
        if (fr === 0) { pc = 10; continue; } // 6e2fc4: je 0x6e2ff1
        { pc = 9; continue; }
      case 9: // 6e2fc6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2fc6, R); }
        ecx = m.s32(0xb63d28); // 6e2fc6: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e2fcc: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e2fcd: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c590, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e2fce: call 0x62c590
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e2fd3: movsx ecx, ax
        m.w32((esp + 0x44 /*loc1c*/) >>> 0, eax); // 6e2fd6: mov dword ptr [esp + 0x44], eax
        eax = 0x51eb851f; // 6e2fda: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e2fdf: imul ecx
        edx = (edx >> 5) | 0; // 6e2fe1: sar edx, 5
        eax = edx; // 6e2fe4: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e2fe6: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e2fe9: add edx, eax
        m.w32((esp + 0x3c /*loc24*/) >>> 0, edx); // 6e2feb: mov dword ptr [esp + 0x3c], edx
        edx = 0; // 6e2fef: xor edx, edx
        { pc = 10; continue; }
      case 10: // 6e2ff1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ff1, R); }
        fa = m.s32((esp + 0x9c /*arg14*/) >>> 0); fb = edx; fk = 2; // 6e2ff1: cmp dword ptr [esp + 0x9c], edx
        if (fa === fb) { pc = 12; continue; } // 6e2ff8: je 0x6e3003
        { pc = 11; continue; }
      case 11: // 6e2ffa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e2ffa, R); }
        m.w32((esp + 0x84 /*arg8*/) >>> 0, edx); // 6e2ffa: mov dword ptr [esp + 0x84], edx
        { pc = 13; continue; } // 6e3001: jmp 0x6e300d
      case 12: // 6e3003
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3003, R); }
        fa = m.s32((esp + 0x84 /*arg8*/) >>> 0); fb = -1; fk = 2; // 6e3003: cmp dword ptr [esp + 0x84], -1
        if (fa <= fb) { pc = 14; continue; } // 6e300b: jle 0x6e3012
        { pc = 13; continue; }
      case 13: // 6e300d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e300d, R); }
        m.w8((esp + 0x13 /*loc4d*/) >>> 0, 0x1); // 6e300d: mov byte ptr [esp + 0x13], 1
        { pc = 14; continue; }
      case 14: // 6e3012
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3012, R); }
        eax = m.s32((esp + 0x7c /*arg6*/) >>> 0); // 6e3012: mov eax, dword ptr [esp + 0x7c]
        ecx = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e3016: mov ecx, dword ptr [esp + 0x80]
        fa = eax; fb = edx; fk = 2; // 6e301d: cmp eax, edx
        if (fa === fb) { pc = 16; continue; } // 6e301f: je 0x6e302d
        { pc = 15; continue; }
      case 15: // 6e3021
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3021, R); }
        ecx = m.s32((eax + 0x1f) >>> 0); // 6e3021: mov ecx, dword ptr [eax + 0x1f]
        eax = m.s32((eax + 0x1b) >>> 0); // 6e3024: mov eax, dword ptr [eax + 0x1b]
        m.w32((esp + 0x20 /*loc40*/) >>> 0, ecx); // 6e3027: mov dword ptr [esp + 0x20], ecx
        { pc = 22; continue; } // 6e302b: jmp 0x6e305d
      case 16: // 6e302d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e302d, R); }
        fa = ecx; fb = edx; fk = 2; // 6e302d: cmp ecx, edx
        if (fa === fb) { pc = 18; continue; } // 6e302f: je 0x6e303c
        { pc = 17; continue; }
      case 17: // 6e3031
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3031, R); }
        eax = m.s32((ecx + 0x69) >>> 0); // 6e3031: mov eax, dword ptr [ecx + 0x69]
        m.w32((esp + 0x20 /*loc40*/) >>> 0, eax); // 6e3034: mov dword ptr [esp + 0x20], eax
        eax = ecx; // 6e3038: mov eax, ecx
        { pc = 22; continue; } // 6e303a: jmp 0x6e305d
      case 18: // 6e303c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e303c, R); }
        eax = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e303c: mov eax, dword ptr [esp + 0x78]
        fa = eax; fb = edx; fk = 2; // 6e3040: cmp eax, edx
        if (fa === fb) { pc = 21; continue; } // 6e3042: je 0x6e3057
        { pc = 19; continue; }
      case 19: // 6e3044
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3044, R); }
        eax = m.s32((eax + 0xcf) >>> 0); // 6e3044: mov eax, dword ptr [eax + 0xcf]
        fa = eax; fb = edx; fk = 2; // 6e304a: cmp eax, edx
        if (fa === fb) { pc = 21; continue; } // 6e304c: je 0x6e3057
        { pc = 20; continue; }
      case 20: // 6e304e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e304e, R); }
        ecx = m.s32((eax + 0x69) >>> 0); // 6e304e: mov ecx, dword ptr [eax + 0x69]
        m.w32((esp + 0x20 /*loc40*/) >>> 0, ecx); // 6e3051: mov dword ptr [esp + 0x20], ecx
        { pc = 22; continue; } // 6e3055: jmp 0x6e305d
      case 21: // 6e3057
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3057, R); }
        m.w32((esp + 0x20 /*loc40*/) >>> 0, edx); // 6e3057: mov dword ptr [esp + 0x20], edx
        eax = 0; // 6e305b: xor eax, eax
        { pc = 22; continue; }
      case 22: // 6e305d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e305d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e305d: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e305e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e305f: push ebx
        m.w32((esp + 0x38 /*loc34*/) >>> 0, eax); // 6e3060: mov dword ptr [esp + 0x38], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3064: call 0x5407e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e3069: push esi
        m.w32((esp + 0x38 /*loc38*/) >>> 0, eax); // 6e306a: mov dword ptr [esp + 0x38], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5b7d20, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e306e: call 0x5b7d20
        esp = ((esp + 0x10) | 0) | 0; // 6e3073: add esp, 0x10
        m.w32((esp + 0x24 /*loc3c*/) >>> 0, eax); // 6e3076: mov dword ptr [esp + 0x24], eax
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e307a: test ax, ax
        if (fr !== 0) { pc = 24; continue; } // 6e307d: jne 0x6e3088
        { pc = 23; continue; }
      case 23: // 6e307f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e307f, R); }
        edi = -100; // 6e307f: mov edi, 0xffffff9c
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e3084: mov dword ptr [esp + 0x18], edi
        { pc = 24; continue; }
      case 24: // 6e3088
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3088, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e3088: mov eax, dword ptr [esp + 0x74]
        ebx = m.s32((esp + 0x70 /*arg3*/) >>> 0); // 6e308c: mov ebx, dword ptr [esp + 0x70]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e3090: mov edx, dword ptr [esp + 0x98]
        fr = (((eax >>> 8) & 0xff) & 0x4) & 0xff; fk = 8; // 6e3097: test ah, 4
        if (fr !== 0) { pc = 111; continue; } // 6e309a: jne 0x6e341f
        { pc = 25; continue; }
      case 25: // 6e30a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30a0, R); }
        fr = ((ebx & 0xff) & 0x1) & 0xff; fk = 8; // 6e30a0: test bl, 1
        if (fr === 0) { pc = 27; continue; } // 6e30a3: je 0x6e30ba
        { pc = 26; continue; }
      case 26: // 6e30a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30a5, R); }
        eax = (((m.u8((esi + 0xf) >>> 0)) << 24 >> 24)) | 0; // 6e30a5: movsx eax, byte ptr [esi + 0xf]
        ecx = eax; // 6e30a9: mov ecx, eax
        ecx = (Math.imul(eax, ecx)) | 0; // 6e30ab: imul ecx, eax
        edi = (((edi + ecx + -0x12c) | 0)) | 0; // 6e30ae: lea edi, [edi + ecx - 0x12c]
        { pc = 77; continue; } // 6e30b5: jmp 0x6e32b2
      case 27: // 6e30ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30ba, R); }
        fr = (m.u8((esp + 0x24 /*loc3c*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e30ba: test byte ptr [esp + 0x24], 1
        if (fr === 0) { pc = 29; continue; } // 6e30bf: je 0x6e30cc
        { pc = 28; continue; }
      case 28: // 6e30c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30c1, R); }
        edi = ((edi - 0xc8) | 0) | 0; // 6e30c1: sub edi, 0xc8
        { pc = 77; continue; } // 6e30c7: jmp 0x6e32b2
      case 29: // 6e30cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30cc, R); }
        fr = ((ebx & 0xff) & 0x2) & 0xff; fk = 8; // 6e30cc: test bl, 2
        if (fr === 0) { pc = 31; continue; } // 6e30cf: je 0x6e30e1
        { pc = 30; continue; }
      case 30: // 6e30d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30d1, R); }
        eax = (((m.u8((esi + 0x10) >>> 0)) << 24 >> 24)) | 0; // 6e30d1: movsx eax, byte ptr [esi + 0x10]
        edi = ((edi + m.s32((eax * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e30d5: add edi, dword ptr [eax*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e30dc: jmp 0x6e32b2
      case 31: // 6e30e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30e1, R); }
        fr = ((ebx & 0xff) & 0x4) & 0xff; fk = 8; // 6e30e1: test bl, 4
        if (fr === 0) { pc = 33; continue; } // 6e30e4: je 0x6e30f6
        { pc = 32; continue; }
      case 32: // 6e30e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30e6, R); }
        ecx = (((m.u8((esi + 0x11) >>> 0)) << 24 >> 24)) | 0; // 6e30e6: movsx ecx, byte ptr [esi + 0x11]
        edi = ((edi + m.s32((ecx * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e30ea: add edi, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e30f1: jmp 0x6e32b2
      case 33: // 6e30f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30f6, R); }
        fa = (ebx & 0xffff); fb = 0x8; fk = 1; // 6e30f6: cmp bx, 8
        if (fa !== fb) { pc = 41; continue; } // 6e30fa: jne 0x6e3129
        { pc = 34; continue; }
      case 34: // 6e30fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e30fc, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x16) >>> 0)) & 0xff) << 0); // 6e30fc: mov al, byte ptr [esi + 0x16]
        ecx = (ecx & -256) | (((m.u8((esi + 0x11) >>> 0)) & 0xff) << 0); // 6e30ff: mov cl, byte ptr [esi + 0x11]
        fa = (ecx & 0xff); fb = (eax & 0xff); fk = 0; // 6e3102: cmp cl, al
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 36; continue; } // 6e3104: jle 0x6e3108
        { pc = 35; continue; }
      case 35: // 6e3106
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3106, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e3106: mov al, cl
        { pc = 36; continue; }
      case 36: // 6e3108
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3108, R); }
        ecx = (ecx & -256) | (((m.u8((esi + 0x12) >>> 0)) & 0xff) << 0); // 6e3108: mov cl, byte ptr [esi + 0x12]
        fa = (ecx & 0xff); fb = (eax & 0xff); fk = 0; // 6e310b: cmp cl, al
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 38; continue; } // 6e310d: jle 0x6e3111
        { pc = 37; continue; }
      case 37: // 6e310f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e310f, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e310f: mov al, cl
        { pc = 38; continue; }
      case 38: // 6e3111
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3111, R); }
        ecx = (ecx & -256) | (((m.u8((esi + 0x13) >>> 0)) & 0xff) << 0); // 6e3111: mov cl, byte ptr [esi + 0x13]
        fa = (ecx & 0xff); fb = (eax & 0xff); fk = 0; // 6e3114: cmp cl, al
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 40; continue; } // 6e3116: jle 0x6e311a
        { pc = 39; continue; }
      case 39: // 6e3118
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3118, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e3118: mov al, cl
        { pc = 40; continue; }
      case 40: // 6e311a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e311a, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e311a: movsx eax, al
        edi = ((edi + m.s32((eax * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e311d: add edi, dword ptr [eax*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e3124: jmp 0x6e32b2
      case 41: // 6e3129
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3129, R); }
        fr = ((ebx & 0xff) & 0x8) & 0xff; fk = 8; // 6e3129: test bl, 8
        if (fr === 0) { pc = 46; continue; } // 6e312c: je 0x6e3160
        { pc = 42; continue; }
      case 42: // 6e312e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e312e, R); }
        ecx = ebx; // 6e312e: mov ecx, ebx
        ecx = (ecx & 0x800) | 0; // 6e3130: and ecx, 0x800
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e3136: test cx, cx
        if (fr !== 0) { pc = 45; continue; } // 6e3139: jne 0x6e3150
        { pc = 43; continue; }
      case 43: // 6e313b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e313b, R); }
        fr = ((ebx & 0xff) & 0x80) & 0xff; fk = 8; // 6e313b: test bl, 0x80
        if (fr !== 0) { pc = 45; continue; } // 6e313e: jne 0x6e3150
        { pc = 44; continue; }
      case 44: // 6e3140
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3140, R); }
        eax = (((m.u8((esi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 6e3140: movsx eax, byte ptr [esi + 0x12]
        edi = ((edi + m.s32((eax * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e3144: add edi, dword ptr [eax*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e314b: jmp 0x6e32b2
      case 45: // 6e3150
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3150, R); }
        ecx = (((m.u8((esi + 0x16) >>> 0)) << 24 >> 24)) | 0; // 6e3150: movsx ecx, byte ptr [esi + 0x16]
        edi = ((edi + m.s32((ecx * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e3154: add edi, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e315b: jmp 0x6e32b2
      case 46: // 6e3160
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3160, R); }
        fr = ((ebx & 0xff) & 0x10) & 0xff; fk = 8; // 6e3160: test bl, 0x10
        if (fr === 0) { pc = 67; continue; } // 6e3163: je 0x6e322a
        { pc = 47; continue; }
      case 47: // 6e3169
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3169, R); }
        eax = ebx; // 6e3169: mov eax, ebx
        eax = (eax & 0x800) | 0; // 6e316b: and eax, 0x800
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e3170: test ax, ax
        if (fr !== 0) { pc = 64; continue; } // 6e3173: jne 0x6e320f
        { pc = 48; continue; }
      case 48: // 6e3179
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3179, R); }
        fr = ((ebx & 0xff) & 0x80) & 0xff; fk = 8; // 6e3179: test bl, 0x80
        if (fr !== 0) { pc = 64; continue; } // 6e317c: jne 0x6e320f
        { pc = 49; continue; }
      case 49: // 6e3182
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3182, R); }
        fa = (ebx & 0xffff); fb = 0x10; fk = 1; // 6e3182: cmp bx, 0x10
        if (fa !== fb) { pc = 57; continue; } // 6e3186: jne 0x6e31c5
        { pc = 50; continue; }
      case 50: // 6e3188
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3188, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x14) >>> 0)) & 0xff) << 0); // 6e3188: mov al, byte ptr [esi + 0x14]
        ecx = (ecx & -256) | (((m.u8((esi + 0x12) >>> 0)) & 0xff) << 0); // 6e318b: mov cl, byte ptr [esi + 0x12]
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e318e: cmp al, cl
        ebx = (ebx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 6e3190: mov bl, al
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 52; continue; } // 6e3192: jg 0x6e3196
        { pc = 51; continue; }
      case 51: // 6e3194
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3194, R); }
        ebx = (ebx & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e3194: mov bl, cl
        { pc = 52; continue; }
      case 52: // 6e3196
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3196, R); }
        edx = (edx & -256) | (((m.u8((esi + 0x13) >>> 0)) & 0xff) << 0); // 6e3196: mov dl, byte ptr [esi + 0x13]
        fa = (ebx & 0xff); fb = (edx & 0xff); fk = 0; // 6e3199: cmp bl, dl
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 55; continue; } // 6e319b: jle 0x6e31a5
        { pc = 53; continue; }
      case 53: // 6e319d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e319d, R); }
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e319d: cmp al, cl
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 56; continue; } // 6e319f: jg 0x6e31a7
        { pc = 54; continue; }
      case 54: // 6e31a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31a1, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e31a1: mov al, cl
        { pc = 56; continue; } // 6e31a3: jmp 0x6e31a7
      case 55: // 6e31a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31a5, R); }
        eax = (eax & -256) | ((((edx & 0xff)) & 0xff) << 0); // 6e31a5: mov al, dl
        { pc = 56; continue; }
      case 56: // 6e31a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31a7, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e31a7: movsx ecx, al
        ebx = m.s32((esp + 0x70 /*arg3*/) >>> 0); // 6e31aa: mov ebx, dword ptr [esp + 0x70]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e31ae: mov edx, dword ptr [esp + 0x98]
        edi = ((edi + m.s32((ecx * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e31b5: add edi, dword ptr [ecx*4 + 0xa15cfc]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e31bc: mov dword ptr [esp + 0x18], edi
        { pc = 78; continue; } // 6e31c0: jmp 0x6e32b6
      case 57: // 6e31c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31c5, R); }
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e31c5: movsx eax, byte ptr [esi + 0x14]
        ecx = (((m.u8((esi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 6e31c9: movsx ecx, byte ptr [esi + 0x13]
        eax = ((eax + -5) | 0) | 0; // 6e31cd: add eax, -5
        fa = eax; fb = ecx; fk = 2; // 6e31d0: cmp eax, ecx
        edi = eax; // 6e31d2: mov edi, eax
        if (fa > fb) { pc = 59; continue; } // 6e31d4: jg 0x6e31d8
        { pc = 58; continue; }
      case 58: // 6e31d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31d6, R); }
        edi = ecx; // 6e31d6: mov edi, ecx
        { pc = 59; continue; }
      case 59: // 6e31d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31d8, R); }
        edx = (((m.u8((esi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 6e31d8: movsx edx, byte ptr [esi + 0x12]
        edx = ((edx + -5) | 0) | 0; // 6e31dc: add edx, -5
        fa = edi; fb = edx; fk = 2; // 6e31df: cmp edi, edx
        if (fa <= fb) { pc = 62; continue; } // 6e31e1: jle 0x6e31eb
        { pc = 60; continue; }
      case 60: // 6e31e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31e3, R); }
        fa = eax; fb = ecx; fk = 2; // 6e31e3: cmp eax, ecx
        if (fa > fb) { pc = 63; continue; } // 6e31e5: jg 0x6e31ed
        { pc = 61; continue; }
      case 61: // 6e31e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31e7, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e31e7: mov al, cl
        { pc = 63; continue; } // 6e31e9: jmp 0x6e31ed
      case 62: // 6e31eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31eb, R); }
        eax = (eax & -256) | ((((edx & 0xff)) & 0xff) << 0); // 6e31eb: mov al, dl
        { pc = 63; continue; }
      case 63: // 6e31ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e31ed, R); }
        ecx = m.s32((esp + 0x18 /*loc48*/) >>> 0); // 6e31ed: mov ecx, dword ptr [esp + 0x18]
        edx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e31f1: movsx edx, al
        eax = m.s32((edx * 4 + 0xa15cfc) >>> 0); // 6e31f4: mov eax, dword ptr [edx*4 + 0xa15cfc]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e31fb: mov edx, dword ptr [esp + 0x98]
        ecx = ((ecx + eax) | 0) | 0; // 6e3202: add ecx, eax
        m.w32((esp + 0x18 /*loc48*/) >>> 0, ecx); // 6e3204: mov dword ptr [esp + 0x18], ecx
        edi = ecx; // 6e3208: mov edi, ecx
        { pc = 78; continue; } // 6e320a: jmp 0x6e32b6
      case 64: // 6e320f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e320f, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x14) >>> 0)) & 0xff) << 0); // 6e320f: mov al, byte ptr [esi + 0x14]
        ecx = (ecx & -256) | (((m.u8((esi + 0x13) >>> 0)) & 0xff) << 0); // 6e3212: mov cl, byte ptr [esi + 0x13]
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 6e3215: cmp al, cl
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 66; continue; } // 6e3217: jg 0x6e321b
        { pc = 65; continue; }
      case 65: // 6e3219
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3219, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e3219: mov al, cl
        { pc = 66; continue; }
      case 66: // 6e321b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e321b, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e321b: movsx ecx, al
        edi = ((edi + m.s32((ecx * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e321e: add edi, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e3225: jmp 0x6e32b2
      case 67: // 6e322a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e322a, R); }
        fr = ((ebx & 0xff) & 0x20) & 0xff; fk = 8; // 6e322a: test bl, 0x20
        if (fr === 0) { pc = 74; continue; } // 6e322d: je 0x6e329d
        { pc = 68; continue; }
      case 68: // 6e322f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e322f, R); }
        eax = ebx; // 6e322f: mov eax, ebx
        eax = (eax & 0x800) | 0; // 6e3231: and eax, 0x800
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e3236: test ax, ax
        if (fr !== 0) { pc = 73; continue; } // 6e3239: jne 0x6e3290
        { pc = 69; continue; }
      case 69: // 6e323b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e323b, R); }
        fr = ((ebx & 0xff) & 0x80) & 0xff; fk = 8; // 6e323b: test bl, 0x80
        if (fr !== 0) { pc = 73; continue; } // 6e323e: jne 0x6e3290
        { pc = 70; continue; }
      case 70: // 6e3240
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3240, R); }
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e3240: movsx eax, byte ptr [esi + 0x14]
        ecx = (((m.u8((esi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e3244: movsx ecx, byte ptr [esi + 0x1a]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, eax); // 6e3248: mov dword ptr [esp + 0x18], eax
        ecx = ((ecx + eax) | 0) | 0; // 6e324c: add ecx, eax
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 6e324e: fild dword ptr [esp + 0x18]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, ecx); // 6e3252: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 6e3256: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6e325a: fmul qword ptr [0x968968]
        R.m.wf64(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6e3260: fstp qword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f64(((esp + 0x50) | 0))); // 6e3264: fcom qword ptr [esp + 0x50]
        eax = (eax & -65536) | R.sw(); // 6e3268: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e326a: test ah, 0x41
        if (fr === 0) { pc = 72; continue; } // 6e326d: je 0x6e3275
        { pc = 71; continue; }
      case 71: // 6e326f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e326f, R); }
        R.fpop(); // 6e326f: fstp st(0)
        R.fpush(R.f64(((esp + 0x50) | 0))); // 6e3271: fld qword ptr [esp + 0x50]
        { pc = 72; continue; }
      case 72: // 6e3275
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3275, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e3275: call 0x945640
        ecx = m.s32((eax * 4 + 0xa15cfc) >>> 0); // 6e327a: mov ecx, dword ptr [eax*4 + 0xa15cfc]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e3281: mov edx, dword ptr [esp + 0x98]
        edi = ((edi + ecx) | 0) | 0; // 6e3288: add edi, ecx
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e328a: mov dword ptr [esp + 0x18], edi
        { pc = 78; continue; } // 6e328e: jmp 0x6e32b6
      case 73: // 6e3290
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3290, R); }
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e3290: movsx eax, byte ptr [esi + 0x14]
        edi = ((edi + m.s32((eax * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e3294: add edi, dword ptr [eax*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e329b: jmp 0x6e32b2
      case 74: // 6e329d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e329d, R); }
        fr = ((ebx & 0xff) & 0x40) & 0xff; fk = 8; // 6e329d: test bl, 0x40
        if (fr === 0) { pc = 76; continue; } // 6e32a0: je 0x6e32af
        { pc = 75; continue; }
      case 75: // 6e32a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32a2, R); }
        ecx = (((m.u8((esi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 6e32a2: movsx ecx, byte ptr [esi + 0x15]
        edi = ((edi + m.s32((ecx * 4 + 0xa15cfc) >>> 0)) | 0) | 0; // 6e32a6: add edi, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 77; continue; } // 6e32ad: jmp 0x6e32b2
      case 76: // 6e32af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32af, R); }
        edi = ((edi + 0x64) | 0) | 0; // 6e32af: add edi, 0x64
        { pc = 77; continue; }
      case 77: // 6e32b2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32b2, R); }
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e32b2: mov dword ptr [esp + 0x18], edi
        { pc = 78; continue; }
      case 78: // 6e32b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32b6, R); }
        fr = ((edx & 0xffff) & (edx & 0xffff)) & 0xffff; fk = 9; // 6e32b6: test dx, dx
        if (fr === 0) { pc = 112; continue; } // 6e32b9: je 0x6e3422
        { pc = 79; continue; }
      case 79: // 6e32bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32bf, R); }
        fa = (edx & 0xffff); fb = (ebx & 0xffff); fk = 1; // 6e32bf: cmp dx, bx
        if (fa === fb) { pc = 112; continue; } // 6e32c2: je 0x6e3422
        { pc = 80; continue; }
      case 80: // 6e32c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32c8, R); }
        fr = ((edx & 0xff) & 0x1) & 0xff; fk = 8; // 6e32c8: test dl, 1
        if (fr === 0) { pc = 82; continue; } // 6e32cb: je 0x6e32e1
        { pc = 81; continue; }
      case 81: // 6e32cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32cd, R); }
        eax = (((m.u8((esi + 0xf) >>> 0)) << 24 >> 24)) | 0; // 6e32cd: movsx eax, byte ptr [esi + 0xf]
        ebp = eax; // 6e32d1: mov ebp, eax
        ebp = (Math.imul(eax, ebp)) | 0; // 6e32d3: imul ebp, eax
        ebp = ((ebp - 0x12c) | 0) | 0; // 6e32d6: sub ebp, 0x12c
        { pc = 112; continue; } // 6e32dc: jmp 0x6e3422
      case 82: // 6e32e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32e1, R); }
        fr = (m.u8((esp + 0x24 /*loc3c*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e32e1: test byte ptr [esp + 0x24], 1
        if (fr === 0) { pc = 84; continue; } // 6e32e6: je 0x6e32f2
        { pc = 83; continue; }
      case 83: // 6e32e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32e8, R); }
        ebp = -200; // 6e32e8: mov ebp, 0xffffff38
        { pc = 112; continue; } // 6e32ed: jmp 0x6e3422
      case 84: // 6e32f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32f2, R); }
        fr = ((edx & 0xff) & 0x2) & 0xff; fk = 8; // 6e32f2: test dl, 2
        if (fr === 0) { pc = 86; continue; } // 6e32f5: je 0x6e3307
        { pc = 85; continue; }
      case 85: // 6e32f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e32f7, R); }
        eax = (((m.u8((esi + 0x10) >>> 0)) << 24 >> 24)) | 0; // 6e32f7: movsx eax, byte ptr [esi + 0x10]
        ebp = m.s32((eax * 4 + 0xa15cfc) >>> 0); // 6e32fb: mov ebp, dword ptr [eax*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e3302: jmp 0x6e3422
      case 86: // 6e3307
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3307, R); }
        fr = ((edx & 0xff) & 0x4) & 0xff; fk = 8; // 6e3307: test dl, 4
        if (fr === 0) { pc = 88; continue; } // 6e330a: je 0x6e331c
        { pc = 87; continue; }
      case 87: // 6e330c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e330c, R); }
        ecx = (((m.u8((esi + 0x11) >>> 0)) << 24 >> 24)) | 0; // 6e330c: movsx ecx, byte ptr [esi + 0x11]
        ebp = m.s32((ecx * 4 + 0xa15cfc) >>> 0); // 6e3310: mov ebp, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e3317: jmp 0x6e3422
      case 88: // 6e331c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e331c, R); }
        fr = ((edx & 0xff) & 0x8) & 0xff; fk = 8; // 6e331c: test dl, 8
        if (fr === 0) { pc = 93; continue; } // 6e331f: je 0x6e3352
        { pc = 89; continue; }
      case 89: // 6e3321
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3321, R); }
        eax = edx; // 6e3321: mov eax, edx
        eax = (eax & 0x800) | 0; // 6e3323: and eax, 0x800
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e3328: test ax, ax
        if (fr !== 0) { pc = 92; continue; } // 6e332b: jne 0x6e3342
        { pc = 90; continue; }
      case 90: // 6e332d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e332d, R); }
        fr = ((edx & 0xff) & 0x80) & 0xff; fk = 8; // 6e332d: test dl, 0x80
        if (fr !== 0) { pc = 92; continue; } // 6e3330: jne 0x6e3342
        { pc = 91; continue; }
      case 91: // 6e3332
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3332, R); }
        ecx = (((m.u8((esi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 6e3332: movsx ecx, byte ptr [esi + 0x12]
        ebp = m.s32((ecx * 4 + 0xa15cfc) >>> 0); // 6e3336: mov ebp, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e333d: jmp 0x6e3422
      case 92: // 6e3342
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3342, R); }
        eax = (((m.u8((esi + 0x16) >>> 0)) << 24 >> 24)) | 0; // 6e3342: movsx eax, byte ptr [esi + 0x16]
        ebp = m.s32((eax * 4 + 0xa15cfc) >>> 0); // 6e3346: mov ebp, dword ptr [eax*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e334d: jmp 0x6e3422
      case 93: // 6e3352
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3352, R); }
        fr = ((edx & 0xff) & 0x10) & 0xff; fk = 8; // 6e3352: test dl, 0x10
        if (fr === 0) { pc = 101; continue; } // 6e3355: je 0x6e3399
        { pc = 94; continue; }
      case 94: // 6e3357
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3357, R); }
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e3357: movsx eax, byte ptr [esi + 0x14]
        ecx = (((m.u8((esi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 6e335b: movsx ecx, byte ptr [esi + 0x13]
        eax = ((eax + -5) | 0) | 0; // 6e335f: add eax, -5
        fa = eax; fb = ecx; fk = 2; // 6e3362: cmp eax, ecx
        edi = eax; // 6e3364: mov edi, eax
        if (fa > fb) { pc = 96; continue; } // 6e3366: jg 0x6e336a
        { pc = 95; continue; }
      case 95: // 6e3368
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3368, R); }
        edi = ecx; // 6e3368: mov edi, ecx
        { pc = 96; continue; }
      case 96: // 6e336a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e336a, R); }
        edx = (((m.u8((esi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 6e336a: movsx edx, byte ptr [esi + 0x12]
        edx = ((edx + -5) | 0) | 0; // 6e336e: add edx, -5
        fa = edi; fb = edx; fk = 2; // 6e3371: cmp edi, edx
        if (fa <= fb) { pc = 99; continue; } // 6e3373: jle 0x6e337d
        { pc = 97; continue; }
      case 97: // 6e3375
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3375, R); }
        fa = eax; fb = ecx; fk = 2; // 6e3375: cmp eax, ecx
        if (fa > fb) { pc = 100; continue; } // 6e3377: jg 0x6e337f
        { pc = 98; continue; }
      case 98: // 6e3379
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3379, R); }
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 6e3379: mov al, cl
        { pc = 100; continue; } // 6e337b: jmp 0x6e337f
      case 99: // 6e337d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e337d, R); }
        eax = (eax & -256) | ((((edx & 0xff)) & 0xff) << 0); // 6e337d: mov al, dl
        { pc = 100; continue; }
      case 100: // 6e337f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e337f, R); }
        edi = m.s32((esp + 0x18 /*loc48*/) >>> 0); // 6e337f: mov edi, dword ptr [esp + 0x18]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e3383: mov edx, dword ptr [esp + 0x98]
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e338a: movsx ecx, al
        ebp = m.s32((ecx * 4 + 0xa15cfc) >>> 0); // 6e338d: mov ebp, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e3394: jmp 0x6e3422
      case 101: // 6e3399
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3399, R); }
        fr = ((edx & 0xff) & 0x20) & 0xff; fk = 8; // 6e3399: test dl, 0x20
        if (fr === 0) { pc = 108; continue; } // 6e339c: je 0x6e3406
        { pc = 102; continue; }
      case 102: // 6e339e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e339e, R); }
        eax = edx; // 6e339e: mov eax, edx
        eax = (eax & 0x800) | 0; // 6e33a0: and eax, 0x800
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e33a5: test ax, ax
        if (fr !== 0) { pc = 107; continue; } // 6e33a8: jne 0x6e33f9
        { pc = 103; continue; }
      case 103: // 6e33aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e33aa, R); }
        fr = ((edx & 0xff) & 0x80) & 0xff; fk = 8; // 6e33aa: test dl, 0x80
        if (fr !== 0) { pc = 107; continue; } // 6e33ad: jne 0x6e33f9
        { pc = 104; continue; }
      case 104: // 6e33af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e33af, R); }
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e33af: movsx eax, byte ptr [esi + 0x14]
        ecx = (((m.u8((esi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e33b3: movsx ecx, byte ptr [esi + 0x1a]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, eax); // 6e33b7: mov dword ptr [esp + 0x18], eax
        ecx = ((ecx + eax) | 0) | 0; // 6e33bb: add ecx, eax
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 6e33bd: fild dword ptr [esp + 0x18]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, ecx); // 6e33c1: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 6e33c5: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6e33c9: fmul qword ptr [0x968968]
        R.m.wf64(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6e33cf: fstp qword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f64(((esp + 0x50) | 0))); // 6e33d3: fcom qword ptr [esp + 0x50]
        eax = (eax & -65536) | R.sw(); // 6e33d7: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e33d9: test ah, 0x41
        if (fr === 0) { pc = 106; continue; } // 6e33dc: je 0x6e33e4
        { pc = 105; continue; }
      case 105: // 6e33de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e33de, R); }
        R.fpop(); // 6e33de: fstp st(0)
        R.fpush(R.f64(((esp + 0x50) | 0))); // 6e33e0: fld qword ptr [esp + 0x50]
        { pc = 106; continue; }
      case 106: // 6e33e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e33e4, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e33e4: call 0x945640
        ebp = m.s32((eax * 4 + 0xa15cfc) >>> 0); // 6e33e9: mov ebp, dword ptr [eax*4 + 0xa15cfc]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e33f0: mov edx, dword ptr [esp + 0x98]
        { pc = 112; continue; } // 6e33f7: jmp 0x6e3422
      case 107: // 6e33f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e33f9, R); }
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e33f9: movsx eax, byte ptr [esi + 0x14]
        ebp = m.s32((eax * 4 + 0xa15cfc) >>> 0); // 6e33fd: mov ebp, dword ptr [eax*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e3404: jmp 0x6e3422
      case 108: // 6e3406
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3406, R); }
        fr = ((edx & 0xff) & 0x40) & 0xff; fk = 8; // 6e3406: test dl, 0x40
        if (fr === 0) { pc = 110; continue; } // 6e3409: je 0x6e3418
        { pc = 109; continue; }
      case 109: // 6e340b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e340b, R); }
        ecx = (((m.u8((esi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 6e340b: movsx ecx, byte ptr [esi + 0x15]
        ebp = m.s32((ecx * 4 + 0xa15cfc) >>> 0); // 6e340f: mov ebp, dword ptr [ecx*4 + 0xa15cfc]
        { pc = 112; continue; } // 6e3416: jmp 0x6e3422
      case 110: // 6e3418
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3418, R); }
        ebp = 0x64; // 6e3418: mov ebp, 0x64
        { pc = 112; continue; } // 6e341d: jmp 0x6e3422
      case 111: // 6e341f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e341f, R); }
        edi = ((edi + 0x64) | 0) | 0; // 6e341f: add edi, 0x64
        { pc = 112; continue; }
      case 112: // 6e3422
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3422, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e3422: mov eax, dword ptr [esp + 0x74]
        fr = (((eax >>> 8) & 0xff) & 0x2) & 0xff; fk = 8; // 6e3426: test ah, 2
        if (fr !== 0) { pc = 151; break out; } // 6e3429: jne 0x6e361c
        { pc = 113; continue; }
      case 113: // 6e342f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e342f, R); }
        eax = ebx; // 6e342f: mov eax, ebx
        eax = (eax & 0x1000) | 0; // 6e3431: and eax, 0x1000
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e3436: test ax, ax
        if (fr === 0) { pc = 115; continue; } // 6e3439: je 0x6e344d
        { pc = 114; continue; }
      case 114: // 6e343b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e343b, R); }
        eax = (((m.u8((esi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e343b: movsx eax, byte ptr [esi + 0x1a]
        eax = ((eax - 0xa) | 0) | 0; // 6e343f: sub eax, 0xa
        ecx = (((eax + eax * 4) | 0)) | 0; // 6e3442: lea ecx, [eax + eax*4]
        edi = (((edi + ecx * 2) | 0)) | 0; // 6e3445: lea edi, [edi + ecx*2]
        { pc = 130; continue; } // 6e3448: jmp 0x6e3513
      case 115: // 6e344d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e344d, R); }
        fr = ((ebx & 0xff) & 0x80) & 0xff; fk = 8; // 6e344d: test bl, 0x80
        if (fr === 0) { pc = 117; continue; } // 6e3450: je 0x6e3464
        { pc = 116; continue; }
      case 116: // 6e3452
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3452, R); }
        eax = (((m.u8((esi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 6e3452: movsx eax, byte ptr [esi + 0x18]
        eax = ((eax - 0xa) | 0) | 0; // 6e3456: sub eax, 0xa
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3459: lea eax, [eax + eax*4]
        edi = (((edi + eax * 2) | 0)) | 0; // 6e345c: lea edi, [edi + eax*2]
        { pc = 130; continue; } // 6e345f: jmp 0x6e3513
      case 117: // 6e3464
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3464, R); }
        ecx = ebx; // 6e3464: mov ecx, ebx
        ecx = (ecx & 0x100) | 0; // 6e3466: and ecx, 0x100
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e346c: test cx, cx
        if (fr === 0) { pc = 121; continue; } // 6e346f: je 0x6e349e
        { pc = 118; continue; }
      case 118: // 6e3471
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3471, R); }
        eax = (((m.u8((esi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 6e3471: movsx eax, byte ptr [esi + 0x18]
        ecx = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e3475: movsx ecx, byte ptr [esi + 0x19]
        edx = eax >> 31; // 6e3479: cdq
        eax = ((eax - edx) | 0) | 0; // 6e347a: sub eax, edx
        eax = (eax >> 1) | 0; // 6e347c: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 6e347e: cmp eax, ecx
        if (fa > fb) { pc = 120; continue; } // 6e3480: jg 0x6e3484
        { pc = 119; continue; }
      case 119: // 6e3482
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3482, R); }
        eax = ecx; // 6e3482: mov eax, ecx
        { pc = 120; continue; }
      case 120: // 6e3484
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3484, R); }
        edx = (((eax + eax * 4 + -0x3c) | 0)) | 0; // 6e3484: lea edx, [eax + eax*4 - 0x3c]
        eax = (((m.u8((esi + 0x30) >>> 0)) << 24 >> 24)) | 0; // 6e3488: movsx eax, byte ptr [esi + 0x30]
        eax = ((eax + edi) | 0) | 0; // 6e348c: add eax, edi
        edi = (((eax + edx * 2) | 0)) | 0; // 6e348e: lea edi, [eax + edx*2]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e3491: mov edx, dword ptr [esp + 0x98]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e3498: mov dword ptr [esp + 0x18], edi
        { pc = 131; continue; } // 6e349c: jmp 0x6e3517
      case 121: // 6e349e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e349e, R); }
        ecx = ebx; // 6e349e: mov ecx, ebx
        ecx = (ecx & 0x200) | 0; // 6e34a0: and ecx, 0x200
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e34a6: test cx, cx
        if (fr === 0) { pc = 123; continue; } // 6e34a9: je 0x6e34ba
        { pc = 122; continue; }
      case 122: // 6e34ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e34ab, R); }
        eax = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e34ab: movsx eax, byte ptr [esi + 0x19]
        eax = ((eax - 0xa) | 0) | 0; // 6e34af: sub eax, 0xa
        eax = (((eax + eax * 4) | 0)) | 0; // 6e34b2: lea eax, [eax + eax*4]
        edi = (((edi + eax * 2) | 0)) | 0; // 6e34b5: lea edi, [edi + eax*2]
        { pc = 130; continue; } // 6e34b8: jmp 0x6e3513
      case 123: // 6e34ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e34ba, R); }
        ecx = ebx; // 6e34ba: mov ecx, ebx
        ecx = (ecx & 0x400) | 0; // 6e34bc: and ecx, 0x400
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e34c2: test cx, cx
        if (fr === 0) { pc = 127; continue; } // 6e34c5: je 0x6e34f4
        { pc = 124; continue; }
      case 124: // 6e34c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e34c7, R); }
        eax = (((m.u8((esi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 6e34c7: movsx eax, byte ptr [esi + 0x17]
        ecx = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e34cb: movsx ecx, byte ptr [esi + 0x19]
        edx = eax >> 31; // 6e34cf: cdq
        eax = ((eax - edx) | 0) | 0; // 6e34d0: sub eax, edx
        eax = (eax >> 1) | 0; // 6e34d2: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 6e34d4: cmp eax, ecx
        if (fa > fb) { pc = 126; continue; } // 6e34d6: jg 0x6e34da
        { pc = 125; continue; }
      case 125: // 6e34d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e34d8, R); }
        eax = ecx; // 6e34d8: mov eax, ecx
        { pc = 126; continue; }
      case 126: // 6e34da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e34da, R); }
        edx = (((eax + eax * 4 + -0x3c) | 0)) | 0; // 6e34da: lea edx, [eax + eax*4 - 0x3c]
        eax = (((m.u8((esi + 0x3b) >>> 0)) << 24 >> 24)) | 0; // 6e34de: movsx eax, byte ptr [esi + 0x3b]
        eax = ((eax + edi) | 0) | 0; // 6e34e2: add eax, edi
        edi = (((eax + edx * 2) | 0)) | 0; // 6e34e4: lea edi, [eax + edx*2]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e34e7: mov edx, dword ptr [esp + 0x98]
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e34ee: mov dword ptr [esp + 0x18], edi
        { pc = 131; continue; } // 6e34f2: jmp 0x6e3517
      case 127: // 6e34f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e34f4, R); }
        ecx = ebx; // 6e34f4: mov ecx, ebx
        ecx = (ecx & 0x800) | 0; // 6e34f6: and ecx, 0x800
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e34fc: test cx, cx
        if (fr === 0) { pc = 129; continue; } // 6e34ff: je 0x6e3510
        { pc = 128; continue; }
      case 128: // 6e3501
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3501, R); }
        eax = (((m.u8((esi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 6e3501: movsx eax, byte ptr [esi + 0x17]
        eax = ((eax - 0xa) | 0) | 0; // 6e3505: sub eax, 0xa
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3508: lea eax, [eax + eax*4]
        edi = (((edi + eax * 2) | 0)) | 0; // 6e350b: lea edi, [edi + eax*2]
        { pc = 130; continue; } // 6e350e: jmp 0x6e3513
      case 129: // 6e3510
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3510, R); }
        edi = ((edi + 0x64) | 0) | 0; // 6e3510: add edi, 0x64
        { pc = 130; continue; }
      case 130: // 6e3513
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3513, R); }
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e3513: mov dword ptr [esp + 0x18], edi
        { pc = 131; continue; }
      case 131: // 6e3517
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3517, R); }
        fr = ((edx & 0xffff) & (edx & 0xffff)) & 0xffff; fk = 9; // 6e3517: test dx, dx
        if (fr === 0) { pc = 152; break out; } // 6e351a: je 0x6e3623
        { pc = 132; continue; }
      case 132: // 6e3520
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3520, R); }
        fa = m.u16((esp + 0x98 /*arg13*/) >>> 0); fb = (ebx & 0xffff); fk = 1; // 6e3520: cmp word ptr [esp + 0x98], bx
        if (fa === fb) { pc = 152; break out; } // 6e3528: je 0x6e3623
        { pc = 133; continue; }
      case 133: // 6e352e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e352e, R); }
        eax = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e352e: mov eax, dword ptr [esp + 0x98]
        ecx = eax; // 6e3535: mov ecx, eax
        ecx = (ecx & 0x1000) | 0; // 6e3537: and ecx, 0x1000
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e353d: test cx, cx
        if (fr === 0) { pc = 135; continue; } // 6e3540: je 0x6e3555
        { pc = 134; continue; }
      case 134: // 6e3542
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3542, R); }
        eax = (((m.u8((esi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e3542: movsx eax, byte ptr [esi + 0x1a]
        eax = ((eax - 0xa) | 0) | 0; // 6e3546: sub eax, 0xa
        edx = (((eax + eax * 4) | 0)) | 0; // 6e3549: lea edx, [eax + eax*4]
        ebp = (((ebp + edx * 2) | 0)) | 0; // 6e354c: lea ebp, [ebp + edx*2]
        { pc = 150; break out; } // 6e3550: jmp 0x6e3604
      case 135: // 6e3555
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3555, R); }
        fr = ((eax & 0xff) & 0x80) & 0xff; fk = 8; // 6e3555: test al, 0x80
        if (fr === 0) { pc = 137; continue; } // 6e3557: je 0x6e356c
        { pc = 136; continue; }
      case 136: // 6e3559
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3559, R); }
        eax = (((m.u8((esi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 6e3559: movsx eax, byte ptr [esi + 0x18]
        eax = ((eax - 0xa) | 0) | 0; // 6e355d: sub eax, 0xa
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3560: lea eax, [eax + eax*4]
        ebp = (((ebp + eax * 2) | 0)) | 0; // 6e3563: lea ebp, [ebp + eax*2]
        { pc = 150; break out; } // 6e3567: jmp 0x6e3604
      case 137: // 6e356c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e356c, R); }
        ecx = eax; // 6e356c: mov ecx, eax
        ecx = (ecx & 0x100) | 0; // 6e356e: and ecx, 0x100
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e3574: test cx, cx
        if (fr === 0) { pc = 141; continue; } // 6e3577: je 0x6e359b
        { pc = 138; continue; }
      case 138: // 6e3579
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3579, R); }
        eax = (((m.u8((esi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 6e3579: movsx eax, byte ptr [esi + 0x18]
        ecx = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e357d: movsx ecx, byte ptr [esi + 0x19]
        edx = eax >> 31; // 6e3581: cdq
        eax = ((eax - edx) | 0) | 0; // 6e3582: sub eax, edx
        eax = (eax >> 1) | 0; // 6e3584: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 6e3586: cmp eax, ecx
        if (fa > fb) { pc = 140; continue; } // 6e3588: jg 0x6e358c
        { pc = 139; continue; }
      case 139: // 6e358a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e358a, R); }
        eax = ecx; // 6e358a: mov eax, ecx
        { pc = 140; continue; }
      case 140: // 6e358c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e358c, R); }
        edx = (((eax + eax * 4 + -0x3c) | 0)) | 0; // 6e358c: lea edx, [eax + eax*4 - 0x3c]
        eax = (((m.u8((esi + 0x30) >>> 0)) << 24 >> 24)) | 0; // 6e3590: movsx eax, byte ptr [esi + 0x30]
        eax = ((eax + ebp) | 0) | 0; // 6e3594: add eax, ebp
        ebp = (((eax + edx * 2) | 0)) | 0; // 6e3596: lea ebp, [eax + edx*2]
        { pc = 150; break out; } // 6e3599: jmp 0x6e3604
      case 141: // 6e359b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e359b, R); }
        ecx = eax; // 6e359b: mov ecx, eax
        ecx = (ecx & 0x200) | 0; // 6e359d: and ecx, 0x200
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e35a3: test cx, cx
        if (fr === 0) { pc = 143; break out; } // 6e35a6: je 0x6e35b8
        { pc = 142; continue; }
      case 142: // 6e35a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35a8, R); }
        eax = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e35a8: movsx eax, byte ptr [esi + 0x19]
        eax = ((eax - 0xa) | 0) | 0; // 6e35ac: sub eax, 0xa
        edx = (((eax + eax * 4) | 0)) | 0; // 6e35af: lea edx, [eax + eax*4]
        ebp = (((ebp + edx * 2) | 0)) | 0; // 6e35b2: lea ebp, [ebp + edx*2]
        { pc = 150; break out; } // 6e35b6: jmp 0x6e3604
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 143: // 6e35b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35b8, R); }
        ecx = eax; // 6e35b8: mov ecx, eax
        ecx = (ecx & 0x400) | 0; // 6e35ba: and ecx, 0x400
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 6e35c0: test cx, cx
        if (fr === 0) { pc = 147; continue; } // 6e35c3: je 0x6e35e7
        { pc = 144; continue; }
      case 144: // 6e35c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35c5, R); }
        eax = (((m.u8((esi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 6e35c5: movsx eax, byte ptr [esi + 0x17]
        ecx = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e35c9: movsx ecx, byte ptr [esi + 0x19]
        edx = eax >> 31; // 6e35cd: cdq
        eax = ((eax - edx) | 0) | 0; // 6e35ce: sub eax, edx
        eax = (eax >> 1) | 0; // 6e35d0: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 6e35d2: cmp eax, ecx
        if (fa > fb) { pc = 146; continue; } // 6e35d4: jg 0x6e35d8
        { pc = 145; continue; }
      case 145: // 6e35d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35d6, R); }
        eax = ecx; // 6e35d6: mov eax, ecx
        { pc = 146; continue; }
      case 146: // 6e35d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35d8, R); }
        edx = (((eax + eax * 4 + -0x3c) | 0)) | 0; // 6e35d8: lea edx, [eax + eax*4 - 0x3c]
        eax = (((m.u8((esi + 0x3b) >>> 0)) << 24 >> 24)) | 0; // 6e35dc: movsx eax, byte ptr [esi + 0x3b]
        eax = ((eax + ebp) | 0) | 0; // 6e35e0: add eax, ebp
        ebp = (((eax + edx * 2) | 0)) | 0; // 6e35e2: lea ebp, [eax + edx*2]
        { pc = 150; continue; } // 6e35e5: jmp 0x6e3604
      case 147: // 6e35e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35e7, R); }
        eax = (eax & 0x800) | 0; // 6e35e7: and eax, 0x800
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e35ec: test ax, ax
        if (fr === 0) { pc = 149; continue; } // 6e35ef: je 0x6e3601
        { pc = 148; continue; }
      case 148: // 6e35f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e35f1, R); }
        eax = (((m.u8((esi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 6e35f1: movsx eax, byte ptr [esi + 0x17]
        eax = ((eax - 0xa) | 0) | 0; // 6e35f5: sub eax, 0xa
        ecx = (((eax + eax * 4) | 0)) | 0; // 6e35f8: lea ecx, [eax + eax*4]
        ebp = (((ebp + ecx * 2) | 0)) | 0; // 6e35fb: lea ebp, [ebp + ecx*2]
        { pc = 150; continue; } // 6e35ff: jmp 0x6e3604
      case 149: // 6e3601
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3601, R); }
        ebp = ((ebp + 0x64) | 0) | 0; // 6e3601: add ebp, 0x64
        { pc = 150; continue; }
      case 150: // 6e3604
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3604, R); }
        ecx = (((ebp + edi * 2) | 0)) | 0; // 6e3604: lea ecx, [ebp + edi*2]
        eax = 0x55555556; // 6e3608: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e360d: imul ecx
        eax = edx; // 6e360f: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e3611: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e3614: add edx, eax
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edx); // 6e3616: mov dword ptr [esp + 0x18], edx
        { pc = 152; continue; } // 6e361a: jmp 0x6e3623
      case 151: // 6e361c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e361c, R); }
        edi = ((edi + 0x64) | 0) | 0; // 6e361c: add edi, 0x64
        m.w32((esp + 0x18 /*loc48*/) >>> 0, edi); // 6e361f: mov dword ptr [esp + 0x18], edi
        { pc = 152; continue; }
      case 152: // 6e3623
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3623, R); }
        fr = (m.u8((esp + 0x74 /*arg4*/) >>> 0) & 0x40) & 0xff; fk = 8; // 6e3623: test byte ptr [esp + 0x74], 0x40
        if (fr === 0) { pc = 165; continue; } // 6e3628: je 0x6e375d
        { pc = 153; continue; }
      case 153: // 6e362e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e362e, R); }
        ecx = (((m.u16((esi + 0xb) >>> 0)) << 16 >> 16)) | 0; // 6e362e: movsx ecx, word ptr [esi + 0xb]
        eax = 0x51eb851f; // 6e3632: mov eax, 0x51eb851f
        ebp = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e3637: mov ebp, dword ptr [esp + 0x64]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e363b: imul ecx
        edx = (edx >> 4) | 0; // 6e363d: sar edx, 4
        eax = m.s32((ebp + 0x39) >>> 0); // 6e3640: mov eax, dword ptr [ebp + 0x39]
        ecx = edx; // 6e3643: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e3645: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e3648: add edx, ecx
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, 0x1); // 6e364a: mov byte ptr [esp + 0x12], 1
        edi = edx; // 6e364f: mov edi, edx
        edx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e3651: mov edx, dword ptr [esp + 0x78]
        fa = edx; fb = eax; fk = 2; // 6e3655: cmp edx, eax
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3657: mov dword ptr [esp + 0x1c], edi
        if (fa !== fb) { pc = 162; continue; } // 6e365b: jne 0x6e3734
        { pc = 154; continue; }
      case 154: // 6e3661
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3661, R); }
        eax = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e3661: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 6e3668: test eax, eax
        if (fr === 0) { pc = 162; continue; } // 6e366a: je 0x6e3734
        { pc = 155; continue; }
      case 155: // 6e3670
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3670, R); }
        ecx = m.s32((eax + 0x3e) >>> 0); // 6e3670: mov ecx, dword ptr [eax + 0x3e]
        eax = m.s32((eax + 0x42) >>> 0); // 6e3673: mov eax, dword ptr [eax + 0x42]
        m.w32((esp + 0x50 /*loc10*/) >>> 0, ecx); // 6e3676: mov dword ptr [esp + 0x50], ecx
        edx = (edx & -65536) | (((m.u16((esp + 0x52 /*loce*/) >>> 0)) & 0xffff) << 0); // 6e367a: mov dx, word ptr [esp + 0x52]
        m.w32((esp + 0x54 /*locc*/) >>> 0, eax); // 6e367f: mov dword ptr [esp + 0x54], eax
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3683: mov ax, word ptr [ebp + 0x40]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 6e3687: cmp dx, ax
        if (fa < fb) { pc = 158; continue; } // 6e368a: jb 0x6e36a3
        { pc = 156; continue; }
      case 156: // 6e368c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e368c, R); }
        if (fa > fb) { pc = 162; continue; } // 6e368c: ja 0x6e3734
        { pc = 157; continue; }
      case 157: // 6e3692
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3692, R); }
        eax = 0; // 6e3692: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((ebp + 0x3e) >>> 0); fk = 1; // 6e3694: cmp cx, word ptr [ebp + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 6e3698: setl al
        fr = (eax & eax) | 0; fk = 10; // 6e369b: test eax, eax
        if (fr === 0) { pc = 162; continue; } // 6e369d: je 0x6e3734
        { pc = 158; continue; }
      case 158: // 6e36a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e36a3, R); }
        ecx = (((esp + 0x48) | 0)) | 0; // 6e36a3: lea ecx, [esp + 0x48]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x16d); // 6e36a7: push 0x16d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e36ac: push ecx
        ecx = 0xae2c90; // 6e36ad: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e36b2: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 6e36b7: mov ecx, dword ptr [eax]
        edx = m.s32((eax + 0x4) >>> 0); // 6e36b9: mov edx, dword ptr [eax + 4]
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e36bc: mov ax, word ptr [ebp + 0x40]
        m.w32((esp + 0x50 /*loc10*/) >>> 0, ecx); // 6e36c0: mov dword ptr [esp + 0x50], ecx
        m.w32((esp + 0x54 /*locc*/) >>> 0, edx); // 6e36c4: mov dword ptr [esp + 0x54], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x52 /*loce*/) >>> 0)) & 0xffff) << 0); // 6e36c8: mov dx, word ptr [esp + 0x52]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 6e36cd: cmp dx, ax
        if (fa < fb) { pc = 161; continue; } // 6e36d0: jb 0x6e36e1
        { pc = 159; continue; }
      case 159: // 6e36d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e36d2, R); }
        if (fa > fb) { pc = 162; continue; } // 6e36d2: ja 0x6e3734
        { pc = 160; continue; }
      case 160: // 6e36d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e36d4, R); }
        eax = 0; // 6e36d4: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((ebp + 0x3e) >>> 0); fk = 1; // 6e36d6: cmp cx, word ptr [ebp + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 6e36da: setl al
        fr = (eax & eax) | 0; fk = 10; // 6e36dd: test eax, eax
        if (fr === 0) { pc = 162; continue; } // 6e36df: je 0x6e3734
        { pc = 161; continue; }
      case 161: // 6e36e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e36e1, R); }
        eax = 0; // 6e36e1: xor eax, eax
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e36e3: mov ax, word ptr [ebp + 0x40]
        ecx = eax; // 6e36e7: mov ecx, eax
        eax = 0; // 6e36e9: xor eax, eax
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 6e36eb: mov ax, word ptr [0xae2c92]
        eax = ((eax - ecx) | 0) | 0; // 6e36f1: sub eax, ecx
        ecx = (((m.u16((ebp + 0x3e) >>> 0)) << 16 >> 16)) | 0; // 6e36f3: movsx ecx, word ptr [ebp + 0x3e]
        edx = (((eax + eax * 8) | 0)) | 0; // 6e36f7: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 6e36fa: lea eax, [eax + edx*8]
        edx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 6e36fd: movsx edx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3704: lea eax, [eax + eax*4]
        eax = ((eax - ecx) | 0) | 0; // 6e3707: sub eax, ecx
        eax = ((eax + edx) | 0) | 0; // 6e3709: add eax, edx
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e370b: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3712: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.001; // 6e3719: fmul qword ptr [0x96a350]
        R.st[0] = 1.375 - R.st[0]; // 6e371f: fsubr qword ptr [0x968fa8]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x1c) | 0) >>> 0); // 6e3725: fimul dword ptr [esp + 0x1c]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e3729: call 0x945640
        edi = eax; // 6e372e: mov edi, eax
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3730: mov dword ptr [esp + 0x1c], edi
        { pc = 162; continue; }
      case 162: // 6e3734
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3734, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x13 /*loc4d*/) >>> 0)) & 0xff) << 0); // 6e3734: mov bl, byte ptr [esp + 0x13]
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 6e3738: test bl, bl
        if (fr === 0) { pc = 166; continue; } // 6e373a: je 0x6e3769
        { pc = 163; continue; }
      case 163: // 6e373c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e373c, R); }
        ecx = m.s32((esp + 0x84 /*arg8*/) >>> 0); // 6e373c: mov ecx, dword ptr [esp + 0x84]
        eax = (((edi + edi * 4) | 0)) | 0; // 6e3743: lea eax, [edi + edi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3746: lea eax, [eax + eax*4]
        eax = (eax << 3) | 0; // 6e3749: shl eax, 3
        fa = eax; fb = ecx; fk = 2; // 6e374c: cmp eax, ecx
        if (fa >= fb) { pc = 166; continue; } // 6e374e: jge 0x6e3769
        { pc = 164; continue; }
      case 164: // 6e3750
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3750, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3750: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3751: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3752: pop ebp
        eax = -10000; // 6e3753: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3758: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e3759: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e375c: ret
      case 165: // 6e375d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e375d, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x13 /*loc4d*/) >>> 0)) & 0xff) << 0); // 6e375d: mov bl, byte ptr [esp + 0x13]
        ebp = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e3761: mov ebp, dword ptr [esp + 0x64]
        edi = m.s32((esp + 0x1c /*loc44*/) >>> 0); // 6e3765: mov edi, dword ptr [esp + 0x1c]
        { pc = 166; continue; }
      case 166: // 6e3769
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3769, R); }
        fr = (m.u8((esp + 0x74 /*arg4*/) >>> 0) & 0x10) & 0xff; fk = 8; // 6e3769: test byte ptr [esp + 0x74], 0x10
        if (fr === 0) { pc = 170; continue; } // 6e376e: je 0x6e37ee
        { pc = 167; continue; }
      case 167: // 6e3770
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3770, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3770: mov dl, byte ptr [esp + 0x12]
        ecx = (((m.u16((esi + 0x9) >>> 0)) << 16 >> 16)) | 0; // 6e3774: movsx ecx, word ptr [esi + 9]
        edx = (edx & -256) | (((((edx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e3778: inc dl
        m.w32((esp + 0x98 /*arg13*/) >>> 0, ecx); // 6e377a: mov dword ptr [esp + 0x98], ecx
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3781: fild dword ptr [esp + 0x98]
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, (edx & 0xff)); // 6e3788: mov byte ptr [esp + 0x12], dl
        edx = m.s32((ebp + 0x1a) >>> 0); // 6e378c: mov edx, dword ptr [ebp + 0x1a]
        eax = (((m.u16((edx + 0x8e) >>> 0)) << 16 >> 16)) | 0; // 6e378f: movsx eax, word ptr [edx + 0x8e]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e3796: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e379d: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.0001; // 6e37a4: fmul qword ptr [0x96a5c0]
        R.st[0] = 2.0 - R.st[0]; // 6e37aa: fsubr qword ptr [0x968950]
        R.st[0] = R.st[0] * 50.0; // 6e37b0: fmul qword ptr [0x968ff8]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6e37b6: fdivp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e37b8: call 0x945640
        edi = ((edi + eax) | 0) | 0; // 6e37bd: add edi, eax
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 6e37bf: test bl, bl
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e37c1: mov dword ptr [esp + 0x1c], edi
        if (fr === 0) { pc = 170; continue; } // 6e37c5: je 0x6e37ee
        { pc = 168; continue; }
      case 168: // 6e37c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e37c7, R); }
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e37c7: movsx ecx, byte ptr [esp + 0x12]
        eax = (((edi + edi * 4) | 0)) | 0; // 6e37cc: lea eax, [edi + edi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e37cf: lea eax, [eax + eax*4]
        eax = (eax << 3) | 0; // 6e37d2: shl eax, 3
        edx = eax >> 31; // 6e37d5: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e37d6: idiv ecx
        fa = eax; fb = m.s32((esp + 0x84 /*arg8*/) >>> 0); fk = 2; // 6e37d8: cmp eax, dword ptr [esp + 0x84]
        if (fa >= fb) { pc = 170; continue; } // 6e37df: jge 0x6e37ee
        { pc = 169; continue; }
      case 169: // 6e37e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e37e1, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e37e1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e37e2: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e37e3: pop ebp
        eax = -10000; // 6e37e4: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e37e9: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e37ea: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e37ed: ret
      case 170: // 6e37ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e37ee, R); }
        fr = (m.u8((esp + 0x74 /*arg4*/) >>> 0) & 0x20) & 0xff; fk = 8; // 6e37ee: test byte ptr [esp + 0x74], 0x20
        if (fr === 0) { pc = 174; continue; } // 6e37f3: je 0x6e3845
        { pc = 171; continue; }
      case 171: // 6e37f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e37f5, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e37f5: mov cl, byte ptr [esp + 0x12]
        eax = 0x51eb851f; // 6e37f9: mov eax, 0x51eb851f
        ecx = (ecx & -256) | (((((ecx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e37fe: inc cl
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, (ecx & 0xff)); // 6e3800: mov byte ptr [esp + 0x12], cl
        ecx = (((m.u16((esi + 0xd) >>> 0)) << 16 >> 16)) | 0; // 6e3804: movsx ecx, word ptr [esi + 0xd]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e3808: imul ecx
        edx = (edx >> 4) | 0; // 6e380a: sar edx, 4
        eax = edx; // 6e380d: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e380f: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e3812: add edx, eax
        edi = ((edi + edx) | 0) | 0; // 6e3814: add edi, edx
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 6e3816: test bl, bl
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3818: mov dword ptr [esp + 0x1c], edi
        if (fr === 0) { pc = 174; continue; } // 6e381c: je 0x6e3845
        { pc = 172; continue; }
      case 172: // 6e381e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e381e, R); }
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e381e: movsx ecx, byte ptr [esp + 0x12]
        eax = (((edi + edi * 4) | 0)) | 0; // 6e3823: lea eax, [edi + edi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3826: lea eax, [eax + eax*4]
        eax = (eax << 3) | 0; // 6e3829: shl eax, 3
        edx = eax >> 31; // 6e382c: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e382d: idiv ecx
        fa = eax; fb = m.s32((esp + 0x84 /*arg8*/) >>> 0); fk = 2; // 6e382f: cmp eax, dword ptr [esp + 0x84]
        if (fa >= fb) { pc = 174; continue; } // 6e3836: jge 0x6e3845
        { pc = 173; continue; }
      case 173: // 6e3838
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3838, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3838: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3839: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e383a: pop ebp
        eax = -10000; // 6e383b: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3840: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e3841: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e3844: ret
      case 174: // 6e3845
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3845, R); }
        fr = (m.u8((esp + 0x74 /*arg4*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e3845: test byte ptr [esp + 0x74], 1
        eax = m.s32((esp + 0x6c /*arg2*/) >>> 0); // 6e384a: mov eax, dword ptr [esp + 0x6c]
        if (fr === 0) { pc = 203; continue; } // 6e384e: je 0x6e3a17
        { pc = 175; continue; }
      case 175: // 6e3854
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3854, R); }
        fr = (eax & eax) | 0; fk = 10; // 6e3854: test eax, eax
        if (fr === 0) { pc = 203; continue; } // 6e3856: je 0x6e3a17
        { pc = 176; continue; }
      case 176: // 6e385c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e385c, R); }
        fr = (m.u8((esp + 0x24 /*loc3c*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e385c: test byte ptr [esp + 0x24], 1
        if (fr !== 0) { pc = 203; continue; } // 6e3861: jne 0x6e3a17
        { pc = 177; continue; }
      case 177: // 6e3867
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3867, R); }
        edi = m.s32((eax + 0x19e) >>> 0); // 6e3867: mov edi, dword ptr [eax + 0x19e]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, 0x0); // 6e386d: mov dword ptr [esp + 0x98], 0
        fa = m.u16((edi + 0x8ed4) >>> 0); fb = 0x1ef; fk = 1; // 6e3878: cmp word ptr [edi + 0x8ed4], 0x1ef
        if (fa === fb) { pc = 189; continue; } // 6e3881: je 0x6e391d
        { pc = 178; continue; }
      case 178: // 6e3887
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3887, R); }
        edx = eax; // 6e3887: mov edx, eax
        ebx = (ebx & -256) | (((m.u8((edx + 0x27) >>> 0)) & 0xff) << 0); // 6e3889: mov bl, byte ptr [edx + 0x27]
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e388c: movsx eax, bl
        ecx = (((eax + eax * 2) | 0)) | 0; // 6e388f: lea ecx, [eax + eax*2]
        edx = (((eax + ecx * 4) | 0)) | 0; // 6e3892: lea edx, [eax + ecx*4]
        edx = (edx << 4) | 0; // 6e3895: shl edx, 4
        eax = m.s32((edx + edi + 0x904d) >>> 0); // 6e3898: mov eax, dword ptr [edx + edi + 0x904d]
        ebp = (((edx + edi) | 0)) | 0; // 6e389f: lea ebp, [edx + edi]
        fr = (eax & eax) | 0; fk = 10; // 6e38a2: test eax, eax
        if (fr === 0) { pc = 191; continue; } // 6e38a4: je 0x6e3931
        { pc = 179; continue; }
      case 179: // 6e38aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38aa, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e38aa: mov edx, dword ptr [0xae2364]
        ecx = m.s32((eax) >>> 0); // 6e38b0: mov ecx, dword ptr [eax]
        edx = ((edx + -16) | 0) | 0; // 6e38b2: add edx, -0x10
        fa = ecx; fb = edx; fk = 2; // 6e38b5: cmp ecx, edx
        if (fa < fb) { pc = 191; continue; } // 6e38b7: jl 0x6e3931
        { pc = 180; continue; }
      case 180: // 6e38b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38b9, R); }
        fa = ecx; fb = m.s32(0xae2364 /*STAFF_COUNT*/); fk = 2; // 6e38b9: cmp ecx, dword ptr [0xae2364]
        if (fa >= fb) { pc = 191; continue; } // 6e38bf: jge 0x6e3931
        { pc = 181; continue; }
      case 181: // 6e38c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38c1, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x5f) >>> 0)) & 0xff) << 0); // 6e38c1: mov cl, byte ptr [eax + 0x5f]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 6e38c4: test cl, cl
        if (fr === 0) { pc = 191; continue; } // 6e38c6: je 0x6e3931
        { pc = 182; continue; }
      case 182: // 6e38c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38c8, R); }
        ecx = m.s32(0xb63c98); // 6e38c8: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e38ce: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd210, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e38cf: call 0x5fd210
        fr = (eax & eax) | 0; fk = 10; // 6e38d4: test eax, eax
        if (fr !== 0) { pc = 191; continue; } // 6e38d6: jne 0x6e3931
        { pc = 183; continue; }
      case 183: // 6e38d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38d8, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x904b) >>> 0)) & 0xff) << 0); // 6e38d8: mov al, byte ptr [ebp + 0x904b]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e38de: test al, al
        if (fr === 0) { pc = 189; continue; } // 6e38e0: je 0x6e391d
        { pc = 184; continue; }
      case 184: // 6e38e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38e2, R); }
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 6e38e2: test bl, bl
        if (fr !== 0) { pc = 186; continue; } // 6e38e4: jne 0x6e38f1
        { pc = 185; continue; }
      case 185: // 6e38e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38e6, R); }
        eax = m.s32((edi + 0x4792) >>> 0); // 6e38e6: mov eax, dword ptr [edi + 0x4792]
        eax = m.s32((eax + 0x1c) >>> 0); // 6e38ec: mov eax, dword ptr [eax + 0x1c]
        { pc = 187; continue; } // 6e38ef: jmp 0x6e38fa
      case 186: // 6e38f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38f1, R); }
        ecx = m.s32((edi + 0x4792) >>> 0); // 6e38f1: mov ecx, dword ptr [edi + 0x4792]
        eax = m.s32((ecx + 0x20) >>> 0); // 6e38f7: mov eax, dword ptr [ecx + 0x20]
        { pc = 187; continue; }
      case 187: // 6e38fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e38fa, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e38fa: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e38fb: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 6e3900: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 6e3903: test eax, eax
        if (fr !== 0) { pc = 189; continue; } // 6e3905: jne 0x6e391d
        { pc = 188; continue; }
      case 188: // 6e3907
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3907, R); }
        ebp = m.s32((ebp + 0x904d) >>> 0); // 6e3907: mov ebp, dword ptr [ebp + 0x904d]
        ecx = m.s32(0xb63c98); // 6e390d: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e3913: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd480, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3914: call 0x5fd480
        fr = (eax & eax) | 0; fk = 10; // 6e3919: test eax, eax
        if (fr === 0) { pc = 191; continue; } // 6e391b: je 0x6e3931
        { pc = 189; continue; }
      case 189: // 6e391d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e391d, R); }
        edx = m.s32((esp + 0x6c /*arg2*/) >>> 0); // 6e391d: mov edx, dword ptr [esp + 0x6c]
        fa = m.u8((edx) >>> 0); fb = 0xb; fk = 0; // 6e3921: cmp byte ptr [edx], 0xb
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 191; continue; } // 6e3924: jge 0x6e3931
        { pc = 190; continue; }
      case 190: // 6e3926
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3926, R); }
        m.w32((esp + 0x98 /*arg13*/) >>> 0, -2000); // 6e3926: mov dword ptr [esp + 0x98], 0xfffff830
        { pc = 191; continue; }
      case 191: // 6e3931
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3931, R); }
        edi = m.s32((esp + 0x6c /*arg2*/) >>> 0); // 6e3931: mov edi, dword ptr [esp + 0x6c]
        eax = (eax & -256) | (((m.u8((edi + 0x19) >>> 0)) & 0xff) << 0); // 6e3935: mov al, byte ptr [edi + 0x19]
        fa = (eax & 0xff); fb = 0xff; fk = 0; // 6e3938: cmp al, 0xff
        if (fa !== fb) { pc = 198; continue; } // 6e393a: jne 0x6e399f
        { pc = 192; continue; }
      case 192: // 6e393c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e393c, R); }
        eax = m.s32((edi + 0x19e) >>> 0); // 6e393c: mov eax, dword ptr [edi + 0x19e]
        ecx = (((m.u16((eax + 0x8ed0) >>> 0)) << 16 >> 16)) | 0; // 6e3942: movsx ecx, word ptr [eax + 0x8ed0]
        eax = 0x2e8ba2e9; // 6e3949: mov eax, 0x2e8ba2e9
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e394e: imul ecx
        edx = (edx >> 1) | 0; // 6e3950: sar edx, 1
        ecx = edx; // 6e3952: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e3954: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e3957: add edx, ecx
        ecx = 0x3c; // 6e3959: mov ecx, 0x3c
        ecx = ((ecx - edx) | 0) | 0; // 6e395e: sub ecx, edx
        eax = ecx; // 6e3960: mov eax, ecx
        eax = (eax << 4) | 0; // 6e3962: shl eax, 4
        eax = ((eax - ecx) | 0) | 0; // 6e3965: sub eax, ecx
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3967: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 6e396a: shl eax, 1
        fa = eax; fb = 0xbb8; fk = 2; // 6e396c: cmp eax, 0xbb8
        if (fa < fb) { pc = 194; continue; } // 6e3971: jl 0x6e3978
        { pc = 193; continue; }
      case 193: // 6e3973
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3973, R); }
        eax = 0xbb8; // 6e3973: mov eax, 0xbb8
        { pc = 194; continue; }
      case 194: // 6e3978
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3978, R); }
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e3978: mov edx, dword ptr [esp + 0x98]
        edx = ((edx + eax) | 0) | 0; // 6e397f: add edx, eax
        eax = (eax & -256) | (((m.u8((esi + 0xf) >>> 0)) & 0xff) << 0); // 6e3981: mov al, byte ptr [esi + 0xf]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 6e3984: cmp al, 1
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 196; continue; } // 6e3986: jle 0x6e3990
        { pc = 195; continue; }
      case 195: // 6e3988
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3988, R); }
        edx = ((edx + 0xdac) | 0) | 0; // 6e3988: add edx, 0xdac
        { pc = 202; continue; } // 6e398e: jmp 0x6e39e6
      case 196: // 6e3990
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3990, R); }
        fa = edx; fb = -2000; fk = 2; // 6e3990: cmp edx, 0xfffff830
        if (fa >= fb) { pc = 202; continue; } // 6e3996: jge 0x6e39e6
        { pc = 197; continue; }
      case 197: // 6e3998
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3998, R); }
        edx = -2000; // 6e3998: mov edx, 0xfffff830
        { pc = 202; continue; } // 6e399d: jmp 0x6e39e6
      case 198: // 6e399f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e399f, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e399f: test al, al
        if (((fr) & 0x80) !== 0) { pc = 201; continue; } // 6e39a1: jl 0x6e39df
        { pc = 199; continue; }
      case 199: // 6e39a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e39a3, R); }
        edx = m.s32((edi + 0x19e) >>> 0); // 6e39a3: mov edx, dword ptr [edi + 0x19e]
        eax = 0x2e8ba2e9; // 6e39a9: mov eax, 0x2e8ba2e9
        ecx = (((m.u16((edx + 0x8ed0) >>> 0)) << 16 >> 16)) | 0; // 6e39ae: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e39b5: imul ecx
        ecx = (ecx & -256) | (((m.u8((edi + 0x1f) >>> 0)) & 0xff) << 0); // 6e39b7: mov cl, byte ptr [edi + 0x1f]
        edx = (edx >> 1) | 0; // 6e39ba: sar edx, 1
        eax = edx; // 6e39bc: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e39be: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e39c1: add edx, eax
        edx = (edx & -256) | (((((edx & 0xff) - (ecx & 0xff)) & 0xff) & 0xff) << 0); // 6e39c3: sub dl, cl
        fa = (edx & 0xff); fb = 0x3c; fk = 0; // 6e39c5: cmp dl, 0x3c
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 201; continue; } // 6e39c8: jge 0x6e39df
        { pc = 200; continue; }
      case 200: // 6e39ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e39ca, R); }
        eax = ((((edx & 0xff)) << 24 >> 24)) | 0; // 6e39ca: movsx eax, dl
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e39cd: mov edx, dword ptr [esp + 0x98]
        eax = ((eax - 0x3c) | 0) | 0; // 6e39d4: sub eax, 0x3c
        ecx = (((eax + eax * 4) | 0)) | 0; // 6e39d7: lea ecx, [eax + eax*4]
        edx = (((edx + ecx * 8) | 0)) | 0; // 6e39da: lea edx, [edx + ecx*8]
        { pc = 202; continue; } // 6e39dd: jmp 0x6e39e6
      case 201: // 6e39df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e39df, R); }
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e39df: mov edx, dword ptr [esp + 0x98]
        { pc = 202; continue; }
      case 202: // 6e39e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e39e6, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e39e6: mov al, byte ptr [esp + 0x12]
        ebp = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e39ea: mov ebp, dword ptr [esp + 0x64]
        ecx = (((m.u16((edi + 0x35) >>> 0)) << 16 >> 16)) | 0; // 6e39ee: movsx ecx, word ptr [edi + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e39f2: inc al
        ecx = ((ecx - edx) | 0) | 0; // 6e39f4: sub ecx, edx
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, (eax & 0xff)); // 6e39f6: mov byte ptr [esp + 0x12], al
        eax = 0x51eb851f; // 6e39fa: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e39ff: imul ecx
        edx = (edx >> 4) | 0; // 6e3a01: sar edx, 4
        eax = edx; // 6e3a04: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e3a06: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e3a09: add edx, eax
        eax = m.s32((esp + 0x1c /*loc44*/) >>> 0); // 6e3a0b: mov eax, dword ptr [esp + 0x1c]
        eax = ((eax + edx) | 0) | 0; // 6e3a0f: add eax, edx
        m.w32((esp + 0x1c /*loc44*/) >>> 0, eax); // 6e3a11: mov dword ptr [esp + 0x1c], eax
        edi = eax; // 6e3a15: mov edi, eax
        { pc = 203; continue; }
      case 203: // 6e3a17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a17, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e3a17: mov eax, dword ptr [esp + 0x74]
        fr = (eax & 0x4) | 0; fk = 10; eax = (fr) | 0; // 6e3a1b: and eax, 4
        m.w32((esp + 0x50 /*loc10*/) >>> 0, eax); // 6e3a1e: mov dword ptr [esp + 0x50], eax
        if (fr === 0) { pc = 207; continue; } // 6e3a22: je 0x6e3a64
        { pc = 204; continue; }
      case 204: // 6e3a24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a24, R); }
        ecx = m.s32((ebp) >>> 0); // 6e3a24: mov ecx, dword ptr [ebp]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e3a27: mov eax, dword ptr [0xae2364]
        fa = ecx; fb = eax; fk = 2; // 6e3a2c: cmp ecx, eax
        if (fa >= fb) { pc = 207; continue; } // 6e3a2e: jge 0x6e3a64
        { pc = 205; continue; }
      case 205: // 6e3a30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a30, R); }
        ecx = m.s32(0xb74350); // 6e3a30: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x40d00000); // 6e3a36: push 0x40d00000
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x12); // 6e3a3b: push 0x12
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x5); // 6e3a3d: push 5
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e3a3f: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c1e30, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3a40: call 0x7c1e30
        R.st[0] = R.st[0] * 20.0; // 6e3a45: fmul qword ptr [0x968ea8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e3a4b: call 0x945640
        fr = (eax & eax) | 0; fk = 10; // 6e3a50: test eax, eax
        if (fr === 0) { pc = 207; continue; } // 6e3a52: je 0x6e3a64
        { pc = 206; continue; }
      case 206: // 6e3a54
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a54, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3a54: mov dl, byte ptr [esp + 0x12]
        edx = (edx & -256) | (((((edx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e3a58: inc dl
        edi = ((edi + eax) | 0) | 0; // 6e3a5a: add edi, eax
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, (edx & 0xff)); // 6e3a5c: mov byte ptr [esp + 0x12], dl
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3a60: mov dword ptr [esp + 0x1c], edi
        { pc = 207; continue; }
      case 207: // 6e3a64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a64, R); }
        fr = (m.u8((esp + 0x74 /*arg4*/) >>> 0) & 0x80) & 0xff; fk = 8; // 6e3a64: test byte ptr [esp + 0x74], 0x80
        if (fr === 0) { pc = 214; continue; } // 6e3a69: je 0x6e3aef
        { pc = 208; continue; }
      case 208: // 6e3a6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a6f, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3a6f: mov al, byte ptr [esp + 0x12]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e3a73: test al, al
        if (fr === 0) { pc = 210; continue; } // 6e3a75: je 0x6e3a8f
        { pc = 209; continue; }
      case 209: // 6e3a77
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a77, R); }
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e3a77: movsx ecx, byte ptr [esp + 0x12]
        eax = (((edi + edi * 4) | 0)) | 0; // 6e3a7c: lea eax, [edi + edi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3a7f: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 6e3a82: shl eax, 1
        edx = eax >> 31; // 6e3a84: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e3a85: idiv ecx
        ebx = eax; // 6e3a87: mov ebx, eax
        m.w32((esp + 0x28 /*loc38*/) >>> 0, ebx); // 6e3a89: mov dword ptr [esp + 0x28], ebx
        { pc = 211; continue; } // 6e3a8d: jmp 0x6e3a93
      case 210: // 6e3a8f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a8f, R); }
        ebx = m.s32((esp + 0x28 /*loc38*/) >>> 0); // 6e3a8f: mov ebx, dword ptr [esp + 0x28]
        { pc = 211; continue; }
      case 211: // 6e3a93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3a93, R); }
        edx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e3a93: mov edx, dword ptr [esp + 0x78]
        eax = m.s32((esp + 0x2c /*loc34*/) >>> 0); // 6e3a97: mov eax, dword ptr [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e3a9b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2); // 6e3a9c: push 2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e3a9e: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e3a9f: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e3aa0: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e86d0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3aa1: call 0x6e86d0
        ecx = (ecx & -256) | (((m.u8((esp + 0x26 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3aa6: mov cl, byte ptr [esp + 0x26]
        esp = ((esp + 0x14) | 0) | 0; // 6e3aaa: add esp, 0x14
        ecx = (ecx & -256) | (((((ecx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e3aad: inc cl
        m.w32((esp + 0x34 /*loc2c*/) >>> 0, eax); // 6e3aaf: mov dword ptr [esp + 0x34], eax
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, (ecx & 0xff)); // 6e3ab3: mov byte ptr [esp + 0x12], cl
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e3ab7: movsx ecx, ax
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc4d*/) >>> 0)) & 0xff) << 0); // 6e3aba: mov al, byte ptr [esp + 0x13]
        edi = ((edi + ecx) | 0) | 0; // 6e3abe: add edi, ecx
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e3ac0: test al, al
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3ac2: mov dword ptr [esp + 0x1c], edi
        if (fr === 0) { pc = 215; continue; } // 6e3ac6: je 0x6e3af3
        { pc = 212; continue; }
      case 212: // 6e3ac8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ac8, R); }
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e3ac8: movsx ecx, byte ptr [esp + 0x12]
        eax = (((edi + edi * 4) | 0)) | 0; // 6e3acd: lea eax, [edi + edi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3ad0: lea eax, [eax + eax*4]
        eax = (eax << 3) | 0; // 6e3ad3: shl eax, 3
        edx = eax >> 31; // 6e3ad6: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e3ad7: idiv ecx
        fa = eax; fb = m.s32((esp + 0x84 /*arg8*/) >>> 0); fk = 2; // 6e3ad9: cmp eax, dword ptr [esp + 0x84]
        if (fa >= fb) { pc = 215; continue; } // 6e3ae0: jge 0x6e3af3
        { pc = 213; continue; }
      case 213: // 6e3ae2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ae2, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3ae2: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3ae3: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3ae4: pop ebp
        eax = -10000; // 6e3ae5: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3aea: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e3aeb: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e3aee: ret
      case 214: // 6e3aef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3aef, R); }
        ebx = m.s32((esp + 0x28 /*loc38*/) >>> 0); // 6e3aef: mov ebx, dword ptr [esp + 0x28]
        { pc = 215; continue; }
      case 215: // 6e3af3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3af3, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e3af3: mov eax, dword ptr [esp + 0x74]
        fr = (eax & 0x100) | 0; fk = 10; eax = (fr) | 0; // 6e3af7: and eax, 0x100
        m.w32((esp + 0x48 /*loc18*/) >>> 0, eax); // 6e3afc: mov dword ptr [esp + 0x48], eax
        if (fr === 0) { pc = 239; break out; } // 6e3b00: je 0x6e3c0e
        { pc = 216; continue; }
      case 216: // 6e3b06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b06, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3b06: mov al, byte ptr [esp + 0x12]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e3b0a: test al, al
        if (fr === 0) { pc = 224; continue; } // 6e3b0c: je 0x6e3b74
        { pc = 217; continue; }
      case 217: // 6e3b0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b0e, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 6e3b0e: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e3b14: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3b15: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 6e3b1a: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 6e3b1c: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 219; continue; } // 6e3b21: je 0x6e3b3b
        { pc = 218; continue; }
      case 218: // 6e3b23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b23, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 6e3b23: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 6e3b26: mov ecx, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 6e3b2c: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 6e3b2f: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 6e3b32: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 6e3b34: add ecx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 6e3b36: lea eax, [ecx + edx*4]
        { pc = 220; continue; } // 6e3b39: jmp 0x6e3b3d
      case 219: // 6e3b3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b3b, R); }
        eax = 0; // 6e3b3b: xor eax, eax
        { pc = 220; continue; }
      case 220: // 6e3b3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b3d, R); }
        ecx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e3b3d: mov ecx, dword ptr [esp + 0x78]
        fa = eax; fb = ecx; fk = 2; // 6e3b41: cmp eax, ecx
        eax = (((edi + edi * 4) | 0)) | 0; // 6e3b43: lea eax, [edi + edi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3b46: lea eax, [eax + eax*4]
        if (fa !== fb) { pc = 222; continue; } // 6e3b49: jne 0x6e3b64
        { pc = 221; continue; }
      case 221: // 6e3b4b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b4b, R); }
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e3b4b: movsx ecx, byte ptr [esp + 0x12]
        edx = eax >> 31; // 6e3b50: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e3b51: idiv ecx
        edx = m.s32((ebp + 0x61) >>> 0); // 6e3b53: mov edx, dword ptr [ebp + 0x61]
        ebx = eax; // 6e3b56: mov ebx, eax
        eax = (eax & -65536) | (((m.u16((edx + 0x7) >>> 0)) & 0xffff) << 0); // 6e3b58: mov ax, word ptr [edx + 7]
        eax = (eax & -65536) | (((Math.imul((((eax & 0xffff)) << 16 >> 16), 0x19) & 0xffff) & 0xffff) << 0); // 6e3b5c: imul ax, ax, 0x19
        ebx = ((ebx + eax) | 0) | 0; // 6e3b60: add ebx, eax
        { pc = 223; continue; } // 6e3b62: jmp 0x6e3b70
      case 222: // 6e3b64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b64, R); }
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e3b64: movsx ecx, byte ptr [esp + 0x12]
        eax = (eax << 1) | 0; // 6e3b69: shl eax, 1
        edx = eax >> 31; // 6e3b6b: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e3b6c: idiv ecx
        ebx = eax; // 6e3b6e: mov ebx, eax
        { pc = 223; continue; }
      case 223: // 6e3b70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b70, R); }
        m.w32((esp + 0x28 /*loc38*/) >>> 0, ebx); // 6e3b70: mov dword ptr [esp + 0x28], ebx
        { pc = 224; continue; }
      case 224: // 6e3b74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b74, R); }
        edx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e3b74: mov edx, dword ptr [esp + 0x78]
        eax = m.s32((esp + 0x2c /*loc34*/) >>> 0); // 6e3b78: mov eax, dword ptr [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e3b7c: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e3b7d: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e3b7f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e3b80: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e3b81: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e86d0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3b82: call 0x6e86d0
        esp = ((esp + 0x14) | 0) | 0; // 6e3b87: add esp, 0x14
        fa = m.u16((esp + 0x34 /*loc2c*/) >>> 0); fb = 0xffff; fk = 1; // 6e3b8a: cmp word ptr [esp + 0x34], -1
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 227; continue; } // 6e3b90: jle 0x6e3b9d
        { pc = 225; continue; }
      case 225: // 6e3b92
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b92, R); }
        ecx = m.s32((esp + 0x34 /*loc2c*/) >>> 0); // 6e3b92: mov ecx, dword ptr [esp + 0x34]
        fa = (eax & 0xffff); fb = (ecx & 0xffff); fk = 1; // 6e3b96: cmp ax, cx
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 227; continue; } // 6e3b99: jge 0x6e3b9d
        { pc = 226; continue; }
      case 226: // 6e3b9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b9b, R); }
        eax = ecx; // 6e3b9b: mov eax, ecx
        { pc = 227; continue; }
      case 227: // 6e3b9d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3b9d, R); }
        ecx = m.s32((ebp + 0x61) >>> 0); // 6e3b9d: mov ecx, dword ptr [ebp + 0x61]
        fr = (ecx & ecx) | 0; fk = 10; // 6e3ba0: test ecx, ecx
        if (fr === 0) { pc = 236; continue; } // 6e3ba2: je 0x6e3bce
        { pc = 228; continue; }
      case 228: // 6e3ba4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ba4, R); }
        edx = (edx & -256) | (((m.u8((ecx + 0x1b) >>> 0)) & 0xff) << 0); // 6e3ba4: mov dl, byte ptr [ecx + 0x1b]
        fa = (edx & 0xff); fb = 0x6; fk = 0; // 6e3ba7: cmp dl, 6
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 230; continue; } // 6e3baa: jge 0x6e3bb1
        { pc = 229; continue; }
      case 229: // 6e3bac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bac, R); }
        eax = ((eax - 0xa) | 0) | 0; // 6e3bac: sub eax, 0xa
        { pc = 232; continue; } // 6e3baf: jmp 0x6e3bb9
      case 230: // 6e3bb1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bb1, R); }
        fa = (edx & 0xff); fb = 0xa; fk = 0; // 6e3bb1: cmp dl, 0xa
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 232; continue; } // 6e3bb4: jge 0x6e3bb9
        { pc = 231; continue; }
      case 231: // 6e3bb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bb6, R); }
        eax = ((eax - 0x5) | 0) | 0; // 6e3bb6: sub eax, 5
        { pc = 232; continue; }
      case 232: // 6e3bb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bb9, R); }
        ecx = (ecx & -256) | (((m.u8((ecx + 0x36) >>> 0)) & 0xff) << 0); // 6e3bb9: mov cl, byte ptr [ecx + 0x36]
        fa = (ecx & 0xff); fb = 0x6; fk = 0; // 6e3bbc: cmp cl, 6
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 234; continue; } // 6e3bbf: jge 0x6e3bc6
        { pc = 233; continue; }
      case 233: // 6e3bc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bc1, R); }
        eax = ((eax - 0xf) | 0) | 0; // 6e3bc1: sub eax, 0xf
        { pc = 236; continue; } // 6e3bc4: jmp 0x6e3bce
      case 234: // 6e3bc6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bc6, R); }
        fa = (ecx & 0xff); fb = 0xa; fk = 0; // 6e3bc6: cmp cl, 0xa
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 236; continue; } // 6e3bc9: jge 0x6e3bce
        { pc = 235; continue; }
      case 235: // 6e3bcb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bcb, R); }
        eax = ((eax - 0xa) | 0) | 0; // 6e3bcb: sub eax, 0xa
        { pc = 236; continue; }
      case 236: // 6e3bce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3bce, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3bce: mov bl, byte ptr [esp + 0x12]
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e3bd2: movsx ecx, ax
        eax = (eax & -256) | (((m.u8((esp + 0x13 /*loc4d*/) >>> 0)) & 0xff) << 0); // 6e3bd5: mov al, byte ptr [esp + 0x13]
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e3bd9: inc bl
        edi = ((edi + ecx) | 0) | 0; // 6e3bdb: add edi, ecx
        m.w8((esp + 0x12 /*loc4e*/) >>> 0, (ebx & 0xff)); // 6e3bdd: mov byte ptr [esp + 0x12], bl
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e3be1: test al, al
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3be3: mov dword ptr [esp + 0x1c], edi
        if (fr === 0) { pc = 239; break out; } // 6e3be7: je 0x6e3c0e
        { pc = 237; continue; }
      case 237: // 6e3be9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3be9, R); }
        eax = (((edi + edi * 4) | 0)) | 0; // 6e3be9: lea eax, [edi + edi*4]
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e3bec: movsx ecx, bl
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3bef: lea eax, [eax + eax*4]
        eax = (eax << 3) | 0; // 6e3bf2: shl eax, 3
        edx = eax >> 31; // 6e3bf5: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e3bf6: idiv ecx
        fa = eax; fb = m.s32((esp + 0x84 /*arg8*/) >>> 0); fk = 2; // 6e3bf8: cmp eax, dword ptr [esp + 0x84]
        if (fa >= fb) { pc = 239; break out; } // 6e3bff: jge 0x6e3c0e
        { pc = 238; continue; }
      case 238: // 6e3c01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c01, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3c01: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3c02: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3c03: pop ebp
        eax = -10000; // 6e3c04: mov eax, 0xffffd8f0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e3c09: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e3c0a: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e3c0d: ret
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_2(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 239: // 6e3c0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c0e, R); }
        ebx = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e3c0e: mov ebx, dword ptr [esp + 0x74]
        fr = (ebx & 0x40000) | 0; fk = 10; // 6e3c12: test ebx, 0x40000
        if (fr === 0) { pc = 255; continue; } // 6e3c18: je 0x6e3dcf
        { pc = 240; continue; }
      case 240: // 6e3c1e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c1e, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e3c1e: mov edx, dword ptr [0xae2364]
        eax = m.s32((ebp) >>> 0); // 6e3c24: mov eax, dword ptr [ebp]
        fa = eax; fb = edx; fk = 2; // 6e3c27: cmp eax, edx
        if (fa >= fb) { pc = 255; continue; } // 6e3c29: jge 0x6e3dcf
        { pc = 241; continue; }
      case 241: // 6e3c2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c2f, R); }
        ecx = m.s32(0xb74350); // 6e3c2f: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e3c35: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c1950, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3c36: call 0x7c1950
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e3c3b: movsx eax, al
        ecx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e3c3e: mov ecx, dword ptr [esp + 0x78]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e3c42: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3c49: fild dword ptr [esp + 0x98]
        fa = ecx; fb = m.s32((ebp + 0x39) >>> 0); fk = 2; // 6e3c50: cmp ecx, dword ptr [ebp + 0x39]
        R.st[0] = R.st[0] * 0.2; // 6e3c53: fmul qword ptr [0x968918]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e3c59: fstp dword ptr [esp + 0x98]
        if (fa !== fb) { pc = 250; continue; } // 6e3c60: jne 0x6e3d44
        { pc = 242; continue; }
      case 242: // 6e3c66
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c66, R); }
        eax = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e3c66: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 6e3c6d: test eax, eax
        if (fr === 0) { pc = 250; continue; } // 6e3c6f: je 0x6e3d44
        { pc = 243; continue; }
      case 243: // 6e3c75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c75, R); }
        ecx = m.s32((eax + 0x3e) >>> 0); // 6e3c75: mov ecx, dword ptr [eax + 0x3e]
        edx = m.s32((eax + 0x42) >>> 0); // 6e3c78: mov edx, dword ptr [eax + 0x42]
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3c7b: mov ax, word ptr [ebp + 0x40]
        m.w32((esp + 0x34 /*loc2c*/) >>> 0, ecx); // 6e3c7f: mov dword ptr [esp + 0x34], ecx
        m.w32((esp + 0x38 /*loc28*/) >>> 0, edx); // 6e3c83: mov dword ptr [esp + 0x38], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x36 /*loc2a*/) >>> 0)) & 0xffff) << 0); // 6e3c87: mov dx, word ptr [esp + 0x36]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 6e3c8c: cmp dx, ax
        if (fa < fb) { pc = 246; continue; } // 6e3c8f: jb 0x6e3ca8
        { pc = 244; continue; }
      case 244: // 6e3c91
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c91, R); }
        if (fa > fb) { pc = 250; continue; } // 6e3c91: ja 0x6e3d44
        { pc = 245; continue; }
      case 245: // 6e3c97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3c97, R); }
        eax = 0; // 6e3c97: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((ebp + 0x3e) >>> 0); fk = 1; // 6e3c99: cmp cx, word ptr [ebp + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 6e3c9d: setl al
        fr = (eax & eax) | 0; fk = 10; // 6e3ca0: test eax, eax
        if (fr === 0) { pc = 250; continue; } // 6e3ca2: je 0x6e3d44
        { pc = 246; continue; }
      case 246: // 6e3ca8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ca8, R); }
        eax = (((esp + 0x58) | 0)) | 0; // 6e3ca8: lea eax, [esp + 0x58]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x16d); // 6e3cac: push 0x16d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e3cb1: push eax
        ecx = 0xae2c90; // 6e3cb2: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3cb7: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 6e3cbc: mov ecx, dword ptr [eax]
        edx = m.s32((eax + 0x4) >>> 0); // 6e3cbe: mov edx, dword ptr [eax + 4]
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3cc1: mov ax, word ptr [ebp + 0x40]
        m.w32((esp + 0x34 /*loc2c*/) >>> 0, ecx); // 6e3cc5: mov dword ptr [esp + 0x34], ecx
        m.w32((esp + 0x38 /*loc28*/) >>> 0, edx); // 6e3cc9: mov dword ptr [esp + 0x38], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x36 /*loc2a*/) >>> 0)) & 0xffff) << 0); // 6e3ccd: mov dx, word ptr [esp + 0x36]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 6e3cd2: cmp dx, ax
        if (fa < fb) { pc = 249; continue; } // 6e3cd5: jb 0x6e3ce6
        { pc = 247; continue; }
      case 247: // 6e3cd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3cd7, R); }
        if (fa > fb) { pc = 250; continue; } // 6e3cd7: ja 0x6e3d44
        { pc = 248; continue; }
      case 248: // 6e3cd9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3cd9, R); }
        eax = 0; // 6e3cd9: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((ebp + 0x3e) >>> 0); fk = 1; // 6e3cdb: cmp cx, word ptr [ebp + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 6e3cdf: setl al
        fr = (eax & eax) | 0; fk = 10; // 6e3ce2: test eax, eax
        if (fr === 0) { pc = 250; continue; } // 6e3ce4: je 0x6e3d44
        { pc = 249; continue; }
      case 249: // 6e3ce6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ce6, R); }
        eax = 0; // 6e3ce6: xor eax, eax
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3ce8: mov ax, word ptr [ebp + 0x40]
        ecx = eax; // 6e3cec: mov ecx, eax
        eax = 0; // 6e3cee: xor eax, eax
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 6e3cf0: mov ax, word ptr [0xae2c92]
        eax = ((eax - ecx) | 0) | 0; // 6e3cf6: sub eax, ecx
        ecx = (((m.u16((ebp + 0x3e) >>> 0)) << 16 >> 16)) | 0; // 6e3cf8: movsx ecx, word ptr [ebp + 0x3e]
        edx = (((eax + eax * 8) | 0)) | 0; // 6e3cfc: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 6e3cff: lea eax, [eax + edx*8]
        edx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 6e3d02: movsx edx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3d09: lea eax, [eax + eax*4]
        eax = ((eax - ecx) | 0) | 0; // 6e3d0c: sub eax, ecx
        eax = ((eax + edx) | 0) | 0; // 6e3d0e: add eax, edx
        m.w32((esp + 0x84 /*arg8*/) >>> 0, eax); // 6e3d10: mov dword ptr [esp + 0x84], eax
        R.fpush(R.m.s32(((esp + 0x84) | 0) >>> 0)); // 6e3d17: fild dword ptr [esp + 0x84]
        R.fpush(R.st[0]); // 6e3d1e: fld st(0)
        R.st[0] = 365.0 - R.st[0]; // 6e3d20: fsubr qword ptr [0x969070]
        R.st[0] = R.st[0] * 7.5; // 6e3d26: fmul qword ptr [0x968eb0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6e3d2c: fxch st(1)
        R.st[0] = R.st[0] * R.f32(((esp + 0x98) | 0)); // 6e3d2e: fmul dword ptr [esp + 0x98]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e3d35: faddp st(1)
        R.st[0] = R.st[0] * 0.0027397260273972603; // 6e3d37: fmul qword ptr [0x968e10]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e3d3d: fstp dword ptr [esp + 0x98]
        { pc = 250; continue; }
      case 250: // 6e3d44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3d44, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e3d44: fld dword ptr [esp + 0x98]
        R.fcom(R.st[0], 6.8); R.fpop(); // 6e3d4b: fcomp qword ptr [0x968998]
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e3d51: fld dword ptr [esp + 0x98]
        eax = (eax & -65536) | R.sw(); // 6e3d58: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e3d5a: test ah, 0x41
        if (fr !== 0) { pc = 252; continue; } // 6e3d5d: jne 0x6e3d8c
        { pc = 251; continue; }
      case 251: // 6e3d5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3d5f, R); }
        eax = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e3d5f: movsx eax, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 3.125; // 6e3d64: fmul qword ptr [0x96d638]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e3d6a: mov dword ptr [esp + 0x98], eax
        R.st[0] = R.st[0] - 21.0; // 6e3d71: fsub qword ptr [0x96d630]
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3d77: fild dword ptr [esp + 0x98]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e3d7e: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e3d80: call 0x945640
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e3d85: movsx ecx, al
        edi = ((edi + ecx) | 0) | 0; // 6e3d88: add edi, ecx
        { pc = 254; continue; } // 6e3d8a: jmp 0x6e3dcb
      case 252: // 6e3d8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3d8c, R); }
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e3d8c: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e3d92: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e3d94: test ah, 0x41
        if (fr !== 0) { pc = 255; continue; } // 6e3d97: jne 0x6e3dcf
        { pc = 253; continue; }
      case 253: // 6e3d99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3d99, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e3d99: fld dword ptr [esp + 0x98]
        edx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e3da0: movsx edx, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 6.25; // 6e3da5: fmul qword ptr [0x96d628]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e3dab: mov dword ptr [esp + 0x98], edx
        R.st[0] = R.st[0] - 42.0; // 6e3db2: fsub qword ptr [0x96d620]
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3db8: fild dword ptr [esp + 0x98]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e3dbf: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e3dc1: call 0x945640
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e3dc6: movsx eax, al
        edi = ((edi + eax) | 0) | 0; // 6e3dc9: add edi, eax
        { pc = 254; continue; }
      case 254: // 6e3dcb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3dcb, R); }
        m.w32((esp + 0x1c /*loc44*/) >>> 0, edi); // 6e3dcb: mov dword ptr [esp + 0x1c], edi
        { pc = 255; continue; }
      case 255: // 6e3dcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3dcf, R); }
        fr = ((ebx & 0xff) & 0x2) & 0xff; fk = 8; // 6e3dcf: test bl, 2
        if (fr === 0) { pc = 307; continue; } // 6e3dd2: je 0x6e42a1
        { pc = 256; continue; }
      case 256: // 6e3dd8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3dd8, R); }
        ecx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e3dd8: mov ecx, dword ptr [esp + 0x64]
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e3ddc: mov edx, dword ptr [0xae2364]
        fa = m.s32((ecx) >>> 0); fb = edx; fk = 2; // 6e3de2: cmp dword ptr [ecx], edx
        if (fa >= fb) { pc = 307; continue; } // 6e3de4: jge 0x6e42a1
        { pc = 257; continue; }
      case 257: // 6e3dea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3dea, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e3dea: mov al, byte ptr [esp + 0x12]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, 0x40d9999a); // 6e3dee: mov dword ptr [esp + 0x98], 0x40d9999a
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e3df9: test al, al
        if (fr === 0) { pc = 261; continue; } // 6e3dfb: je 0x6e3e3e
        { pc = 258; continue; }
      case 258: // 6e3dfd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3dfd, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e3dfd: movsx ecx, al
        eax = m.s32((esp + 0x1c /*loc44*/) >>> 0); // 6e3e00: mov eax, dword ptr [esp + 0x1c]
        edx = eax >> 31; // 6e3e04: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e3e05: idiv ecx
        fa = eax; fb = 0x96; fk = 2; // 6e3e07: cmp eax, 0x96
        if (fa <= fb) { pc = 261; continue; } // 6e3e0c: jle 0x6e3e3e
        { pc = 259; continue; }
      case 259: // 6e3e0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e0e, R); }
        eax = ((eax + -150) | 0) | 0; // 6e3e0e: add eax, 0xffffff6a
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e3e13: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3e1a: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.05000000074505806; // 6e3e21: fmul dword ptr [0x96d61c]
        R.st[0] = R.st[0] + 6.800000190734863; // 6e3e27: fadd dword ptr [0x96d618]
        R.fpush(R.st[0]); // 6e3e2d: fld st(0)
        R.fcom(R.st[0], 7.3); R.fpop(); // 6e3e2f: fcomp qword ptr [0x96d610]
        eax = (eax & -65536) | R.sw(); // 6e3e35: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e3e37: test ah, 0x41
        if (fr !== 0) { pc = 264; continue; } // 6e3e3a: jne 0x6e3e82
        { pc = 260; continue; }
      case 260: // 6e3e3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e3c, R); }
        { pc = 263; continue; } // 6e3e3c: jmp 0x6e3e7a
      case 261: // 6e3e3e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e3e, R); }
        eax = m.s32((esp + 0x28 /*loc38*/) >>> 0); // 6e3e3e: mov eax, dword ptr [esp + 0x28]
        fa = (eax & 0xffff); fb = 0x96; fk = 1; // 6e3e42: cmp ax, 0x96
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 265; continue; } // 6e3e46: jle 0x6e3e89
        { pc = 262; continue; }
      case 262: // 6e3e48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e48, R); }
        edx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e3e48: movsx edx, ax
        edx = ((edx - 0x96) | 0) | 0; // 6e3e4b: sub edx, 0x96
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e3e51: mov dword ptr [esp + 0x98], edx
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e3e58: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.05000000074505806; // 6e3e5f: fmul dword ptr [0x96d61c]
        R.st[0] = R.st[0] + 6.800000190734863; // 6e3e65: fadd dword ptr [0x96d618]
        R.fpush(R.st[0]); // 6e3e6b: fld st(0)
        R.fcom(R.st[0], 7.3); R.fpop(); // 6e3e6d: fcomp qword ptr [0x96d610]
        eax = (eax & -65536) | R.sw(); // 6e3e73: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e3e75: test ah, 0x41
        if (fr !== 0) { pc = 264; continue; } // 6e3e78: jne 0x6e3e82
        { pc = 263; continue; }
      case 263: // 6e3e7a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e7a, R); }
        R.fpop(); // 6e3e7a: fstp st(0)
        R.fpush(7.3); // 6e3e7c: fld qword ptr [0x96d610]
        { pc = 264; continue; }
      case 264: // 6e3e82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e82, R); }
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e3e82: fstp dword ptr [esp + 0x98]
        { pc = 265; continue; }
      case 265: // 6e3e89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3e89, R); }
        eax = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e3e89: mov eax, dword ptr [esp + 0x98]
        ecx = m.s32(0xb74350); // 6e3e90: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e3e96: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x12); // 6e3e97: push 0x12
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 6e3e99: push 6
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e3e9b: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c1e30, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3e9c: call 0x7c1e30
        eax = (eax & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e3ea1: mov al, byte ptr [esp + 0x68]
        edi = m.s32(0xb74350); // 6e3ea5: mov edi, dword ptr [0xb74350]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e3eab: fstp dword ptr [esp + 0x98]
        fa = (eax & 0xff); fb = 0x21; fk = 0; // 6e3eb2: cmp al, 0x21
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 274; continue; } // 6e3eb4: jle 0x6e3f17
        { pc = 266; continue; }
      case 266: // 6e3eb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3eb6, R); }
        R.fpush(R.f64(((edi + 0x18) | 0))); // 6e3eb6: fld qword ptr [edi + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e3eb9: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e3ebf: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x40) & 0xff; fk = 8; // 6e3ec1: test ah, 0x40
        if (fr !== 0) { pc = 268; continue; } // 6e3ec4: jne 0x6e3ece
        { pc = 267; continue; }
      case 267: // 6e3ec6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ec6, R); }
        R.fpush(R.f64(((edi + 0x10) | 0))); // 6e3ec6: fld qword ptr [edi + 0x10]
        R.st[0] = R.st[0] / R.f64(((edi + 0x18) | 0)); // 6e3ec9: fdiv qword ptr [edi + 0x18]
        { pc = 269; continue; } // 6e3ecc: jmp 0x6e3ed4
      case 268: // 6e3ece
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ece, R); }
        R.fpush(6.8); // 6e3ece: fld qword ptr [0x968998]
        { pc = 269; continue; }
      case 269: // 6e3ed4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3ed4, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e3ed4: fld dword ptr [esp + 0x98]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6e3edb: fxch st(1)
        R.st[0] = R.st[0] + 0.125; // 6e3edd: fadd qword ptr [0x968fd0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6e3ee3: fcompp
        eax = (eax & -65536) | R.sw(); // 6e3ee5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e3ee7: test ah, 1
        if (fr === 0) { pc = 274; continue; } // 6e3eea: je 0x6e3f17
        { pc = 270; continue; }
      case 270: // 6e3eec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3eec, R); }
        R.fpush(R.f64(((edi + 0x18) | 0))); // 6e3eec: fld qword ptr [edi + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e3eef: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e3ef5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x40) & 0xff; fk = 8; // 6e3ef7: test ah, 0x40
        if (fr !== 0) { pc = 272; continue; } // 6e3efa: jne 0x6e3f04
        { pc = 271; continue; }
      case 271: // 6e3efc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3efc, R); }
        R.fpush(R.f64(((edi + 0x10) | 0))); // 6e3efc: fld qword ptr [edi + 0x10]
        R.st[0] = R.st[0] / R.f64(((edi + 0x18) | 0)); // 6e3eff: fdiv qword ptr [edi + 0x18]
        { pc = 273; continue; } // 6e3f02: jmp 0x6e3f0a
      case 272: // 6e3f04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f04, R); }
        R.fpush(6.8); // 6e3f04: fld qword ptr [0x968998]
        { pc = 273; continue; }
      case 273: // 6e3f0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f0a, R); }
        R.st[0] = R.st[0] + 0.125; // 6e3f0a: fadd qword ptr [0x968fd0]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e3f10: fstp dword ptr [esp + 0x98]
        { pc = 274; continue; }
      case 274: // 6e3f17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f17, R); }
        ebp = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e3f17: mov ebp, dword ptr [esp + 0x64]
        ebx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e3f1b: mov ebx, dword ptr [esp + 0x78]
        fa = ebx; fb = m.s32((ebp + 0x39) >>> 0); fk = 2; // 6e3f1f: cmp ebx, dword ptr [ebp + 0x39]
        if (fa !== fb) { pc = 291; continue; } // 6e3f22: jne 0x6e40b7
        { pc = 275; continue; }
      case 275: // 6e3f28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f28, R); }
        eax = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e3f28: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 6e3f2f: test eax, eax
        if (fr === 0) { pc = 291; continue; } // 6e3f31: je 0x6e40b7
        { pc = 276; continue; }
      case 276: // 6e3f37
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f37, R); }
        ecx = m.s32((eax + 0x3e) >>> 0); // 6e3f37: mov ecx, dword ptr [eax + 0x3e]
        edx = m.s32((eax + 0x42) >>> 0); // 6e3f3a: mov edx, dword ptr [eax + 0x42]
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3f3d: mov ax, word ptr [ebp + 0x40]
        m.w32((esp + 0x34 /*loc2c*/) >>> 0, ecx); // 6e3f41: mov dword ptr [esp + 0x34], ecx
        m.w32((esp + 0x38 /*loc28*/) >>> 0, edx); // 6e3f45: mov dword ptr [esp + 0x38], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x36 /*loc2a*/) >>> 0)) & 0xffff) << 0); // 6e3f49: mov dx, word ptr [esp + 0x36]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 6e3f4e: cmp dx, ax
        if (fa < fb) { pc = 279; continue; } // 6e3f51: jb 0x6e3f6a
        { pc = 277; continue; }
      case 277: // 6e3f53
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f53, R); }
        if (fa > fb) { pc = 291; continue; } // 6e3f53: ja 0x6e40b7
        { pc = 278; continue; }
      case 278: // 6e3f59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f59, R); }
        eax = 0; // 6e3f59: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((ebp + 0x3e) >>> 0); fk = 1; // 6e3f5b: cmp cx, word ptr [ebp + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 6e3f5f: setl al
        fr = (eax & eax) | 0; fk = 10; // 6e3f62: test eax, eax
        if (fr === 0) { pc = 291; continue; } // 6e3f64: je 0x6e40b7
        { pc = 279; continue; }
      case 279: // 6e3f6a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f6a, R); }
        eax = (((esp + 0x58) | 0)) | 0; // 6e3f6a: lea eax, [esp + 0x58]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x16d); // 6e3f6e: push 0x16d
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e3f73: push eax
        ecx = 0xae2c90; // 6e3f74: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e3f79: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 6e3f7e: mov ecx, dword ptr [eax]
        edx = m.s32((eax + 0x4) >>> 0); // 6e3f80: mov edx, dword ptr [eax + 4]
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3f83: mov ax, word ptr [ebp + 0x40]
        m.w32((esp + 0x34 /*loc2c*/) >>> 0, ecx); // 6e3f87: mov dword ptr [esp + 0x34], ecx
        m.w32((esp + 0x38 /*loc28*/) >>> 0, edx); // 6e3f8b: mov dword ptr [esp + 0x38], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x36 /*loc2a*/) >>> 0)) & 0xffff) << 0); // 6e3f8f: mov dx, word ptr [esp + 0x36]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 6e3f94: cmp dx, ax
        if (fa < fb) { pc = 282; continue; } // 6e3f97: jb 0x6e3fb0
        { pc = 280; continue; }
      case 280: // 6e3f99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f99, R); }
        if (fa > fb) { pc = 290; continue; } // 6e3f99: ja 0x6e40b1
        { pc = 281; continue; }
      case 281: // 6e3f9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3f9f, R); }
        eax = 0; // 6e3f9f: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((ebp + 0x3e) >>> 0); fk = 1; // 6e3fa1: cmp cx, word ptr [ebp + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 6e3fa5: setl al
        fr = (eax & eax) | 0; fk = 10; // 6e3fa8: test eax, eax
        if (fr === 0) { pc = 290; continue; } // 6e3faa: je 0x6e40b1
        { pc = 282; continue; }
      case 282: // 6e3fb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e3fb0, R); }
        eax = 0; // 6e3fb0: xor eax, eax
        eax = (eax & -65536) | (((m.u16((ebp + 0x40) >>> 0)) & 0xffff) << 0); // 6e3fb2: mov ax, word ptr [ebp + 0x40]
        ecx = eax; // 6e3fb6: mov ecx, eax
        eax = 0; // 6e3fb8: xor eax, eax
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 6e3fba: mov ax, word ptr [0xae2c92]
        eax = ((eax - ecx) | 0) | 0; // 6e3fc0: sub eax, ecx
        ecx = (((m.u16((ebp + 0x3e) >>> 0)) << 16 >> 16)) | 0; // 6e3fc2: movsx ecx, word ptr [ebp + 0x3e]
        edx = (((eax + eax * 8) | 0)) | 0; // 6e3fc6: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 6e3fc9: lea eax, [eax + edx*8]
        edx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 6e3fcc: movsx edx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e3fd3: lea eax, [eax + eax*4]
        eax = ((eax - ecx) | 0) | 0; // 6e3fd6: sub eax, ecx
        eax = ((eax + edx) | 0) | 0; // 6e3fd8: add eax, edx
        m.w32((esp + 0x84 /*arg8*/) >>> 0, eax); // 6e3fda: mov dword ptr [esp + 0x84], eax
        eax = m.s32((ebp + 0x61) >>> 0); // 6e3fe1: mov eax, dword ptr [ebp + 0x61]
        R.fpush(R.m.s32(((esp + 0x84) | 0) >>> 0)); // 6e3fe4: fild dword ptr [esp + 0x84]
        ecx = (((m.u8((eax + 0xf) >>> 0)) << 24 >> 24)) | 0; // 6e3feb: movsx ecx, byte ptr [eax + 0xf]
        R.fpush(R.st[0]); // 6e3fef: fld st(0)
        R.st[0] = 365.0 - R.st[0]; // 6e3ff1: fsubr qword ptr [0x969070]
        eax = 0x66666667; // 6e3ff7: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e3ffc: imul ecx
        R.st[0] = R.st[0] * 7.5; // 6e3ffe: fmul qword ptr [0x968eb0]
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e4004: fld dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * R.st[2]; // 6e400b: fmul st(2)
        eax = (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) << 24 >> 24)) | 0; // 6e400d: movsx eax, byte ptr [esp + 0x68]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e4012: faddp st(1)
        edx = (edx >> 2) | 0; // 6e4014: sar edx, 2
        ecx = edx; // 6e4017: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e4019: shr ecx, 0x1f
        R.st[0] = R.st[0] * 0.0027397260273972603; // 6e401c: fmul qword ptr [0x968e10]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e4022: fstp dword ptr [esp + 0x98]
        edx = (((edx + ecx + 0x22) | 0)) | 0; // 6e4029: lea edx, [edx + ecx + 0x22]
        fa = eax; fb = edx; fk = 2; // 6e402d: cmp eax, edx
        R.fpop(); // 6e402f: fstp st(0)
        if (fa <= fb) { pc = 290; continue; } // 6e4031: jle 0x6e40b1
        { pc = 283; continue; }
      case 283: // 6e4033
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4033, R); }
        edi = m.s32(0xb74350); // 6e4033: mov edi, dword ptr [0xb74350]
        R.fpush(R.f64(((edi + 0x18) | 0))); // 6e4039: fld qword ptr [edi + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e403c: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e4042: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x40) & 0xff; fk = 8; // 6e4044: test ah, 0x40
        if (fr !== 0) { pc = 285; continue; } // 6e4047: jne 0x6e4051
        { pc = 284; continue; }
      case 284: // 6e4049
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4049, R); }
        R.fpush(R.f64(((edi + 0x10) | 0))); // 6e4049: fld qword ptr [edi + 0x10]
        R.st[0] = R.st[0] / R.f64(((edi + 0x18) | 0)); // 6e404c: fdiv qword ptr [edi + 0x18]
        { pc = 286; continue; } // 6e404f: jmp 0x6e4057
      case 285: // 6e4051
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4051, R); }
        R.fpush(6.8); // 6e4051: fld qword ptr [0x968998]
        { pc = 286; continue; }
      case 286: // 6e4057
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4057, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e4057: fld dword ptr [esp + 0x98]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e405e: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 6e4060: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e4062: test ah, 0x41
        R.fpop(); // 6e4065: fstp st(0)
        if (fr !== 0) { pc = 291; continue; } // 6e4067: jne 0x6e40b7
        { pc = 287; continue; }
      case 287: // 6e4069
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4069, R); }
        R.fpush(R.f64(((edi + 0x18) | 0))); // 6e4069: fld qword ptr [edi + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e406c: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e4072: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x40) & 0xff; fk = 8; // 6e4074: test ah, 0x40
        if (fr !== 0) { pc = 289; continue; } // 6e4077: jne 0x6e4095
        { pc = 288; continue; }
      case 288: // 6e4079
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4079, R); }
        R.fpush(R.f64(((edi + 0x10) | 0))); // 6e4079: fld qword ptr [edi + 0x10]
        R.st[0] = R.st[0] / R.f64(((edi + 0x18) | 0)); // 6e407c: fdiv qword ptr [edi + 0x18]
        R.st[0] = R.st[0] + R.f32(((esp + 0x98) | 0)); // 6e407f: fadd dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.5; // 6e4086: fmul dword ptr [0x968f18]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e408c: fstp dword ptr [esp + 0x98]
        { pc = 291; continue; } // 6e4093: jmp 0x6e40b7
      case 289: // 6e4095
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4095, R); }
        R.fpush(6.8); // 6e4095: fld qword ptr [0x968998]
        R.st[0] = R.st[0] + R.f32(((esp + 0x98) | 0)); // 6e409b: fadd dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.5; // 6e40a2: fmul dword ptr [0x968f18]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e40a8: fstp dword ptr [esp + 0x98]
        { pc = 291; continue; } // 6e40af: jmp 0x6e40b7
      case 290: // 6e40b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e40b1, R); }
        edi = m.s32(0xb74350); // 6e40b1: mov edi, dword ptr [0xb74350]
        { pc = 291; continue; }
      case 291: // 6e40b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e40b7, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e40b7: fld dword ptr [esp + 0x98]
        R.fcom(R.st[0], 8.0); R.fpop(); // 6e40be: fcomp qword ptr [0x968f10]
        eax = (eax & -65536) | R.sw(); // 6e40c4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e40c6: test ah, 0x41
        if (fr !== 0) { pc = 293; continue; } // 6e40c9: jne 0x6e4102
        { pc = 292; continue; }
      case 292: // 6e40cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e40cb, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e40cb: fld dword ptr [esp + 0x98]
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e40d2: movsx ecx, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 25.0; // 6e40d7: fmul dword ptr [0x96af88]
        m.w32((esp + 0x84 /*arg8*/) >>> 0, ecx); // 6e40dd: mov dword ptr [esp + 0x84], ecx
        R.st[0] = R.st[0] - 170.0; // 6e40e4: fsub dword ptr [0x96d608]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x84) | 0) >>> 0); // 6e40ea: fimul dword ptr [esp + 0x84]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e40f1: call 0x945640
        edx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e40f6: movsx edx, al
        m.w32((esp + 0x1c /*loc44*/) >>> 0, (m.s32((esp + 0x1c /*loc44*/) >>> 0) + edx) | 0); // 6e40f9: add dword ptr [esp + 0x1c], edx
        { pc = 297; continue; } // 6e40fd: jmp 0x6e4191
      case 293: // 6e4102
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4102, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e4102: fld dword ptr [esp + 0x98]
        R.fcom(R.st[0], 6.8); R.fpop(); // 6e4109: fcomp qword ptr [0x968998]
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e410f: fld dword ptr [esp + 0x98]
        eax = (eax & -65536) | R.sw(); // 6e4116: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e4118: test ah, 0x41
        if (fr !== 0) { pc = 295; continue; } // 6e411b: jne 0x6e414c
        { pc = 294; continue; }
      case 294: // 6e411d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e411d, R); }
        eax = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e411d: movsx eax, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 12.5; // 6e4122: fmul qword ptr [0x96afc8]
        m.w32((esp + 0x84 /*arg8*/) >>> 0, eax); // 6e4128: mov dword ptr [esp + 0x84], eax
        R.st[0] = R.st[0] - 85.0; // 6e412f: fsub qword ptr [0x96d510]
        R.fpush(R.m.s32(((esp + 0x84) | 0) >>> 0)); // 6e4135: fild dword ptr [esp + 0x84]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e413c: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e413e: call 0x945640
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e4143: movsx ecx, al
        m.w32((esp + 0x1c /*loc44*/) >>> 0, (m.s32((esp + 0x1c /*loc44*/) >>> 0) + ecx) | 0); // 6e4146: add dword ptr [esp + 0x1c], ecx
        { pc = 297; continue; } // 6e414a: jmp 0x6e4191
      case 295: // 6e414c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e414c, R); }
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e414c: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e4152: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e4154: test ah, 0x41
        if (fr !== 0) { pc = 297; continue; } // 6e4157: jne 0x6e4191
        { pc = 296; continue; }
      case 296: // 6e4159
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4159, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e4159: fld dword ptr [esp + 0x98]
        edx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e4160: movsx edx, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 25.0; // 6e4165: fmul dword ptr [0x96af88]
        m.w32((esp + 0x84 /*arg8*/) >>> 0, edx); // 6e416b: mov dword ptr [esp + 0x84], edx
        R.st[0] = R.st[0] - 170.0; // 6e4172: fsub dword ptr [0x96d608]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x84) | 0) >>> 0); // 6e4178: fimul dword ptr [esp + 0x84]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e417f: call 0x945640
        ecx = m.s32((esp + 0x1c /*loc44*/) >>> 0); // 6e4184: mov ecx, dword ptr [esp + 0x1c]
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e4188: movsx eax, al
        ecx = ((ecx + eax) | 0) | 0; // 6e418b: add ecx, eax
        m.w32((esp + 0x1c /*loc44*/) >>> 0, ecx); // 6e418d: mov dword ptr [esp + 0x1c], ecx
        { pc = 297; continue; }
      case 297: // 6e4191
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4191, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 6e4191: test ebx, ebx
        if (fr === 0) { pc = 307; continue; } // 6e4193: je 0x6e42a1
        { pc = 298; continue; }
      case 298: // 6e4199
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4199, R); }
        eax = m.s32((ebp + 0x39) >>> 0); // 6e4199: mov eax, dword ptr [ebp + 0x39]
        fa = ebx; fb = eax; fk = 2; // 6e419c: cmp ebx, eax
        if (fa === fb) { pc = 301; continue; } // 6e419e: je 0x6e41b6
        { pc = 299; continue; }
      case 299: // 6e41a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e41a0, R); }
        fr = (eax & eax) | 0; fk = 10; // 6e41a0: test eax, eax
        if (fr === 0) { pc = 307; continue; } // 6e41a2: je 0x6e42a1
        { pc = 300; continue; }
      case 300: // 6e41a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e41a8, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 6e41a8: mov ecx, dword ptr [ebx + 0x53]
        edx = m.s32((eax + 0x53) >>> 0); // 6e41ab: mov edx, dword ptr [eax + 0x53]
        fa = ecx; fb = edx; fk = 2; // 6e41ae: cmp ecx, edx
        if (fa !== fb) { pc = 307; continue; } // 6e41b0: jne 0x6e42a1
        { pc = 301; continue; }
      case 301: // 6e41b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e41b6, R); }
        R.fpush(R.f32(((esp + 0x98) | 0))); // 6e41b6: fld dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.9; // 6e41bd: fmul qword ptr [0x9689d8]
        R.m.wf32(((esp + 0x98) | 0) >>> 0, R.st[0]); R.fpop(); // 6e41c3: fstp dword ptr [esp + 0x98]
        edx = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e41ca: mov edx, dword ptr [esp + 0x98]
        ecx = edi; // 6e41d1: mov ecx, edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e41d3: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x12); // 6e41d4: push 0x12
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e41d6: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e41d8: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c1e30, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e41d9: call 0x7c1e30
        R.fcom(R.st[0], 6.8); // 6e41de: fcom qword ptr [0x968998]
        eax = (eax & -65536) | R.sw(); // 6e41e4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e41e6: test ah, 0x41
        if (fr !== 0) { pc = 303; continue; } // 6e41e9: jne 0x6e421a
        { pc = 302; continue; }
      case 302: // 6e41eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e41eb, R); }
        eax = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e41eb: movsx eax, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 6.25; // 6e41f0: fmul qword ptr [0x96d628]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e41f6: mov dword ptr [esp + 0x98], eax
        R.st[0] = R.st[0] - 43.0; // 6e41fd: fsub qword ptr [0x96d600]
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e4203: fild dword ptr [esp + 0x98]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e420a: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e420c: call 0x945640
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e4211: movsx ecx, al
        m.w32((esp + 0x1c /*loc44*/) >>> 0, (m.s32((esp + 0x1c /*loc44*/) >>> 0) + ecx) | 0); // 6e4214: add dword ptr [esp + 0x1c], ecx
        { pc = 306; continue; } // 6e4218: jmp 0x6e4264
      case 303: // 6e421a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e421a, R); }
        R.fcom(R.st[0], R.f32(((esp + 0x98) | 0))); // 6e421a: fcom dword ptr [esp + 0x98]
        eax = (eax & -65536) | R.sw(); // 6e4221: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e4223: test ah, 1
        if (fr === 0) { pc = 305; continue; } // 6e4226: je 0x6e4262
        { pc = 304; continue; }
      case 304: // 6e4228
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4228, R); }
        R.st[0] = R.st[0] * 85.0; // 6e4228: fmul dword ptr [0x96d5f8]
        edx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e422e: movsx edx, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] / R.f32(((esp + 0x98) | 0)); // 6e4233: fdiv dword ptr [esp + 0x98]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e423a: mov dword ptr [esp + 0x98], edx
        R.st[0] = R.st[0] - 85.0; // 6e4241: fsub dword ptr [0x96d5f8]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x98) | 0) >>> 0); // 6e4247: fimul dword ptr [esp + 0x98]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e424e: call 0x945640
        ecx = m.s32((esp + 0x1c /*loc44*/) >>> 0); // 6e4253: mov ecx, dword ptr [esp + 0x1c]
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e4257: movsx eax, al
        ecx = ((ecx + eax) | 0) | 0; // 6e425a: add ecx, eax
        m.w32((esp + 0x1c /*loc44*/) >>> 0, ecx); // 6e425c: mov dword ptr [esp + 0x1c], ecx
        { pc = 306; continue; } // 6e4260: jmp 0x6e4264
      case 305: // 6e4262
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4262, R); }
        R.fpop(); // 6e4262: fstp st(0)
        { pc = 306; continue; }
      case 306: // 6e4264
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4264, R); }
        ecx = m.s32(0xb74350); // 6e4264: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3faccccd); // 6e426a: push 0x3faccccd
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x14); // 6e426f: push 0x14
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 6e4271: push 6
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e4273: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c1e30, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e4274: call 0x7c1e30
        ecx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e4279: movsx ecx, byte ptr [esp + 0x12]
        R.st[0] = R.st[0] * 40.0; // 6e427e: fmul qword ptr [0x968e30]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, ecx); // 6e4284: mov dword ptr [esp + 0x98], ecx
        R.st[0] = R.st[0] - 60.0; // 6e428b: fsub qword ptr [0x96d5f0]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x98) | 0) >>> 0); // 6e4291: fimul dword ptr [esp + 0x98]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4298: call 0x945640
        m.w32((esp + 0x1c /*loc44*/) >>> 0, (m.s32((esp + 0x1c /*loc44*/) >>> 0) + eax) | 0); // 6e429d: add dword ptr [esp + 0x1c], eax
        { pc = 307; continue; }
      case 307: // 6e42a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e42a1, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) & 0xff) << 0); // 6e42a1: mov al, byte ptr [esp + 0x12]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e42a5: test al, al
        if (fr === 0) { pc = 310; continue; } // 6e42a7: je 0x6e42e9
        { pc = 308; continue; }
      case 308: // 6e42a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e42a9, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e42a9: movsx ecx, al
        eax = m.s32((esp + 0x1c /*loc44*/) >>> 0); // 6e42ac: mov eax, dword ptr [esp + 0x1c]
        edx = eax >> 31; // 6e42b0: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e42b1: idiv ecx
        fa = eax; fb = 0x96; fk = 2; // 6e42b3: cmp eax, 0x96
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e42b8: mov dword ptr [esp + 0x14], eax
        if (fa <= fb) { pc = 310; continue; } // 6e42bc: jle 0x6e42e9
        { pc = 309; continue; }
      case 309: // 6e42be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e42be, R); }
        edx = eax; // 6e42be: mov edx, eax
        edx = ((edx + -150) | 0) | 0; // 6e42c0: add edx, 0xffffff6a
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e42c6: mov dword ptr [esp + 0x98], edx
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e42cd: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 1.5; // 6e42d4: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] + 150.0; // 6e42da: fadd qword ptr [0x968f50]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e42e0: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e42e5: mov dword ptr [esp + 0x14], eax
        { pc = 310; continue; }
      case 310: // 6e42e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e42e9, R); }
        fr = (m.u8((esp + 0x74 /*arg4*/) >>> 0) & 0x8) & 0xff; fk = 8; // 6e42e9: test byte ptr [esp + 0x74], 8
        if (fr === 0) { pc = 313; continue; } // 6e42ee: je 0x6e4321
        { pc = 311; continue; }
      case 311: // 6e42f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e42f0, R); }
        ecx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e42f0: mov ecx, dword ptr [esp + 0x64]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e42f4: mov eax, dword ptr [0xae2364]
        fa = m.s32((ecx) >>> 0); fb = eax; fk = 2; // 6e42f9: cmp dword ptr [ecx], eax
        if (fa >= fb) { pc = 313; continue; } // 6e42fb: jge 0x6e4321
        { pc = 312; continue; }
      case 312: // 6e42fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e42fd, R); }
        edx = (((m.u8((esi + 0x45) >>> 0)) << 24 >> 24)) | 0; // 6e42fd: movsx edx, byte ptr [esi + 0x45]
        edx = ((edx - 0xa) | 0) | 0; // 6e4301: sub edx, 0xa
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e4304: mov dword ptr [esp + 0x98], edx
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e430b: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.8; // 6e4312: fmul qword ptr [0x9689b0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4318: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + eax) | 0); // 6e431d: add dword ptr [esp + 0x14], eax
        { pc = 313; continue; }
      case 313: // 6e4321
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4321, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e4321: mov eax, dword ptr [esp + 0x74]
        ebp = m.s32((esp + 0x88 /*arg9*/) >>> 0); // 6e4325: mov ebp, dword ptr [esp + 0x88]
        fr = (((eax >>> 8) & 0xff) & 0x80) & 0xff; fk = 8; // 6e432c: test ah, 0x80
        if (fr === 0) { pc = 364; break out; } // 6e432f: je 0x6e4860
        { pc = 314; continue; }
      case 314: // 6e4335
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4335, R); }
        eax = ebp; // 6e4335: mov eax, ebp
        ecx = 0; // 6e4337: xor ecx, ecx
        eax = (eax & 0x4) | 0; // 6e4339: and eax, 4
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e433c: or eax, ecx
        if (fr !== 0) { pc = 325; break out; } // 6e433e: jne 0x6e447e
        { pc = 315; continue; }
      case 315: // 6e4344
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4344, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x94 /*arg12*/) >>> 0)) & 0xff) << 0); // 6e4344: mov bl, byte ptr [esp + 0x94]
        ecx = ebp; // 6e434b: mov ecx, ebp
        ecx = (ecx & 0x1) | 0; // 6e434d: and ecx, 1
        edi = 0; // 6e4350: xor edi, edi
        eax = ecx; // 6e4352: mov eax, ecx
        fr = (eax | edi) | 0; fk = 10; eax = (fr) | 0; // 6e4354: or eax, edi
        if (fr === 0) { pc = 317; continue; } // 6e4356: je 0x6e4361
        { pc = 316; continue; }
      case 316: // 6e4358
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4358, R); }
        fr = ((ebx & 0xff) & 0x2) & 0xff; fk = 8; // 6e4358: test bl, 2
        if (fr !== 0) { pc = 325; break out; } // 6e435b: jne 0x6e447e
        { pc = 317; continue; }
      case 317: // 6e4361
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4361, R); }
        eax = ebp; // 6e4361: mov eax, ebp
        edx = 0; // 6e4363: xor edx, edx
        eax = (eax & 0x8) | 0; // 6e4365: and eax, 8
        fr = (eax | edx) | 0; fk = 10; eax = (fr) | 0; // 6e4368: or eax, edx
        if (fr !== 0) { pc = 324; break out; } // 6e436a: jne 0x6e440e
        { pc = 318; continue; }
      case 318: // 6e4370
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4370, R); }
        edx = ecx; // 6e4370: mov edx, ecx
        fr = (edx | edi) | 0; fk = 10; edx = (fr) | 0; // 6e4372: or edx, edi
        if (fr === 0) { pc = 320; continue; } // 6e4374: je 0x6e437f
        { pc = 319; continue; }
      case 319: // 6e4376
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4376, R); }
        fr = ((ebx & 0xff) & 0x4) & 0xff; fk = 8; // 6e4376: test bl, 4
        if (fr !== 0) { pc = 324; break out; } // 6e4379: jne 0x6e440e
        { pc = 320; continue; }
      case 320: // 6e437f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e437f, R); }
        eax = ebp; // 6e437f: mov eax, ebp
        edx = 0; // 6e4381: xor edx, edx
        eax = (eax & 0x10) | 0; // 6e4383: and eax, 0x10
        fr = (eax | edx) | 0; fk = 10; eax = (fr) | 0; // 6e4386: or eax, edx
        if (fr !== 0) { pc = 323; break out; } // 6e4388: jne 0x6e439b
        { pc = 321; continue; }
      case 321: // 6e438a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e438a, R); }
        fr = (ecx | edi) | 0; fk = 10; ecx = (fr) | 0; // 6e438a: or ecx, edi
        if (fr === 0) { pc = 327; break out; } // 6e438c: je 0x6e44c3
        { pc = 322; continue; }
      case 322: // 6e4392
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4392, R); }
        fr = ((ebx & 0xff) & 0x8) & 0xff; fk = 8; // 6e4392: test bl, 8
        if (fr === 0) { pc = 327; break out; } // 6e4395: je 0x6e44c3
        { pc = 323; break out; }
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_3(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 323: // 6e439b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e439b, R); }
        eax = (((m.u8((esi + 0x3c) >>> 0)) << 24 >> 24)) | 0; // 6e439b: movsx eax, byte ptr [esi + 0x3c]
        eax = ((eax - 0xa) | 0) | 0; // 6e439f: sub eax, 0xa
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e43a2: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e43a9: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * -0.6666666666666666; // 6e43b0: fmul qword ptr [0x96d5e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e43b6: call 0x945640
        ecx = (((m.u8((esi + 0x36) >>> 0)) << 24 >> 24)) | 0; // 6e43bb: movsx ecx, byte ptr [esi + 0x36]
        ecx = ((ecx - 0xa) | 0) | 0; // 6e43bf: sub ecx, 0xa
        edi = eax; // 6e43c2: mov edi, eax
        m.w32((esp + 0x98 /*arg13*/) >>> 0, ecx); // 6e43c4: mov dword ptr [esp + 0x98], ecx
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e43cb: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e43d2: fmul qword ptr [0x96a670]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e43d8: call 0x945640
        edx = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e43dd: movsx edx, byte ptr [esi + 0x2e]
        edx = ((edx - 0xa) | 0) | 0; // 6e43e1: sub edx, 0xa
        ebx = eax; // 6e43e4: mov ebx, eax
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e43e6: mov dword ptr [esp + 0x98], edx
        ebx = ((ebx - edi) | 0) | 0; // 6e43ed: sub ebx, edi
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e43ef: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * -0.6666666666666666; // 6e43f6: fmul qword ptr [0x96d5e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e43fc: call 0x945640
        ebx = ((ebx - eax) | 0) | 0; // 6e4401: sub ebx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4403: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + ebx) | 0) | 0; // 6e4407: add eax, ebx
        { pc = 326; continue; } // 6e4409: jmp 0x6e44bf
      case 324: // 6e440e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e440e, R); }
        eax = (((m.u8((esi + 0x3c) >>> 0)) << 24 >> 24)) | 0; // 6e440e: movsx eax, byte ptr [esi + 0x3c]
        eax = ((eax - 0xa) | 0) | 0; // 6e4412: sub eax, 0xa
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e4415: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e441c: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * -0.4; // 6e4423: fmul qword ptr [0x968fe8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4429: call 0x945640
        ecx = (((m.u8((esi + 0x36) >>> 0)) << 24 >> 24)) | 0; // 6e442e: movsx ecx, byte ptr [esi + 0x36]
        ecx = ((ecx - 0xa) | 0) | 0; // 6e4432: sub ecx, 0xa
        edi = eax; // 6e4435: mov edi, eax
        m.w32((esp + 0x98 /*arg13*/) >>> 0, ecx); // 6e4437: mov dword ptr [esp + 0x98], ecx
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e443e: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * 0.4; // 6e4445: fmul qword ptr [0x968e00]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e444b: call 0x945640
        edx = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e4450: movsx edx, byte ptr [esi + 0x2e]
        edx = ((edx - 0xa) | 0) | 0; // 6e4454: sub edx, 0xa
        ebx = eax; // 6e4457: mov ebx, eax
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edx); // 6e4459: mov dword ptr [esp + 0x98], edx
        ebx = ((ebx - edi) | 0) | 0; // 6e4460: sub ebx, edi
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e4462: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * -0.4; // 6e4469: fmul qword ptr [0x968fe8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e446f: call 0x945640
        ebx = ((ebx - eax) | 0) | 0; // 6e4474: sub ebx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4476: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + ebx) | 0) | 0; // 6e447a: add eax, ebx
        { pc = 326; continue; } // 6e447c: jmp 0x6e44bf
      case 325: // 6e447e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e447e, R); }
        eax = (((m.u8((esi + 0x40) >>> 0)) << 24 >> 24)) | 0; // 6e447e: movsx eax, byte ptr [esi + 0x40]
        eax = ((eax - 0xa) | 0) | 0; // 6e4482: sub eax, 0xa
        m.w32((esp + 0x98 /*arg13*/) >>> 0, eax); // 6e4485: mov dword ptr [esp + 0x98], eax
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e448c: fild dword ptr [esp + 0x98]
        R.st[0] = R.st[0] * -0.6666666666666666; // 6e4493: fmul qword ptr [0x96d5e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4499: call 0x945640
        ecx = (((m.u8((esi + 0x37) >>> 0)) << 24 >> 24)) | 0; // 6e449e: movsx ecx, byte ptr [esi + 0x37]
        edi = eax; // 6e44a2: mov edi, eax
        eax = -1840700269; // 6e44a4: mov eax, 0x92492493
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e44a9: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e44ab: add edx, ecx
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e44ad: mov eax, dword ptr [esp + 0x14]
        edx = (edx >> 2) | 0; // 6e44b1: sar edx, 2
        ecx = edx; // 6e44b4: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e44b6: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e44b9: add edx, ecx
        edx = ((edx - edi) | 0) | 0; // 6e44bb: sub edx, edi
        eax = ((eax + edx) | 0) | 0; // 6e44bd: add eax, edx
        { pc = 326; continue; }
      case 326: // 6e44bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e44bf, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e44bf: mov dword ptr [esp + 0x14], eax
        { pc = 327; continue; }
      case 327: // 6e44c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e44c3, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x90 /*arg11*/) >>> 0)) & 0xff) << 0); // 6e44c3: mov bl, byte ptr [esp + 0x90]
        eax = ebp; // 6e44ca: mov eax, ebp
        eax = (eax & 0x8000) | 0; // 6e44cc: and eax, 0x8000
        ecx = 0; // 6e44d1: xor ecx, ecx
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e44d3: or eax, ecx
        if (fr !== 0) { pc = 332; continue; } // 6e44d5: jne 0x6e4562
        { pc = 328; continue; }
      case 328: // 6e44db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e44db, R); }
        eax = ebp; // 6e44db: mov eax, ebp
        eax = (eax & 0x2000) | 0; // 6e44dd: and eax, 0x2000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e44e2: or eax, ecx
        if (fr === 0) { pc = 330; continue; } // 6e44e4: je 0x6e44f2
        { pc = 329; continue; }
      case 329: // 6e44e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e44e6, R); }
        eax = m.s32((esp + 0x94 /*arg12*/) >>> 0); // 6e44e6: mov eax, dword ptr [esp + 0x94]
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e44ed: test ah, 1
        if (fr !== 0) { pc = 332; continue; } // 6e44f0: jne 0x6e4562
        { pc = 330; continue; }
      case 330: // 6e44f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e44f2, R); }
        fr = ((ebx & 0xff) & 0x1) & 0xff; fk = 8; // 6e44f2: test bl, 1
        if (fr === 0) { pc = 334; continue; } // 6e44f5: je 0x6e45eb
        { pc = 331; continue; }
      case 331: // 6e44fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e44fb, R); }
        edx = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e44fb: movsx edx, byte ptr [esi + 0x28]
        edx = ((edx - 0xa) | 0) | 0; // 6e44ff: sub edx, 0xa
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e4502: mov dword ptr [esp + 0x90], edx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4509: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * -0.6666666666666666; // 6e4510: fmul qword ptr [0x96d5e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4516: call 0x945640
        ecx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e451b: movsx ecx, byte ptr [esi + 0x43]
        edi = eax; // 6e451f: mov edi, eax
        eax = 0x2aaaaaab; // 6e4521: mov eax, 0x2aaaaaab
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4526: imul ecx
        ecx = (((m.u8((esi + 0x33) >>> 0)) << 24 >> 24)) | 0; // 6e4528: movsx ecx, byte ptr [esi + 0x33]
        edx = (edx >> 1) | 0; // 6e452c: sar edx, 1
        eax = edx; // 6e452e: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e4530: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e4533: add edx, eax
        eax = 0x2aaaaaab; // 6e4535: mov eax, 0x2aaaaaab
        edx = ((edx - edi) | 0) | 0; // 6e453a: sub edx, edi
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e453c: mov dword ptr [esp + 0x90], edx
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4543: imul ecx
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4545: mov eax, dword ptr [esp + 0x14]
        edx = (edx >> 1) | 0; // 6e4549: sar edx, 1
        ecx = edx; // 6e454b: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e454d: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e4550: add edx, ecx
        edx = ((edx + eax) | 0) | 0; // 6e4552: add edx, eax
        eax = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e4554: mov eax, dword ptr [esp + 0x90]
        edx = ((edx + eax) | 0) | 0; // 6e455b: add edx, eax
        { pc = 333; continue; } // 6e455d: jmp 0x6e45e7
      case 332: // 6e4562
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4562, R); }
        ecx = (((m.u8((esi + 0x3c) >>> 0)) << 24 >> 24)) | 0; // 6e4562: movsx ecx, byte ptr [esi + 0x3c]
        ecx = ((ecx + -15) | 0) | 0; // 6e4566: add ecx, -0xf
        eax = ecx; // 6e4569: mov eax, ecx
        edx = eax >> 31; // 6e456b: cdq
        eax = (eax ^ edx) | 0; // 6e456c: xor eax, edx
        eax = ((eax - edx) | 0) | 0; // 6e456e: sub eax, edx
        eax = (Math.imul(ecx, eax)) | 0; // 6e4570: imul eax, ecx
        edi = (((m.u8((esi + 0x44) >>> 0)) << 24 >> 24)) | 0; // 6e4573: movsx edi, byte ptr [esi + 0x44]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e4577: mov dword ptr [esp + 0x90], eax
        edi = ((edi + -15) | 0) | 0; // 6e457e: add edi, -0xf
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4581: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * -0.4; // 6e4588: fmul qword ptr [0x968fe8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e458e: call 0x945640
        ecx = eax; // 6e4593: mov ecx, eax
        eax = edi; // 6e4595: mov eax, edi
        edx = eax >> 31; // 6e4597: cdq
        eax = (eax ^ edx) | 0; // 6e4598: xor eax, edx
        eax = ((eax - edx) | 0) | 0; // 6e459a: sub eax, edx
        eax = (Math.imul(edi, eax)) | 0; // 6e459c: imul eax, edi
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e459f: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e45a6: fild dword ptr [esp + 0x90]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e45ad: mov dword ptr [esp + 0x90], ecx
        R.st[0] = R.st[0] * 0.4; // 6e45b4: fmul qword ptr [0x968e00]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e45ba: call 0x945640
        ecx = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e45bf: mov ecx, dword ptr [esp + 0x90]
        edi = eax; // 6e45c6: mov edi, eax
        edi = ((edi - ecx) | 0) | 0; // 6e45c8: sub edi, ecx
        eax = 0x66666667; // 6e45ca: mov eax, 0x66666667
        ecx = (((m.u8((esi + 0x1e) >>> 0)) << 24 >> 24)) | 0; // 6e45cf: movsx ecx, byte ptr [esi + 0x1e]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e45d3: imul ecx
        edx = (edx >> 2) | 0; // 6e45d5: sar edx, 2
        eax = edx; // 6e45d8: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e45da: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e45dd: add edx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e45df: mov eax, dword ptr [esp + 0x14]
        edx = ((edx + eax) | 0) | 0; // 6e45e3: add edx, eax
        edx = ((edx + edi) | 0) | 0; // 6e45e5: add edx, edi
        { pc = 333; continue; }
      case 333: // 6e45e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e45e7, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e45e7: mov dword ptr [esp + 0x14], edx
        { pc = 334; continue; }
      case 334: // 6e45eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e45eb, R); }
        fr = ((ebx & 0xff) & 0x2) & 0xff; fk = 8; // 6e45eb: test bl, 2
        if (fr === 0) { pc = 336; continue; } // 6e45ee: je 0x6e4609
        { pc = 335; continue; }
      case 335: // 6e45f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e45f0, R); }
        ecx = (((m.u8((esi + 0x39) >>> 0)) << 24 >> 24)) | 0; // 6e45f0: movsx ecx, byte ptr [esi + 0x39]
        eax = -1840700269; // 6e45f4: mov eax, 0x92492493
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e45f9: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e45fb: add edx, ecx
        edx = (edx >> 2) | 0; // 6e45fd: sar edx, 2
        ecx = edx; // 6e4600: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e4602: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e4605: add edx, ecx
        { pc = 338; continue; } // 6e4607: jmp 0x6e4625
      case 336: // 6e4609
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4609, R); }
        fr = ((ebx & 0xff) & 0x4) & 0xff; fk = 8; // 6e4609: test bl, 4
        if (fr === 0) { pc = 339; continue; } // 6e460c: je 0x6e4629
        { pc = 337; continue; }
      case 337: // 6e460e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e460e, R); }
        ecx = (((m.u8((esi + 0x32) >>> 0)) << 24 >> 24)) | 0; // 6e460e: movsx ecx, byte ptr [esi + 0x32]
        eax = -1840700269; // 6e4612: mov eax, 0x92492493
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4617: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e4619: add edx, ecx
        edx = (edx >> 2) | 0; // 6e461b: sar edx, 2
        eax = edx; // 6e461e: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e4620: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e4623: add edx, eax
        { pc = 338; continue; }
      case 338: // 6e4625
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4625, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + edx) | 0); // 6e4625: add dword ptr [esp + 0x14], edx
        { pc = 339; continue; }
      case 339: // 6e4629
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4629, R); }
        eax = ebp; // 6e4629: mov eax, ebp
        ecx = 0; // 6e462b: xor ecx, ecx
        eax = (eax & 0x40) | 0; // 6e462d: and eax, 0x40
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e4630: or eax, ecx
        if (fr === 0) { pc = 341; continue; } // 6e4632: je 0x6e464b
        { pc = 340; continue; }
      case 340: // 6e4634
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4634, R); }
        ecx = (((m.u8((esi + 0x3b) >>> 0)) << 24 >> 24)) | 0; // 6e4634: movsx ecx, byte ptr [esi + 0x3b]
        ecx = ((ecx - 0x14) | 0) | 0; // 6e4638: sub ecx, 0x14
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e463b: mov dword ptr [esp + 0x90], ecx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4642: fild dword ptr [esp + 0x90]
        { pc = 343; continue; } // 6e4649: jmp 0x6e466d
      case 341: // 6e464b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e464b, R); }
        eax = ebp; // 6e464b: mov eax, ebp
        ecx = 0; // 6e464d: xor ecx, ecx
        eax = (eax & 0x100) | 0; // 6e464f: and eax, 0x100
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e4654: or eax, ecx
        if (fr === 0) { pc = 344; continue; } // 6e4656: je 0x6e467c
        { pc = 342; continue; }
      case 342: // 6e4658
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4658, R); }
        edx = (((m.u8((esi + 0x30) >>> 0)) << 24 >> 24)) | 0; // 6e4658: movsx edx, byte ptr [esi + 0x30]
        edx = ((edx - 0x14) | 0) | 0; // 6e465c: sub edx, 0x14
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e465f: mov dword ptr [esp + 0x90], edx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4666: fild dword ptr [esp + 0x90]
        { pc = 343; continue; }
      case 343: // 6e466d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e466d, R); }
        R.st[0] = R.st[0] * 0.2857142857142857; // 6e466d: fmul qword ptr [0x96d5e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4673: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + eax) | 0); // 6e4678: add dword ptr [esp + 0x14], eax
        { pc = 344; continue; }
      case 344: // 6e467c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e467c, R); }
        eax = ebp; // 6e467c: mov eax, ebp
        ecx = 0; // 6e467e: xor ecx, ecx
        eax = (eax & 0x200000) | 0; // 6e4680: and eax, 0x200000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e4685: or eax, ecx
        if (fr === 0) { pc = 346; continue; } // 6e4687: je 0x6e46c8
        { pc = 345; continue; }
      case 345: // 6e4689
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4689, R); }
        ecx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e4689: movsx ecx, byte ptr [esi + 0x43]
        eax = 0x66666667; // 6e468d: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4692: imul ecx
        ecx = edx; // 6e4694: mov ecx, edx
        edx = (((m.u8((esi + 0x33) >>> 0)) << 24 >> 24)) | 0; // 6e4696: movsx edx, byte ptr [esi + 0x33]
        ecx = (ecx >> 2) | 0; // 6e469a: sar ecx, 2
        eax = ecx; // 6e469d: mov eax, ecx
        eax = ((eax >>> 31) | 0) | 0; // 6e469f: shr eax, 0x1f
        ecx = ((ecx + eax) | 0) | 0; // 6e46a2: add ecx, eax
        eax = 0x38e38e39; // 6e46a4: mov eax, 0x38e38e39
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e46a9: imul edx
        edx = (edx >> 1) | 0; // 6e46ab: sar edx, 1
        eax = edx; // 6e46ad: mov eax, edx
        edx = ((edx + ecx) | 0) | 0; // 6e46af: add edx, ecx
        ecx = (((m.u8((esi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e46b1: movsx ecx, byte ptr [esi + 0x1a]
        eax = ((eax >>> 31) | 0) | 0; // 6e46b5: shr eax, 0x1f
        eax = ((eax + edx) | 0) | 0; // 6e46b8: add eax, edx
        edx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e46ba: mov edx, dword ptr [esp + 0x14]
        ecx = ((ecx + edx) | 0) | 0; // 6e46be: add ecx, edx
        edx = (((ecx + eax + -0x14) | 0)) | 0; // 6e46c0: lea edx, [ecx + eax - 0x14]
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e46c4: mov dword ptr [esp + 0x14], edx
        { pc = 346; continue; }
      case 346: // 6e46c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e46c8, R); }
        eax = ebp; // 6e46c8: mov eax, ebp
        ecx = 0; // 6e46ca: xor ecx, ecx
        eax = (eax & 0x20000) | 0; // 6e46cc: and eax, 0x20000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e46d1: or eax, ecx
        if (fr === 0) { pc = 348; continue; } // 6e46d3: je 0x6e46de
        { pc = 347; continue; }
      case 347: // 6e46d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e46d5, R); }
        eax = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e46d5: movsx eax, byte ptr [esi + 0x2e]
        eax = ((eax - 0xa) | 0) | 0; // 6e46d9: sub eax, 0xa
        { pc = 350; continue; } // 6e46dc: jmp 0x6e46f6
      case 348: // 6e46de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e46de, R); }
        eax = ebp; // 6e46de: mov eax, ebp
        ecx = 0; // 6e46e0: xor ecx, ecx
        eax = (eax & 0x40000000) | 0; // 6e46e2: and eax, 0x40000000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e46e7: or eax, ecx
        if (fr === 0) { pc = 351; continue; } // 6e46e9: je 0x6e4709
        { pc = 349; continue; }
      case 349: // 6e46eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e46eb, R); }
        ecx = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e46eb: movsx ecx, byte ptr [esi + 0x2e]
        eax = 0xa; // 6e46ef: mov eax, 0xa
        eax = ((eax - ecx) | 0) | 0; // 6e46f4: sub eax, ecx
        { pc = 350; continue; }
      case 350: // 6e46f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e46f6, R); }
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e46f6: mov ecx, dword ptr [esp + 0x14]
        edx = eax >> 31; // 6e46fa: cdq
        edx = (edx & 0x3) | 0; // 6e46fb: and edx, 3
        eax = ((eax + edx) | 0) | 0; // 6e46fe: add eax, edx
        eax = (eax >> 2) | 0; // 6e4700: sar eax, 2
        ecx = ((ecx + eax) | 0) | 0; // 6e4703: add ecx, eax
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e4705: mov dword ptr [esp + 0x14], ecx
        { pc = 351; continue; }
      case 351: // 6e4709
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4709, R); }
        eax = ebp; // 6e4709: mov eax, ebp
        ecx = 0; // 6e470b: xor ecx, ecx
        eax = (eax & -2147483648) | 0; // 6e470d: and eax, 0x80000000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e4712: or eax, ecx
        if (fr === 0) { pc = 353; continue; } // 6e4714: je 0x6e4723
        { pc = 352; continue; }
      case 352: // 6e4716
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4716, R); }
        edx = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e4716: movsx edx, byte ptr [esi + 0x2e]
        eax = 0xa; // 6e471a: mov eax, 0xa
        eax = ((eax - edx) | 0) | 0; // 6e471f: sub eax, edx
        { pc = 355; continue; } // 6e4721: jmp 0x6e4737
      case 353: // 6e4723
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4723, R); }
        eax = ebp; // 6e4723: mov eax, ebp
        ecx = 0; // 6e4725: xor ecx, ecx
        eax = (eax & 0x80000) | 0; // 6e4727: and eax, 0x80000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e472c: or eax, ecx
        if (fr === 0) { pc = 356; continue; } // 6e472e: je 0x6e474a
        { pc = 354; continue; }
      case 354: // 6e4730
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4730, R); }
        eax = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e4730: movsx eax, byte ptr [esi + 0x2e]
        eax = ((eax - 0xa) | 0) | 0; // 6e4734: sub eax, 0xa
        { pc = 355; continue; }
      case 355: // 6e4737
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4737, R); }
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4737: mov ecx, dword ptr [esp + 0x14]
        edx = eax >> 31; // 6e473b: cdq
        edx = (edx & 0x3) | 0; // 6e473c: and edx, 3
        eax = ((eax + edx) | 0) | 0; // 6e473f: add eax, edx
        eax = (eax >> 2) | 0; // 6e4741: sar eax, 2
        ecx = ((ecx + eax) | 0) | 0; // 6e4744: add ecx, eax
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e4746: mov dword ptr [esp + 0x14], ecx
        { pc = 356; continue; }
      case 356: // 6e474a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e474a, R); }
        eax = ebp; // 6e474a: mov eax, ebp
        ecx = 0; // 6e474c: xor ecx, ecx
        eax = (eax & 0x800000) | 0; // 6e474e: and eax, 0x800000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e4753: or eax, ecx
        if (fr === 0) { pc = 358; continue; } // 6e4755: je 0x6e47a1
        { pc = 357; continue; }
      case 357: // 6e4757
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4757, R); }
        eax = (((m.u8((esi + 0x3c) >>> 0)) << 24 >> 24)) | 0; // 6e4757: movsx eax, byte ptr [esi + 0x3c]
        ecx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e475b: movsx ecx, byte ptr [esi + 0x43]
        eax = ((eax - 0xa) | 0) | 0; // 6e475f: sub eax, 0xa
        edx = eax >> 31; // 6e4762: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4763: sub eax, edx
        edi = eax; // 6e4765: mov edi, eax
        eax = -2004318071; // 6e4767: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e476c: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e476e: add edx, ecx
        eax = -2004318071; // 6e4770: mov eax, 0x88888889
        ecx = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e4775: movsx ecx, byte ptr [esi + 0x27]
        edx = (edx >> 3) | 0; // 6e4779: sar edx, 3
        edi = (edi >> 1) | 0; // 6e477c: sar edi, 1
        ebx = edx; // 6e477e: mov ebx, edx
        edx = ((edx + edi) | 0) | 0; // 6e4780: add edx, edi
        ebx = ((ebx >>> 31) | 0) | 0; // 6e4782: shr ebx, 0x1f
        ebx = ((ebx + edx) | 0) | 0; // 6e4785: add ebx, edx
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4787: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e4789: add edx, ecx
        edx = (edx >> 3) | 0; // 6e478b: sar edx, 3
        eax = edx; // 6e478e: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e4790: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e4793: add edx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4795: mov eax, dword ptr [esp + 0x14]
        edx = ((edx + eax) | 0) | 0; // 6e4799: add edx, eax
        edx = ((edx + ebx) | 0) | 0; // 6e479b: add edx, ebx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e479d: mov dword ptr [esp + 0x14], edx
        { pc = 358; continue; }
      case 358: // 6e47a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e47a1, R); }
        eax = ebp; // 6e47a1: mov eax, ebp
        ecx = 0; // 6e47a3: xor ecx, ecx
        eax = (eax & 0x2000000) | 0; // 6e47a5: and eax, 0x2000000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e47aa: or eax, ecx
        if (fr === 0) { pc = 360; continue; } // 6e47ac: je 0x6e47cf
        { pc = 359; continue; }
      case 359: // 6e47ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e47ae, R); }
        ecx = (((m.u8((esi + 0x26) >>> 0)) << 24 >> 24)) | 0; // 6e47ae: movsx ecx, byte ptr [esi + 0x26]
        eax = -1840700269; // 6e47b2: mov eax, 0x92492493
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e47b7: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e47b9: add edx, ecx
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e47bb: mov eax, dword ptr [esp + 0x14]
        edx = (edx >> 2) | 0; // 6e47bf: sar edx, 2
        ecx = edx; // 6e47c2: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e47c4: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e47c7: add edx, ecx
        eax = ((eax + edx) | 0) | 0; // 6e47c9: add eax, edx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e47cb: mov dword ptr [esp + 0x14], eax
        { pc = 360; continue; }
      case 360: // 6e47cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e47cf, R); }
        eax = ebp; // 6e47cf: mov eax, ebp
        ecx = 0; // 6e47d1: xor ecx, ecx
        eax = (eax & 0x8000000) | 0; // 6e47d3: and eax, 0x8000000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e47d8: or eax, ecx
        if (fr === 0) { pc = 362; continue; } // 6e47da: je 0x6e4809
        { pc = 361; continue; }
      case 361: // 6e47dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e47dc, R); }
        ecx = (((m.u8((esi + 0x40) >>> 0)) << 24 >> 24)) | 0; // 6e47dc: movsx ecx, byte ptr [esi + 0x40]
        ecx = ((ecx - 0xa) | 0) | 0; // 6e47e0: sub ecx, 0xa
        eax = 0x55555556; // 6e47e3: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e47e8: imul ecx
        eax = (((m.u8((esi + 0x3d) >>> 0)) << 24 >> 24)) | 0; // 6e47ea: movsx eax, byte ptr [esi + 0x3d]
        ecx = edx; // 6e47ee: mov ecx, edx
        eax = ((eax - 0xa) | 0) | 0; // 6e47f0: sub eax, 0xa
        edx = ((edx >>> 31) | 0) | 0; // 6e47f3: shr edx, 0x1f
        ecx = ((ecx + edx) | 0) | 0; // 6e47f6: add ecx, edx
        edx = eax >> 31; // 6e47f8: cdq
        eax = ((eax - edx) | 0) | 0; // 6e47f9: sub eax, edx
        edx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e47fb: mov edx, dword ptr [esp + 0x14]
        eax = (eax >> 1) | 0; // 6e47ff: sar eax, 1
        eax = ((eax + edx) | 0) | 0; // 6e4801: add eax, edx
        eax = ((eax + ecx) | 0) | 0; // 6e4803: add eax, ecx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4805: mov dword ptr [esp + 0x14], eax
        { pc = 362; continue; }
      case 362: // 6e4809
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4809, R); }
        eax = ebp; // 6e4809: mov eax, ebp
        ecx = 0; // 6e480b: xor ecx, ecx
        eax = (eax & 0x20000000) | 0; // 6e480d: and eax, 0x20000000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e4812: or eax, ecx
        if (fr === 0) { pc = 364; continue; } // 6e4814: je 0x6e4860
        { pc = 363; continue; }
      case 363: // 6e4816
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4816, R); }
        eax = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e4816: movsx eax, byte ptr [esi + 0x28]
        ecx = (((m.u8((esi + 0x31) >>> 0)) << 24 >> 24)) | 0; // 6e481a: movsx ecx, byte ptr [esi + 0x31]
        eax = ((eax - 0xa) | 0) | 0; // 6e481e: sub eax, 0xa
        edx = eax >> 31; // 6e4821: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4822: sub eax, edx
        edi = eax; // 6e4824: mov edi, eax
        eax = -1840700269; // 6e4826: mov eax, 0x92492493
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e482b: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e482d: add edx, ecx
        eax = -1840700269; // 6e482f: mov eax, 0x92492493
        ecx = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e4834: movsx ecx, byte ptr [esi + 0x27]
        edx = (edx >> 3) | 0; // 6e4838: sar edx, 3
        edi = (edi >> 1) | 0; // 6e483b: sar edi, 1
        ebx = edx; // 6e483d: mov ebx, edx
        edx = ((edx + edi) | 0) | 0; // 6e483f: add edx, edi
        ebx = ((ebx >>> 31) | 0) | 0; // 6e4841: shr ebx, 0x1f
        ebx = ((ebx + edx) | 0) | 0; // 6e4844: add ebx, edx
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4846: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 6e4848: add edx, ecx
        edx = (edx >> 3) | 0; // 6e484a: sar edx, 3
        eax = edx; // 6e484d: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e484f: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e4852: add edx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4854: mov eax, dword ptr [esp + 0x14]
        edx = ((edx + eax) | 0) | 0; // 6e4858: add edx, eax
        edx = ((edx + ebx) | 0) | 0; // 6e485a: add edx, ebx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e485c: mov dword ptr [esp + 0x14], edx
        { pc = 364; continue; }
      case 364: // 6e4860
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4860, R); }
        edi = m.s32((esp + 0x30 /*loc30*/) >>> 0); // 6e4860: mov edi, dword ptr [esp + 0x30]
        ebp = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e4864: mov ebp, dword ptr [esp + 0x78]
        fr = (edi & edi) | 0; fk = 10; // 6e4868: test edi, edi
        if (fr === 0) { pc = 450; break out; } // 6e486a: je 0x6e4c19
        { pc = 365; continue; }
      case 365: // 6e4870
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4870, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 6e4870: test ebp, ebp
        if (fr === 0) { pc = 450; break out; } // 6e4872: je 0x6e4c19
        { pc = 366; continue; }
      case 366: // 6e4878
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4878, R); }
        fr = (m.s32((esp + 0x74 /*arg4*/) >>> 0) & 0x2000000) | 0; fk = 10; // 6e4878: test dword ptr [esp + 0x74], 0x2000000
        if (fr === 0) { pc = 450; break out; } // 6e4880: je 0x6e4c19
        { pc = 367; continue; }
      case 367: // 6e4886
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4886, R); }
        ebx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4886: mov ebx, dword ptr [esp + 0x64]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e488a: mov eax, dword ptr [0xae2364]
        ecx = m.s32((ebx) >>> 0); // 6e488f: mov ecx, dword ptr [ebx]
        fa = ecx; fb = eax; fk = 2; // 6e4891: cmp ecx, eax
        if (fa >= fb) { pc = 450; break out; } // 6e4893: jge 0x6e4c19
        { pc = 368; continue; }
      case 368: // 6e4899
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4899, R); }
        eax = m.s32((ebx + 0x39) >>> 0); // 6e4899: mov eax, dword ptr [ebx + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 6e489c: test eax, eax
        if (fr !== 0) { pc = 371; continue; } // 6e489e: jne 0x6e48ca
        { pc = 369; continue; }
      case 369: // 6e48a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e48a0, R); }
        edx = m.s32((ebx + 0x42) >>> 0); // 6e48a0: mov edx, dword ptr [ebx + 0x42]
        eax = m.s32((ebx + 0x3e) >>> 0); // 6e48a3: mov eax, dword ptr [ebx + 0x3e]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e48a6: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e48a7: push eax
        ecx = 0xae2c90; // 6e48a8: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cdb0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e48ad: call 0x54cdb0
        fa = eax; fb = 0x3c; fk = 2; // 6e48b2: cmp eax, 0x3c
        if (fa <= fb) { pc = 414; break out; } // 6e48b5: jle 0x6e4a81
        { pc = 370; continue; }
      case 370: // 6e48bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e48bb, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e48bb: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e48bf: fmul qword ptr [0x969040]
        { pc = 413; break out; } // 6e48c5: jmp 0x6e4a78
      case 371: // 6e48ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e48ca, R); }
        eax = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 6e48ca: movsx eax, word ptr [eax + 0x80]
        edx = (edx & -65536) | (((m.u16((ebp + 0x80) >>> 0)) & 0xffff) << 0); // 6e48d1: mov dx, word ptr [ebp + 0x80]
        eax = ((eax + -1250) | 0) | 0; // 6e48d8: add eax, 0xfffffb1e
        ecx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 6e48dd: movsx ecx, dx
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e48e0: mov dword ptr [esp + 0x90], eax
        fa = ecx; fb = eax; fk = 2; // 6e48e7: cmp ecx, eax
        eax = (eax & -65536) | ((((((m.u8((edi + 0x3d) >>> 0)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 6e48e9: movsx ax, byte ptr [edi + 0x3d]
        m.w32((esp + 0x98 /*arg13*/) >>> 0, ecx); // 6e48ee: mov dword ptr [esp + 0x98], ecx
        if (fa <= fb) { pc = 389; continue; } // 6e48f5: jle 0x6e49b8
        { pc = 372; continue; }
      case 372: // 6e48fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e48fb, R); }
        eax = ((eax + 0x64) | 0) | 0; // 6e48fb: add eax, 0x64
        fa = (eax & 0xffff); fb = 0x7d; fk = 1; // 6e48fe: cmp ax, 0x7d
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 411; break out; } // 6e4902: jge 0x6e4a5f
        { pc = 373; continue; }
      case 373: // 6e4908
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4908, R); }
        R.fpush(0.75); // 6e4908: fld dword ptr [0x96d248]
        fr = ((edx & 0xffff) & (edx & 0xffff)) & 0xffff; fk = 9; // 6e490e: test dx, dx
        if (fr === 0) { pc = 378; continue; } // 6e4911: je 0x6e4966
        { pc = 374; continue; }
      case 374: // 6e4913
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4913, R); }
        R.fpop(); // 6e4913: fstp st(0)
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4915: fild dword ptr [esp + 0x90]
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e491c: movsx ecx, ax
        R.st[0] = R.st[0] / R.m.s32(((esp + 0x98) | 0) >>> 0); // 6e491f: fidiv dword ptr [esp + 0x98]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e4926: mov dword ptr [esp + 0x90], ecx
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x90) | 0) >>> 0); // 6e492d: fimul dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.00800000037997961; // 6e4934: fmul dword ptr [0x96d5d8]
        R.fcom(R.st[0], 1.0); // 6e493a: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 6e4940: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e4942: test ah, 0x41
        if (fr !== 0) { pc = 376; continue; } // 6e4945: jne 0x6e4951
        { pc = 375; continue; }
      case 375: // 6e4947
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4947, R); }
        R.fpop(); // 6e4947: fstp st(0)
        R.fpush(1.0); // 6e4949: fld dword ptr [0x968e70]
        { pc = 378; continue; } // 6e494f: jmp 0x6e4966
      case 376: // 6e4951
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4951, R); }
        R.fcom(R.st[0], 0.75); // 6e4951: fcom qword ptr [0x969040]
        eax = (eax & -65536) | R.sw(); // 6e4957: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e4959: test ah, 1
        if (fr === 0) { pc = 378; continue; } // 6e495c: je 0x6e4966
        { pc = 377; continue; }
      case 377: // 6e495e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e495e, R); }
        R.fpop(); // 6e495e: fstp st(0)
        R.fpush(0.75); // 6e4960: fld dword ptr [0x96d248]
        { pc = 378; continue; }
      case 378: // 6e4966
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4966, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e4966: mov al, byte ptr [esp + 0x68]
        fa = (eax & 0xff); fb = 0x22; fk = 0; // 6e496a: cmp al, 0x22
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 380; continue; } // 6e496c: jle 0x6e4976
        { pc = 379; continue; }
      case 379: // 6e496e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e496e, R); }
        R.st[0] = R.st[0] * 0.75; // 6e496e: fmul qword ptr [0x969040]
        { pc = 384; continue; } // 6e4974: jmp 0x6e498c
      case 380: // 6e4976
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4976, R); }
        fa = (eax & 0xff); fb = 0x1e; fk = 0; // 6e4976: cmp al, 0x1e
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 382; continue; } // 6e4978: jle 0x6e4982
        { pc = 381; continue; }
      case 381: // 6e497a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e497a, R); }
        R.st[0] = R.st[0] * 0.85; // 6e497a: fmul qword ptr [0x969520]
        { pc = 384; continue; } // 6e4980: jmp 0x6e498c
      case 382: // 6e4982
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4982, R); }
        fa = (eax & 0xff); fb = 0x1b; fk = 0; // 6e4982: cmp al, 0x1b
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 384; continue; } // 6e4984: jle 0x6e498c
        { pc = 383; continue; }
      case 383: // 6e4986
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4986, R); }
        R.st[0] = R.st[0] * 0.95; // 6e4986: fmul qword ptr [0x9689d0]
        { pc = 384; continue; }
      case 384: // 6e498c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e498c, R); }
        fa = m.u8((esi + 0xf) >>> 0); fb = 0x14; fk = 0; // 6e498c: cmp byte ptr [esi + 0xf], 0x14
        if (fa !== fb) { pc = 410; continue; } // 6e4990: jne 0x6e4a4e
        { pc = 385; continue; }
      case 385: // 6e4996
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4996, R); }
        fa = (eax & 0xff); fb = 0x12; fk = 0; // 6e4996: cmp al, 0x12
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 387; continue; } // 6e4998: jge 0x6e49a5
        { pc = 386; continue; }
      case 386: // 6e499a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e499a, R); }
        R.st[0] = R.st[0] * 0.75; // 6e499a: fmul qword ptr [0x969040]
        { pc = 410; continue; } // 6e49a0: jmp 0x6e4a4e
      case 387: // 6e49a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49a5, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 6e49a5: cmp al, 0x14
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 409; continue; } // 6e49a7: jge 0x6e4a48
        { pc = 388; continue; }
      case 388: // 6e49ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49ad, R); }
        R.st[0] = R.st[0] * 0.85; // 6e49ad: fmul qword ptr [0x969520]
        { pc = 410; continue; } // 6e49b3: jmp 0x6e4a4e
      case 389: // 6e49b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49b8, R); }
        fa = (eax & 0xffff); fb = 0x19; fk = 1; // 6e49b8: cmp ax, 0x19
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 411; break out; } // 6e49bc: jge 0x6e4a5f
        { pc = 390; continue; }
      case 390: // 6e49c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49c2, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e49c2: mov cl, byte ptr [esp + 0x68]
        fa = (ecx & 0xff); fb = 0x1e; fk = 0; // 6e49c6: cmp cl, 0x1e
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 411; break out; } // 6e49c9: jle 0x6e4a5f
        { pc = 391; continue; }
      case 391: // 6e49cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49cf, R); }
        fa = (ecx & 0xff); fb = 0x25; fk = 0; // 6e49cf: cmp cl, 0x25
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 393; continue; } // 6e49d2: jle 0x6e49dc
        { pc = 392; continue; }
      case 392: // 6e49d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49d4, R); }
        R.fpush(0.5); // 6e49d4: fld dword ptr [0x968f18]
        { pc = 396; continue; } // 6e49da: jmp 0x6e49ef
      case 393: // 6e49dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49dc, R); }
        fa = (ecx & 0xff); fb = 0x22; fk = 0; // 6e49dc: cmp cl, 0x22
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 395; continue; } // 6e49df: jle 0x6e49e9
        { pc = 394; continue; }
      case 394: // 6e49e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49e1, R); }
        R.fpush(0.75); // 6e49e1: fld dword ptr [0x96d248]
        { pc = 396; continue; } // 6e49e7: jmp 0x6e49ef
      case 395: // 6e49e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49e9, R); }
        R.fpush(0.8500000238418579); // 6e49e9: fld dword ptr [0x96d364]
        { pc = 396; continue; }
      case 396: // 6e49ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49ef, R); }
        fa = (edx & 0xffff); fb = 0x1482; fk = 1; // 6e49ef: cmp dx, 0x1482
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 404; continue; } // 6e49f4: jle 0x6e4a28
        { pc = 397; continue; }
      case 397: // 6e49f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49f6, R); }
        fa = (ecx & 0xff); fb = 0x14; fk = 0; // 6e49f6: cmp cl, 0x14
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 404; continue; } // 6e49f9: jge 0x6e4a28
        { pc = 398; continue; }
      case 398: // 6e49fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e49fb, R); }
        fa = (eax & 0xffff); fb = 0xffb5; fk = 1; // 6e49fb: cmp ax, 0xffb5
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 400; continue; } // 6e49ff: jge 0x6e4a0b
        { pc = 399; continue; }
      case 399: // 6e4a01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a01, R); }
        R.fpop(); // 6e4a01: fstp st(0)
        R.fpush(0.5); // 6e4a03: fld dword ptr [0x968f18]
        { pc = 404; continue; } // 6e4a09: jmp 0x6e4a28
      case 400: // 6e4a0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a0b, R); }
        fa = (eax & 0xffff); fb = 0xffe7; fk = 1; // 6e4a0b: cmp ax, 0xffe7
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 402; continue; } // 6e4a0f: jge 0x6e4a1b
        { pc = 401; continue; }
      case 401: // 6e4a11
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a11, R); }
        R.fpop(); // 6e4a11: fstp st(0)
        R.fpush(0.6499999761581421); // 6e4a13: fld dword ptr [0x96d320]
        { pc = 404; continue; } // 6e4a19: jmp 0x6e4a28
      case 402: // 6e4a1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a1b, R); }
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e4a1b: test ax, ax
        if (!(((fr) & 0x8000) !== 0)) { pc = 404; continue; } // 6e4a1e: jge 0x6e4a28
        { pc = 403; continue; }
      case 403: // 6e4a20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a20, R); }
        R.fpop(); // 6e4a20: fstp st(0)
        R.fpush(0.8500000238418579); // 6e4a22: fld dword ptr [0x96d364]
        { pc = 404; continue; }
      case 404: // 6e4a28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a28, R); }
        fa = m.u8((esi + 0xf) >>> 0); fb = 0x14; fk = 0; // 6e4a28: cmp byte ptr [esi + 0xf], 0x14
        if (fa !== fb) { pc = 410; continue; } // 6e4a2c: jne 0x6e4a4e
        { pc = 405; continue; }
      case 405: // 6e4a2e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a2e, R); }
        fa = (ecx & 0xff); fb = 0x12; fk = 0; // 6e4a2e: cmp cl, 0x12
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 407; continue; } // 6e4a31: jge 0x6e4a3b
        { pc = 406; continue; }
      case 406: // 6e4a33
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a33, R); }
        R.st[0] = R.st[0] * 0.75; // 6e4a33: fmul qword ptr [0x969040]
        { pc = 410; continue; } // 6e4a39: jmp 0x6e4a4e
      case 407: // 6e4a3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a3b, R); }
        fa = (ecx & 0xff); fb = 0x15; fk = 0; // 6e4a3b: cmp cl, 0x15
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 409; continue; } // 6e4a3e: jge 0x6e4a48
        { pc = 408; continue; }
      case 408: // 6e4a40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a40, R); }
        R.st[0] = R.st[0] * 0.85; // 6e4a40: fmul qword ptr [0x969520]
        { pc = 410; continue; } // 6e4a46: jmp 0x6e4a4e
      case 409: // 6e4a48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a48, R); }
        R.st[0] = R.st[0] * 0.95; // 6e4a48: fmul qword ptr [0x9689d0]
        { pc = 410; continue; }
      case 410: // 6e4a4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a4e, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4a4e: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 6e4a52: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4a54: call 0x945640
        R.fpop(); // 6e4a59: fstp st(0)
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4a5b: mov dword ptr [esp + 0x14], eax
        { pc = 411; break out; }
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_4(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 411: // 6e4a5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a5f, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 6e4a5f: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e4a61: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5444a0, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e4a62: call 0x5444a0
        esp = ((esp + 0x8) | 0) | 0; // 6e4a67: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 6e4a6a: test eax, eax
        if (fr === 0) { pc = 414; continue; } // 6e4a6c: je 0x6e4a81
        { pc = 412; continue; }
      case 412: // 6e4a6e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a6e, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4a6e: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 6e4a72: fmul qword ptr [0x9689d0]
        { pc = 413; continue; }
      case 413: // 6e4a78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a78, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4a78: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4a7d: mov dword ptr [esp + 0x14], eax
        { pc = 414; continue; }
      case 414: // 6e4a81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a81, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e4a81: mov cl, byte ptr [esp + 0x68]
        fa = (ecx & 0xff); fb = 0x22; fk = 0; // 6e4a85: cmp cl, 0x22
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 426; continue; } // 6e4a88: jle 0x6e4b13
        { pc = 415; continue; }
      case 415: // 6e4a8e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a8e, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x22) >>> 0)) & 0xff) << 0); // 6e4a8e: mov al, byte ptr [ebx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e4a91: test al, al
        if (fr !== 0) { pc = 417; continue; } // 6e4a93: jne 0x6e4aad
        { pc = 416; continue; }
      case 416: // 6e4a95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4a95, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4a95: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 6e4a99: fmul qword ptr [0x9689e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4a9f: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4aa4: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4aa8: jmp 0x6e4c19
      case 417: // 6e4aad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4aad, R); }
        fa = (eax & 0xff); fb = 0x8; fk = 0; // 6e4aad: cmp al, 8
        if (fa >= fb) { pc = 419; continue; } // 6e4aaf: jae 0x6e4ac9
        { pc = 418; continue; }
      case 418: // 6e4ab1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ab1, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4ab1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 6e4ab5: fmul qword ptr [0x968968]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4abb: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4ac0: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4ac4: jmp 0x6e4c19
      case 419: // 6e4ac9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ac9, R); }
        fa = (ecx & 0xff); fb = 0x23; fk = 0; // 6e4ac9: cmp cl, 0x23
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 422; continue; } // 6e4acc: jle 0x6e4aea
        { pc = 420; continue; }
      case 420: // 6e4ace
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ace, R); }
        fa = (eax & 0xff); fb = 0x19; fk = 0; // 6e4ace: cmp al, 0x19
        if (fa >= fb) { pc = 422; continue; } // 6e4ad0: jae 0x6e4aea
        { pc = 421; continue; }
      case 421: // 6e4ad2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ad2, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4ad2: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 6e4ad6: fmul qword ptr [0x96a5d0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4adc: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4ae1: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4ae5: jmp 0x6e4c19
      case 422: // 6e4aea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4aea, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 6e4aea: cmp al, 0xf
        if (fa >= fb) { pc = 424; continue; } // 6e4aec: jae 0x6e4b06
        { pc = 423; continue; }
      case 423: // 6e4aee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4aee, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4aee: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e4af2: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4af8: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4afd: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4b01: jmp 0x6e4c19
      case 424: // 6e4b06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b06, R); }
        fa = (eax & 0xff); fb = 0x23; fk = 0; // 6e4b06: cmp al, 0x23
        if (fa >= fb) { pc = 450; continue; } // 6e4b08: jae 0x6e4c19
        { pc = 425; continue; }
      case 425: // 6e4b0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b0e, R); }
        { pc = 443; continue; } // 6e4b0e: jmp 0x6e4bc6
      case 426: // 6e4b13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b13, R); }
        fa = (ecx & 0xff); fb = 0x1b; fk = 0; // 6e4b13: cmp cl, 0x1b
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 433; continue; } // 6e4b16: jle 0x6e4b73
        { pc = 427; continue; }
      case 427: // 6e4b18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b18, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x22) >>> 0)) & 0xff) << 0); // 6e4b18: mov al, byte ptr [ebx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e4b1b: test al, al
        if (fr !== 0) { pc = 429; continue; } // 6e4b1d: jne 0x6e4b37
        { pc = 428; continue; }
      case 428: // 6e4b1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b1f, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4b1f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 6e4b23: fmul qword ptr [0x968968]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4b29: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4b2e: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4b32: jmp 0x6e4c19
      case 429: // 6e4b37
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b37, R); }
        fa = (eax & 0xff); fb = 0x8; fk = 0; // 6e4b37: cmp al, 8
        if (fa >= fb) { pc = 431; continue; } // 6e4b39: jae 0x6e4b53
        { pc = 430; continue; }
      case 430: // 6e4b3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b3b, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4b3b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 6e4b3f: fmul qword ptr [0x96a5d0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4b45: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4b4a: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4b4e: jmp 0x6e4c19
      case 431: // 6e4b53
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b53, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 6e4b53: cmp al, 0xf
        if (fa >= fb) { pc = 450; continue; } // 6e4b55: jae 0x6e4c19
        { pc = 432; continue; }
      case 432: // 6e4b5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b5b, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4b5b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8; // 6e4b5f: fmul qword ptr [0x9689b0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4b65: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4b6a: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4b6e: jmp 0x6e4c19
      case 433: // 6e4b73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b73, R); }
        fa = (ecx & 0xff); fb = 0x18; fk = 0; // 6e4b73: cmp cl, 0x18
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 441; continue; } // 6e4b76: jle 0x6e4bba
        { pc = 434; continue; }
      case 434: // 6e4b78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b78, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x22) >>> 0)) & 0xff) << 0); // 6e4b78: mov al, byte ptr [ebx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e4b7b: test al, al
        if (fr !== 0) { pc = 436; continue; } // 6e4b7d: jne 0x6e4b97
        { pc = 435; continue; }
      case 435: // 6e4b7f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b7f, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4b7f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 6e4b83: fmul qword ptr [0x96a5d0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4b89: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4b8e: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4b92: jmp 0x6e4c19
      case 436: // 6e4b97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b97, R); }
        fa = (eax & 0xff); fb = 0x8; fk = 0; // 6e4b97: cmp al, 8
        if (fa >= fb) { pc = 438; continue; } // 6e4b99: jae 0x6e4bb0
        { pc = 437; continue; }
      case 437: // 6e4b9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4b9b, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4b9b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e4b9f: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4ba5: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4baa: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4bae: jmp 0x6e4c19
      case 438: // 6e4bb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bb0, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 6e4bb0: cmp al, 0xf
        if (fa < fb) { pc = 443; continue; } // 6e4bb2: jb 0x6e4bc6
        { pc = 439; continue; }
      case 439: // 6e4bb4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bb4, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 6e4bb4: cmp al, 0x14
        if (fa <= fb) { pc = 450; continue; } // 6e4bb6: jbe 0x6e4c19
        { pc = 440; continue; }
      case 440: // 6e4bb8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bb8, R); }
        { pc = 449; continue; } // 6e4bb8: jmp 0x6e4c11
      case 441: // 6e4bba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bba, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x22) >>> 0)) & 0xff) << 0); // 6e4bba: mov al, byte ptr [ebx + 0x22]
        fa = (ecx & 0xff); fb = 0x15; fk = 0; // 6e4bbd: cmp cl, 0x15
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 448; continue; } // 6e4bc0: jle 0x6e4c0d
        { pc = 442; continue; }
      case 442: // 6e4bc2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bc2, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e4bc2: test al, al
        if (fr !== 0) { pc = 444; continue; } // 6e4bc4: jne 0x6e4bdb
        { pc = 443; continue; }
      case 443: // 6e4bc6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bc6, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4bc6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 6e4bca: fmul qword ptr [0x969520]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4bd0: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4bd5: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4bd9: jmp 0x6e4c19
      case 444: // 6e4bdb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bdb, R); }
        fa = (eax & 0xff); fb = 0x6; fk = 0; // 6e4bdb: cmp al, 6
        if (fa >= fb) { pc = 446; continue; } // 6e4bdd: jae 0x6e4bf4
        { pc = 445; continue; }
      case 445: // 6e4bdf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bdf, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4bdf: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 6e4be3: fmul qword ptr [0x9689d8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4be9: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4bee: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4bf2: jmp 0x6e4c19
      case 446: // 6e4bf4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bf4, R); }
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 6e4bf4: cmp al, 0xa
        if (fa >= fb) { pc = 439; continue; } // 6e4bf6: jae 0x6e4bb4
        { pc = 447; continue; }
      case 447: // 6e4bf8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4bf8, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4bf8: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 6e4bfc: fmul qword ptr [0x9689d0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4c02: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4c07: mov dword ptr [esp + 0x14], eax
        { pc = 450; continue; } // 6e4c0b: jmp 0x6e4c19
      case 448: // 6e4c0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c0d, R); }
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 6e4c0d: cmp al, 0xa
        if (fa <= fb) { pc = 450; continue; } // 6e4c0f: jbe 0x6e4c19
        { pc = 449; continue; }
      case 449: // 6e4c11
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c11, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, 0x5); // 6e4c11: mov dword ptr [esp + 0x14], 5
        { pc = 450; continue; }
      case 450: // 6e4c19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c19, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e4c19: mov eax, dword ptr [esp + 0x74]
        fr = (((eax >>> 8) & 0xff) & 0x40) & 0xff; fk = 8; // 6e4c1d: test ah, 0x40
        if (fr === 0) { pc = 519; continue; } // 6e4c20: je 0x6e50a9
        { pc = 451; continue; }
      case 451: // 6e4c26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c26, R); }
        ebx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4c26: mov ebx, dword ptr [esp + 0x64]
        ecx = m.s32(0xb63d28); // 6e4c2a: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e4c30: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62ed70, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e4c31: call 0x62ed70
        fr = (eax & eax) | 0; fk = 10; // 6e4c36: test eax, eax
        if (fr === 0) { pc = 453; continue; } // 6e4c38: je 0x6e4c4a
        { pc = 452; continue; }
      case 452: // 6e4c3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c3a, R); }
        edx = (((m.u16((eax + 0x2c) >>> 0)) << 16 >> 16)) | 0; // 6e4c3a: movsx edx, word ptr [eax + 0x2c]
        edi = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4c3e: mov edi, dword ptr [esp + 0x14]
        edi = ((edi - edx) | 0) | 0; // 6e4c42: sub edi, edx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edi); // 6e4c44: mov dword ptr [esp + 0x14], edi
        { pc = 454; continue; } // 6e4c48: jmp 0x6e4c4e
      case 453: // 6e4c4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c4a, R); }
        edi = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4c4a: mov edi, dword ptr [esp + 0x14]
        { pc = 454; continue; }
      case 454: // 6e4c4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c4e, R); }
        eax = m.s32((ebx) >>> 0); // 6e4c4e: mov eax, dword ptr [ebx]
        edx = m.s32(0xae2d0c /*ROWS*/); // 6e4c50: mov edx, dword ptr [0xae2d0c]
        ebx = (ebx & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e4c56: mov bl, byte ptr [esp + 0x68]
        ecx = (((eax + eax * 4) | 0)) | 0; // 6e4c5a: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 6e4c5d: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 6e4c60: sub ecx, eax
        fr = (m.u8((ecx + edx + 0xb) >>> 0) & 0x30) & 0xff; fk = 8; // 6e4c62: test byte ptr [ecx + edx + 0xb], 0x30
        if (fr === 0) { pc = 462; continue; } // 6e4c67: je 0x6e4ca0
        { pc = 455; continue; }
      case 455: // 6e4c69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c69, R); }
        fa = (ebx & 0xff); fb = 0x28; fk = 0; // 6e4c69: cmp bl, 0x28
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 457; continue; } // 6e4c6c: jle 0x6e4c7b
        { pc = 456; continue; }
      case 456: // 6e4c6e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c6e, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4c6e: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4c6f: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4c70: pop ebp
        eax = -1000000; // 6e4c71: mov eax, 0xfff0bdc0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4c76: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e4c77: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e4c7a: ret
      case 457: // 6e4c7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c7b, R); }
        fa = (ebx & 0xff); fb = 0x22; fk = 0; // 6e4c7b: cmp bl, 0x22
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 459; continue; } // 6e4c7e: jle 0x6e4c85
        { pc = 458; continue; }
      case 458: // 6e4c80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c80, R); }
        edi = ((edi - 0x4b) | 0) | 0; // 6e4c80: sub edi, 0x4b
        { pc = 460; continue; } // 6e4c83: jmp 0x6e4c88
      case 459: // 6e4c85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c85, R); }
        edi = ((edi - 0x19) | 0) | 0; // 6e4c85: sub edi, 0x19
        { pc = 460; continue; }
      case 460: // 6e4c88
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c88, R); }
        eax = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4c88: mov eax, dword ptr [esp + 0x64]
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edi); // 6e4c8c: mov dword ptr [esp + 0x14], edi
        ecx = m.s32((eax + 0x61) >>> 0); // 6e4c90: mov ecx, dword ptr [eax + 0x61]
        fa = m.u8((ecx + 0x3c) >>> 0); fb = 0xa; fk = 0; // 6e4c93: cmp byte ptr [ecx + 0x3c], 0xa
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 462; continue; } // 6e4c97: jge 0x6e4ca0
        { pc = 461; continue; }
      case 461: // 6e4c99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4c99, R); }
        edi = ((edi - 0x32) | 0) | 0; // 6e4c99: sub edi, 0x32
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edi); // 6e4c9c: mov dword ptr [esp + 0x14], edi
        { pc = 462; continue; }
      case 462: // 6e4ca0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ca0, R); }
        fa = (ebx & 0xff); fb = 0x2a; fk = 0; // 6e4ca0: cmp bl, 0x2a
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 464; continue; } // 6e4ca3: jle 0x6e4cb2
        { pc = 463; continue; }
      case 463: // 6e4ca5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ca5, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4ca5: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4ca6: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4ca7: pop ebp
        eax = -1000000; // 6e4ca8: mov eax, 0xfff0bdc0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e4cad: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e4cae: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e4cb1: ret
      case 464: // 6e4cb2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cb2, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x24 /*loc3c*/) >>> 0)) & 0xff) << 0); // 6e4cb2: mov dl, byte ptr [esp + 0x24]
        fa = (ebx & 0xff); fb = 0x22; fk = 0; // 6e4cb6: cmp bl, 0x22
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 467; continue; } // 6e4cb9: jle 0x6e4cd6
        { pc = 465; continue; }
      case 465: // 6e4cbb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cbb, R); }
        fr = ((edx & 0xff) & 0x1) & 0xff; fk = 8; // 6e4cbb: test dl, 1
        if (fr !== 0) { pc = 467; continue; } // 6e4cbe: jne 0x6e4cd6
        { pc = 466; continue; }
      case 466: // 6e4cc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cc0, R); }
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e4cc0: movsx ecx, bl
        eax = 0x22; // 6e4cc3: mov eax, 0x22
        eax = ((eax - ecx) | 0) | 0; // 6e4cc8: sub eax, ecx
        eax = (((eax + eax * 4) | 0)) | 0; // 6e4cca: lea eax, [eax + eax*4]
        ecx = (((edi + eax * 2) | 0)) | 0; // 6e4ccd: lea ecx, [edi + eax*2]
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e4cd0: mov dword ptr [esp + 0x14], ecx
        { pc = 473; continue; } // 6e4cd4: jmp 0x6e4d12
      case 467: // 6e4cd6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cd6, R); }
        fa = (ebx & 0xff); fb = 0x17; fk = 0; // 6e4cd6: cmp bl, 0x17
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 470; continue; } // 6e4cd9: jge 0x6e4cf2
        { pc = 468; continue; }
      case 468: // 6e4cdb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cdb, R); }
        fr = ((edx & 0xff) & 0x1) & 0xff; fk = 8; // 6e4cdb: test dl, 1
        if (fr === 0) { pc = 470; continue; } // 6e4cde: je 0x6e4cf2
        { pc = 469; continue; }
      case 469: // 6e4ce0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ce0, R); }
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e4ce0: movsx eax, bl
        eax = ((eax - 0x17) | 0) | 0; // 6e4ce3: sub eax, 0x17
        eax = (((eax + eax * 4) | 0)) | 0; // 6e4ce6: lea eax, [eax + eax*4]
        ecx = (((edi + eax * 2) | 0)) | 0; // 6e4ce9: lea ecx, [edi + eax*2]
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e4cec: mov dword ptr [esp + 0x14], ecx
        { pc = 473; continue; } // 6e4cf0: jmp 0x6e4d12
      case 470: // 6e4cf2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cf2, R); }
        fa = (ebx & 0xff); fb = 0x20; fk = 0; // 6e4cf2: cmp bl, 0x20
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 473; continue; } // 6e4cf5: jle 0x6e4d12
        { pc = 471; continue; }
      case 471: // 6e4cf7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cf7, R); }
        fr = (m.u8((esp + 0x70 /*arg3*/) >>> 0) & 0x40) & 0xff; fk = 8; // 6e4cf7: test byte ptr [esp + 0x70], 0x40
        if (fr === 0) { pc = 473; continue; } // 6e4cfc: je 0x6e4d12
        { pc = 472; continue; }
      case 472: // 6e4cfe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4cfe, R); }
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e4cfe: movsx ecx, bl
        eax = 0x20; // 6e4d01: mov eax, 0x20
        eax = ((eax - ecx) | 0) | 0; // 6e4d06: sub eax, ecx
        ecx = (((eax + edi) | 0)) | 0; // 6e4d08: lea ecx, [eax + edi]
        eax = (((ecx + eax * 4) | 0)) | 0; // 6e4d0b: lea eax, [ecx + eax*4]
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4d0e: mov dword ptr [esp + 0x14], eax
        { pc = 473; continue; }
      case 473: // 6e4d12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d12, R); }
        edi = m.s32((esp + 0x48 /*loc18*/) >>> 0); // 6e4d12: mov edi, dword ptr [esp + 0x48]
        fr = (edi & edi) | 0; fk = 10; // 6e4d16: test edi, edi
        if (fr === 0) { pc = 480; continue; } // 6e4d18: je 0x6e4d80
        { pc = 474; continue; }
      case 474: // 6e4d1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d1a, R); }
        fr = ((edx & 0xff) & 0x1) & 0xff; fk = 8; // 6e4d1a: test dl, 1
        ecx = (ecx & -256) | (((0x19) & 0xff) << 0); // 6e4d1d: mov cl, 0x19
        if (fr === 0) { pc = 476; continue; } // 6e4d1f: je 0x6e4d23
        { pc = 475; continue; }
      case 475: // 6e4d21
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d21, R); }
        ecx = (ecx & -256) | (((0x1d) & 0xff) << 0); // 6e4d21: mov cl, 0x1d
        { pc = 476; continue; }
      case 476: // 6e4d23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d23, R); }
        edx = (((m.u8((esp + 0x12 /*loc4e*/) >>> 0)) << 24 >> 24)) | 0; // 6e4d23: movsx edx, byte ptr [esp + 0x12]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e4d28: mov dword ptr [esp + 0x90], edx
        fa = (ebx & 0xff); fb = (ecx & 0xff); fk = 0; // 6e4d2f: cmp bl, cl
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4d31: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.67; // 6e4d38: fmul qword ptr [0x968f80]
        R.st[0] = 3.5 - R.st[0]; // 6e4d3e: fsubr qword ptr [0x968e38]
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 479; continue; } // 6e4d44: jle 0x6e4d7e
        { pc = 477; continue; }
      case 477: // 6e4d46
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d46, R); }
        R.fcom(R.st[0], 0.0); // 6e4d46: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 6e4d4c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e4d4e: test ah, 0x41
        if (fr !== 0) { pc = 479; continue; } // 6e4d51: jne 0x6e4d7e
        { pc = 478; continue; }
      case 478: // 6e4d53
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d53, R); }
        eax = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 6e4d53: movsx eax, cl
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e4d56: movsx ecx, bl
        ecx = ((ecx - eax) | 0) | 0; // 6e4d59: sub ecx, eax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e4d5b: mov dword ptr [esp + 0x90], ecx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4d62: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * R.st[1]; // 6e4d69: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4d6b: call 0x945640
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4d70: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx - eax) | 0) | 0; // 6e4d74: sub ecx, eax
        R.fpop(); // 6e4d76: fstp st(0)
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e4d78: mov dword ptr [esp + 0x14], ecx
        { pc = 480; continue; } // 6e4d7c: jmp 0x6e4d80
      case 479: // 6e4d7e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d7e, R); }
        R.fpop(); // 6e4d7e: fstp st(0)
        { pc = 480; continue; }
      case 480: // 6e4d80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d80, R); }
        fr = (m.u8((esp + 0x70 /*arg3*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e4d80: test byte ptr [esp + 0x70], 1
        if (fr !== 0) { pc = 483; continue; } // 6e4d85: jne 0x6e4e1f
        { pc = 481; continue; }
      case 481: // 6e4d8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4d8b, R); }
        eax = (((m.u8((esi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 6e4d8b: movsx eax, byte ptr [esi + 0x19]
        edx = eax >> 31; // 6e4d8f: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4d90: sub eax, edx
        ecx = eax; // 6e4d92: mov ecx, eax
        eax = (((m.u8((esi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 6e4d94: movsx eax, byte ptr [esi + 0x18]
        edx = eax >> 31; // 6e4d98: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4d99: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4d9b: sar eax, 1
        ecx = (ecx >> 1) | 0; // 6e4d9d: sar ecx, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4d9f: add ecx, eax
        eax = (((m.u8((esi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 6e4da1: movsx eax, byte ptr [esi + 0x17]
        edx = eax >> 31; // 6e4da5: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4da6: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4da8: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4daa: add ecx, eax
        eax = (((m.u8((esi + 0x16) >>> 0)) << 24 >> 24)) | 0; // 6e4dac: movsx eax, byte ptr [esi + 0x16]
        edx = eax >> 31; // 6e4db0: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4db1: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4db3: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4db5: add ecx, eax
        eax = (((m.u8((esi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 6e4db7: movsx eax, byte ptr [esi + 0x15]
        edx = eax >> 31; // 6e4dbb: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4dbc: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4dbe: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4dc0: add ecx, eax
        eax = (((m.u8((esi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e4dc2: movsx eax, byte ptr [esi + 0x14]
        edx = eax >> 31; // 6e4dc6: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4dc7: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4dc9: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4dcb: add ecx, eax
        eax = (((m.u8((esi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 6e4dcd: movsx eax, byte ptr [esi + 0x13]
        edx = eax >> 31; // 6e4dd1: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4dd2: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4dd4: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4dd6: add ecx, eax
        eax = (((m.u8((esi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 6e4dd8: movsx eax, byte ptr [esi + 0x12]
        edx = eax >> 31; // 6e4ddc: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4ddd: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4ddf: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4de1: add ecx, eax
        eax = (((m.u8((esi + 0x11) >>> 0)) << 24 >> 24)) | 0; // 6e4de3: movsx eax, byte ptr [esi + 0x11]
        edx = eax >> 31; // 6e4de7: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4de8: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4dea: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4dec: add ecx, eax
        eax = (((m.u8((esi + 0x10) >>> 0)) << 24 >> 24)) | 0; // 6e4dee: movsx eax, byte ptr [esi + 0x10]
        edx = eax >> 31; // 6e4df2: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4df3: sub eax, edx
        eax = (eax >> 1) | 0; // 6e4df5: sar eax, 1
        ecx = ((ecx + eax) | 0) | 0; // 6e4df7: add ecx, eax
        fa = ecx; fb = 0x23; fk = 2; // 6e4df9: cmp ecx, 0x23
        if (fa <= fb) { pc = 483; continue; } // 6e4dfc: jle 0x6e4e1f
        { pc = 482; continue; }
      case 482: // 6e4dfe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4dfe, R); }
        ecx = ((ecx + -20) | 0) | 0; // 6e4dfe: add ecx, -0x14
        eax = 0x10624dd3; // 6e4e01: mov eax, 0x10624dd3
        ecx = (Math.imul(ecx, ecx)) | 0; // 6e4e06: imul ecx, ecx
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e4e09: imul ecx
        edx = (edx >> 4) | 0; // 6e4e0b: sar edx, 4
        eax = edx; // 6e4e0e: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e4e10: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e4e13: add edx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4e15: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + edx) | 0) | 0; // 6e4e19: add eax, edx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4e1b: mov dword ptr [esp + 0x14], eax
        { pc = 483; continue; }
      case 483: // 6e4e1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4e1f, R); }
        ecx = (((m.u8((esi + 0x2f) >>> 0)) << 24 >> 24)) | 0; // 6e4e1f: movsx ecx, byte ptr [esi + 0x2f]
        ecx = ((ecx - 0xa) | 0) | 0; // 6e4e23: sub ecx, 0xa
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e4e26: mov dword ptr [esp + 0x90], ecx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4e2d: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e4e34: fmul qword ptr [0x96a670]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4e3a: call 0x945640
        edx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e4e3f: mov edx, dword ptr [esp + 0x14]
        edx = ((edx + eax) | 0) | 0; // 6e4e43: add edx, eax
        eax = m.s32((ebp + 0x53) >>> 0); // 6e4e45: mov eax, dword ptr [ebp + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 6e4e48: test eax, eax
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e4e4a: mov dword ptr [esp + 0x14], edx
        if (fr === 0) { pc = 520; continue; } // 6e4e4e: je 0x6e50ad
        { pc = 484; continue; }
      case 484: // 6e4e54
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4e54, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4e54: mov edx, dword ptr [esp + 0x64]
        eax = (eax & -256) | (((m.u8((eax + 0x77) >>> 0)) & 0xff) << 0); // 6e4e58: mov al, byte ptr [eax + 0x77]
        ecx = m.s32((edx + 0x1a) >>> 0); // 6e4e5b: mov ecx, dword ptr [edx + 0x1a]
        fa = (eax & 0xff); fb = m.u8((ecx + 0x77) >>> 0); fk = 0; // 6e4e5e: cmp al, byte ptr [ecx + 0x77]
        if (fa === fb) { pc = 520; continue; } // 6e4e61: je 0x6e50ad
        { pc = 485; continue; }
      case 485: // 6e4e67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4e67, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4e67: mov edx, dword ptr [esp + 0x64]
        ecx = m.s32(0xb74350); // 6e4e6b: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e4e71: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e4e73: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e4e74: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e4e75: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c6830, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e4e76: call 0x7c6830
        fr = (edi & edi) | 0; fk = 10; // 6e4e7b: test edi, edi
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 6e4e7d: mov cl, al
        if (fr === 0) { pc = 489; continue; } // 6e4e7f: je 0x6e4ee2
        { pc = 486; continue; }
      case 486: // 6e4e81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4e81, R); }
        eax = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4e81: mov eax, dword ptr [esp + 0x64]
        ecx = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 6e4e85: movsx ecx, cl
        eax = (((m.u8((eax + 0x56) >>> 0)) << 24 >> 24)) | 0; // 6e4e88: movsx eax, byte ptr [eax + 0x56]
        edx = eax >> 31; // 6e4e8c: cdq
        eax = ((eax - edx) | 0) | 0; // 6e4e8d: sub eax, edx
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e4e8f: mov dword ptr [esp + 0x90], ecx
        edx = eax; // 6e4e96: mov edx, eax
        eax = (eax & -256) | ((((ebx & 0xff)) & 0xff) << 0); // 6e4e98: mov al, bl
        edx = (edx >> 1) | 0; // 6e4e9a: sar edx, 1
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4e9c: fild dword ptr [esp + 0x90]
        eax = (eax & -256) | (((((eax & 0xff) - (edx & 0xff)) & 0xff) & 0xff) << 0); // 6e4ea3: sub al, dl
        eax = (eax & -256) | (((((eax & 0xff) + 0x5) & 0xff) & 0xff) << 0); // 6e4ea5: add al, 5
        edx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e4ea7: movsx edx, al
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e4eaa: mov dword ptr [esp + 0x90], edx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4eb1: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.83; // 6e4eb8: fmul qword ptr [0x96d0e8]
        R.st[0] = 26.0 - R.st[0]; // 6e4ebe: fsubr qword ptr [0x96d5d0]
        R.m.wf64(((esp + 0x48) | 0) >>> 0, R.st[0]); R.fpop(); // 6e4ec4: fstp qword ptr [esp + 0x48]
        R.fcom(R.st[0], R.f64(((esp + 0x48) | 0))); // 6e4ec8: fcom qword ptr [esp + 0x48]
        eax = (eax & -65536) | R.sw(); // 6e4ecc: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e4ece: test ah, 0x41
        if (fr === 0) { pc = 488; continue; } // 6e4ed1: je 0x6e4ed9
        { pc = 487; continue; }
      case 487: // 6e4ed3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ed3, R); }
        R.fpop(); // 6e4ed3: fstp st(0)
        R.fpush(R.f64(((esp + 0x48) | 0))); // 6e4ed5: fld qword ptr [esp + 0x48]
        { pc = 488; continue; }
      case 488: // 6e4ed9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ed9, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4ed9: call 0x945640
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 6e4ede: mov cl, al
        { pc = 492; continue; } // 6e4ee0: jmp 0x6e4f17
      case 489: // 6e4ee2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ee2, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4ee2: fild dword ptr [esp + 0x14]
        eax = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 6e4ee6: movsx eax, cl
        R.st[0] = R.st[0] * 0.06; // 6e4ee9: fmul qword ptr [0x96d1e0]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e4eef: mov dword ptr [esp + 0x90], eax
        R.st[0] = R.st[0] - 5.0; // 6e4ef6: fsub qword ptr [0x9688a0]
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e4efc: fild dword ptr [esp + 0x90]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e4f03: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 6e4f05: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e4f07: test ah, 1
        if (fr === 0) { pc = 491; continue; } // 6e4f0a: je 0x6e4f15
        { pc = 490; continue; }
      case 490: // 6e4f0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f0c, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4f0c: call 0x945640
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 6e4f11: mov cl, al
        { pc = 492; continue; } // 6e4f13: jmp 0x6e4f17
      case 491: // 6e4f15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f15, R); }
        R.fpop(); // 6e4f15: fstp st(0)
        { pc = 492; continue; }
      case 492: // 6e4f17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f17, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e4f17: mov edx, dword ptr [esp + 0x64]
        eax = (eax & -256) | (((m.u8((edx + 0x22) >>> 0)) & 0xff) << 0); // 6e4f1b: mov al, byte ptr [edx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e4f1e: test al, al
        if (fr === 0) { pc = 496; continue; } // 6e4f20: je 0x6e4f47
        { pc = 493; continue; }
      case 493: // 6e4f22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f22, R); }
        eax = (eax & 0xff) | 0; // 6e4f22: and eax, 0xff
        edi = eax; // 6e4f27: mov edi, eax
        edi = (Math.imul(eax, edi)) | 0; // 6e4f29: imul edi, eax
        eax = m.s32((edx + 0x1a) >>> 0); // 6e4f2c: mov eax, dword ptr [edx + 0x1a]
        eax = (((m.u16((eax + 0x8e) >>> 0)) << 16 >> 16)) | 0; // 6e4f2f: movsx eax, word ptr [eax + 0x8e]
        edi = ((edi + eax) | 0) | 0; // 6e4f36: add edi, eax
        fa = edi; fb = 0x1388; fk = 2; // 6e4f38: cmp edi, 0x1388
        if (fa <= fb) { pc = 496; continue; } // 6e4f3e: jle 0x6e4f47
        { pc = 494; continue; }
      case 494: // 6e4f40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f40, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 6e4f40: cmp cl, 5
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 496; continue; } // 6e4f43: jg 0x6e4f47
        { pc = 495; continue; }
      case 495: // 6e4f45
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f45, R); }
        ecx = (ecx & -256) | (((0x5) & 0xff) << 0); // 6e4f45: mov cl, 5
        { pc = 496; continue; }
      case 496: // 6e4f47
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f47, R); }
        eax = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 6e4f47: movsx eax, cl
        fa = eax; fb = 0x9; fk = 2; // 6e4f4a: cmp eax, 9
        if ((fa >>> 0) > (fb >>> 0)) { pc = 520; continue; } // 6e4f4d: ja 0x6e50ad
        { pc = 497; continue; }
      case 497: // 6e4f53
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f53, R); }
        pc = JT_6e4f53[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 4) break out; continue; // 6e4f53: jmp dword ptr [eax*4 + 0x6e62d8]
      case 498: // 6e4f5a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f5a, R); }
        ecx = m.s32((edx + 0x1a) >>> 0); // 6e4f5a: mov ecx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4f5d: fild dword ptr [esp + 0x14]
        fa = m.u8((ecx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e4f61: cmp byte ptr [ecx + 0x76], 0xe
        if (fa !== fb) { pc = 500; continue; } // 6e4f65: jne 0x6e4f7b
        { pc = 499; continue; }
      case 499: // 6e4f67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f67, R); }
        R.st[0] = R.st[0] * 0.98; // 6e4f67: fmul qword ptr [0x96d5c8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4f6d: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4f72: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e4f76: jmp 0x6e50ad
      case 500: // 6e4f7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f7b, R); }
        R.st[0] = R.st[0] * 0.99; // 6e4f7b: fmul qword ptr [0x968e50]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4f81: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4f86: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e4f8a: jmp 0x6e50ad
      case 501: // 6e4f8f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f8f, R); }
        edx = m.s32((edx + 0x1a) >>> 0); // 6e4f8f: mov edx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4f92: fild dword ptr [esp + 0x14]
        fa = m.u8((edx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e4f96: cmp byte ptr [edx + 0x76], 0xe
        if (fa !== fb) { pc = 499; continue; } // 6e4f9a: jne 0x6e4f67
        { pc = 502; continue; }
      case 502: // 6e4f9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4f9c, R); }
        R.st[0] = R.st[0] * 0.96; // 6e4f9c: fmul qword ptr [0x96d5c0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4fa2: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4fa7: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e4fab: jmp 0x6e50ad
      case 503: // 6e4fb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4fb0, R); }
        eax = m.s32((edx + 0x1a) >>> 0); // 6e4fb0: mov eax, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4fb3: fild dword ptr [esp + 0x14]
        fa = m.u8((eax + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e4fb7: cmp byte ptr [eax + 0x76], 0xe
        if (fa !== fb) { pc = 502; continue; } // 6e4fbb: jne 0x6e4f9c
        { pc = 504; continue; }
      case 504: // 6e4fbd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4fbd, R); }
        R.st[0] = R.st[0] * 0.93; // 6e4fbd: fmul qword ptr [0x96d5b8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4fc3: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4fc8: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e4fcc: jmp 0x6e50ad
      case 505: // 6e4fd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4fd1, R); }
        ecx = m.s32((edx + 0x1a) >>> 0); // 6e4fd1: mov ecx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4fd4: fild dword ptr [esp + 0x14]
        fa = m.u8((ecx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e4fd8: cmp byte ptr [ecx + 0x76], 0xe
        if (fa !== fb) { pc = 504; continue; } // 6e4fdc: jne 0x6e4fbd
        { pc = 506; continue; }
      case 506: // 6e4fde
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4fde, R); }
        R.st[0] = R.st[0] * 0.89; // 6e4fde: fmul qword ptr [0x96d5b0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e4fe4: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e4fe9: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e4fed: jmp 0x6e50ad
      case 507: // 6e4ff2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4ff2, R); }
        edx = m.s32((edx + 0x1a) >>> 0); // 6e4ff2: mov edx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e4ff5: fild dword ptr [esp + 0x14]
        fa = m.u8((edx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e4ff9: cmp byte ptr [edx + 0x76], 0xe
        if (fa !== fb) { pc = 506; continue; } // 6e4ffd: jne 0x6e4fde
        { pc = 508; continue; }
      case 508: // 6e4fff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e4fff, R); }
        R.st[0] = R.st[0] * 0.84; // 6e4fff: fmul qword ptr [0x96d5a8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5005: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e500a: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e500e: jmp 0x6e50ad
      case 509: // 6e5013
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5013, R); }
        eax = m.s32((edx + 0x1a) >>> 0); // 6e5013: mov eax, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e5016: fild dword ptr [esp + 0x14]
        fa = m.u8((eax + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e501a: cmp byte ptr [eax + 0x76], 0xe
        if (fa !== fb) { pc = 508; continue; } // 6e501e: jne 0x6e4fff
        { pc = 510; continue; }
      case 510: // 6e5020
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5020, R); }
        R.st[0] = R.st[0] * 0.78; // 6e5020: fmul qword ptr [0x96d5a0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5026: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e502b: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e502f: jmp 0x6e50ad
      case 511: // 6e5031
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5031, R); }
        ecx = m.s32((edx + 0x1a) >>> 0); // 6e5031: mov ecx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e5034: fild dword ptr [esp + 0x14]
        fa = m.u8((ecx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e5038: cmp byte ptr [ecx + 0x76], 0xe
        if (fa !== fb) { pc = 510; continue; } // 6e503c: jne 0x6e5020
        { pc = 512; continue; }
      case 512: // 6e503e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e503e, R); }
        R.st[0] = R.st[0] * 0.71; // 6e503e: fmul qword ptr [0x96d598]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5044: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e5049: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e504d: jmp 0x6e50ad
      case 513: // 6e504f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e504f, R); }
        edx = m.s32((edx + 0x1a) >>> 0); // 6e504f: mov edx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e5052: fild dword ptr [esp + 0x14]
        fa = m.u8((edx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e5056: cmp byte ptr [edx + 0x76], 0xe
        if (fa !== fb) { pc = 512; continue; } // 6e505a: jne 0x6e503e
        { pc = 514; continue; }
      case 514: // 6e505c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e505c, R); }
        R.st[0] = R.st[0] * 0.63; // 6e505c: fmul qword ptr [0x96d590]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5062: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e5067: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e506b: jmp 0x6e50ad
      case 515: // 6e506d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e506d, R); }
        eax = m.s32((edx + 0x1a) >>> 0); // 6e506d: mov eax, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e5070: fild dword ptr [esp + 0x14]
        fa = m.u8((eax + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e5074: cmp byte ptr [eax + 0x76], 0xe
        if (fa !== fb) { pc = 514; continue; } // 6e5078: jne 0x6e505c
        { pc = 516; continue; }
      case 516: // 6e507a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e507a, R); }
        R.st[0] = R.st[0] * 0.54; // 6e507a: fmul qword ptr [0x96d588]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5080: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e5085: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e5089: jmp 0x6e50ad
      case 517: // 6e508b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e508b, R); }
        ecx = m.s32((edx + 0x1a) >>> 0); // 6e508b: mov ecx, dword ptr [edx + 0x1a]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e508e: fild dword ptr [esp + 0x14]
        fa = m.u8((ecx + 0x76) >>> 0); fb = 0xe; fk = 0; // 6e5092: cmp byte ptr [ecx + 0x76], 0xe
        if (fa !== fb) { pc = 516; continue; } // 6e5096: jne 0x6e507a
        { pc = 518; continue; }
      case 518: // 6e5098
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5098, R); }
        R.st[0] = R.st[0] * 0.45; // 6e5098: fmul qword ptr [0x96a6a8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e509e: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e50a3: mov dword ptr [esp + 0x14], eax
        { pc = 520; continue; } // 6e50a7: jmp 0x6e50ad
      case 519: // 6e50a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50a9, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e50a9: mov bl, byte ptr [esp + 0x68]
        { pc = 520; continue; }
      case 520: // 6e50ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50ad, R); }
        eax = m.s32((esp + 0x40 /*loc20*/) >>> 0); // 6e50ad: mov eax, dword ptr [esp + 0x40]
        fr = (eax & eax) | 0; fk = 10; // 6e50b1: test eax, eax
        if (fr !== 0) { pc = 549; break out; } // 6e50b3: jne 0x6e526f
        { pc = 521; continue; }
      case 521: // 6e50b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50b9, R); }
        ebx = m.s32((esp + 0x6c /*arg2*/) >>> 0); // 6e50b9: mov ebx, dword ptr [esp + 0x6c]
        fr = (ebx & ebx) | 0; fk = 10; // 6e50bd: test ebx, ebx
        if (fr === 0) { pc = 528; break out; } // 6e50bf: je 0x6e5114
        { pc = 522; continue; }
      case 522: // 6e50c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50c1, R); }
        fa = m.u8((ebx + 0x19) >>> 0); fb = 0xfe; fk = 0; // 6e50c1: cmp byte ptr [ebx + 0x19], 0xfe
        if (fa !== fb) { pc = 524; continue; } // 6e50c5: jne 0x6e50d4
        { pc = 523; continue; }
      case 523: // 6e50c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50c7, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e50c7: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e50c8: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e50c9: pop ebp
        eax = -1000000; // 6e50ca: mov eax, 0xfff0bdc0
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e50cf: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e50d0: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e50d3: ret
      case 524: // 6e50d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50d4, R); }
        R.fpush(R.f32(((ebx + 0x59) | 0))); // 6e50d4: fld dword ptr [ebx + 0x59]
        R.st[0] = R.st[0] + R.st[0]; // 6e50d7: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.f32(((ebx + 0x4d) | 0)); // 6e50d9: fadd dword ptr [ebx + 0x4d]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e50dc: call 0x945640
        edx = m.s32((ebx + 0x19e) >>> 0); // 6e50e1: mov edx, dword ptr [ebx + 0x19e]
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e50e7: movsx edi, ax
        fa = m.u16((edx + 0x8ed4) >>> 0); fb = 0x1ef; fk = 1; // 6e50ea: cmp word ptr [edx + 0x8ed4], 0x1ef
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edi); // 6e50f3: mov dword ptr [esp + 0x98], edi
        if (fa !== fb) { pc = 530; break out; } // 6e50fa: jne 0x6e5120
        { pc = 525; continue; }
      case 525: // 6e50fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e50fc, R); }
        eax = (((edi + 0x5dc) | 0)) | 0; // 6e50fc: lea eax, [edi + 0x5dc]
        fa = eax; fb = 0x2710; fk = 2; // 6e5102: cmp eax, 0x2710
        if (fa <= fb) { pc = 527; break out; } // 6e5107: jle 0x6e5110
        { pc = 526; break out; }
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_5(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 526: // 6e5109
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5109, R); }
        edi = 0x2710; // 6e5109: mov edi, 0x2710
        { pc = 529; continue; } // 6e510e: jmp 0x6e5119
      case 527: // 6e5110
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5110, R); }
        edi = eax; // 6e5110: mov edi, eax
        { pc = 529; continue; } // 6e5112: jmp 0x6e5119
      case 528: // 6e5114
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5114, R); }
        edi = (((m.u16((esp + 0x44 /*loc1c*/) >>> 0)) << 16 >> 16)) | 0; // 6e5114: movsx edi, word ptr [esp + 0x44]
        { pc = 529; continue; }
      case 529: // 6e5119
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5119, R); }
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edi); // 6e5119: mov dword ptr [esp + 0x98], edi
        { pc = 530; continue; }
      case 530: // 6e5120
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5120, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e5120: mov eax, dword ptr [esp + 0x74]
        ebx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5124: mov ebx, dword ptr [esp + 0x64]
        fr = (eax & 0x200000) | 0; fk = 10; // 6e5128: test eax, 0x200000
        if (fr !== 0) { pc = 533; continue; } // 6e512d: jne 0x6e5164
        { pc = 531; continue; }
      case 531: // 6e512f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e512f, R); }
        eax = m.s32((ebx) >>> 0); // 6e512f: mov eax, dword ptr [ebx]
        ecx = m.s32(0xb63d28); // 6e5131: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5137: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5138: call 0x62c3d0
        fa = (eax & 0xffff); fb = 0x3e8; fk = 1; // 6e513d: cmp ax, 0x3e8
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 533; continue; } // 6e5141: jle 0x6e5164
        { pc = 532; continue; }
      case 532: // 6e5143
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5143, R); }
        ecx = m.s32((ebx) >>> 0); // 6e5143: mov ecx, dword ptr [ebx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e5145: push ecx
        ecx = m.s32(0xb63d28); // 6e5146: mov ecx, dword ptr [0xb63d28]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e514c: call 0x62c3d0
        edx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e5151: movsx edx, ax
        eax = 0x1f4; // 6e5154: mov eax, 0x1f4
        eax = ((eax - edx) | 0) | 0; // 6e5159: sub eax, edx
        edi = ((edi + eax) | 0) | 0; // 6e515b: add edi, eax
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edi); // 6e515d: mov dword ptr [esp + 0x98], edi
        { pc = 533; continue; }
      case 533: // 6e5164
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5164, R); }
        fa = edi; fb = 0x1676; fk = 2; // 6e5164: cmp edi, 0x1676
        if (fa >= fb) { pc = 536; continue; } // 6e516a: jge 0x6e5196
        { pc = 534; continue; }
      case 534: // 6e516c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e516c, R); }
        eax = m.s32((esp + 0x18 /*loc48*/) >>> 0); // 6e516c: mov eax, dword ptr [esp + 0x18]
        fa = edi; fb = 0xdac; fk = 2; // 6e5170: cmp edi, 0xdac
        eax = (((eax + eax * 4 + -0x4e2) | 0)) | 0; // 6e5176: lea eax, [eax + eax*4 - 0x4e2]
        ecx = (((eax + eax * 4) | 0)) | 0; // 6e517d: lea ecx, [eax + eax*4]
        eax = (((edi + ecx * 4) | 0)) | 0; // 6e5180: lea eax, [edi + ecx*4]
        if (fa >= fb) { pc = 755; break out; } // 6e5183: jge 0x6e62cd
        { pc = 535; continue; }
      case 535: // 6e5189
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5189, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e5189: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e518a: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e518b: pop ebp
        eax = ((eax - 0x7a120) | 0) | 0; // 6e518c: sub eax, 0x7a120
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e5191: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e5192: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e5195: ret
      case 536: // 6e5196
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5196, R); }
        edx = m.s32((esp + 0x88 /*arg9*/) >>> 0); // 6e5196: mov edx, dword ptr [esp + 0x88]
        ecx = 0; // 6e519d: xor ecx, ecx
        eax = edx; // 6e519f: mov eax, edx
        eax = (eax & 0x8000) | 0; // 6e51a1: and eax, 0x8000
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e51a6: or eax, ecx
        if (fr !== 0) { pc = 539; continue; } // 6e51a8: jne 0x6e51c2
        { pc = 537; continue; }
      case 537: // 6e51aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e51aa, R); }
        edx = (edx & 0x2000) | 0; // 6e51aa: and edx, 0x2000
        eax = edx; // 6e51b0: mov eax, edx
        fr = (eax | ecx) | 0; fk = 10; eax = (fr) | 0; // 6e51b2: or eax, ecx
        if (fr === 0) { pc = 540; continue; } // 6e51b4: je 0x6e51e3
        { pc = 538; continue; }
      case 538: // 6e51b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e51b6, R); }
        eax = m.s32((esp + 0x94 /*arg12*/) >>> 0); // 6e51b6: mov eax, dword ptr [esp + 0x94]
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e51bd: test ah, 1
        if (fr === 0) { pc = 540; continue; } // 6e51c0: je 0x6e51e3
        { pc = 539; continue; }
      case 539: // 6e51c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e51c2, R); }
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e51c2: fild dword ptr [esp + 0x98]
        R.fpush(R.st[0]); // 6e51c9: fld st(0)
        R.st[0] = R.st[0] * 0.0001; // 6e51cb: fmul qword ptr [0x96a5c0]
        R.st[0] = R.st[0] * R.st[1]; // 6e51d1: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e51d3: call 0x945640
        edi = eax; // 6e51d8: mov edi, eax
        R.fpop(); // 6e51da: fstp st(0)
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edi); // 6e51dc: mov dword ptr [esp + 0x98], edi
        { pc = 540; continue; }
      case 540: // 6e51e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e51e3, R); }
        fa = edi; fb = 0x2328; fk = 2; // 6e51e3: cmp edi, 0x2328
        if (fa >= fb) { pc = 542; continue; } // 6e51e9: jge 0x6e5210
        { pc = 541; continue; }
      case 541: // 6e51eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e51eb, R); }
        ecx = (((edi + edi * 2) | 0)) | 0; // 6e51eb: lea ecx, [edi + edi*2]
        eax = 0x51eb851f; // 6e51ee: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e51f3: imul ecx
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e51f5: mov ecx, dword ptr [esp + 0x14]
        edx = (edx >> 5) | 0; // 6e51f9: sar edx, 5
        eax = edx; // 6e51fc: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e51fe: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e5201: add edx, eax
        edx = (((ecx + edx + -0x118) | 0)) | 0; // 6e5203: lea edx, [ecx + edx - 0x118]
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e520a: mov dword ptr [esp + 0x14], edx
        { pc = 543; continue; } // 6e520e: jmp 0x6e5232
      case 542: // 6e5210
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5210, R); }
        ecx = 0x2710; // 6e5210: mov ecx, 0x2710
        eax = -1374389535; // 6e5215: mov eax, 0xae147ae1
        ecx = ((ecx - edi) | 0) | 0; // 6e521a: sub ecx, edi
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e521c: imul ecx
        edx = (edx >> 5) | 0; // 6e521e: sar edx, 5
        eax = edx; // 6e5221: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e5223: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e5226: add edx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5228: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + edx) | 0) | 0; // 6e522c: add eax, edx
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e522e: mov dword ptr [esp + 0x14], eax
        { pc = 543; continue; }
      case 543: // 6e5232
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5232, R); }
        ecx = m.s32(0xb63d28); // 6e5232: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e5238: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62ed70, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5239: call 0x62ed70
        fr = (eax & eax) | 0; fk = 10; // 6e523e: test eax, eax
        if (fr === 0) { pc = 548; continue; } // 6e5240: je 0x6e526b
        { pc = 544; continue; }
      case 544: // 6e5242
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5242, R); }
        eax = (eax & -65536) | (((m.u16((eax + 0x28) >>> 0)) & 0xffff) << 0); // 6e5242: mov ax, word ptr [eax + 0x28]
        fa = (eax & 0xffff); fb = 0xa; fk = 1; // 6e5246: cmp ax, 0xa
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e524a: movsx ecx, ax
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 546; continue; } // 6e524d: jg 0x6e525a
        { pc = 545; continue; }
      case 545: // 6e524f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e524f, R); }
        edx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e524f: mov edx, dword ptr [esp + 0x14]
        ecx = ((-ecx) | 0) | 0; // 6e5253: neg ecx
        eax = (((edx + ecx * 2) | 0)) | 0; // 6e5255: lea eax, [edx + ecx*2]
        { pc = 547; continue; } // 6e5258: jmp 0x6e5267
      case 546: // 6e525a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e525a, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e525a: mov eax, dword ptr [esp + 0x14]
        edx = -20; // 6e525e: mov edx, 0xffffffec
        edx = ((edx - ecx) | 0) | 0; // 6e5263: sub edx, ecx
        eax = ((eax + edx) | 0) | 0; // 6e5265: add eax, edx
        { pc = 547; continue; }
      case 547: // 6e5267
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5267, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e5267: mov dword ptr [esp + 0x14], eax
        { pc = 548; continue; }
      case 548: // 6e526b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e526b, R); }
        ebx = (ebx & -256) | (((m.u8((esp + 0x68 /*arg1*/) >>> 0)) & 0xff) << 0); // 6e526b: mov bl, byte ptr [esp + 0x68]
        { pc = 549; continue; }
      case 549: // 6e526f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e526f, R); }
        fr = (m.s32((esp + 0x74 /*arg4*/) >>> 0) & 0x200000) | 0; fk = 10; // 6e526f: test dword ptr [esp + 0x74], 0x200000
        if (fr === 0) { pc = 557; continue; } // 6e5277: je 0x6e52ca
        { pc = 550; continue; }
      case 550: // 6e5279
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5279, R); }
        edi = (((m.u16((esp + 0x3c /*loc24*/) >>> 0)) << 16 >> 16)) | 0; // 6e5279: movsx edi, word ptr [esp + 0x3c]
        fa = edi; fb = 0x63; fk = 2; // 6e527e: cmp edi, 0x63
        m.w32((esp + 0x98 /*arg13*/) >>> 0, edi); // 6e5281: mov dword ptr [esp + 0x98], edi
        if (fa < fb) { pc = 555; continue; } // 6e5288: jl 0x6e52b9
        { pc = 551; continue; }
      case 551: // 6e528a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e528a, R); }
        fa = m.u8((esi + 0x3c) >>> 0); fb = 0xe; fk = 0; // 6e528a: cmp byte ptr [esi + 0x3c], 0xe
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 555; continue; } // 6e528e: jle 0x6e52b9
        { pc = 552; continue; }
      case 552: // 6e5290
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5290, R); }
        fa = m.u8((esi + 0x2d) >>> 0); fb = 0x8; fk = 0; // 6e5290: cmp byte ptr [esi + 0x2d], 8
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 555; continue; } // 6e5294: jge 0x6e52b9
        { pc = 553; continue; }
      case 553: // 6e5296
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5296, R); }
        eax = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5296: mov eax, dword ptr [esp + 0x64]
        ecx = m.s32((eax) >>> 0); // 6e529a: mov ecx, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e529c: push ecx
        ecx = m.s32(0xb63d28); // 6e529d: mov ecx, dword ptr [0xb63d28]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e52a3: call 0x62c3d0
        fa = (eax & 0xffff); fb = 0x1f4; fk = 1; // 6e52a8: cmp ax, 0x1f4
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 555; continue; } // 6e52ac: jge 0x6e52b9
        { pc = 554; continue; }
      case 554: // 6e52ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52ae, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e52ae: mov eax, dword ptr [esp + 0x14]
        eax = ((eax - 0xc8) | 0) | 0; // 6e52b2: sub eax, 0xc8
        { pc = 556; continue; } // 6e52b7: jmp 0x6e52c6
      case 555: // 6e52b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52b9, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e52b9: mov eax, dword ptr [esp + 0x14]
        edx = 0x64; // 6e52bd: mov edx, 0x64
        edx = ((edx - edi) | 0) | 0; // 6e52c2: sub edx, edi
        eax = ((eax + edx) | 0) | 0; // 6e52c4: add eax, edx
        { pc = 556; continue; }
      case 556: // 6e52c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52c6, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e52c6: mov dword ptr [esp + 0x14], eax
        { pc = 557; continue; }
      case 557: // 6e52ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52ca, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e52ca: mov eax, dword ptr [esp + 0x74]
        fr = (((eax >>> 8) & 0xff) & 0x10) & 0xff; fk = 8; // 6e52ce: test ah, 0x10
        if (fr === 0) { pc = 617; break out; } // 6e52d1: je 0x6e5ae8
        { pc = 558; continue; }
      case 558: // 6e52d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52d7, R); }
        eax = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e52d7: mov eax, dword ptr [esp + 0x20]
        fr = (eax & eax) | 0; fk = 10; // 6e52db: test eax, eax
        if (fr === 0) { pc = 617; break out; } // 6e52dd: je 0x6e5ae8
        { pc = 559; continue; }
      case 559: // 6e52e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52e3, R); }
        eax = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e52e3: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 6e52e7: test eax, eax
        if (fr === 0) { pc = 617; break out; } // 6e52e9: je 0x6e5ae8
        { pc = 560; continue; }
      case 560: // 6e52ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52ef, R); }
        fa = m.s32((esp + 0x18 /*loc48*/) >>> 0); fb = 0x64; fk = 2; // 6e52ef: cmp dword ptr [esp + 0x18], 0x64
        if (fa < fb) { pc = 617; break out; } // 6e52f4: jl 0x6e5ae8
        { pc = 561; continue; }
      case 561: // 6e52fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e52fa, R); }
        ebp = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e52fa: mov ebp, dword ptr [esp + 0x20]
        fa = (ebx & 0xff); fb = 0x17; fk = 0; // 6e52fe: cmp bl, 0x17
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 563; continue; } // 6e5301: jg 0x6e5327
        { pc = 562; continue; }
      case 562: // 6e5303
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5303, R); }
        eax = (((m.u8((ebp + 0x22) >>> 0)) << 24 >> 24)) | 0; // 6e5303: movsx eax, byte ptr [ebp + 0x22]
        eax = ((eax - 0xa) | 0) | 0; // 6e5307: sub eax, 0xa
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e530a: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5311: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e5318: fmul qword ptr [0x96a670]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e531e: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + eax) | 0); // 6e5323: add dword ptr [esp + 0x14], eax
        { pc = 563; continue; }
      case 563: // 6e5327
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5327, R); }
        edi = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e5327: mov edi, dword ptr [esp + 0x78]
        ebx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e532b: mov ebx, dword ptr [esp + 0x64]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e532f: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e5330: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d30, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5331: call 0x547d30
        esp = ((esp + 0x8) | 0) | 0; // 6e5336: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 6e5339: test eax, eax
        if (fr === 0) { pc = 566; continue; } // 6e533b: je 0x6e537c
        { pc = 564; continue; }
      case 564: // 6e533d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e533d, R); }
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e533d: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx + -10) | 0) | 0; // 6e5341: add ecx, -0xa
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e5344: mov dword ptr [esp + 0x90], ecx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e534b: fild dword ptr [esp + 0x90]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e5352: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e5356: fmul qword ptr [0x969040]
        R.m.wf64(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6e535c: fstp qword ptr [esp + 0x88]
        R.fcom(R.st[0], R.f64(((esp + 0x88) | 0))); // 6e5363: fcom qword ptr [esp + 0x88]
        eax = (eax & -65536) | R.sw(); // 6e536a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e536c: test ah, 1
        if (fr !== 0) { pc = 569; continue; } // 6e536f: jne 0x6e53c7
        { pc = 565; continue; }
      case 565: // 6e5371
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5371, R); }
        R.fpop(); // 6e5371: fstp st(0)
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e5373: fld qword ptr [esp + 0x88]
        { pc = 569; continue; } // 6e537a: jmp 0x6e53c7
      case 566: // 6e537c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e537c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e537c: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e537d: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d60, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e537e: call 0x547d60
        esp = ((esp + 0x8) | 0) | 0; // 6e5383: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 6e5386: test eax, eax
        if (fr === 0) { pc = 570; continue; } // 6e5388: je 0x6e53d0
        { pc = 567; continue; }
      case 567: // 6e538a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e538a, R); }
        edx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e538a: mov edx, dword ptr [esp + 0x14]
        edx = ((edx + 0xa) | 0) | 0; // 6e538e: add edx, 0xa
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e5391: mov dword ptr [esp + 0x90], edx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5398: fild dword ptr [esp + 0x90]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e539f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 6e53a3: fmul qword ptr [0x9689c0]
        R.m.wf64(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6e53a9: fstp qword ptr [esp + 0x88]
        R.fcom(R.st[0], R.f64(((esp + 0x88) | 0))); // 6e53b0: fcom qword ptr [esp + 0x88]
        eax = (eax & -65536) | R.sw(); // 6e53b7: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e53b9: test ah, 0x41
        if (fr === 0) { pc = 569; continue; } // 6e53bc: je 0x6e53c7
        { pc = 568; continue; }
      case 568: // 6e53be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e53be, R); }
        R.fpop(); // 6e53be: fstp st(0)
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e53c0: fld qword ptr [esp + 0x88]
        { pc = 569; continue; }
      case 569: // 6e53c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e53c7, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e53c7: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e53cc: mov dword ptr [esp + 0x14], eax
        { pc = 570; continue; }
      case 570: // 6e53d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e53d0, R); }
        edi = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e53d0: mov edi, dword ptr [esp + 0x80]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e53d7: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e53d8: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547840, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e53d9: call 0x547840
        esp = ((esp + 0x8) | 0) | 0; // 6e53de: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 6e53e1: test eax, eax
        if (fr === 0) { pc = 572; continue; } // 6e53e3: je 0x6e53ee
        { pc = 571; continue; }
      case 571: // 6e53e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e53e5, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e53e5: mov eax, dword ptr [esp + 0x14]
        eax = ((eax - 0x32) | 0) | 0; // 6e53e9: sub eax, 0x32
        { pc = 576; continue; } // 6e53ec: jmp 0x6e543e
      case 572: // 6e53ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e53ee, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e53ee: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e53ef: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547810, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e53f0: call 0x547810
        esp = ((esp + 0x8) | 0) | 0; // 6e53f5: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 6e53f8: test eax, eax
        if (fr === 0) { pc = 577; continue; } // 6e53fa: je 0x6e5442
        { pc = 573; continue; }
      case 573: // 6e53fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e53fc, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e53fc: fild dword ptr [esp + 0x14]
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5400: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + 0x14) | 0) | 0; // 6e5404: add eax, 0x14
        R.st[0] = R.st[0] * 1.25; // 6e5407: fmul qword ptr [0x968928]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e540d: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5414: fild dword ptr [esp + 0x90]
        R.m.wf64(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6e541b: fstp qword ptr [esp + 0x88]
        R.fcom(R.st[0], R.f64(((esp + 0x88) | 0))); // 6e5422: fcom qword ptr [esp + 0x88]
        eax = (eax & -65536) | R.sw(); // 6e5429: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e542b: test ah, 0x41
        if (fr === 0) { pc = 575; continue; } // 6e542e: je 0x6e5439
        { pc = 574; continue; }
      case 574: // 6e5430
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5430, R); }
        R.fpop(); // 6e5430: fstp st(0)
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e5432: fld qword ptr [esp + 0x88]
        { pc = 575; continue; }
      case 575: // 6e5439
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5439, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5439: call 0x945640
        { pc = 576; continue; }
      case 576: // 6e543e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e543e, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e543e: mov dword ptr [esp + 0x14], eax
        { pc = 577; continue; }
      case 577: // 6e5442
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5442, R); }
        eax = (((m.u8((esi + 0x44) >>> 0)) << 24 >> 24)) | 0; // 6e5442: movsx eax, byte ptr [esi + 0x44]
        edi = (((m.u8((ebp + 0x14) >>> 0)) << 24 >> 24)) | 0; // 6e5446: movsx edi, byte ptr [ebp + 0x14]
        m.w32((esp + 0x80 /*arg7*/) >>> 0, eax); // 6e544a: mov dword ptr [esp + 0x80], eax
        eax = ((eax + -10) | 0) | 0; // 6e5451: add eax, -0xa
        ecx = edi; // 6e5454: mov ecx, edi
        m.w32((esp + 0x84 /*arg8*/) >>> 0, eax); // 6e5456: mov dword ptr [esp + 0x84], eax
        ecx = (Math.imul(eax, ecx)) | 0; // 6e545d: imul ecx, eax
        eax = 0x55555556; // 6e5460: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5465: imul ecx
        ecx = edx; // 6e5467: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e5469: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e546c: add edx, ecx
        fa = edx; fb = 0xa; fk = 2; // 6e546e: cmp edx, 0xa
        ecx = edx; // 6e5471: mov ecx, edx
        if (fa < fb) { pc = 579; continue; } // 6e5473: jl 0x6e547a
        { pc = 578; continue; }
      case 578: // 6e5475
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5475, R); }
        ecx = 0xa; // 6e5475: mov ecx, 0xa
        { pc = 579; continue; }
      case 579: // 6e547a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e547a, R); }
        edx = (((m.u8((ebx + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 6e547a: movsx edx, byte ptr [ebx + 0x5b]
        edx = ((edx - 0xa) | 0) | 0; // 6e547e: sub edx, 0xa
        eax = 0x55555556; // 6e5481: mov eax, 0x55555556
        edx = (Math.imul(edi, edx)) | 0; // 6e5486: imul edx, edi
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5489: imul edx
        eax = edx; // 6e548b: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e548d: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e5490: add edx, eax
        fa = edx; fb = 0xa; fk = 2; // 6e5492: cmp edx, 0xa
        if (fa < fb) { pc = 581; continue; } // 6e5495: jl 0x6e549c
        { pc = 580; continue; }
      case 580: // 6e5497
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5497, R); }
        edx = 0xa; // 6e5497: mov edx, 0xa
        { pc = 581; continue; }
      case 581: // 6e549c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e549c, R); }
        eax = m.s32((esp + 0x2c /*loc34*/) >>> 0); // 6e549c: mov eax, dword ptr [esp + 0x2c]
        ecx = ((ecx + edx) | 0) | 0; // 6e54a0: add ecx, edx
        edx = (((m.u8((ebx + 0x59) >>> 0)) << 24 >> 24)) | 0; // 6e54a2: movsx edx, byte ptr [ebx + 0x59]
        eax = (((m.u8((eax + 0x59) >>> 0)) << 24 >> 24)) | 0; // 6e54a6: movsx eax, byte ptr [eax + 0x59]
        edx = ((edx - 0xa) | 0) | 0; // 6e54aa: sub edx, 0xa
        edx = (Math.imul(eax, edx)) | 0; // 6e54ad: imul edx, eax
        eax = 0x55555556; // 6e54b0: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e54b5: imul edx
        eax = edx; // 6e54b7: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e54b9: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e54bc: add edx, eax
        fa = edx; fb = 0xa; fk = 2; // 6e54be: cmp edx, 0xa
        if (fa < fb) { pc = 583; continue; } // 6e54c1: jl 0x6e54c8
        { pc = 582; continue; }
      case 582: // 6e54c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54c3, R); }
        edx = 0xa; // 6e54c3: mov edx, 0xa
        { pc = 583; continue; }
      case 583: // 6e54c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54c8, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x70 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e54c8: mov al, byte ptr [esp + 0x70]
        ecx = ((ecx + edx) | 0) | 0; // 6e54cc: add ecx, edx
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 6e54ce: test al, 1
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e54d0: mov dword ptr [esp + 0x90], ecx
        if (fr !== 0) { pc = 608; break out; } // 6e54d7: jne 0x6e5a6a
        { pc = 584; continue; }
      case 584: // 6e54dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54dd, R); }
        eax = m.s32((esp + 0x70 /*arg3*/) >>> 0); // 6e54dd: mov eax, dword ptr [esp + 0x70]
        fr = ((eax & 0xff) & 0x80) & 0xff; fk = 8; // 6e54e1: test al, 0x80
        if (fr !== 0) { pc = 587; continue; } // 6e54e3: jne 0x6e54f6
        { pc = 585; continue; }
      case 585: // 6e54e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54e5, R); }
        eax = (eax & 0x800) | 0; // 6e54e5: and eax, 0x800
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 6e54ea: test ax, ax
        if (fr !== 0) { pc = 587; continue; } // 6e54ed: jne 0x6e54f6
        { pc = 586; continue; }
      case 586: // 6e54ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54ef, R); }
        ebx = 0x1; // 6e54ef: mov ebx, 1
        { pc = 588; continue; } // 6e54f4: jmp 0x6e54f8
      case 587: // 6e54f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54f6, R); }
        ebx = 0; // 6e54f6: xor ebx, ebx
        { pc = 588; continue; }
      case 588: // 6e54f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e54f8, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x70 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e54f8: mov al, byte ptr [esp + 0x70]
        fr = ((eax & 0xff) & 0x6) & 0xff; fk = 8; // 6e54fc: test al, 6
        if (fr !== 0) { pc = 604; break out; } // 6e54fe: jne 0x6e598a
        { pc = 589; continue; }
      case 589: // 6e5504
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5504, R); }
        fr = ((eax & 0xff) & 0x8) & 0xff; fk = 8; // 6e5504: test al, 8
        if (fr === 0) { pc = 592; continue; } // 6e5506: je 0x6e55fa
        { pc = 590; continue; }
      case 590: // 6e550c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e550c, R); }
        edx = (((m.u8((ebp + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e550c: movsx edx, byte ptr [ebp + 0x1a]
        eax = (((m.u8((esi + 0x32) >>> 0)) << 24 >> 24)) | 0; // 6e5510: movsx eax, byte ptr [esi + 0x32]
        edx = (Math.imul(eax, edx)) | 0; // 6e5514: imul edx, eax
        eax = 0x66666667; // 6e5517: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e551c: imul edx
        eax = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e551e: movsx eax, byte ptr [esi + 0x28]
        edi = edx; // 6e5522: mov edi, edx
        eax = ((eax - 0xa) | 0) | 0; // 6e5524: sub eax, 0xa
        edi = (edi >> 4) | 0; // 6e5527: sar edi, 4
        edx = edi; // 6e552a: mov edx, edi
        edx = ((edx >>> 31) | 0) | 0; // 6e552c: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e552f: add edi, edx
        edx = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e5531: movsx edx, byte ptr [ebp + 0xe]
        eax = (Math.imul(edx, eax)) | 0; // 6e5535: imul eax, edx
        edx = eax >> 31; // 6e5538: cdq
        edx = (edx & 0x7) | 0; // 6e5539: and edx, 7
        eax = ((eax + edx) | 0) | 0; // 6e553c: add eax, edx
        edx = (((m.u8((esi + 0x26) >>> 0)) << 24 >> 24)) | 0; // 6e553e: movsx edx, byte ptr [esi + 0x26]
        eax = (eax >> 3) | 0; // 6e5542: sar eax, 3
        edi = ((edi + eax) | 0) | 0; // 6e5545: add edi, eax
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e5547: movsx eax, byte ptr [ebp + 0xe]
        edx = (Math.imul(eax, edx)) | 0; // 6e554b: imul edx, eax
        eax = 0x64d319ff; // 6e554e: mov eax, 0x64d319ff
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5553: imul edx
        edx = (edx >> 7) | 0; // 6e5555: sar edx, 7
        eax = edx; // 6e5558: mov eax, edx
        edx = ((edx + edi) | 0) | 0; // 6e555a: add edx, edi
        eax = ((eax >>> 31) | 0) | 0; // 6e555c: shr eax, 0x1f
        eax = ((eax + edx) | 0) | 0; // 6e555f: add eax, edx
        edx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e5561: movsx edx, byte ptr [esi + 0x43]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5565: mov dword ptr [esp + 0x90], eax
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e556c: movsx eax, byte ptr [ebp + 0xe]
        edx = (Math.imul(eax, edx)) | 0; // 6e5570: imul edx, eax
        eax = 0x1b4e81b5; // 6e5573: mov eax, 0x1b4e81b5
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5578: imul edx
        eax = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e557a: mov eax, dword ptr [esp + 0x90]
        edx = (edx >> 4) | 0; // 6e5581: sar edx, 4
        edi = edx; // 6e5584: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e5586: add edx, eax
        edi = ((edi >>> 31) | 0) | 0; // 6e5588: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e558b: add edi, edx
        eax = 0x2aaaaaab; // 6e558d: mov eax, 0x2aaaaaab
        edx = (((m.u8((ebp + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 6e5592: movsx edx, byte ptr [ebp + 0x1f]
        edx = (Math.imul(m.s32((esp + 0x84 /*arg8*/) >>> 0), edx)) | 0; // 6e5596: imul edx, dword ptr [esp + 0x84]
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e559e: imul edx
        ebp = edx; // 6e55a0: mov ebp, edx
        edx = ((edx + edi) | 0) | 0; // 6e55a2: add edx, edi
        edi = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e55a4: movsx edi, byte ptr [esi + 0x27]
        ebp = ((ebp >>> 31) | 0) | 0; // 6e55a8: shr ebp, 0x1f
        eax = -2004318071; // 6e55ab: mov eax, 0x88888889
        ebp = ((ebp + edx) | 0) | 0; // 6e55b0: add ebp, edx
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e55b2: imul edi
        edx = ((edx + edi) | 0) | 0; // 6e55b4: add edx, edi
        edx = (edx >> 3) | 0; // 6e55b6: sar edx, 3
        eax = edx; // 6e55b9: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e55bb: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e55be: add edx, eax
        edx = ((edx + ecx) | 0) | 0; // 6e55c0: add edx, ecx
        fr = (ebx & ebx) | 0; fk = 10; // 6e55c2: test ebx, ebx
        ecx = (((edx + ebp + -0xa) | 0)) | 0; // 6e55c4: lea ecx, [edx + ebp - 0xa]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e55c8: mov dword ptr [esp + 0x90], ecx
        if (fr === 0) { pc = 608; break out; } // 6e55cf: je 0x6e5a6a
        { pc = 591; continue; }
      case 591: // 6e55d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e55d5, R); }
        edi = (((m.u8((esi + 0x3e) >>> 0)) << 24 >> 24)) | 0; // 6e55d5: movsx edi, byte ptr [esi + 0x3e]
        eax = -2004318071; // 6e55d9: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e55de: imul edi
        edx = ((edx + edi) | 0) | 0; // 6e55e0: add edx, edi
        edx = (edx >> 3) | 0; // 6e55e2: sar edx, 3
        eax = edx; // 6e55e5: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e55e7: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e55ea: add edx, eax
        eax = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e55ec: mov eax, dword ptr [esp + 0x80]
        edx = ((edx + eax) | 0) | 0; // 6e55f3: add edx, eax
        { pc = 606; break out; } // 6e55f5: jmp 0x6e5a5f
      case 592: // 6e55fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e55fa, R); }
        fr = ((eax & 0xff) & 0x10) & 0xff; fk = 8; // 6e55fa: test al, 0x10
        if (fr === 0) { pc = 595; continue; } // 6e55fc: je 0x6e570f
        { pc = 593; continue; }
      case 593: // 6e5602
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5602, R); }
        edx = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e5602: mov edx, dword ptr [esp + 0x20]
        eax = (((m.u8((esi + 0x32) >>> 0)) << 24 >> 24)) | 0; // 6e5606: movsx eax, byte ptr [esi + 0x32]
        ebp = (((m.u8((edx + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e560a: movsx ebp, byte ptr [edx + 0x1a]
        ebp = (Math.imul(eax, ebp)) | 0; // 6e560e: imul ebp, eax
        eax = -2004318071; // 6e5611: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(ebp); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5616: imul ebp
        edi = edx; // 6e5618: mov edi, edx
        eax = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e561a: mov eax, dword ptr [esp + 0x20]
        edi = ((edi + ebp) | 0) | 0; // 6e561e: add edi, ebp
        edi = (edi >> 5) | 0; // 6e5620: sar edi, 5
        ebp = (((m.u8((eax + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e5623: movsx ebp, byte ptr [eax + 0xe]
        edx = edi; // 6e5627: mov edx, edi
        eax = 0x66666667; // 6e5629: mov eax, 0x66666667
        edx = ((edx >>> 31) | 0) | 0; // 6e562e: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e5631: add edi, edx
        edx = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e5633: movsx edx, byte ptr [esi + 0x28]
        edx = ((edx - 0xa) | 0) | 0; // 6e5637: sub edx, 0xa
        edx = (Math.imul(ebp, edx)) | 0; // 6e563a: imul edx, ebp
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e563d: imul edx
        edx = (edx >> 1) | 0; // 6e563f: sar edx, 1
        eax = edx; // 6e5641: mov eax, edx
        edx = ((edx + edi) | 0) | 0; // 6e5643: add edx, edi
        eax = ((eax >>> 31) | 0) | 0; // 6e5645: shr eax, 0x1f
        eax = ((eax + edx) | 0) | 0; // 6e5648: add eax, edx
        edx = (((m.u8((esi + 0x26) >>> 0)) << 24 >> 24)) | 0; // 6e564a: movsx edx, byte ptr [esi + 0x26]
        edx = (Math.imul(ebp, edx)) | 0; // 6e564e: imul edx, ebp
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5651: mov dword ptr [esp + 0x90], eax
        eax = 0x1b4e81b5; // 6e5658: mov eax, 0x1b4e81b5
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e565d: imul edx
        eax = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e565f: mov eax, dword ptr [esp + 0x90]
        edx = (edx >> 4) | 0; // 6e5666: sar edx, 4
        edi = edx; // 6e5669: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e566b: add edx, eax
        edi = ((edi >>> 31) | 0) | 0; // 6e566d: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e5670: add edi, edx
        eax = 0x51eb851f; // 6e5672: mov eax, 0x51eb851f
        edx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e5677: movsx edx, byte ptr [esi + 0x43]
        edx = (Math.imul(ebp, edx)) | 0; // 6e567b: imul edx, ebp
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e567e: imul edx
        edx = (edx >> 5) | 0; // 6e5680: sar edx, 5
        ebp = edx; // 6e5683: mov ebp, edx
        edx = ((edx + edi) | 0) | 0; // 6e5685: add edx, edi
        ebp = ((ebp >>> 31) | 0) | 0; // 6e5687: shr ebp, 0x1f
        ebp = ((ebp + edx) | 0) | 0; // 6e568a: add ebp, edx
        edx = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e568c: mov edx, dword ptr [esp + 0x20]
        eax = 0x2aaaaaab; // 6e5690: mov eax, 0x2aaaaaab
        edx = (((m.u8((edx + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 6e5695: movsx edx, byte ptr [edx + 0x1f]
        edx = (Math.imul(m.s32((esp + 0x84 /*arg8*/) >>> 0), edx)) | 0; // 6e5699: imul edx, dword ptr [esp + 0x84]
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e56a1: imul edx
        edi = edx; // 6e56a3: mov edi, edx
        edx = ((edx + ebp) | 0) | 0; // 6e56a5: add edx, ebp
        edi = ((edi >>> 31) | 0) | 0; // 6e56a7: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e56aa: add edi, edx
        eax = 0x66666667; // 6e56ac: mov eax, 0x66666667
        edx = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e56b1: movsx edx, byte ptr [esi + 0x27]
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e56b5: imul edx
        edx = (edx >> 2) | 0; // 6e56b7: sar edx, 2
        eax = edx; // 6e56ba: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e56bc: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e56bf: add edx, eax
        edx = ((edx + ecx) | 0) | 0; // 6e56c1: add edx, ecx
        fr = (ebx & ebx) | 0; fk = 10; // 6e56c3: test ebx, ebx
        ecx = (((edx + edi + -0xa) | 0)) | 0; // 6e56c5: lea ecx, [edx + edi - 0xa]
        if (fr === 0) { pc = 597; break out; } // 6e56c9: je 0x6e57ba
        { pc = 594; continue; }
      case 594: // 6e56cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e56cf, R); }
        ebx = (((m.u8((esi + 0x3e) >>> 0)) << 24 >> 24)) | 0; // 6e56cf: movsx ebx, byte ptr [esi + 0x3e]
        eax = -2004318071; // 6e56d3: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(ebx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e56d8: imul ebx
        edi = edx; // 6e56da: mov edi, edx
        eax = -2004318071; // 6e56dc: mov eax, 0x88888889
        edi = ((edi + ebx) | 0) | 0; // 6e56e1: add edi, ebx
        ebx = (((m.u8((esi + 0x37) >>> 0)) << 24 >> 24)) | 0; // 6e56e3: movsx ebx, byte ptr [esi + 0x37]
        edi = (edi >> 3) | 0; // 6e56e7: sar edi, 3
        edx = edi; // 6e56ea: mov edx, edi
        edx = ((edx >>> 31) | 0) | 0; // 6e56ec: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e56ef: add edi, edx
        { const p = BigInt(eax) * BigInt(ebx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e56f1: imul ebx
        edx = ((edx + ebx) | 0) | 0; // 6e56f3: add edx, ebx
        edx = (edx >> 3) | 0; // 6e56f5: sar edx, 3
        eax = edx; // 6e56f8: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e56fa: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e56fd: add edx, eax
        eax = m.s32((esp + 0x80 /*arg7*/) >>> 0); // 6e56ff: mov eax, dword ptr [esp + 0x80]
        eax = ((eax + edi) | 0) | 0; // 6e5706: add eax, edi
        edx = ((edx + eax) | 0) | 0; // 6e5708: add edx, eax
        { pc = 606; break out; } // 6e570a: jmp 0x6e5a5f
      case 595: // 6e570f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e570f, R); }
        fr = ((eax & 0xff) & 0x20) & 0xff; fk = 8; // 6e570f: test al, 0x20
        if (fr === 0) { pc = 599; break out; } // 6e5711: je 0x6e57fe
        { pc = 596; break out; }
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_6(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 596: // 6e5717
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5717, R); }
        eax = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e5717: mov eax, dword ptr [esp + 0x20]
        ebp = (((m.u8((eax + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e571b: movsx ebp, byte ptr [eax + 0xe]
        edx = (((m.u8((eax + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e571f: movsx edx, byte ptr [eax + 0x1a]
        eax = (((m.u8((esi + 0x32) >>> 0)) << 24 >> 24)) | 0; // 6e5723: movsx eax, byte ptr [esi + 0x32]
        edx = (Math.imul(eax, edx)) | 0; // 6e5727: imul edx, eax
        eax = 0x1b4e81b5; // 6e572a: mov eax, 0x1b4e81b5
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e572f: imul edx
        eax = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e5731: movsx eax, byte ptr [esi + 0x28]
        eax = ((eax - 0xa) | 0) | 0; // 6e5735: sub eax, 0xa
        edi = edx; // 6e5738: mov edi, edx
        eax = (Math.imul(ebp, eax)) | 0; // 6e573a: imul eax, ebp
        edi = (edi >> 4) | 0; // 6e573d: sar edi, 4
        edx = edi; // 6e5740: mov edx, edi
        edx = ((edx >>> 31) | 0) | 0; // 6e5742: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e5745: add edi, edx
        edx = eax >> 31; // 6e5747: cdq
        edx = (edx & 0x3) | 0; // 6e5748: and edx, 3
        eax = ((eax + edx) | 0) | 0; // 6e574b: add eax, edx
        edx = (((m.u8((esi + 0x26) >>> 0)) << 24 >> 24)) | 0; // 6e574d: movsx edx, byte ptr [esi + 0x26]
        edx = (Math.imul(ebp, edx)) | 0; // 6e5751: imul edx, ebp
        eax = (eax >> 2) | 0; // 6e5754: sar eax, 2
        edi = ((edi + eax) | 0) | 0; // 6e5757: add edi, eax
        eax = 0x1b4e81b5; // 6e5759: mov eax, 0x1b4e81b5
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e575e: imul edx
        edx = (edx >> 4) | 0; // 6e5760: sar edx, 4
        eax = edx; // 6e5763: mov eax, edx
        edx = ((edx + edi) | 0) | 0; // 6e5765: add edx, edi
        eax = ((eax >>> 31) | 0) | 0; // 6e5767: shr eax, 0x1f
        eax = ((eax + edx) | 0) | 0; // 6e576a: add eax, edx
        edx = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e576c: mov edx, dword ptr [esp + 0x20]
        edi = eax; // 6e5770: mov edi, eax
        eax = (((m.u8((edx + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 6e5772: movsx eax, byte ptr [edx + 0x1f]
        eax = (Math.imul(m.s32((esp + 0x84 /*arg8*/) >>> 0), eax)) | 0; // 6e5776: imul eax, dword ptr [esp + 0x84]
        edx = eax >> 31; // 6e577e: cdq
        edx = (edx & 0x7) | 0; // 6e577f: and edx, 7
        eax = ((eax + edx) | 0) | 0; // 6e5782: add eax, edx
        eax = (eax >> 3) | 0; // 6e5784: sar eax, 3
        edi = ((edi + eax) | 0) | 0; // 6e5787: add edi, eax
        eax = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e5789: movsx eax, byte ptr [esi + 0x43]
        ebp = (Math.imul(eax, ebp)) | 0; // 6e578d: imul ebp, eax
        eax = 0x1b4e81b5; // 6e5790: mov eax, 0x1b4e81b5
        { const p = BigInt(eax) * BigInt(ebp); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5795: imul ebp
        eax = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e5797: movsx eax, byte ptr [esi + 0x27]
        edx = (edx >> 3) | 0; // 6e579b: sar edx, 3
        ebp = edx; // 6e579e: mov ebp, edx
        edx = ((edx + edi) | 0) | 0; // 6e57a0: add edx, edi
        ebp = ((ebp >>> 31) | 0) | 0; // 6e57a2: shr ebp, 0x1f
        ebp = ((ebp + edx) | 0) | 0; // 6e57a5: add ebp, edx
        edx = eax >> 31; // 6e57a7: cdq
        edx = (edx & 0x7) | 0; // 6e57a8: and edx, 7
        eax = ((eax + edx) | 0) | 0; // 6e57ab: add eax, edx
        eax = (eax >> 3) | 0; // 6e57ad: sar eax, 3
        eax = ((eax + ecx) | 0) | 0; // 6e57b0: add eax, ecx
        fr = (ebx & ebx) | 0; fk = 10; // 6e57b2: test ebx, ebx
        ecx = (((eax + ebp + -0xa) | 0)) | 0; // 6e57b4: lea ecx, [eax + ebp - 0xa]
        if (fr !== 0) { pc = 598; continue; } // 6e57b8: jne 0x6e57d8
        { pc = 597; continue; }
      case 597: // 6e57ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e57ba, R); }
        edi = (((m.u8((esi + 0x23) >>> 0)) << 24 >> 24)) | 0; // 6e57ba: movsx edi, byte ptr [esi + 0x23]
        eax = -2004318071; // 6e57be: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e57c3: imul edi
        edx = ((edx + edi) | 0) | 0; // 6e57c5: add edx, edi
        edx = (edx >> 3) | 0; // 6e57c7: sar edx, 3
        eax = edx; // 6e57ca: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e57cc: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e57cf: add edx, eax
        ecx = ((ecx + edx) | 0) | 0; // 6e57d1: add ecx, edx
        { pc = 607; continue; } // 6e57d3: jmp 0x6e5a63
      case 598: // 6e57d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e57d8, R); }
        edi = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e57d8: movsx edi, byte ptr [esi + 0x43]
        eax = -2004318071; // 6e57dc: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e57e1: imul edi
        ebx = (((m.u8((esi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e57e3: movsx ebx, byte ptr [esi + 0x1a]
        edx = ((edx + edi) | 0) | 0; // 6e57e7: add edx, edi
        edx = (edx >> 3) | 0; // 6e57e9: sar edx, 3
        eax = edx; // 6e57ec: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e57ee: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e57f1: add edx, eax
        edx = ((edx + ecx) | 0) | 0; // 6e57f3: add edx, ecx
        ecx = (((edx + ebx + -0xf) | 0)) | 0; // 6e57f5: lea ecx, [edx + ebx - 0xf]
        { pc = 607; continue; } // 6e57f9: jmp 0x6e5a63
      case 599: // 6e57fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e57fe, R); }
        fr = ((eax & 0xff) & 0x40) & 0xff; fk = 8; // 6e57fe: test al, 0x40
        if (fr === 0) { pc = 608; continue; } // 6e5800: je 0x6e5a6a
        { pc = 600; continue; }
      case 600: // 6e5806
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5806, R); }
        edx = (((m.u8((esi + 0x26) >>> 0)) << 24 >> 24)) | 0; // 6e5806: movsx edx, byte ptr [esi + 0x26]
        eax = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e580a: mov eax, dword ptr [esp + 0x20]
        m.w32((esp + 0x80 /*arg7*/) >>> 0, edx); // 6e580e: mov dword ptr [esp + 0x80], edx
        ebp = (((m.u8((eax + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e5815: movsx ebp, byte ptr [eax + 0xe]
        edx = (((m.u8((eax + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e5819: movsx edx, byte ptr [eax + 0x1a]
        eax = (((m.u8((esi + 0x32) >>> 0)) << 24 >> 24)) | 0; // 6e581d: movsx eax, byte ptr [esi + 0x32]
        edx = (Math.imul(eax, edx)) | 0; // 6e5821: imul edx, eax
        eax = 0x51eb851f; // 6e5824: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5829: imul edx
        edi = edx; // 6e582b: mov edi, edx
        eax = 0x55555556; // 6e582d: mov eax, 0x55555556
        edi = (edi >> 7) | 0; // 6e5832: sar edi, 7
        edx = edi; // 6e5835: mov edx, edi
        edx = ((edx >>> 31) | 0) | 0; // 6e5837: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e583a: add edi, edx
        edx = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e583c: movsx edx, byte ptr [esi + 0x28]
        edx = ((edx - 0xa) | 0) | 0; // 6e5840: sub edx, 0xa
        edx = (Math.imul(ebp, edx)) | 0; // 6e5843: imul edx, ebp
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5846: imul edx
        eax = edx; // 6e5848: mov eax, edx
        edx = ((edx + edi) | 0) | 0; // 6e584a: add edx, edi
        eax = ((eax >>> 31) | 0) | 0; // 6e584c: shr eax, 0x1f
        eax = ((eax + edx) | 0) | 0; // 6e584f: add eax, edx
        edx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e5851: movsx edx, byte ptr [esi + 0x43]
        edx = (Math.imul(ebp, edx)) | 0; // 6e5855: imul edx, ebp
        ebp = (Math.imul(m.s32((esp + 0x80 /*arg7*/) >>> 0), ebp)) | 0; // 6e5858: imul ebp, dword ptr [esp + 0x80]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5860: mov dword ptr [esp + 0x90], eax
        eax = 0x51eb851f; // 6e5867: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e586c: imul edx
        eax = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e586e: mov eax, dword ptr [esp + 0x90]
        edx = (edx >> 6) | 0; // 6e5875: sar edx, 6
        edi = edx; // 6e5878: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e587a: add edx, eax
        edi = ((edi >>> 31) | 0) | 0; // 6e587c: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e587f: add edi, edx
        edx = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e5881: mov edx, dword ptr [esp + 0x20]
        eax = 0x66666667; // 6e5885: mov eax, 0x66666667
        edx = (((m.u8((edx + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 6e588a: movsx edx, byte ptr [edx + 0x1f]
        edx = (Math.imul(m.s32((esp + 0x84 /*arg8*/) >>> 0), edx)) | 0; // 6e588e: imul edx, dword ptr [esp + 0x84]
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5896: imul edx
        eax = edi; // 6e5898: mov eax, edi
        edx = (edx >> 2) | 0; // 6e589a: sar edx, 2
        edi = edx; // 6e589d: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e589f: add edx, eax
        edi = ((edi >>> 31) | 0) | 0; // 6e58a1: shr edi, 0x1f
        eax = 0x5d9f7391; // 6e58a4: mov eax, 0x5d9f7391
        edi = ((edi + edx) | 0) | 0; // 6e58a9: add edi, edx
        { const p = BigInt(eax) * BigInt(ebp); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e58ab: imul ebp
        edx = (edx >> 6) | 0; // 6e58ad: sar edx, 6
        ebp = edx; // 6e58b0: mov ebp, edx
        edx = ((edx + edi) | 0) | 0; // 6e58b2: add edx, edi
        ebp = ((ebp >>> 31) | 0) | 0; // 6e58b4: shr ebp, 0x1f
        ebp = ((ebp + edx) | 0) | 0; // 6e58b7: add ebp, edx
        eax = 0x66666667; // 6e58b9: mov eax, 0x66666667
        edx = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e58be: movsx edx, byte ptr [esi + 0x27]
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e58c2: imul edx
        edx = (edx >> 1) | 0; // 6e58c4: sar edx, 1
        eax = edx; // 6e58c6: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e58c8: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e58cb: add edx, eax
        edx = ((edx + ecx) | 0) | 0; // 6e58cd: add edx, ecx
        fr = (ebx & ebx) | 0; fk = 10; // 6e58cf: test ebx, ebx
        ecx = (((edx + ebp + -0xa) | 0)) | 0; // 6e58d1: lea ecx, [edx + ebp - 0xa]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e58d5: mov dword ptr [esp + 0x90], ecx
        if (fr === 0) { pc = 608; continue; } // 6e58dc: je 0x6e5a6a
        { pc = 601; continue; }
      case 601: // 6e58e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e58e2, R); }
        ebp = (((m.u8((esi + 0x33) >>> 0)) << 24 >> 24)) | 0; // 6e58e2: movsx ebp, byte ptr [esi + 0x33]
        eax = -2004318071; // 6e58e6: mov eax, 0x88888889
        { const p = BigInt(eax) * BigInt(ebp); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e58eb: imul ebp
        edi = edx; // 6e58ed: mov edi, edx
        eax = -2004318071; // 6e58ef: mov eax, 0x88888889
        edi = ((edi + ebp) | 0) | 0; // 6e58f4: add edi, ebp
        ebx = (((m.u8((esi + 0x36) >>> 0)) << 24 >> 24)) | 0; // 6e58f6: movsx ebx, byte ptr [esi + 0x36]
        edi = (edi >> 3) | 0; // 6e58fa: sar edi, 3
        edx = edi; // 6e58fd: mov edx, edi
        m.w32((esp + 0x84 /*arg8*/) >>> 0, ebx); // 6e58ff: mov dword ptr [esp + 0x84], ebx
        ebp = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e5906: movsx ebp, byte ptr [esi + 0x27]
        edx = ((edx >>> 31) | 0) | 0; // 6e590a: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e590d: add edi, edx
        edx = (((m.u8((esi + 0x40) >>> 0)) << 24 >> 24)) | 0; // 6e590f: movsx edx, byte ptr [esi + 0x40]
        edx = ((edx + ebx) | 0) | 0; // 6e5913: add edx, ebx
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e5915: mov dword ptr [esp + 0x90], edx
        { const p = BigInt(eax) * BigInt(ebp); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e591c: imul ebp
        edx = ((edx + ebp) | 0) | 0; // 6e591e: add edx, ebp
        edx = (edx >> 3) | 0; // 6e5920: sar edx, 3
        eax = edx; // 6e5923: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e5925: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e5928: add edx, eax
        eax = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e592a: mov eax, dword ptr [esp + 0x90]
        eax = ((eax + edi) | 0) | 0; // 6e5931: add eax, edi
        edx = ((edx + eax) | 0) | 0; // 6e5933: add edx, eax
        eax = (eax & -256) | (((m.u8((esi + 0x26) >>> 0)) & 0xff) << 0); // 6e5935: mov al, byte ptr [esi + 0x26]
        fa = (eax & 0xff); fb = 0x1e; fk = 0; // 6e5938: cmp al, 0x1e
        ecx = (((ecx + edx + -0x14) | 0)) | 0; // 6e593a: lea ecx, [ecx + edx - 0x14]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e593e: mov dword ptr [esp + 0x90], ecx
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 608; continue; } // 6e5945: jle 0x6e5a6a
        { pc = 602; continue; }
      case 602: // 6e594b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e594b, R); }
        fa = m.u8((esi + 0x36) >>> 0); fb = 0xf; fk = 0; // 6e594b: cmp byte ptr [esi + 0x36], 0xf
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 608; continue; } // 6e594f: jle 0x6e5a6a
        { pc = 603; continue; }
      case 603: // 6e5955
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5955, R); }
        eax = 0x55555556; // 6e5955: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(m.s32((esp + 0x80 /*arg7*/) >>> 0)); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e595a: imul dword ptr [esp + 0x80]
        edi = (((m.u8((esi + 0x1b) >>> 0)) << 24 >> 24)) | 0; // 6e5961: movsx edi, byte ptr [esi + 0x1b]
        eax = edx; // 6e5965: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e5967: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e596a: add edx, eax
        eax = 0x57619f1; // 6e596c: mov eax, 0x57619f1
        edi = (Math.imul(edx, edi)) | 0; // 6e5971: imul edi, edx
        edi = (Math.imul(ebx, edi)) | 0; // 6e5974: imul edi, ebx
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5977: imul edi
        edx = (edx >> 5) | 0; // 6e5979: sar edx, 5
        eax = edx; // 6e597c: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e597e: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e5981: add edx, eax
        ecx = ((ecx + edx) | 0) | 0; // 6e5983: add ecx, edx
        { pc = 607; continue; } // 6e5985: jmp 0x6e5a63
      case 604: // 6e598a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e598a, R); }
        edx = (((m.u8((ebp + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 6e598a: movsx edx, byte ptr [ebp + 0x1a]
        eax = (((m.u8((esi + 0x32) >>> 0)) << 24 >> 24)) | 0; // 6e598e: movsx eax, byte ptr [esi + 0x32]
        edx = (Math.imul(eax, edx)) | 0; // 6e5992: imul edx, eax
        eax = 0x66666667; // 6e5995: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e599a: imul edx
        edi = edx; // 6e599c: mov edi, edx
        edi = (edi >> 4) | 0; // 6e599e: sar edi, 4
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e59a1: movsx eax, byte ptr [ebp + 0xe]
        edx = edi; // 6e59a5: mov edx, edi
        edx = ((edx >>> 31) | 0) | 0; // 6e59a7: shr edx, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e59aa: add edi, edx
        edx = (((m.u8((esi + 0x28) >>> 0)) << 24 >> 24)) | 0; // 6e59ac: movsx edx, byte ptr [esi + 0x28]
        edx = ((edx - 0xa) | 0) | 0; // 6e59b0: sub edx, 0xa
        edx = (Math.imul(eax, edx)) | 0; // 6e59b3: imul edx, eax
        eax = 0x66666667; // 6e59b6: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e59bb: imul edx
        edx = (edx >> 2) | 0; // 6e59bd: sar edx, 2
        eax = edx; // 6e59c0: mov eax, edx
        edx = ((edx + edi) | 0) | 0; // 6e59c2: add edx, edi
        eax = ((eax >>> 31) | 0) | 0; // 6e59c4: shr eax, 0x1f
        eax = ((eax + edx) | 0) | 0; // 6e59c7: add eax, edx
        edx = (((m.u8((esi + 0x26) >>> 0)) << 24 >> 24)) | 0; // 6e59c9: movsx edx, byte ptr [esi + 0x26]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e59cd: mov dword ptr [esp + 0x90], eax
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e59d4: movsx eax, byte ptr [ebp + 0xe]
        edx = (Math.imul(eax, edx)) | 0; // 6e59d8: imul edx, eax
        eax = 0x10624dd3; // 6e59db: mov eax, 0x10624dd3
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e59e0: imul edx
        eax = m.s32((esp + 0x90 /*arg11*/) >>> 0); // 6e59e2: mov eax, dword ptr [esp + 0x90]
        edx = (edx >> 5) | 0; // 6e59e9: sar edx, 5
        edi = edx; // 6e59ec: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e59ee: add edx, eax
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e59f0: movsx eax, byte ptr [ebp + 0xe]
        edi = ((edi >>> 31) | 0) | 0; // 6e59f4: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e59f7: add edi, edx
        edx = (((m.u8((esi + 0x27) >>> 0)) << 24 >> 24)) | 0; // 6e59f9: movsx edx, byte ptr [esi + 0x27]
        edx = (Math.imul(eax, edx)) | 0; // 6e59fd: imul edx, eax
        eax = 0x5d9f7391; // 6e5a00: mov eax, 0x5d9f7391
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5a05: imul edx
        eax = edi; // 6e5a07: mov eax, edi
        edx = (edx >> 7) | 0; // 6e5a09: sar edx, 7
        edi = edx; // 6e5a0c: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e5a0e: add edx, eax
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 6e5a10: movsx eax, byte ptr [ebp + 0xe]
        edi = ((edi >>> 31) | 0) | 0; // 6e5a14: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e5a17: add edi, edx
        edx = (((m.u8((esi + 0x43) >>> 0)) << 24 >> 24)) | 0; // 6e5a19: movsx edx, byte ptr [esi + 0x43]
        edx = (Math.imul(eax, edx)) | 0; // 6e5a1d: imul edx, eax
        eax = 0x10624dd3; // 6e5a20: mov eax, 0x10624dd3
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5a25: imul edx
        eax = edi; // 6e5a27: mov eax, edi
        edx = (edx >> 4) | 0; // 6e5a29: sar edx, 4
        edi = edx; // 6e5a2c: mov edi, edx
        edx = ((edx + eax) | 0) | 0; // 6e5a2e: add edx, eax
        eax = (((m.u8((ebp + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 6e5a30: movsx eax, byte ptr [ebp + 0x1f]
        eax = (Math.imul(m.s32((esp + 0x84 /*arg8*/) >>> 0), eax)) | 0; // 6e5a34: imul eax, dword ptr [esp + 0x84]
        edi = ((edi >>> 31) | 0) | 0; // 6e5a3c: shr edi, 0x1f
        edi = ((edi + edx) | 0) | 0; // 6e5a3f: add edi, edx
        edx = eax >> 31; // 6e5a41: cdq
        edx = (edx & 0x7) | 0; // 6e5a42: and edx, 7
        eax = ((eax + edx) | 0) | 0; // 6e5a45: add eax, edx
        eax = (eax >> 3) | 0; // 6e5a47: sar eax, 3
        eax = ((eax + ecx) | 0) | 0; // 6e5a4a: add eax, ecx
        fr = (ebx & ebx) | 0; fk = 10; // 6e5a4c: test ebx, ebx
        ecx = (((eax + edi + -0xa) | 0)) | 0; // 6e5a4e: lea ecx, [eax + edi - 0xa]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e5a52: mov dword ptr [esp + 0x90], ecx
        if (fr === 0) { pc = 608; continue; } // 6e5a59: je 0x6e5a6a
        { pc = 605; continue; }
      case 605: // 6e5a5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5a5b, R); }
        edx = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e5a5b: movsx edx, byte ptr [esi + 0x2e]
        { pc = 606; continue; }
      case 606: // 6e5a5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5a5f, R); }
        ecx = (((ecx + edx + -0xf) | 0)) | 0; // 6e5a5f: lea ecx, [ecx + edx - 0xf]
        { pc = 607; continue; }
      case 607: // 6e5a63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5a63, R); }
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e5a63: mov dword ptr [esp + 0x90], ecx
        { pc = 608; continue; }
      case 608: // 6e5a6a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5a6a, R); }
        fr = (m.u8((esp + 0x24 /*loc3c*/) >>> 0) & 0x40) & 0xff; fk = 8; // 6e5a6a: test byte ptr [esp + 0x24], 0x40
        if (fr === 0) { pc = 611; continue; } // 6e5a6f: je 0x6e5aae
        { pc = 609; continue; }
      case 609: // 6e5a71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5a71, R); }
        fr = (m.u8((esp + 0x70 /*arg3*/) >>> 0) & 0x40) & 0xff; fk = 8; // 6e5a71: test byte ptr [esp + 0x70], 0x40
        if (fr === 0) { pc = 611; continue; } // 6e5a76: je 0x6e5aae
        { pc = 610; continue; }
      case 610: // 6e5a78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5a78, R); }
        edx = (((m.u8((esi + 0x36) >>> 0)) << 24 >> 24)) | 0; // 6e5a78: movsx edx, byte ptr [esi + 0x36]
        eax = (((m.u8((esi + 0x2e) >>> 0)) << 24 >> 24)) | 0; // 6e5a7c: movsx eax, byte ptr [esi + 0x2e]
        edx = (Math.imul(eax, edx)) | 0; // 6e5a80: imul edx, eax
        eax = m.s32((esp + 0x20 /*loc40*/) >>> 0); // 6e5a83: mov eax, dword ptr [esp + 0x20]
        edx = ((edx - 0xc8) | 0) | 0; // 6e5a87: sub edx, 0xc8
        eax = (((m.u8((eax + 0x13) >>> 0)) << 24 >> 24)) | 0; // 6e5a8d: movsx eax, byte ptr [eax + 0x13]
        edx = (Math.imul(eax, edx)) | 0; // 6e5a91: imul edx, eax
        eax = 0x10624dd3; // 6e5a94: mov eax, 0x10624dd3
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e5a99: imul edx
        edx = (edx >> 5) | 0; // 6e5a9b: sar edx, 5
        eax = edx; // 6e5a9e: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e5aa0: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e5aa3: add edx, eax
        ecx = ((ecx + edx) | 0) | 0; // 6e5aa5: add ecx, edx
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e5aa7: mov dword ptr [esp + 0x90], ecx
        { pc = 611; continue; }
      case 611: // 6e5aae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5aae, R); }
        fr = (ecx & ecx) | 0; fk = 10; // 6e5aae: test ecx, ecx
        if (fr === 0) { pc = 617; continue; } // 6e5ab0: je 0x6e5ae8
        { pc = 612; continue; }
      case 612: // 6e5ab2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ab2, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e5ab2: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.00375; // 6e5ab6: fmul qword ptr [0x96d580]
        R.st[0] = 1.0 - R.st[0]; // 6e5abc: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x90) | 0) >>> 0); // 6e5ac2: fimul dword ptr [esp + 0x90]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5ac9: call 0x945640
        fa = eax; fb = -80; fk = 2; // 6e5ace: cmp eax, -0x50
        if (fa >= fb) { pc = 614; continue; } // 6e5ad1: jge 0x6e5ada
        { pc = 613; continue; }
      case 613: // 6e5ad3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ad3, R); }
        eax = -80; // 6e5ad3: mov eax, 0xffffffb0
        { pc = 616; continue; } // 6e5ad8: jmp 0x6e5ae4
      case 614: // 6e5ada
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ada, R); }
        fa = eax; fb = 0x50; fk = 2; // 6e5ada: cmp eax, 0x50
        if (fa <= fb) { pc = 616; continue; } // 6e5add: jle 0x6e5ae4
        { pc = 615; continue; }
      case 615: // 6e5adf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5adf, R); }
        eax = 0x50; // 6e5adf: mov eax, 0x50
        { pc = 616; continue; }
      case 616: // 6e5ae4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ae4, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + eax) | 0); // 6e5ae4: add dword ptr [esp + 0x14], eax
        { pc = 617; continue; }
      case 617: // 6e5ae8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ae8, R); }
        ebx = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e5ae8: mov ebx, dword ptr [esp + 0x74]
        ecx = m.s32((esp + 0x7c /*arg6*/) >>> 0); // 6e5aec: mov ecx, dword ptr [esp + 0x7c]
        fr = (((ebx >>> 8) & 0xff) & 0x20) & 0xff; fk = 8; // 6e5af0: test bh, 0x20
        if (fr === 0) { pc = 621; continue; } // 6e5af3: je 0x6e5b09
        { pc = 618; continue; }
      case 618: // 6e5af5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5af5, R); }
        fr = (ecx & ecx) | 0; fk = 10; // 6e5af5: test ecx, ecx
        if (fr === 0) { pc = 621; continue; } // 6e5af7: je 0x6e5b09
        { pc = 619; continue; }
      case 619: // 6e5af9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5af9, R); }
        edx = m.s32((ecx + 0x3b) >>> 0); // 6e5af9: mov edx, dword ptr [ecx + 0x3b]
        eax = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5afc: mov eax, dword ptr [esp + 0x64]
        fa = edx; fb = eax; fk = 2; // 6e5b00: cmp edx, eax
        if (fa !== fb) { pc = 621; continue; } // 6e5b02: jne 0x6e5b09
        { pc = 620; continue; }
      case 620: // 6e5b04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b04, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + 0x64) | 0); // 6e5b04: add dword ptr [esp + 0x14], 0x64
        { pc = 621; continue; }
      case 621: // 6e5b09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b09, R); }
        fr = (ebx & 0x1000000) | 0; fk = 10; // 6e5b09: test ebx, 0x1000000
        if (fr === 0) { pc = 626; continue; } // 6e5b0f: je 0x6e5b31
        { pc = 622; continue; }
      case 622: // 6e5b11
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b11, R); }
        eax = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e5b11: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 6e5b15: test eax, eax
        if (fr === 0) { pc = 626; continue; } // 6e5b17: je 0x6e5b31
        { pc = 623; continue; }
      case 623: // 6e5b19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b19, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5b19: mov edx, dword ptr [esp + 0x64]
        eax = m.s32((eax + 0x53) >>> 0); // 6e5b1d: mov eax, dword ptr [eax + 0x53]
        fa = m.s32((edx + 0x1a) >>> 0); fb = eax; fk = 2; // 6e5b20: cmp dword ptr [edx + 0x1a], eax
        if (fa === fb) { pc = 627; continue; } // 6e5b23: je 0x6e5b35
        { pc = 624; continue; }
      case 624: // 6e5b25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b25, R); }
        fa = m.s32((edx + 0x1e) >>> 0); fb = eax; fk = 2; // 6e5b25: cmp dword ptr [edx + 0x1e], eax
        if (fa === fb) { pc = 627; continue; } // 6e5b28: je 0x6e5b35
        { pc = 625; continue; }
      case 625: // 6e5b2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b2a, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) - 0x32) | 0); // 6e5b2a: sub dword ptr [esp + 0x14], 0x32
        { pc = 627; continue; } // 6e5b2f: jmp 0x6e5b35
      case 626: // 6e5b31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b31, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5b31: mov edx, dword ptr [esp + 0x64]
        { pc = 627; continue; }
      case 627: // 6e5b35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b35, R); }
        fr = (ebx & 0x80000) | 0; fk = 10; // 6e5b35: test ebx, 0x80000
        if (fr === 0) { pc = 636; continue; } // 6e5b3b: je 0x6e5b6d
        { pc = 628; continue; }
      case 628: // 6e5b3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b3d, R); }
        fr = (ecx & ecx) | 0; fk = 10; // 6e5b3d: test ecx, ecx
        if (fr === 0) { pc = 636; continue; } // 6e5b3f: je 0x6e5b6d
        { pc = 629; continue; }
      case 629: // 6e5b41
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b41, R); }
        fa = m.s32((ecx + 0x6) >>> 0); fb = edx; fk = 2; // 6e5b41: cmp dword ptr [ecx + 6], edx
        if (fa !== fb) { pc = 631; continue; } // 6e5b44: jne 0x6e5b4f
        { pc = 630; continue; }
      case 630: // 6e5b46
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b46, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5b46: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + 0x1e) | 0) | 0; // 6e5b4a: add eax, 0x1e
        { pc = 635; continue; } // 6e5b4d: jmp 0x6e5b69
      case 631: // 6e5b4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b4f, R); }
        fa = m.s32((ecx + 0xa) >>> 0); fb = edx; fk = 2; // 6e5b4f: cmp dword ptr [ecx + 0xa], edx
        if (fa !== fb) { pc = 633; continue; } // 6e5b52: jne 0x6e5b5d
        { pc = 632; continue; }
      case 632: // 6e5b54
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b54, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5b54: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + 0x14) | 0) | 0; // 6e5b58: add eax, 0x14
        { pc = 635; continue; } // 6e5b5b: jmp 0x6e5b69
      case 633: // 6e5b5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b5d, R); }
        fa = m.s32((ecx + 0xe) >>> 0); fb = edx; fk = 2; // 6e5b5d: cmp dword ptr [ecx + 0xe], edx
        if (fa !== fb) { pc = 636; continue; } // 6e5b60: jne 0x6e5b6d
        { pc = 634; continue; }
      case 634: // 6e5b62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b62, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5b62: mov eax, dword ptr [esp + 0x14]
        eax = ((eax + 0xa) | 0) | 0; // 6e5b66: add eax, 0xa
        { pc = 635; continue; }
      case 635: // 6e5b69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b69, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e5b69: mov dword ptr [esp + 0x14], eax
        { pc = 636; continue; }
      case 636: // 6e5b6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b6d, R); }
        fr = (ebx & 0x10000) | 0; fk = 10; // 6e5b6d: test ebx, 0x10000
        if (fr === 0) { pc = 672; break out; } // 6e5b73: je 0x6e5e17
        { pc = 637; continue; }
      case 637: // 6e5b79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b79, R); }
        edi = m.s32((esp + 0x30 /*loc30*/) >>> 0); // 6e5b79: mov edi, dword ptr [esp + 0x30]
        ebp = 0; // 6e5b7d: xor ebp, ebp
        ebx = (ebx & -256) | (((0) & 0xff) << 0); // 6e5b7f: xor bl, bl
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ebp); // 6e5b81: mov dword ptr [esp + 0x90], ebp
        fr = (edi & edi) | 0; fk = 10; // 6e5b88: test edi, edi
        if (fr === 0) { pc = 698; break out; } // 6e5b8a: je 0x6e6007
        { pc = 638; continue; }
      case 638: // 6e5b90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b90, R); }
        eax = m.s32((edi + 0x45) >>> 0); // 6e5b90: mov eax, dword ptr [edi + 0x45]
        fr = (eax & 0x2808) | 0; fk = 10; // 6e5b93: test eax, 0x2808
        if (fr === 0) { pc = 641; continue; } // 6e5b98: je 0x6e5bcb
        { pc = 639; continue; }
      case 639: // 6e5b9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5b9a, R); }
        eax = (((m.u8((edi + 0x44) >>> 0)) << 24 >> 24)) | 0; // 6e5b9a: movsx eax, byte ptr [edi + 0x44]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5b9e: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5ba5: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e5bac: fmul qword ptr [0x96a670]
        R.fpush(-25.0); // 6e5bb2: fld qword ptr [0x96d578]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e5bb8: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 6e5bba: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e5bbc: test ah, 1
        if (fr === 0) { pc = 644; continue; } // 6e5bbf: je 0x6e5bfe
        { pc = 640; continue; }
      case 640: // 6e5bc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5bc1, R); }
        R.fpop(); // 6e5bc1: fstp st(0)
        R.fpush(-25.0); // 6e5bc3: fld qword ptr [0x96d578]
        { pc = 644; continue; } // 6e5bc9: jmp 0x6e5bfe
      case 641: // 6e5bcb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5bcb, R); }
        fr = (eax & eax) | 0; fk = 10; // 6e5bcb: test eax, eax
        if (fr === 0) { pc = 645; continue; } // 6e5bcd: je 0x6e5c0c
        { pc = 642; continue; }
      case 642: // 6e5bcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5bcf, R); }
        ecx = (((m.u8((edi + 0x44) >>> 0)) << 24 >> 24)) | 0; // 6e5bcf: movsx ecx, byte ptr [edi + 0x44]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e5bd3: mov dword ptr [esp + 0x90], ecx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5bda: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.4; // 6e5be1: fmul qword ptr [0x968e00]
        R.fpush(-5.0); // 6e5be7: fld qword ptr [0x96d410]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e5bed: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 6e5bef: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 6e5bf1: test ah, 1
        if (fr === 0) { pc = 644; continue; } // 6e5bf4: je 0x6e5bfe
        { pc = 643; continue; }
      case 643: // 6e5bf6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5bf6, R); }
        R.fpop(); // 6e5bf6: fstp st(0)
        R.fpush(-5.0); // 6e5bf8: fld qword ptr [0x96d410]
        { pc = 644; continue; }
      case 644: // 6e5bfe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5bfe, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5bfe: call 0x945640
        ebp = eax; // 6e5c03: mov ebp, eax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ebp); // 6e5c05: mov dword ptr [esp + 0x90], ebp
        { pc = 645; continue; }
      case 645: // 6e5c0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c0c, R); }
        edx = (edx & -256) | (((m.u8((edi + 0x4f) >>> 0)) & 0xff) << 0); // 6e5c0c: mov dl, byte ptr [edi + 0x4f]
        edx = (edx & -256) | ((((edx & 0xff) >>> 4) & 0xff) << 0); // 6e5c0f: shr dl, 4
        eax = ((((edx & 0xff)) << 24 >> 24)) | 0; // 6e5c12: movsx eax, dl
        eax = ((eax - 1) | 0) | 0; // 6e5c15: dec eax
        fa = eax; fb = 0x6; fk = 2; // 6e5c16: cmp eax, 6
        if ((fa >>> 0) > (fb >>> 0)) { pc = 667; break out; } // 6e5c19: ja 0x6e5dab
        { pc = 646; continue; }
      case 646: // 6e5c1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c1f, R); }
        pc = JT_6e5c1f[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 6) break out; continue; // 6e5c1f: jmp dword ptr [eax*4 + 0x6e6300]
      case 647: // 6e5c26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c26, R); }
        ebp = ((ebp + 0x19) | 0) | 0; // 6e5c26: add ebp, 0x19
        { pc = 648; continue; }
      case 648: // 6e5c29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c29, R); }
        eax = m.s32((esp + 0x74 /*arg4*/) >>> 0); // 6e5c29: mov eax, dword ptr [esp + 0x74]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ebp); // 6e5c2d: mov dword ptr [esp + 0x90], ebp
        fr = (eax & 0x800000) | 0; fk = 10; // 6e5c34: test eax, 0x800000
        if (fr !== 0) { pc = 667; break out; } // 6e5c39: jne 0x6e5dab
        { pc = 649; continue; }
      case 649: // 6e5c3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c3f, R); }
        eax = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5c3f: mov eax, dword ptr [esp + 0x64]
        ecx = m.s32(0xde1f54); // 6e5c43: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5c49: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7260, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5c4a: call 0x8c7260
        edi = eax; // 6e5c4f: mov edi, eax
        fr = (edi & edi) | 0; fk = 10; // 6e5c51: test edi, edi
        if (fr === 0) { pc = 667; break out; } // 6e5c53: je 0x6e5dab
        { pc = 650; continue; }
      case 650: // 6e5c59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c59, R); }
        ecx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5c59: mov ecx, dword ptr [esp + 0x64]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e5c5d: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 6e5c5e: mov ecx, dword ptr [0xae1050]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5c64: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 6e5c69: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 6e5c6b: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 652; continue; } // 6e5c70: je 0x6e5c95
        { pc = 651; continue; }
      case 651: // 6e5c72
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c72, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 6e5c72: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 6e5c75: mov ecx, dword ptr [0xae23b4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e5c7b: push 1
        edx = (((eax + eax * 8) | 0)) | 0; // 6e5c7d: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 6e5c80: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 6e5c83: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 6e5c85: add ecx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 6e5c87: lea eax, [ecx + edx*4]
        edx = m.s32((esp + 0x68 /*arg0*/) >>> 0); // 6e5c8a: mov edx, dword ptr [esp + 0x68]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5c8e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e5c8f: push edx
        { pc = 661; continue; } // 6e5c90: jmp 0x6e5d5a
      case 652: // 6e5c95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5c95, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5c95: mov edx, dword ptr [esp + 0x64]
        eax = 0; // 6e5c99: xor eax, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e5c9b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5c9d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e5c9e: push edx
        { pc = 661; continue; } // 6e5c9f: jmp 0x6e5d5a
      case 653: // 6e5ca4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ca4, R); }
        ebp = ((ebp + 0xf) | 0) | 0; // 6e5ca4: add ebp, 0xf
        { pc = 648; continue; } // 6e5ca7: jmp 0x6e5c29
      case 654: // 6e5ca9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ca9, R); }
        fr = (m.s32((esp + 0x74 /*arg4*/) >>> 0) & 0x800000) | 0; fk = 10; // 6e5ca9: test dword ptr [esp + 0x74], 0x800000
        if (fr === 0) { pc = 656; continue; } // 6e5cb1: je 0x6e5cbb
        { pc = 655; continue; }
      case 655: // 6e5cb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5cb3, R); }
        ebp = ((ebp + 0xa) | 0) | 0; // 6e5cb3: add ebp, 0xa
        { pc = 666; continue; } // 6e5cb6: jmp 0x6e5da4
      case 656: // 6e5cbb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5cbb, R); }
        ecx = (((m.u8((edi + 0x3f) >>> 0)) << 24 >> 24)) | 0; // 6e5cbb: movsx ecx, byte ptr [edi + 0x3f]
        eax = (((m.u8((edi + 0x3e) >>> 0)) << 24 >> 24)) | 0; // 6e5cbf: movsx eax, byte ptr [edi + 0x3e]
        eax = ((eax - ecx) | 0) | 0; // 6e5cc3: sub eax, ecx
        edx = (((eax + eax * 4) | 0)) | 0; // 6e5cc5: lea edx, [eax + eax*4]
        eax = (((m.u16((esp + 0x3c /*loc24*/) >>> 0)) << 16 >> 16)) | 0; // 6e5cc8: movsx eax, word ptr [esp + 0x3c]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, edx); // 6e5ccd: mov dword ptr [esp + 0x90], edx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5cd4: fild dword ptr [esp + 0x90]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5cdb: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5ce2: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 2.5; // 6e5ce9: fmul qword ptr [0x968e18]
        R.st[0] = R.st[0] - 225.0; // 6e5cef: fsub qword ptr [0x96d570]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e5cf5: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5cf7: call 0x945640
        ecx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5cfc: mov ecx, dword ptr [esp + 0x64]
        ebp = ((ebp + eax) | 0) | 0; // 6e5d00: add ebp, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e5d02: push ecx
        ecx = m.s32(0xde1f54); // 6e5d03: mov ecx, dword ptr [0xde1f54]
        m.w32((esp + 0x94 /*arg11*/) >>> 0, ebp); // 6e5d09: mov dword ptr [esp + 0x94], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7260, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5d10: call 0x8c7260
        edi = eax; // 6e5d15: mov edi, eax
        fr = (edi & edi) | 0; fk = 10; // 6e5d17: test edi, edi
        if (fr === 0) { pc = 667; break out; } // 6e5d19: je 0x6e5dab
        { pc = 657; continue; }
      case 657: // 6e5d1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d1f, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5d1f: mov edx, dword ptr [esp + 0x64]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 6e5d23: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e5d29: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5d2a: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 6e5d2f: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 6e5d31: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 659; continue; } // 6e5d36: je 0x6e5d50
        { pc = 658; continue; }
      case 658: // 6e5d38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d38, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 6e5d38: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 6e5d3b: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 6e5d41: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 6e5d44: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 6e5d47: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 6e5d49: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 6e5d4b: lea eax, [edx + ecx*4]
        { pc = 660; continue; } // 6e5d4e: jmp 0x6e5d52
      case 659: // 6e5d50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d50, R); }
        eax = 0; // 6e5d50: xor eax, eax
        { pc = 660; continue; }
      case 660: // 6e5d52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d52, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e5d52: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5d54: push eax
        eax = m.s32((esp + 0x6c /*arg0*/) >>> 0); // 6e5d55: mov eax, dword ptr [esp + 0x6c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5d59: push eax
        { pc = 661; continue; }
      case 661: // 6e5d5a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d5a, R); }
        ecx = m.s32(0xde1f54); // 6e5d5a: mov ecx, dword ptr [0xde1f54]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7560, CV10); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5d60: call 0x8c7560
        fr = (eax & eax) | 0; fk = 10; // 6e5d65: test eax, eax
        if (fr === 0) { pc = 667; break out; } // 6e5d67: je 0x6e5dab
        { pc = 662; continue; }
      case 662: // 6e5d69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d69, R); }
        eax = 0; // 6e5d69: xor eax, eax
        ecx = 0; // 6e5d6b: xor ecx, ecx
        eax = (eax & -65536) | (((m.u16((edi + 0x4) >>> 0)) & 0xffff) << 0); // 6e5d6d: mov ax, word ptr [edi + 4]
        ecx = (ecx & -65536) | (((m.u16((edi + 0x6) >>> 0)) & 0xffff) << 0); // 6e5d71: mov cx, word ptr [edi + 6]
        ecx = ((ecx + eax) | 0) | 0; // 6e5d75: add ecx, eax
        fr = (ecx & ecx) | 0; fk = 10; // 6e5d77: test ecx, ecx
        if (fr === 0) { pc = 664; continue; } // 6e5d79: je 0x6e5d8e
        { pc = 663; continue; }
      case 663: // 6e5d7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d7b, R); }
        eax = (((eax + eax * 4) | 0)) | 0; // 6e5d7b: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e5d7e: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 6e5d81: shl eax, 2
        edx = eax >> 31; // 6e5d84: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e5d85: idiv ecx
        ebx = (ebx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 6e5d87: mov bl, al
        fa = (ebx & 0xff); fb = 0x46; fk = 0; // 6e5d89: cmp bl, 0x46
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 667; break out; } // 6e5d8c: jge 0x6e5dab
        { pc = 664; continue; }
      case 664: // 6e5d8e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5d8e, R); }
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e5d8e: movsx eax, bl
        edx = eax >> 31; // 6e5d91: cdq
        eax = ((eax - edx) | 0) | 0; // 6e5d92: sub eax, edx
        edx = 0x32; // 6e5d94: mov edx, 0x32
        eax = (eax >> 1) | 0; // 6e5d99: sar eax, 1
        edx = ((edx - eax) | 0) | 0; // 6e5d9b: sub edx, eax
        ebp = ((ebp + edx) | 0) | 0; // 6e5d9d: add ebp, edx
        { pc = 666; continue; } // 6e5d9f: jmp 0x6e5da4
      case 665: // 6e5da1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5da1, R); }
        ebp = ((ebp - 0x14) | 0) | 0; // 6e5da1: sub ebp, 0x14
        { pc = 666; continue; }
      case 666: // 6e5da4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5da4, R); }
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ebp); // 6e5da4: mov dword ptr [esp + 0x90], ebp
        { pc = 667; break out; }
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_6e2f20_7(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 667: // 6e5dab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5dab, R); }
        eax = m.s32((esp + 0x6c /*arg2*/) >>> 0); // 6e5dab: mov eax, dword ptr [esp + 0x6c]
        fr = (eax & eax) | 0; fk = 10; // 6e5daf: test eax, eax
        if (fr === 0) { pc = 669; continue; } // 6e5db1: je 0x6e5def
        { pc = 668; continue; }
      case 668: // 6e5db3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5db3, R); }
        eax = m.s32((eax + 0x19e) >>> 0); // 6e5db3: mov eax, dword ptr [eax + 0x19e]
        ecx = (((m.u16((eax + 0x8ed0) >>> 0)) << 16 >> 16)) | 0; // 6e5db9: movsx ecx, word ptr [eax + 0x8ed0]
        m.w32((esp + 0x84 /*arg8*/) >>> 0, ecx); // 6e5dc0: mov dword ptr [esp + 0x84], ecx
        R.fpush(R.m.s32(((esp + 0x84) | 0) >>> 0)); // 6e5dc7: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.0008333333333333334; // 6e5dce: fmul qword ptr [0x96d268]
        R.st[0] = 1.0 - R.st[0]; // 6e5dd4: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x90) | 0) >>> 0); // 6e5dda: fimul dword ptr [esp + 0x90]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5de1: call 0x945640
        ebp = eax; // 6e5de6: mov ebp, eax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ebp); // 6e5de8: mov dword ptr [esp + 0x90], ebp
        { pc = 669; continue; }
      case 669: // 6e5def
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5def, R); }
        eax = m.s32((esp + 0x9c /*arg14*/) >>> 0); // 6e5def: mov eax, dword ptr [esp + 0x9c]
        fr = (eax & eax) | 0; fk = 10; // 6e5df6: test eax, eax
        if (fr === 0) { pc = 671; continue; } // 6e5df8: je 0x6e5e0e
        { pc = 670; continue; }
      case 670: // 6e5dfa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5dfa, R); }
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5dfa: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.25; // 6e5e01: fmul qword ptr [0x9689e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5e07: call 0x945640
        ebp = eax; // 6e5e0c: mov ebp, eax
        { pc = 671; continue; }
      case 671: // 6e5e0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e0e, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + ebp) | 0); // 6e5e0e: add dword ptr [esp + 0x14], ebp
        { pc = 698; continue; } // 6e5e12: jmp 0x6e6007
      case 672: // 6e5e17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e17, R); }
        fr = (ebx & 0x20000) | 0; fk = 10; // 6e5e17: test ebx, 0x20000
        if (fr === 0) { pc = 698; continue; } // 6e5e1d: je 0x6e6007
        { pc = 673; continue; }
      case 673: // 6e5e23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e23, R); }
        eax = m.s32((esp + 0x30 /*loc30*/) >>> 0); // 6e5e23: mov eax, dword ptr [esp + 0x30]
        m.w8((esp + 0x90 /*arg11*/) >>> 0, 0x0); // 6e5e27: mov byte ptr [esp + 0x90], 0
        fr = (eax & eax) | 0; fk = 10; // 6e5e2f: test eax, eax
        if (fr === 0) { pc = 692; continue; } // 6e5e31: je 0x6e5f5d
        { pc = 674; continue; }
      case 674: // 6e5e37
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e37, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x4f) >>> 0)) & 0xff) << 0); // 6e5e37: mov dl, byte ptr [eax + 0x4f]
        edx = (edx & -256) | ((((edx & 0xff) >>> 4) & 0xff) << 0); // 6e5e3a: shr dl, 4
        eax = ((((edx & 0xff)) << 24 >> 24)) | 0; // 6e5e3d: movsx eax, dl
        eax = ((eax - 1) | 0) | 0; // 6e5e40: dec eax
        fa = eax; fb = 0x7; fk = 2; // 6e5e41: cmp eax, 7
        if ((fa >>> 0) > (fb >>> 0)) { pc = 687; continue; } // 6e5e44: ja 0x6e5f13
        { pc = 675; continue; }
      case 675: // 6e5e4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e4a, R); }
        pc = JT_6e5e4a[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 7) break out; continue; // 6e5e4a: jmp dword ptr [eax*4 + 0x6e631c]
      case 676: // 6e5e51
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e51, R); }
        edi = -25; // 6e5e51: mov edi, 0xffffffe7
        fr = (ebx & 0x800000) | 0; fk = 10; // 6e5e56: test ebx, 0x800000
        m.w32((esp + 0x84 /*arg8*/) >>> 0, edi); // 6e5e5c: mov dword ptr [esp + 0x84], edi
        if (fr !== 0) { pc = 689; continue; } // 6e5e63: jne 0x6e5f1c
        { pc = 677; continue; }
      case 677: // 6e5e69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e69, R); }
        ebp = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5e69: mov ebp, dword ptr [esp + 0x64]
        ecx = m.s32(0xde1f54); // 6e5e6d: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e5e73: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7260, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5e74: call 0x8c7260
        ebx = eax; // 6e5e79: mov ebx, eax
        fr = (ebx & ebx) | 0; fk = 10; // 6e5e7b: test ebx, ebx
        if (fr === 0) { pc = 689; continue; } // 6e5e7d: je 0x6e5f1c
        { pc = 678; continue; }
      case 678: // 6e5e83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e83, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 6e5e83: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e5e89: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5e8a: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 6e5e8f: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 6e5e91: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 680; continue; } // 6e5e96: je 0x6e5eb0
        { pc = 679; continue; }
      case 679: // 6e5e98
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5e98, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 6e5e98: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 6e5e9b: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 6e5ea1: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 6e5ea4: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 6e5ea7: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 6e5ea9: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 6e5eab: lea eax, [edx + ecx*4]
        { pc = 681; continue; } // 6e5eae: jmp 0x6e5eb2
      case 680: // 6e5eb0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5eb0, R); }
        eax = 0; // 6e5eb0: xor eax, eax
        { pc = 681; continue; }
      case 681: // 6e5eb2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5eb2, R); }
        ecx = m.s32(0xde1f54); // 6e5eb2: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 6e5eb8: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e5eba: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e5ebb: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7560, CV10); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5ebc: call 0x8c7560
        fr = (eax & eax) | 0; fk = 10; // 6e5ec1: test eax, eax
        if (fr === 0) { pc = 689; continue; } // 6e5ec3: je 0x6e5f1c
        { pc = 682; continue; }
      case 682: // 6e5ec5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ec5, R); }
        eax = 0; // 6e5ec5: xor eax, eax
        ecx = 0; // 6e5ec7: xor ecx, ecx
        eax = (eax & -65536) | (((m.u16((ebx + 0x4) >>> 0)) & 0xffff) << 0); // 6e5ec9: mov ax, word ptr [ebx + 4]
        ecx = (ecx & -65536) | (((m.u16((ebx + 0x6) >>> 0)) & 0xffff) << 0); // 6e5ecd: mov cx, word ptr [ebx + 6]
        ecx = ((ecx + eax) | 0) | 0; // 6e5ed1: add ecx, eax
        fr = (ecx & ecx) | 0; fk = 10; // 6e5ed3: test ecx, ecx
        if (fr === 0) { pc = 685; continue; } // 6e5ed5: je 0x6e5ef6
        { pc = 683; continue; }
      case 683: // 6e5ed7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ed7, R); }
        eax = (((eax + eax * 4) | 0)) | 0; // 6e5ed7: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e5eda: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 6e5edd: shl eax, 2
        edx = eax >> 31; // 6e5ee0: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e5ee1: idiv ecx
        fa = (eax & 0xff); fb = 0x46; fk = 0; // 6e5ee3: cmp al, 0x46
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 689; continue; } // 6e5ee5: jge 0x6e5f1c
        { pc = 684; continue; }
      case 684: // 6e5ee7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ee7, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e5ee7: movsx eax, al
        edx = eax >> 31; // 6e5eea: cdq
        eax = ((eax - edx) | 0) | 0; // 6e5eeb: sub eax, edx
        edi = eax; // 6e5eed: mov edi, eax
        edi = (edi >> 1) | 0; // 6e5eef: sar edi, 1
        edi = ((edi - 0x4b) | 0) | 0; // 6e5ef1: sub edi, 0x4b
        { pc = 688; continue; } // 6e5ef4: jmp 0x6e5f15
      case 685: // 6e5ef6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5ef6, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x90 /*arg11*/) >>> 0)) & 0xff) << 0); // 6e5ef6: mov al, byte ptr [esp + 0x90]
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e5efd: movsx eax, al
        edx = eax >> 31; // 6e5f00: cdq
        eax = ((eax - edx) | 0) | 0; // 6e5f01: sub eax, edx
        edi = eax; // 6e5f03: mov edi, eax
        edi = (edi >> 1) | 0; // 6e5f05: sar edi, 1
        edi = ((edi - 0x4b) | 0) | 0; // 6e5f07: sub edi, 0x4b
        { pc = 688; continue; } // 6e5f0a: jmp 0x6e5f15
      case 686: // 6e5f0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f0c, R); }
        edi = 0x19; // 6e5f0c: mov edi, 0x19
        { pc = 688; continue; } // 6e5f11: jmp 0x6e5f15
      case 687: // 6e5f13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f13, R); }
        edi = 0; // 6e5f13: xor edi, edi
        { pc = 688; continue; }
      case 688: // 6e5f15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f15, R); }
        m.w32((esp + 0x84 /*arg8*/) >>> 0, edi); // 6e5f15: mov dword ptr [esp + 0x84], edi
        { pc = 689; continue; }
      case 689: // 6e5f1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f1c, R); }
        eax = m.s32((esp + 0x6c /*arg2*/) >>> 0); // 6e5f1c: mov eax, dword ptr [esp + 0x6c]
        fr = (eax & eax) | 0; fk = 10; // 6e5f20: test eax, eax
        if (fr === 0) { pc = 691; continue; } // 6e5f22: je 0x6e5f59
        { pc = 690; continue; }
      case 690: // 6e5f24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f24, R); }
        edx = m.s32((eax + 0x19e) >>> 0); // 6e5f24: mov edx, dword ptr [eax + 0x19e]
        eax = (((m.u16((edx + 0x8ed0) >>> 0)) << 16 >> 16)) | 0; // 6e5f2a: movsx eax, word ptr [edx + 0x8ed0]
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5f31: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5f38: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.0008333333333333334; // 6e5f3f: fmul qword ptr [0x96d268]
        R.st[0] = 1.0 - R.st[0]; // 6e5f45: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x84) | 0) >>> 0); // 6e5f4b: fimul dword ptr [esp + 0x84]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5f52: call 0x945640
        edi = eax; // 6e5f57: mov edi, eax
        { pc = 691; continue; }
      case 691: // 6e5f59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f59, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + edi) | 0); // 6e5f59: add dword ptr [esp + 0x14], edi
        { pc = 692; continue; }
      case 692: // 6e5f5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f5d, R); }
        eax = m.s32((esp + 0x40 /*loc20*/) >>> 0); // 6e5f5d: mov eax, dword ptr [esp + 0x40]
        fr = (eax & eax) | 0; fk = 10; // 6e5f61: test eax, eax
        if (fr !== 0) { pc = 698; continue; } // 6e5f63: jne 0x6e6007
        { pc = 693; continue; }
      case 693: // 6e5f69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f69, R); }
        edi = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e5f69: mov edi, dword ptr [esp + 0x64]
        ecx = m.s32((edi) >>> 0); // 6e5f6d: mov ecx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e5f6f: push ecx
        ecx = m.s32(0xb63d28); // 6e5f70: mov ecx, dword ptr [0xb63d28]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5f76: call 0x62c3d0
        fa = (eax & 0xffff); fb = 0xfc18; fk = 1; // 6e5f7b: cmp ax, 0xfc18
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 695; continue; } // 6e5f7f: jge 0x6e5fb9
        { pc = 694; continue; }
      case 694: // 6e5f81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5f81, R); }
        edx = m.s32((edi) >>> 0); // 6e5f81: mov edx, dword ptr [edi]
        ecx = m.s32(0xb63d28); // 6e5f83: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e5f89: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5f8a: call 0x62c3d0
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e5f8f: movsx eax, ax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5f92: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5f99: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.0125; // 6e5fa0: fmul qword ptr [0x96a740]
        R.st[0] = R.st[0] + 12.5; // 6e5fa6: fadd qword ptr [0x96afc8]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5fac: call 0x945640
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5fb1: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx - eax) | 0) | 0; // 6e5fb5: sub ecx, eax
        { pc = 697; continue; } // 6e5fb7: jmp 0x6e6003
      case 695: // 6e5fb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5fb9, R); }
        ecx = m.s32((edi) >>> 0); // 6e5fb9: mov ecx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e5fbb: push ecx
        ecx = m.s32(0xb63d28); // 6e5fbc: mov ecx, dword ptr [0xb63d28]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5fc2: call 0x62c3d0
        fa = (eax & 0xffff); fb = 0x1f4; fk = 1; // 6e5fc7: cmp ax, 0x1f4
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 698; continue; } // 6e5fcb: jle 0x6e6007
        { pc = 696; continue; }
      case 696: // 6e5fcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e5fcd, R); }
        edx = m.s32((edi) >>> 0); // 6e5fcd: mov edx, dword ptr [edi]
        ecx = m.s32(0xb63d28); // 6e5fcf: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e5fd5: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62c3d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e5fd6: call 0x62c3d0
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e5fdb: movsx eax, ax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e5fde: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e5fe5: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 0.05; // 6e5fec: fmul qword ptr [0x967888]
        R.st[0] = 25.0 - R.st[0]; // 6e5ff2: fsubr qword ptr [0x968890]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e5ff8: call 0x945640
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e5ffd: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx + eax) | 0) | 0; // 6e6001: add ecx, eax
        { pc = 697; continue; }
      case 697: // 6e6003
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6003, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e6003: mov dword ptr [esp + 0x14], ecx
        { pc = 698; continue; }
      case 698: // 6e6007
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6007, R); }
        fr = (m.s32((esp + 0x74 /*arg4*/) >>> 0) & 0x100000) | 0; fk = 10; // 6e6007: test dword ptr [esp + 0x74], 0x100000
        if (fr === 0) { pc = 702; continue; } // 6e600f: je 0x6e602f
        { pc = 699; continue; }
      case 699: // 6e6011
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6011, R); }
        ecx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e6011: mov ecx, dword ptr [esp + 0x64]
        eax = 0; // 6e6015: xor eax, eax
        eax = (eax & -256) | (((m.u8((ecx + 0x22) >>> 0)) & 0xff) << 0); // 6e6017: mov al, byte ptr [ecx + 0x22]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e601a: lea eax, [eax + eax*4]
        fa = eax; fb = 0x32; fk = 2; // 6e601d: cmp eax, 0x32
        if (fa < fb) { pc = 701; continue; } // 6e6020: jl 0x6e6027
        { pc = 700; continue; }
      case 700: // 6e6022
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6022, R); }
        eax = 0x32; // 6e6022: mov eax, 0x32
        { pc = 701; continue; }
      case 701: // 6e6027
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6027, R); }
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e6027: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx - eax) | 0) | 0; // 6e602b: sub ecx, eax
        { pc = 710; continue; } // 6e602d: jmp 0x6e608e
      case 702: // 6e602f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e602f, R); }
        eax = m.s32((esp + 0x50 /*loc10*/) >>> 0); // 6e602f: mov eax, dword ptr [esp + 0x50]
        fr = (eax & eax) | 0; fk = 10; // 6e6033: test eax, eax
        if (fr === 0) { pc = 711; continue; } // 6e6035: je 0x6e6092
        { pc = 703; continue; }
      case 703: // 6e6037
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6037, R); }
        eax = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e6037: mov eax, dword ptr [esp + 0x64]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e603b: mov ecx, dword ptr [0xae2364]
        edx = m.s32((eax) >>> 0); // 6e6041: mov edx, dword ptr [eax]
        fa = edx; fb = ecx; fk = 2; // 6e6043: cmp edx, ecx
        if (fa >= fb) { pc = 711; continue; } // 6e6045: jge 0x6e6092
        { pc = 704; continue; }
      case 704: // 6e6047
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6047, R); }
        eax = m.s32((eax + 0x39) >>> 0); // 6e6047: mov eax, dword ptr [eax + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 6e604a: test eax, eax
        if (fr !== 0) { pc = 708; continue; } // 6e604c: jne 0x6e6061
        { pc = 705; continue; }
      case 705: // 6e604e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e604e, R); }
        fa = m.u16((esi + 0x9) >>> 0); fb = 0x1388; fk = 1; // 6e604e: cmp word ptr [esi + 9], 0x1388
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 707; continue; } // 6e6054: jge 0x6e605d
        { pc = 706; continue; }
      case 706: // 6e6056
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6056, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) - 0x1e) | 0); // 6e6056: sub dword ptr [esp + 0x14], 0x1e
        { pc = 711; continue; } // 6e605b: jmp 0x6e6092
      case 707: // 6e605d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e605d, R); }
        fr = (eax & eax) | 0; fk = 10; // 6e605d: test eax, eax
        if (fr === 0) { pc = 711; continue; } // 6e605f: je 0x6e6092
        { pc = 708; continue; }
      case 708: // 6e6061
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6061, R); }
        eax = m.s32((eax + 0x57) >>> 0); // 6e6061: mov eax, dword ptr [eax + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 6e6064: test eax, eax
        if (fr === 0) { pc = 711; continue; } // 6e6066: je 0x6e6092
        { pc = 709; continue; }
      case 709: // 6e6068
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6068, R); }
        eax = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 6e6068: movsx eax, word ptr [eax + 0x69]
        eax = ((eax - 0x10) | 0) | 0; // 6e606c: sub eax, 0x10
        m.w32((esp + 0x90 /*arg11*/) >>> 0, eax); // 6e606f: mov dword ptr [esp + 0x90], eax
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e6076: fild dword ptr [esp + 0x90]
        R.st[0] = R.st[0] * 5.0; // 6e607d: fmul qword ptr [0x9688a0]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e6083: call 0x945640
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e6088: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx + eax) | 0) | 0; // 6e608c: add ecx, eax
        { pc = 710; continue; }
      case 710: // 6e608e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e608e, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e608e: mov dword ptr [esp + 0x14], ecx
        { pc = 711; continue; }
      case 711: // 6e6092
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6092, R); }
        edx = m.s32((esp + 0x64 /*arg0*/) >>> 0); // 6e6092: mov edx, dword ptr [esp + 0x64]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 6e6096: mov eax, dword ptr [0xae2364]
        ecx = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e609b: mov ecx, dword ptr [esp + 0x78]
        edi = m.s32((edx) >>> 0); // 6e609f: mov edi, dword ptr [edx]
        fa = edi; fb = eax; fk = 2; // 6e60a1: cmp edi, eax
        if (fa < fb) { pc = 716; continue; } // 6e60a3: jl 0x6e60ce
        { pc = 712; continue; }
      case 712: // 6e60a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60a5, R); }
        fr = (ecx & ecx) | 0; fk = 10; // 6e60a5: test ecx, ecx
        if (fr === 0) { pc = 716; continue; } // 6e60a7: je 0x6e60ce
        { pc = 713; continue; }
      case 713: // 6e60a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60a9, R); }
        eax = m.s32((ecx + 0x53) >>> 0); // 6e60a9: mov eax, dword ptr [ecx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 6e60ac: test eax, eax
        if (fr === 0) { pc = 716; continue; } // 6e60ae: je 0x6e60ce
        { pc = 714; continue; }
      case 714: // 6e60b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60b0, R); }
        ebx = (ebx & -256) | (((m.u8((eax + 0x11c) >>> 0)) & 0xff) << 0); // 6e60b0: mov bl, byte ptr [eax + 0x11c]
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 6e60b6: test bl, bl
        if (fr === 0) { pc = 716; continue; } // 6e60b8: je 0x6e60ce
        { pc = 715; continue; }
      case 715: // 6e60ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60ba, R); }
        esi = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e60ba: mov esi, dword ptr [esp + 0x14]
        esi = ((esi - 0x46) | 0) | 0; // 6e60be: sub esi, 0x46
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, esi); // 6e60c1: mov dword ptr [esp + 0x14], esi
        esi = m.s32((esp + 0x18 /*loc48*/) >>> 0); // 6e60c5: mov esi, dword ptr [esp + 0x18]
        esi = ((esi - 0x78) | 0) | 0; // 6e60c9: sub esi, 0x78
        { pc = 717; continue; } // 6e60cc: jmp 0x6e60d2
      case 716: // 6e60ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60ce, R); }
        esi = m.s32((esp + 0x18 /*loc48*/) >>> 0); // 6e60ce: mov esi, dword ptr [esp + 0x18]
        { pc = 717; continue; }
      case 717: // 6e60d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60d2, R); }
        fa = m.s32((edx + 0x39) >>> 0); fb = ecx; fk = 2; // 6e60d2: cmp dword ptr [edx + 0x39], ecx
        if (fa !== fb) { pc = 721; continue; } // 6e60d5: jne 0x6e611d
        { pc = 718; continue; }
      case 718: // 6e60d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e60d7, R); }
        ecx = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e60d7: mov ecx, dword ptr [esp + 0x14]
        ecx = ((ecx + 0x5) | 0) | 0; // 6e60db: add ecx, 5
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e60de: mov dword ptr [esp + 0x90], ecx
        R.fpush(R.m.s32(((esp + 0x90) | 0) >>> 0)); // 6e60e5: fild dword ptr [esp + 0x90]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 6e60ec: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 6e60f0: fmul qword ptr [0x9689b8]
        R.m.wf64(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6e60f6: fstp qword ptr [esp + 0x88]
        R.fcom(R.st[0], R.f64(((esp + 0x88) | 0))); // 6e60fd: fcom qword ptr [esp + 0x88]
        eax = (eax & -65536) | R.sw(); // 6e6104: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 6e6106: test ah, 0x41
        if (fr === 0) { pc = 720; continue; } // 6e6109: je 0x6e6114
        { pc = 719; continue; }
      case 719: // 6e610b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e610b, R); }
        R.fpop(); // 6e610b: fstp st(0)
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e610d: fld qword ptr [esp + 0x88]
        { pc = 720; continue; }
      case 720: // 6e6114
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6114, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 6e6114: call 0x945640
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e6119: mov dword ptr [esp + 0x14], eax
        { pc = 721; continue; }
      case 721: // 6e611d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e611d, R); }
        fa = m.s32((esp + 0x74 /*arg4*/) >>> 0); fb = 0x800; fk = 2; // 6e611d: cmp dword ptr [esp + 0x74], 0x800
        if (fa !== fb) { pc = 723; continue; } // 6e6125: jne 0x6e612d
        { pc = 722; continue; }
      case 722: // 6e6127
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6127, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, esi); // 6e6127: mov dword ptr [esp + 0x14], esi
        { pc = 728; continue; } // 6e612b: jmp 0x6e615f
      case 723: // 6e612d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e612d, R); }
        fr = (esi & esi) | 0; fk = 10; // 6e612d: test esi, esi
        if (!(((fr) | 0) < 0)) { pc = 725; continue; } // 6e612f: jge 0x6e6145
        { pc = 724; continue; }
      case 724: // 6e6131
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6131, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e6131: mov eax, dword ptr [esp + 0x14]
        edx = 0x1f4; // 6e6135: mov edx, 0x1f4
        edx = ((edx - eax) | 0) | 0; // 6e613a: sub edx, eax
        edx = (Math.imul(esi, edx)) | 0; // 6e613c: imul edx, esi
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, edx); // 6e613f: mov dword ptr [esp + 0x14], edx
        { pc = 728; continue; } // 6e6143: jmp 0x6e615f
      case 725: // 6e6145
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6145, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e6145: mov eax, dword ptr [esp + 0x14]
        fa = eax; fb = 0x1; fk = 2; // 6e6149: cmp eax, 1
        if (fa >= fb) { pc = 727; continue; } // 6e614c: jge 0x6e6156
        { pc = 726; continue; }
      case 726: // 6e614e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e614e, R); }
        eax = ((eax + esi) | 0) | 0; // 6e614e: add eax, esi
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e6150: mov dword ptr [esp + 0x14], eax
        { pc = 728; continue; } // 6e6154: jmp 0x6e615f
      case 727: // 6e6156
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6156, R); }
        ecx = esi; // 6e6156: mov ecx, esi
        ecx = (Math.imul(eax, ecx)) | 0; // 6e6158: imul ecx, eax
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, ecx); // 6e615b: mov dword ptr [esp + 0x14], ecx
        { pc = 728; continue; }
      case 728: // 6e615f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e615f, R); }
        eax = m.s32((esp + 0x9c /*arg14*/) >>> 0); // 6e615f: mov eax, dword ptr [esp + 0x9c]
        fr = (eax & eax) | 0; fk = 10; // 6e6166: test eax, eax
        if (fr === 0) { pc = 754; continue; } // 6e6168: je 0x6e62c9
        { pc = 729; continue; }
      case 729: // 6e616e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e616e, R); }
        fr = (m.u8((esp + 0x70 /*arg3*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e616e: test byte ptr [esp + 0x70], 1
        if (fr === 0) { pc = 731; continue; } // 6e6173: je 0x6e6180
        { pc = 730; continue; }
      case 730: // 6e6175
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6175, R); }
        fr = (m.u8((esp + 0x24 /*loc3c*/) >>> 0) & 0x1) & 0xff; fk = 8; // 6e6175: test byte ptr [esp + 0x24], 1
        if (fr === 0) { pc = 754; continue; } // 6e617a: je 0x6e62c9
        { pc = 731; continue; }
      case 731: // 6e6180
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6180, R); }
        ebx = (ebx & -256) | (((0) & 0xff) << 0); // 6e6180: xor bl, bl
        { pc = 732; continue; }
      case 732: // 6e6182
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6182, R); }
        ebp = m.s32((esp + 0x9c /*arg14*/) >>> 0); // 6e6182: mov ebp, dword ptr [esp + 0x9c]
        edx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e6189: movsx edx, bl
        fa = m.s32((ebp + edx * 8) >>> 0); fb = edi; fk = 2; // 6e618c: cmp dword ptr [ebp + edx*8], edi
        if (fa === fb) { pc = 735; continue; } // 6e6190: je 0x6e61a5
        { pc = 733; continue; }
      case 733: // 6e6192
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6192, R); }
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 6e6192: inc bl
        fa = (ebx & 0xff); fb = 0x10; fk = 0; // 6e6194: cmp bl, 0x10
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 732; continue; } // 6e6197: jl 0x6e6182
        { pc = 734; continue; }
      case 734: // 6e6199
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6199, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e6199: mov eax, dword ptr [esp + 0x14]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e619d: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e619e: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e619f: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e61a0: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e61a1: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e61a4: ret
      case 735: // 6e61a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61a5, R); }
        fa = (ebx & 0xff); fb = 0xb; fk = 0; // 6e61a5: cmp bl, 0xb
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 743; continue; } // 6e61a8: jge 0x6e620f
        { pc = 736; continue; }
      case 736: // 6e61aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61aa, R); }
        eax = m.s32((esp + 0x78 /*arg5*/) >>> 0); // 6e61aa: mov eax, dword ptr [esp + 0x78]
        ecx = m.s32((eax + 0xcf) >>> 0); // 6e61ae: mov ecx, dword ptr [eax + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e61b4: push ecx
        ecx = m.s32(0xb63c98); // 6e61b5: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2); // 6e61bb: push 2
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fea50, CV11); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e61bd: call 0x5fea50
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e61c2: test al, al
        if (fr === 0) { pc = 739; continue; } // 6e61c4: je 0x6e61db
        { pc = 737; continue; }
      case 737: // 6e61c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61c6, R); }
        ecx = (((m.u16((esp + 0x70 /*arg3*/) >>> 0)) << 16 >> 16)) | 0; // 6e61c6: movsx ecx, word ptr [esp + 0x70]
        edx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e61cb: movsx edx, bl
        eax = m.s32((ebp + edx * 8 + 0x4) >>> 0); // 6e61ce: mov eax, dword ptr [ebp + edx*8 + 4]
        fa = eax; fb = ecx; fk = 2; // 6e61d2: cmp eax, ecx
        if (fa === fb) { pc = 739; continue; } // 6e61d4: je 0x6e61db
        { pc = 738; continue; }
      case 738: // 6e61d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61d6, R); }
        fa = eax; fb = -1; fk = 2; // 6e61d6: cmp eax, -1
        if (fa !== fb) { pc = 743; continue; } // 6e61d9: jne 0x6e620f
        { pc = 739; continue; }
      case 739: // 6e61db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61db, R); }
        eax = (((esi + esi * 4) | 0)) | 0; // 6e61db: lea eax, [esi + esi*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 6e61de: lea eax, [eax + eax*4]
        eax = (eax << 3) | 0; // 6e61e1: shl eax, 3
        fa = eax; fb = 0x2710; fk = 2; // 6e61e4: cmp eax, 0x2710
        if (fa >= fb) { pc = 741; continue; } // 6e61e9: jge 0x6e61f0
        { pc = 740; continue; }
      case 740: // 6e61eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61eb, R); }
        eax = 0x2710; // 6e61eb: mov eax, 0x2710
        { pc = 741; continue; }
      case 741: // 6e61f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e61f0, R); }
        ecx = (((eax + 0x9c40) | 0)) | 0; // 6e61f0: lea ecx, [eax + 0x9c40]
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e61f6: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 6e61fa: test eax, eax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e61fc: mov dword ptr [esp + 0x90], ecx
        if (!(((fr) | 0) < 0)) { pc = 745; continue; } // 6e6203: jge 0x6e623b
        { pc = 742; continue; }
      case 742: // 6e6205
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6205, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, 0x0); // 6e6205: mov dword ptr [esp + 0x14], 0
        { pc = 745; continue; } // 6e620d: jmp 0x6e623b
      case 743: // 6e620f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e620f, R); }
        eax = (((esi + esi * 4) | 0)) | 0; // 6e620f: lea eax, [esi + esi*4]
        ecx = 0x0; // 6e6212: mov ecx, 0
        eax = (((eax + eax * 4) | 0)) | 0; // 6e6217: lea eax, [eax + eax*4]
        eax = (R.shl((eax >>> 0), 3, 32)) | 0; fr = RAWF(R); fk = 20; // 6e621a: shl eax, 3
        ecx = (ecx & -256) | ((((CC(8, fk, fa, fb, fr)) ? 1 : 0) & 0xff) << 0); // 6e621d: sets cl
        ecx = ((ecx - 1) | 0) | 0; // 6e6220: dec ecx
        ecx = (ecx & eax) | 0; // 6e6221: and ecx, eax
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e6223: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 6e6227: test eax, eax
        m.w32((esp + 0x90 /*arg11*/) >>> 0, ecx); // 6e6229: mov dword ptr [esp + 0x90], ecx
        if (!(((fr) | 0) < 0)) { pc = 745; continue; } // 6e6230: jge 0x6e623b
        { pc = 744; continue; }
      case 744: // 6e6232
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6232, R); }
        edx = eax >> 31; // 6e6232: cdq
        eax = ((eax - edx) | 0) | 0; // 6e6233: sub eax, edx
        eax = (eax >> 1) | 0; // 6e6235: sar eax, 1
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, eax); // 6e6237: mov dword ptr [esp + 0x14], eax
        { pc = 745; continue; }
      case 745: // 6e623b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e623b, R); }
        eax = m.s32((esp + 0x40 /*loc20*/) >>> 0); // 6e623b: mov eax, dword ptr [esp + 0x40]
        fr = (eax & eax) | 0; fk = 10; // 6e623f: test eax, eax
        if (fr !== 0) { pc = 752; continue; } // 6e6241: jne 0x6e62c1
        { pc = 746; continue; }
      case 746: // 6e6243
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6243, R); }
        R.fpush(R.m.s32(((esp + 0x98) | 0) >>> 0)); // 6e6243: fild dword ptr [esp + 0x98]
        eax = m.s32((esp + 0x98 /*arg13*/) >>> 0); // 6e624a: mov eax, dword ptr [esp + 0x98]
        fa = eax; fb = 0x251c; fk = 2; // 6e6251: cmp eax, 0x251c
        R.fpush(R.st[0]); // 6e6256: fld st(0)
        R.st[0] = R.st[0] * 1e-08; // 6e6258: fmul qword ptr [0x968eb8]
        R.m.wf64(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6e625e: fstp qword ptr [esp + 0x88]
        if (fa >= fb) { pc = 750; continue; } // 6e6265: jge 0x6e6298
        { pc = 747; continue; }
      case 747: // 6e6267
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6267, R); }
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e6267: fld qword ptr [esp + 0x88]
        R.st[0] = R.st[0] * R.st[1]; // 6e626e: fmul st(1)
        fa = eax; fb = 0x222e; fk = 2; // 6e6270: cmp eax, 0x222e
        R.m.wf64(((esp + 0x88) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6275: fstp qword ptr [esp + 0x88]
        if (fa >= fb) { pc = 749; continue; } // 6e627c: jge 0x6e6287
        { pc = 748; continue; }
      case 748: // 6e627e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e627e, R); }
        R.st[0] = R.st[0] * R.f64(((esp + 0x88) | 0)); // 6e627e: fmul qword ptr [esp + 0x88]
        { pc = 751; continue; } // 6e6285: jmp 0x6e62a7
      case 749: // 6e6287
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6287, R); }
        R.fpop(); // 6e6287: fstp st(0)
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e6289: fld qword ptr [esp + 0x88]
        R.st[0] = R.st[0] * 10000.0; // 6e6290: fmul qword ptr [0x968910]
        { pc = 751; continue; } // 6e6296: jmp 0x6e62a7
      case 750: // 6e6298
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e6298, R); }
        R.fpop(); // 6e6298: fstp st(0)
        R.fpush(R.f64(((esp + 0x88) | 0))); // 6e629a: fld qword ptr [esp + 0x88]
        R.st[0] = R.st[0] * 100000000.0; // 6e62a1: fmul qword ptr [0x96d568]
        { pc = 751; continue; }
      case 751: // 6e62a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e62a7, R); }
        R.st[0] = R.st[0] * 0.0002; // 6e62a7: fmul qword ptr [0x96a600]
        R.st[0] = R.st[0] - 1.0; // 6e62ad: fsub qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x90) | 0) >>> 0); // 6e62b3: fimul dword ptr [esp + 0x90]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e62ba: call 0x945640
        ecx = eax; // 6e62bf: mov ecx, eax
        { pc = 752; continue; }
      case 752: // 6e62c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e62c1, R); }
        fr = (ecx & ecx) | 0; fk = 10; // 6e62c1: test ecx, ecx
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 754; continue; } // 6e62c3: jle 0x6e62c9
        { pc = 753; continue; }
      case 753: // 6e62c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e62c5, R); }
        m.w32((esp + 0x14 /*loc4c*/) >>> 0, (m.s32((esp + 0x14 /*loc4c*/) >>> 0) + ecx) | 0); // 6e62c5: add dword ptr [esp + 0x14], ecx
        { pc = 754; continue; }
      case 754: // 6e62c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e62c9, R); }
        eax = m.s32((esp + 0x14 /*loc4c*/) >>> 0); // 6e62c9: mov eax, dword ptr [esp + 0x14]
        { pc = 755; continue; }
      case 755: // 6e62cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e62cd, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e62cd: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e62ce: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e62cf: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e62d0: pop ebx
        esp = ((esp + 0x50) | 0) | 0; // 6e62d1: add esp, 0x50
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e62d4: ret
      default: throw new Error(`f_6e2f20: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_6e2f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_6e2f20_0, f_6e2f20_1, f_6e2f20_2, f_6e2f20_3, f_6e2f20_4, f_6e2f20_5, f_6e2f20_6, f_6e2f20_7];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_6e2f20: blok ${pc}`);
  return R.rv;
}
f_6e2f20.shared = true;
