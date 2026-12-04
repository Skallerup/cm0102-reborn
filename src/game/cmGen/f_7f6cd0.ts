// 0x7f6cd0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 12 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };

function f_7f6cd0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 7f6cd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6cd0, R); }
        edx = (edx & -256) | (((m.u8((esp + 0x4 /*arg0*/) >>> 0)) & 0xff) << 0); // 7f6cd0: mov dl, byte ptr [esp + 4]
        esp = ((esp - 0x200) | 0) | 0; // 7f6cd4: sub esp, 0x200
        fr = ((edx & 0xff) & (edx & 0xff)) & 0xff; fk = 8; // 7f6cda: test dl, dl
        if (((fr) & 0x80) !== 0) { pc = 9; continue; } // 7f6cdc: jl 0x7f6db4
        { pc = 1; continue; }
      case 1: // 7f6ce2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6ce2, R); }
        fa = (edx & 0xff); fb = 0x9; fk = 0; // 7f6ce2: cmp dl, 9
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 9; continue; } // 7f6ce5: jg 0x7f6db4
        { pc = 2; continue; }
      case 2: // 7f6ceb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6ceb, R); }
        eax = m.s32((esp + 0x208 /*arg1*/) >>> 0); // 7f6ceb: mov eax, dword ptr [esp + 0x208]
        fr = (eax & eax) | 0; fk = 10; // 7f6cf2: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 7f6cf4: jne 0x7f6d3f
        { pc = 3; continue; }
      case 3: // 7f6cf6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6cf6, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 7f6cf6: movsx eax, word ptr [0xb77c7a]
        eax = (((eax + eax * 2) | 0)) | 0; // 7f6cfd: lea eax, [eax + eax*2]
        eax = (eax << 8) | 0; // 7f6d00: shl eax, 8
        eax = m.s32((eax + 0xb74c26) >>> 0); // 7f6d03: mov eax, dword ptr [eax + 0xb74c26]
        fr = (eax & eax) | 0; fk = 10; // 7f6d09: test eax, eax
        if (fr !== 0) { pc = 5; continue; } // 7f6d0b: jne 0x7f6d3f
        { pc = 4; continue; }
      case 4: // 7f6d0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6d0d, R); }
        ecx = (((esp) | 0)) | 0; // 7f6d0d: lea ecx, [esp]
        edx = (((esp + 0x100) | 0)) | 0; // 7f6d11: lea edx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f6d18: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f6d19: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6d1a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6d1b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7b094); // 7f6d1c: push 0xa7b094
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f6d21: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7f6d26: add esp, 0x14
        eax = (((esp) | 0)) | 0; // 7f6d29: lea eax, [esp]
        ecx = (((esp + 0x100) | 0)) | 0; // 7f6d2d: lea ecx, [esp + 0x100]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x109); // 7f6d34: push 0x109
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6d39: push eax
        { pc = 10; continue; } // 7f6d3a: jmp 0x7f6de3
      case 5: // 7f6d3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6d3f, R); }
        eax = m.s32((eax) >>> 0); // 7f6d3f: mov eax, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7f6d41: push esi
        esi = m.s32(0xae2364 /*STAFF_COUNT*/); // 7f6d42: mov esi, dword ptr [0xae2364]
        eax = ((eax - esi) | 0) | 0; // 7f6d48: sub eax, esi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f6d4a: pop esi
        eax = ((eax + 0x10) | 0) | 0; // 7f6d4b: add eax, 0x10
        edx = ((((edx & 0xff)) << 24 >> 24)) | 0; // 7f6d4e: movsx edx, dl
        eax = (((eax + eax * 4) | 0)) | 0; // 7f6d51: lea eax, [eax + eax*4]
        eax = (((edx + eax * 2) | 0)) | 0; // 7f6d54: lea eax, [edx + eax*2]
        fr = (eax & eax) | 0; fk = 10; // 7f6d57: test eax, eax
        if (((fr) | 0) < 0) { pc = 8; continue; } // 7f6d59: jl 0x7f6d82
        { pc = 6; continue; }
      case 6: // 7f6d5b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6d5b, R); }
        edx = m.s32((ecx + 0x8) >>> 0); // 7f6d5b: mov edx, dword ptr [ecx + 8]
        edx = ((edx - 1) | 0) | 0; // 7f6d5e: dec edx
        fa = eax; fb = edx; fk = 2; // 7f6d5f: cmp eax, edx
        if (fa > fb) { pc = 8; continue; } // 7f6d61: jg 0x7f6d82
        { pc = 7; continue; }
      case 7: // 7f6d63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6d63, R); }
        edx = (((eax * 8) | 0)) | 0; // 7f6d63: lea edx, [eax*8]
        edx = ((edx - eax) | 0) | 0; // 7f6d6a: sub edx, eax
        edx = (((edx + edx * 2) | 0)) | 0; // 7f6d6c: lea edx, [edx + edx*2]
        eax = (((eax + edx * 2) | 0)) | 0; // 7f6d6f: lea eax, [eax + edx*2]
        edx = m.s32((ecx) >>> 0); // 7f6d72: mov edx, dword ptr [ecx]
        eax = (eax << 4) | 0; // 7f6d74: shl eax, 4
        eax = ((eax + edx) | 0) | 0; // 7f6d77: add eax, edx
        esp = ((esp + 0x200) | 0) | 0; // 7f6d79: add esp, 0x200
        R.retN = 2; R.rv = eax; pc = -1; break out; // 7f6d7f: ret 8
      case 8: // 7f6d82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6d82, R); }
        eax = (((esp + 0x100) | 0)) | 0; // 7f6d82: lea eax, [esp + 0x100]
        ecx = (((esp) | 0)) | 0; // 7f6d89: lea ecx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6d8d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f6d8e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7f6d8f: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7f6d91: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7b094); // 7f6d93: push 0xa7b094
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f6d98: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7f6d9d: add esp, 0x14
        edx = (((esp + 0x100) | 0)) | 0; // 7f6da0: lea edx, [esp + 0x100]
        eax = (((esp) | 0)) | 0; // 7f6da7: lea eax, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x113); // 7f6dab: push 0x113
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f6db0: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6db1: push eax
        { pc = 11; continue; } // 7f6db2: jmp 0x7f6de4
      case 9: // 7f6db4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6db4, R); }
        ecx = (((esp + 0x100) | 0)) | 0; // 7f6db4: lea ecx, [esp + 0x100]
        edx = (((esp) | 0)) | 0; // 7f6dbb: lea edx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f6dbf: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f6dc0: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7f6dc1: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7f6dc3: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7b094); // 7f6dc5: push 0xa7b094
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f6dca: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7f6dcf: add esp, 0x14
        eax = (((esp + 0x100) | 0)) | 0; // 7f6dd2: lea eax, [esp + 0x100]
        ecx = (((esp) | 0)) | 0; // 7f6dd9: lea ecx, [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xff); // 7f6ddd: push 0xff
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6de2: push eax
        { pc = 10; continue; }
      case 10: // 7f6de3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6de3, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f6de3: push ecx
        { pc = 11; continue; }
      case 11: // 7f6de4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f6de4, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f6de4: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f6de9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 7f6dea: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7f6def: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f6df4: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7f6df9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7f6dfb: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 7f6e00: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f6e05: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 7f6e0a: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 7f6e0d: mov dword ptr [0xb67a34], 0
        eax = 0; // 7f6e17: xor eax, eax
        esp = ((esp + 0x200) | 0) | 0; // 7f6e19: add esp, 0x200
        R.retN = 2; R.rv = eax; pc = -1; break out; // 7f6e1f: ret 8
      default: throw new Error(`f_7f6cd0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_7f6cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_7f6cd0_0(R, 0);
  return R.rv;
}
f_7f6cd0.shared = true;
