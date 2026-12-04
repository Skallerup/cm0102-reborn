// 0x7f7490 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 17 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7af600=1tc, 7f6cd0=2c, 804540=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 5, thisEcx: true, calleeClean: false };
const CV1 = { n: 0, thisEcx: false, calleeClean: false };
const CV2 = { n: 9, thisEcx: false, calleeClean: false };
const CV3 = { n: 1, thisEcx: true, calleeClean: true };
const CV4 = { n: 2, thisEcx: false, calleeClean: true };

function f_7f7490_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 7f7490
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7490, R); }
        edx = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 7f7490: mov edx, dword ptr [esp + 4]
        esp = ((esp - 0x204) | 0) | 0; // 7f7494: sub esp, 0x204
        fr = (edx & edx) | 0; fk = 10; // 7f749a: test edx, edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 7f749c: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7f749d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 7f749e: push edi
        edi = ecx; // 7f749f: mov edi, ecx
        if (fr !== 0) { pc = 4; continue; } // 7f74a1: jne 0x7f7512
        { pc = 1; continue; }
      case 1: // 7f74a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f74a3, R); }
        eax = (((esp + 0x10) | 0)) | 0; // 7f74a3: lea eax, [esp + 0x10]
        ecx = (((esp + 0x110) | 0)) | 0; // 7f74a7: lea ecx, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f74ae: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f74af: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f74b0: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f74b1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7b094); // 7f74b2: push 0xa7b094
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f74b7: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7f74bc: add esp, 0x14
        edx = (((esp + 0x10) | 0)) | 0; // 7f74bf: lea edx, [esp + 0x10]
        eax = (((esp + 0x110) | 0)) | 0; // 7f74c3: lea eax, [esp + 0x110]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x231); // 7f74ca: push 0x231
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f74cf: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f74d0: push eax
        { pc = 2; continue; }
      case 2: // 7f74d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f74d1, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x90d130, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f74d1: call 0x90d130
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f74d6: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e8); // 7f74d7: push 0x9870e8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7f74dc: push 0xae24d0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944c9f, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f74e1: call 0x944c9f
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 7f74e6: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xae24d0); // 7f74e8: push 0xae24d0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9870e0); // 7f74ed: push 0x9870e0
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5e8290, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f74f2: call 0x5e8290
        esp = ((esp + 0x24) | 0) | 0; // 7f74f7: add esp, 0x24
        m.w32(0xb67a34, 0x0); // 7f74fa: mov dword ptr [0xb67a34], 0
        { pc = 3; continue; }
      case 3: // 7f7504
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7504, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f7504: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f7505: pop esi
        eax = 0; // 7f7506: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f7508: pop ebx
        esp = ((esp + 0x204) | 0) | 0; // 7f7509: add esp, 0x204
        R.retN = 2; R.rv = eax; pc = -1; break out; // 7f750f: ret 8
      case 4: // 7f7512
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7512, R); }
        esi = m.s32((esp + 0x218 /*arg1*/) >>> 0); // 7f7512: mov esi, dword ptr [esp + 0x218]
        fr = (esi & esi) | 0; fk = 10; // 7f7519: test esi, esi
        if (fr !== 0) { pc = 7; continue; } // 7f751b: jne 0x7f7567
        { pc = 5; continue; }
      case 5: // 7f751d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f751d, R); }
        eax = (((m.u16(0xb77c7a)) << 16 >> 16)) | 0; // 7f751d: movsx eax, word ptr [0xb77c7a]
        ecx = (((eax + eax * 2) | 0)) | 0; // 7f7524: lea ecx, [eax + eax*2]
        ecx = (ecx << 8) | 0; // 7f7527: shl ecx, 8
        esi = m.s32((ecx + 0xb74c26) >>> 0); // 7f752a: mov esi, dword ptr [ecx + 0xb74c26]
        fr = (esi & esi) | 0; fk = 10; // 7f7530: test esi, esi
        if (fr !== 0) { pc = 7; continue; } // 7f7532: jne 0x7f7567
        { pc = 6; continue; }
      case 6: // 7f7534
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7534, R); }
        edx = (((esp + 0x110) | 0)) | 0; // 7f7534: lea edx, [esp + 0x110]
        eax = (((esp + 0x10) | 0)) | 0; // 7f753b: lea eax, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f753f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7f7540: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7f7541: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7f7542: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa7b094); // 7f7543: push 0xa7b094
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x944cff, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f7548: call 0x944cff
        esp = ((esp + 0x14) | 0) | 0; // 7f754d: add esp, 0x14
        ecx = (((esp + 0x110) | 0)) | 0; // 7f7550: lea ecx, [esp + 0x110]
        edx = (((esp + 0x10) | 0)) | 0; // 7f7557: lea edx, [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x23b); // 7f755b: push 0x23b
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f7560: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f7561: push edx
        { pc = 2; continue; } // 7f7562: jmp 0x7f74d1
      case 7: // 7f7567
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7567, R); }
        eax = (eax & -256) | (((m.u8((esi) >>> 0)) & 0xff) << 0); // 7f7567: mov al, byte ptr [esi]
        ebx = (ebx & -256) | (((m.u8(0xae2364 /*STAFF_COUNT*/)) & 0xff) << 0); // 7f7569: mov bl, byte ptr [0xae2364]
        eax = (eax & -256) | (((((eax & 0xff) - (ebx & 0xff)) & 0xff) & 0xff) << 0); // 7f756f: sub al, bl
        fa = (eax & 0xff); fb = 0x10; fr = (fa + fb) & 0xff; fk = 4; eax = (eax & -256) | (((fr) & 0xff) << 0); // 7f7571: add al, 0x10
        if (((fr) & 0x80) !== 0) { pc = 3; continue; } // 7f7573: js 0x7f7504
        { pc = 8; continue; }
      case 8: // 7f7575
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7575, R); }
        fa = (eax & 0xff); fb = 0xf; fk = 0; // 7f7575: cmp al, 0xf
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 3; continue; } // 7f7577: jg 0x7f7504
        { pc = 9; continue; }
      case 9: // 7f7579
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7579, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 7f7579: movsx eax, al
        ecx = m.s32((edi + eax * 4 + 0xc) >>> 0); // 7f757c: mov ecx, dword ptr [edi + eax*4 + 0xc]
        fr = (ecx & ecx) | 0; fk = 10; // 7f7580: test ecx, ecx
        if (fr === 0) { pc = 11; continue; } // 7f7582: je 0x7f7596
        { pc = 10; continue; }
      case 10: // 7f7584
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7584, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f7584: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x804540, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f7585: call 0x804540
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f758a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f758b: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f758c: pop ebx
        esp = ((esp + 0x204) | 0) | 0; // 7f758d: add esp, 0x204
        R.retN = 2; R.rv = eax; pc = -1; break out; // 7f7593: ret 8
      case 11: // 7f7596
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f7596, R); }
        ebx = (ebx & -256) | (((0) & 0xff) << 0); // 7f7596: xor bl, bl
        m.w8((esp + 0xc /*loc204*/) >>> 0, (ebx & 0xff)); // 7f7598: mov byte ptr [esp + 0xc], bl
        { pc = 12; continue; }
      case 12: // 7f759c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f759c, R); }
        ecx = m.s32((esp + 0xc /*loc204*/) >>> 0); // 7f759c: mov ecx, dword ptr [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7f75a0: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7f75a1: push ecx
        ecx = edi; // 7f75a2: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7f6cd0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f75a4: call 0x7f6cd0
        fr = (eax & eax) | 0; fk = 10; // 7f75a9: test eax, eax
        if (fr === 0) { pc = 14; continue; } // 7f75ab: je 0x7f75b3
        { pc = 13; continue; }
      case 13: // 7f75ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f75ad, R); }
        fa = m.u8((eax + 0xa) >>> 0); fb = 0x1; fk = 0; // 7f75ad: cmp byte ptr [eax + 0xa], 1
        if (fa === fb) { pc = 16; continue; } // 7f75b1: je 0x7f75cc
        { pc = 14; continue; }
      case 14: // 7f75b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f75b3, R); }
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 7f75b3: inc bl
        fa = (ebx & 0xff); fb = 0xa; fk = 0; // 7f75b5: cmp bl, 0xa
        m.w8((esp + 0xc /*loc204*/) >>> 0, (ebx & 0xff)); // 7f75b8: mov byte ptr [esp + 0xc], bl
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 12; continue; } // 7f75bc: jl 0x7f759c
        { pc = 15; continue; }
      case 15: // 7f75be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f75be, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f75be: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f75bf: pop esi
        eax = 0; // 7f75c0: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f75c2: pop ebx
        esp = ((esp + 0x204) | 0) | 0; // 7f75c3: add esp, 0x204
        R.retN = 2; R.rv = eax; pc = -1; break out; // 7f75c9: ret 8
      case 16: // 7f75cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7f75cc, R); }
        edx = m.s32((esp + 0x214 /*arg0*/) >>> 0); // 7f75cc: mov edx, dword ptr [esp + 0x214]
        ecx = eax; // 7f75d3: mov ecx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7f75d5: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7af600, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7f75d6: call 0x7af600
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f75db: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f75dc: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7f75dd: pop ebx
        esp = ((esp + 0x204) | 0) | 0; // 7f75de: add esp, 0x204
        R.retN = 2; R.rv = eax; pc = -1; break out; // 7f75e4: ret 8
      default: throw new Error(`f_7f7490: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_7f7490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_7f7490_0(R, 0);
  return R.rv;
}
f_7f7490.shared = true;
