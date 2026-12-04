// 0x84b180 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 11 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d740=2, 8c7950=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: false, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: true };

function f_84b180_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 84b180
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b180, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84b180: push esi
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 84b181: mov esi, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84b185: push edi
        ecx = m.s32((esi + 0x1a) >>> 0); // 84b186: mov ecx, dword ptr [esi + 0x1a]
        fr = (ecx & ecx) | 0; fk = 10; // 84b189: test ecx, ecx
        if (fr !== 0) { pc = 2; continue; } // 84b18b: jne 0x84b194
        { pc = 1; continue; }
      case 1: // 84b18d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b18d, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b18d: pop edi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 84b18e: xor al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b190: pop esi
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b191: ret 0xc
      case 2: // 84b194
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b194, R); }
        edi = m.s32((esp + 0x14 /*arg2*/) >>> 0); // 84b194: mov edi, dword ptr [esp + 0x14]
        eax = m.s32((edi + 0x53) >>> 0); // 84b198: mov eax, dword ptr [edi + 0x53]
        fa = m.u8((eax + 0x76) >>> 0); fb = 0xe; fk = 0; // 84b19b: cmp byte ptr [eax + 0x76], 0xe
        if (fa !== fb) { pc = 10; continue; } // 84b19f: jne 0x84b1e8
        { pc = 3; continue; }
      case 3: // 84b1a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1a1, R); }
        fa = ecx; fb = eax; fk = 2; // 84b1a1: cmp ecx, eax
        if (fa === fb) { pc = 10; continue; } // 84b1a3: je 0x84b1e8
        { pc = 4; continue; }
      case 4: // 84b1a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1a5, R); }
        fa = m.s32((esi + 0x1e) >>> 0); fb = eax; fk = 2; // 84b1a5: cmp dword ptr [esi + 0x1e], eax
        if (fa === fb) { pc = 10; continue; } // 84b1a8: je 0x84b1e8
        { pc = 5; continue; }
      case 5: // 84b1aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1aa, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84b1aa: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84b1ab: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d740, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b1ac: call 0x53d740
        esp = ((esp + 0x8) | 0) | 0; // 84b1b1: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 84b1b4: test eax, eax
        if (fr !== 0) { pc = 10; continue; } // 84b1b6: jne 0x84b1e8
        { pc = 6; continue; }
      case 6: // 84b1b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1b8, R); }
        eax = m.s32((esi + 0x24) >>> 0); // 84b1b8: mov eax, dword ptr [esi + 0x24]
        fr = (eax & eax) | 0; fk = 10; // 84b1bb: test eax, eax
        if (fr !== 0) { pc = 9; continue; } // 84b1bd: jne 0x84b1cd
        { pc = 7; continue; }
      case 7: // 84b1bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1bf, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x22) >>> 0)) & 0xff) << 0); // 84b1bf: mov al, byte ptr [esi + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84b1c2: test al, al
        if (fr !== 0) { pc = 9; continue; } // 84b1c4: jne 0x84b1cd
        { pc = 8; continue; }
      case 8: // 84b1c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1c6, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b1c6: pop edi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 84b1c7: xor al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b1c9: pop esi
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b1ca: ret 0xc
      case 9: // 84b1cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1cd, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 84b1cd: mov eax, dword ptr [edi + 0x53]
        ecx = m.s32(0xde1f54); // 84b1d0: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b1d6: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b1d8: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84b1da: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84b1dc: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84b1dd: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7950, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84b1de: call 0x8c7950
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b1e3: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b1e4: pop esi
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b1e5: ret 0xc
      case 10: // 84b1e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b1e8, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b1e8: pop edi
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 84b1e9: mov al, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b1eb: pop esi
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b1ec: ret 0xc
      default: throw new Error(`f_84b180: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_84b180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_84b180_0(R, 0);
  return R.rv;
}
f_84b180.shared = true;
