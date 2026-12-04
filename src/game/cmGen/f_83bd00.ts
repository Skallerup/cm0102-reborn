// 0x83bd00 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 46 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE, ROT } from './x86';
import { SETF } from './lift';

const RO_83be3c_1u = [0x0, 0x1, 0x7, 0x2, 0x7, 0x7, 0x7, 0x3, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x4, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x5, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x6, 0x7b, 0xbd, 0x83, 0x0, 0x80, 0xbd, 0x83, 0x0, 0x85, 0xbd, 0x83, 0x0, 0xca, 0xbd, 0x83, 0x0, 0xc5, 0xbd, 0x83, 0x0, 0xcf, 0xbd, 0x83, 0x0, 0xf5, 0xbd, 0x83, 0x0, 0xb, 0xbe, 0x83, 0x0, 0x0, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x1, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x2, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x3, 0x7, 0x7, 0x7, 0x4, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x5, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x6, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90];
const RO_83be9c_1u = [0x0, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x1, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x2, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x3, 0x7, 0x7, 0x7, 0x4, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x5, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x6, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x56, 0x8b, 0x91, 0xdc, 0x0, 0x0, 0x0, 0x57, 0x8b, 0x7c, 0x24, 0xc, 0x6a, 0x0, 0x6a, 0x0, 0x8b, 0x7, 0x8b, 0x4f, 0x73, 0x6a, 0x1, 0x6a, 0x1, 0x8d, 0x34, 0xc0, 0xb8, 0x67, 0x66, 0x66, 0x66, 0x3, 0xf2, 0xf7, 0xe9, 0xc1, 0xfa, 0x2, 0x8b, 0xc2, 0x57, 0xc1, 0xe8, 0x1f, 0x8d, 0x8c, 0x2, 0x94, 0x11, 0x0, 0x0, 0x66, 0x89, 0x4e, 0x5, 0xe8, 0xd2, 0x4a, 0xdc, 0xff, 0x83, 0xc4, 0x14, 0x85, 0xc0, 0x75, 0x42, 0x8b, 0x87, 0xcf, 0x0, 0x0, 0x0, 0x85, 0xc0, 0x74, 0x38, 0x8b, 0x50, 0x69, 0xf, 0xbe, 0x4a, 0x1d, 0xf, 0xbe, 0x50, 0x57, 0xf, 0xbf];
const JT_83bd2d = new Int32Array([6, 7, 8, 9, 10, 11, 12, 43]);
const JT_83bd74 = new Int32Array([16, 17, 18, 31, 30, 32, 39, 43]);

