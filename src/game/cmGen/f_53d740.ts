// 0x53d740 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 14 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_53d740_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 53d740
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d740, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 53d740: mov eax, dword ptr [esp + 4]
        ecx = (ecx & -256) | (((0x2) & 0xff) << 0); // 53d744: mov cl, 2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 53d746: push esi
        edx = m.s32((eax + 0x1a) >>> 0); // 53d747: mov edx, dword ptr [eax + 0x1a]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 53d74a: push edi
        fa = m.u8((edx + 0x7f) >>> 0); fb = (ecx & 0xff); fk = 0; // 53d74b: cmp byte ptr [edx + 0x7f], cl
        if (fa === fb) { pc = 13; continue; } // 53d74e: je 0x53d7c8
        { pc = 1; continue; }
      case 1: // 53d750
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d750, R); }
        edi = m.s32((edx) >>> 0); // 53d750: mov edi, dword ptr [edx]
        esi = m.s32(0x9cf4ac); // 53d752: mov esi, dword ptr [0x9cf4ac]
        fa = edi; fb = esi; fk = 2; // 53d758: cmp edi, esi
        if (fa === fb) { pc = 13; continue; } // 53d75a: je 0x53d7c8
        { pc = 2; continue; }
      case 2: // 53d75c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d75c, R); }
        eax = m.s32((eax + 0x1e) >>> 0); // 53d75c: mov eax, dword ptr [eax + 0x1e]
        fr = (eax & eax) | 0; fk = 10; // 53d75f: test eax, eax
        if (fr === 0) { pc = 4; continue; } // 53d761: je 0x53d768
        { pc = 3; continue; }
      case 3: // 53d763
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d763, R); }
        fa = m.u8((eax + 0x7f) >>> 0); fb = (ecx & 0xff); fk = 0; // 53d763: cmp byte ptr [eax + 0x7f], cl
        if (fa === fb) { pc = 13; continue; } // 53d766: je 0x53d7c8
        { pc = 4; continue; }
      case 4: // 53d768
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d768, R); }
        eax = m.s32((esp + 0x10 /*arg1*/) >>> 0); // 53d768: mov eax, dword ptr [esp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 53d76c: test eax, eax
        if (fr === 0) { pc = 12; continue; } // 53d76e: je 0x53d7c3
        { pc = 5; continue; }
      case 5: // 53d770
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d770, R); }
        esi = m.s32((eax) >>> 0); // 53d770: mov esi, dword ptr [eax]
        eax = m.s32(0x9cf314); // 53d772: mov eax, dword ptr [0x9cf314]
        fa = esi; fb = eax; fk = 2; // 53d777: cmp esi, eax
        if (fa !== fb) { pc = 7; continue; } // 53d779: jne 0x53d79b
        { pc = 6; continue; }
      case 6: // 53d77b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d77b, R); }
        ecx = m.s32(0x9cfa10); // 53d77b: mov ecx, dword ptr [0x9cfa10]
        eax = ecx; // 53d781: mov eax, ecx
        eax = (eax << 5) | 0; // 53d783: shl eax, 5
        eax = ((eax + ecx) | 0) | 0; // 53d786: add eax, ecx
        ecx = m.s32(0xae23a4); // 53d788: mov ecx, dword ptr [0xae23a4]
        eax = (((eax + eax * 2) | 0)) | 0; // 53d78e: lea eax, [eax + eax*2]
        eax = (((ecx + eax * 2) | 0)) | 0; // 53d791: lea eax, [ecx + eax*2]
        ecx = m.s32((edx + 0x71) >>> 0); // 53d794: mov ecx, dword ptr [edx + 0x71]
        fa = ecx; fb = eax; fk = 2; // 53d797: cmp ecx, eax
        if (fa === fb) { pc = 13; continue; } // 53d799: je 0x53d7c8
        { pc = 7; continue; }
      case 7: // 53d79b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d79b, R); }
        fa = esi; fb = m.s32(0x9cf360); fk = 2; // 53d79b: cmp esi, dword ptr [0x9cf360]
        if (fa === fb) { pc = 13; continue; } // 53d7a1: je 0x53d7c8
        { pc = 8; continue; }
      case 8: // 53d7a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d7a3, R); }
        fa = esi; fb = m.s32(0x9cf2c0); fk = 2; // 53d7a3: cmp esi, dword ptr [0x9cf2c0]
        if (fa !== fb) { pc = 12; continue; } // 53d7a9: jne 0x53d7c3
        { pc = 9; continue; }
      case 9: // 53d7ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d7ab, R); }
        fa = edi; fb = m.s32(0x9cf348); fk = 2; // 53d7ab: cmp edi, dword ptr [0x9cf348]
        if (fa === fb) { pc = 13; continue; } // 53d7b1: je 0x53d7c8
        { pc = 10; continue; }
      case 10: // 53d7b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d7b3, R); }
        fa = edi; fb = m.s32(0x9cf408); fk = 2; // 53d7b3: cmp edi, dword ptr [0x9cf408]
        if (fa === fb) { pc = 13; continue; } // 53d7b9: je 0x53d7c8
        { pc = 11; continue; }
      case 11: // 53d7bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d7bb, R); }
        fa = edi; fb = m.s32(0x9cf3a0); fk = 2; // 53d7bb: cmp edi, dword ptr [0x9cf3a0]
        if (fa === fb) { pc = 13; continue; } // 53d7c1: je 0x53d7c8
        { pc = 12; continue; }
      case 12: // 53d7c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d7c3, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d7c3: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d7c4: pop esi
        eax = 0; // 53d7c5: xor eax, eax
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53d7c7: ret
      case 13: // 53d7c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x53d7c8, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d7c8: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 53d7c9: pop esi
        eax = 0x1; // 53d7ca: mov eax, 1
        R.retN = 0; R.rv = eax; pc = -1; break out; // 53d7cf: ret
      default: throw new Error(`f_53d740: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_53d740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_53d740_0(R, 0);
  return R.rv;
}
f_53d740.shared = true;
