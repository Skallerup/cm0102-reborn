// 0x417c10 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 1 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_417c10_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 417c10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x417c10, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 417c10: push ecx
        eax = m.s32((esp + 0xc /*arg1*/) >>> 0); // 417c11: mov eax, dword ptr [esp + 0xc]
        m.w32((esp /*loc4*/) >>> 0, 0x0); // 417c15: mov dword ptr [esp], 0
        edx = (edx & -65536) | (((m.u16((eax + 0x2) >>> 0)) & 0xffff) << 0); // 417c1d: mov dx, word ptr [eax + 2]
        m.w16((ecx + 0x2) >>> 0, (edx & 0xffff)); // 417c21: mov word ptr [ecx + 2], dx
        edx = (edx & -65536) | (((m.u16((eax) >>> 0)) & 0xffff) << 0); // 417c25: mov dx, word ptr [eax]
        m.w16((ecx) >>> 0, (edx & 0xffff)); // 417c28: mov word ptr [ecx], dx
        eax = m.s32((eax + 0x4) >>> 0); // 417c2b: mov eax, dword ptr [eax + 4]
        m.w32((ecx + 0x4) >>> 0, eax); // 417c2e: mov dword ptr [ecx + 4], eax
        eax = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 417c31: mov eax, dword ptr [esp + 8]
        edx = m.s32((ecx) >>> 0); // 417c35: mov edx, dword ptr [ecx]
        m.w32((eax) >>> 0, edx); // 417c37: mov dword ptr [eax], edx
        ecx = m.s32((ecx + 0x4) >>> 0); // 417c39: mov ecx, dword ptr [ecx + 4]
        m.w32((eax + 0x4) >>> 0, ecx); // 417c3c: mov dword ptr [eax + 4], ecx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 417c3f: pop ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 417c40: ret 8
      default: throw new Error(`f_417c10: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_417c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_417c10_0(R, 0);
  return R.rv;
}
f_417c10.shared = true;
