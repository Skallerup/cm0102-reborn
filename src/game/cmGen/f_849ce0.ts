// 0x849ce0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 11 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_849ce0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 849ce0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849ce0, R); }
        eax = m.s32((esp + 0x4 /*arg0*/) >>> 0); // 849ce0: mov eax, dword ptr [esp + 4]
        edx = m.s32((ecx + 0xdc) >>> 0); // 849ce4: mov edx, dword ptr [ecx + 0xdc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 849cea: push ebx
        ebx = m.s32((esp + 0x10 /*arg2*/) >>> 0); // 849ceb: mov ebx, dword ptr [esp + 0x10]
        eax = m.s32((eax) >>> 0); // 849cef: mov eax, dword ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 849cf1: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 849cf2: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 849cf3: push edi
        eax = (((eax + eax * 8) | 0)) | 0; // 849cf4: lea eax, [eax + eax*8]
        edi = m.s32((esp + 0x20 /*arg3*/) >>> 0); // 849cf7: mov edi, dword ptr [esp + 0x20]
        eax = ((eax + edx) | 0) | 0; // 849cfb: add eax, edx
        ecx = (ecx & -256) | (((0) & 0xff) << 0); // 849cfd: xor cl, cl
        edx = m.s32((eax) >>> 0); // 849cff: mov edx, dword ptr [eax]
        eax = m.s32((esp + 0x18 /*arg1*/) >>> 0); // 849d01: mov eax, dword ptr [esp + 0x18]
        esi = m.s32((eax) >>> 0); // 849d05: mov esi, dword ptr [eax]
        { pc = 1; continue; }
      case 1: // 849d07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d07, R); }
        eax = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 849d07: movsx eax, cl
        ebp = (((eax + eax * 8) | 0)) | 0; // 849d0a: lea ebp, [eax + eax*8]
        eax = ((eax + edx) | 0) | 0; // 849d0d: add eax, edx
        eax = (((eax + ebp * 4) | 0)) | 0; // 849d0f: lea eax, [eax + ebp*4]
        fa = m.s32((eax + 0xf) >>> 0); fb = esi; fk = 2; // 849d12: cmp dword ptr [eax + 0xf], esi
        if (fa === fb) { pc = 4; continue; } // 849d15: je 0x849d20
        { pc = 2; continue; }
      case 2: // 849d17
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d17, R); }
        fr = (edi & edi) | 0; fk = 10; // 849d17: test edi, edi
        if (fr === 0) { pc = 8; continue; } // 849d19: je 0x849d30
        { pc = 3; continue; }
      case 3: // 849d1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d1b, R); }
        fa = m.s32((eax + 0x13) >>> 0); fb = esi; fk = 2; // 849d1b: cmp dword ptr [eax + 0x13], esi
        if (fa !== fb) { pc = 8; continue; } // 849d1e: jne 0x849d30
        { pc = 4; continue; }
      case 4: // 849d20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d20, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 849d20: test ebx, ebx
        if (fr === 0) { pc = 7; continue; } // 849d22: je 0x849d2b
        { pc = 5; continue; }
      case 5: // 849d24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d24, R); }
        fa = m.u8((eax) >>> 0); fb = 0xb; fk = 0; // 849d24: cmp byte ptr [eax], 0xb
        if (fa !== fb) { pc = 10; continue; } // 849d27: jne 0x849d40
        { pc = 6; continue; }
      case 6: // 849d29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d29, R); }
        { pc = 8; continue; } // 849d29: jmp 0x849d30
      case 7: // 849d2b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d2b, R); }
        fa = m.u8((eax) >>> 0); fb = 0xb; fk = 0; // 849d2b: cmp byte ptr [eax], 0xb
        if (fa === fb) { pc = 10; continue; } // 849d2e: je 0x849d40
        { pc = 8; continue; }
      case 8: // 849d30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d30, R); }
        ecx = (ecx & -256) | (((((ecx & 0xff) + 1) & 0xff) & 0xff) << 0); // 849d30: inc cl
        fa = (ecx & 0xff); fb = 0x28; fk = 0; // 849d32: cmp cl, 0x28
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 1; continue; } // 849d35: jl 0x849d07
        { pc = 9; continue; }
      case 9: // 849d37
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d37, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d37: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d38: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d39: pop ebp
        eax = 0; // 849d3a: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d3c: pop ebx
        R.retN = 4; R.rv = eax; pc = -1; break out; // 849d3d: ret 0x10
      case 10: // 849d40
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849d40, R); }
        eax = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 849d40: movsx eax, cl
        edx = ((edx + eax) | 0) | 0; // 849d43: add edx, eax
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d45: pop edi
        ecx = (((eax + eax * 8) | 0)) | 0; // 849d46: lea ecx, [eax + eax*8]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d49: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d4a: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849d4b: pop ebx
        eax = (((edx + ecx * 4) | 0)) | 0; // 849d4c: lea eax, [edx + ecx*4]
        R.retN = 4; R.rv = eax; pc = -1; break out; // 849d4f: ret 0x10
      default: throw new Error(`f_849ce0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_849ce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_849ce0_0(R, 0);
  return R.rv;
}
f_849ce0.shared = true;
