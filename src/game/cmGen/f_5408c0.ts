// 0x5408c0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 21 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d980=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 3, thisEcx: false, calleeClean: false };

function f_5408c0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5408c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408c0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5408c0: push esi
        esi = m.s32((esp + 0xc /*arg1*/) >>> 0); // 5408c1: mov esi, dword ptr [esp + 0xc]
        fr = (esi & esi) | 0; fk = 10; // 5408c5: test esi, esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 5408c7: push edi
        if (fr === 0) { pc = 19; continue; } // 5408c8: je 0x540973
        { pc = 1; continue; }
      case 1: // 5408ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408ce, R); }
        edi = m.s32((esp + 0xc /*arg0*/) >>> 0); // 5408ce: mov edi, dword ptr [esp + 0xc]
        eax = m.s32((edi + 0x39) >>> 0); // 5408d2: mov eax, dword ptr [edi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 5408d5: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 5408d7: je 0x5408fd
        { pc = 2; continue; }
      case 2: // 5408d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408d9, R); }
        fa = eax; fb = m.s32((esi + 0x39) >>> 0); fk = 2; // 5408d9: cmp eax, dword ptr [esi + 0x39]
        if (fa !== fb) { pc = 4; continue; } // 5408dc: jne 0x5408e3
        { pc = 3; continue; }
      case 3: // 5408de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408de, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5408de: pop edi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 5408df: xor al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5408e1: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5408e2: ret
      case 4: // 5408e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408e3, R); }
        fr = (eax & eax) | 0; fk = 10; // 5408e3: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 5408e5: je 0x5408fd
        { pc = 5; continue; }
      case 5: // 5408e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408e7, R); }
        ecx = m.s32((esi + 0x39) >>> 0); // 5408e7: mov ecx, dword ptr [esi + 0x39]
        fr = (ecx & ecx) | 0; fk = 10; // 5408ea: test ecx, ecx
        if (fr === 0) { pc = 8; continue; } // 5408ec: je 0x5408fd
        { pc = 6; continue; }
      case 6: // 5408ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408ee, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 5408ee: mov eax, dword ptr [eax + 0x53]
        edx = m.s32((ecx + 0x53) >>> 0); // 5408f1: mov edx, dword ptr [ecx + 0x53]
        fa = eax; fb = edx; fk = 2; // 5408f4: cmp eax, edx
        if (fa !== fb) { pc = 8; continue; } // 5408f6: jne 0x5408fd
        { pc = 7; continue; }
      case 7: // 5408f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408f8, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5408f8: pop edi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 5408f9: xor al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5408fb: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 5408fc: ret
      case 8: // 5408fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5408fd, R); }
        eax = m.s32((edi + 0x1a) >>> 0); // 5408fd: mov eax, dword ptr [edi + 0x1a]
        ecx = m.s32((esi + 0x1a) >>> 0); // 540900: mov ecx, dword ptr [esi + 0x1a]
        fa = eax; fb = ecx; fk = 2; // 540903: cmp eax, ecx
        if (fa !== fb) { pc = 10; continue; } // 540905: jne 0x54090c
        { pc = 9; continue; }
      case 9: // 540907
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540907, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540907: pop edi
        eax = (eax & -256) | (((0x2) & 0xff) << 0); // 540908: mov al, 2
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54090a: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54090b: ret
      case 10: // 54090c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54090c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 54090c: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54090e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54090f: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 540910: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 540915: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 540918: test eax, eax
        if (fr !== 0) { pc = 12; continue; } // 54091a: jne 0x540921
        { pc = 11; continue; }
      case 11: // 54091c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54091c, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54091c: pop edi
        eax = (eax & -256) | (((0x2) & 0xff) << 0); // 54091d: mov al, 2
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54091f: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540920: ret
      case 12: // 540921
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540921, R); }
        eax = m.s32((edi + 0x39) >>> 0); // 540921: mov eax, dword ptr [edi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 540924: test eax, eax
        if (fr === 0) { pc = 15; continue; } // 540926: je 0x540940
        { pc = 13; continue; }
      case 13: // 540928
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540928, R); }
        ecx = m.s32((eax + 0x53) >>> 0); // 540928: mov ecx, dword ptr [eax + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 54092b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54092d: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54092e: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54092f: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 540934: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 540937: test eax, eax
        if (fr !== 0) { pc = 15; continue; } // 540939: jne 0x540940
        { pc = 14; continue; }
      case 14: // 54093b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54093b, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54093b: pop edi
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 54093c: mov al, 3
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54093e: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54093f: ret
      case 15: // 540940
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540940, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 540940: mov edx, dword ptr [0xae2364]
        eax = m.s32((esi) >>> 0); // 540946: mov eax, dword ptr [esi]
        edx = ((edx + -16) | 0) | 0; // 540948: add edx, -0x10
        fa = eax; fb = edx; fk = 2; // 54094b: cmp eax, edx
        if (fa >= fb) { pc = 19; continue; } // 54094d: jge 0x540973
        { pc = 16; continue; }
      case 16: // 54094f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54094f, R); }
        eax = m.s32((edi + 0x61) >>> 0); // 54094f: mov eax, dword ptr [edi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 540952: test eax, eax
        if (fr === 0) { pc = 19; continue; } // 540954: je 0x540973
        { pc = 17; continue; }
      case 17: // 540956
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540956, R); }
        esi = m.s32((esi + 0x39) >>> 0); // 540956: mov esi, dword ptr [esi + 0x39]
        fr = (esi & esi) | 0; fk = 10; // 540959: test esi, esi
        if (fr === 0) { pc = 19; continue; } // 54095b: je 0x540973
        { pc = 18; continue; }
      case 18: // 54095d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54095d, R); }
        eax = (((m.u16((eax + 0x9) >>> 0)) << 16 >> 16)) | 0; // 54095d: movsx eax, word ptr [eax + 9]
        ecx = (((m.u16((esi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 540961: movsx ecx, word ptr [esi + 0x80]
        eax = ((eax + ecx) | 0) | 0; // 540968: add eax, ecx
        fa = eax; fb = 0x36b0; fk = 2; // 54096a: cmp eax, 0x36b0
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 54096f: mov al, 3
        if (fa >= fb) { pc = 20; continue; } // 540971: jge 0x540975
        { pc = 19; continue; }
      case 19: // 540973
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540973, R); }
        eax = (eax & -256) | (((0x4) & 0xff) << 0); // 540973: mov al, 4
        { pc = 20; continue; }
      case 20: // 540975
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x540975, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540975: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 540976: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 540977: ret
      default: throw new Error(`f_5408c0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5408c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5408c0_0(R, 0);
  return R.rv;
}
f_5408c0.shared = true;
