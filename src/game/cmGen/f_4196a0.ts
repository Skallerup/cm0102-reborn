// 0x4196a0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 13 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 1, thisEcx: true, calleeClean: true };

function f_4196a0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 4196a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196a0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 4196a0: push ebp
        ebp = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 4196a1: mov ebp, dword ptr [esp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 4196a5: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 4196a6: push edi
        fr = (ebp & ebp) | 0; fk = 10; // 4196a7: test ebp, ebp
        edi = ecx; // 4196a9: mov edi, ecx
        if (fr === 0) { pc = 12; continue; } // 4196ab: je 0x419709
        { pc = 1; continue; }
      case 1: // 4196ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196ad, R); }
        eax = m.s32((edi + 0xc) >>> 0); // 4196ad: mov eax, dword ptr [edi + 0xc]
        fr = (eax & eax) | 0; fk = 10; // 4196b0: test eax, eax
        if (fr === 0) { pc = 12; continue; } // 4196b2: je 0x419709
        { pc = 2; continue; }
      case 2: // 4196b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196b4, R); }
        ecx = m.s32((ebp) >>> 0); // 4196b4: mov ecx, dword ptr [ebp]
        ecx = ((ecx + eax) | 0) | 0; // 4196b7: add ecx, eax
        eax = (eax & -256) | (((m.u8((ecx) >>> 0)) & 0xff) << 0); // 4196b9: mov al, byte ptr [ecx]
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 4196bb: test al, 1
        if (fr === 0) { pc = 12; continue; } // 4196bd: je 0x419709
        { pc = 3; continue; }
      case 3: // 4196bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196bf, R); }
        edx = (edx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 4196bf: mov dl, al
        fr = ((edx & 0xff) | 0x1) & 0xff; fk = 8; edx = (edx & -256) | (((fr) & 0xff) << 0); // 4196c1: or dl, 1
        if (fr === 0) { pc = 5; continue; } // 4196c4: je 0x4196ca
        { pc = 4; continue; }
      case 4: // 4196c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196c6, R); }
        eax = (eax & -256) | (((((eax & 0xff) ^ 0x1) & 0xff) & 0xff) << 0); // 4196c6: xor al, 1
        m.w8((ecx) >>> 0, (eax & 0xff)); // 4196c8: mov byte ptr [ecx], al
        { pc = 5; continue; }
      case 5: // 4196ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196ca, R); }
        eax = m.s32((edi) >>> 0); // 4196ca: mov eax, dword ptr [edi]
        fr = (eax & eax) | 0; fk = 10; // 4196cc: test eax, eax
        if (fr === 0) { pc = 12; continue; } // 4196ce: je 0x419709
        { pc = 6; continue; }
      case 6: // 4196d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196d0, R); }
        ecx = m.s32((eax + 0x2) >>> 0); // 4196d0: mov ecx, dword ptr [eax + 2]
        esi = 0; // 4196d3: xor esi, esi
        m.w32((eax + 0xa) >>> 0, ecx); // 4196d5: mov dword ptr [eax + 0xa], ecx
        ecx = m.s32((edi) >>> 0); // 4196d8: mov ecx, dword ptr [edi]
        fa = m.u16((ecx) >>> 0); fb = (esi & 0xffff); fk = 1; // 4196da: cmp word ptr [ecx], si
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 12; continue; } // 4196dd: jle 0x419709
        { pc = 7; continue; }
      case 7: // 4196df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196df, R); }
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 4196df: call 0x68d1b0
        fr = (eax & eax) | 0; fk = 10; // 4196e4: test eax, eax
        if (fr === 0) { pc = 12; continue; } // 4196e6: je 0x419709
        { pc = 8; continue; }
      case 8: // 4196e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196e8, R); }
        edx = m.s32((eax) >>> 0); // 4196e8: mov edx, dword ptr [eax]
        ecx = m.s32((ebp) >>> 0); // 4196ea: mov ecx, dword ptr [ebp]
        fa = edx; fb = ecx; fk = 2; // 4196ed: cmp edx, ecx
        if (fa === fb) { pc = 11; continue; } // 4196ef: je 0x419701
        { pc = 9; continue; }
      case 9: // 4196f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196f1, R); }
        ecx = m.s32((edi) >>> 0); // 4196f1: mov ecx, dword ptr [edi]
        esi = ((esi + 1) | 0) | 0; // 4196f3: inc esi
        eax = (((m.u16((ecx) >>> 0)) << 16 >> 16)) | 0; // 4196f4: movsx eax, word ptr [ecx]
        fa = esi; fb = eax; fk = 2; // 4196f7: cmp esi, eax
        if (fa < fb) { pc = 7; continue; } // 4196f9: jl 0x4196df
        { pc = 10; continue; }
      case 10: // 4196fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x4196fb, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4196fb: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4196fc: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 4196fd: pop ebp
        R.retN = 1; R.rv = eax; pc = -1; break out; // 4196fe: ret 4
      case 11: // 419701
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x419701, R); }
        ecx = m.s32((edi) >>> 0); // 419701: mov ecx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 419703: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x68d1f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 419704: call 0x68d1f0
        { pc = 12; continue; }
      case 12: // 419709
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x419709, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 419709: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 41970a: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 41970b: pop ebp
        R.retN = 1; R.rv = eax; pc = -1; break out; // 41970c: ret 4
      default: throw new Error(`f_4196a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_4196a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_4196a0_0(R, 0);
  return R.rv;
}
f_4196a0.shared = true;
