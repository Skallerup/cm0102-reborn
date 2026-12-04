// 0x8c7950 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 85 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 4cf5a0=1c, 54cfb0=0t, 58d710=5tc, 945a60=2, 945ff0=0, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const CV0 = { n: 1, thisEcx: false, calleeClean: true };
const CV1 = { n: 5, thisEcx: false, calleeClean: false };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };
const CV3 = { n: 2, thisEcx: false, calleeClean: false };
const CV4 = { n: 0, thisEcx: true, calleeClean: false };
const CV5 = { n: 5, thisEcx: true, calleeClean: true };
const CV6 = { n: 0, thisEcx: false, calleeClean: false };

function f_8c7950_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 8c7950
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7950, R); }
        esp = ((esp - 0x14) | 0) | 0; // 8c7950: sub esp, 0x14
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8c7953: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c7954: push ebp
        ebp = m.s32((esp + 0x20 /*arg0*/) >>> 0); // 8c7955: mov ebp, dword ptr [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8c7959: push esi
        m.w32((esp + 0xc /*loc14*/) >>> 0, ecx); // 8c795a: mov dword ptr [esp + 0xc], ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8c795e: push edi
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8c795f: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8c7965: push ebp
        ebx = 0; // 8c7966: xor ebx, ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7968: call 0x4cf5a0
        esi = eax; // 8c796d: mov esi, eax
        fr = (esi & esi) | 0; fk = 10; // 8c796f: test esi, esi
        if (fr === 0) { pc = 3; continue; } // 8c7971: je 0x8c7980
        { pc = 1; continue; }
      case 1: // 8c7973
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7973, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x35) >>> 0)) & 0xff) << 0); // 8c7973: mov al, byte ptr [esi + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 8c7976: and al, 0x3f
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8c7978: cmp al, 2
        if (fa === fb) { pc = 3; continue; } // 8c797a: je 0x8c7980
        { pc = 2; continue; }
      case 2: // 8c797c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c797c, R); }
        ebx = esi; // 8c797c: mov ebx, esi
        esi = 0; // 8c797e: xor esi, esi
        { pc = 3; continue; }
      case 3: // 8c7980
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7980, R); }
        edi = m.s32((esp + 0x34 /*arg3*/) >>> 0); // 8c7980: mov edi, dword ptr [esp + 0x34]
        fr = (edi & edi) | 0; fk = 10; // 8c7984: test edi, edi
        if (fr !== 0) { pc = 8; continue; } // 8c7986: jne 0x8c79e7
        { pc = 4; continue; }
      case 4: // 8c7988
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7988, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 8c7988: test ebp, ebp
        if (fr === 0) { pc = 6; continue; } // 8c798a: je 0x8c799c
        { pc = 5; continue; }
      case 5: // 8c798c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c798c, R); }
        ecx = m.s32((ebp) >>> 0); // 8c798c: mov ecx, dword ptr [ebp]
        eax = m.s32(0xae2364 /*STAFF_COUNT*/); // 8c798f: mov eax, dword ptr [0xae2364]
        fa = ecx; fb = eax; fk = 2; // 8c7994: cmp ecx, eax
        if (fa >= fb) { pc = 20; continue; } // 8c7996: jge 0x8c7a84
        { pc = 6; continue; }
      case 6: // 8c799c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c799c, R); }
        edx = m.s32((esp + 0x10 /*loc14*/) >>> 0); // 8c799c: mov edx, dword ptr [esp + 0x10]
        eax = m.s32((ebp) >>> 0); // 8c79a0: mov eax, dword ptr [ebp]
        ecx = m.s32((edx + 0x86e) >>> 0); // 8c79a3: mov ecx, dword ptr [edx + 0x86e]
        fr = (m.u8((ecx + eax * 8) >>> 0) & 0x20) & 0xff; fk = 8; // 8c79a9: test byte ptr [ecx + eax*8], 0x20
        if (fr === 0) { pc = 20; continue; } // 8c79ad: je 0x8c7a84
        { pc = 7; continue; }
      case 7: // 8c79b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c79b3, R); }
        m.w32((esp + 0x14 /*loc10*/) >>> 0, eax); // 8c79b3: mov dword ptr [esp + 0x14], eax
        eax = m.s32((esp + 0x10 /*loc14*/) >>> 0); // 8c79b7: mov eax, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8e55c0); // 8c79bb: push 0x8e55c0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xe); // 8c79c0: push 0xe
        edx = m.s32((eax + 0x93e) >>> 0); // 8c79c2: mov edx, dword ptr [eax + 0x93e]
        eax = m.s32((eax + 0x93a) >>> 0); // 8c79c8: mov eax, dword ptr [eax + 0x93a]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8c79ce: push edx
        ecx = (((esp + 0x20) | 0)) | 0; // 8c79cf: lea ecx, [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c79d3: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c79d4: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c79d5: call 0x946464
        edi = eax; // 8c79da: mov edi, eax
        esp = ((esp + 0x14) | 0) | 0; // 8c79dc: add esp, 0x14
        fr = (edi & edi) | 0; fk = 10; // 8c79df: test edi, edi
        if (fr === 0) { pc = 20; continue; } // 8c79e1: je 0x8c7a84
        { pc = 8; continue; }
      case 8: // 8c79e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c79e7, R); }
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c79e7: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8c79eb: test eax, eax
        if (fr !== 0) { pc = 12; continue; } // 8c79ed: jne 0x8c7a1c
        { pc = 9; continue; }
      case 9: // 8c79ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c79ef, R); }
        ecx = (ecx & -65536) | (((m.u16((edi + 0x6) >>> 0)) & 0xffff) << 0); // 8c79ef: mov cx, word ptr [edi + 6]
        eax = ecx; // 8c79f3: mov eax, ecx
        eax = (eax & 0xffff) | 0; // 8c79f5: and eax, 0xffff
        edx = (((eax + eax * 2) | 0)) | 0; // 8c79fa: lea edx, [eax + eax*2]
        eax = 0; // 8c79fd: xor eax, eax
        eax = (eax & -65536) | (((m.u16((edi + 0x4) >>> 0)) & 0xffff) << 0); // 8c79ff: mov ax, word ptr [edi + 4]
        fa = eax; fb = edx; fk = 2; // 8c7a03: cmp eax, edx
        if (fa > fb) { pc = 11; continue; } // 8c7a05: jg 0x8c7a0d
        { pc = 10; continue; }
      case 10: // 8c7a07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a07, R); }
        fa = (ecx & 0xffff); fb = 0x4; fk = 1; // 8c7a07: cmp cx, 4
        if (fa >= fb) { pc = 20; continue; } // 8c7a0b: jae 0x8c7a84
        { pc = 11; continue; }
      case 11: // 8c7a0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a0d, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a0d: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a0e: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a0f: pop ebp
        eax = 0x1; // 8c7a10: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a15: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 8c7a16: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 8c7a19: ret 0x14
      case 12: // 8c7a1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a1c, R); }
        fr = (esi & esi) | 0; fk = 10; // 8c7a1c: test esi, esi
        if (fr === 0) { pc = 14; continue; } // 8c7a1e: je 0x8c7a38
        { pc = 13; continue; }
      case 13: // 8c7a20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a20, R); }
        ecx = m.s32((esi + 0x31) >>> 0); // 8c7a20: mov ecx, dword ptr [esi + 0x31]
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7a23: mov eax, dword ptr [esp + 0x30]
        edx = m.s32((esi + 0x2d) >>> 0); // 8c7a27: mov edx, dword ptr [esi + 0x2d]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c7a2a: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8c7a2b: push edx
        ecx = (((eax + 0x2d) | 0)) | 0; // 8c7a2c: lea ecx, [eax + 0x2d]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x456740, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7a2f: call 0x456740
        fr = (eax & eax) | 0; fk = 10; // 8c7a34: test eax, eax
        if (fr !== 0) { pc = 16; continue; } // 8c7a36: jne 0x8c7a4a
        { pc = 14; continue; }
      case 14: // 8c7a38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a38, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 8c7a38: test ebx, ebx
        if (fr === 0) { pc = 18; continue; } // 8c7a3a: je 0x8c7a68
        { pc = 15; continue; }
      case 15: // 8c7a3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a3c, R); }
        ecx = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7a3c: mov ecx, dword ptr [esp + 0x30]
        eax = m.s32((ebx + 0x4) >>> 0); // 8c7a40: mov eax, dword ptr [ebx + 4]
        edx = m.s32((ecx + 0x4) >>> 0); // 8c7a43: mov edx, dword ptr [ecx + 4]
        fa = edx; fb = eax; fk = 2; // 8c7a46: cmp edx, eax
        if (fa === fb) { pc = 18; continue; } // 8c7a48: je 0x8c7a68
        { pc = 16; continue; }
      case 16: // 8c7a4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a4a, R); }
        ecx = (ecx & -65536) | (((m.u16((edi + 0x6) >>> 0)) & 0xffff) << 0); // 8c7a4a: mov cx, word ptr [edi + 6]
        edx = 0; // 8c7a4e: xor edx, edx
        edx = (edx & -65536) | (((m.u16((edi + 0x4) >>> 0)) & 0xffff) << 0); // 8c7a50: mov dx, word ptr [edi + 4]
        eax = ecx; // 8c7a54: mov eax, ecx
        eax = (eax & 0xffff) | 0; // 8c7a56: and eax, 0xffff
        eax = (((eax + eax * 2) | 0)) | 0; // 8c7a5b: lea eax, [eax + eax*2]
        fa = edx; fb = eax; fk = 2; // 8c7a5e: cmp edx, eax
        if (fa > fb) { pc = 11; continue; } // 8c7a60: jg 0x8c7a0d
        { pc = 17; continue; }
      case 17: // 8c7a62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a62, R); }
        fa = (ecx & 0xffff); fb = 0x4; fk = 1; // 8c7a62: cmp cx, 4
        if (fa < fb) { pc = 11; continue; } // 8c7a66: jb 0x8c7a0d
        { pc = 18; continue; }
      case 18: // 8c7a68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a68, R); }
        fr = (esi & esi) | 0; fk = 10; // 8c7a68: test esi, esi
        if (fr === 0) { pc = 20; continue; } // 8c7a6a: je 0x8c7a84
        { pc = 19; continue; }
      case 19: // 8c7a6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a6c, R); }
        eax = m.s32((esi + 0x31) >>> 0); // 8c7a6c: mov eax, dword ptr [esi + 0x31]
        ecx = m.s32((esi + 0x2d) >>> 0); // 8c7a6f: mov ecx, dword ptr [esi + 0x2d]
        edx = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7a72: mov edx, dword ptr [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7a76: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c7a77: push ecx
        ecx = (((edx + 0x2d) | 0)) | 0; // 8c7a78: lea ecx, [edx + 0x2d]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x456740, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7a7b: call 0x456740
        fr = (eax & eax) | 0; fk = 10; // 8c7a80: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 8c7a82: je 0x8c7a0d
        { pc = 20; continue; }
      case 20: // 8c7a84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a84, R); }
        eax = m.s32((ebp + 0x69) >>> 0); // 8c7a84: mov eax, dword ptr [ebp + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 8c7a87: test eax, eax
        if (fr === 0) { pc = 23; continue; } // 8c7a89: je 0x8c7aa9
        { pc = 21; continue; }
      case 21: // 8c7a8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a8b, R); }
        ecx = m.s32((ebp + 0x61) >>> 0); // 8c7a8b: mov ecx, dword ptr [ebp + 0x61]
        fr = (ecx & ecx) | 0; fk = 10; // 8c7a8e: test ecx, ecx
        if (fr !== 0) { pc = 23; continue; } // 8c7a90: jne 0x8c7aa9
        { pc = 22; continue; }
      case 22: // 8c7a92
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7a92, R); }
        ecx = 0; // 8c7a92: xor ecx, ecx
        fa = m.u16((eax + 0xc) >>> 0); fb = 0xa0; fk = 1; // 8c7a94: cmp word ptr [eax + 0xc], 0xa0
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a9a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a9b: pop esi
        ecx = (ecx & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 8c7a9c: setg cl
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7a9f: pop ebp
        eax = ecx; // 8c7aa0: mov eax, ecx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7aa2: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 8c7aa3: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 8c7aa6: ret 0x14
      case 23: // 8c7aa9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7aa9, R); }
        edi = 0x7d1; // 8c7aa9: mov edi, 0x7d1
        fa = m.u16(0xae2c92); fb = (edi & 0xffff); fk = 1; // 8c7aae: cmp word ptr [0xae2c92], di
        if (fa !== fb) { pc = 47; continue; } // 8c7ab5: jne 0x8c7ba8
        { pc = 24; continue; }
      case 24: // 8c7abb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7abb, R); }
        eax = m.s32((ebp + 0x4) >>> 0); // 8c7abb: mov eax, dword ptr [ebp + 4]
        fr = (eax & eax) | 0; fk = 10; // 8c7abe: test eax, eax
        if (fr === 0) { pc = 36; continue; } // 8c7ac0: je 0x8c7b36
        { pc = 25; continue; }
      case 25: // 8c7ac2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7ac2, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ac0); // 8c7ac2: push 0x9b5ac0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7ac7: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945a60, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7ac8: call 0x945a60
        esp = ((esp + 0x8) | 0) | 0; // 8c7acd: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 8c7ad0: test eax, eax
        if (fr === 0) { pc = 35; continue; } // 8c7ad2: je 0x8c7b2d
        { pc = 26; continue; }
      case 26: // 8c7ad4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7ad4, R); }
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7ad4: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8c7ad8: test eax, eax
        if (fr === 0) { pc = 35; continue; } // 8c7ada: je 0x8c7b2d
        { pc = 27; continue; }
      case 27: // 8c7adc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7adc, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8c7adc: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 8c7adf: mov ecx, dword ptr [0xae23b4]
        esi = 0xa8eb48; // 8c7ae5: mov esi, 0xa8eb48
        edx = (((eax + eax * 8) | 0)) | 0; // 8c7aea: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 8c7aed: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 8c7af0: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 8c7af2: add ecx, eax
        eax = (((ecx + edx * 4 + 0x4) | 0)) | 0; // 8c7af4: lea eax, [ecx + edx*4 + 4]
        { pc = 28; continue; }
      case 28: // 8c7af8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7af8, R); }
        edx = (edx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 8c7af8: mov dl, byte ptr [eax]
        ebx = (ebx & -256) | (((m.u8((esi) >>> 0)) & 0xff) << 0); // 8c7afa: mov bl, byte ptr [esi]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 8c7afc: mov cl, dl
        fa = (edx & 0xff); fb = (ebx & 0xff); fk = 0; // 8c7afe: cmp dl, bl
        if (fa !== fb) { pc = 33; continue; } // 8c7b00: jne 0x8c7b20
        { pc = 29; continue; }
      case 29: // 8c7b02
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b02, R); }
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8c7b02: test cl, cl
        if (fr === 0) { pc = 32; continue; } // 8c7b04: je 0x8c7b1c
        { pc = 30; continue; }
      case 30: // 8c7b06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b06, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x1) >>> 0)) & 0xff) << 0); // 8c7b06: mov dl, byte ptr [eax + 1]
        ebx = (ebx & -256) | (((m.u8((esi + 0x1) >>> 0)) & 0xff) << 0); // 8c7b09: mov bl, byte ptr [esi + 1]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 8c7b0c: mov cl, dl
        fa = (edx & 0xff); fb = (ebx & 0xff); fk = 0; // 8c7b0e: cmp dl, bl
        if (fa !== fb) { pc = 33; continue; } // 8c7b10: jne 0x8c7b20
        { pc = 31; continue; }
      case 31: // 8c7b12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b12, R); }
        eax = ((eax + 0x2) | 0) | 0; // 8c7b12: add eax, 2
        esi = ((esi + 0x2) | 0) | 0; // 8c7b15: add esi, 2
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8c7b18: test cl, cl
        if (fr !== 0) { pc = 28; continue; } // 8c7b1a: jne 0x8c7af8
        { pc = 32; continue; }
      case 32: // 8c7b1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b1c, R); }
        eax = 0; // 8c7b1c: xor eax, eax
        { pc = 34; continue; } // 8c7b1e: jmp 0x8c7b25
      case 33: // 8c7b20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b20, R); }
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8c7b20: sbb eax, eax
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (-1 >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8c7b22: sbb eax, -1
        { pc = 34; continue; }
      case 34: // 8c7b25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b25, R); }
        fr = (eax & eax) | 0; fk = 10; // 8c7b25: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 8c7b27: je 0x8c7a0d
        { pc = 35; continue; }
      case 35: // 8c7b2d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b2d, R); }
        fa = m.u16(0xae2c92); fb = (edi & 0xffff); fk = 1; // 8c7b2d: cmp word ptr [0xae2c92], di
        if (fa !== fb) { pc = 47; continue; } // 8c7b34: jne 0x8c7ba8
        { pc = 36; continue; }
      case 36: // 8c7b36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b36, R); }
        eax = m.s32((ebp + 0x4) >>> 0); // 8c7b36: mov eax, dword ptr [ebp + 4]
        fr = (eax & eax) | 0; fk = 10; // 8c7b39: test eax, eax
        if (fr === 0) { pc = 47; continue; } // 8c7b3b: je 0x8c7ba8
        { pc = 37; continue; }
      case 37: // 8c7b3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b3d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9b5ab0); // 8c7b3d: push 0x9b5ab0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7b42: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945a60, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7b43: call 0x945a60
        esp = ((esp + 0x8) | 0) | 0; // 8c7b48: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 8c7b4b: test eax, eax
        if (fr === 0) { pc = 47; continue; } // 8c7b4d: je 0x8c7ba8
        { pc = 38; continue; }
      case 38: // 8c7b4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b4f, R); }
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7b4f: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8c7b53: test eax, eax
        if (fr === 0) { pc = 47; continue; } // 8c7b55: je 0x8c7ba8
        { pc = 39; continue; }
      case 39: // 8c7b57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b57, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8c7b57: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8c7b5a: mov edx, dword ptr [0xae23b4]
        esi = 0xa8eb48; // 8c7b60: mov esi, 0xa8eb48
        ecx = (((eax + eax * 8) | 0)) | 0; // 8c7b65: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8c7b68: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8c7b6b: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 8c7b6d: add edx, eax
        eax = (((edx + ecx * 4 + 0x4) | 0)) | 0; // 8c7b6f: lea eax, [edx + ecx*4 + 4]
        { pc = 40; continue; }
      case 40: // 8c7b73
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b73, R); }
        edx = (edx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 8c7b73: mov dl, byte ptr [eax]
        ebx = (ebx & -256) | (((m.u8((esi) >>> 0)) & 0xff) << 0); // 8c7b75: mov bl, byte ptr [esi]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 8c7b77: mov cl, dl
        fa = (edx & 0xff); fb = (ebx & 0xff); fk = 0; // 8c7b79: cmp dl, bl
        if (fa !== fb) { pc = 45; continue; } // 8c7b7b: jne 0x8c7b9b
        { pc = 41; continue; }
      case 41: // 8c7b7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b7d, R); }
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8c7b7d: test cl, cl
        if (fr === 0) { pc = 44; continue; } // 8c7b7f: je 0x8c7b97
        { pc = 42; continue; }
      case 42: // 8c7b81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b81, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x1) >>> 0)) & 0xff) << 0); // 8c7b81: mov dl, byte ptr [eax + 1]
        ebx = (ebx & -256) | (((m.u8((esi + 0x1) >>> 0)) & 0xff) << 0); // 8c7b84: mov bl, byte ptr [esi + 1]
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 8c7b87: mov cl, dl
        fa = (edx & 0xff); fb = (ebx & 0xff); fk = 0; // 8c7b89: cmp dl, bl
        if (fa !== fb) { pc = 45; continue; } // 8c7b8b: jne 0x8c7b9b
        { pc = 43; continue; }
      case 43: // 8c7b8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b8d, R); }
        eax = ((eax + 0x2) | 0) | 0; // 8c7b8d: add eax, 2
        esi = ((esi + 0x2) | 0) | 0; // 8c7b90: add esi, 2
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8c7b93: test cl, cl
        if (fr !== 0) { pc = 40; continue; } // 8c7b95: jne 0x8c7b73
        { pc = 44; continue; }
      case 44: // 8c7b97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b97, R); }
        eax = 0; // 8c7b97: xor eax, eax
        { pc = 46; continue; } // 8c7b99: jmp 0x8c7ba0
      case 45: // 8c7b9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7b9b, R); }
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (eax >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8c7b9b: sbb eax, eax
        { const c = (CC(2, fk, fa, fb, fr)) ? 1 : 0; eax = (R.sub((eax >>> 0), (-1 >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8c7b9d: sbb eax, -1
        { pc = 46; continue; }
      case 46: // 8c7ba0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7ba0, R); }
        fr = (eax & eax) | 0; fk = 10; // 8c7ba0: test eax, eax
        if (fr === 0) { pc = 11; continue; } // 8c7ba2: je 0x8c7a0d
        { pc = 47; continue; }
      case 47: // 8c7ba8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7ba8, R); }
        eax = m.s32((esp + 0x38 /*arg4*/) >>> 0); // 8c7ba8: mov eax, dword ptr [esp + 0x38]
        esi = m.s32((ebp + 0x61) >>> 0); // 8c7bac: mov esi, dword ptr [ebp + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 8c7baf: test eax, eax
        if (fr === 0) { pc = 51; continue; } // 8c7bb1: je 0x8c7be0
        { pc = 48; continue; }
      case 48: // 8c7bb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7bb3, R); }
        fr = (esi & esi) | 0; fk = 10; // 8c7bb3: test esi, esi
        if (fr === 0) { pc = 53; continue; } // 8c7bb5: je 0x8c7bf0
        { pc = 49; continue; }
      case 49: // 8c7bb7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7bb7, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e8); // 8c7bb7: push 0x3e8
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8c7bbc: call 0x90cfc0
        ecx = (((m.u16((esi + 0xd) >>> 0)) << 16 >> 16)) | 0; // 8c7bc1: movsx ecx, word ptr [esi + 0xd]
        eax = ((eax + 0x1f40) | 0) | 0; // 8c7bc5: add eax, 0x1f40
        esp = ((esp + 0x4) | 0) | 0; // 8c7bca: add esp, 4
        fa = ecx; fb = eax; fk = 2; // 8c7bcd: cmp ecx, eax
        if (fa <= fb) { pc = 53; continue; } // 8c7bcf: jle 0x8c7bf0
        { pc = 50; continue; }
      case 50: // 8c7bd1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7bd1, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7bd1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7bd2: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7bd3: pop ebp
        eax = 0x1; // 8c7bd4: mov eax, 1
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7bd9: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 8c7bda: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 8c7bdd: ret 0x14
      case 51: // 8c7be0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7be0, R); }
        fr = (esi & esi) | 0; fk = 10; // 8c7be0: test esi, esi
        if (fr === 0) { pc = 53; continue; } // 8c7be2: je 0x8c7bf0
        { pc = 52; continue; }
      case 52: // 8c7be4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7be4, R); }
        fa = m.u16((esi + 0xd) >>> 0); fb = 0x2134; fk = 1; // 8c7be4: cmp word ptr [esi + 0xd], 0x2134
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 11; continue; } // 8c7bea: jg 0x8c7a0d
        { pc = 53; continue; }
      case 53: // 8c7bf0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7bf0, R); }
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7bf0: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8c7bf4: test eax, eax
        if (fr === 0) { pc = 55; continue; } // 8c7bf6: je 0x8c7c05
        { pc = 54; continue; }
      case 54: // 8c7bf8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7bf8, R); }
        fa = m.s32((eax + 0xc) >>> 0); fb = 0x88b7; fk = 2; // 8c7bf8: cmp dword ptr [eax + 0xc], 0x88b7
        if (fa > fb) { pc = 11; continue; } // 8c7bff: jg 0x8c7a0d
        { pc = 55; continue; }
      case 55: // 8c7c05
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c05, R); }
        ecx = (ecx & -256) | (((m.u8((ebp + 0x18) >>> 0)) & 0xff) << 0); // 8c7c05: mov cl, byte ptr [ebp + 0x18]
        fa = (ecx & 0xff); fb = 0x18; fk = 0; // 8c7c08: cmp cl, 0x18
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 58; continue; } // 8c7c0b: jge 0x8c7c1d
        { pc = 56; continue; }
      case 56: // 8c7c0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c0d, R); }
        fr = (esi & esi) | 0; fk = 10; // 8c7c0d: test esi, esi
        if (fr === 0) { pc = 58; continue; } // 8c7c0f: je 0x8c7c1d
        { pc = 57; continue; }
      case 57: // 8c7c11
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c11, R); }
        fa = m.u16((esi + 0x7) >>> 0); fb = 0xbe; fk = 1; // 8c7c11: cmp word ptr [esi + 7], 0xbe
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 11; continue; } // 8c7c17: jg 0x8c7a0d
        { pc = 58; continue; }
      case 58: // 8c7c1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c1d, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x22) >>> 0)) & 0xff) << 0); // 8c7c1d: mov al, byte ptr [ebp + 0x22]
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 8c7c20: cmp al, 5
        if (fa >= fb) { pc = 60; continue; } // 8c7c22: jae 0x8c7c30
        { pc = 59; continue; }
      case 59: // 8c7c24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c24, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7c24: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7c25: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7c26: pop ebp
        eax = 0; // 8c7c27: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7c29: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 8c7c2a: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 8c7c2d: ret 0x14
      case 60: // 8c7c30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c30, R); }
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 8c7c30: cmp al, 0x14
        if (fa <= fb) { pc = 64; continue; } // 8c7c32: jbe 0x8c7c4f
        { pc = 61; continue; }
      case 61: // 8c7c34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c34, R); }
        eax = m.s32((ebp + 0x1a) >>> 0); // 8c7c34: mov eax, dword ptr [ebp + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 8c7c37: test eax, eax
        if (fr === 0) { pc = 64; continue; } // 8c7c39: je 0x8c7c4f
        { pc = 62; continue; }
      case 62: // 8c7c3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c3b, R); }
        fa = m.u16((eax + 0x8e) >>> 0); fb = 0xbb8; fk = 1; // 8c7c3b: cmp word ptr [eax + 0x8e], 0xbb8
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 64; continue; } // 8c7c44: jle 0x8c7c4f
        { pc = 63; continue; }
      case 63: // 8c7c46
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c46, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 8c7c46: cmp cl, 0x20
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 11; continue; } // 8c7c49: jl 0x8c7a0d
        { pc = 64; continue; }
      case 64: // 8c7c4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c4f, R); }
        edx = m.s32((ebp + 0x1a) >>> 0); // 8c7c4f: mov edx, dword ptr [ebp + 0x1a]
        esi = m.s32((esp + 0x10 /*loc14*/) >>> 0); // 8c7c52: mov esi, dword ptr [esp + 0x10]
        eax = m.s32((edx) >>> 0); // 8c7c56: mov eax, dword ptr [edx]
        ebx = m.s32((esi + 0x86e) >>> 0); // 8c7c58: mov ebx, dword ptr [esi + 0x86e]
        ecx = (((eax + eax * 4) | 0)) | 0; // 8c7c5e: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 8c7c61: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 8c7c64: lea edx, [eax + eax*4]
        eax = m.s32(0xb74318); // 8c7c67: mov eax, dword ptr [0xb74318]
        ecx = m.s32((eax + 0x4) >>> 0); // 8c7c6c: mov ecx, dword ptr [eax + 4]
        edx = (edx & -65536) | (((m.u16((ecx + edx * 2 + 0x2) >>> 0)) & 0xffff) << 0); // 8c7c6f: mov dx, word ptr [ecx + edx*2 + 2]
        ecx = m.s32((ebp) >>> 0); // 8c7c74: mov ecx, dword ptr [ebp]
        eax = (eax & -65536) | ((((edx & 0xffff)) & 0xffff) << 0); // 8c7c77: mov ax, dx
        eax = (eax & -65536) | (((((eax & 0xffff) - m.u16((ebx + ecx * 8 + 0x5) >>> 0)) & 0xffff) & 0xffff) << 0); // 8c7c7a: sub ax, word ptr [ebx + ecx*8 + 5]
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 8c7c7f: test ax, ax
        if ((fr === 0 || ((fr) & 0x8000) !== 0)) { pc = 67; continue; } // 8c7c82: jle 0x8c7cae
        { pc = 65; continue; }
      case 65: // 8c7c84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c84, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 8c7c84: movsx ecx, ax
        { pc = 66; continue; }
      case 66: // 8c7c87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7c87, R); }
        eax = m.s32((ebp) >>> 0); // 8c7c87: mov eax, dword ptr [ebp]
        ebx = m.s32((esi + 0x86e) >>> 0); // 8c7c8a: mov ebx, dword ptr [esi + 0x86e]
        m.w16((ebx + eax * 8 + 0x3) >>> 0, (m.u16((ebx + eax * 8 + 0x3) >>> 0) << 1) & 0xffff); // 8c7c90: shl word ptr [ebx + eax*8 + 3], 1
        eax = (((ebx + eax * 8 + 0x3) | 0)) | 0; // 8c7c95: lea eax, [ebx + eax*8 + 3]
        ebx = m.s32((esi + 0x86e) >>> 0); // 8c7c99: mov ebx, dword ptr [esi + 0x86e]
        eax = m.s32((ebp) >>> 0); // 8c7c9f: mov eax, dword ptr [ebp]
        fr = (m.u8((ebx + eax * 8 + 0x3) >>> 0) & 0xfe) & 0xff; fk = 8; m.w8((ebx + eax * 8 + 0x3) >>> 0, fr); // 8c7ca2: and byte ptr [ebx + eax*8 + 3], 0xfe
        fb = (false) ? 1 : 0; fr = (ecx - 1) | 0; fk = 18; ecx = (fr) | 0; // 8c7ca7: dec ecx
        eax = (((ebx + eax * 8 + 0x3) | 0)) | 0; // 8c7ca8: lea eax, [ebx + eax*8 + 3]
        if (fr !== 0) { pc = 66; continue; } // 8c7cac: jne 0x8c7c87
        { pc = 67; continue; }
      case 67: // 8c7cae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7cae, R); }
        ecx = m.s32((ebp) >>> 0); // 8c7cae: mov ecx, dword ptr [ebp]
        eax = m.s32((esi + 0x86e) >>> 0); // 8c7cb1: mov eax, dword ptr [esi + 0x86e]
        m.w16((eax + ecx * 8 + 0x5) >>> 0, (edx & 0xffff)); // 8c7cb7: mov word ptr [eax + ecx*8 + 5], dx
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 8c7cbc: mov ax, word ptr [0xae2c92]
        ecx = 0; // 8c7cc2: xor ecx, ecx
        ecx = (ecx & -65536) | ((((eax & 0xffff)) & 0xffff) << 0); // 8c7cc4: mov cx, ax
        ecx = ((ecx - 0x2) | 0) | 0; // 8c7cc7: sub ecx, 2
        fa = ecx; fb = edi; fk = 2; // 8c7cca: cmp ecx, edi
        if (fa < fb) { pc = 80; continue; } // 8c7ccc: jl 0x8c7dd4
        { pc = 68; continue; }
      case 68: // 8c7cd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7cd2, R); }
        edx = m.s32(0xb74318); // 8c7cd2: mov edx, dword ptr [0xb74318]
        m.w16((esp + 0x30 /*arg2*/) >>> 0, (eax & 0xffff)); // 8c7cd8: mov word ptr [esp + 0x30], ax
        m.w16((esp + 0x28 /*arg0*/) >>> 0, (eax & 0xffff)); // 8c7cdd: mov word ptr [esp + 0x28], ax
        eax = m.s32((esp + 0x30 /*arg2*/) >>> 0); // 8c7ce2: mov eax, dword ptr [esp + 0x30]
        esi = m.s32((edx + 0x1c) >>> 0); // 8c7ce6: mov esi, dword ptr [edx + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7ce9: push eax
        ecx = 0xae2c90; // 8c7cea: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cfb0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7cef: call 0x54cfb0
        ecx = m.s32((esp + 0x2c /*arg0*/) >>> 0); // 8c7cf4: mov ecx, dword ptr [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7cf8: push eax
        ecx = ((ecx + -2) | 0) | 0; // 8c7cf9: add ecx, -2
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8c7cfc: push ecx
        ecx = 0xae2c90; // 8c7cfd: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cfb0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7d02: call 0x54cfb0
        edx = m.s32((ebp + 0x1a) >>> 0); // 8c7d07: mov edx, dword ptr [ebp + 0x1a]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8c7d0a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8c7d0b: push edx
        ecx = esi; // 8c7d0c: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x58d710, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7d0e: call 0x58d710
        fa = (eax & 0xffff); fb = 0x10; fk = 1; // 8c7d13: cmp ax, 0x10
        edi = 0x10; // 8c7d17: mov edi, 0x10
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 70; continue; } // 8c7d1c: jg 0x8c7d20
        { pc = 69; continue; }
      case 69: // 8c7d1e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d1e, R); }
        edi = eax; // 8c7d1e: mov edi, eax
        { pc = 70; continue; }
      case 70: // 8c7d20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d20, R); }
        esi = 0; // 8c7d20: xor esi, esi
        ebx = 0; // 8c7d22: xor ebx, ebx
        fr = ((edi & 0xffff) & (edi & 0xffff)) & 0xffff; fk = 9; // 8c7d24: test di, di
        if ((fr === 0 || ((fr) & 0x8000) !== 0)) { pc = 75; continue; } // 8c7d27: jle 0x8c7d65
        { pc = 71; continue; }
      case 71: // 8c7d29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d29, R); }
        fa = (esi & 0xffff); fb = 0x10; fk = 1; // 8c7d29: cmp si, 0x10
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 75; continue; } // 8c7d2d: jge 0x8c7d65
        { pc = 72; continue; }
      case 72: // 8c7d2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d2f, R); }
        R.fpush(2.0); // 8c7d2f: fld qword ptr [0x968950]
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8c7d35: movsx eax, si
        m.w32((esp + 0x30 /*arg2*/) >>> 0, eax); // 8c7d38: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 8c7d3c: fild dword ptr [esp + 0x30]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945ff0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8c7d40: call 0x945ff0
        R.ftol(); eax = R.eax; edx = R.edx; // 8c7d45: call 0x945640
        edx = m.s32((esp + 0x10 /*loc14*/) >>> 0); // 8c7d4a: mov edx, dword ptr [esp + 0x10]
        ecx = m.s32((ebp) >>> 0); // 8c7d4e: mov ecx, dword ptr [ebp]
        edx = m.s32((edx + 0x86e) >>> 0); // 8c7d51: mov edx, dword ptr [edx + 0x86e]
        fr = (m.u16((edx + ecx * 8 + 0x3) >>> 0) & (eax & 0xffff)) & 0xffff; fk = 9; // 8c7d57: test word ptr [edx + ecx*8 + 3], ax
        if (fr === 0) { pc = 74; continue; } // 8c7d5c: je 0x8c7d5f
        { pc = 73; continue; }
      case 73: // 8c7d5e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d5e, R); }
        ebx = ((ebx + 1) | 0) | 0; // 8c7d5e: inc ebx
        { pc = 74; continue; }
      case 74: // 8c7d5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d5f, R); }
        esi = ((esi + 1) | 0) | 0; // 8c7d5f: inc esi
        fa = (esi & 0xffff); fb = (edi & 0xffff); fk = 1; // 8c7d60: cmp si, di
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 71; continue; } // 8c7d63: jl 0x8c7d29
        { pc = 75; continue; }
      case 75: // 8c7d65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d65, R); }
        eax = m.s32((esp + 0x38 /*arg4*/) >>> 0); // 8c7d65: mov eax, dword ptr [esp + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8c7d69: test eax, eax
        if (fr === 0) { pc = 81; continue; } // 8c7d6b: je 0x8c7dde
        { pc = 76; continue; }
      case 76: // 8c7d6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d6d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 8c7d6d: push 3
        esi = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 8c7d6f: movsx esi, bx
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8c7d72: call 0x90cfc0
        ebx = 0xb; // 8c7d77: mov ebx, 0xb
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 8c7d7c: push 3
        ebx = ((ebx - eax) | 0) | 0; // 8c7d7e: sub ebx, eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8c7d80: call 0x90cfc0
        ebx = ((ebx + eax) | 0) | 0; // 8c7d85: add ebx, eax
        esp = ((esp + 0x8) | 0) | 0; // 8c7d87: add esp, 8
        fa = esi; fb = ebx; fk = 2; // 8c7d8a: cmp esi, ebx
        if (fa > fb) { pc = 11; continue; } // 8c7d8c: jg 0x8c7a0d
        { pc = 77; continue; }
      case 77: // 8c7d92
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d92, R); }
        fr = ((edi & 0xffff) & (edi & 0xffff)) & 0xffff; fk = 9; // 8c7d92: test di, di
        if (fr === 0) { pc = 84; continue; } // 8c7d95: je 0x8c7e08
        { pc = 78; continue; }
      case 78: // 8c7d97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7d97, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa); // 8c7d97: push 0xa
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8c7d99: call 0x90cfc0
        ebx = 0x46; // 8c7d9e: mov ebx, 0x46
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xa); // 8c7da3: push 0xa
        ebx = ((ebx - eax) | 0) | 0; // 8c7da5: sub ebx, eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8c7da7: call 0x90cfc0
        ebx = ((ebx + eax) | 0) | 0; // 8c7dac: add ebx, eax
        eax = (((esi + esi * 2) | 0)) | 0; // 8c7dae: lea eax, [esi + esi*2]
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8c7db1: movsx ecx, di
        eax = (((esi + eax * 8) | 0)) | 0; // 8c7db4: lea eax, [esi + eax*8]
        esp = ((esp + 0x8) | 0) | 0; // 8c7db7: add esp, 8
        eax = (eax << 2) | 0; // 8c7dba: shl eax, 2
        edx = eax >> 31; // 8c7dbd: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 8c7dbe: idiv ecx
        fa = eax; fb = ebx; fk = 2; // 8c7dc0: cmp eax, ebx
        if (fa > fb) { pc = 11; continue; } // 8c7dc2: jg 0x8c7a0d
        { pc = 79; continue; }
      case 79: // 8c7dc8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7dc8, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7dc8: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7dc9: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7dca: pop ebp
        eax = 0; // 8c7dcb: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7dcd: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 8c7dce: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 8c7dd1: ret 0x14
      case 80: // 8c7dd4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7dd4, R); }
        eax = 0x10; // 8c7dd4: mov eax, 0x10
        { pc = 69; continue; } // 8c7dd9: jmp 0x8c7d1e
      case 81: // 8c7dde
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7dde, R); }
        fa = (ebx & 0xffff); fb = 0xb; fk = 1; // 8c7dde: cmp bx, 0xb
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 11; continue; } // 8c7de2: jg 0x8c7a0d
        { pc = 82; continue; }
      case 82: // 8c7de8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7de8, R); }
        fr = ((edi & 0xffff) & (edi & 0xffff)) & 0xffff; fk = 9; // 8c7de8: test di, di
        if (fr === 0) { pc = 84; continue; } // 8c7deb: je 0x8c7e08
        { pc = 83; continue; }
      case 83: // 8c7ded
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7ded, R); }
        eax = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 8c7ded: movsx eax, bx
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8c7df0: movsx ecx, di
        edx = (((eax + eax * 2) | 0)) | 0; // 8c7df3: lea edx, [eax + eax*2]
        eax = (((eax + edx * 8) | 0)) | 0; // 8c7df6: lea eax, [eax + edx*8]
        eax = (eax << 2) | 0; // 8c7df9: shl eax, 2
        edx = eax >> 31; // 8c7dfc: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 8c7dfd: idiv ecx
        fa = eax; fb = 0x46; fk = 2; // 8c7dff: cmp eax, 0x46
        if (fa > fb) { pc = 11; continue; } // 8c7e02: jg 0x8c7a0d
        { pc = 84; continue; }
      case 84: // 8c7e08
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8c7e08, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7e08: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7e09: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7e0a: pop ebp
        eax = 0; // 8c7e0b: xor eax, eax
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8c7e0d: pop ebx
        esp = ((esp + 0x14) | 0) | 0; // 8c7e0e: add esp, 0x14
        R.retN = 5; R.rv = eax; pc = -1; break out; // 8c7e11: ret 0x14
      default: throw new Error(`f_8c7950: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_8c7950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_8c7950_0(R, 0);
  return R.rv;
}
f_8c7950.shared = true;
