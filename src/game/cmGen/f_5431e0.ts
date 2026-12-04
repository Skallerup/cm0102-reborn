// 0x5431e0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 543540=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 3, thisEcx: false, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };

function f_5431e0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5431e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5431e0, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5431e0: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 5431e4: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 5431ea: test eax, eax
        if (fr === 0) { pc = 4; continue; } // 5431ec: je 0x543214
        { pc = 1; continue; }
      case 1: // 5431ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5431ee, R); }
        edx = m.s32((esp + 0x208 /*arg1*/) >>> 0); // 5431ee: mov edx, dword ptr [esp + 0x208]
        fa = (edx & 0xff); fb = 0x1; fk = 0; // 5431f5: cmp dl, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 4; continue; } // 5431f8: jl 0x543214
        { pc = 2; continue; }
      case 2: // 5431fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5431fa, R); }
        fa = (edx & 0xff); fb = 0x1f; fk = 0; // 5431fa: cmp dl, 0x1f
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 4; continue; } // 5431fd: jg 0x543214
        { pc = 3; continue; }
      case 3: // 5431ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5431ff, R); }
        ecx = m.s32((eax + 0x61) >>> 0); // 5431ff: mov ecx, dword ptr [eax + 0x61]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 543202: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543203: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543204: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x543540, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543205: call 0x543540
        esp = ((esp + 0xc) | 0) | 0; // 54320a: add esp, 0xc
        esp = ((esp + 0x200) | 0) | 0; // 54320d: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 543213: ret
      case 4: // 543214
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x543214, R); }
        eax = (((esp) | 0)) | 0; // 543214: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 543218: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54321f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 543220: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543221: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543223: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac8); // 543225: push 0x9b5ac8
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54322a: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 54322f: add esp, 0x14
        edx = (((esp) | 0)) | 0; // 543232: lea edx, [esp]
        eax = (((esp + 0x100) | 0)) | 0; // 543236: lea eax, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4816); // 54323d: push 0x4816
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 543242: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543243: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543244: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 543249: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 54324a: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 54324f: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543254: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 543259: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 54325b: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 543260: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 543265: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 54326a: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 54326d: mov dword ptr [0xb67a34], 0
        eax = (eax & -256) | (((((eax & 0xff) | 0xff) & 0xff) & 0xff) << 0); // 543277: or al, 0xff
        esp = ((esp + 0x200) | 0) | 0; // 543279: add esp, 0x200
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54327f: ret
      default: throw new Error(`f_5431e0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5431e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5431e0_0(R, 0);
  return R.rv;
}
f_5431e0.shared = true;
