// 0x549f70 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 19 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a2d0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };
const CV3 = { n: 2, thisEcx: true, calleeClean: true };

function f_549f70_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 549f70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f70, R); }
        esp = ((esp - 0x200) | 0) | 0; // 549f70: sub esp, 0x200
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 549f76: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 549f77: push edi
        edi = m.s32((esp + 0x20c /*arg0*/) >>> 0); // 549f78: mov edi, dword ptr [esp + 0x20c]
        esi = ecx; // 549f7f: mov esi, ecx
        fa = (edi & 0xffff); fb = 0x1; fk = 1; // 549f81: cmp di, 1
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 2; continue; } // 549f85: jl 0x549f8d
        { pc = 1; continue; }
      case 1: // 549f87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f87, R); }
        fa = (edi & 0xffff); fb = 0x1f; fk = 1; // 549f87: cmp di, 0x1f
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 3; continue; } // 549f8b: jle 0x549ff2
        { pc = 2; continue; }
      case 2: // 549f8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549f8d, R); }
        eax = (((esp + 0x8) | 0)) | 0; // 549f8d: lea eax, [esp + 8]
        ecx = (((esp + 0x108) | 0)) | 0; // 549f91: lea ecx, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 549f98: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 549f99: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 549f9a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 549f9c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b8478); // 549f9e: push 0x9b8478
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 549fa3: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 549fa8: add esp, 0x14
        edx = (((esp + 0x8) | 0)) | 0; // 549fab: lea edx, [esp + 8]
        eax = (((esp + 0x108) | 0)) | 0; // 549faf: lea eax, [esp + 0x108]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x34); // 549fb6: push 0x34
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 549fb8: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 549fb9: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 549fba: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 549fbf: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 549fc0: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 549fc5: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 549fca: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 549fcf: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 549fd1: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 549fd6: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 549fdb: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 549fe0: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 549fe3: mov dword ptr [0xb67a34], 0
        edi = 0x1; // 549fed: mov edi, 1
        { pc = 3; continue; }
      case 3: // 549ff2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549ff2, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 549ff2: push ebx
        ebx = (ebx & -256) | (((m.u8((esp + 0x214 /*arg1*/) >>> 0)) & 0xff) << 0); // 549ff3: mov bl, byte ptr [esp + 0x214]
        fr = ((ebx & 0xff) & (ebx & 0xff)) & 0xff; fk = 8; // 549ffa: test bl, bl
        if (((fr) & 0x80) !== 0) { pc = 5; continue; } // 549ffc: jl 0x54a003
        { pc = 4; continue; }
      case 4: // 549ffe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x549ffe, R); }
        fa = (ebx & 0xff); fb = 0xb; fk = 0; // 549ffe: cmp bl, 0xb
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 6; continue; } // 54a001: jle 0x54a065
        { pc = 5; continue; }
      case 5: // 54a003
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a003, R); }
        ecx = (((esp + 0x10c) | 0)) | 0; // 54a003: lea ecx, [esp + 0x10c]
        edx = (((esp + 0xc) | 0)) | 0; // 54a00a: lea edx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54a00e: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 54a00f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 54a010: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 54a012: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b8478); // 54a014: push 0x9b8478
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a019: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 54a01e: add esp, 0x14
        eax = (((esp + 0x10c) | 0)) | 0; // 54a021: lea eax, [esp + 0x10c]
        ecx = (((esp + 0xc) | 0)) | 0; // 54a028: lea ecx, [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3b); // 54a02c: push 0x3b
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a02e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 54a02f: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a030: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a035: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 54a036: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 54a03b: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a040: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 54a045: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 54a047: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 54a04c: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a051: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 54a056: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 54a059: mov dword ptr [0xb67a34], 0
        ebx = (ebx & -256) | (((0) & 0xff) << 0); // 54a063: xor bl, bl
        { pc = 6; continue; }
      case 6: // 54a065
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a065, R); }
        ecx = m.s32((esp + 0x218 /*arg2*/) >>> 0); // 54a065: mov ecx, dword ptr [esp + 0x218]
        m.w16((esi + 0x2) >>> 0, (ecx & 0xffff)); // 54a06c: mov word ptr [esi + 2], cx
        ecx = (ecx & 0xffff) | 0; // 54a070: and ecx, 0xffff
        edx = ecx; // 54a076: mov edx, ecx
        fr = (edx & -2147483647) | 0; fk = 10; edx = (fr) | 0; // 54a078: and edx, 0x80000001
        if (!(((fr) | 0) < 0)) { pc = 8; continue; } // 54a07e: jns 0x54a085
        { pc = 7; continue; }
      case 7: // 54a080
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a080, R); }
        edx = ((edx - 1) | 0) | 0; // 54a080: dec edx
        edx = (edx | -2) | 0; // 54a081: or edx, 0xfffffffe
        edx = ((edx + 1) | 0) | 0; // 54a084: inc edx
        { pc = 8; continue; }
      case 8: // 54a085
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a085, R); }
        fa = edx; fb = 0x1; fk = 2; // 54a085: cmp edx, 1
        if (fa === fb) { pc = 15; continue; } // 54a088: je 0x54a0d2
        { pc = 9; continue; }
      case 9: // 54a08a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a08a, R); }
        eax = ecx; // 54a08a: mov eax, ecx
        fr = (eax & -2147483645) | 0; fk = 10; eax = (fr) | 0; // 54a08c: and eax, 0x80000003
        if (!(((fr) | 0) < 0)) { pc = 11; continue; } // 54a091: jns 0x54a098
        { pc = 10; continue; }
      case 10: // 54a093
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a093, R); }
        eax = ((eax - 1) | 0) | 0; // 54a093: dec eax
        fr = (eax | -4) | 0; fk = 10; eax = (fr) | 0; // 54a094: or eax, 0xfffffffc
        fb = (false) ? 1 : 0; fr = (eax + 1) | 0; fk = 14; eax = (fr) | 0; // 54a097: inc eax
        { pc = 11; continue; }
      case 11: // 54a098
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a098, R); }
        if (CC(5, fk, fa, fb, fr)) { pc = 15; continue; } // 54a098: jne 0x54a0d2
        { pc = 12; continue; }
      case 12: // 54a09a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a09a, R); }
        eax = ecx; // 54a09a: mov eax, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 54a09c: push ebp
        edx = eax >> 31; // 54a09d: cdq
        ebp = 0x64; // 54a09e: mov ebp, 0x64
        { const d = ebp; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 54a0a3: idiv ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54a0a5: pop ebp
        fr = (edx & edx) | 0; fk = 10; // 54a0a6: test edx, edx
        if (fr !== 0) { pc = 14; continue; } // 54a0a8: jne 0x54a0b8
        { pc = 13; continue; }
      case 13: // 54a0aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a0aa, R); }
        eax = ecx; // 54a0aa: mov eax, ecx
        ecx = 0x190; // 54a0ac: mov ecx, 0x190
        edx = eax >> 31; // 54a0b1: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 54a0b2: idiv ecx
        fr = (edx & edx) | 0; fk = 10; // 54a0b4: test edx, edx
        if (fr !== 0) { pc = 15; continue; } // 54a0b6: jne 0x54a0d2
        { pc = 14; continue; }
      case 14: // 54a0b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a0b8, R); }
        edx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 54a0b8: movsx edx, bl
        m.w32((esi + 0x4) >>> 0, 0x1); // 54a0bb: mov dword ptr [esi + 4], 1
        eax = (eax & -65536) | (((m.u16((edx * 2 + 0x9b8460) >>> 0)) & 0xffff) << 0); // 54a0c2: mov ax, word ptr [edx*2 + 0x9b8460]
        eax = (eax & -65536) | (((((eax & 0xffff) + (edi & 0xffff)) & 0xffff) & 0xffff) << 0); // 54a0ca: add ax, di
        m.w16((esi) >>> 0, (eax & 0xffff)); // 54a0cd: mov word ptr [esi], ax
        { pc = 16; continue; } // 54a0d0: jmp 0x54a0ea
      case 15: // 54a0d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a0d2, R); }
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 54a0d2: movsx ecx, bl
        m.w32((esi + 0x4) >>> 0, 0x0); // 54a0d5: mov dword ptr [esi + 4], 0
        edx = (edx & -65536) | (((m.u16((ecx * 2 + 0x9b8448) >>> 0)) & 0xffff) << 0); // 54a0dc: mov dx, word ptr [ecx*2 + 0x9b8448]
        edx = (edx & -65536) | (((((edx & 0xffff) + (edi & 0xffff)) & 0xffff) & 0xffff) << 0); // 54a0e4: add dx, di
        m.w16((esi) >>> 0, (edx & 0xffff)); // 54a0e7: mov word ptr [esi], dx
        { pc = 16; continue; }
      case 16: // 54a0ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a0ea, R); }
        eax = m.s32((esp + 0x21c /*arg3*/) >>> 0); // 54a0ea: mov eax, dword ptr [esp + 0x21c]
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54a0f1: pop ebx
        fa = (eax & 0xffff); fb = 0xffff; fk = 1; // 54a0f2: cmp ax, 0xffff
        if (fa === fb) { pc = 18; continue; } // 54a0f6: je 0x54a101
        { pc = 17; continue; }
      case 17: // 54a0f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a0f8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 54a0f8: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 54a0f9: push eax
        ecx = esi; // 54a0fa: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a2d0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 54a0fc: call 0x54a2d0
        { pc = 18; continue; }
      case 18: // 54a101
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54a101, R); }
        eax = esi; // 54a101: mov eax, esi
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54a103: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54a104: pop esi
        esp = ((esp + 0x200) | 0) | 0; // 54a105: add esp, 0x200
        R.retN = 4; R.rv = eax; pc = -1; break out; // 54a10b: ret 0x10
      default: throw new Error(`f_549f70: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_549f70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_549f70_0(R, 0);
  return R.rv;
}
f_549f70.shared = true;
