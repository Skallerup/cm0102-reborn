// 0x5444a0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 10 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4cf5f0=2tc, 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };
const CV2 = { n: 5, thisEcx: false, calleeClean: false };

function f_5444a0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 5444a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444a0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5444a0: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 5444a1: push edi
        edi = m.s32((esp + 0xc /*arg0*/) >>> 0); // 5444a2: mov edi, dword ptr [esp + 0xc]
        fr = (edi & edi) | 0; fk = 10; // 5444a6: test edi, edi
        if (fr === 0) { pc = 9; continue; } // 5444a8: je 0x54451b
        { pc = 1; continue; }
      case 1: // 5444aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444aa, R); }
        esi = m.s32((esp + 0x10 /*arg1*/) >>> 0); // 5444aa: mov esi, dword ptr [esp + 0x10]
        fr = (esi & esi) | 0; fk = 10; // 5444ae: test esi, esi
        if (fr !== 0) { pc = 4; continue; } // 5444b0: jne 0x5444e1
        { pc = 2; continue; }
      case 2: // 5444b2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444b2, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 5444b2: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 5444b8: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5444b9: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 5444be: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 5444c0: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 9; continue; } // 5444c5: je 0x54451b
        { pc = 3; continue; }
      case 3: // 5444c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444c7, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 5444c7: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 5444ca: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 5444d0: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 5444d2: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 5444d5: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 5444d8: add ecx, eax
        esi = (((edx + ecx * 4) | 0)) | 0; // 5444da: lea esi, [edx + ecx*4]
        fr = (esi & esi) | 0; fk = 10; // 5444dd: test esi, esi
        if (fr === 0) { pc = 9; continue; } // 5444df: je 0x54451b
        { pc = 4; continue; }
      case 4: // 5444e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444e1, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 5444e1: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 5444e7: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 5444e8: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 5444e9: call 0x4cf5f0
        fr = (eax & eax) | 0; fk = 10; // 5444ee: test eax, eax
        if (fr === 0) { pc = 9; continue; } // 5444f0: je 0x54451b
        { pc = 5; continue; }
      case 5: // 5444f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444f2, R); }
        fr = (m.u8((eax + 0x4e) >>> 0) & 0x1) & 0xff; fk = 8; // 5444f2: test byte ptr [eax + 0x4e], 1
        if (fr === 0) { pc = 9; continue; } // 5444f6: je 0x54451b
        { pc = 6; continue; }
      case 6: // 5444f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x5444f8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5444f8: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 5444fa: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 5444fc: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 5444fe: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 544500: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 544501: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 544506: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 544509: test eax, eax
        if (fr !== 0) { pc = 8; continue; } // 54450b: jne 0x544513
        { pc = 7; continue; }
      case 7: // 54450d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54450d, R); }
        fa = m.u8((edi + 0x3d) >>> 0); fb = 0xf; fk = 0; // 54450d: cmp byte ptr [edi + 0x3d], 0xf
        if (fa === fb) { pc = 9; continue; } // 544511: je 0x54451b
        { pc = 8; continue; }
      case 8: // 544513
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x544513, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 544513: pop edi
        eax = 0x1; // 544514: mov eax, 1
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 544519: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54451a: ret
      case 9: // 54451b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x54451b, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54451b: pop edi
        eax = 0; // 54451c: xor eax, eax
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 54451e: pop esi
        R.retN = 0; R.rv = eax; pc = -1; break out; // 54451f: ret
      default: throw new Error(`f_5444a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_5444a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_5444a0_0(R, 0);
  return R.rv;
}
f_5444a0.shared = true;
