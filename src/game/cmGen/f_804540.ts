// 0x804540 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 5 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7af600=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: true, calleeClean: true };

function f_804540_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 804540
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x804540, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 804540: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 804541: push esi
        esi = ecx; // 804542: mov esi, ecx
        ebx = (ebx & -256) | (((0) & 0xff) << 0); // 804544: xor bl, bl
        ecx = (ecx & -256) | (((0x1) & 0xff) << 0); // 804546: mov cl, 1
        { pc = 1; continue; }
      case 1: // 804548
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x804548, R); }
        edx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 804548: movsx edx, bl
        eax = (((edx * 8) | 0)) | 0; // 80454b: lea eax, [edx*8]
        eax = ((eax - edx) | 0) | 0; // 804552: sub eax, edx
        eax = (((eax + eax * 2) | 0)) | 0; // 804554: lea eax, [eax + eax*2]
        edx = (((edx + eax * 2) | 0)) | 0; // 804557: lea edx, [edx + eax*2]
        edx = (edx << 4) | 0; // 80455a: shl edx, 4
        eax = (((edx + esi + 0x1) | 0)) | 0; // 80455d: lea eax, [edx + esi + 1]
        edx = (edx & -256) | (((m.u8((edx + esi + 0xb) >>> 0)) & 0xff) << 0); // 804561: mov dl, byte ptr [edx + esi + 0xb]
        fa = (edx & 0xff); fb = (ecx & 0xff); fk = 0; // 804565: cmp dl, cl
        if (fa === fb) { pc = 4; continue; } // 804567: je 0x804577
        { pc = 2; continue; }
      case 2: // 804569
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x804569, R); }
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 804569: inc bl
        fa = (ebx & 0xff); fb = 0xa; fk = 0; // 80456b: cmp bl, 0xa
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 1; continue; } // 80456e: jl 0x804548
        { pc = 3; continue; }
      case 3: // 804570
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x804570, R); }
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 804570: pop esi
        eax = 0; // 804571: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 804573: pop ebx
        R.retN = 1; R.rv = eax; pc = -1; break out; // 804574: ret 4
      case 4: // 804577
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x804577, R); }
        ecx = m.s32((esp + 0xc /*arg0*/) >>> 0); // 804577: mov ecx, dword ptr [esp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 80457b: push ecx
        ecx = eax; // 80457c: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7af600, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 80457e: call 0x7af600
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 804583: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 804584: pop ebx
        R.retN = 1; R.rv = eax; pc = -1; break out; // 804585: ret 4
      default: throw new Error(`f_804540: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_804540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_804540_0(R, 0);
  return R.rv;
}
f_804540.shared = true;
