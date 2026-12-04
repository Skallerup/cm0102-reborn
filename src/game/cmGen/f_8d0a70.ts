// 0x8d0a70 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 8 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 544670=1, 54a110=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 5, thisEcx: true, calleeClean: false };
const CV2 = { n: 0, thisEcx: false, calleeClean: false };
const CV3 = { n: 9, thisEcx: false, calleeClean: false };
const CV4 = { n: 1, thisEcx: false, calleeClean: true };
const CV5 = { n: 1, thisEcx: false, calleeClean: false };

function f_8d0a70_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8d0a70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0a70, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8d0a70: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x96405b); // 8d0a72: push 0x96405b
        eax = 0; // 8d0a77: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0a7d: push eax
        /* fs */ // 8d0a7e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x208) | 0) | 0; // 8d0a85: sub esp, 0x208
        ecx = (((esp) | 0)) | 0; // 8d0a8b: lea ecx, [esp]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0a8f: call 0x54a110
        eax = m.s32((esp + 0x218 /*arg0*/) >>> 0); // 8d0a94: mov eax, dword ptr [esp + 0x218]
        m.w32((esp + 0x210 /*loc4*/) >>> 0, 0x0); // 8d0a9b: mov dword ptr [esp + 0x210], 0
        fr = (eax & eax) | 0; fk = 10; // 8d0aa6: test eax, eax
        if (fr !== 0) { pc = 2; continue; } // 8d0aa8: jne 0x8d0b26
        { pc = 1; continue; }
      case 1: // 8d0aaa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0aaa, R); }
        eax = (((esp + 0x8) | 0)) | 0; // 8d0aaa: lea eax, [esp + 8]
        ecx = (((esp + 0x108) | 0)) | 0; // 8d0aae: lea ecx, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0ab5: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8d0ab6: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8d0ab7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8d0ab9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa8d514); // 8d0abb: push 0xa8d514
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0ac0: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 8d0ac5: add esp, 0x14
        edx = (((esp + 0x8) | 0)) | 0; // 8d0ac8: lea edx, [esp + 8]
        eax = (((esp + 0x108) | 0)) | 0; // 8d0acc: lea eax, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3798); // 8d0ad3: push 0x3798
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8d0ad8: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0ad9: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0ada: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0adf: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 8d0ae0: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8d0ae5: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0aea: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8d0aef: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 8d0af1: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 8d0af6: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0afb: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 8d0b00: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 8d0b03: mov dword ptr [0xb67a34], 0
        eax = 0; // 8d0b0d: xor eax, eax
        ecx = m.s32((esp + 0x208 /*locc*/) >>> 0); // 8d0b0f: mov ecx, dword ptr [esp + 0x208]
        /* fs */ // 8d0b16: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x214) | 0) | 0; // 8d0b1d: add esp, 0x214
        R.retN = 1; R.rv = eax; pc = -1; break out; // 8d0b23: ret 4
      case 2: // 8d0b26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0b26, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8d0b26: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0b2c: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0b2d: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8d0b32: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8d0b34: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 7; continue; } // 8d0b39: je 0x8d0b87
        { pc = 3; continue; }
      case 3: // 8d0b3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0b3b, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 8d0b3b: mov cl, byte ptr [eax + 0x35]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8d0b3e: and cl, 0x3f
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 8d0b41: cmp cl, 5
        if (fa === fb) { pc = 7; continue; } // 8d0b44: je 0x8d0b87
        { pc = 4; continue; }
      case 4: // 8d0b46
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0b46, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8d0b46: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 8d0b49: mov ecx, dword ptr [0xae23b4]
        ecx = ((ecx + eax) | 0) | 0; // 8d0b4f: add ecx, eax
        edx = (((eax + eax * 8) | 0)) | 0; // 8d0b51: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 8d0b54: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 8d0b57: add edx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 8d0b59: lea eax, [ecx + edx*4]
        fr = (eax & eax) | 0; fk = 10; // 8d0b5c: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 8d0b5e: je 0x8d0b87
        { pc = 5; continue; }
      case 5: // 8d0b60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0b60, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 8d0b60: mov eax, dword ptr [eax + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 8d0b63: test eax, eax
        if (fr === 0) { pc = 7; continue; } // 8d0b65: je 0x8d0b87
        { pc = 6; continue; }
      case 6: // 8d0b67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0b67, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8d0b67: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544670, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8d0b68: call 0x544670
        esp = ((esp + 0x4) | 0) | 0; // 8d0b6d: add esp, 4
        ecx = m.s32((esp + 0x208 /*locc*/) >>> 0); // 8d0b70: mov ecx, dword ptr [esp + 0x208]
        /* fs */ // 8d0b77: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x214) | 0) | 0; // 8d0b7e: add esp, 0x214
        R.retN = 1; R.rv = eax; pc = -1; break out; // 8d0b84: ret 4
      case 7: // 8d0b87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8d0b87, R); }
        ecx = m.s32((esp + 0x208 /*locc*/) >>> 0); // 8d0b87: mov ecx, dword ptr [esp + 0x208]
        eax = 0x1; // 8d0b8e: mov eax, 1
        /* fs */ // 8d0b93: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x214) | 0) | 0; // 8d0b9a: add esp, 0x214
        R.retN = 1; R.rv = eax; pc = -1; break out; // 8d0ba0: ret 4
      default: throw new Error(`f_8d0a70: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8d0a70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8d0a70_0(R, 0);
  return R.rv;
}
f_8d0a70.shared = true;
