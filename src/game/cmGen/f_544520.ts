// 0x544520 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4cf5f0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };

function f_544520_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 544520
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544520, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 544520: push esi
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 544521: mov esi, dword ptr [esp + 8]
        fr = (esi & esi) | 0; fk = 10; // 544525: test esi, esi
        if (fr === 0) { pc = 7; continue; } // 544527: je 0x54457e
        { pc = 1; continue; }
      case 1: // 544529
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544529, R); }
        eax = m.s32((esp + 0xc /*arg1*/) >>> 0); // 544529: mov eax, dword ptr [esp + 0xc]
        fr = (eax & eax) | 0; fk = 10; // 54452d: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 54452f: jne 0x544560
        { pc = 2; continue; }
      case 2: // 544531
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544531, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 544531: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 544537: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 544538: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 54453d: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 54453f: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 7; continue; } // 544544: je 0x54457e
        { pc = 3; continue; }
      case 3: // 544546
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544546, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 544546: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 544549: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 54454f: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 544551: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 544554: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 544557: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 544559: lea eax, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 54455c: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 54455e: je 0x54457e
        { pc = 4; continue; }
      case 4: // 544560
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544560, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 544560: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 544566: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 544567: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 544568: call 0x4cf5f0
        fr = (eax & eax) | 0; fk = 10; // 54456d: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 54456f: je 0x54457e
        { pc = 5; continue; }
      case 5: // 544571
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544571, R); }
        fr = (m.u8((eax + 0x4e) >>> 0) & 0x9) & 0xff; fk = 8; // 544571: test byte ptr [eax + 0x4e], 9
        if (fr === 0) { pc = 7; continue; } // 544575: je 0x54457e
        { pc = 6; continue; }
      case 6: // 544577
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544577, R); }
        eax = 0x1; // 544577: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54457c: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54457d: ret
      case 7: // 54457e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54457e, R); }
        eax = 0; // 54457e: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 544580: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 544581: ret
      default: throw new Error(`f_544520: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_544520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_544520_0(R, 0);
  return R.rv;
}
f_544520.shared = true;
