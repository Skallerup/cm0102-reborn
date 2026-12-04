// 0x69d1b0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 209 blokke i 4 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 53d980=3, 5407e0=3, 547790=2, 5477d0=2, 547810=2, 547840=2, 549f70=4tc, 54a110=0t, 7c6830=4tc, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const JT_69d43a = new Int32Array([38, 102, 102, 105, 108, 111, 71, 38, 102, 102, 105]);
const JT_69d46a = new Int32Array([75, 48, 53, 61, 73, 74, 67, 41, 45, 74, 58, 42]);
const CV0 = { n: 3, thisEcx: false, calleeClean: false };
const CV1 = { n: 0, thisEcx: true, calleeClean: false };
const CV2 = { n: 2, thisEcx: false, calleeClean: false };
const CV3 = { n: 1, thisEcx: false, calleeClean: false };
const CV4 = { n: 0, thisEcx: false, calleeClean: false };
const CV5 = { n: 4, thisEcx: true, calleeClean: true };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]);

function f_69d1b0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 69d1b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d1b0, R); }
        eax = 0; // 69d1b0: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 69d1b6: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x95cd48); // 69d1b8: push 0x95cd48
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69d1bd: push eax
        /* fs */ // 69d1be: mov dword ptr fs:[0], esp
        esp = ((esp - 0x8c) | 0) | 0; // 69d1c5: sub esp, 0x8c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69d1cb: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 69d1cc: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d1cd: push esi
        esi = m.s32((esp + 0xa8 /*arg0*/) >>> 0); // 69d1ce: mov esi, dword ptr [esp + 0xa8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 69d1d5: push edi
        eax = m.s32((esi + 0x69 /*staff.nonPlayer*/) >>> 0); // 69d1d6: mov eax, dword ptr [esi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 69d1d9: test eax, eax
        if (fr === 0) { pc = 71; continue; } // 69d1db: je 0x69d5fc
        { pc = 1; continue; }
      case 1: // 69d1e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d1e1, R); }
        ebp = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69d1e1: mov ebp, dword ptr [esp + 0xb4]
        ebx = m.s32((esp + 0xb0 /*arg1*/) >>> 0); // 69d1e8: mov ebx, dword ptr [esp + 0xb0]
        fr = (ebp & ebp) | 0; fk = 10; // 69d1ef: test ebp, ebp
        if (fr === 0) { pc = 3; continue; } // 69d1f1: je 0x69d1fa
        { pc = 2; continue; }
      case 2: // 69d1f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d1f3, R); }
        eax = m.s32((ebp + 0x69 /*staff.nonPlayer*/) >>> 0); // 69d1f3: mov eax, dword ptr [ebp + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 69d1f6: test eax, eax
        if (fr !== 0) { pc = 6; continue; } // 69d1f8: jne 0x69d21b
        { pc = 3; continue; }
      case 3: // 69d1fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d1fa, R); }
        ebp = m.s32((ebx + 0xbf /*club+0xbf*/) >>> 0); // 69d1fa: mov ebp, dword ptr [ebx + 0xbf]
        fr = (ebp & ebp) | 0; fk = 10; // 69d200: test ebp, ebp
        m.w32((esp + 0xb4 /*arg2*/) >>> 0, ebp); // 69d202: mov dword ptr [esp + 0xb4], ebp
        if (fr === 0) { pc = 5; continue; } // 69d209: je 0x69d212
        { pc = 4; continue; }
      case 4: // 69d20b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d20b, R); }
        eax = m.s32((ebp + 0x69) >>> 0); // 69d20b: mov eax, dword ptr [ebp + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 69d20e: test eax, eax
        if (fr !== 0) { pc = 6; continue; } // 69d210: jne 0x69d21b
        { pc = 5; continue; }
      case 5: // 69d212
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d212, R); }
        ebp = 0; // 69d212: xor ebp, ebp
        m.w32((esp + 0xb4 /*arg2*/) >>> 0, ebp); // 69d214: mov dword ptr [esp + 0xb4], ebp
        { pc = 6; continue; }
      case 6: // 69d21b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d21b, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x18 /*staff.age*/) >>> 0)) & 0xff) << 0); // 69d21b: mov al, byte ptr [esi + 0x18]
        m.w8((esp + 0x1b /*loc8d*/) >>> 0, (eax & 0xff)); // 69d21e: mov byte ptr [esp + 0x1b], al
        eax = (eax & -256) | (((m.u8((esi + 0x3d /*staff.job*/) >>> 0)) & 0xff) << 0); // 69d222: mov al, byte ptr [esi + 0x3d]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 69d225: test al, al
        if (fr === 0) { pc = 8; continue; } // 69d227: je 0x69d22f
        { pc = 7; continue; }
      case 7: // 69d229
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d229, R); }
        m.w8((esp + 0x1a /*loc8e*/) >>> 0, (eax & 0xff)); // 69d229: mov byte ptr [esp + 0x1a], al
        { pc = 10; continue; } // 69d22d: jmp 0x69d23f
      case 8: // 69d22f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d22f, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x28 /*staff+0x28*/) >>> 0)) & 0xff) << 0); // 69d22f: mov al, byte ptr [esi + 0x28]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 69d232: test al, al
        m.w8((esp + 0x1a /*loc8e*/) >>> 0, (eax & 0xff)); // 69d234: mov byte ptr [esp + 0x1a], al
        if (fr !== 0) { pc = 10; continue; } // 69d238: jne 0x69d23f
        { pc = 9; continue; }
      case 9: // 69d23a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d23a, R); }
        m.w8((esp + 0x1a /*loc8e*/) >>> 0, 0xb); // 69d23a: mov byte ptr [esp + 0x1a], 0xb
        { pc = 10; continue; }
      case 10: // 69d23f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d23f, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 69d23f: test ebp, ebp
        if (fr === 0) { pc = 12; continue; } // 69d241: je 0x69d25b
        { pc = 11; continue; }
      case 11: // 69d243
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d243, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69d243: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 69d245: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d246: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d247: call 0x5407e0
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 69d24c: movsx edi, ax
        esp = ((esp + 0xc) | 0) | 0; // 69d24f: add esp, 0xc
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d252: mov dword ptr [esp + 0x14], edi
        { pc = 13; continue; } // 69d256: jmp 0x69d2f7
      case 12: // 69d25b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d25b, R); }
        ecx = (((esp + 0x3c) | 0)) | 0; // 69d25b: lea ecx, [esp + 0x3c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d25f: call 0x54a110
        edi = 0; // 69d264: xor edi, edi
        ecx = (((esp + 0x55) | 0)) | 0; // 69d266: lea ecx, [esp + 0x55]
        m.w32((esp + 0xa4 /*loc4*/) >>> 0, edi); // 69d26a: mov dword ptr [esp + 0xa4], edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d271: call 0x54a110
        ecx = (((esp + 0x5d) | 0)) | 0; // 69d276: lea ecx, [esp + 0x5d]
        m.w8((esp + 0xa4 /*loc4*/) >>> 0, 0x1); // 69d27a: mov byte ptr [esp + 0xa4], 1
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d282: call 0x54a110
        ecx = (((esp + 0x6a) | 0)) | 0; // 69d287: lea ecx, [esp + 0x6a]
        m.w8((esp + 0xa4 /*loc4*/) >>> 0, 0x2); // 69d28b: mov byte ptr [esp + 0xa4], 2
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d293: call 0x54a110
        ecx = (((esp + 0x72) | 0)) | 0; // 69d298: lea ecx, [esp + 0x72]
        m.w8((esp + 0xa4 /*loc4*/) >>> 0, 0x3); // 69d29c: mov byte ptr [esp + 0xa4], 3
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d2a4: call 0x54a110
        ecx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69d2a9: mov ecx, dword ptr [ebx + 0x53]
        edx = (((esp + 0x2c) | 0)) | 0; // 69d2ac: lea edx, [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69d2b0: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 69d2b2: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d2b3: push esi
        m.w32((esp + 0xb0 /*loc4*/) >>> 0, 0x4); // 69d2b4: mov dword ptr [esp + 0xb0], 4
        m.w32((esp + 0x52 /*loc62*/) >>> 0, ecx); // 69d2bf: mov dword ptr [esp + 0x52], ecx
        m.w32((esp + 0xa1 /*loc13*/) >>> 0, edi); // 69d2c3: mov dword ptr [esp + 0xa1], edi
        m.w32((esp + 0x99 /*loc1b*/) >>> 0, edi); // 69d2ca: mov dword ptr [esp + 0x99], edi
        m.w32((esp + 0x56 /*loc5e*/) >>> 0, edi); // 69d2d1: mov dword ptr [esp + 0x56], edi
        m.w32((esp + 0x71 /*loc43*/) >>> 0, ebx); // 69d2d5: mov dword ptr [esp + 0x71], ebx
        m.w32((esp + 0x38 /*loc7c*/) >>> 0, edi); // 69d2d9: mov dword ptr [esp + 0x38], edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d2dd: call 0x5407e0
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 69d2e2: movsx edi, ax
        esp = ((esp + 0xc) | 0) | 0; // 69d2e5: add esp, 0xc
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d2e8: mov dword ptr [esp + 0x14], edi
        m.w32((esp + 0xa4 /*loc4*/) >>> 0, -1); // 69d2ec: mov dword ptr [esp + 0xa4], 0xffffffff
        { pc = 13; continue; }
      case 13: // 69d2f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d2f7, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69d2f7: mov eax, dword ptr [esi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 69d2fa: test eax, eax
        if (fr === 0) { pc = 19; continue; } // 69d2fc: je 0x69d33e
        { pc = 14; continue; }
      case 14: // 69d2fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d2fe, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x1a /*loc8e*/) >>> 0)) & 0xff) << 0); // 69d2fe: mov cl, byte ptr [esp + 0x1a]
        fa = (ecx & 0xff); fb = 0xc; fk = 0; // 69d302: cmp cl, 0xc
        if (fa === fb) { pc = 16; continue; } // 69d305: je 0x69d30c
        { pc = 15; continue; }
      case 15: // 69d307
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d307, R); }
        fa = (ecx & 0xff); fb = 0x5; fk = 0; // 69d307: cmp cl, 5
        if (fa !== fb) { pc = 19; continue; } // 69d30a: jne 0x69d33e
        { pc = 16; continue; }
      case 16: // 69d30c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d30c, R); }
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x109a; fk = 1; // 69d30c: cmp word ptr [ebx + 0x80], 0x109a
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 19; continue; } // 69d315: jle 0x69d33e
        { pc = 17; continue; }
      case 17: // 69d317
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d317, R); }
        ecx = (((m.u16((eax + 0x4) >>> 0)) << 16 >> 16)) | 0; // 69d317: movsx ecx, word ptr [eax + 4]
        fa = m.u16((eax + 0xc) >>> 0); fb = 0xcb2; fk = 1; // 69d31b: cmp word ptr [eax + 0xc], 0xcb2
        ecx = (((ecx + ecx * 4) | 0)) | 0; // 69d321: lea ecx, [ecx + ecx*4]
        edx = (((ecx + edi) | 0)) | 0; // 69d324: lea edx, [ecx + edi]
        edi = (((edx + ecx * 4) | 0)) | 0; // 69d327: lea edi, [edx + ecx*4]
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d32a: mov dword ptr [esp + 0x14], edi
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 19; continue; } // 69d32e: jle 0x69d33e
        { pc = 18; continue; }
      case 18: // 69d330
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d330, R); }
        eax = (((m.u16((eax + 0x6) >>> 0)) << 16 >> 16)) | 0; // 69d330: movsx eax, word ptr [eax + 6]
        ecx = (((eax + edi) | 0)) | 0; // 69d334: lea ecx, [eax + edi]
        edi = (((ecx + eax * 4) | 0)) | 0; // 69d337: lea edi, [ecx + eax*4]
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d33a: mov dword ptr [esp + 0x14], edi
        { pc = 19; continue; }
      case 19: // 69d33e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d33e, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d33e: cmp dword ptr [esi + 0x39], ebx
        if (fa !== fb) { pc = 24; continue; } // 69d341: jne 0x69d366
        { pc = 20; continue; }
      case 20: // 69d343
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d343, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 69d343: mov edx, dword ptr [0xae2364]
        eax = m.s32((esi) >>> 0); // 69d349: mov eax, dword ptr [esi]
        edx = ((edx + -16) | 0) | 0; // 69d34b: add edx, -0x10
        fa = eax; fb = edx; fk = 2; // 69d34e: cmp eax, edx
        if (fa < fb) { pc = 22; continue; } // 69d350: jl 0x69d357
        { pc = 21; continue; }
      case 21: // 69d352
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d352, R); }
        edi = ((edi + 0x64) | 0) | 0; // 69d352: add edi, 0x64
        { pc = 23; continue; } // 69d355: jmp 0x69d362
      case 22: // 69d357
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d357, R); }
        eax = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 69d357: movsx eax, byte ptr [esi + 0x59]
        ecx = eax; // 69d35b: mov ecx, eax
        ecx = (Math.imul(eax, ecx)) | 0; // 69d35d: imul ecx, eax
        edi = ((edi + ecx) | 0) | 0; // 69d360: add edi, ecx
        { pc = 23; continue; }
      case 23: // 69d362
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d362, R); }
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d362: mov dword ptr [esp + 0x14], edi
        { pc = 24; continue; }
      case 24: // 69d366
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d366, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69d366: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d367: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547790, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d368: call 0x547790
        esp = ((esp + 0x8) | 0) | 0; // 69d36d: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 69d370: test eax, eax
        if (fr === 0) { pc = 27; continue; } // 69d372: je 0x69d3a3
        { pc = 25; continue; }
      case 25: // 69d374
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d374, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d374: fild dword ptr [esp + 0x14]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); // 69d378: fst qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.1; // 69d37c: fmul qword ptr [0x9689c0]
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 69d382: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 2000.0; // 69d386: fadd qword ptr [0x9688f8]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 69d38c: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); // 69d390: fcom qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 69d394: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 69d396: test ah, 0x41
        if (fr === 0) { pc = 29; continue; } // 69d399: je 0x69d3bb
        { pc = 26; continue; }
      case 26: // 69d39b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d39b, R); }
        R.fpop(); // 69d39b: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 69d39d: fld qword ptr [esp + 0x1c]
        { pc = 29; continue; } // 69d3a1: jmp 0x69d3bb
      case 27: // 69d3a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d3a3, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69d3a3: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d3a4: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5477d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d3a5: call 0x5477d0
        esp = ((esp + 0x8) | 0) | 0; // 69d3aa: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 69d3ad: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 69d3af: je 0x69d3c6
        { pc = 28; continue; }
      case 28: // 69d3b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d3b1, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d3b1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 69d3b5: fmul qword ptr [0x9689e0]
        { pc = 29; continue; }
      case 29: // 69d3bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d3bb, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 69d3bb: call 0x945640
        edi = eax; // 69d3c0: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d3c2: mov dword ptr [esp + 0x14], edi
        { pc = 30; continue; }
      case 30: // 69d3c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d3c6, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 69d3c6: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d3c7: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547810, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d3c8: call 0x547810
        esp = ((esp + 0x8) | 0) | 0; // 69d3cd: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 69d3d0: test eax, eax
        if (fr === 0) { pc = 33; continue; } // 69d3d2: je 0x69d403
        { pc = 31; continue; }
      case 31: // 69d3d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d3d4, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d3d4: fild dword ptr [esp + 0x14]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); // 69d3d8: fst qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.1; // 69d3dc: fmul qword ptr [0x9689c0]
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 69d3e2: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 2000.0; // 69d3e6: fadd qword ptr [0x9688f8]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 69d3ec: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); // 69d3f0: fcom qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 69d3f4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 69d3f6: test ah, 0x41
        if (fr === 0) { pc = 35; continue; } // 69d3f9: je 0x69d41b
        { pc = 32; continue; }
      case 32: // 69d3fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d3fb, R); }
        R.fpop(); // 69d3fb: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 69d3fd: fld qword ptr [esp + 0x1c]
        { pc = 35; continue; } // 69d401: jmp 0x69d41b
      case 33: // 69d403
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d403, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 69d403: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69d404: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547840, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d405: call 0x547840
        esp = ((esp + 0x8) | 0) | 0; // 69d40a: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 69d40d: test eax, eax
        if (fr === 0) { pc = 36; continue; } // 69d40f: je 0x69d426
        { pc = 34; continue; }
      case 34: // 69d411
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d411, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d411: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 69d415: fmul qword ptr [0x9689e0]
        { pc = 35; continue; }
      case 35: // 69d41b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d41b, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 69d41b: call 0x945640
        edi = eax; // 69d420: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d422: mov dword ptr [esp + 0x14], edi
        { pc = 36; continue; }
      case 36: // 69d426
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d426, R); }
        eax = (((m.u8((esp + 0xb8 /*arg3*/) >>> 0)) << 24 >> 24)) | 0; // 69d426: movsx eax, byte ptr [esp + 0xb8]
        eax = ((eax + -5) | 0) | 0; // 69d42e: add eax, -5
        fa = eax; fb = 0xa; fk = 2; // 69d431: cmp eax, 0xa
        if ((fa >>> 0) > (fb >>> 0)) { pc = 71; continue; } // 69d434: ja 0x69d5fc
        { pc = 37; continue; }
      case 37: // 69d43a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d43a, R); }
        pc = JT_69d43a[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 0) break out; continue; // 69d43a: jmp dword ptr [eax*4 + 0x69eaec]
      case 38: // 69d441
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d441, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 69d441: mov edx, dword ptr [0xae2364]
        eax = m.s32((esi) >>> 0); // 69d447: mov eax, dword ptr [esi]
        edx = ((edx + -16) | 0) | 0; // 69d449: add edx, -0x10
        fa = eax; fb = edx; fk = 2; // 69d44c: cmp eax, edx
        if (fa >= fb) { pc = 114; break out; } // 69d44e: jge 0x69e5b9
        { pc = 39; continue; }
      case 39: // 69d454
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d454, R); }
        eax = (((m.u8((esp + 0x1a /*loc8e*/) >>> 0)) << 24 >> 24)) | 0; // 69d454: movsx eax, byte ptr [esp + 0x1a]
        eax = ((eax + -5) | 0) | 0; // 69d459: add eax, -5
        ebp = 0x1676; // 69d45c: mov ebp, 0x1676
        fa = eax; fb = 0xb; fk = 2; // 69d461: cmp eax, 0xb
        if ((fa >>> 0) > (fb >>> 0)) { pc = 74; continue; } // 69d464: ja 0x69d63c
        { pc = 40; continue; }
      case 40: // 69d46a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d46a, R); }
        pc = JT_69d46a[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 0) break out; continue; // 69d46a: jmp dword ptr [eax*4 + 0x69eb18]
      case 41: // 69d471
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d471, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d471: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 69d475: fmul qword ptr [0x9689d0]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d47b: call 0x945640
        edi = eax; // 69d480: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d482: mov dword ptr [esp + 0x14], edi
        { pc = 75; continue; } // 69d486: jmp 0x69d65a
      case 42: // 69d48b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d48b, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d48b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69d48f: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d495: call 0x945640
        edi = eax; // 69d49a: mov edi, eax
        eax = m.s32((esi + 0x39) >>> 0); // 69d49c: mov eax, dword ptr [esi + 0x39]
        fa = eax; fb = ebx; fk = 2; // 69d49f: cmp eax, ebx
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d4a1: mov dword ptr [esp + 0x14], edi
        if (fa === fb) { pc = 75; continue; } // 69d4a5: je 0x69d65a
        { pc = 43; continue; }
      case 43: // 69d4ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4ab, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d4ab: cmp dword ptr [esi + 0x24], ebx
        if (fa === fb) { pc = 75; continue; } // 69d4ae: je 0x69d65a
        { pc = 44; continue; }
      case 44: // 69d4b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4b4, R); }
        { pc = 51; continue; } // 69d4b4: jmp 0x69d4f9
      case 45: // 69d4b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4b6, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d4b6: cmp dword ptr [esi + 0x39], ebx
        if (fa === fb) { pc = 47; continue; } // 69d4b9: je 0x69d4c0
        { pc = 46; continue; }
      case 46: // 69d4bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4bb, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d4bb: cmp dword ptr [esi + 0x24], ebx
        if (fa !== fb) { pc = 50; continue; } // 69d4be: jne 0x69d4e4
        { pc = 47; continue; }
      case 47: // 69d4c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4c0, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d4c0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69d4c4: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d4ca: call 0x945640
        edi = eax; // 69d4cf: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d4d1: mov dword ptr [esp + 0x14], edi
        { pc = 75; continue; } // 69d4d5: jmp 0x69d65a
      case 48: // 69d4da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4da, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d4da: cmp dword ptr [esi + 0x39], ebx
        if (fa === fb) { pc = 47; continue; } // 69d4dd: je 0x69d4c0
        { pc = 49; continue; }
      case 49: // 69d4df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4df, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d4df: cmp dword ptr [esi + 0x24], ebx
        if (fa === fb) { pc = 47; continue; } // 69d4e2: je 0x69d4c0
        { pc = 50; continue; }
      case 50: // 69d4e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4e4, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d4e4: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 69d4e8: fmul qword ptr [0x968e48]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d4ee: call 0x945640
        edi = eax; // 69d4f3: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d4f5: mov dword ptr [esp + 0x14], edi
        { pc = 51; continue; }
      case 51: // 69d4f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d4f9, R); }
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = (ebp & 0xffff); fk = 1; // 69d4f9: cmp word ptr [ebx + 0x80], bp
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 75; continue; } // 69d500: jle 0x69d65a
        { pc = 52; continue; }
      case 52: // 69d506
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d506, R); }
        { pc = 71; continue; } // 69d506: jmp 0x69d5fc
      case 53: // 69d50b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d50b, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d50b: cmp dword ptr [esi + 0x39], ebx
        if (fa === fb) { pc = 57; continue; } // 69d50e: je 0x69d53e
        { pc = 54; continue; }
      case 54: // 69d510
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d510, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d510: cmp dword ptr [esi + 0x24], ebx
        if (fa === fb) { pc = 57; continue; } // 69d513: je 0x69d53e
        { pc = 55; continue; }
      case 55: // 69d515
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d515, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d515: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.3; // 69d519: fmul qword ptr [0x968e80]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d51f: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x1482; fk = 1; // 69d524: cmp word ptr [ebx + 0x80], 0x1482
        edi = eax; // 69d52d: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d52f: mov dword ptr [esp + 0x14], edi
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 75; continue; } // 69d533: jle 0x69d65a
        { pc = 56; continue; }
      case 56: // 69d539
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d539, R); }
        { pc = 71; continue; } // 69d539: jmp 0x69d5fc
      case 57: // 69d53e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d53e, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d53e: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 69d542: fmul qword ptr [0x968968]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d548: call 0x945640
        edi = eax; // 69d54d: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d54f: mov dword ptr [esp + 0x14], edi
        { pc = 75; continue; } // 69d553: jmp 0x69d65a
      case 58: // 69d558
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d558, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d558: cmp dword ptr [esi + 0x39], ebx
        if (fa === fb) { pc = 66; continue; } // 69d55b: je 0x69d5b0
        { pc = 59; continue; }
      case 59: // 69d55d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d55d, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d55d: cmp dword ptr [esi + 0x24], ebx
        if (fa === fb) { pc = 66; continue; } // 69d560: je 0x69d5b0
        { pc = 60; continue; }
      case 60: // 69d562
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d562, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d562: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.4; // 69d566: fmul qword ptr [0x968e00]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d56c: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = (ebp & 0xffff); fk = 1; // 69d571: cmp word ptr [ebx + 0x80], bp
        edi = eax; // 69d578: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d57a: mov dword ptr [esp + 0x14], edi
        { pc = 64; continue; } // 69d57e: jmp 0x69d5a8
      case 61: // 69d580
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d580, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d580: cmp dword ptr [esi + 0x39], ebx
        if (fa === fb) { pc = 66; continue; } // 69d583: je 0x69d5b0
        { pc = 62; continue; }
      case 62: // 69d585
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d585, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d585: cmp dword ptr [esi + 0x24], ebx
        if (fa === fb) { pc = 66; continue; } // 69d588: je 0x69d5b0
        { pc = 63; continue; }
      case 63: // 69d58a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d58a, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d58a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.475; // 69d58e: fmul qword ptr [0x96d270]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d594: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x1482; fk = 1; // 69d599: cmp word ptr [ebx + 0x80], 0x1482
        edi = eax; // 69d5a2: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d5a4: mov dword ptr [esp + 0x14], edi
        { pc = 64; continue; }
      case 64: // 69d5a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5a8, R); }
        if (CC(14, fk, fa, fb, fr)) { pc = 75; continue; } // 69d5a8: jle 0x69d65a
        { pc = 65; continue; }
      case 65: // 69d5ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5ae, R); }
        { pc = 71; continue; } // 69d5ae: jmp 0x69d5fc
      case 66: // 69d5b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5b0, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d5b0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 69d5b4: fmul qword ptr [0x968e48]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d5ba: call 0x945640
        edi = eax; // 69d5bf: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d5c1: mov dword ptr [esp + 0x14], edi
        { pc = 75; continue; } // 69d5c5: jmp 0x69d65a
      case 67: // 69d5ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5ca, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = ebx; fk = 2; // 69d5ca: cmp dword ptr [esi + 0x39], ebx
        if (fa === fb) { pc = 41; continue; } // 69d5cd: je 0x69d471
        { pc = 68; continue; }
      case 68: // 69d5d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5d3, R); }
        fa = m.s32((esi + 0x24) >>> 0); fb = ebx; fk = 2; // 69d5d3: cmp dword ptr [esi + 0x24], ebx
        if (fa === fb) { pc = 41; continue; } // 69d5d6: je 0x69d471
        { pc = 69; continue; }
      case 69: // 69d5dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5dc, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d5dc: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69d5e0: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d5e6: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x1482; fk = 1; // 69d5eb: cmp word ptr [ebx + 0x80], 0x1482
        edi = eax; // 69d5f4: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d5f6: mov dword ptr [esp + 0x14], edi
        { pc = 70; continue; }
      case 70: // 69d5fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5fa, R); }
        if (CC(14, fk, fa, fb, fr)) { pc = 75; continue; } // 69d5fa: jle 0x69d65a
        { pc = 71; continue; }
      case 71: // 69d5fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d5fc, R); }
        eax = -10000; // 69d5fc: mov eax, 0xffffd8f0
        { pc = 72; continue; }
      case 72: // 69d601
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d601, R); }
        ecx = m.s32((esp + 0x9c /*locc*/) >>> 0); // 69d601: mov ecx, dword ptr [esp + 0x9c]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69d608: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69d609: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69d60a: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 69d60b: pop ebx
        /* fs */ // 69d60c: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x98) | 0) | 0; // 69d613: add esp, 0x98
        R.retN = 4; R.rv = eax; pc = -1; break out; // 69d619: ret 0x10
      case 73: // 69d61c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d61c, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d61c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.2; // 69d620: fmul qword ptr [0x968918]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d626: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0xcb2; fk = 1; // 69d62b: cmp word ptr [ebx + 0x80], 0xcb2
        edi = eax; // 69d634: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d636: mov dword ptr [esp + 0x14], edi
        { pc = 70; continue; } // 69d63a: jmp 0x69d5fa
      case 74: // 69d63c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d63c, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d63c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.001; // 69d640: fmul qword ptr [0x96a350]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d646: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = (ebp & 0xffff); fk = 1; // 69d64b: cmp word ptr [ebx + 0x80], bp
        edi = eax; // 69d652: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d654: mov dword ptr [esp + 0x14], edi
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 71; continue; } // 69d658: jg 0x69d5fc
        { pc = 75; continue; }
      case 75: // 69d65a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d65a, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loc8d*/) >>> 0)) & 0xff) << 0); // 69d65a: mov al, byte ptr [esp + 0x1b]
        ebp = 0x1b58; // 69d65e: mov ebp, 0x1b58
        fa = (eax & 0xff); fb = 0x3b; fk = 0; // 69d663: cmp al, 0x3b
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 82; continue; } // 69d665: jle 0x69d6a8
        { pc = 76; continue; }
      case 76: // 69d667
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d667, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69d667: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d668: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 69d66d: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 69d670: test eax, eax
        if (fr === 0) { pc = 79; continue; } // 69d672: je 0x69d689
        { pc = 77; continue; }
      case 77: // 69d674
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d674, R); }
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = (ebp & 0xffff); fk = 1; // 69d674: cmp word ptr [ebx + 0x80], bp
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 79; continue; } // 69d67b: jle 0x69d689
        { pc = 78; continue; }
      case 78: // 69d67d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d67d, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d67d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.875; // 69d681: fmul qword ptr [0x96a678]
        { pc = 85; continue; } // 69d687: jmp 0x69d6d4
      case 79: // 69d689
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d689, R); }
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x1c52; fk = 1; // 69d689: cmp word ptr [ebx + 0x80], 0x1c52
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d692: fild dword ptr [esp + 0x14]
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 81; continue; } // 69d696: jle 0x69d6a0
        { pc = 80; continue; }
      case 80: // 69d698
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d698, R); }
        R.st[0] = R.st[0] * 0.9; // 69d698: fmul qword ptr [0x9689d8]
        { pc = 85; continue; } // 69d69e: jmp 0x69d6d4
      case 81: // 69d6a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6a0, R); }
        R.st[0] = R.st[0] * 0.95; // 69d6a0: fmul qword ptr [0x9689d0]
        { pc = 85; continue; } // 69d6a6: jmp 0x69d6d4
      case 82: // 69d6a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6a8, R); }
        fa = (eax & 0xff); fb = 0x26; fk = 0; // 69d6a8: cmp al, 0x26
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 86; continue; } // 69d6aa: jge 0x69d6df
        { pc = 83; continue; }
      case 83: // 69d6ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6ac, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69d6ac: mov eax, dword ptr [esi + 0x69]
        fa = m.u16((eax + 0xc) >>> 0); fb = 0x109a; fk = 1; // 69d6af: cmp word ptr [eax + 0xc], 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 86; continue; } // 69d6b5: jge 0x69d6df
        { pc = 84; continue; }
      case 84: // 69d6b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6b7, R); }
        ecx = (((m.u8((esp + 0x1b /*loc8d*/) >>> 0)) << 24 >> 24)) | 0; // 69d6b7: movsx ecx, byte ptr [esp + 0x1b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69d6bc: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d6c0: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 69d6c4: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] - 0.95; // 69d6ca: fsub qword ptr [0x9689d0]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69d6d0: fimul dword ptr [esp + 0x14]
        { pc = 85; continue; }
      case 85: // 69d6d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6d4, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 69d6d4: call 0x945640
        edi = eax; // 69d6d9: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d6db: mov dword ptr [esp + 0x14], edi
        { pc = 86; continue; }
      case 86: // 69d6df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6df, R); }
        fa = m.u8((esp + 0x1b /*loc8d*/) >>> 0); fb = 0x2d; fk = 0; // 69d6df: cmp byte ptr [esp + 0x1b], 0x2d
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 94; continue; } // 69d6e4: jge 0x69d751
        { pc = 87; continue; }
      case 87: // 69d6e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6e6, R); }
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = (ebp & 0xffff); fk = 1; // 69d6e6: cmp word ptr [ebx + 0x80], bp
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 94; continue; } // 69d6ed: jge 0x69d751
        { pc = 88; continue; }
      case 88: // 69d6ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d6ef, R); }
        ecx = m.s32((esi + 0x69) >>> 0); // 69d6ef: mov ecx, dword ptr [esi + 0x69]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, 0x32); // 69d6f2: mov dword ptr [esp + 0x10], 0x32
        eax = (((m.u16((ecx + 0x6) >>> 0)) << 16 >> 16)) | 0; // 69d6fa: movsx eax, word ptr [ecx + 6]
        edx = (((m.u16((ecx + 0x4) >>> 0)) << 16 >> 16)) | 0; // 69d6fe: movsx edx, word ptr [ecx + 4]
        eax = ((eax - edx) | 0) | 0; // 69d702: sub eax, edx
        fa = eax; fb = 0x32; fk = 2; // 69d704: cmp eax, 0x32
        if (fa > fb) { pc = 90; continue; } // 69d707: jg 0x69d70d
        { pc = 89; continue; }
      case 89: // 69d709
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d709, R); }
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d709: mov dword ptr [esp + 0x10], eax
        { pc = 90; continue; }
      case 90: // 69d70d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d70d, R); }
        eax = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69d70d: mov eax, dword ptr [esp + 0xb4]
        fr = (eax & eax) | 0; fk = 10; // 69d714: test eax, eax
        if (fr === 0) { pc = 92; continue; } // 69d716: je 0x69d725
        { pc = 91; continue; }
      case 91: // 69d718
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d718, R); }
        eax = m.s32((eax + 0x69) >>> 0); // 69d718: mov eax, dword ptr [eax + 0x69]
        ecx = (((m.u8((eax + 0x1d) >>> 0)) << 24 >> 24)) | 0; // 69d71b: movsx ecx, byte ptr [eax + 0x1d]
        m.w32((esp + 0x14 /*loc94*/) >>> 0, ecx); // 69d71f: mov dword ptr [esp + 0x14], ecx
        { pc = 93; continue; } // 69d723: jmp 0x69d72d
      case 92: // 69d725
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d725, R); }
        m.w32((esp + 0x14 /*loc94*/) >>> 0, 0xa); // 69d725: mov dword ptr [esp + 0x14], 0xa
        { pc = 93; continue; }
      case 93: // 69d72d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d72d, R); }
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d72d: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 69d731: fld qword ptr [0x968950]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x945ff0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69d737: call 0x945ff0
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69d73c: fimul dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 69d740: fmul qword ptr [0x967880]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d746: call 0x945640
        edi = ((edi + eax) | 0) | 0; // 69d74b: add edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69d74d: mov dword ptr [esp + 0x14], edi
        { pc = 94; continue; }
      case 94: // 69d751
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d751, R); }
        eax = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69d751: mov eax, dword ptr [esp + 0xb4]
        fr = (eax & eax) | 0; fk = 10; // 69d758: test eax, eax
        if (fr === 0) { pc = 96; break out; } // 69d75a: je 0x69d954
        { pc = 95; break out; }
      default: throw new Error(`f_69d1b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_69d1b0_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 95: // 69d760
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d760, R); }
        edx = eax; // 69d760: mov edx, eax
        ebp = m.s32((esi + 0x69) >>> 0); // 69d762: mov ebp, dword ptr [esi + 0x69]
        edi = m.s32((edx + 0x69) >>> 0); // 69d765: mov edi, dword ptr [edx + 0x69]
        edx = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69d768: movsx edx, byte ptr [ebp + 0xe]
        eax = (((m.u8((edi + 0x16) >>> 0)) << 24 >> 24)) | 0; // 69d76c: movsx eax, byte ptr [edi + 0x16]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d770: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d774: fild dword ptr [esp + 0x10]
        ecx = (((m.u8((edi + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69d778: movsx ecx, byte ptr [edi + 0xe]
        R.st[0] = R.st[0] * 0.025; // 69d77c: fmul qword ptr [0x967878]
        ecx = ((ecx - edx) | 0) | 0; // 69d782: sub ecx, edx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69d784: mov dword ptr [esp + 0x10], ecx
        R.st[0] = 1.25 - R.st[0]; // 69d788: fsubr qword ptr [0x968928]
        R.fpush(R.st[0]); // 69d78e: fld st(0)
        R.st[0] = R.st[0] * 100.0; // 69d790: fmul qword ptr [0x9688a8]
        R.fpush(R.st[1]); // 69d796: fld st(1)
        R.st[0] = R.st[0] * 150.0; // 69d798: fmul qword ptr [0x968f50]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 69d79e: fstp qword ptr [esp + 0x1c]
        R.fpush(R.st[1]); // 69d7a2: fld st(1)
        R.st[0] = R.st[0] * 300.0; // 69d7a4: fmul qword ptr [0x96a6b0]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 69d7aa: fstp qword ptr [esp + 0x24]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d7ae: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d7b2: fabs
        R.st[0] = R.st[0] / R.st[1]; // 69d7b4: fdiv st(1)
        R.st[0] = 1.0 - R.st[0]; // 69d7b6: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69d7bc: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 69d7c0: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d7c6: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d7cb: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d7cf: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d7d3: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d7d5: call 0x945640
        ecx = (((m.u8((ebp + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69d7da: movsx ecx, byte ptr [ebp + 0x12]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d7de: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69d7e2: movsx eax, byte ptr [edi + 0x12]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d7e6: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69d7ea: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d7ec: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d7f0: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d7f4: fabs
        R.fpush(R.st[3]); // 69d7f6: fld st(3)
        R.st[0] = R.st[0] * 250.0; // 69d7f8: fmul qword ptr [0x968898]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 69d7fe: fdivp st(1)
        R.st[0] = 1.0 - R.st[0]; // 69d800: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d806: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d808: call 0x945640
        edx = (((m.u8((edi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69d80d: movsx edx, byte ptr [edi + 0x13]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d811: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69d815: movsx eax, byte ptr [ebp + 0x13]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d819: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69d81d: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69d81f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d823: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d827: fabs
        R.st[0] = R.st[0] / R.st[2]; // 69d829: fdiv st(2)
        R.st[0] = 1.0 - R.st[0]; // 69d82b: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d831: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d833: call 0x945640
        ecx = (((m.u8((edi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69d838: movsx ecx, byte ptr [edi + 0x14]
        R.fpop(); // 69d83c: fstp st(0)
        edx = (((m.u8((ebp + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69d83e: movsx edx, byte ptr [ebp + 0x14]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d842: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69d846: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d848: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69d84c: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d850: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d854: fabs
        R.st[0] = R.st[0] / R.f64(((esp + 0x1c) | 0)); // 69d856: fdiv qword ptr [esp + 0x1c]
        R.st[0] = 1.0 - R.st[0]; // 69d85a: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d860: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d862: call 0x945640
        ecx = (((m.u8((ebp + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69d867: movsx ecx, byte ptr [ebp + 0x15]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d86b: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69d86f: movsx eax, byte ptr [edi + 0x15]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d873: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69d877: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d879: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d87d: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d881: fabs
        R.st[0] = R.st[0] / R.f64(((esp + 0x1c) | 0)); // 69d883: fdiv qword ptr [esp + 0x1c]
        R.st[0] = 1.0 - R.st[0]; // 69d887: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d88d: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d88f: call 0x945640
        edx = (((m.u8((edi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69d894: movsx edx, byte ptr [edi + 0x1a]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d898: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69d89c: movsx eax, byte ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d8a0: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69d8a4: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69d8a6: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d8aa: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d8ae: fabs
        R.st[0] = R.st[0] / R.f64(((esp + 0x24) | 0)); // 69d8b0: fdiv qword ptr [esp + 0x24]
        R.st[0] = 1.0 - R.st[0]; // 69d8b4: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d8ba: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d8bc: call 0x945640
        ecx = (((m.u8((edi + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69d8c1: movsx ecx, byte ptr [edi + 0x1c]
        edx = (((m.u8((ebp + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69d8c5: movsx edx, byte ptr [ebp + 0x1c]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d8c9: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69d8cd: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d8cf: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69d8d3: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d8d7: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d8db: fabs
        R.st[0] = R.st[0] / R.f64(((esp + 0x24) | 0)); // 69d8dd: fdiv qword ptr [esp + 0x24]
        R.st[0] = 1.0 - R.st[0]; // 69d8e1: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d8e7: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d8e9: call 0x945640
        ecx = (((m.u8((ebp + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69d8ee: movsx ecx, byte ptr [ebp + 0x1f]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d8f2: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69d8f6: movsx eax, byte ptr [edi + 0x1f]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d8fa: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69d8fe: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d900: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d904: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d908: fabs
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 69d90a: fxch st(2)
        R.st[0] = R.st[0] * 200.0; // 69d90c: fmul qword ptr [0x96a648]
        R.st[2] = R.st[2] / R.st[0]; R.fpop(); // 69d912: fdivp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 69d914: fxch st(1)
        R.st[0] = 1.0 - R.st[0]; // 69d916: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d91c: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d91e: call 0x945640
        edx = (((m.u8((edi + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69d923: movsx edx, byte ptr [edi + 0x22]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d927: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69d92b: movsx eax, byte ptr [ebp + 0x22]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d92f: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69d933: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69d935: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d939: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69d93d: fabs
        R.st[0] = R.st[0] / R.f64(((esp + 0x1c) | 0)); // 69d93f: fdiv qword ptr [esp + 0x1c]
        R.st[0] = 1.0 - R.st[0]; // 69d943: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d949: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d94b: call 0x945640
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69d950: mov dword ptr [esp + 0x14], eax
        { pc = 96; continue; }
      case 96: // 69d954
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69d954, R); }
        edi = m.s32((esi + 0x69) >>> 0); // 69d954: mov edi, dword ptr [esi + 0x69]
        ecx = (((m.u8((edi + 0x11) >>> 0)) << 24 >> 24)) | 0; // 69d957: movsx ecx, byte ptr [edi + 0x11]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69d95b: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d95f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0008333333333333334; // 69d963: fmul qword ptr [0x96d268]
        R.st[0] = R.st[0] + 1.0; // 69d969: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69d96f: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69d973: call 0x945640
        edx = (((m.u8((edi + 0x10) >>> 0)) << 24 >> 24)) | 0; // 69d978: movsx edx, byte ptr [edi + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d97c: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d980: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69d984: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d988: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0008333333333333334; // 69d98c: fmul qword ptr [0x96d268]
        R.st[0] = R.st[0] + 1.0; // 69d992: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d998: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d99a: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d99f: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 69d9a3: movsx eax, byte ptr [edi + 0x17]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d9a7: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d9ab: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d9af: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69d9b3: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69d9b9: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d9bf: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d9c1: call 0x945640
        ecx = (((m.u8((edi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 69d9c6: movsx ecx, byte ptr [edi + 0x18]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d9ca: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d9ce: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69d9d2: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d9d6: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69d9da: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69d9e0: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69d9e6: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69d9e8: call 0x945640
        edx = (((m.u8((edi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 69d9ed: movsx edx, byte ptr [edi + 0x19]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69d9f1: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d9f5: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69d9f9: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69d9fd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69da01: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69da07: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69da0d: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69da0f: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69da14: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x1b) >>> 0)) << 24 >> 24)) | 0; // 69da18: movsx eax, byte ptr [edi + 0x1b]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69da1c: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69da20: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69da24: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69da28: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69da2e: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69da34: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69da36: call 0x945640
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69da3b: mov dword ptr [esp + 0x14], eax
        eax = (eax & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 69da3f: mov ax, word ptr [ebx + 0x80]
        fa = (eax & 0xffff); fb = 0x1c52; fk = 1; // 69da46: cmp ax, 0x1c52
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 98; continue; } // 69da4a: jle 0x69da60
        { pc = 97; continue; }
      case 97: // 69da4c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69da4c, R); }
        ecx = (((m.u8((edi + 0x21) >>> 0)) << 24 >> 24)) | 0; // 69da4c: movsx ecx, byte ptr [edi + 0x21]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69da50: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69da54: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.008; // 69da58: fmul qword ptr [0x96d260]
        { pc = 101; continue; } // 69da5e: jmp 0x69da8c
      case 98: // 69da60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69da60, R); }
        fa = (eax & 0xffff); fb = 0x1676; fk = 1; // 69da60: cmp ax, 0x1676
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 100; continue; } // 69da64: jle 0x69da7a
        { pc = 99; continue; }
      case 99: // 69da66
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69da66, R); }
        edx = (((m.u8((edi + 0x21) >>> 0)) << 24 >> 24)) | 0; // 69da66: movsx edx, byte ptr [edi + 0x21]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69da6a: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69da6e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.004; // 69da72: fmul qword ptr [0x968d60]
        { pc = 101; continue; } // 69da78: jmp 0x69da8c
      case 100: // 69da7a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69da7a, R); }
        eax = (((m.u8((edi + 0x21) >>> 0)) << 24 >> 24)) | 0; // 69da7a: movsx eax, byte ptr [edi + 0x21]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69da7e: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69da82: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69da86: fmul qword ptr [0x969048]
        { pc = 101; continue; }
      case 101: // 69da8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69da8c, R); }
        R.st[0] = R.st[0] + 1.0; // 69da8c: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69da92: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69da96: call 0x945640
        ecx = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 69da9b: movsx ecx, byte ptr [esi + 0x59]
        ecx = ((ecx - 0xa) | 0) | 0; // 69da9f: sub ecx, 0xa
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69daa2: mov dword ptr [esp + 0x14], eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69daa6: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69daaa: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69daae: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69dab4: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69daba: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69dabe: call 0x945640
        edx = (((m.u8((esi + 0x58) >>> 0)) << 24 >> 24)) | 0; // 69dac3: movsx edx, byte ptr [esi + 0x58]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dac7: mov dword ptr [esp + 0x10], eax
        edx = ((edx - 0xa) | 0) | 0; // 69dacb: sub edx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dace: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69dad2: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dad6: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69dada: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69dae0: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dae6: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dae8: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69daed: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((esi + 0x5a) >>> 0)) << 24 >> 24)) | 0; // 69daf1: movsx eax, byte ptr [esi + 0x5a]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69daf5: fild dword ptr [esp + 0x10]
        eax = ((eax - 0xa) | 0) | 0; // 69daf9: sub eax, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dafc: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69db00: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69db04: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69db0a: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69db10: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69db12: call 0x945640
        ecx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 69db17: movsx ecx, byte ptr [esi + 0x5b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69db1b: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69db1f: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69db22: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69db26: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69db2a: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69db2e: fmul qword ptr [0x968ef0]
        { pc = 113; break out; } // 69db34: jmp 0x69e5a6
      case 102: // 69db39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69db39, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 69db39: test ebp, ebp
        if (fr === 0) { pc = 104; continue; } // 69db3b: je 0x69dd08
        { pc = 103; continue; }
      case 103: // 69db41
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69db41, R); }
        edx = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69db41: mov edx, dword ptr [esp + 0xb4]
        edi = m.s32((esi + 0x69) >>> 0); // 69db48: mov edi, dword ptr [esi + 0x69]
        ebp = m.s32((edx + 0x69) >>> 0); // 69db4b: mov ebp, dword ptr [edx + 0x69]
        ecx = (((m.u8((edi + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69db4e: movsx ecx, byte ptr [edi + 0xe]
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69db52: movsx eax, byte ptr [ebp + 0xe]
        eax = ((eax - ecx) | 0) | 0; // 69db56: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69db58: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69db5c: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69db60: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69db62: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69db68: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69db6e: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 69db72: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 69db78: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69db7d: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69db81: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69db85: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69db87: call 0x945640
        edx = (((m.u8((ebp + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69db8c: movsx edx, byte ptr [ebp + 0x12]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69db90: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69db94: movsx eax, byte ptr [edi + 0x12]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69db98: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69db9c: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69db9e: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dba2: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dba6: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69dba8: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69dbae: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dbb4: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dbb6: call 0x945640
        ecx = (((m.u8((ebp + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69dbbb: movsx ecx, byte ptr [ebp + 0x13]
        edx = (((m.u8((edi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69dbbf: movsx edx, byte ptr [edi + 0x13]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dbc3: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69dbc7: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dbc9: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69dbcd: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dbd1: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dbd5: fabs
        R.st[0] = R.st[0] * 0.01; // 69dbd7: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69dbdd: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dbe3: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dbe5: call 0x945640
        ecx = (((m.u8((edi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69dbea: movsx ecx, byte ptr [edi + 0x14]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dbee: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69dbf2: movsx eax, byte ptr [ebp + 0x14]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dbf6: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69dbfa: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dbfc: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc00: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dc04: fabs
        R.st[0] = R.st[0] * 0.0044444444444444444; // 69dc06: fmul qword ptr [0x96d258]
        R.st[0] = 1.0 - R.st[0]; // 69dc0c: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dc12: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dc14: call 0x945640
        edx = (((m.u8((ebp + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69dc19: movsx edx, byte ptr [ebp + 0x15]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dc1d: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69dc21: movsx eax, byte ptr [edi + 0x15]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc25: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69dc29: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69dc2b: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc2f: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dc33: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69dc35: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69dc3b: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dc41: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dc43: call 0x945640
        ecx = (((m.u8((ebp + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69dc48: movsx ecx, byte ptr [ebp + 0x1a]
        edx = (((m.u8((edi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69dc4c: movsx edx, byte ptr [edi + 0x1a]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dc50: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69dc54: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc56: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69dc5a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc5e: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dc62: fabs
        R.st[0] = R.st[0] * 0.01; // 69dc64: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69dc6a: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dc70: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dc72: call 0x945640
        ecx = (((m.u8((edi + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69dc77: movsx ecx, byte ptr [edi + 0x1c]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dc7b: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69dc7f: movsx eax, byte ptr [ebp + 0x1c]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc83: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69dc87: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dc89: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dc8d: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dc91: fabs
        R.st[0] = R.st[0] * 0.01; // 69dc93: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69dc99: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dc9f: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dca1: call 0x945640
        edx = (((m.u8((ebp + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69dca6: movsx edx, byte ptr [ebp + 0x1f]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dcaa: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69dcae: movsx eax, byte ptr [edi + 0x1f]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dcb2: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69dcb6: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69dcb8: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dcbc: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dcc0: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69dcc2: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69dcc8: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dcce: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dcd0: call 0x945640
        ecx = (((m.u8((ebp + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69dcd5: movsx ecx, byte ptr [ebp + 0x22]
        edx = (((m.u8((edi + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69dcd9: movsx edx, byte ptr [edi + 0x22]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dcdd: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69dce1: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dce3: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69dce7: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dceb: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dcef: fabs
        R.st[0] = R.st[0] * 0.004; // 69dcf1: fmul qword ptr [0x968d60]
        R.st[0] = 1.0 - R.st[0]; // 69dcf7: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dcfd: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dcff: call 0x945640
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69dd04: mov dword ptr [esp + 0x14], eax
        { pc = 104; continue; }
      case 104: // 69dd08
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69dd08, R); }
        edi = m.s32((esi + 0x69) >>> 0); // 69dd08: mov edi, dword ptr [esi + 0x69]
        eax = (((m.u8((edi + 0x11) >>> 0)) << 24 >> 24)) | 0; // 69dd0b: movsx eax, byte ptr [edi + 0x11]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dd0f: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd13: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69dd17: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69dd1d: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69dd23: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69dd27: call 0x945640
        ecx = (((m.u8((edi + 0x10) >>> 0)) << 24 >> 24)) | 0; // 69dd2c: movsx ecx, byte ptr [edi + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dd30: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd34: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69dd38: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd3c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69dd40: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69dd46: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dd4c: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dd4e: call 0x945640
        edx = (((m.u8((edi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 69dd53: movsx edx, byte ptr [edi + 0x17]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dd57: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd5b: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69dd5f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd63: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0013333333333333333; // 69dd67: fmul qword ptr [0x96d250]
        R.st[0] = R.st[0] + 1.0; // 69dd6d: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dd73: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dd75: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dd7a: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 69dd7e: movsx eax, byte ptr [edi + 0x18]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd82: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dd86: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dd8a: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0013333333333333333; // 69dd8e: fmul qword ptr [0x96d250]
        R.st[0] = R.st[0] + 1.0; // 69dd94: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dd9a: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dd9c: call 0x945640
        ecx = (((m.u8((edi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 69dda1: movsx ecx, byte ptr [edi + 0x19]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dda5: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dda9: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69ddad: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69ddb1: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0006666666666666666; // 69ddb5: fmul qword ptr [0x968da0]
        R.st[0] = R.st[0] + 1.0; // 69ddbb: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69ddc1: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69ddc3: call 0x945640
        edx = (((m.u8((edi + 0x1b) >>> 0)) << 24 >> 24)) | 0; // 69ddc8: movsx edx, byte ptr [edi + 0x1b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69ddcc: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69ddd0: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69ddd4: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69ddd8: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0013333333333333333; // 69dddc: fmul qword ptr [0x96d250]
        R.st[0] = R.st[0] + 1.0; // 69dde2: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dde8: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69ddea: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69ddef: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x21) >>> 0)) << 24 >> 24)) | 0; // 69ddf3: movsx eax, byte ptr [edi + 0x21]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69ddf7: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69ddfb: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69ddff: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69de03: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69de09: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69de0f: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69de11: call 0x945640
        ecx = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 69de16: movsx ecx, byte ptr [esi + 0x59]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69de1a: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69de1e: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de21: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69de25: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de29: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69de2d: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69de33: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69de39: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69de3b: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69de40: mov dword ptr [esp + 0x10], eax
        edx = (((m.u8((esi + 0x58) >>> 0)) << 24 >> 24)) | 0; // 69de44: movsx edx, byte ptr [esi + 0x58]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de48: fild dword ptr [esp + 0x10]
        edx = ((edx - 0xa) | 0) | 0; // 69de4c: sub edx, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69de4f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de53: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69de57: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69de5d: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69de63: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69de65: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69de6a: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((esi + 0x5a) >>> 0)) << 24 >> 24)) | 0; // 69de6e: movsx eax, byte ptr [esi + 0x5a]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de72: fild dword ptr [esp + 0x10]
        eax = ((eax - 0xa) | 0) | 0; // 69de76: sub eax, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69de79: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de7d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69de81: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69de87: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69de8d: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69de8f: call 0x945640
        ecx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 69de94: movsx ecx, byte ptr [esi + 0x5b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69de98: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69de9c: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69de9f: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69dea3: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dea7: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69deab: fmul qword ptr [0x968ef0]
        { pc = 113; break out; } // 69deb1: jmp 0x69e5a6
      case 105: // 69deb6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69deb6, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 69deb6: test ebp, ebp
        if (fr === 0) { pc = 107; break out; } // 69deb8: je 0x69e085
        { pc = 106; break out; }
      default: throw new Error(`f_69d1b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_69d1b0_2(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 106: // 69debe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69debe, R); }
        edx = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69debe: mov edx, dword ptr [esp + 0xb4]
        edi = m.s32((esi + 0x69) >>> 0); // 69dec5: mov edi, dword ptr [esi + 0x69]
        ebp = m.s32((edx + 0x69) >>> 0); // 69dec8: mov ebp, dword ptr [edx + 0x69]
        ecx = (((m.u8((edi + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69decb: movsx ecx, byte ptr [edi + 0xe]
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69decf: movsx eax, byte ptr [ebp + 0xe]
        eax = ((eax - ecx) | 0) | 0; // 69ded3: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69ded5: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69ded9: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dedd: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69dedf: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69dee5: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69deeb: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 69deef: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 69def5: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69defa: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69defe: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69df02: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69df04: call 0x945640
        edx = (((m.u8((ebp + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69df09: movsx edx, byte ptr [ebp + 0x12]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69df0d: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69df11: movsx eax, byte ptr [edi + 0x12]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69df15: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69df19: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69df1b: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69df1f: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69df23: fabs
        R.st[0] = R.st[0] * 0.01; // 69df25: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69df2b: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69df31: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69df33: call 0x945640
        ecx = (((m.u8((ebp + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69df38: movsx ecx, byte ptr [ebp + 0x13]
        edx = (((m.u8((edi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69df3c: movsx edx, byte ptr [edi + 0x13]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69df40: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69df44: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69df46: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69df4a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69df4e: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69df52: fabs
        R.st[0] = R.st[0] * 0.01; // 69df54: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69df5a: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69df60: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69df62: call 0x945640
        ecx = (((m.u8((edi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69df67: movsx ecx, byte ptr [edi + 0x14]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69df6b: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69df6f: movsx eax, byte ptr [ebp + 0x14]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69df73: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69df77: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69df79: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69df7d: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69df81: fabs
        R.st[0] = R.st[0] * 0.0044444444444444444; // 69df83: fmul qword ptr [0x96d258]
        R.st[0] = 1.0 - R.st[0]; // 69df89: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69df8f: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69df91: call 0x945640
        edx = (((m.u8((ebp + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69df96: movsx edx, byte ptr [ebp + 0x15]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69df9a: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69df9e: movsx eax, byte ptr [edi + 0x15]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dfa2: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69dfa6: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69dfa8: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dfac: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dfb0: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69dfb2: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69dfb8: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dfbe: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dfc0: call 0x945640
        ecx = (((m.u8((ebp + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69dfc5: movsx ecx, byte ptr [ebp + 0x1a]
        edx = (((m.u8((edi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69dfc9: movsx edx, byte ptr [edi + 0x1a]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dfcd: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69dfd1: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dfd3: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69dfd7: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69dfdb: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69dfdf: fabs
        R.st[0] = R.st[0] * 0.01; // 69dfe1: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69dfe7: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69dfed: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69dfef: call 0x945640
        ecx = (((m.u8((edi + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69dff4: movsx ecx, byte ptr [edi + 0x1c]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69dff8: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69dffc: movsx eax, byte ptr [ebp + 0x1c]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e000: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69e004: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e006: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e00a: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e00e: fabs
        R.st[0] = R.st[0] * 0.01; // 69e010: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 69e016: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e01c: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e01e: call 0x945640
        edx = (((m.u8((ebp + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69e023: movsx edx, byte ptr [ebp + 0x1f]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e027: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69e02b: movsx eax, byte ptr [edi + 0x1f]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e02f: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69e033: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e035: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e039: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e03d: fabs
        R.st[0] = R.st[0] * 0.006666666666666667; // 69e03f: fmul qword ptr [0x96d1d0]
        R.st[0] = 1.0 - R.st[0]; // 69e045: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e04b: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e04d: call 0x945640
        ecx = (((m.u8((ebp + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69e052: movsx ecx, byte ptr [ebp + 0x22]
        edx = (((m.u8((edi + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69e056: movsx edx, byte ptr [edi + 0x22]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e05a: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69e05e: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e060: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e064: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e068: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e06c: fabs
        R.st[0] = R.st[0] * 0.004; // 69e06e: fmul qword ptr [0x968d60]
        R.st[0] = 1.0 - R.st[0]; // 69e074: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e07a: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e07c: call 0x945640
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69e081: mov dword ptr [esp + 0x14], eax
        { pc = 107; continue; }
      case 107: // 69e085
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e085, R); }
        edi = m.s32((esi + 0x69) >>> 0); // 69e085: mov edi, dword ptr [esi + 0x69]
        eax = (((m.u8((edi + 0x11) >>> 0)) << 24 >> 24)) | 0; // 69e088: movsx eax, byte ptr [edi + 0x11]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e08c: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e090: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69e094: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69e09a: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69e0a0: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e0a4: call 0x945640
        ecx = (((m.u8((edi + 0x10) >>> 0)) << 24 >> 24)) | 0; // 69e0a9: movsx ecx, byte ptr [edi + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e0ad: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e0b1: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e0b5: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e0b9: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69e0bd: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69e0c3: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e0c9: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e0cb: call 0x945640
        edx = (((m.u8((edi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 69e0d0: movsx edx, byte ptr [edi + 0x17]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e0d4: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e0d8: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e0dc: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e0e0: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0013333333333333333; // 69e0e4: fmul qword ptr [0x96d250]
        R.st[0] = R.st[0] + 1.0; // 69e0ea: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e0f0: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e0f2: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e0f7: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 69e0fb: movsx eax, byte ptr [edi + 0x18]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e0ff: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e103: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e107: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0013333333333333333; // 69e10b: fmul qword ptr [0x96d250]
        R.st[0] = R.st[0] + 1.0; // 69e111: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e117: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e119: call 0x945640
        ecx = (((m.u8((edi + 0x19) >>> 0)) << 24 >> 24)) | 0; // 69e11e: movsx ecx, byte ptr [edi + 0x19]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e122: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e126: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e12a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e12e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0013333333333333333; // 69e132: fmul qword ptr [0x96d250]
        R.st[0] = R.st[0] + 1.0; // 69e138: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e13e: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e140: call 0x945640
        edx = (((m.u8((edi + 0x1b) >>> 0)) << 24 >> 24)) | 0; // 69e145: movsx edx, byte ptr [edi + 0x1b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e149: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e14d: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e151: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e155: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0008333333333333334; // 69e159: fmul qword ptr [0x96d268]
        R.st[0] = R.st[0] + 1.0; // 69e15f: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e165: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e167: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e16c: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x21) >>> 0)) << 24 >> 24)) | 0; // 69e170: movsx eax, byte ptr [edi + 0x21]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e174: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e178: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e17c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.004; // 69e180: fmul qword ptr [0x968d60]
        R.st[0] = R.st[0] + 1.0; // 69e186: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e18c: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e18e: call 0x945640
        ecx = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 69e193: movsx ecx, byte ptr [esi + 0x59]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e197: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69e19b: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e19e: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e1a2: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e1a6: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02; // 69e1aa: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 1.0; // 69e1b0: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e1b6: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e1b8: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e1bd: mov dword ptr [esp + 0x10], eax
        edx = (((m.u8((esi + 0x58) >>> 0)) << 24 >> 24)) | 0; // 69e1c1: movsx edx, byte ptr [esi + 0x58]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e1c5: fild dword ptr [esp + 0x10]
        edx = ((edx - 0xa) | 0) | 0; // 69e1c9: sub edx, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e1cc: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e1d0: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02; // 69e1d4: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 1.0; // 69e1da: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e1e0: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e1e2: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e1e7: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((esi + 0x5a) >>> 0)) << 24 >> 24)) | 0; // 69e1eb: movsx eax, byte ptr [esi + 0x5a]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e1ef: fild dword ptr [esp + 0x10]
        eax = ((eax - 0xa) | 0) | 0; // 69e1f3: sub eax, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e1f6: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e1fa: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02; // 69e1fe: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 1.0; // 69e204: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e20a: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e20c: call 0x945640
        ecx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 69e211: movsx ecx, byte ptr [esi + 0x5b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e215: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69e219: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e21c: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e220: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e224: fild dword ptr [esp + 0x10]
        { pc = 112; continue; } // 69e228: jmp 0x69e5a0
      case 108: // 69e22d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e22d, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 69e22d: test ebp, ebp
        if (fr === 0) { pc = 110; continue; } // 69e22f: je 0x69e3fc
        { pc = 109; continue; }
      case 109: // 69e235
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e235, R); }
        edx = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69e235: mov edx, dword ptr [esp + 0xb4]
        edi = m.s32((esi + 0x69) >>> 0); // 69e23c: mov edi, dword ptr [esi + 0x69]
        ebp = m.s32((edx + 0x69) >>> 0); // 69e23f: mov ebp, dword ptr [edx + 0x69]
        ecx = (((m.u8((edi + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69e242: movsx ecx, byte ptr [edi + 0xe]
        eax = (((m.u8((ebp + 0xe) >>> 0)) << 24 >> 24)) | 0; // 69e246: movsx eax, byte ptr [ebp + 0xe]
        eax = ((eax - ecx) | 0) | 0; // 69e24a: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e24c: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e250: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e254: fabs
        R.st[0] = R.st[0] * 0.002; // 69e256: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e25c: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e262: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 69e266: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e26c: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e271: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e275: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e279: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e27b: call 0x945640
        edx = (((m.u8((ebp + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69e280: movsx edx, byte ptr [ebp + 0x12]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e284: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x12) >>> 0)) << 24 >> 24)) | 0; // 69e288: movsx eax, byte ptr [edi + 0x12]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e28c: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69e290: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e292: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e296: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e29a: fabs
        R.st[0] = R.st[0] * 0.002; // 69e29c: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e2a2: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e2a8: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e2aa: call 0x945640
        ecx = (((m.u8((ebp + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69e2af: movsx ecx, byte ptr [ebp + 0x13]
        edx = (((m.u8((edi + 0x13) >>> 0)) << 24 >> 24)) | 0; // 69e2b3: movsx edx, byte ptr [edi + 0x13]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e2b7: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69e2bb: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e2bd: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e2c1: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e2c5: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e2c9: fabs
        R.st[0] = R.st[0] * 0.002; // 69e2cb: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e2d1: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e2d7: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e2d9: call 0x945640
        ecx = (((m.u8((edi + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69e2de: movsx ecx, byte ptr [edi + 0x14]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e2e2: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x14) >>> 0)) << 24 >> 24)) | 0; // 69e2e6: movsx eax, byte ptr [ebp + 0x14]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e2ea: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69e2ee: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e2f0: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e2f4: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e2f8: fabs
        R.st[0] = R.st[0] * 0.002; // 69e2fa: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e300: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e306: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e308: call 0x945640
        edx = (((m.u8((ebp + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69e30d: movsx edx, byte ptr [ebp + 0x15]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e311: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x15) >>> 0)) << 24 >> 24)) | 0; // 69e315: movsx eax, byte ptr [edi + 0x15]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e319: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69e31d: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e31f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e323: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e327: fabs
        R.st[0] = R.st[0] * 0.002; // 69e329: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e32f: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e335: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e337: call 0x945640
        ecx = (((m.u8((ebp + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69e33c: movsx ecx, byte ptr [ebp + 0x1a]
        edx = (((m.u8((edi + 0x1a) >>> 0)) << 24 >> 24)) | 0; // 69e340: movsx edx, byte ptr [edi + 0x1a]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e344: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69e348: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e34a: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e34e: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e352: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e356: fabs
        R.st[0] = R.st[0] * 0.002; // 69e358: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e35e: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e364: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e366: call 0x945640
        ecx = (((m.u8((edi + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69e36b: movsx ecx, byte ptr [edi + 0x1c]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e36f: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((ebp + 0x1c) >>> 0)) << 24 >> 24)) | 0; // 69e373: movsx eax, byte ptr [ebp + 0x1c]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e377: fild dword ptr [esp + 0x10]
        eax = ((eax - ecx) | 0) | 0; // 69e37b: sub eax, ecx
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e37d: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e381: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e385: fabs
        R.st[0] = R.st[0] * 0.002; // 69e387: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e38d: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e393: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e395: call 0x945640
        edx = (((m.u8((ebp + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69e39a: movsx edx, byte ptr [ebp + 0x1f]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e39e: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((edi + 0x1f) >>> 0)) << 24 >> 24)) | 0; // 69e3a2: movsx eax, byte ptr [edi + 0x1f]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e3a6: fild dword ptr [esp + 0x10]
        edx = ((edx - eax) | 0) | 0; // 69e3aa: sub edx, eax
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e3ac: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e3b0: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e3b4: fabs
        R.st[0] = R.st[0] * 0.002; // 69e3b6: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e3bc: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e3c2: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e3c4: call 0x945640
        ecx = (((m.u8((ebp + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69e3c9: movsx ecx, byte ptr [ebp + 0x22]
        edx = (((m.u8((edi + 0x22) >>> 0)) << 24 >> 24)) | 0; // 69e3cd: movsx edx, byte ptr [edi + 0x22]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e3d1: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - edx) | 0) | 0; // 69e3d5: sub ecx, edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e3d7: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e3db: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e3df: fild dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 69e3e3: fabs
        R.st[0] = R.st[0] * 0.002; // 69e3e5: fmul qword ptr [0x969048]
        R.st[0] = 1.0 - R.st[0]; // 69e3eb: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e3f1: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e3f3: call 0x945640
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69e3f8: mov dword ptr [esp + 0x14], eax
        { pc = 110; continue; }
      case 110: // 69e3fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e3fc, R); }
        edi = m.s32((esi + 0x69) >>> 0); // 69e3fc: mov edi, dword ptr [esi + 0x69]
        eax = (((m.u8((edi + 0x17) >>> 0)) << 24 >> 24)) | 0; // 69e3ff: movsx eax, byte ptr [edi + 0x17]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e403: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e407: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69e40b: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69e411: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69e417: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e41b: call 0x945640
        ecx = (((m.u8((edi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 69e420: movsx ecx, byte ptr [edi + 0x18]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e424: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e428: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e42c: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e430: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.005; // 69e434: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 69e43a: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e440: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e442: call 0x945640
        edx = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 69e447: movsx edx, byte ptr [esi + 0x59]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e44b: mov dword ptr [esp + 0x10], eax
        edx = ((edx - 0xa) | 0) | 0; // 69e44f: sub edx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e452: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e456: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e45a: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69e45e: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69e464: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e46a: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e46c: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e471: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((esi + 0x58) >>> 0)) << 24 >> 24)) | 0; // 69e475: movsx eax, byte ptr [esi + 0x58]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e479: fild dword ptr [esp + 0x10]
        eax = ((eax - 0xa) | 0) | 0; // 69e47d: sub eax, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e480: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e484: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69e488: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69e48e: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e494: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e496: call 0x945640
        ecx = (((m.u8((esi + 0x5a) >>> 0)) << 24 >> 24)) | 0; // 69e49b: movsx ecx, byte ptr [esi + 0x5a]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e49f: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69e4a3: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e4a6: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e4aa: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e4ae: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69e4b2: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.0; // 69e4b8: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e4be: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e4c0: call 0x945640
        edx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 69e4c5: movsx edx, byte ptr [esi + 0x5b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e4c9: mov dword ptr [esp + 0x10], eax
        edx = ((edx - 0xa) | 0) | 0; // 69e4cd: sub edx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e4d0: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e4d4: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e4d8: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.002; // 69e4dc: fmul qword ptr [0x969048]
        { pc = 113; continue; } // 69e4e2: jmp 0x69e5a6
      case 111: // 69e4e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e4e7, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69e4e7: mov eax, dword ptr [esi + 0x69]
        ecx = (((m.u8((eax + 0x1e) >>> 0)) << 24 >> 24)) | 0; // 69e4ea: movsx ecx, byte ptr [eax + 0x1e]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e4ee: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e4f2: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.01; // 69e4f6: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 1.0; // 69e4fc: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69e502: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e506: call 0x945640
        edx = (((m.u8((esi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 69e50b: movsx edx, byte ptr [esi + 0x59]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e50f: mov dword ptr [esp + 0x10], eax
        edx = ((edx - 0xa) | 0) | 0; // 69e513: sub edx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e516: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e51a: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e51e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02; // 69e522: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 1.0; // 69e528: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e52e: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e530: call 0x945640
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e535: mov dword ptr [esp + 0x10], eax
        eax = (((m.u8((esi + 0x58) >>> 0)) << 24 >> 24)) | 0; // 69e539: movsx eax, byte ptr [esi + 0x58]
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e53d: fild dword ptr [esp + 0x10]
        eax = ((eax - 0xa) | 0) | 0; // 69e541: sub eax, 0xa
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e544: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e548: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02; // 69e54c: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 1.0; // 69e552: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e558: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e55a: call 0x945640
        ecx = (((m.u8((esi + 0x5a) >>> 0)) << 24 >> 24)) | 0; // 69e55f: movsx ecx, byte ptr [esi + 0x5a]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e563: mov dword ptr [esp + 0x10], eax
        ecx = ((ecx - 0xa) | 0) | 0; // 69e567: sub ecx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e56a: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, ecx); // 69e56e: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e572: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02; // 69e576: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 1.0; // 69e57c: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e582: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e584: call 0x945640
        edx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 69e589: movsx edx, byte ptr [esi + 0x5b]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e58d: mov dword ptr [esp + 0x10], eax
        edx = ((edx - 0xa) | 0) | 0; // 69e591: sub edx, 0xa
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e594: fild dword ptr [esp + 0x10]
        m.w32((esp + 0x10 /*loc98*/) >>> 0, edx); // 69e598: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((esp + 0x10) | 0) >>> 0)); // 69e59c: fild dword ptr [esp + 0x10]
        { pc = 112; continue; }
      case 112: // 69e5a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5a0, R); }
        R.st[0] = R.st[0] * 0.02; // 69e5a0: fmul qword ptr [0x968a98]
        { pc = 113; continue; }
      case 113: // 69e5a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5a6, R); }
        R.st[0] = R.st[0] + 1.0; // 69e5a6: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69e5ac: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e5ae: call 0x945640
        edi = eax; // 69e5b3: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69e5b5: mov dword ptr [esp + 0x14], edi
        { pc = 114; continue; }
      case 114: // 69e5b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5b9, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 69e5b9: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 69e5bc: test eax, eax
        if (fr === 0) { pc = 116; continue; } // 69e5be: je 0x69e5ca
        { pc = 115; continue; }
      case 115: // 69e5c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5c0, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 69e5c0: mov eax, dword ptr [eax + 0x53]
        ecx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e5c3: mov ecx, dword ptr [ebx + 0x53]
        fa = eax; fb = ecx; fk = 2; // 69e5c6: cmp eax, ecx
        if (fa === fb) { pc = 119; continue; } // 69e5c8: je 0x69e5e2
        { pc = 116; continue; }
      case 116: // 69e5ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5ca, R); }
        eax = m.s32((esi + 0x24) >>> 0); // 69e5ca: mov eax, dword ptr [esi + 0x24]
        fr = (eax & eax) | 0; fk = 10; // 69e5cd: test eax, eax
        if (fr === 0) { pc = 118; continue; } // 69e5cf: je 0x69e5db
        { pc = 117; continue; }
      case 117: // 69e5d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5d1, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 69e5d1: mov eax, dword ptr [eax + 0x53]
        ecx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e5d4: mov ecx, dword ptr [ebx + 0x53]
        fa = eax; fb = ecx; fk = 2; // 69e5d7: cmp eax, ecx
        if (fa === fb) { pc = 119; continue; } // 69e5d9: je 0x69e5e2
        { pc = 118; continue; }
      case 118: // 69e5db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5db, R); }
        eax = m.s32((esi + 0x1a) >>> 0); // 69e5db: mov eax, dword ptr [esi + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 69e5de: test eax, eax
        if (fr === 0) { pc = 120; continue; } // 69e5e0: je 0x69e5e6
        { pc = 119; continue; }
      case 119: // 69e5e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5e2, R); }
        m.w32((esp + 0x10 /*loc98*/) >>> 0, eax); // 69e5e2: mov dword ptr [esp + 0x10], eax
        { pc = 120; continue; }
      case 120: // 69e5e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5e6, R); }
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x128e; fk = 1; // 69e5e6: cmp word ptr [ebx + 0x80], 0x128e
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 139; break out; } // 69e5ef: jle 0x69e6cf
        { pc = 121; continue; }
      case 121: // 69e5f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e5f5, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e5f5: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 69e5f8: test eax, eax
        if (fr === 0) { pc = 139; break out; } // 69e5fa: je 0x69e6cf
        { pc = 122; continue; }
      case 122: // 69e600
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e600, R); }
        ecx = m.s32((esi + 0x1a) >>> 0); // 69e600: mov ecx, dword ptr [esi + 0x1a]
        fr = (ecx & ecx) | 0; fk = 10; // 69e603: test ecx, ecx
        if (fr === 0) { pc = 139; break out; } // 69e605: je 0x69e6cf
        { pc = 123; continue; }
      case 123: // 69e60b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e60b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e60b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69e60d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e60e: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e60f: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 69e614: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 69e617: test eax, eax
        if (fr === 0) { pc = 139; break out; } // 69e619: je 0x69e6cf
        { pc = 124; continue; }
      case 124: // 69e61f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e61f, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 69e61f: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 69e622: test eax, eax
        if (fr === 0) { pc = 126; continue; } // 69e624: je 0x69e634
        { pc = 125; continue; }
      case 125: // 69e626
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e626, R); }
        ecx = m.s32((eax + 0x53) >>> 0); // 69e626: mov ecx, dword ptr [eax + 0x53]
        edx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e629: mov edx, dword ptr [ebx + 0x53]
        fa = ecx; fb = edx; fk = 2; // 69e62c: cmp ecx, edx
        if (fa === fb) { pc = 139; break out; } // 69e62e: je 0x69e6cf
        { pc = 126; continue; }
      case 126: // 69e634
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e634, R); }
        edx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e634: mov edx, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 69e637: test eax, eax
        ecx = (ecx & -256) | (((m.u8((edx + 0x85 /*nation.b85*/) >>> 0)) & 0xff) << 0); // 69e639: mov cl, byte ptr [edx + 0x85]
        edx = m.s32((esi + 0x1a) >>> 0); // 69e63f: mov edx, dword ptr [esi + 0x1a]
        m.w8((esp + 0x1b /*loc8d*/) >>> 0, (ecx & 0xff)); // 69e642: mov byte ptr [esp + 0x1b], cl
        ecx = (ecx & -256) | (((m.u8((edx + 0x85) >>> 0)) & 0xff) << 0); // 69e646: mov cl, byte ptr [edx + 0x85]
        if (fr === 0) { pc = 132; continue; } // 69e64c: je 0x69e670
        { pc = 127; continue; }
      case 127: // 69e64e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e64e, R); }
        ebp = m.s32((eax + 0x53) >>> 0); // 69e64e: mov ebp, dword ptr [eax + 0x53]
        fr = (ebp & ebp) | 0; fk = 10; // 69e651: test ebp, ebp
        if (fr === 0) { pc = 130; continue; } // 69e653: je 0x69e661
        { pc = 128; continue; }
      case 128: // 69e655
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e655, R); }
        edx = (edx & -256) | (((m.u8((ebp + 0x85) >>> 0)) & 0xff) << 0); // 69e655: mov dl, byte ptr [ebp + 0x85]
        fa = (edx & 0xff); fb = (ecx & 0xff); fk = 0; // 69e65b: cmp dl, cl
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 130; continue; } // 69e65d: jle 0x69e661
        { pc = 129; continue; }
      case 129: // 69e65f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e65f, R); }
        ecx = (ecx & -256) | ((((edx & 0xff)) & 0xff) << 0); // 69e65f: mov cl, dl
        { pc = 130; continue; }
      case 130: // 69e661
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e661, R); }
        fr = (eax & eax) | 0; fk = 10; // 69e661: test eax, eax
        if (fr === 0) { pc = 132; continue; } // 69e663: je 0x69e670
        { pc = 131; continue; }
      case 131: // 69e665
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e665, R); }
        fa = m.u16((eax + 0x80) >>> 0); fb = 0x1a5e; fk = 1; // 69e665: cmp word ptr [eax + 0x80], 0x1a5e
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 139; break out; } // 69e66e: jge 0x69e6cf
        { pc = 132; continue; }
      case 132: // 69e670
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e670, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loc8d*/) >>> 0)) & 0xff) << 0); // 69e670: mov al, byte ptr [esp + 0x1b]
        fa = (ecx & 0xff); fb = (eax & 0xff); fk = 0; // 69e674: cmp cl, al
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 139; break out; } // 69e676: jge 0x69e6cf
        { pc = 133; break out; }
      default: throw new Error(`f_69d1b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_69d1b0_3(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 133: // 69e678
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e678, R); }
        ecx = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 69e678: movsx ecx, cl
        edx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 69e67b: movsx edx, al
        ecx = ((ecx - edx) | 0) | 0; // 69e67e: sub ecx, edx
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, ecx); // 69e680: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e684: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.025; // 69e688: fmul qword ptr [0x967878]
        R.st[0] = R.st[0] + 1.0; // 69e68e: fadd qword ptr [0x967890]
        R.fcom(R.st[0], 0.75); // 69e694: fcom qword ptr [0x969040]
        eax = (eax & -65536) | R.sw(); // 69e69a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 69e69c: test ah, 1
        if (fr === 0) { pc = 135; continue; } // 69e69f: je 0x69e6a9
        { pc = 134; continue; }
      case 134: // 69e6a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6a1, R); }
        R.fpop(); // 69e6a1: fstp st(0)
        R.fpush(0.75); // 69e6a3: fld dword ptr [0x96d248]
        { pc = 135; continue; }
      case 135: // 69e6a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6a9, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1a /*loc8e*/) >>> 0)) & 0xff) << 0); // 69e6a9: mov al, byte ptr [esp + 0x1a]
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 69e6ad: cmp al, 0xc
        if (fa === fb) { pc = 138; continue; } // 69e6af: je 0x69e6bc
        { pc = 136; continue; }
      case 136: // 69e6b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6b1, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 69e6b1: cmp al, 5
        if (fa === fb) { pc = 138; continue; } // 69e6b3: je 0x69e6bc
        { pc = 137; continue; }
      case 137: // 69e6b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6b5, R); }
        R.fpop(); // 69e6b5: fstp st(0)
        { pc = 71; break out; } // 69e6b7: jmp 0x69d5fc
      case 138: // 69e6bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6bc, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e6bc: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 69e6c0: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 69e6c2: call 0x945640
        edi = eax; // 69e6c7: mov edi, eax
        R.fpop(); // 69e6c9: fstp st(0)
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69e6cb: mov dword ptr [esp + 0x14], edi
        { pc = 139; continue; }
      case 139: // 69e6cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6cf, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69e6cf: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e6d0: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 69e6d5: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 69e6d8: test eax, eax
        if (fr === 0) { pc = 165; continue; } // 69e6da: je 0x69e8a6
        { pc = 140; continue; }
      case 140: // 69e6e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6e0, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e6e0: mov eax, dword ptr [ebx + 0x53]
        ecx = m.s32((esi + 0x1a) >>> 0); // 69e6e3: mov ecx, dword ptr [esi + 0x1a]
        fa = ecx; fb = eax; fk = 2; // 69e6e6: cmp ecx, eax
        if (fa !== fb) { pc = 143; continue; } // 69e6e8: jne 0x69e719
        { pc = 141; continue; }
      case 141: // 69e6ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e6ea, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e6ea: fild dword ptr [esp + 0x14]
        edi = ((edi + 0x7d0) | 0) | 0; // 69e6ee: add edi, 0x7d0
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, edi); // 69e6f4: mov dword ptr [esp + 0x1c], edi
        R.st[0] = R.st[0] * 1.2; // 69e6f8: fmul qword ptr [0x968978]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e6fe: fild dword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 69e702: fstp qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((esp + 0x24) | 0))); // 69e706: fcom qword ptr [esp + 0x24]
        eax = (eax & -65536) | R.sw(); // 69e70a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 69e70c: test ah, 0x41
        if (fr === 0) { pc = 146; continue; } // 69e70f: je 0x69e754
        { pc = 142; continue; }
      case 142: // 69e711
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e711, R); }
        R.fpop(); // 69e711: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 69e713: fld qword ptr [esp + 0x24]
        { pc = 146; continue; } // 69e717: jmp 0x69e754
      case 143: // 69e719
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e719, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e719: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69e71b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e71c: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e71d: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 69e722: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 69e725: test eax, eax
        if (fr !== 0) { pc = 145; continue; } // 69e727: jne 0x69e74a
        { pc = 144; continue; }
      case 144: // 69e729
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e729, R); }
        eax = (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) << 16 >> 16)) | 0; // 69e729: movsx eax, word ptr [ebx + 0x80]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, eax); // 69e730: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e734: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 2.5e-05; // 69e738: fmul qword ptr [0x96d240]
        R.st[0] = 0.75 - R.st[0]; // 69e73e: fsubr qword ptr [0x969040]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69e744: fimul dword ptr [esp + 0x14]
        { pc = 146; continue; } // 69e748: jmp 0x69e754
      case 145: // 69e74a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e74a, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e74a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.35; // 69e74e: fmul qword ptr [0x969510]
        { pc = 146; continue; }
      case 146: // 69e754
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e754, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 69e754: call 0x945640
        fa = m.u16((ebx + 0x80 /*club+0x80*/) >>> 0); fb = 0x186a; fk = 1; // 69e759: cmp word ptr [ebx + 0x80], 0x186a
        edi = eax; // 69e762: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69e764: mov dword ptr [esp + 0x14], edi
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 154; continue; } // 69e768: jle 0x69e7f1
        { pc = 147; continue; }
      case 147: // 69e76e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e76e, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1a /*loc8e*/) >>> 0)) & 0xff) << 0); // 69e76e: mov al, byte ptr [esp + 0x1a]
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 69e772: cmp al, 0xc
        if (fa === fb) { pc = 150; continue; } // 69e774: je 0x69e797
        { pc = 148; continue; }
      case 148: // 69e776
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e776, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 69e776: cmp al, 5
        if (fa === fb) { pc = 150; continue; } // 69e778: je 0x69e797
        { pc = 149; continue; }
      case 149: // 69e77a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e77a, R); }
        ecx = m.s32((esi + 0x69) >>> 0); // 69e77a: mov ecx, dword ptr [esi + 0x69]
        edx = (((m.u16((ecx + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e77d: movsx edx, word ptr [ecx + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, edx); // 69e781: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e785: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 2.5e-05; // 69e789: fmul qword ptr [0x96d240]
        R.st[0] = R.st[0] + 0.5; // 69e78f: fadd qword ptr [0x968968]
        { pc = 153; continue; } // 69e795: jmp 0x69e7e2
      case 150: // 69e797
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e797, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e797: mov eax, dword ptr [ebx + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e79a: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69e79c: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e79d: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e79e: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 69e7a3: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 69e7a6: test eax, eax
        if (fr === 0) { pc = 152; continue; } // 69e7a8: je 0x69e7c7
        { pc = 151; continue; }
      case 151: // 69e7aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e7aa, R); }
        ecx = m.s32((esi + 0x69) >>> 0); // 69e7aa: mov ecx, dword ptr [esi + 0x69]
        edx = (((m.u16((ecx + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e7ad: movsx edx, word ptr [ecx + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, edx); // 69e7b1: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e7b5: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 5e-05; // 69e7b9: fmul qword ptr [0x96d238]
        R.st[0] = R.st[0] + 0.5; // 69e7bf: fadd qword ptr [0x968968]
        { pc = 153; continue; } // 69e7c5: jmp 0x69e7e2
      case 152: // 69e7c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e7c7, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69e7c7: mov eax, dword ptr [esi + 0x69]
        ecx = (((m.u16((eax + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e7ca: movsx ecx, word ptr [eax + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, ecx); // 69e7ce: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e7d2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 2.5e-05; // 69e7d6: fmul qword ptr [0x96d240]
        R.st[0] = R.st[0] + 0.75; // 69e7dc: fadd qword ptr [0x969040]
        { pc = 153; continue; }
      case 153: // 69e7e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e7e2, R); }
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69e7e2: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e7e6: call 0x945640
        edi = eax; // 69e7eb: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69e7ed: mov dword ptr [esp + 0x14], edi
        { pc = 154; continue; }
      case 154: // 69e7f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e7f1, R); }
        edx = m.s32(0xae2364 /*STAFF_COUNT*/); // 69e7f1: mov edx, dword ptr [0xae2364]
        eax = m.s32((esi) >>> 0); // 69e7f7: mov eax, dword ptr [esi]
        edx = ((edx + -16) | 0) | 0; // 69e7f9: add edx, -0x10
        fa = eax; fb = edx; fk = 2; // 69e7fc: cmp eax, edx
        if (fa < fb) { pc = 194; continue; } // 69e7fe: jl 0x69ea31
        { pc = 155; continue; }
      case 155: // 69e804
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e804, R); }
        eax = m.s32((esp + 0xb4 /*arg2*/) >>> 0); // 69e804: mov eax, dword ptr [esp + 0xb4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e80b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69e80d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e80e: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e80f: call 0x5407e0
        ebp = eax; // 69e814: mov ebp, eax
        esp = ((esp + 0xc) | 0) | 0; // 69e816: add esp, 0xc
        fa = (ebp & 0xffff); fb = 0x109a; fk = 1; // 69e819: cmp bp, 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 157; continue; } // 69e81e: jge 0x69e824
        { pc = 156; continue; }
      case 156: // 69e820
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e820, R); }
        edi = 0; // 69e820: xor edi, edi
        { pc = 159; continue; } // 69e822: jmp 0x69e83c
      case 157: // 69e824
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e824, R); }
        fa = (ebp & 0xffff); fb = 0x1a5e; fk = 1; // 69e824: cmp bp, 0x1a5e
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 160; continue; } // 69e829: jge 0x69e840
        { pc = 158; continue; }
      case 158: // 69e82b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e82b, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e82b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69e82f: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e835: call 0x945640
        edi = eax; // 69e83a: mov edi, eax
        { pc = 159; continue; }
      case 159: // 69e83c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e83c, R); }
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69e83c: mov dword ptr [esp + 0x14], edi
        { pc = 160; continue; }
      case 160: // 69e840
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e840, R); }
        fa = (ebp & 0xffff); fb = 0x1c52; fk = 1; // 69e840: cmp bp, 0x1c52
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 194; continue; } // 69e845: jge 0x69ea31
        { pc = 161; continue; }
      case 161: // 69e84b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e84b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 69e84b: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7d3); // 69e84d: push 0x7d3
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 69e852: push 6
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x17); // 69e854: push 0x17
        ecx = (((esp + 0x2c) | 0)) | 0; // 69e856: lea ecx, [esp + 0x2c]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x549f70, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e85a: call 0x549f70
        ecx = m.s32((eax) >>> 0); // 69e85f: mov ecx, dword ptr [eax]
        edx = m.s32((eax + 0x4) >>> 0); // 69e861: mov edx, dword ptr [eax + 4]
        m.w32((esp + 0x24 /*loc84*/) >>> 0, ecx); // 69e864: mov dword ptr [esp + 0x24], ecx
        eax = (eax & -65536) | (((m.u16((esp + 0x26 /*loc82*/) >>> 0)) & 0xffff) << 0); // 69e868: mov ax, word ptr [esp + 0x26]
        m.w32((esp + 0x28 /*loc80*/) >>> 0, edx); // 69e86d: mov dword ptr [esp + 0x28], edx
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 69e871: mov dx, word ptr [0xae2c92]
        fa = (eax & 0xffff); fb = (edx & 0xffff); fk = 1; // 69e878: cmp ax, dx
        if (fa > fb) { pc = 164; continue; } // 69e87b: ja 0x69e897
        { pc = 162; continue; }
      case 162: // 69e87d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e87d, R); }
        if (fa < fb) { pc = 194; continue; } // 69e87d: jb 0x69ea31
        { pc = 163; continue; }
      case 163: // 69e883
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e883, R); }
        eax = 0; // 69e883: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16(0xae2c90 /*TODAY*/); fk = 1; // 69e885: cmp cx, word ptr [0xae2c90]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 69e88c: setg al
        fr = (eax & eax) | 0; fk = 10; // 69e88f: test eax, eax
        if (fr === 0) { pc = 194; continue; } // 69e891: je 0x69ea31
        { pc = 164; continue; }
      case 164: // 69e897
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e897, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e897: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69e89b: fmul qword ptr [0x969040]
        { pc = 193; continue; } // 69e8a1: jmp 0x69ea26
      case 165: // 69e8a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8a6, R); }
        ebp = (ebp & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 69e8a6: mov bp, word ptr [ebx + 0x80]
        fa = (ebp & 0xffff); fb = 0x1c52; fk = 1; // 69e8ad: cmp bp, 0x1c52
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 187; continue; } // 69e8b2: jle 0x69e9ea
        { pc = 166; continue; }
      case 166: // 69e8b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8b8, R); }
        eax = m.s32((ebx + 0x57 /*club+0x57*/) >>> 0); // 69e8b8: mov eax, dword ptr [ebx + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 69e8bb: test eax, eax
        if (fr === 0) { pc = 187; continue; } // 69e8bd: je 0x69e9ea
        { pc = 167; continue; }
      case 167: // 69e8c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8c3, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e8c3: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 69e8c6: test eax, eax
        if (fr === 0) { pc = 187; continue; } // 69e8c8: je 0x69e9ea
        { pc = 168; continue; }
      case 168: // 69e8ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8ce, R); }
        fa = m.u8((eax + 0x85 /*nation.b85*/) >>> 0); fb = 0xa; fk = 0; // 69e8ce: cmp byte ptr [eax + 0x85], 0xa
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 187; continue; } // 69e8d5: jle 0x69e9ea
        { pc = 169; continue; }
      case 169: // 69e8db
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8db, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 69e8db: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 69e8de: test eax, eax
        if (fr === 0) { pc = 171; continue; } // 69e8e0: je 0x69e8f4
        { pc = 170; continue; }
      case 170: // 69e8e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8e2, R); }
        eax = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 69e8e2: movsx eax, word ptr [eax + 0x80]
        ecx = ((((ebp & 0xffff)) << 16 >> 16)) | 0; // 69e8e9: movsx ecx, bp
        eax = ((eax - ecx) | 0) | 0; // 69e8ec: sub eax, ecx
        m.w32((esp + 0x14 /*loc94*/) >>> 0, eax); // 69e8ee: mov dword ptr [esp + 0x14], eax
        { pc = 173; continue; } // 69e8f2: jmp 0x69e90c
      case 171: // 69e8f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8f4, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69e8f4: mov eax, dword ptr [esi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 69e8f7: test eax, eax
        if (fr === 0) { pc = 71; break out; } // 69e8f9: je 0x69d5fc
        { pc = 172; continue; }
      case 172: // 69e8ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e8ff, R); }
        edx = (((m.u16((eax + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e8ff: movsx edx, word ptr [eax + 0xc]
        eax = ((((ebp & 0xffff)) << 16 >> 16)) | 0; // 69e903: movsx eax, bp
        edx = ((edx - eax) | 0) | 0; // 69e906: sub edx, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edx); // 69e908: mov dword ptr [esp + 0x14], edx
        { pc = 173; continue; }
      case 173: // 69e90c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e90c, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69e90c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.15; // 69e910: fmul qword ptr [0x968f20]
        R.ftol(); eax = R.eax; edx = R.edx; // 69e916: call 0x945640
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 69e91b: movsx ecx, ax
        edi = ((edi + ecx) | 0) | 0; // 69e91e: add edi, ecx
        fa = (ebp & 0xffff); fb = 0x203a; fk = 1; // 69e920: cmp bp, 0x203a
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69e925: mov dword ptr [esp + 0x14], edi
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 180; continue; } // 69e929: jle 0x69e978
        { pc = 174; continue; }
      case 174: // 69e92b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e92b, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69e92b: mov eax, dword ptr [esi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 69e92e: test eax, eax
        if (fr === 0) { pc = 180; continue; } // 69e930: je 0x69e978
        { pc = 175; continue; }
      case 175: // 69e932
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e932, R); }
        fa = m.u16((eax + 0xc) >>> 0); fb = 0x109a; fk = 1; // 69e932: cmp word ptr [eax + 0xc], 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 180; continue; } // 69e938: jge 0x69e978
        { pc = 176; continue; }
      case 176: // 69e93a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e93a, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e93a: mov eax, dword ptr [ebx + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e93d: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69e93f: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e940: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e941: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 69e946: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 69e949: test eax, eax
        if (fr !== 0) { pc = 71; break out; } // 69e94b: jne 0x69d5fc
        { pc = 177; continue; }
      case 177: // 69e951
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e951, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 69e951: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 69e954: test eax, eax
        if (fr === 0) { pc = 71; break out; } // 69e956: je 0x69d5fc
        { pc = 178; continue; }
      case 178: // 69e95c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e95c, R); }
        eax = m.s32((eax + 0x57) >>> 0); // 69e95c: mov eax, dword ptr [eax + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 69e95f: test eax, eax
        if (fr === 0) { pc = 71; break out; } // 69e961: je 0x69d5fc
        { pc = 179; continue; }
      case 179: // 69e967
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e967, R); }
        edx = m.s32((ebx + 0x57 /*club+0x57*/) >>> 0); // 69e967: mov edx, dword ptr [ebx + 0x57]
        eax = (eax & -65536) | (((m.u16((eax + 0x69) >>> 0)) & 0xffff) << 0); // 69e96a: mov ax, word ptr [eax + 0x69]
        fa = (eax & 0xffff); fb = m.u16((edx + 0x69) >>> 0); fk = 1; // 69e96e: cmp ax, word ptr [edx + 0x69]
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 71; break out; } // 69e972: jl 0x69d5fc
        { pc = 180; continue; }
      case 180: // 69e978
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e978, R); }
        fa = m.u8((esp + 0xb8 /*arg3*/) >>> 0); fb = 0x9; fk = 0; // 69e978: cmp byte ptr [esp + 0xb8], 9
        if (fa === fb) { pc = 194; continue; } // 69e980: je 0x69ea31
        { pc = 181; continue; }
      case 181: // 69e986
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e986, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1a /*loc8e*/) >>> 0)) & 0xff) << 0); // 69e986: mov al, byte ptr [esp + 0x1a]
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 69e98a: cmp al, 0xc
        if (fa === fb) { pc = 184; continue; } // 69e98c: je 0x69e9a9
        { pc = 182; continue; }
      case 182: // 69e98e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e98e, R); }
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 69e98e: cmp al, 5
        if (fa === fb) { pc = 184; continue; } // 69e990: je 0x69e9a9
        { pc = 183; continue; }
      case 183: // 69e992
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e992, R); }
        ecx = m.s32((esi + 0x69) >>> 0); // 69e992: mov ecx, dword ptr [esi + 0x69]
        edx = (((m.u16((ecx + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e995: movsx edx, word ptr [ecx + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, edx); // 69e999: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e99d: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 2.5e-05; // 69e9a1: fmul qword ptr [0x96d240]
        { pc = 191; continue; } // 69e9a7: jmp 0x69ea1c
      case 184: // 69e9a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e9a9, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e9a9: mov eax, dword ptr [ebx + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e9ac: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 69e9ae: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e9af: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e9b0: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 69e9b5: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 69e9b8: test eax, eax
        if (fr === 0) { pc = 186; continue; } // 69e9ba: je 0x69e9cd
        { pc = 185; continue; }
      case 185: // 69e9bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e9bc, R); }
        ecx = m.s32((esi + 0x69) >>> 0); // 69e9bc: mov ecx, dword ptr [esi + 0x69]
        edx = (((m.u16((ecx + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e9bf: movsx edx, word ptr [ecx + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, edx); // 69e9c3: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e9c7: fild dword ptr [esp + 0x1c]
        { pc = 190; continue; } // 69e9cb: jmp 0x69ea16
      case 186: // 69e9cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e9cd, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69e9cd: mov eax, dword ptr [esi + 0x69]
        ecx = (((m.u16((eax + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69e9d0: movsx ecx, word ptr [eax + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, ecx); // 69e9d4: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69e9d8: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 2.5e-05; // 69e9dc: fmul qword ptr [0x96d240]
        R.st[0] = R.st[0] + 0.75; // 69e9e2: fadd qword ptr [0x969040]
        { pc = 192; continue; } // 69e9e8: jmp 0x69ea22
      case 187: // 69e9ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e9ea, R); }
        edx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69e9ea: mov edx, dword ptr [ebx + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69e9ed: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 69e9ef: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69e9f0: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69e9f1: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 69e9f6: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 69e9f9: test eax, eax
        if (fr === 0) { pc = 194; continue; } // 69e9fb: je 0x69ea31
        { pc = 188; continue; }
      case 188: // 69e9fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69e9fd, R); }
        fa = m.u8((esp + 0xb8 /*arg3*/) >>> 0); fb = 0x9; fk = 0; // 69e9fd: cmp byte ptr [esp + 0xb8], 9
        if (fa === fb) { pc = 194; continue; } // 69ea05: je 0x69ea31
        { pc = 189; continue; }
      case 189: // 69ea07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea07, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 69ea07: mov eax, dword ptr [esi + 0x69]
        ecx = (((m.u16((eax + 0xc) >>> 0)) << 16 >> 16)) | 0; // 69ea0a: movsx ecx, word ptr [eax + 0xc]
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, ecx); // 69ea0e: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69ea12: fild dword ptr [esp + 0x1c]
        { pc = 190; continue; }
      case 190: // 69ea16
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea16, R); }
        R.st[0] = R.st[0] * 5e-05; // 69ea16: fmul qword ptr [0x96d238]
        { pc = 191; continue; }
      case 191: // 69ea1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea1c, R); }
        R.st[0] = R.st[0] + 0.5; // 69ea1c: fadd qword ptr [0x968968]
        { pc = 192; continue; }
      case 192: // 69ea22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea22, R); }
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69ea22: fimul dword ptr [esp + 0x14]
        { pc = 193; continue; }
      case 193: // 69ea26
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea26, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 69ea26: call 0x945640
        edi = eax; // 69ea2b: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69ea2d: mov dword ptr [esp + 0x14], edi
        { pc = 194; continue; }
      case 194: // 69ea31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea31, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69ea31: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 69ea34: test eax, eax
        if (fr === 0) { pc = 196; continue; } // 69ea36: je 0x69ea71
        { pc = 195; continue; }
      case 195: // 69ea38
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea38, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x77 /*nation.language*/) >>> 0)) & 0xff) << 0); // 69ea38: mov dl, byte ptr [eax + 0x77]
        ecx = m.s32(0xb74350); // 69ea3b: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 69ea41: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 69ea43: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 69ea44: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 69ea45: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c6830, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 69ea46: call 0x7c6830
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 69ea4b: movsx eax, al
        m.w32((esp + 0x1c /*loc8c*/) >>> 0, eax); // 69ea4e: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 69ea52: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.05; // 69ea56: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 0.5; // 69ea5c: fadd qword ptr [0x968968]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x14) | 0) >>> 0); // 69ea62: fimul dword ptr [esp + 0x14]
        R.ftol(); eax = R.eax; edx = R.edx; // 69ea66: call 0x945640
        edi = eax; // 69ea6b: mov edi, eax
        m.w32((esp + 0x14 /*loc94*/) >>> 0, edi); // 69ea6d: mov dword ptr [esp + 0x14], edi
        { pc = 196; continue; }
      case 196: // 69ea71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea71, R); }
        eax = m.s32((esp + 0x10 /*loc98*/) >>> 0); // 69ea71: mov eax, dword ptr [esp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 69ea75: test eax, eax
        if (fr === 0) { pc = 204; continue; } // 69ea77: je 0x69eaae
        { pc = 197; continue; }
      case 197: // 69ea79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea79, R); }
        eax = (((m.u8((eax + 0x7e) >>> 0)) << 24 >> 24)) | 0; // 69ea79: movsx eax, byte ptr [eax + 0x7e]
        fb = (false) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 69ea7d: dec eax
        if (fr === 0) { pc = 205; continue; } // 69ea7e: je 0x69eabf
        { pc = 198; continue; }
      case 198: // 69ea80
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea80, R); }
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 69ea80: dec eax
        if (fr === 0) { pc = 206; continue; } // 69ea81: je 0x69eac6
        { pc = 199; continue; }
      case 199: // 69ea83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea83, R); }
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 69ea83: dec eax
        if (fr === 0) { pc = 201; continue; } // 69ea84: je 0x69ea9c
        { pc = 200; continue; }
      case 200: // 69ea86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea86, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69ea86: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.05; // 69ea8a: fmul qword ptr [0x967888]
        R.ftol(); eax = R.eax; edx = R.edx; // 69ea90: call 0x945640
        edi = eax; // 69ea95: mov edi, eax
        { pc = 72; break out; } // 69ea97: jmp 0x69d601
      case 201: // 69ea9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ea9c, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69ea9c: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 69ea9f: test eax, eax
        if (fr === 0) { pc = 205; continue; } // 69eaa1: je 0x69eabf
        { pc = 202; continue; }
      case 202: // 69eaa3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69eaa3, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x7e /*nation.b7e*/) >>> 0)) & 0xff) << 0); // 69eaa3: mov al, byte ptr [eax + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 69eaa6: cmp al, 1
        if (fa === fb) { pc = 204; continue; } // 69eaa8: je 0x69eaae
        { pc = 203; continue; }
      case 203: // 69eaaa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69eaaa, R); }
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 69eaaa: cmp al, 2
        if (fa !== fb) { pc = 205; continue; } // 69eaac: jne 0x69eabf
        { pc = 204; continue; }
      case 204: // 69eaae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69eaae, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69eaae: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 69eab2: fmul qword ptr [0x9689e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 69eab8: call 0x945640
        edi = eax; // 69eabd: mov edi, eax
        { pc = 205; continue; }
      case 205: // 69eabf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69eabf, R); }
        eax = edi; // 69eabf: mov eax, edi
        { pc = 72; break out; } // 69eac1: jmp 0x69d601
      case 206: // 69eac6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69eac6, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 69eac6: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 69eac9: test eax, eax
        if (fr === 0) { pc = 205; continue; } // 69eacb: je 0x69eabf
        { pc = 207; continue; }
      case 207: // 69eacd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69eacd, R); }
        fa = m.u8((eax + 0x7e /*nation.b7e*/) >>> 0); fb = 0x1; fk = 0; // 69eacd: cmp byte ptr [eax + 0x7e], 1
        if (fa !== fb) { pc = 205; continue; } // 69ead1: jne 0x69eabf
        { pc = 208; continue; }
      case 208: // 69ead3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x69ead3, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 69ead3: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 69ead7: fmul qword ptr [0x969040]
        R.ftol(); eax = R.eax; edx = R.edx; // 69eadd: call 0x945640
        edi = eax; // 69eae2: mov edi, eax
        { pc = 72; break out; } // 69eae4: jmp 0x69d601
      default: throw new Error(`f_69d1b0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_69d1b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_69d1b0_0, f_69d1b0_1, f_69d1b0_2, f_69d1b0_3];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_69d1b0: blok ${pc}`);
  return R.rv;
}
f_69d1b0.shared = true;
