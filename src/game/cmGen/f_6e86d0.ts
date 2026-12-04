// 0x6e86d0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 33 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5407e0=3, 544410=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 3, thisEcx: false, calleeClean: false };
const CV1 = { n: 2, thisEcx: false, calleeClean: false };

function f_6e86d0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 6e86d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e86d0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e86d0: push ecx
        edx = m.s32(0xdd7120); // 6e86d1: mov edx, dword ptr [0xdd7120]
        eax = m.s32((esp + 0x18 /*arg4*/) >>> 0); // 6e86d7: mov eax, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 6e86db: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e86dc: push ebp
        ebp = m.s32((esp + 0x14 /*arg1*/) >>> 0); // 6e86dd: mov ebp, dword ptr [esp + 0x14]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 6e86e1: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 6e86e2: push edi
        m.w32((esp + 0x10 /*loc4*/) >>> 0, 0x0); // 6e86e3: mov dword ptr [esp + 0x10], 0
        esi = m.s32((ebp) >>> 0); // 6e86eb: mov esi, dword ptr [ebp]
        ebx = (ebx & -256) | (((0x1) & 0xff) << 0); // 6e86ee: mov bl, 1
        esi = ((esi + edx) | 0) | 0; // 6e86f0: add esi, edx
        fa = (eax & 0xffff); fb = 0xffff; fk = 1; // 6e86f2: cmp ax, 0xffff
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 2; continue; } // 6e86f6: jle 0x6e870e
        { pc = 1; continue; }
      case 1: // 6e86f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e86f8, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e86f8: movsx ecx, ax
        eax = 0x51eb851f; // 6e86fb: mov eax, 0x51eb851f
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e8700: imul ecx
        edx = (edx >> 4) | 0; // 6e8702: sar edx, 4
        eax = edx; // 6e8705: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 6e8707: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 6e870a: add edx, eax
        { pc = 5; continue; } // 6e870c: jmp 0x6e8740
      case 2: // 6e870e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e870e, R); }
        eax = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 6e870e: mov eax, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 6e8712: push 0
        fr = (eax & eax) | 0; fk = 10; // 6e8714: test eax, eax
        if (fr !== 0) { pc = 4; continue; } // 6e8716: jne 0x6e8722
        { pc = 3; continue; }
      case 3: // 6e8718
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8718, R); }
        edx = m.s32((esp + 0x24 /*arg2*/) >>> 0); // 6e8718: mov edx, dword ptr [esp + 0x24]
        eax = m.s32((edx + 0xcf) >>> 0); // 6e871c: mov eax, dword ptr [edx + 0xcf]
        { pc = 4; continue; }
      case 4: // 6e8722
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8722, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e8722: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 6e8723: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e8724: call 0x5407e0
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 6e8729: movsx ecx, ax
        eax = 0x51eb851f; // 6e872c: mov eax, 0x51eb851f
        esp = ((esp + 0xc) | 0) | 0; // 6e8731: add esp, 0xc
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e8734: imul ecx
        edx = (edx >> 4) | 0; // 6e8736: sar edx, 4
        ecx = edx; // 6e8739: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 6e873b: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e873e: add edx, ecx
        { pc = 5; continue; }
      case 5: // 6e8740
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8740, R); }
        edi = edx; // 6e8740: mov edi, edx
        edx = (edx & -256) | (((m.u8((esp + 0x24 /*arg3*/) >>> 0)) & 0xff) << 0); // 6e8742: mov dl, byte ptr [esp + 0x24]
        fa = (edx & 0xff); fb = 0x2; fk = 0; // 6e8746: cmp dl, 2
        if (fa !== fb) { pc = 7; continue; } // 6e8749: jne 0x6e8752
        { pc = 6; continue; }
      case 6: // 6e874b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e874b, R); }
        m.w8((esp + 0x28 /*arg4*/) >>> 0, 0x0); // 6e874b: mov byte ptr [esp + 0x28], 0
        { pc = 11; continue; } // 6e8750: jmp 0x6e876a
      case 7: // 6e8752
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8752, R); }
        eax = m.s32((ebp + 0x61) >>> 0); // 6e8752: mov eax, dword ptr [ebp + 0x61]
        ecx = (ecx & -256) | (((m.u8((eax + 0xf) >>> 0)) & 0xff) << 0); // 6e8755: mov cl, byte ptr [eax + 0xf]
        eax = (eax & -256) | (((m.u8((ebp + 0x18) >>> 0)) & 0xff) << 0); // 6e8758: mov al, byte ptr [ebp + 0x18]
        fa = (ecx & 0xff); fb = 0x14; fk = 0; // 6e875b: cmp cl, 0x14
        if (fa !== fb) { pc = 9; continue; } // 6e875e: jne 0x6e8764
        { pc = 8; continue; }
      case 8: // 6e8760
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8760, R); }
        eax = (eax & -256) | (((((eax & 0xff) - 0x1a) & 0xff) & 0xff) << 0); // 6e8760: sub al, 0x1a
        { pc = 10; continue; } // 6e8762: jmp 0x6e8766
      case 9: // 6e8764
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8764, R); }
        eax = (eax & -256) | (((((eax & 0xff) - 0x17) & 0xff) & 0xff) << 0); // 6e8764: sub al, 0x17
        { pc = 10; continue; }
      case 10: // 6e8766
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8766, R); }
        m.w8((esp + 0x28 /*arg4*/) >>> 0, (eax & 0xff)); // 6e8766: mov byte ptr [esp + 0x28], al
        { pc = 11; continue; }
      case 11: // 6e876a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e876a, R); }
        eax = m.s32((esp + 0x18 /*arg0*/) >>> 0); // 6e876a: mov eax, dword ptr [esp + 0x18]
        fr = (eax & eax) | 0; fk = 10; // 6e876e: test eax, eax
        if (fr === 0) { pc = 18; continue; } // 6e8770: je 0x6e87cb
        { pc = 12; continue; }
      case 12: // 6e8772
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8772, R); }
        ecx = m.s32((eax + 0x69) >>> 0); // 6e8772: mov ecx, dword ptr [eax + 0x69]
        esi = ((esi + m.s32((eax) >>> 0)) | 0) | 0; // 6e8775: add esi, dword ptr [eax]
        fr = (ecx & ecx) | 0; fk = 10; // 6e8777: test ecx, ecx
        m.w32((esp + 0x10 /*loc4*/) >>> 0, ecx); // 6e8779: mov dword ptr [esp + 0x10], ecx
        if (fr === 0) { pc = 18; continue; } // 6e877d: je 0x6e87cb
        { pc = 13; continue; }
      case 13: // 6e877f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e877f, R); }
        fa = (edx & 0xff); fb = 0x2; fk = 0; // 6e877f: cmp dl, 2
        if (fa !== fb) { pc = 18; continue; } // 6e8782: jne 0x6e87cb
        { pc = 14; continue; }
      case 14: // 6e8784
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8784, R); }
        fa = (edi & 0xffff); fb = 0x32; fk = 1; // 6e8784: cmp di, 0x32
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 18; continue; } // 6e8788: jle 0x6e87cb
        { pc = 15; continue; }
      case 15: // 6e878a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e878a, R); }
        eax = ecx; // 6e878a: mov eax, ecx
        ecx = (ecx & -256) | (((m.u8((eax + 0x17) >>> 0)) & 0xff) << 0); // 6e878c: mov cl, byte ptr [eax + 0x17]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e878f: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 6e8790: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544410, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e8791: call 0x544410
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e8796: movsx eax, al
        eax = ((eax - 0xa) | 0) | 0; // 6e8799: sub eax, 0xa
        ebp = 0xc8; // 6e879c: mov ebp, 0xc8
        esp = ((esp + 0x8) | 0) | 0; // 6e87a1: add esp, 8
        edx = (((eax + eax * 4) | 0)) | 0; // 6e87a4: lea edx, [eax + eax*4]
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 6e87a7: movsx eax, di
        ecx = (((eax + edx * 2) | 0)) | 0; // 6e87aa: lea ecx, [eax + edx*2]
        eax = esi; // 6e87ad: mov eax, esi
        edx = eax >> 31; // 6e87af: cdq
        { const d = ebp; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e87b0: idiv ebp
        fa = ecx; fb = edx; fk = 2; // 6e87b2: cmp ecx, edx
        if (fa <= fb) { pc = 17; continue; } // 6e87b4: jle 0x6e87c7
        { pc = 16; continue; }
      case 16: // 6e87b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e87b6, R); }
        edx = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 6e87b6: mov edx, dword ptr [esp + 0x1c]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e87ba: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e87bb: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e87bc: pop ebp
        eax = m.s32((edx + 0x61) >>> 0); // 6e87bd: mov eax, dword ptr [edx + 0x61]
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e87c0: pop ebx
        eax = (eax & -65536) | (((m.u16((eax + 0x5) >>> 0)) & 0xffff) << 0); // 6e87c1: mov ax, word ptr [eax + 5]
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e87c5: pop ecx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e87c6: ret
      case 17: // 6e87c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e87c7, R); }
        ebp = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 6e87c7: mov ebp, dword ptr [esp + 0x1c]
        { pc = 18; continue; }
      case 18: // 6e87cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e87cb, R); }
        eax = esi; // 6e87cb: mov eax, esi
        ecx = 0x65; // 6e87cd: mov ecx, 0x65
        edx = eax >> 31; // 6e87d2: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e87d3: idiv ecx
        ecx = m.s32((esp + 0x10 /*loc4*/) >>> 0); // 6e87d5: mov ecx, dword ptr [esp + 0x10]
        fr = (ecx & ecx) | 0; fk = 10; // 6e87d9: test ecx, ecx
        m.w32((esp + 0x1c /*arg1*/) >>> 0, edx); // 6e87db: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 6e87df: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.01; // 6e87e3: fmul qword ptr [0x967898]
        R.m.wf32(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6e87e9: fstp dword ptr [esp + 0x1c]
        if (fr === 0) { pc = 27; continue; } // 6e87ed: je 0x6e885a
        { pc = 19; continue; }
      case 19: // 6e87ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e87ef, R); }
        eax = esi; // 6e87ef: mov eax, esi
        ebx = 0xa; // 6e87f1: mov ebx, 0xa
        edx = eax >> 31; // 6e87f6: cdq
        { const d = ebx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e87f7: idiv ebx
        fr = (edx & edx) | 0; fk = 10; // 6e87f9: test edx, edx
        if (fr !== 0) { pc = 21; continue; } // 6e87fb: jne 0x6e8809
        { pc = 20; continue; }
      case 20: // 6e87fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e87fd, R); }
        R.fpush(R.f32(((esp + 0x1c) | 0))); // 6e87fd: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 20.0; // 6e8801: fmul dword ptr [0x96afb0]
        { pc = 25; continue; } // 6e8807: jmp 0x6e8846
      case 21: // 6e8809
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8809, R); }
        fa = m.u8((esp + 0x24 /*arg3*/) >>> 0); fb = 0x2; fk = 0; // 6e8809: cmp byte ptr [esp + 0x24], 2
        if (fa !== fb) { pc = 23; continue; } // 6e880e: jne 0x6e882a
        { pc = 22; continue; }
      case 22: // 6e8810
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8810, R); }
        edx = (edx & -256) | (((m.u8((ecx + 0x17) >>> 0)) & 0xff) << 0); // 6e8810: mov dl, byte ptr [ecx + 0x17]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e8813: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e8814: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544410, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e8815: call 0x544410
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e881a: movsx eax, al
        m.w32((esp + 0x20 /*arg0*/) >>> 0, eax); // 6e881d: mov dword ptr [esp + 0x20], eax
        esp = ((esp + 0x8) | 0) | 0; // 6e8821: add esp, 8
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 6e8824: fild dword ptr [esp + 0x18]
        { pc = 24; continue; } // 6e8828: jmp 0x6e8842
      case 23: // 6e882a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e882a, R); }
        edx = (edx & -256) | (((m.u8((ecx + 0x18) >>> 0)) & 0xff) << 0); // 6e882a: mov dl, byte ptr [ecx + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 6e882d: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 6e882e: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544410, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 6e882f: call 0x544410
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e8834: movsx eax, al
        m.w32((esp + 0x20 /*arg0*/) >>> 0, eax); // 6e8837: mov dword ptr [esp + 0x20], eax
        esp = ((esp + 0x8) | 0) | 0; // 6e883b: add esp, 8
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 6e883e: fild dword ptr [esp + 0x18]
        { pc = 24; continue; }
      case 24: // 6e8842
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8842, R); }
        R.st[0] = R.st[0] * R.f32(((esp + 0x1c) | 0)); // 6e8842: fmul dword ptr [esp + 0x1c]
        { pc = 25; continue; }
      case 25: // 6e8846
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8846, R); }
        R.st[0] = R.st[0] + 0.5; // 6e8846: fadd qword ptr [0x968968]
        R.ftol(); eax = R.eax; edx = R.edx; // 6e884c: call 0x945640
        ebx = (ebx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 6e8851: mov bl, al
        fa = (ebx & 0xff); fb = 0x14; fk = 0; // 6e8853: cmp bl, 0x14
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 27; continue; } // 6e8856: jle 0x6e885a
        { pc = 26; continue; }
      case 26: // 6e8858
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8858, R); }
        ebx = (ebx & -256) | (((0x14) & 0xff) << 0); // 6e8858: mov bl, 0x14
        { pc = 27; continue; }
      case 27: // 6e885a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e885a, R); }
        fa = m.u8((esp + 0x24 /*arg3*/) >>> 0); fb = 0x2; fk = 0; // 6e885a: cmp byte ptr [esp + 0x24], 2
        if (fa !== fb) { pc = 29; continue; } // 6e885f: jne 0x6e8891
        { pc = 28; continue; }
      case 28: // 6e8861
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8861, R); }
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e8861: movsx ecx, bl
        edx = 0x15; // 6e8864: mov edx, 0x15
        eax = esi; // 6e8869: mov eax, esi
        edx = ((edx - ecx) | 0) | 0; // 6e886b: sub edx, ecx
        edx = (edx << 1) | 0; // 6e886d: shl edx, 1
        esi = edx; // 6e886f: mov esi, edx
        edx = eax >> 31; // 6e8871: cdq
        { const d = esi; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e8872: idiv esi
        eax = (eax & -65536) | (((((((ebx & 0xff)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 6e8874: movsx ax, bl
        esi = (((edx + eax + -0x15) | 0)) | 0; // 6e8878: lea esi, [edx + eax - 0x15]
        eax = ecx; // 6e887c: mov eax, ecx
        ecx = m.s32((ebp + 0x61) >>> 0); // 6e887e: mov ecx, dword ptr [ebp + 0x61]
        edx = eax >> 31; // 6e8881: cdq
        ecx = (((m.u16((ecx + 0x5) >>> 0)) << 16 >> 16)) | 0; // 6e8882: movsx ecx, word ptr [ecx + 5]
        eax = ((eax - edx) | 0) | 0; // 6e8886: sub eax, edx
        eax = (eax >> 1) | 0; // 6e8888: sar eax, 1
        eax = (eax & -256) | (((((eax & 0xff) + 0xa) & 0xff) & 0xff) << 0); // 6e888a: add al, 0xa
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e888c: movsx eax, al
        { pc = 32; continue; } // 6e888f: jmp 0x6e88d2
      case 29: // 6e8891
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8891, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x28 /*arg4*/) >>> 0)) & 0xff) << 0); // 6e8891: mov al, byte ptr [esp + 0x28]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 6e8895: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 31; continue; } // 6e8897: jle 0x6e88a4
        { pc = 30; continue; }
      case 30: // 6e8899
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e8899, R); }
        eax = (eax & -65536) | (((((((eax & 0xff)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 6e8899: movsx ax, al
        edx = eax; // 6e889d: mov edx, eax
        edx = (Math.imul(eax, edx)) | 0; // 6e889f: imul edx, eax
        edi = ((edi - edx) | 0) | 0; // 6e88a2: sub edi, edx
        { pc = 31; continue; }
      case 31: // 6e88a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e88a4, R); }
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 6e88a4: movsx ecx, bl
        edx = 0x15; // 6e88a7: mov edx, 0x15
        eax = esi; // 6e88ac: mov eax, esi
        edx = ((edx - ecx) | 0) | 0; // 6e88ae: sub edx, ecx
        edx = (edx << 1) | 0; // 6e88b0: shl edx, 1
        esi = edx; // 6e88b2: mov esi, edx
        edx = eax >> 31; // 6e88b4: cdq
        { const d = esi; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 6e88b5: idiv esi
        eax = (eax & -65536) | (((((((ebx & 0xff)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 6e88b7: movsx ax, bl
        esi = (((edx + eax + -0x15) | 0)) | 0; // 6e88bb: lea esi, [edx + eax - 0x15]
        eax = ecx; // 6e88bf: mov eax, ecx
        ecx = m.s32((ebp + 0x61) >>> 0); // 6e88c1: mov ecx, dword ptr [ebp + 0x61]
        edx = eax >> 31; // 6e88c4: cdq
        ecx = (((m.u16((ecx + 0x7) >>> 0)) << 16 >> 16)) | 0; // 6e88c5: movsx ecx, word ptr [ecx + 7]
        eax = ((eax - edx) | 0) | 0; // 6e88c9: sub eax, edx
        eax = (eax >> 1) | 0; // 6e88cb: sar eax, 1
        eax = (eax & -256) | (((((eax & 0xff) + 0xa) & 0xff) & 0xff) << 0); // 6e88cd: add al, 0xa
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 6e88cf: movsx eax, al
        { pc = 32; continue; }
      case 32: // 6e88d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x6e88d2, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 6e88d2: movsx edx, si
        ecx = ((ecx + edx) | 0) | 0; // 6e88d5: add ecx, edx
        edx = 0x14; // 6e88d7: mov edx, 0x14
        ecx = (Math.imul(eax, ecx)) | 0; // 6e88dc: imul ecx, eax
        edx = ((edx - eax) | 0) | 0; // 6e88df: sub edx, eax
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 6e88e1: movsx eax, di
        edx = (Math.imul(eax, edx)) | 0; // 6e88e4: imul edx, eax
        ecx = ((ecx + edx) | 0) | 0; // 6e88e7: add ecx, edx
        eax = 0x66666667; // 6e88e9: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 6e88ee: imul ecx
        edx = (edx >> 3) | 0; // 6e88f0: sar edx, 3
        ecx = edx; // 6e88f3: mov ecx, edx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e88f5: pop edi
        ecx = ((ecx >>> 31) | 0) | 0; // 6e88f6: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 6e88f9: add edx, ecx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e88fb: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e88fc: pop ebp
        eax = (eax & -65536) | ((((edx & 0xffff)) & 0xffff) << 0); // 6e88fd: mov ax, dx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e8900: pop ebx
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 6e8901: pop ecx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 6e8902: ret
      default: throw new Error(`f_6e86d0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_6e86d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_6e86d0_0(R, 0);
  return R.rv;
}
f_6e86d0.shared = true;