function f_83bd00_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 83bd00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd00, R); }
        eax = (((m.u16((esp + 0x4 /*arg0*/) >>> 0)) << 16 >> 16)) | 0; // 83bd00: movsx eax, word ptr [esp + 4]
        fa = eax; fb = 0x140; fk = 2; // 83bd05: cmp eax, 0x140
        if (fa > fb) { pc = 19; continue; } // 83bd0a: jg 0x83bd8a
        { pc = 1; continue; }
      case 1: // 83bd0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd0c, R); }
        if (fa === fb) { pc = 43; continue; } // 83bd0c: je 0x83be0b
        { pc = 2; continue; }
      case 2: // 83bd12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd12, R); }
        fa = eax; fb = 0x84; fk = 2; // 83bd12: cmp eax, 0x84
        if (fa > fb) { pc = 14; continue; } // 83bd17: jg 0x83bd5c
        { pc = 3; continue; }
      case 3: // 83bd19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd19, R); }
        if (fa === fb) { pc = 13; continue; } // 83bd19: je 0x83bd57
        { pc = 4; continue; }
      case 4: // 83bd1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd1b, R); }
        eax = ((eax - 1) | 0) | 0; // 83bd1b: dec eax
        fa = eax; fb = 0x3f; fk = 2; // 83bd1c: cmp eax, 0x3f
        if ((fa >>> 0) > (fb >>> 0)) { pc = 43; continue; } // 83bd1f: ja 0x83be0b
        { pc = 5; continue; }
      case 5: // 83bd25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd25, R); }
        ecx = 0; // 83bd25: xor ecx, ecx
        ecx = (ecx & -256) | (((ROT(RO_83be3c_1u, 0x83be3c, 1, ((eax + 0x83be3c) | 0))) & 0xff) << 0); // 83bd27: mov cl, byte ptr [eax + 0x83be3c]
        pc = JT_83bd2d[ecx >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 83bd2d: jmp dword ptr [ecx*4 + 0x83be1c]
      case 6: // 83bd34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd34, R); }
        eax = (eax & -256) | (((0) & 0xff) << 0); // 83bd34: xor al, al
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd36: ret 4
      case 7: // 83bd39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd39, R); }
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 83bd39: mov al, 1
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd3b: ret 4
      case 8: // 83bd3e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd3e, R); }
        eax = (eax & -256) | (((0x11) & 0xff) << 0); // 83bd3e: mov al, 0x11
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd40: ret 4
      case 9: // 83bd43
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd43, R); }
        eax = (eax & -256) | (((0x13) & 0xff) << 0); // 83bd43: mov al, 0x13
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd45: ret 4
      case 10: // 83bd48
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd48, R); }
        eax = (eax & -256) | (((0x12) & 0xff) << 0); // 83bd48: mov al, 0x12
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd4a: ret 4
      case 11: // 83bd4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd4d, R); }
        eax = (eax & -256) | (((0x15) & 0xff) << 0); // 83bd4d: mov al, 0x15
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd4f: ret 4
      case 12: // 83bd52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd52, R); }
        eax = (eax & -256) | (((0x14) & 0xff) << 0); // 83bd52: mov al, 0x14
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd54: ret 4
      case 13: // 83bd57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd57, R); }
        eax = (eax & -256) | (((0x2) & 0xff) << 0); // 83bd57: mov al, 2
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd59: ret 4
      case 14: // 83bd5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd5c, R); }
        eax = ((eax + -136) | 0) | 0; // 83bd5c: add eax, 0xffffff78
        fa = eax; fb = 0x98; fk = 2; // 83bd61: cmp eax, 0x98
        if ((fa >>> 0) > (fb >>> 0)) { pc = 43; continue; } // 83bd66: ja 0x83be0b
        { pc = 15; continue; }
      case 15: // 83bd6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd6c, R); }
        edx = 0; // 83bd6c: xor edx, edx
        edx = (edx & -256) | (((ROT(RO_83be9c_1u, 0x83be9c, 1, ((eax + 0x83be9c) | 0))) & 0xff) << 0); // 83bd6e: mov dl, byte ptr [eax + 0x83be9c]
        pc = JT_83bd74[edx >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 83bd74: jmp dword ptr [edx*4 + 0x83be7c]
      case 16: // 83bd7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd7b, R); }
        eax = (eax & -256) | (((0x5) & 0xff) << 0); // 83bd7b: mov al, 5
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd7d: ret 4
      case 17: // 83bd80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd80, R); }
        eax = (eax & -256) | (((0x8) & 0xff) << 0); // 83bd80: mov al, 8
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd82: ret 4
      case 18: // 83bd85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd85, R); }
        eax = (eax & -256) | (((0xb) & 0xff) << 0); // 83bd85: mov al, 0xb
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bd87: ret 4
      case 19: // 83bd8a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd8a, R); }
        fa = eax; fb = 0x410; fk = 2; // 83bd8a: cmp eax, 0x410
        if (fa > fb) { pc = 33; continue; } // 83bd8f: jg 0x83bdd4
        { pc = 20; continue; }
      case 20: // 83bd91
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd91, R); }
        if (fa === fb) { pc = 32; continue; } // 83bd91: je 0x83bdcf
        { pc = 21; continue; }
      case 21: // 83bd93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd93, R); }
        fa = eax; fb = 0x220; fk = 2; // 83bd93: cmp eax, 0x220
        if (fa > fb) { pc = 27; continue; } // 83bd98: jg 0x83bdb2
        { pc = 22; continue; }
      case 22: // 83bd9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd9a, R); }
        if (fa === fb) { pc = 39; continue; } // 83bd9a: je 0x83bdf5
        { pc = 23; continue; }
      case 23: // 83bd9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bd9c, R); }
        fa = eax; fb = 0x204; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bd9c: sub eax, 0x204
        if (fa === fb) { pc = 31; continue; } // 83bda1: je 0x83bdca
        { pc = 24; continue; }
      case 24: // 83bda3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bda3, R); }
        fa = eax; fb = 0x4; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bda3: sub eax, 4
        if (fa === fb) { pc = 30; continue; } // 83bda6: je 0x83bdc5
        { pc = 25; continue; }
      case 25: // 83bda8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bda8, R); }
        fa = eax; fb = 0x8; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bda8: sub eax, 8
        if (fa === fb) { pc = 32; continue; } // 83bdab: je 0x83bdcf
        { pc = 26; continue; }
      case 26: // 83bdad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdad, R); }
        eax = (eax & -256) | (((0xe) & 0xff) << 0); // 83bdad: mov al, 0xe
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdaf: ret 4
      case 27: // 83bdb2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdb2, R); }
        fa = eax; fb = 0x240; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bdb2: sub eax, 0x240
        if (fa === fb) { pc = 43; continue; } // 83bdb7: je 0x83be0b
        { pc = 28; continue; }
      case 28: // 83bdb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdb9, R); }
        fa = eax; fb = 0x1c4; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bdb9: sub eax, 0x1c4
        if (fa === fb) { pc = 31; continue; } // 83bdbe: je 0x83bdca
        { pc = 29; continue; }
      case 29: // 83bdc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdc0, R); }
        fa = eax; fb = 0x4; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bdc0: sub eax, 4
        if (fa !== fb) { pc = 43; continue; } // 83bdc3: jne 0x83be0b
        { pc = 30; continue; }
      case 30: // 83bdc5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdc5, R); }
        eax = (eax & -256) | (((0x6) & 0xff) << 0); // 83bdc5: mov al, 6
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdc7: ret 4
      case 31: // 83bdca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdca, R); }
        eax = (eax & -256) | (((0x4) & 0xff) << 0); // 83bdca: mov al, 4
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdcc: ret 4
      case 32: // 83bdcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdcf, R); }
        eax = (eax & -256) | (((0x9) & 0xff) << 0); // 83bdcf: mov al, 9
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdd1: ret 4
      case 33: // 83bdd4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdd4, R); }
        fa = eax; fb = 0x808; fk = 2; // 83bdd4: cmp eax, 0x808
        if (fa > fb) { pc = 41; continue; } // 83bdd9: jg 0x83bdff
        { pc = 34; continue; }
      case 34: // 83bddb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bddb, R); }
        if (fa === fb) { pc = 40; continue; } // 83bddb: je 0x83bdfa
        { pc = 35; continue; }
      case 35: // 83bddd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bddd, R); }
        fa = eax; fb = 0x420; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bddd: sub eax, 0x420
        if (fa === fb) { pc = 39; continue; } // 83bde2: je 0x83bdf5
        { pc = 36; continue; }
      case 36: // 83bde4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bde4, R); }
        fa = eax; fb = 0x20; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bde4: sub eax, 0x20
        if (fa === fb) { pc = 43; continue; } // 83bde7: je 0x83be0b
        { pc = 37; continue; }
      case 37: // 83bde9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bde9, R); }
        fa = eax; fb = 0x3c4; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bde9: sub eax, 0x3c4
        if (fa !== fb) { pc = 43; continue; } // 83bdee: jne 0x83be0b
        { pc = 38; continue; }
      case 38: // 83bdf0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdf0, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 83bdf0: mov al, 3
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdf2: ret 4
      case 39: // 83bdf5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdf5, R); }
        eax = (eax & -256) | (((0xc) & 0xff) << 0); // 83bdf5: mov al, 0xc
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdf7: ret 4
      case 40: // 83bdfa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdfa, R); }
        eax = (eax & -256) | (((0x7) & 0xff) << 0); // 83bdfa: mov al, 7
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83bdfc: ret 4
      case 41: // 83bdff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83bdff, R); }
        fa = eax; fb = 0x810; fk = 2; eax = ((fa - fb) | 0) | 0; // 83bdff: sub eax, 0x810
        if (fa === fb) { pc = 45; continue; } // 83be04: je 0x83be15
        { pc = 42; continue; }
      case 42: // 83be06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83be06, R); }
        fa = eax; fb = 0x10; fk = 2; eax = ((fa - fb) | 0) | 0; // 83be06: sub eax, 0x10
        if (fa === fb) { pc = 44; continue; } // 83be09: je 0x83be10
        { pc = 43; continue; }
      case 43: // 83be0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83be0b, R); }
        eax = (eax & -256) | (((0xe) & 0xff) << 0); // 83be0b: mov al, 0xe
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83be0d: ret 4
      case 44: // 83be10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83be10, R); }
        eax = (eax & -256) | (((0xd) & 0xff) << 0); // 83be10: mov al, 0xd
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83be12: ret 4
      case 45: // 83be15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83be15, R); }
        eax = (eax & -256) | (((0xa) & 0xff) << 0); // 83be15: mov al, 0xa
        R.retN = 1; R.rv = eax; pc = -1; break out; // 83be17: ret 4
      default: throw new Error(`f_83bd00: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_83bd00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_83bd00_0(R, 0);
  return R.rv;
}
f_83bd00.shared = true;
