// 0x5fd480 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_5fd480_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5fd480
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd480, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 5fd480: mov eax, dword ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 5fd484: sub esp, 0x200
        fr = (eax & eax) | 0; fk = 10; // 5fd48a: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 5fd48c: jne 0x5fd4d5
        { pc = 1; continue; }
      case 1: // 5fd48e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd48e, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 5fd48e: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 5fd495: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 5fd498: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 5fd49b: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 5fd4a1: test eax, eax
        if (fr !== 0) { pc = 3; continue; } // 5fd4a3: jne 0x5fd4d5
        { pc = 2; continue; }
      case 2: // 5fd4a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd4a5, R); }
        ecx = (((esp) | 0)) | 0; // 5fd4a5: lea ecx, [esp]
        edx = (((esp + 0x100) | 0)) | 0; // 5fd4a9: lea edx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd4b0: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd4b1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd4b2: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd4b3: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fd4b4: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd4b9: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fd4be: add esp, 0x14
        eax = (((esp) | 0)) | 0; // 5fd4c1: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 5fd4c5: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x462); // 5fd4cc: push 0x462
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd4d1: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd4d2: push ecx
        { pc = 7; continue; } // 5fd4d3: jmp 0x5fd54d
      case 3: // 5fd4d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd4d5, R); }
        edx = m.s32((eax) >>> 0); // 5fd4d5: mov edx, dword ptr [eax]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 5fd4d7: mov eax, dword ptr [0xae2364]
        edx = ((edx - eax) | 0) | 0; // 5fd4dc: sub edx, eax
        fa = edx; fb = 0x10; fr = (fa + fb) | 0; fk = 6; edx = (fr) | 0; // 5fd4de: add edx, 0x10
        if (((fr) | 0) < 0) { pc = 6; continue; } // 5fd4e1: js 0x5fd51d
        { pc = 4; continue; }
      case 4: // 5fd4e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd4e3, R); }
        eax = m.s32((ecx + 0x4) >>> 0); // 5fd4e3: mov eax, dword ptr [ecx + 4]
        eax = ((eax - 1) | 0) | 0; // 5fd4e6: dec eax
        fa = edx; fb = eax; fk = 2; // 5fd4e7: cmp edx, eax
        if (fa > fb) { pc = 6; continue; } // 5fd4e9: jg 0x5fd51d
        { pc = 5; continue; }
      case 5: // 5fd4eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd4eb, R); }
        eax = (((edx + edx * 4) | 0)) | 0; // 5fd4eb: lea eax, [edx + edx*4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 5fd4ee: push ebx
        eax = (((eax + eax * 8) | 0)) | 0; // 5fd4ef: lea eax, [eax + eax*8]
        eax = (eax << 1) | 0; // 5fd4f2: shl eax, 1
        eax = ((eax - edx) | 0) | 0; // 5fd4f4: sub eax, edx
        eax = (eax << 5) | 0; // 5fd4f6: shl eax, 5
        eax = ((eax + edx) | 0) | 0; // 5fd4f9: add eax, edx
        eax = (((eax + eax * 2) | 0)) | 0; // 5fd4fb: lea eax, [eax + eax*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 5fd4fe: lea edx, [eax + eax*4]
        eax = m.s32((ecx) >>> 0); // 5fd501: mov eax, dword ptr [ecx]
        ecx = 0; // 5fd503: xor ecx, ecx
        ebx = (ebx & -256) | (((m.u8((edx + eax + 0x9a05) >>> 0)) & 0xff) << 0); // 5fd505: mov bl, byte ptr [edx + eax + 0x9a05]
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 5fd50c: test bl, bl
        ecx = (ecx & -256) | ((((fr !== 0) ? 1 : 0) & 0xff) << 0); // 5fd50e: setne cl
        eax = ecx; // 5fd511: mov eax, ecx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 5fd513: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 5fd514: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 5fd51a: ret 4
      case 6: // 5fd51d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd51d, R); }
        edx = (((esp + 0x100) | 0)) | 0; // 5fd51d: lea edx, [esp + 0x100]
        eax = (((esp) | 0)) | 0; // 5fd524: lea eax, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd528: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd529: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd52a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd52c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9cf11c); // 5fd52e: push 0x9cf11c
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd533: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 5fd538: add esp, 0x14
        ecx = (((esp + 0x100) | 0)) | 0; // 5fd53b: lea ecx, [esp + 0x100]
        edx = (((esp) | 0)) | 0; // 5fd542: lea edx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x46e); // 5fd546: push 0x46e
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 5fd54b: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 5fd54c: push edx
        { pc = 7; continue; }
      case 7: // 5fd54d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5fd54d, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd54d: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 5fd552: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 5fd553: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fd558: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd55d: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5fd562: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 5fd564: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 5fd569: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5fd56e: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 5fd573: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 5fd576: mov dword ptr [0xb67a34], 0
        eax = 0; // 5fd580: xor eax, eax
        esp = ((esp + 0x200) | 0) | 0; // 5fd582: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 5fd588: ret 4
      default: throw new Error(`f_5fd480: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5fd480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5fd480_0(R, 0);
  return R.rv;
}
f_5fd480.shared = true;
