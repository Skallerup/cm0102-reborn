// 0x53dba0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 98 blokke i 2 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6005e0=2c, 600740=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const JT_53dc21 = new Int32Array([9, 16, 28, 43, 54, 79, 65]);
const CV0 = { n: 2, thisEcx: true, calleeClean: true };
const CV1 = { n: 2, thisEcx: false, calleeClean: true };
const CV2 = { n: 4, thisEcx: false, calleeClean: false };
const CV3 = { n: 3, thisEcx: false, calleeClean: false };
const CV4 = { n: 5, thisEcx: true, calleeClean: false };
const CV5 = { n: 0, thisEcx: false, calleeClean: false };
const CV6 = { n: 9, thisEcx: false, calleeClean: false };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1]);

function f_53dba0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53dba0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dba0, R); }
        esp = ((esp - 0x200) | 0) | 0; // 53dba0: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53dba6: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 53dba7: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53dba8: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 53dba9: push edi
        edi = m.s32((esp + 0x214 /*arg0*/) >>> 0); // 53dbaa: mov edi, dword ptr [esp + 0x214]
        fr = (edi & edi) | 0; fk = 10; // 53dbb1: test edi, edi
        if (fr === 0) { pc = 96; break out; } // 53dbb3: je 0x53e0a5
        { pc = 1; continue; }
      case 1: // 53dbb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dbb9, R); }
        ebx = m.s32((esp + 0x218 /*arg1*/) >>> 0); // 53dbb9: mov ebx, dword ptr [esp + 0x218]
        fr = (ebx & ebx) | 0; fk = 10; // 53dbc0: test ebx, ebx
        if (fr === 0) { pc = 96; break out; } // 53dbc2: je 0x53e0a5
        { pc = 2; continue; }
      case 2: // 53dbc8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dbc8, R); }
        fa = m.u16((esp + 0x21c /*arg2*/) >>> 0); fb = 0x69; fk = 1; // 53dbc8: cmp word ptr [esp + 0x21c], 0x69
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 96; break out; } // 53dbd1: jl 0x53e0a5
        { pc = 3; continue; }
      case 3: // 53dbd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dbd7, R); }
        ecx = m.s32(0xb63c98); // 53dbd7: mov ecx, dword ptr [0xb63c98]
        ebp = m.s32((edi + 0x4) >>> 0); // 53dbdd: mov ebp, dword ptr [edi + 4]
        esi = m.s32((edi + 0x8) >>> 0); // 53dbe0: mov esi, dword ptr [edi + 8]
        fr = (ecx & ecx) | 0; fk = 10; // 53dbe3: test ecx, ecx
        if (fr === 0) { pc = 6; continue; } // 53dbe5: je 0x53dc05
        { pc = 4; continue; }
      case 4: // 53dbe7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dbe7, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53dbe7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 53dbe9: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600740, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dbea: call 0x600740
        fr = (eax & eax) | 0; fk = 10; // 53dbef: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 53dbf1: je 0x53dc05
        { pc = 5; continue; }
      case 5: // 53dbf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dbf3, R); }
        ecx = m.s32(0xb63c98); // 53dbf3: mov ecx, dword ptr [0xb63c98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53dbf9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 53dbfb: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6005e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dbfc: call 0x6005e0
        edx = eax; // 53dc01: mov edx, eax
        { pc = 7; continue; } // 53dc03: jmp 0x53dc08
      case 6: // 53dc05
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc05, R); }
        edx = m.s32((edi + 0xc) >>> 0); // 53dc05: mov edx, dword ptr [edi + 0xc]
        { pc = 7; continue; }
      case 7: // 53dc08
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc08, R); }
        eax = m.s32((esp + 0x220 /*arg3*/) >>> 0); // 53dc08: mov eax, dword ptr [esp + 0x220]
        m.w8((ebx) >>> 0, 0x0); // 53dc0f: mov byte ptr [ebx], 0
        eax = (eax & 0xff) | 0; // 53dc12: and eax, 0xff
        eax = ((eax - 1) | 0) | 0; // 53dc17: dec eax
        fa = eax; fb = 0x6; fk = 2; // 53dc18: cmp eax, 6
        if ((fa >>> 0) > (fb >>> 0)) { pc = 95; break out; } // 53dc1b: ja 0x53e073
        { pc = 8; continue; }
      case 8: // 53dc21
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc21, R); }
        pc = JT_53dc21[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 0) break out; continue; // 53dc21: jmp dword ptr [eax*4 + 0x53e118]
      case 9: // 53dc28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc28, R); }
        fr = (edx & edx) | 0; fk = 10; // 53dc28: test edx, edx
        if (fr === 0) { pc = 11; continue; } // 53dc2a: je 0x53dc3a
        { pc = 10; continue; }
      case 10: // 53dc2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc2c, R); }
        edi = edx; // 53dc2c: mov edi, edx
        ecx = (ecx | -1) | 0; // 53dc2e: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dc31: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dc33: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dc35: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dc37: dec ecx
        if (fr !== 0) { pc = 18; continue; } // 53dc38: jne 0x53dc9e
        { pc = 11; continue; }
      case 11: // 53dc3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc3a, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53dc3a: test ebp, ebp
        if (fr === 0) { pc = 69; continue; } // 53dc3c: je 0x53df58
        { pc = 12; continue; }
      case 12: // 53dc42
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc42, R); }
        edi = ebp; // 53dc42: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53dc44: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dc47: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dc49: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dc4b: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dc4d: dec ecx
        if (fr === 0) { pc = 69; continue; } // 53dc4e: je 0x53df58
        { pc = 13; continue; }
      case 13: // 53dc54
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc54, R); }
        fr = (esi & esi) | 0; fk = 10; // 53dc54: test esi, esi
        if (fr === 0) { pc = 72; continue; } // 53dc56: je 0x53df6e
        { pc = 14; continue; }
      case 14: // 53dc5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc5c, R); }
        edi = esi; // 53dc5c: mov edi, esi
        fr = (ecx | -1) | 0; fk = 10; ecx = (fr) | 0; // 53dc5e: or ecx, 0xffffffff
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dc61: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dc63: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dc65: dec ecx
        if (fr === 0) { pc = 69; continue; } // 53dc66: je 0x53df58
        { pc = 15; continue; }
      case 15: // 53dc6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc6c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53dc6c: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 53dc6d: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x98f0b8); // 53dc6e: push 0x98f0b8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53dc73: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dc74: call 0x944c9f
        esp = ((esp + 0x10) | 0) | 0; // 53dc79: add esp, 0x10
        eax = 0x1; // 53dc7c: mov eax, 1
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dc81: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dc82: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dc83: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dc84: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53dc85: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53dc8b: ret
      case 16: // 53dc8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc8c, R); }
        fr = (edx & edx) | 0; fk = 10; // 53dc8c: test edx, edx
        if (fr === 0) { pc = 20; continue; } // 53dc8e: je 0x53dccd
        { pc = 17; continue; }
      case 17: // 53dc90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc90, R); }
        edi = edx; // 53dc90: mov edi, edx
        ecx = (ecx | -1) | 0; // 53dc92: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dc95: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dc97: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dc99: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dc9b: dec ecx
        if (fr === 0) { pc = 20; continue; } // 53dc9c: je 0x53dccd
        { pc = 18; continue; }
      case 18: // 53dc9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dc9e, R); }
        edi = edx; // 53dc9e: mov edi, edx
        { pc = 19; continue; }
      case 19: // 53dca0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dca0, R); }
        ecx = (ecx | -1) | 0; // 53dca0: or ecx, 0xffffffff
        eax = 0; // 53dca3: xor eax, eax
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dca5: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dca7: not ecx
        edi = ((edi - ecx) | 0) | 0; // 53dca9: sub edi, ecx
        eax = 0x1; // 53dcab: mov eax, 1
        edx = ecx; // 53dcb0: mov edx, ecx
        esi = edi; // 53dcb2: mov esi, edi
        edi = ebx; // 53dcb4: mov edi, ebx
        ecx = ((ecx >>> 2) | 0) | 0; // 53dcb6: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dcb9: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = edx; // 53dcbb: mov ecx, edx
        ecx = (ecx & 0x3) | 0; // 53dcbd: and ecx, 3
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dcc0: rep movsb byte ptr es:[edi], byte ptr [esi]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dcc2: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dcc3: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dcc4: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dcc5: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53dcc6: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53dccc: ret
      case 20: // 53dccd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dccd, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53dccd: test ebp, ebp
        if (fr === 0) { pc = 25; continue; } // 53dccf: je 0x53dd17
        { pc = 21; continue; }
      case 21: // 53dcd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dcd1, R); }
        edi = ebp; // 53dcd1: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53dcd3: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dcd6: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dcd8: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dcda: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dcdc: dec ecx
        if (fr === 0) { pc = 25; continue; } // 53dcdd: je 0x53dd17
        { pc = 22; continue; }
      case 22: // 53dcdf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dcdf, R); }
        fr = (esi & esi) | 0; fk = 10; // 53dcdf: test esi, esi
        if (fr === 0) { pc = 74; continue; } // 53dce1: je 0x53df84
        { pc = 23; continue; }
      case 23: // 53dce7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dce7, R); }
        edi = esi; // 53dce7: mov edi, esi
        fr = (ecx | -1) | 0; fk = 10; ecx = (fr) | 0; // 53dce9: or ecx, 0xffffffff
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dcec: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dcee: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dcf0: dec ecx
        if (fr === 0) { pc = 25; continue; } // 53dcf1: je 0x53dd17
        { pc = 24; continue; }
      case 24: // 53dcf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dcf3, R); }
        eax = (((m.u8((ebp) >>> 0)) << 24 >> 24)) | 0; // 53dcf3: movsx eax, byte ptr [ebp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53dcf7: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53dcf8: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b7410); // 53dcf9: push 0x9b7410
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53dcfe: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dcff: call 0x944c9f
        esp = ((esp + 0x10) | 0) | 0; // 53dd04: add esp, 0x10
        eax = 0x1; // 53dd07: mov eax, 1
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd0c: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd0d: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd0e: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd0f: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53dd10: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53dd16: ret
      case 25: // 53dd17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd17, R); }
        fr = (esi & esi) | 0; fk = 10; // 53dd17: test esi, esi
        if (fr === 0) { pc = 74; continue; } // 53dd19: je 0x53df84
        { pc = 26; continue; }
      case 26: // 53dd1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd1f, R); }
        edi = esi; // 53dd1f: mov edi, esi
        ecx = (ecx | -1) | 0; // 53dd21: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dd24: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dd26: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dd28: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dd2a: dec ecx
        if (fr === 0) { pc = 74; continue; } // 53dd2b: je 0x53df84
        { pc = 27; continue; }
      case 27: // 53dd31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd31, R); }
        edi = esi; // 53dd31: mov edi, esi
        { pc = 19; continue; } // 53dd33: jmp 0x53dca0
      case 28: // 53dd38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd38, R); }
        fr = (edx & edx) | 0; fk = 10; // 53dd38: test edx, edx
        if (fr === 0) { pc = 31; continue; } // 53dd3a: je 0x53dd4e
        { pc = 29; continue; }
      case 29: // 53dd3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd3c, R); }
        edi = edx; // 53dd3c: mov edi, edx
        ecx = (ecx | -1) | 0; // 53dd3e: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dd41: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dd43: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dd45: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dd47: dec ecx
        if (fr === 0) { pc = 31; continue; } // 53dd48: je 0x53dd4e
        { pc = 30; continue; }
      case 30: // 53dd4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd4a, R); }
        edi = edx; // 53dd4a: mov edi, edx
        { pc = 42; continue; } // 53dd4c: jmp 0x53ddc5
      case 31: // 53dd4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd4e, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53dd4e: test ebp, ebp
        if (fr === 0) { pc = 36; continue; } // 53dd50: je 0x53dd90
        { pc = 32; continue; }
      case 32: // 53dd52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd52, R); }
        edi = ebp; // 53dd52: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53dd54: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dd57: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dd59: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dd5b: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dd5d: dec ecx
        if (fr === 0) { pc = 36; continue; } // 53dd5e: je 0x53dd90
        { pc = 33; continue; }
      case 33: // 53dd60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd60, R); }
        fr = (esi & esi) | 0; fk = 10; // 53dd60: test esi, esi
        if (fr === 0) { pc = 39; continue; } // 53dd62: je 0x53dda9
        { pc = 34; continue; }
      case 34: // 53dd64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd64, R); }
        edi = esi; // 53dd64: mov edi, esi
        fr = (ecx | -1) | 0; fk = 10; ecx = (fr) | 0; // 53dd66: or ecx, 0xffffffff
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dd69: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dd6b: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dd6d: dec ecx
        if (fr === 0) { pc = 36; continue; } // 53dd6e: je 0x53dd90
        { pc = 35; continue; }
      case 35: // 53dd70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd70, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 53dd70: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53dd71: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x98f6ac); // 53dd72: push 0x98f6ac
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53dd77: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dd78: call 0x944c9f
        esp = ((esp + 0x10) | 0) | 0; // 53dd7d: add esp, 0x10
        eax = 0x1; // 53dd80: mov eax, 1
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd85: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd86: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd87: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dd88: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53dd89: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53dd8f: ret
      case 36: // 53dd90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd90, R); }
        fr = (esi & esi) | 0; fk = 10; // 53dd90: test esi, esi
        if (fr === 0) { pc = 39; continue; } // 53dd92: je 0x53dda9
        { pc = 37; continue; }
      case 37: // 53dd94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dd94, R); }
        edi = esi; // 53dd94: mov edi, esi
        ecx = (ecx | -1) | 0; // 53dd96: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dd99: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dd9b: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dd9d: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dd9f: dec ecx
        if (fr === 0) { pc = 39; continue; } // 53dda0: je 0x53dda9
        { pc = 38; continue; }
      case 38: // 53dda2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dda2, R); }
        edi = esi; // 53dda2: mov edi, esi
        { pc = 77; continue; } // 53dda4: jmp 0x53df98
      case 39: // 53dda9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dda9, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53dda9: test ebp, ebp
        if (fr === 0) { pc = 78; continue; } // 53ddab: je 0x53dfb5
        { pc = 40; continue; }
      case 40: // 53ddb1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ddb1, R); }
        edi = ebp; // 53ddb1: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53ddb3: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53ddb6: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53ddb8: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53ddba: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53ddbc: dec ecx
        if (fr === 0) { pc = 78; continue; } // 53ddbd: je 0x53dfb5
        { pc = 41; continue; }
      case 41: // 53ddc3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ddc3, R); }
        edi = ebp; // 53ddc3: mov edi, ebp
        { pc = 42; continue; }
      case 42: // 53ddc5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ddc5, R); }
        ecx = (ecx | -1) | 0; // 53ddc5: or ecx, 0xffffffff
        eax = 0; // 53ddc8: xor eax, eax
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53ddca: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53ddcc: not ecx
        edi = ((edi - ecx) | 0) | 0; // 53ddce: sub edi, ecx
        eax = 0x1; // 53ddd0: mov eax, 1
        edx = ecx; // 53ddd5: mov edx, ecx
        esi = edi; // 53ddd7: mov esi, edi
        edi = ebx; // 53ddd9: mov edi, ebx
        ecx = ((ecx >>> 2) | 0) | 0; // 53dddb: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53ddde: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = edx; // 53dde0: mov ecx, edx
        ecx = (ecx & 0x3) | 0; // 53dde2: and ecx, 3
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dde5: rep movsb byte ptr es:[edi], byte ptr [esi]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dde7: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dde8: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dde9: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53ddea: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53ddeb: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53ddf1: ret
      case 43: // 53ddf2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ddf2, R); }
        fr = (edx & edx) | 0; fk = 10; // 53ddf2: test edx, edx
        if (fr === 0) { pc = 46; continue; } // 53ddf4: je 0x53de0b
        { pc = 44; continue; }
      case 44: // 53ddf6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53ddf6, R); }
        edi = edx; // 53ddf6: mov edi, edx
        ecx = (ecx | -1) | 0; // 53ddf8: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53ddfb: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53ddfd: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53ddff: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53de01: dec ecx
        if (fr === 0) { pc = 46; continue; } // 53de02: je 0x53de0b
        { pc = 45; continue; }
      case 45: // 53de04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de04, R); }
        edi = edx; // 53de04: mov edi, edx
        { pc = 77; continue; } // 53de06: jmp 0x53df98
      case 46: // 53de0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de0b, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53de0b: test ebp, ebp
        if (fr === 0) { pc = 51; continue; } // 53de0d: je 0x53de55
        { pc = 47; continue; }
      case 47: // 53de0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de0f, R); }
        edi = ebp; // 53de0f: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53de11: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53de14: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53de16: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53de18: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53de1a: dec ecx
        if (fr === 0) { pc = 51; continue; } // 53de1b: je 0x53de55
        { pc = 48; continue; }
      case 48: // 53de1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de1d, R); }
        fr = (esi & esi) | 0; fk = 10; // 53de1d: test esi, esi
        if (fr === 0) { pc = 74; continue; } // 53de1f: je 0x53df84
        { pc = 49; continue; }
      case 49: // 53de25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de25, R); }
        edi = esi; // 53de25: mov edi, esi
        fr = (ecx | -1) | 0; fk = 10; ecx = (fr) | 0; // 53de27: or ecx, 0xffffffff
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53de2a: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53de2c: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53de2e: dec ecx
        if (fr === 0) { pc = 51; continue; } // 53de2f: je 0x53de55
        { pc = 50; continue; }
      case 50: // 53de31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de31, R); }
        ecx = (((m.u8((ebp) >>> 0)) << 24 >> 24)) | 0; // 53de31: movsx ecx, byte ptr [ebp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53de35: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53de36: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b7408); // 53de37: push 0x9b7408
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53de3c: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53de3d: call 0x944c9f
        esp = ((esp + 0x10) | 0) | 0; // 53de42: add esp, 0x10
        eax = 0x1; // 53de45: mov eax, 1
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de4a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de4b: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de4c: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de4d: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53de4e: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53de54: ret
      case 51: // 53de55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de55, R); }
        fr = (esi & esi) | 0; fk = 10; // 53de55: test esi, esi
        if (fr === 0) { pc = 74; continue; } // 53de57: je 0x53df84
        { pc = 52; continue; }
      case 52: // 53de5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de5d, R); }
        edi = esi; // 53de5d: mov edi, esi
        ecx = (ecx | -1) | 0; // 53de5f: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53de62: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53de64: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53de66: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53de68: dec ecx
        if (fr === 0) { pc = 74; continue; } // 53de69: je 0x53df84
        { pc = 53; continue; }
      case 53: // 53de6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de6f, R); }
        edi = esi; // 53de6f: mov edi, esi
        ecx = (ecx | -1) | 0; // 53de71: or ecx, 0xffffffff
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53de74: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53de76: not ecx
        edi = ((edi - ecx) | 0) | 0; // 53de78: sub edi, ecx
        eax = 0x1; // 53de7a: mov eax, 1
        edx = ecx; // 53de7f: mov edx, ecx
        esi = edi; // 53de81: mov esi, edi
        edi = ebx; // 53de83: mov edi, ebx
        ecx = ((ecx >>> 2) | 0) | 0; // 53de85: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53de88: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = edx; // 53de8a: mov ecx, edx
        ecx = (ecx & 0x3) | 0; // 53de8c: and ecx, 3
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53de8f: rep movsb byte ptr es:[edi], byte ptr [esi]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de91: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de92: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de93: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53de94: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53de95: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53de9b: ret
      case 54: // 53de9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53de9c, R); }
        fr = (edx & edx) | 0; fk = 10; // 53de9c: test edx, edx
        if (fr === 0) { pc = 57; continue; } // 53de9e: je 0x53deb2
        { pc = 55; continue; }
      case 55: // 53dea0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dea0, R); }
        edi = edx; // 53dea0: mov edi, edx
        ecx = (ecx | -1) | 0; // 53dea2: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dea5: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dea7: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dea9: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53deab: dec ecx
        if (fr === 0) { pc = 57; continue; } // 53deac: je 0x53deb2
        { pc = 56; continue; }
      case 56: // 53deae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53deae, R); }
        edi = edx; // 53deae: mov edi, edx
        { pc = 63; continue; } // 53deb0: jmp 0x53df05
      case 57: // 53deb2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53deb2, R); }
        fr = (esi & esi) | 0; fk = 10; // 53deb2: test esi, esi
        if (fr === 0) { pc = 60; continue; } // 53deb4: je 0x53def1
        { pc = 58; continue; }
      case 58: // 53deb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53deb6, R); }
        edi = esi; // 53deb6: mov edi, esi
        ecx = (ecx | -1) | 0; // 53deb8: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53debb: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53debd: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53debf: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dec1: dec ecx
        if (fr === 0) { pc = 60; continue; } // 53dec2: je 0x53def1
        { pc = 59; continue; }
      case 59: // 53dec4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dec4, R); }
        edi = esi; // 53dec4: mov edi, esi
        ecx = (ecx | -1) | 0; // 53dec6: or ecx, 0xffffffff
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dec9: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53decb: not ecx
        edi = ((edi - ecx) | 0) | 0; // 53decd: sub edi, ecx
        eax = ecx; // 53decf: mov eax, ecx
        esi = edi; // 53ded1: mov esi, edi
        edi = ebx; // 53ded3: mov edi, ebx
        ecx = ((ecx >>> 2) | 0) | 0; // 53ded5: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53ded8: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = eax; // 53deda: mov ecx, eax
        eax = 0x1; // 53dedc: mov eax, 1
        ecx = (ecx & 0x3) | 0; // 53dee1: and ecx, 3
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dee4: rep movsb byte ptr es:[edi], byte ptr [esi]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dee6: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dee7: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dee8: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dee9: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53deea: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53def0: ret
      case 60: // 53def1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53def1, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53def1: test ebp, ebp
        if (fr === 0) { pc = 64; continue; } // 53def3: je 0x53df22
        { pc = 61; continue; }
      case 61: // 53def5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53def5, R); }
        edi = ebp; // 53def5: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53def7: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53defa: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53defc: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53defe: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53df00: dec ecx
        if (fr === 0) { pc = 64; continue; } // 53df01: je 0x53df22
        { pc = 62; continue; }
      case 62: // 53df03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df03, R); }
        edi = ebp; // 53df03: mov edi, ebp
        { pc = 63; continue; }
      case 63: // 53df05
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df05, R); }
        ecx = (ecx | -1) | 0; // 53df05: or ecx, 0xffffffff
        eax = 0; // 53df08: xor eax, eax
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53df0a: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df0c: not ecx
        edi = ((edi - ecx) | 0) | 0; // 53df0e: sub edi, ecx
        edx = ecx; // 53df10: mov edx, ecx
        esi = edi; // 53df12: mov esi, edi
        edi = ebx; // 53df14: mov edi, ebx
        ecx = ((ecx >>> 2) | 0) | 0; // 53df16: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53df19: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = edx; // 53df1b: mov ecx, edx
        ecx = (ecx & 0x3) | 0; // 53df1d: and ecx, 3
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53df20: rep movsb byte ptr es:[edi], byte ptr [esi]
        { pc = 64; continue; }
      case 64: // 53df22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df22, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53df22: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53df23: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53df24: pop ebp
        eax = 0x1; // 53df25: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53df2a: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53df2b: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53df31: ret
      case 65: // 53df32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df32, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53df32: test ebp, ebp
        if (fr === 0) { pc = 69; continue; } // 53df34: je 0x53df58
        { pc = 66; continue; }
      case 66: // 53df36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df36, R); }
        edi = ebp; // 53df36: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53df38: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53df3b: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53df3d: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df3f: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53df41: dec ecx
        if (fr === 0) { pc = 69; continue; } // 53df42: je 0x53df58
        { pc = 67; continue; }
      case 67: // 53df44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df44, R); }
        fr = (esi & esi) | 0; fk = 10; // 53df44: test esi, esi
        if (fr === 0) { pc = 72; continue; } // 53df46: je 0x53df6e
        { pc = 68; continue; }
      case 68: // 53df48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df48, R); }
        edi = esi; // 53df48: mov edi, esi
        fr = (ecx | -1) | 0; fk = 10; ecx = (fr) | 0; // 53df4a: or ecx, 0xffffffff
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53df4d: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df4f: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53df51: dec ecx
        if (fr !== 0) { pc = 15; continue; } // 53df52: jne 0x53dc6c
        { pc = 69; continue; }
      case 69: // 53df58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df58, R); }
        fr = (esi & esi) | 0; fk = 10; // 53df58: test esi, esi
        if (fr === 0) { pc = 72; continue; } // 53df5a: je 0x53df6e
        { pc = 70; continue; }
      case 70: // 53df5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df5c, R); }
        edi = esi; // 53df5c: mov edi, esi
        ecx = (ecx | -1) | 0; // 53df5e: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53df61: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53df63: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df65: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53df67: dec ecx
        if (fr === 0) { pc = 72; continue; } // 53df68: je 0x53df6e
        { pc = 71; continue; }
      case 71: // 53df6a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df6a, R); }
        edi = esi; // 53df6a: mov edi, esi
        { pc = 77; continue; } // 53df6c: jmp 0x53df98
      case 72: // 53df6e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df6e, R); }
        fr = (edx & edx) | 0; fk = 10; // 53df6e: test edx, edx
        if (fr === 0) { pc = 74; continue; } // 53df70: je 0x53df84
        { pc = 73; continue; }
      case 73: // 53df72
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df72, R); }
        edi = edx; // 53df72: mov edi, edx
        ecx = (ecx | -1) | 0; // 53df74: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53df77: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53df79: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df7b: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53df7d: dec ecx
        if (fr !== 0) { pc = 18; continue; } // 53df7e: jne 0x53dc9e
        { pc = 74; continue; }
      case 74: // 53df84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df84, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53df84: test ebp, ebp
        if (fr === 0) { pc = 78; continue; } // 53df86: je 0x53dfb5
        { pc = 75; continue; }
      case 75: // 53df88
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df88, R); }
        edi = ebp; // 53df88: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53df8a: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53df8d: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53df8f: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df91: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53df93: dec ecx
        if (fr === 0) { pc = 78; continue; } // 53df94: je 0x53dfb5
        { pc = 76; continue; }
      case 76: // 53df96
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df96, R); }
        edi = ebp; // 53df96: mov edi, ebp
        { pc = 77; continue; }
      case 77: // 53df98
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53df98, R); }
        ecx = (ecx | -1) | 0; // 53df98: or ecx, 0xffffffff
        eax = 0; // 53df9b: xor eax, eax
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53df9d: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53df9f: not ecx
        edi = ((edi - ecx) | 0) | 0; // 53dfa1: sub edi, ecx
        eax = ecx; // 53dfa3: mov eax, ecx
        esi = edi; // 53dfa5: mov esi, edi
        edi = ebx; // 53dfa7: mov edi, ebx
        ecx = ((ecx >>> 2) | 0) | 0; // 53dfa9: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dfac: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = eax; // 53dfae: mov ecx, eax
        ecx = (ecx & 0x3) | 0; // 53dfb0: and ecx, 3
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 53dfb3: rep movsb byte ptr es:[edi], byte ptr [esi]
        { pc = 78; continue; }
      case 78: // 53dfb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfb5, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dfb5: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dfb6: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dfb7: pop ebp
        eax = 0x1; // 53dfb8: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53dfbd: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53dfbe: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53dfc4: ret
      case 79: // 53dfc5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfc5, R); }
        fr = (edx & edx) | 0; fk = 10; // 53dfc5: test edx, edx
        if (fr === 0) { pc = 82; continue; } // 53dfc7: je 0x53dfdd
        { pc = 80; continue; }
      case 80: // 53dfc9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfc9, R); }
        edi = edx; // 53dfc9: mov edi, edx
        ecx = (ecx | -1) | 0; // 53dfcb: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dfce: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dfd0: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dfd2: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dfd4: dec ecx
        if (fr === 0) { pc = 82; continue; } // 53dfd5: je 0x53dfdd
        { pc = 81; continue; }
      case 81: // 53dfd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfd7, R); }
        ecx = (((m.u8((edx) >>> 0)) << 24 >> 24)) | 0; // 53dfd7: movsx ecx, byte ptr [edx]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53dfda: push ecx
        { pc = 93; break out; } // 53dfdb: jmp 0x53e055
      case 82: // 53dfdd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfdd, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53dfdd: test ebp, ebp
        if (fr === 0) { pc = 87; continue; } // 53dfdf: je 0x53e026
        { pc = 83; continue; }
      case 83: // 53dfe1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfe1, R); }
        edi = ebp; // 53dfe1: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53dfe3: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53dfe6: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dfe8: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dfea: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dfec: dec ecx
        if (fr === 0) { pc = 87; continue; } // 53dfed: je 0x53e026
        { pc = 84; continue; }
      case 84: // 53dfef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfef, R); }
        fr = (esi & esi) | 0; fk = 10; // 53dfef: test esi, esi
        if (fr === 0) { pc = 90; continue; } // 53dff1: je 0x53e03e
        { pc = 85; continue; }
      case 85: // 53dff3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dff3, R); }
        edi = esi; // 53dff3: mov edi, esi
        fr = (ecx | -1) | 0; fk = 10; ecx = (fr) | 0; // 53dff5: or ecx, 0xffffffff
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53dff8: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53dffa: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53dffc: dec ecx
        if (fr === 0) { pc = 87; continue; } // 53dffd: je 0x53e026
        { pc = 86; continue; }
      case 86: // 53dfff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dfff, R); }
        edx = (((m.u8((esi) >>> 0)) << 24 >> 24)) | 0; // 53dfff: movsx edx, byte ptr [esi]
        eax = (((m.u8((ebp) >>> 0)) << 24 >> 24)) | 0; // 53e002: movsx eax, byte ptr [ebp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53e006: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53e007: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b7400); // 53e008: push 0x9b7400
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53e00d: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e00e: call 0x944c9f
        esp = ((esp + 0x10) | 0) | 0; // 53e013: add esp, 0x10
        eax = 0x1; // 53e016: mov eax, 1
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e01b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e01c: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e01d: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e01e: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53e01f: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53e025: ret
      case 87: // 53e026
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e026, R); }
        fr = (esi & esi) | 0; fk = 10; // 53e026: test esi, esi
        if (fr === 0) { pc = 90; continue; } // 53e028: je 0x53e03e
        { pc = 88; continue; }
      case 88: // 53e02a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e02a, R); }
        edi = esi; // 53e02a: mov edi, esi
        ecx = (ecx | -1) | 0; // 53e02c: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53e02f: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53e031: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53e033: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53e035: dec ecx
        if (fr === 0) { pc = 90; continue; } // 53e036: je 0x53e03e
        { pc = 89; continue; }
      case 89: // 53e038
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e038, R); }
        ecx = (((m.u8((esi) >>> 0)) << 24 >> 24)) | 0; // 53e038: movsx ecx, byte ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53e03b: push ecx
        { pc = 93; break out; } // 53e03c: jmp 0x53e055
      case 90: // 53e03e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e03e, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53e03e: test ebp, ebp
        if (fr === 0) { pc = 94; break out; } // 53e040: je 0x53e063
        { pc = 91; break out; }
      default: throw new Error(`f_53dba0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_53dba0_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 91: // 53e042
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e042, R); }
        edi = ebp; // 53e042: mov edi, ebp
        ecx = (ecx | -1) | 0; // 53e044: or ecx, 0xffffffff
        eax = 0; fr = 0; fk = 10; // 53e047: xor eax, eax
        SETF(R, fk, fa, fb, fr); R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('repne scasb'); ecx = R.ecx; esi = R.esi; edi = R.edi; fr = RAWF(R); fk = 20; // 53e049: repne scasb al, byte ptr es:[edi]
        ecx = ((~ecx) | 0) | 0; // 53e04b: not ecx
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 53e04d: dec ecx
        if (fr === 0) { pc = 94; continue; } // 53e04e: je 0x53e063
        { pc = 92; continue; }
      case 92: // 53e050
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e050, R); }
        edx = (((m.u8((ebp) >>> 0)) << 24 >> 24)) | 0; // 53e050: movsx edx, byte ptr [ebp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53e054: push edx
        { pc = 93; continue; }
      case 93: // 53e055
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e055, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x99ec1c); // 53e055: push 0x99ec1c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53e05a: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e05b: call 0x944c9f
        esp = ((esp + 0xc) | 0) | 0; // 53e060: add esp, 0xc
        { pc = 94; continue; }
      case 94: // 53e063
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e063, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e063: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e064: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e065: pop ebp
        eax = 0x1; // 53e066: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e06b: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53e06c: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53e072: ret
      case 95: // 53e073
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e073, R); }
        eax = (((esp + 0x10) | 0)) | 0; // 53e073: lea eax, [esp + 0x10]
        ecx = (((esp + 0x110) | 0)) | 0; // 53e077: lea ecx, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53e07e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53e07f: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53e080: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53e082: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53e084: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e089: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53e08e: add esp, 0x14
        edx = (((esp + 0x10) | 0)) | 0; // 53e091: lea edx, [esp + 0x10]
        eax = (((esp + 0x110) | 0)) | 0; // 53e095: lea eax, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3cb9); // 53e09c: push 0x3cb9
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53e0a1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53e0a2: push eax
        { pc = 97; continue; } // 53e0a3: jmp 0x53e0d5
      case 96: // 53e0a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e0a5, R); }
        ecx = (((esp + 0x110) | 0)) | 0; // 53e0a5: lea ecx, [esp + 0x110]
        edx = (((esp + 0x10) | 0)) | 0; // 53e0ac: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53e0b0: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53e0b1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53e0b2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53e0b4: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 53e0b6: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e0bb: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 53e0c0: add esp, 0x14
        eax = (((esp + 0x110) | 0)) | 0; // 53e0c3: lea eax, [esp + 0x110]
        ecx = (((esp + 0x10) | 0)) | 0; // 53e0ca: lea ecx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3c3e); // 53e0ce: push 0x3c3e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53e0d3: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 53e0d4: push ecx
        { pc = 97; continue; }
      case 97: // 53e0d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53e0d5, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e0d5: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53e0da: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 53e0db: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53e0e0: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e0e5: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53e0ea: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 53e0ec: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 53e0f1: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53e0f6: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 53e0fb: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 53e0fe: mov dword ptr [0xb67a34], 0
        eax = 0; // 53e108: xor eax, eax
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e10a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e10b: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e10c: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53e10d: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 53e10e: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53e114: ret
      default: throw new Error(`f_53dba0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53dba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_53dba0_0, f_53dba0_1];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_53dba0: blok ${pc}`);
  return R.rv;
}
f_53dba0.shared = true;
