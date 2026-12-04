// 0x69fc60 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };

function f_69fc60_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 69fc60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fc60, R); }
        esp = ((esp - 0x200) | 0) | 0; // 69fc60: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69fc66: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 69fc67: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69fc68: push esi
        esi = ecx; // 69fc69: mov esi, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 69fc6b: push edi
        edi = 0; // 69fc6c: xor edi, edi
        eax = m.s32((esi + 0x8) >>> 0); // 69fc6e: mov eax, dword ptr [esi + 8]
        ecx = m.s32((eax + 0x2) >>> 0); // 69fc71: mov ecx, dword ptr [eax + 2]
        ebx = m.s32((eax + 0xa) >>> 0); // 69fc74: mov ebx, dword ptr [eax + 0xa]
        m.w32((eax + 0xa) >>> 0, ecx); // 69fc77: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((esi + 0x8) >>> 0); // 69fc7a: mov ecx, dword ptr [esi + 8]
        fa = m.u16((ecx) >>> 0); fb = (edi & 0xffff); fk = 1; // 69fc7d: cmp word ptr [ecx], di
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 5; continue; } // 69fc80: jle 0x69fcab
        { pc = 1; continue; }
      case 1: // 69fc82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fc82, R); }
        ebp = m.s32((esp + 0x214 /*arg0*/) >>> 0); // 69fc82: mov ebp, dword ptr [esp + 0x214]
        { pc = 2; continue; }
      case 2: // 69fc89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fc89, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69fc89: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 69fc8e: test eax, eax
        if (fr === 0) { pc = 6; continue; } // 69fc90: je 0x69fcc0
        { pc = 3; continue; }
      case 3: // 69fc92
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fc92, R); }
        edx = m.s32((eax + 0x6) >>> 0); // 69fc92: mov edx, dword ptr [eax + 6]
        eax = m.s32((ebp /*staff.id*/) >>> 0); // 69fc95: mov eax, dword ptr [ebp]
        fa = edx; fb = eax; fk = 2; // 69fc98: cmp edx, eax
        if (fa === fb) { pc = 7; continue; } // 69fc9a: je 0x69fd38
        { pc = 4; continue; }
      case 4: // 69fca0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fca0, R); }
        ecx = m.s32((esi + 0x8) >>> 0); // 69fca0: mov ecx, dword ptr [esi + 8]
        edi = ((edi + 1) | 0) | 0; // 69fca3: inc edi
        eax = (((m.u16((ecx) >>> 0)) << 16 >> 16)) | 0; // 69fca4: movsx eax, word ptr [ecx]
        fa = edi; fb = eax; fk = 2; // 69fca7: cmp edi, eax
        if (fa < fb) { pc = 2; continue; } // 69fca9: jl 0x69fc89
        { pc = 5; continue; }
      case 5: // 69fcab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fcab, R); }
        ecx = m.s32((esi + 0x8) >>> 0); // 69fcab: mov ecx, dword ptr [esi + 8]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fcae: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fcaf: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fcb0: pop ebp
        m.w32((ecx + 0xa) >>> 0, ebx); // 69fcb1: mov dword ptr [ecx + 0xa], ebx
        eax = (eax & -256) | (((0) & 0xff) << 0); // 69fcb4: xor al, al
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fcb6: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 69fcb7: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 69fcbd: ret 4
      case 6: // 69fcc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fcc0, R); }
        ecx = m.s32((esi + 0x8) >>> 0); // 69fcc0: mov ecx, dword ptr [esi + 8]
        edx = (((esp + 0x10) | 0)) | 0; // 69fcc3: lea edx, [esp + 0x10]
        eax = (((esp + 0x110) | 0)) | 0; // 69fcc7: lea eax, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 69fcce: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69fccf: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 69fcd0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 69fcd2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9f18a4); // 69fcd4: push 0x9f18a4
        m.w32((ecx + 0xa) >>> 0, ebx); // 69fcd9: mov dword ptr [ecx + 0xa], ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69fcdc: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 69fce1: add esp, 0x14
        ecx = (((esp + 0x10) | 0)) | 0; // 69fce4: lea ecx, [esp + 0x10]
        edx = (((esp + 0x110) | 0)) | 0; // 69fce8: lea edx, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3724); // 69fcef: push 0x3724
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 69fcf4: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 69fcf5: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69fcf6: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69fcfb: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 69fcfc: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 69fd01: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69fd06: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 69fd0b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 69fd0d: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 69fd12: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69fd17: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 69fd1c: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 69fd1f: mov dword ptr [0xb67a34], 0
        eax = (eax & -256) | (((0) & 0xff) << 0); // 69fd29: xor al, al
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd2b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd2c: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd2d: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd2e: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 69fd2f: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 69fd35: ret 4
      case 7: // 69fd38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69fd38, R); }
        eax = m.s32((esi + 0x8) >>> 0); // 69fd38: mov eax, dword ptr [esi + 8]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd3b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd3c: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd3d: pop ebp
        m.w32((eax + 0xa) >>> 0, ebx); // 69fd3e: mov dword ptr [eax + 0xa], ebx
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 69fd41: mov al, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69fd43: pop ebx
        esp = ((esp + 0x200) | 0) | 0; // 69fd44: add esp, 0x200
        R.retN = 1; R.rv = eax; pc = -1; break out; // 69fd4a: ret 4
      default: throw new Error(`f_69fc60: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_69fc60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_69fc60_0(R, 0);
  return R.rv;
}
f_69fc60.shared = true;
