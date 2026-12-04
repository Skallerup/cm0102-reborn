// 0x549ef0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 10 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';


function f_549ef0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 549ef0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549ef0, R); }
        eax = (eax & -65536) | (((m.u16((esp + 0x4 /*arg0*/) >>> 0)) & 0xffff) << 0); // 549ef0: mov ax, word ptr [esp + 4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 549ef5: push esi
        esi = m.s32((esp + 0xc /*arg1*/) >>> 0); // 549ef6: mov esi, dword ptr [esp + 0xc]
        m.w16((ecx) >>> 0, (eax & 0xffff)); // 549efa: mov word ptr [ecx], ax
        m.w16((ecx + 0x2) >>> 0, (esi & 0xffff)); // 549efd: mov word ptr [ecx + 2], si
        esi = (esi & 0xffff) | 0; // 549f01: and esi, 0xffff
        edx = esi; // 549f07: mov edx, esi
        fr = (edx & -2147483647) | 0; fk = 10; edx = (fr) | 0; // 549f09: and edx, 0x80000001
        if (!(((fr) | 0) < 0)) { pc = 2; continue; } // 549f0f: jns 0x549f16
        { pc = 1; continue; }
      case 1: // 549f11
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f11, R); }
        edx = ((edx - 1) | 0) | 0; // 549f11: dec edx
        edx = (edx | -2) | 0; // 549f12: or edx, 0xfffffffe
        edx = ((edx + 1) | 0) | 0; // 549f15: inc edx
        { pc = 2; continue; }
      case 2: // 549f16
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f16, R); }
        fa = edx; fb = 0x1; fk = 2; // 549f16: cmp edx, 1
        if (fa === fb) { pc = 9; continue; } // 549f19: je 0x549f57
        { pc = 3; continue; }
      case 3: // 549f1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f1b, R); }
        eax = esi; // 549f1b: mov eax, esi
        fr = (eax & -2147483645) | 0; fk = 10; eax = (fr) | 0; // 549f1d: and eax, 0x80000003
        if (!(((fr) | 0) < 0)) { pc = 5; continue; } // 549f22: jns 0x549f29
        { pc = 4; continue; }
      case 4: // 549f24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f24, R); }
        eax = ((eax - 1) | 0) | 0; // 549f24: dec eax
        fr = (eax | -4) | 0; fk = 10; eax = (fr) | 0; // 549f25: or eax, 0xfffffffc
        fb = (false) ? 1 : 0; fr = (eax + 1) | 0; fk = 14; eax = (fr) | 0; // 549f28: inc eax
        { pc = 5; continue; }
      case 5: // 549f29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f29, R); }
        if (CC(5, fk, fa, fb, fr)) { pc = 9; continue; } // 549f29: jne 0x549f57
        { pc = 6; continue; }
      case 6: // 549f2b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f2b, R); }
        eax = esi; // 549f2b: mov eax, esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 549f2d: push edi
        edx = eax >> 31; // 549f2e: cdq
        edi = 0x64; // 549f2f: mov edi, 0x64
        { const d = edi; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 549f34: idiv edi
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 549f36: pop edi
        fr = (edx & edx) | 0; fk = 10; // 549f37: test edx, edx
        if (fr !== 0) { pc = 8; continue; } // 549f39: jne 0x549f49
        { pc = 7; continue; }
      case 7: // 549f3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f3b, R); }
        eax = esi; // 549f3b: mov eax, esi
        esi = 0x190; // 549f3d: mov esi, 0x190
        edx = eax >> 31; // 549f42: cdq
        { const d = esi; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 549f43: idiv esi
        fr = (edx & edx) | 0; fk = 10; // 549f45: test edx, edx
        if (fr !== 0) { pc = 9; continue; } // 549f47: jne 0x549f57
        { pc = 8; continue; }
      case 8: // 549f49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f49, R); }
        eax = 0x1; // 549f49: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 549f4e: pop esi
        m.w32((ecx + 0x4) >>> 0, eax); // 549f4f: mov dword ptr [ecx + 4], eax
        eax = ecx; // 549f52: mov eax, ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 549f54: ret 8
      case 9: // 549f57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f57, R); }
        eax = 0; // 549f57: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 549f59: pop esi
        m.w32((ecx + 0x4) >>> 0, eax); // 549f5a: mov dword ptr [ecx + 4], eax
        eax = ecx; // 549f5d: mov eax, ecx
        R.retN = 2; R.rv = eax; pc = -1; break out; // 549f5f: ret 8
      default: throw new Error(`f_549ef0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_549ef0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_549ef0_0(R, 0);
  return R.rv;
}
f_549ef0.shared = true;
