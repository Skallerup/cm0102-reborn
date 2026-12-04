// 0x84b230 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 15 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const JT_84b240 = new Int32Array([14, 14, 14, 2, 12, 13]);

function f_84b230_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 84b230
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b230, R); }
        eax = (((m.u8((esp + 0xc /*arg2*/) >>> 0)) << 24 >> 24)) | 0; // 84b230: movsx eax, byte ptr [esp + 0xc]
        eax = ((eax - 1) | 0) | 0; // 84b235: dec eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84b236: push esi
        fa = eax; fb = 0x5; fk = 2; // 84b237: cmp eax, 5
        if ((fa >>> 0) > (fb >>> 0)) { pc = 14; continue; } // 84b23a: ja 0x84b303
        { pc = 1; continue; }
      case 1: // 84b240
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b240, R); }
        pc = JT_84b240[eax >>> 0]; if (!(pc >= 0) || 0 !== 0) break out; continue; // 84b240: jmp dword ptr [eax*4 + 0x84b30c]
      case 2: // 84b247
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b247, R); }
        eax = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 84b247: mov eax, dword ptr [esp + 8]
        ecx = m.s32((eax + 0x53) >>> 0); // 84b24b: mov ecx, dword ptr [eax + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 84b24e: test ecx, ecx
        if (fr === 0) { pc = 11; continue; } // 84b250: je 0x84b2b5
        { pc = 3; continue; }
      case 3: // 84b252
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b252, R); }
        edx = m.s32((ecx) >>> 0); // 84b252: mov edx, dword ptr [ecx]
        esi = m.s32(0x9cf360); // 84b254: mov esi, dword ptr [0x9cf360]
        fa = edx; fb = esi; fk = 2; // 84b25a: cmp edx, esi
        if (fa === fb) { pc = 6; continue; } // 84b25c: je 0x84b26e
        { pc = 4; continue; }
      case 4: // 84b25e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b25e, R); }
        fa = edx; fb = m.s32(0x9cf2e4); fk = 2; // 84b25e: cmp edx, dword ptr [0x9cf2e4]
        if (fa === fb) { pc = 6; continue; } // 84b264: je 0x84b26e
        { pc = 5; continue; }
      case 5: // 84b266
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b266, R); }
        fa = edx; fb = m.s32(0x9cf488); fk = 2; // 84b266: cmp edx, dword ptr [0x9cf488]
        if (fa !== fb) { pc = 7; continue; } // 84b26c: jne 0x84b287
        { pc = 6; continue; }
      case 6: // 84b26e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b26e, R); }
        eax = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84b26e: movsx eax, word ptr [eax + 0x80]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b275: pop esi
        ecx = (((eax + eax * 4) | 0)) | 0; // 84b276: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 84b279: lea eax, [eax + ecx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 84b27c: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 84b27f: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 84b282: shl eax, 1
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b284: ret 0xc
      case 7: // 84b287
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b287, R); }
        fr = (ecx & ecx) | 0; fk = 10; // 84b287: test ecx, ecx
        if (fr === 0) { pc = 11; continue; } // 84b289: je 0x84b2b5
        { pc = 8; continue; }
      case 8: // 84b28b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b28b, R); }
        ecx = m.s32((ecx) >>> 0); // 84b28b: mov ecx, dword ptr [ecx]
        edx = m.s32(0x9cf314); // 84b28d: mov edx, dword ptr [0x9cf314]
        fa = ecx; fb = edx; fk = 2; // 84b293: cmp ecx, edx
        if (fa === fb) { pc = 10; continue; } // 84b295: je 0x84b29f
        { pc = 9; continue; }
      case 9: // 84b297
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b297, R); }
        fa = ecx; fb = m.s32(0x9cf300); fk = 2; // 84b297: cmp ecx, dword ptr [0x9cf300]
        if (fa !== fb) { pc = 11; continue; } // 84b29d: jne 0x84b2b5
        { pc = 10; continue; }
      case 10: // 84b29f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b29f, R); }
        ecx = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84b29f: movsx ecx, word ptr [eax + 0x80]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b2a6: pop esi
        eax = (((ecx + ecx * 2) | 0)) | 0; // 84b2a7: lea eax, [ecx + ecx*2]
        eax = (eax << 5) | 0; // 84b2aa: shl eax, 5
        eax = ((eax - ecx) | 0) | 0; // 84b2ad: sub eax, ecx
        eax = (((eax + eax * 4) | 0)) | 0; // 84b2af: lea eax, [eax + eax*4]
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b2b2: ret 0xc
      case 11: // 84b2b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b2b5, R); }
        ecx = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84b2b5: movsx ecx, word ptr [eax + 0x80]
        eax = ecx; // 84b2bc: mov eax, ecx
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b2be: pop esi
        eax = (eax << 5) | 0; // 84b2bf: shl eax, 5
        eax = ((eax + ecx) | 0) | 0; // 84b2c2: add eax, ecx
        eax = (((eax + eax * 4) | 0)) | 0; // 84b2c4: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 84b2c7: shl eax, 1
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b2c9: ret 0xc
      case 12: // 84b2cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b2cc, R); }
        edx = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 84b2cc: mov edx, dword ptr [esp + 8]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b2d0: pop esi
        eax = (((m.u16((edx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84b2d1: movsx eax, word ptr [edx + 0x80]
        ecx = (((eax + eax * 4) | 0)) | 0; // 84b2d8: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 84b2db: lea eax, [eax + ecx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 84b2de: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 84b2e1: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 84b2e4: shl eax, 1
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b2e6: ret 0xc
      case 13: // 84b2e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b2e9, R); }
        edx = m.s32((esp + 0x8 /*arg0*/) >>> 0); // 84b2e9: mov edx, dword ptr [esp + 8]
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b2ed: pop esi
        eax = (((m.u16((edx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84b2ee: movsx eax, word ptr [edx + 0x80]
        ecx = (((eax + eax * 4) | 0)) | 0; // 84b2f5: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 84b2f8: lea eax, [eax + ecx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 84b2fb: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 84b2fe: shl eax, 1
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b300: ret 0xc
      case 14: // 84b303
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84b303, R); }
        eax = (eax | -1) | 0; // 84b303: or eax, 0xffffffff
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 84b306: pop esi
        R.retN = 3; R.rv = eax; pc = -1; break out; // 84b307: ret 0xc
      default: throw new Error(`f_84b230: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_84b230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_84b230_0(R, 0);
  return R.rv;
}
f_84b230.shared = true;
