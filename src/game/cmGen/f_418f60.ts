// 0x418f60 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 11 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4196a0=1tc, 4cf5a0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 1, thisEcx: true, calleeClean: true };

function f_418f60_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 418f60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f60, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 418f60: push esi
        esi = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 418f61: mov esi, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 418f65: push edi
        edi = ecx; // 418f66: mov edi, ecx
        fr = (esi & esi) | 0; fk = 10; // 418f68: test esi, esi
        if (fr !== 0) { pc = 2; continue; } // 418f6a: jne 0x418f73
        { pc = 1; continue; }
      case 1: // 418f6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f6c, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418f6c: pop edi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 418f6d: xor al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418f6f: pop esi
        R.retN = 2; R.rv = eax; pc = -1; break out; // 418f70: ret 8
      case 2: // 418f73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f73, R); }
        eax = m.s32((esi) >>> 0); // 418f73: mov eax, dword ptr [esi]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 418f75: mov ecx, dword ptr [0xae2364]
        fa = eax; fb = ecx; fk = 2; // 418f7b: cmp eax, ecx
        if (fa < fb) { pc = 4; continue; } // 418f7d: jl 0x418f86
        { pc = 3; continue; }
      case 3: // 418f7f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f7f, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418f7f: pop edi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 418f80: xor al, al
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418f82: pop esi
        R.retN = 2; R.rv = eax; pc = -1; break out; // 418f83: ret 8
      case 4: // 418f86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f86, R); }
        ecx = m.s32((esp + 0x10 /*arg1*/) >>> 0); // 418f86: mov ecx, dword ptr [esp + 0x10]
        fr = (ecx & ecx) | 0; fk = 10; // 418f8a: test ecx, ecx
        if (fr === 0) { pc = 6; continue; } // 418f8c: je 0x418f9c
        { pc = 5; continue; }
      case 5: // 418f8e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f8e, R); }
        ecx = m.s32((edi + 0xc) >>> 0); // 418f8e: mov ecx, dword ptr [edi + 0xc]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418f91: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418f92: pop esi
        eax = (eax & -256) | (((m.u8((ecx + eax) >>> 0)) & 0xff) << 0); // 418f93: mov al, byte ptr [ecx + eax]
        eax = (eax & 0x1) | 0; // 418f96: and eax, 1
        R.retN = 2; R.rv = eax; pc = -1; break out; // 418f99: ret 8
      case 6: // 418f9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418f9c, R); }
        edx = m.s32((edi + 0xc) >>> 0); // 418f9c: mov edx, dword ptr [edi + 0xc]
        fr = (m.u8((edx + eax) >>> 0) & 0x1) & 0xff; fk = 8; // 418f9f: test byte ptr [edx + eax], 1
        if (fr === 0) { pc = 10; continue; } // 418fa3: je 0x418fdc
        { pc = 7; continue; }
      case 7: // 418fa5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418fa5, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 418fa5: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 418fab: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 418fac: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 418fb1: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 418fb3: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 9; continue; } // 418fb8: je 0x418fd4
        { pc = 8; continue; }
      case 8: // 418fba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418fba, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 418fba: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 418fbd: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 418fc3: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 418fc5: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 418fc8: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 418fcb: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 418fcd: lea eax, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 418fd0: test eax, eax
        if (fr !== 0) { pc = 10; continue; } // 418fd2: jne 0x418fdc
        { pc = 9; continue; }
      case 9: // 418fd4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418fd4, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 418fd4: push esi
        ecx = edi; // 418fd5: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4196a0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 418fd7: call 0x4196a0
        { pc = 10; continue; }
      case 10: // 418fdc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x418fdc, R); }
        eax = m.s32((edi + 0xc) >>> 0); // 418fdc: mov eax, dword ptr [edi + 0xc]
        ecx = m.s32((esi) >>> 0); // 418fdf: mov ecx, dword ptr [esi]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418fe1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 418fe2: pop esi
        eax = (eax & -256) | (((m.u8((eax + ecx) >>> 0)) & 0xff) << 0); // 418fe3: mov al, byte ptr [eax + ecx]
        eax = (eax & 0x1) | 0; // 418fe6: and eax, 1
        R.retN = 2; R.rv = eax; pc = -1; break out; // 418fe9: ret 8
      default: throw new Error(`f_418f60: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_418f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_418f60_0(R, 0);
  return R.rv;
}
f_418f60.shared = true;
