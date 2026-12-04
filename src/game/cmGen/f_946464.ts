// 0x946464 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 16 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';


function f_946464_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 946464
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x946464, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 946464: push ebp
        ebp = esp; // 946465: mov ebp, esp
        eax = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 946467: mov eax, dword ptr [ebp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 94646a: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 94646b: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 94646c: push edi
        edi = (((eax + -0x1) | 0)) | 0; // 94646d: lea edi, [eax - 1]
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 946470: mov ecx, dword ptr [ebp + 0xc]
        edi = (Math.imul(m.s32((ebp + 0x14 /*arg3*/) >>> 0), edi)) | 0; // 946473: imul edi, dword ptr [ebp + 0x14]
        edi = ((edi + ecx) | 0) | 0; // 946477: add edi, ecx
        m.w32((ebp + 0xc /*arg1*/) >>> 0, ecx); // 946479: mov dword ptr [ebp + 0xc], ecx
        fa = ecx; fb = edi; fk = 2; // 94647c: cmp ecx, edi
        if ((fa >>> 0) > (fb >>> 0)) { pc = 11; continue; } // 94647e: ja 0x9464cb
        { pc = 1; continue; }
      case 1: // 946480
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x946480, R); }
        ebx = eax; // 946480: mov ebx, eax
        ebx = (R.shr((ebx >>> 0), 1, 32)) | 0; fr = RAWF(R); fk = 20; // 946482: shr ebx, 1
        if (CC(4, fk, fa, fb, fr)) { pc = 14; continue; } // 946484: je 0x9464d6
        { pc = 2; continue; }
      case 2: // 946486
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x946486, R); }
        m.w32((ebp + 0x10 /*arg2*/) >>> 0, eax); // 946486: mov dword ptr [ebp + 0x10], eax
        eax = ebx; // 946489: mov eax, ebx
        fr = (m.s32((ebp + 0x10 /*arg2*/) >>> 0) & 0x1) | 0; fk = 10; m.w32((ebp + 0x10 /*arg2*/) >>> 0, fr); // 94648b: and dword ptr [ebp + 0x10], 1
        if (fr !== 0) { pc = 4; continue; } // 94648f: jne 0x946494
        { pc = 3; continue; }
      case 3: // 946491
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x946491, R); }
        eax = (((ebx + -0x1) | 0)) | 0; // 946491: lea eax, [ebx - 1]
        { pc = 4; continue; }
      case 4: // 946494
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x946494, R); }
        eax = (Math.imul(m.s32((ebp + 0x14 /*arg3*/) >>> 0), eax)) | 0; // 946494: imul eax, dword ptr [ebp + 0x14]
        eax = ((eax + m.s32((ebp + 0xc /*arg1*/) >>> 0)) | 0) | 0; // 946498: add eax, dword ptr [ebp + 0xc]
        esi = eax; // 94649b: mov esi, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 94649d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, m.s32((ebp + 0x8 /*arg0*/) >>> 0)); // 94649e: push dword ptr [ebp + 8]
        { const t = m.s32((ebp + 0x18 /*arg4*/) >>> 0); R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.callInd(t); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; } // 9464a1: call dword ptr [ebp + 0x18]
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464a4: pop ecx
        fr = (eax & eax) | 0; fk = 10; // 9464a5: test eax, eax
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464a7: pop ecx
        if (fr === 0) { pc = 13; continue; } // 9464a8: je 0x9464d2
        { pc = 5; continue; }
      case 5: // 9464aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464aa, R); }
        if (!(((fr) | 0) < 0)) { pc = 8; continue; } // 9464aa: jge 0x9464bc
        { pc = 6; continue; }
      case 6: // 9464ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464ac, R); }
        esi = ((esi - m.s32((ebp + 0x14 /*arg3*/) >>> 0)) | 0) | 0; // 9464ac: sub esi, dword ptr [ebp + 0x14]
        fa = m.s32((ebp + 0x10 /*arg2*/) >>> 0); fb = 0x0; fk = 2; // 9464af: cmp dword ptr [ebp + 0x10], 0
        edi = esi; // 9464b3: mov edi, esi
        if (fa !== fb) { pc = 9; continue; } // 9464b5: jne 0x9464c4
        { pc = 7; continue; }
      case 7: // 9464b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464b7, R); }
        eax = (((ebx + -0x1) | 0)) | 0; // 9464b7: lea eax, [ebx - 1]
        { pc = 10; continue; } // 9464ba: jmp 0x9464c6
      case 8: // 9464bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464bc, R); }
        eax = m.s32((ebp + 0x14 /*arg3*/) >>> 0); // 9464bc: mov eax, dword ptr [ebp + 0x14]
        esi = ((esi + eax) | 0) | 0; // 9464bf: add esi, eax
        m.w32((ebp + 0xc /*arg1*/) >>> 0, esi); // 9464c1: mov dword ptr [ebp + 0xc], esi
        { pc = 9; continue; }
      case 9: // 9464c4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464c4, R); }
        eax = ebx; // 9464c4: mov eax, ebx
        { pc = 10; continue; }
      case 10: // 9464c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464c6, R); }
        fa = m.s32((ebp + 0xc /*arg1*/) >>> 0); fb = edi; fk = 2; // 9464c6: cmp dword ptr [ebp + 0xc], edi
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 1; continue; } // 9464c9: jbe 0x946480
        { pc = 11; continue; }
      case 11: // 9464cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464cb, R); }
        eax = 0; // 9464cb: xor eax, eax
        { pc = 12; continue; }
      case 12: // 9464cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464cd, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464cd: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464ce: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464cf: pop ebx
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464d0: pop ebp
        R.retN = 0; R.rv = eax; pc = -1; break out; // 9464d1: ret
      case 13: // 9464d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464d2, R); }
        eax = esi; // 9464d2: mov eax, esi
        { pc = 12; continue; } // 9464d4: jmp 0x9464cd
      case 14: // 9464d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464d6, R); }
        fr = (eax & eax) | 0; fk = 10; // 9464d6: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 9464d8: je 0x9464cb
        { pc = 15; continue; }
      case 15: // 9464da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x9464da, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, m.s32((ebp + 0xc /*arg1*/) >>> 0)); // 9464da: push dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, m.s32((ebp + 0x8 /*arg0*/) >>> 0)); // 9464dd: push dword ptr [ebp + 8]
        { const t = m.s32((ebp + 0x18 /*arg4*/) >>> 0); R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.callInd(t); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; } // 9464e0: call dword ptr [ebp + 0x18]
        fa = 0; fb = eax; fk = 2; eax = ((-fb) | 0) | 0; // 9464e3: neg eax
        { const c = ((fa >>> 0) < (fb >>> 0)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 9464e5: sbb eax, eax
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464e7: pop ecx
        eax = ((~eax) | 0) | 0; // 9464e8: not eax
        eax = (eax & m.s32((ebp + 0xc /*arg1*/) >>> 0)) | 0; // 9464ea: and eax, dword ptr [ebp + 0xc]
        ecx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 9464ed: pop ecx
        { pc = 12; continue; } // 9464ee: jmp 0x9464cd
      default: throw new Error(`f_946464: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_946464(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_946464_0(R, 0);
  return R.rv;
}
f_946464.shared = true;
