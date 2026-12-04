// 0x53d980 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 39 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 53d740=2, 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: false, calleeClean: false };
const CV1 = { n: 1, thisEcx: false, calleeClean: true };
const CV2 = { n: 4, thisEcx: true, calleeClean: true };

function f_53d980_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53d980
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d980, R); }
        eax = m.s32((esp + 0x8 /*arg1*/) >>> 0); // 53d980: mov eax, dword ptr [esp + 8]
        esp = ((esp - 0x10) | 0) | 0; // 53d984: sub esp, 0x10
        fr = (eax & eax) | 0; fk = 10; // 53d987: test eax, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 53d989: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 53d98a: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53d98b: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 53d98c: push edi
        if (fr !== 0) { pc = 2; continue; } // 53d98d: jne 0x53d99c
        { pc = 1; continue; }
      case 1: // 53d98f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d98f, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d98f: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d990: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d991: pop ebp
        eax = 0x1; // 53d992: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d997: pop ebx
        esp = ((esp + 0x10) | 0) | 0; // 53d998: add esp, 0x10
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53d99b: ret
      case 2: // 53d99c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d99c, R); }
        ecx = m.s32((esp + 0x24 /*arg0*/) >>> 0); // 53d99c: mov ecx, dword ptr [esp + 0x24]
        ebp = m.s32((ecx + 0x1a) >>> 0); // 53d9a0: mov ebp, dword ptr [ecx + 0x1a]
        fa = ebp; fb = eax; fk = 2; // 53d9a3: cmp ebp, eax
        m.w32((esp + 0x28 /*arg1*/) >>> 0, ebp); // 53d9a5: mov dword ptr [esp + 0x28], ebp
        if (fa === fb) { pc = 38; continue; } // 53d9a9: je 0x53db2a
        { pc = 3; continue; }
      case 3: // 53d9af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9af, R); }
        esi = m.s32((ecx + 0x1e) >>> 0); // 53d9af: mov esi, dword ptr [ecx + 0x1e]
        fa = esi; fb = eax; fk = 2; // 53d9b2: cmp esi, eax
        if (fa === fb) { pc = 38; continue; } // 53d9b4: je 0x53db2a
        { pc = 4; continue; }
      case 4: // 53d9ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9ba, R); }
        ecx = m.s32((esp + 0x2c /*arg2*/) >>> 0); // 53d9ba: mov ecx, dword ptr [esp + 0x2c]
        fr = (ecx & ecx) | 0; fk = 10; // 53d9be: test ecx, ecx
        if (fr !== 0) { pc = 6; continue; } // 53d9c0: jne 0x53d9cf
        { pc = 5; continue; }
      case 5: // 53d9c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9c2, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d9c2: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d9c3: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d9c4: pop ebp
        eax = 0x1; // 53d9c5: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d9ca: pop ebx
        esp = ((esp + 0x10) | 0) | 0; // 53d9cb: add esp, 0x10
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53d9ce: ret
      case 6: // 53d9cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9cf, R); }
        eax = m.s32((eax) >>> 0); // 53d9cf: mov eax, dword ptr [eax]
        edx = m.s32(0x9cf2e4); // 53d9d1: mov edx, dword ptr [0x9cf2e4]
        edi = m.s32(0x9cf45c); // 53d9d7: mov edi, dword ptr [0x9cf45c]
        ebx = m.s32(0x9cf510); // 53d9dd: mov ebx, dword ptr [0x9cf510]
        fa = eax; fb = edx; fk = 2; // 53d9e3: cmp eax, edx
        if (fa === fb) { pc = 11; continue; } // 53d9e5: je 0x53d9ff
        { pc = 7; continue; }
      case 7: // 53d9e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9e7, R); }
        fa = eax; fb = edi; fk = 2; // 53d9e7: cmp eax, edi
        if (fa === fb) { pc = 11; continue; } // 53d9e9: je 0x53d9ff
        { pc = 8; continue; }
      case 8: // 53d9eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9eb, R); }
        fa = eax; fb = ebx; fk = 2; // 53d9eb: cmp eax, ebx
        if (fa === fb) { pc = 11; continue; } // 53d9ed: je 0x53d9ff
        { pc = 9; continue; }
      case 9: // 53d9ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9ef, R); }
        fa = eax; fb = m.s32(0x9cf3e4); fk = 2; // 53d9ef: cmp eax, dword ptr [0x9cf3e4]
        if (fa === fb) { pc = 11; continue; } // 53d9f5: je 0x53d9ff
        { pc = 10; continue; }
      case 10: // 53d9f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9f7, R); }
        fa = eax; fb = m.s32(0x9cf2dc); fk = 2; // 53d9f7: cmp eax, dword ptr [0x9cf2dc]
        if (fa !== fb) { pc = 23; continue; } // 53d9fd: jne 0x53da6a
        { pc = 11; continue; }
      case 11: // 53d9ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d9ff, R); }
        ecx = m.s32((ebp) >>> 0); // 53d9ff: mov ecx, dword ptr [ebp]
        fa = ecx; fb = edx; fk = 2; // 53da02: cmp ecx, edx
        if (fa === fb) { pc = 38; continue; } // 53da04: je 0x53db2a
        { pc = 12; continue; }
      case 12: // 53da0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da0a, R); }
        fa = ecx; fb = edi; fk = 2; // 53da0a: cmp ecx, edi
        if (fa === fb) { pc = 38; continue; } // 53da0c: je 0x53db2a
        { pc = 13; continue; }
      case 13: // 53da12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da12, R); }
        fa = ecx; fb = ebx; fk = 2; // 53da12: cmp ecx, ebx
        if (fa === fb) { pc = 38; continue; } // 53da14: je 0x53db2a
        { pc = 14; continue; }
      case 14: // 53da1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da1a, R); }
        fa = ecx; fb = m.s32(0x9cf2dc); fk = 2; // 53da1a: cmp ecx, dword ptr [0x9cf2dc]
        if (fa === fb) { pc = 38; continue; } // 53da20: je 0x53db2a
        { pc = 15; continue; }
      case 15: // 53da26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da26, R); }
        ebp = m.s32(0x9cf3e4); // 53da26: mov ebp, dword ptr [0x9cf3e4]
        fa = ecx; fb = ebp; fk = 2; // 53da2c: cmp ecx, ebp
        if (fa === fb) { pc = 38; continue; } // 53da2e: je 0x53db2a
        { pc = 16; continue; }
      case 16: // 53da34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da34, R); }
        fr = (esi & esi) | 0; fk = 10; // 53da34: test esi, esi
        if (fr === 0) { pc = 22; continue; } // 53da36: je 0x53da66
        { pc = 17; continue; }
      case 17: // 53da38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da38, R); }
        ecx = m.s32((esi) >>> 0); // 53da38: mov ecx, dword ptr [esi]
        fa = ecx; fb = edx; fk = 2; // 53da3a: cmp ecx, edx
        if (fa === fb) { pc = 38; continue; } // 53da3c: je 0x53db2a
        { pc = 18; continue; }
      case 18: // 53da42
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da42, R); }
        fa = ecx; fb = edi; fk = 2; // 53da42: cmp ecx, edi
        if (fa === fb) { pc = 38; continue; } // 53da44: je 0x53db2a
        { pc = 19; continue; }
      case 19: // 53da4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da4a, R); }
        fa = ecx; fb = ebx; fk = 2; // 53da4a: cmp ecx, ebx
        if (fa === fb) { pc = 38; continue; } // 53da4c: je 0x53db2a
        { pc = 20; continue; }
      case 20: // 53da52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da52, R); }
        fa = ecx; fb = m.s32(0x9cf2dc); fk = 2; // 53da52: cmp ecx, dword ptr [0x9cf2dc]
        if (fa === fb) { pc = 38; continue; } // 53da58: je 0x53db2a
        { pc = 21; continue; }
      case 21: // 53da5e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da5e, R); }
        fa = ecx; fb = ebp; fk = 2; // 53da5e: cmp ecx, ebp
        if (fa === fb) { pc = 38; continue; } // 53da60: je 0x53db2a
        { pc = 22; continue; }
      case 22: // 53da66
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da66, R); }
        ebp = m.s32((esp + 0x28 /*arg1*/) >>> 0); // 53da66: mov ebp, dword ptr [esp + 0x28]
        { pc = 23; continue; }
      case 23: // 53da6a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da6a, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53da6a: test ebp, ebp
        if (fr === 0) { pc = 28; continue; } // 53da6c: je 0x53da95
        { pc = 24; continue; }
      case 24: // 53da6e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da6e, R); }
        edx = m.s32(0x9cf224); // 53da6e: mov edx, dword ptr [0x9cf224]
        esi = m.s32(0x9cf3f4); // 53da74: mov esi, dword ptr [0x9cf3f4]
        fa = eax; fb = edx; fk = 2; // 53da7a: cmp eax, edx
        if (fa === fb) { pc = 26; continue; } // 53da7c: je 0x53da82
        { pc = 25; continue; }
      case 25: // 53da7e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da7e, R); }
        fa = eax; fb = esi; fk = 2; // 53da7e: cmp eax, esi
        if (fa !== fb) { pc = 28; continue; } // 53da80: jne 0x53da95
        { pc = 26; continue; }
      case 26: // 53da82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da82, R); }
        ecx = m.s32((ebp) >>> 0); // 53da82: mov ecx, dword ptr [ebp]
        fa = ecx; fb = edx; fk = 2; // 53da85: cmp ecx, edx
        if (fa === fb) { pc = 38; continue; } // 53da87: je 0x53db2a
        { pc = 27; continue; }
      case 27: // 53da8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da8d, R); }
        fa = ecx; fb = esi; fk = 2; // 53da8d: cmp ecx, esi
        if (fa === fb) { pc = 38; continue; } // 53da8f: je 0x53db2a
        { pc = 28; continue; }
      case 28: // 53da95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da95, R); }
        fa = eax; fb = m.s32(0x9cf360); fk = 2; // 53da95: cmp eax, dword ptr [0x9cf360]
        if (fa !== fb) { pc = 31; continue; } // 53da9b: jne 0x53daae
        { pc = 29; continue; }
      case 29: // 53da9d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53da9d, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 53da9d: test ebp, ebp
        if (fr === 0) { pc = 31; continue; } // 53da9f: je 0x53daae
        { pc = 30; continue; }
      case 30: // 53daa1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53daa1, R); }
        ecx = m.s32((ebp) >>> 0); // 53daa1: mov ecx, dword ptr [ebp]
        edx = m.s32(0x9cf4f0); // 53daa4: mov edx, dword ptr [0x9cf4f0]
        fa = ecx; fb = edx; fk = 2; // 53daaa: cmp ecx, edx
        if (fa === fb) { pc = 38; continue; } // 53daac: je 0x53db2a
        { pc = 31; continue; }
      case 31: // 53daae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53daae, R); }
        fa = eax; fb = m.s32(0x9cf434); fk = 2; // 53daae: cmp eax, dword ptr [0x9cf434]
        if (fa !== fb) { pc = 37; continue; } // 53dab4: jne 0x53db1d
        { pc = 32; continue; }
      case 32: // 53dab6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dab6, R); }
        edx = m.s32((esp + 0x24 /*arg0*/) >>> 0); // 53dab6: mov edx, dword ptr [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53daba: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 53dabc: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d740, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dabd: call 0x53d740
        esp = ((esp + 0x8) | 0) | 0; // 53dac2: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 53dac5: test eax, eax
        if (fr !== 0) { pc = 37; continue; } // 53dac7: jne 0x53db1d
        { pc = 33; continue; }
      case 33: // 53dac9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dac9, R); }
        eax = m.s32((esp + 0x24 /*arg0*/) >>> 0); // 53dac9: mov eax, dword ptr [esp + 0x24]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 53dacd: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 53dad3: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53dad4: call 0x4cf5a0
        esi = eax; // 53dad9: mov esi, eax
        fr = (esi & esi) | 0; fk = 10; // 53dadb: test esi, esi
        if (fr === 0) { pc = 37; continue; } // 53dadd: je 0x53db1d
        { pc = 34; continue; }
      case 34: // 53dadf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53dadf, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 53dadf: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7ce); // 53dae1: push 0x7ce
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 53dae6: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 53dae8: push 1
        ecx = (((esp + 0x28) | 0)) | 0; // 53daea: lea ecx, [esp + 0x28]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549f70, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 53daee: call 0x549f70
        ecx = m.s32((eax) >>> 0); // 53daf3: mov ecx, dword ptr [eax]
        edx = m.s32((eax + 0x4) >>> 0); // 53daf5: mov edx, dword ptr [eax + 4]
        eax = (eax & -65536) | (((m.u16((esi + 0x27) >>> 0)) & 0xffff) << 0); // 53daf8: mov ax, word ptr [esi + 0x27]
        m.w32((esp + 0x10 /*loc10*/) >>> 0, ecx); // 53dafc: mov dword ptr [esp + 0x10], ecx
        m.w32((esp + 0x14 /*locc*/) >>> 0, edx); // 53db00: mov dword ptr [esp + 0x14], edx
        edx = (edx & -65536) | (((m.u16((esp + 0x12 /*loce*/) >>> 0)) & 0xffff) << 0); // 53db04: mov dx, word ptr [esp + 0x12]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 53db09: cmp dx, ax
        if (fa > fb) { pc = 38; continue; } // 53db0c: ja 0x53db2a
        { pc = 35; continue; }
      case 35: // 53db0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53db0e, R); }
        if (fa < fb) { pc = 37; continue; } // 53db0e: jb 0x53db1d
        { pc = 36; continue; }
      case 36: // 53db10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53db10, R); }
        eax = 0; // 53db10: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((esi + 0x25) >>> 0); fk = 1; // 53db12: cmp cx, word ptr [esi + 0x25]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 53db16: setg al
        fr = (eax & eax) | 0; fk = 10; // 53db19: test eax, eax
        if (fr !== 0) { pc = 38; continue; } // 53db1b: jne 0x53db2a
        { pc = 37; continue; }
      case 37: // 53db1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53db1d, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db1d: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db1e: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db1f: pop ebp
        eax = 0x1; // 53db20: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db25: pop ebx
        esp = ((esp + 0x10) | 0) | 0; // 53db26: add esp, 0x10
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53db29: ret
      case 38: // 53db2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53db2a, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db2a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db2b: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db2c: pop ebp
        eax = 0; // 53db2d: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53db2f: pop ebx
        esp = ((esp + 0x10) | 0) | 0; // 53db30: add esp, 0x10
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53db33: ret
      default: throw new Error(`f_53d980: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53d980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_53d980_0(R, 0);
  return R.rv;
}
f_53d980.shared = true;
