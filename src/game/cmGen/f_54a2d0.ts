// 0x54a2d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 16 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54c8e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: true, calleeClean: true };

function f_54a2d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 54a2d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a2d0, R); }
        eax = 0; // 54a2d0: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 54a2d6: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x957a40); // 54a2d8: push 0x957a40
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a2dd: push eax
        /* fs */ // 54a2de: mov dword ptr fs:[0], esp
        esp = ((esp - 0x20) | 0) | 0; // 54a2e5: sub esp, 0x20
        eax = 0x51eb851f; // 54a2e8: mov eax, 0x51eb851f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54a2ed: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 54a2ee: push edi
        edi = 0; // 54a2ef: xor edi, edi
        edi = (edi & -65536) | (((m.u16((ecx + 0x2) >>> 0)) & 0xffff) << 0); // 54a2f1: mov di, word ptr [ecx + 2]
        edi = ((edi - 0x640) | 0) | 0; // 54a2f5: sub edi, 0x640
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 54a2fb: imul edi
        esi = edx; // 54a2fd: mov esi, edx
        edx = (((edi + edi * 8) | 0)) | 0; // 54a2ff: lea edx, [edi + edi*8]
        esi = (esi >> 7) | 0; // 54a302: sar esi, 7
        eax = esi; // 54a305: mov eax, esi
        eax = ((eax >>> 31) | 0) | 0; // 54a307: shr eax, 0x1f
        esi = ((esi + eax) | 0) | 0; // 54a30a: add esi, eax
        eax = (((edi + edx * 8) | 0)) | 0; // 54a30c: lea eax, [edi + edx*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 54a30f: lea eax, [eax + eax*4]
        esi = ((esi + eax) | 0) | 0; // 54a312: add esi, eax
        eax = 0x51eb851f; // 54a314: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(edi); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 54a319: imul edi
        edx = (edx >> 5) | 0; // 54a31b: sar edx, 5
        eax = edx; // 54a31e: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 54a320: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 54a323: add edx, eax
        eax = edi; // 54a325: mov eax, edi
        esi = ((esi - edx) | 0) | 0; // 54a327: sub esi, edx
        edx = eax >> 31; // 54a329: cdq
        edx = (edx & 0x3) | 0; // 54a32a: and edx, 3
        eax = ((eax + edx) | 0) | 0; // 54a32d: add eax, edx
        edx = (((m.u16((ecx) >>> 0)) << 16 >> 16)) | 0; // 54a32f: movsx edx, word ptr [ecx]
        eax = (eax >> 2) | 0; // 54a332: sar eax, 2
        esi = ((esi + eax) | 0) | 0; // 54a335: add esi, eax
        esi = ((esi + edx) | 0) | 0; // 54a337: add esi, edx
        edx = m.s32((ecx + 0x4) >>> 0); // 54a339: mov edx, dword ptr [ecx + 4]
        fr = (edx & edx) | 0; fk = 10; // 54a33c: test edx, edx
        eax = esi; // 54a33e: mov eax, esi
        if (fr === 0) { pc = 2; continue; } // 54a340: je 0x54a343
        { pc = 1; continue; }
      case 1: // 54a342
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a342, R); }
        eax = ((eax - 1) | 0) | 0; // 54a342: dec eax
        { pc = 2; continue; }
      case 2: // 54a343
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a343, R); }
        edx = eax >> 31; // 54a343: cdq
        esi = 0x7; // 54a344: mov esi, 7
        { const d = esi; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 54a349: idiv esi
        esi = edx; // 54a34b: mov esi, edx
        fr = ((esi & 0xffff) & (esi & 0xffff)) & 0xffff; fk = 9; // 54a34d: test si, si
        if ((fr === 0 || ((fr) & 0x8000) !== 0)) { pc = 4; continue; } // 54a350: jle 0x54a355
        { pc = 3; continue; }
      case 3: // 54a352
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a352, R); }
        esi = ((esi - 1) | 0) | 0; // 54a352: dec esi
        { pc = 6; continue; } // 54a353: jmp 0x54a35c
      case 4: // 54a355
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a355, R); }
        if (fr !== 0) { pc = 6; continue; } // 54a355: jne 0x54a35c
        { pc = 5; continue; }
      case 5: // 54a357
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a357, R); }
        esi = 0x6; // 54a357: mov esi, 6
        { pc = 6; continue; }
      case 6: // 54a35c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a35c, R); }
        edi = m.s32((esp + 0x3c /*arg1*/) >>> 0); // 54a35c: mov edi, dword ptr [esp + 0x3c]
        eax = (((esp + 0x8) | 0)) | 0; // 54a360: lea eax, [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54a364: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a365: push eax
        ecx = edi; // 54a366: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a368: call 0x417c10
        eax = m.s32((esp + 0x38 /*arg0*/) >>> 0); // 54a36d: mov eax, dword ptr [esp + 0x38]
        fa = (esi & 0xffff); fb = (eax & 0xffff); fk = 1; // 54a371: cmp si, ax
        if (fa === fb) { pc = 15; continue; } // 54a374: je 0x54a3ce
        { pc = 7; continue; }
      case 7: // 54a376
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a376, R); }
        esi = ((esi - eax) | 0) | 0; // 54a376: sub esi, eax
        fr = ((esi & 0xffff) & (esi & 0xffff)) & 0xffff; fk = 9; // 54a378: test si, si
        if (!(((fr) & 0x8000) !== 0)) { pc = 11; continue; } // 54a37b: jge 0x54a3a3
        { pc = 8; continue; }
      case 8: // 54a37d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a37d, R); }
        fa = (esi & 0xffff); fb = 0xfffd; fk = 1; // 54a37d: cmp si, -3
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 10; continue; } // 54a381: jge 0x54a386
        { pc = 9; continue; }
      case 9: // 54a383
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a383, R); }
        esi = ((esi + 0x7) | 0) | 0; // 54a383: add esi, 7
        { pc = 10; continue; }
      case 10: // 54a386
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a386, R); }
        ecx = (((esp + 0x8) | 0)) | 0; // 54a386: lea ecx, [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54a38a: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54a38b: push ecx
        ecx = edi; // 54a38c: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a38e: call 0x54c8e0
        edx = (((esp + 0x10) | 0)) | 0; // 54a393: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a397: push eax
        m.w32((esp + 0x34 /*loc4*/) >>> 0, 0x0); // 54a398: mov dword ptr [esp + 0x34], 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 54a3a0: push edx
        { pc = 14; continue; } // 54a3a1: jmp 0x54a3c7
      case 11: // 54a3a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a3a3, R); }
        fa = (esi & 0xffff); fb = 0x3; fk = 1; // 54a3a3: cmp si, 3
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 13; continue; } // 54a3a7: jle 0x54a3ac
        { pc = 12; continue; }
      case 12: // 54a3a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a3a9, R); }
        esi = ((esi - 0x7) | 0) | 0; // 54a3a9: sub esi, 7
        { pc = 13; continue; }
      case 13: // 54a3ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a3ac, R); }
        eax = (((esp + 0x18) | 0)) | 0; // 54a3ac: lea eax, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54a3b0: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a3b1: push eax
        ecx = edi; // 54a3b2: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a3b4: call 0x54c8e0
        ecx = (((esp + 0x20) | 0)) | 0; // 54a3b9: lea ecx, [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a3bd: push eax
        m.w32((esp + 0x34 /*loc4*/) >>> 0, 0x1); // 54a3be: mov dword ptr [esp + 0x34], 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54a3c6: push ecx
        { pc = 14; continue; }
      case 14: // 54a3c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a3c7, R); }
        ecx = edi; // 54a3c7: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a3c9: call 0x417c10
        { pc = 15; continue; }
      case 15: // 54a3ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a3ce, R); }
        ecx = m.s32((esp + 0x28 /*locc*/) >>> 0); // 54a3ce: mov ecx, dword ptr [esp + 0x28]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54a3d2: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54a3d3: pop esi
        /* fs */ // 54a3d4: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x2c) | 0) | 0; // 54a3db: add esp, 0x2c
        R.retN = 2; R.rv = eax; pc = -1; break out; // 54a3de: ret 8
      default: throw new Error(`f_54a2d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_54a2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_54a2d0_0(R, 0);
  return R.rv;
}
f_54a2d0.shared = true;
