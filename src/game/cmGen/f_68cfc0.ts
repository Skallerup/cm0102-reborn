// 0x68cfc0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 1 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944cf1=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: false, calleeClean: false };

function f_68cfc0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 68cfc0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x68cfc0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 68cfc0: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 68cfc1: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 68cfc2: push edi
        edi = (edi & -65536) | (((m.u16((esp + 0x14 /*arg1*/) >>> 0)) & 0xffff) << 0); // 68cfc3: mov di, word ptr [esp + 0x14]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 68cfc8: movsx esi, di
        ebx = ecx; // 68cfcb: mov ebx, ecx
        eax = 0; // 68cfcd: xor eax, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 68cfcf: push esi
        m.w32((ebx + 0xa) >>> 0, eax); // 68cfd0: mov dword ptr [ebx + 0xa], eax
        m.w32((ebx + 0x6) >>> 0, eax); // 68cfd3: mov dword ptr [ebx + 6], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cf1, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 68cfd6: call 0x944cf1
        m.w16((ebx + 0x4) >>> 0, (edi & 0xffff)); // 68cfdb: mov word ptr [ebx + 4], di
        ecx = esi; // 68cfdf: mov ecx, esi
        esi = m.s32((esp + 0x14 /*arg0*/) >>> 0); // 68cfe1: mov esi, dword ptr [esp + 0x14]
        m.w32((ebx) >>> 0, eax); // 68cfe5: mov dword ptr [ebx], eax
        edi = eax; // 68cfe7: mov edi, eax
        eax = ecx; // 68cfe9: mov eax, ecx
        ecx = ((ecx >>> 2) | 0) | 0; // 68cfeb: shr ecx, 2
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsd'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 68cfee: rep movsd dword ptr es:[edi], dword ptr [esi]
        ecx = eax; // 68cff0: mov ecx, eax
        esp = ((esp + 0x4) | 0) | 0; // 68cff2: add esp, 4
        ecx = (ecx & 0x3) | 0; // 68cff5: and ecx, 3
        eax = ebx; // 68cff8: mov eax, ebx
        R.eax = eax; R.ecx = ecx; R.esi = esi; R.edi = edi; R.str('rep movsb'); ecx = R.ecx; esi = R.esi; edi = R.edi; // 68cffa: rep movsb byte ptr es:[edi], byte ptr [esi]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68cffc: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68cffd: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 68cffe: pop ebx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 68cfff: ret 8
      default: throw new Error(`f_68cfc0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_68cfc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_68cfc0_0(R, 0);
  return R.rv;
}
f_68cfc0.shared = true;
