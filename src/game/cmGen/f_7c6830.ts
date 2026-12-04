// 0x7c6830 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 21 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 2, thisEcx: true, calleeClean: true };
const CV1 = { n: 5, thisEcx: false, calleeClean: false };

function f_7c6830_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 7c6830
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6830, R); }
        esp = ((esp - 0x8) | 0) | 0; // 7c6830: sub esp, 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 7c6833: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7c6834: push esi
        esi = m.s32((esp + 0x14 /*arg0*/) >>> 0); // 7c6835: mov esi, dword ptr [esp + 0x14]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 7c6839: push edi
        fr = (esi & esi) | 0; fk = 10; // 7c683a: test esi, esi
        ebx = ecx; // 7c683c: mov ebx, ecx
        if (fr === 0) { pc = 3; continue; } // 7c683e: je 0x7c6868
        { pc = 1; continue; }
      case 1: // 7c6840
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6840, R); }
        eax = m.s32((esi) >>> 0); // 7c6840: mov eax, dword ptr [esi]
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 7c6842: mov ecx, dword ptr [0xae2364]
        fa = eax; fb = ecx; fk = 2; // 7c6848: cmp eax, ecx
        if (fa < fb) { pc = 3; continue; } // 7c684a: jl 0x7c6868
        { pc = 2; continue; }
      case 2: // 7c684c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c684c, R); }
        ecx = m.s32((esi + 0x1a) >>> 0); // 7c684c: mov ecx, dword ptr [esi + 0x1a]
        ebx = (ebx & -256) | (((m.u8((esp + 0x20 /*arg2*/) >>> 0)) & 0xff) << 0); // 7c684f: mov bl, byte ptr [esp + 0x20]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c6853: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c6854: pop esi
        edx = (edx & -256) | (((m.u8((ecx + 0x77) >>> 0)) & 0xff) << 0); // 7c6855: mov dl, byte ptr [ecx + 0x77]
        fa = (edx & 0xff); fb = (ebx & 0xff); fk = 0; // 7c6858: cmp dl, bl
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c685a: pop ebx
        eax = (eax & -256) | ((((fa !== fb) ? 1 : 0) & 0xff) << 0); // 7c685b: setne al
        eax = ((eax - 1) | 0) | 0; // 7c685e: dec eax
        eax = (eax & 0xa) | 0; // 7c685f: and eax, 0xa
        esp = ((esp + 0x8) | 0) | 0; // 7c6862: add esp, 8
        R.retN = 4; R.rv = eax; pc = -1; break out; // 7c6865: ret 0x10
      case 3: // 7c6868
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6868, R); }
        eax = m.s32((esp + 0x24 /*arg3*/) >>> 0); // 7c6868: mov eax, dword ptr [esp + 0x24]
        edi = m.s32((esp + 0x1c /*arg1*/) >>> 0); // 7c686c: mov edi, dword ptr [esp + 0x1c]
        fr = (eax & eax) | 0; fk = 10; // 7c6870: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 7c6872: je 0x7c68a6
        { pc = 4; continue; }
      case 4: // 7c6874
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6874, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 7c6874: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 7c687a: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 7c687b: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7c687c: call 0x4cf5f0
        fr = (eax & eax) | 0; fk = 10; // 7c6881: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 7c6883: je 0x7c68a6
        { pc = 5; continue; }
      case 5: // 7c6885
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6885, R); }
        ecx = m.s32((esi + 0x39) >>> 0); // 7c6885: mov ecx, dword ptr [esi + 0x39]
        fr = (ecx & ecx) | 0; fk = 10; // 7c6888: test ecx, ecx
        if (fr === 0) { pc = 8; continue; } // 7c688a: je 0x7c68a6
        { pc = 6; continue; }
      case 6: // 7c688c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c688c, R); }
        edx = m.s32((edi + 0x53) >>> 0); // 7c688c: mov edx, dword ptr [edi + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 7c688f: push ebp
        ebp = m.s32((ecx + 0x53) >>> 0); // 7c6890: mov ebp, dword ptr [ecx + 0x53]
        fa = edx; fb = ebp; fk = 2; // 7c6893: cmp edx, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c6895: pop ebp
        if (fa !== fb) { pc = 8; continue; } // 7c6896: jne 0x7c68a6
        { pc = 7; continue; }
      case 7: // 7c6898
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6898, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x4f) >>> 0)) & 0xff) << 0); // 7c6898: mov al, byte ptr [eax + 0x4f]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c689b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c689c: pop esi
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 7c689d: and al, 0xf
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c689f: pop ebx
        esp = ((esp + 0x8) | 0) | 0; // 7c68a0: add esp, 8
        R.retN = 4; R.rv = eax; pc = -1; break out; // 7c68a3: ret 0x10
      case 8: // 7c68a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68a6, R); }
        fr = (edi & edi) | 0; fk = 10; // 7c68a6: test edi, edi
        if (fr === 0) { pc = 13; continue; } // 7c68a8: je 0x7c68c8
        { pc = 9; continue; }
      case 9: // 7c68aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68aa, R); }
        edi = m.s32((edi + 0x53) >>> 0); // 7c68aa: mov edi, dword ptr [edi + 0x53]
        fr = (edi & edi) | 0; fk = 10; // 7c68ad: test edi, edi
        if (fr === 0) { pc = 13; continue; } // 7c68af: je 0x7c68c8
        { pc = 10; continue; }
      case 10: // 7c68b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68b1, R); }
        eax = m.s32((esi + 0x1a) >>> 0); // 7c68b1: mov eax, dword ptr [esi + 0x1a]
        ecx = (ecx & -256) | (((m.u8((edi + 0x77) >>> 0)) & 0xff) << 0); // 7c68b4: mov cl, byte ptr [edi + 0x77]
        fa = m.u8((eax + 0x77) >>> 0); fb = (ecx & 0xff); fk = 0; // 7c68b7: cmp byte ptr [eax + 0x77], cl
        if (fa === fb) { pc = 20; continue; } // 7c68ba: je 0x7c6925
        { pc = 11; continue; }
      case 11: // 7c68bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68bc, R); }
        eax = m.s32((esi + 0x1e) >>> 0); // 7c68bc: mov eax, dword ptr [esi + 0x1e]
        fr = (eax & eax) | 0; fk = 10; // 7c68bf: test eax, eax
        if (fr === 0) { pc = 13; continue; } // 7c68c1: je 0x7c68c8
        { pc = 12; continue; }
      case 12: // 7c68c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68c3, R); }
        fa = m.u8((eax + 0x77) >>> 0); fb = (ecx & 0xff); fk = 0; // 7c68c3: cmp byte ptr [eax + 0x77], cl
        if (fa === fb) { pc = 20; continue; } // 7c68c6: je 0x7c6925
        { pc = 13; continue; }
      case 13: // 7c68c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68c8, R); }
        edx = m.s32((esi + 0x1a) >>> 0); // 7c68c8: mov edx, dword ptr [esi + 0x1a]
        ecx = (ecx & -256) | (((m.u8((esp + 0x20 /*arg2*/) >>> 0)) & 0xff) << 0); // 7c68cb: mov cl, byte ptr [esp + 0x20]
        fa = m.u8((edx + 0x77) >>> 0); fb = (ecx & 0xff); fk = 0; // 7c68cf: cmp byte ptr [edx + 0x77], cl
        if (fa === fb) { pc = 20; continue; } // 7c68d2: je 0x7c6925
        { pc = 14; continue; }
      case 14: // 7c68d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68d4, R); }
        eax = m.s32((esi + 0x1e) >>> 0); // 7c68d4: mov eax, dword ptr [esi + 0x1e]
        fr = (eax & eax) | 0; fk = 10; // 7c68d7: test eax, eax
        if (fr === 0) { pc = 16; continue; } // 7c68d9: je 0x7c68e0
        { pc = 15; continue; }
      case 15: // 7c68db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68db, R); }
        fa = m.u8((eax + 0x77) >>> 0); fb = (ecx & 0xff); fk = 0; // 7c68db: cmp byte ptr [eax + 0x77], cl
        if (fa === fb) { pc = 20; continue; } // 7c68de: je 0x7c6925
        { pc = 16; continue; }
      case 16: // 7c68e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68e0, R); }
        eax = m.s32((ebx + 0x3c) >>> 0); // 7c68e0: mov eax, dword ptr [ebx + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 7c68e3: test eax, eax
        if (fr !== 0) { pc = 18; continue; } // 7c68e5: jne 0x7c68f2
        { pc = 17; continue; }
      case 17: // 7c68e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68e7, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c68e7: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c68e8: pop esi
        eax = (eax & -256) | (((0) & 0xff) << 0); // 7c68e9: xor al, al
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c68eb: pop ebx
        esp = ((esp + 0x8) | 0) | 0; // 7c68ec: add esp, 8
        R.retN = 4; R.rv = eax; pc = -1; break out; // 7c68ef: ret 0x10
      case 18: // 7c68f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c68f2, R); }
        edx = m.s32((esi) >>> 0); // 7c68f2: mov edx, dword ptr [esi]
        m.w8((esp + 0x10 /*loc4*/) >>> 0, (ecx & 0xff)); // 7c68f4: mov byte ptr [esp + 0x10], cl
        ecx = m.s32((ebx + 0x44) >>> 0); // 7c68f8: mov ecx, dword ptr [ebx + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7c6d40); // 7c68fb: push 0x7c6d40
        m.w32((esp + 0x10 /*loc8*/) >>> 0, edx); // 7c6900: mov dword ptr [esp + 0x10], edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 7c6904: push 6
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 7c6906: push ecx
        edx = (((esp + 0x18) | 0)) | 0; // 7c6907: lea edx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 7c690b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 7c690c: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 7c690d: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 7c6912: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 7c6915: test eax, eax
        if (fr === 0) { pc = 17; continue; } // 7c6917: je 0x7c68e7
        { pc = 19; continue; }
      case 19: // 7c6919
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6919, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x5) >>> 0)) & 0xff) << 0); // 7c6919: mov al, byte ptr [eax + 5]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c691c: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c691d: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c691e: pop ebx
        esp = ((esp + 0x8) | 0) | 0; // 7c691f: add esp, 8
        R.retN = 4; R.rv = eax; pc = -1; break out; // 7c6922: ret 0x10
      case 20: // 7c6925
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x7c6925, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c6925: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c6926: pop esi
        eax = (eax & -256) | (((0xa) & 0xff) << 0); // 7c6927: mov al, 0xa
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 7c6929: pop ebx
        esp = ((esp + 0x8) | 0) | 0; // 7c692a: add esp, 8
        R.retN = 4; R.rv = eax; pc = -1; break out; // 7c692d: ret 0x10
      default: throw new Error(`f_7c6830: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_7c6830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_7c6830_0(R, 0);
  return R.rv;
}
f_7c6830.shared = true;
