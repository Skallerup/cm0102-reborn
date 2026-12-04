// 0x600e90 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 11 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';


function f_600e90_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 600e90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600e90, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 600e90: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 600e91: push esi
        esi = m.s32((esp + 0xc /*arg0*/) >>> 0); // 600e92: mov esi, dword ptr [esp + 0xc]
        eax = 0; // 600e96: xor eax, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 600e98: push edi
        ebx = (ebx & -256) | (((((ebx & 0xff) | 0xff) & 0xff) & 0xff) << 0); // 600e99: or bl, 0xff
        { pc = 1; continue; }
      case 1: // 600e9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600e9c, R); }
        fa = (ebx & 0xff); fb = 0xff; fk = 0; // 600e9c: cmp bl, 0xff
        if (fa !== fb) { pc = 4; continue; } // 600e9f: jne 0x600ead
        { pc = 2; continue; }
      case 2: // 600ea1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ea1, R); }
        eax = m.s32((esi + 0xd3) >>> 0); // 600ea1: mov eax, dword ptr [esi + 0xd3]
        fr = (eax & eax) | 0; fk = 10; // 600ea7: test eax, eax
        if (fr !== 0) { pc = 10; continue; } // 600ea9: jne 0x600edc
        { pc = 3; continue; }
      case 3: // 600eab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600eab, R); }
        { pc = 9; continue; } // 600eab: jmp 0x600ed5
      case 4: // 600ead
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ead, R); }
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 600ead: movsx ecx, bl
        ecx = m.s32((esi + ecx * 4 + 0x19f) >>> 0); // 600eb0: mov ecx, dword ptr [esi + ecx*4 + 0x19f]
        fr = (ecx & ecx) | 0; fk = 10; // 600eb7: test ecx, ecx
        if (fr === 0) { pc = 9; continue; } // 600eb9: je 0x600ed5
        { pc = 5; continue; }
      case 5: // 600ebb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ebb, R); }
        edx = m.s32((ecx + 0x69) >>> 0); // 600ebb: mov edx, dword ptr [ecx + 0x69]
        fr = (edx & edx) | 0; fk = 10; // 600ebe: test edx, edx
        if (fr === 0) { pc = 9; continue; } // 600ec0: je 0x600ed5
        { pc = 6; continue; }
      case 6: // 600ec2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ec2, R); }
        fr = (eax & eax) | 0; fk = 10; // 600ec2: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 600ec4: je 0x600ed3
        { pc = 7; continue; }
      case 7: // 600ec6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ec6, R); }
        edi = m.s32((eax + 0x69) >>> 0); // 600ec6: mov edi, dword ptr [eax + 0x69]
        edx = (edx & -65536) | (((m.u16((edx + 0xa) >>> 0)) & 0xffff) << 0); // 600ec9: mov dx, word ptr [edx + 0xa]
        fa = (edx & 0xffff); fb = m.u16((edi + 0xa) >>> 0); fk = 1; // 600ecd: cmp dx, word ptr [edi + 0xa]
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 9; continue; } // 600ed1: jle 0x600ed5
        { pc = 8; continue; }
      case 8: // 600ed3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ed3, R); }
        eax = ecx; // 600ed3: mov eax, ecx
        { pc = 9; continue; }
      case 9: // 600ed5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600ed5, R); }
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 600ed5: inc bl
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 600ed7: cmp bl, 5
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 1; continue; } // 600eda: jl 0x600e9c
        { pc = 10; continue; }
      case 10: // 600edc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x600edc, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600edc: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600edd: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 600ede: pop ebx
        R.retN = 0; R.rv = eax; pc = -1; break out; // 600edf: ret
      default: throw new Error(`f_600e90: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_600e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_600e90_0(R, 0);
  return R.rv;
}
f_600e90.shared = true;
