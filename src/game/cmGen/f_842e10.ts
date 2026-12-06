// 0x842e10 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 139 blokke i 2 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4d0c60=5c, 4d1600=6tc, 4d42d0=3tc, 53ca90=1, 5407e0=0, 5444a0=2, 5968d0=2tc, 598800=5tc, 5a0590=1tc, 5fd210=1c, 5fea50=2c, 600a50=5, 62ed70=1tc, 7f7490=2tc, 840d80=6tc, 8423f0=2tc, 843e10=4tc, 846920=6tcf, 84af00=8c, 84b180=3c, 84b6f0=4c, 85e410=0t, 864550=6cf, 8c7560=3tc, 8ce990=4tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, PC_HOOK, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 5, thisEcx: false, calleeClean: false };
const CV2 = { n: 1, thisEcx: false, calleeClean: false };
const CV3 = { n: 1, thisEcx: false, calleeClean: true };
const CV4 = { n: 2, thisEcx: true, calleeClean: true };
const CV5 = { n: 2, thisEcx: false, calleeClean: true };
const CV6 = { n: 3, thisEcx: false, calleeClean: true };
const CV7 = { n: 4, thisEcx: true, calleeClean: true };
const CV8 = { n: 1, thisEcx: true, calleeClean: true };
const CV9 = { n: 5, thisEcx: true, calleeClean: true };
const CV10 = { n: 4, thisEcx: false, calleeClean: true };
const CV11 = { n: 2, thisEcx: false, calleeClean: false };
const CV12 = { n: 0, thisEcx: false, calleeClean: false };
const CV13 = { n: 3, thisEcx: true, calleeClean: true };
const CV14 = { n: 6, thisEcx: true, calleeClean: true };
const CV15 = { n: 5, thisEcx: false, calleeClean: true };
const CV16 = { n: 8, thisEcx: false, calleeClean: true };
const CV17 = { n: 6, thisEcx: true, calleeClean: true, float: true };
const CV18 = { n: 6, thisEcx: false, calleeClean: true, float: true };
const IX = new Map<number, number>([[0x842e10, 0], [0x842e68, 1], [0x842e82, 2], [0x842e9b, 3], [0x842eb5, 4], [0x842ebd, 5], [0x842ede, 6], [0x842ee1, 7], [0x842eff, 8], [0x842f20, 9], [0x842f3c, 10], [0x842f44, 11], [0x842f4e, 12], [0x842f58, 13], [0x842f5f, 14], [0x842f69, 15], [0x842f71, 16], [0x842f79, 17], [0x842f96, 18], [0x842fa0, 19], [0x842fb5, 20], [0x842fcd, 21], [0x842fcf, 22], [0x842fe1, 23], [0x842ffa, 24], [0x84300e, 25], [0x843023, 26], [0x843027, 27], [0x84304d, 28], [0x84305d, 29], [0x843063, 30], [0x843076, 31], [0x84307f, 32], [0x843089, 33], [0x843096, 34], [0x8430aa, 35], [0x8430d2, 36], [0x8430d6, 37], [0x8430e1, 38], [0x8430fd, 39], [0x843109, 40], [0x843124, 41], [0x84313e, 42], [0x843153, 43], [0x84315d, 44], [0x843166, 45], [0x843185, 46], [0x84318b, 47], [0x8431a1, 48], [0x8431ae, 49], [0x8431bf, 50], [0x8431c3, 51], [0x8431cb, 52], [0x8431dc, 53], [0x8431e3, 54], [0x8431e8, 55], [0x8431f7, 56], [0x843231, 57], [0x843252, 58], [0x84325b, 59], [0x84325f, 60], [0x843267, 61], [0x84327f, 62], [0x843287, 63], [0x8432bc, 64], [0x8432c6, 65], [0x8432c8, 66], [0x8432d4, 67], [0x8432dc, 68], [0x8432e8, 69], [0x843305, 70], [0x843340, 71], [0x84335a, 72], [0x84335e, 73], [0x843373, 74], [0x84338e, 75], [0x8433ad, 76], [0x8433d6, 77], [0x8433e0, 78], [0x8433ef, 79], [0x8433f9, 80], [0x843406, 81], [0x843412, 82], [0x84342e, 83], [0x843432, 84], [0x843436, 85], [0x84344a, 86], [0x843454, 87], [0x843465, 88], [0x84347b, 89], [0x8434ab, 90], [0x8434bd, 91], [0x8434d2, 92], [0x8434e7, 93], [0x8434fe, 94], [0x843513, 95], [0x84351a, 96], [0x84351c, 97], [0x843524, 98], [0x84353d, 99], [0x84355a, 100], [0x84357d, 101], [0x84357f, 102], [0x843587, 103], [0x84358f, 104], [0x843593, 105], [0x843595, 106], [0x84359d, 107], [0x8435a5, 108], [0x8435cc, 109], [0x8435d9, 110], [0x8435de, 111], [0x843607, 112], [0x843611, 113], [0x843620, 114], [0x84362a, 115], [0x843637, 116], [0x843643, 117], [0x843664, 118], [0x84366e, 119], [0x84367d, 120], [0x843689, 121], [0x843692, 122], [0x843694, 123], [0x8436c3, 124], [0x8436cc, 125], [0x8436cf, 126], [0x8436e4, 127], [0x8436e6, 128], [0x843701, 129], [0x84370c, 130], [0x84374b, 131], [0x843753, 132], [0x84376b, 133], [0x84377e, 134], [0x843786, 135], [0x8437c7, 136], [0x8437d4, 137], [0x8437e1, 138]]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);

function f_842e10_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 842e10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842e10, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 842e10: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9624f8); // 842e12: push 0x9624f8
        eax = 0; // 842e17: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842e1d: push eax
        /* fs */ // 842e1e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x98) | 0) | 0; // 842e25: sub esp, 0x98
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842e2b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842e2c: push ebp
        ebp = ecx; // 842e2d: mov ebp, ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842e2f: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842e30: push edi
        ecx = (((esp + 0x58) | 0)) | 0; // 842e31: lea ecx, [esp + 0x58]
        m.w32((esp + 0x1c /*loc98*/) >>> 0, ebp); // 842e35: mov dword ptr [esp + 0x1c], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85e410, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842e39: call 0x85e410
        edi = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 842e3e: mov edi, dword ptr [esp + 0xbc]
        esi = 0; // 842e45: xor esi, esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842e47: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842e48: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 842e49: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842e4b: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842e4c: push edi
        m.w32((esp + 0xc4 /*loc4*/) >>> 0, esi); // 842e4d: mov dword ptr [esp + 0xc4], esi
        m.w32((esp + 0x54 /*loc74*/) >>> 0, esi); // 842e54: mov dword ptr [esp + 0x54], esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842e58: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 842e5d: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 842e60: test eax, eax
        if (fr !== 0) { pc = 127; break out; } // 842e62: jne 0x8436e4
        { pc = 1; continue; }
      case 1: // 842e68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842e68, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842e68: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 842e69: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 842e6a: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 842e6c: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842e6e: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842e6f: call 0x600a50
        ebx = m.s32((esp + 0xcc /*arg0*/) >>> 0); // 842e74: mov ebx, dword ptr [esp + 0xcc]
        esp = ((esp + 0x14) | 0) | 0; // 842e7b: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 842e7e: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 842e80: je 0x842eff
        { pc = 2; continue; }
      case 2: // 842e82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842e82, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842e82: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842e83: call 0x53ca90
        ecx = m.s32(0xb63c98); // 842e88: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 842e8e: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842e91: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd210, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842e92: call 0x5fd210
        fr = (eax & eax) | 0; fk = 10; // 842e97: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 842e99: je 0x842eff
        { pc = 3; continue; }
      case 3: // 842e9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842e9b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842e9b: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842e9c: call 0x53ca90
        ecx = m.s32(0xb74448); // 842ea1: mov ecx, dword ptr [0xb74448]
        esp = ((esp + 0x4) | 0) | 0; // 842ea7: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842eaa: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842eab: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7f7490, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842eac: call 0x7f7490
        fr = (eax & eax) | 0; fk = 10; // 842eb1: test eax, eax
        if (fr === 0) { pc = 5; continue; } // 842eb3: je 0x842ebd
        { pc = 4; continue; }
      case 4: // 842eb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842eb5, R); }
        m.w32((esp + 0x40 /*loc74*/) >>> 0, 0x1); // 842eb5: mov dword ptr [esp + 0x40], 1
        { pc = 5; continue; }
      case 5: // 842ebd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842ebd, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842ebd: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842ebe: call 0x53ca90
        ecx = m.s32(0xb63c98); // 842ec3: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 842ec9: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842ecc: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 842ecd: push 4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fea50, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842ecf: call 0x5fea50
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 842ed4: movsx eax, al
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 842ed7: dec eax
        if (fr === 0) { pc = 127; break out; } // 842ed8: je 0x8436e4
        { pc = 6; continue; }
      case 6: // 842ede
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842ede, R); }
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 842ede: dec eax
        if (fr !== 0) { pc = 8; continue; } // 842edf: jne 0x842eff
        { pc = 7; continue; }
      case 7: // 842ee1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842ee1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842ee1: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842ee2: call 0x53ca90
        ecx = m.s32(0xb74448); // 842ee7: mov ecx, dword ptr [0xb74448]
        esp = ((esp + 0x4) | 0) | 0; // 842eed: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842ef0: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842ef1: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7f7490, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842ef2: call 0x7f7490
        fr = (eax & eax) | 0; fk = 10; // 842ef7: test eax, eax
        if (fr === 0) { pc = 127; break out; } // 842ef9: je 0x8436e4
        { pc = 8; continue; }
      case 8: // 842eff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842eff, R); }
        eax = m.s32((edi) >>> 0); // 842eff: mov eax, dword ptr [edi]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 842f01: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842f07: push ebx
        esi = (((eax + eax * 8) | 0)) | 0; // 842f08: lea esi, [eax + eax*8]
        eax = m.s32((ebp + 0xdc) >>> 0); // 842f0b: mov eax, dword ptr [ebp + 0xdc]
        esi = ((esi + eax) | 0) | 0; // 842f11: add esi, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842f13: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 842f18: test eax, eax
        m.w32((esp + 0x50 /*loc64*/) >>> 0, eax); // 842f1a: mov dword ptr [esp + 0x50], eax
        if (fr === 0) { pc = 10; continue; } // 842f1e: je 0x842f3c
        { pc = 9; continue; }
      case 9: // 842f20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f20, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 842f20: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 842f23: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 842f29: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 842f2c: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 842f2f: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 842f31: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 842f33: lea eax, [edx + ecx*4]
        m.w32((esp + 0x10 /*loca4*/) >>> 0, eax); // 842f36: mov dword ptr [esp + 0x10], eax
        { pc = 11; continue; } // 842f3a: jmp 0x842f44
      case 10: // 842f3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f3c, R); }
        m.w32((esp + 0x10 /*loca4*/) >>> 0, 0x0); // 842f3c: mov dword ptr [esp + 0x10], 0
        { pc = 11; continue; }
      case 11: // 842f44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f44, R); }
        fa = m.u8((esi + 0x4) >>> 0); fb = 0x1; fk = 0; // 842f44: cmp byte ptr [esi + 4], 1
        if (fa !== fb) { pc = 127; break out; } // 842f48: jne 0x8436e4
        { pc = 12; continue; }
      case 12: // 842f4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f4e, R); }
        fa = m.u8((esi + 0x8) >>> 0); fb = 0x64; fk = 0; // 842f4e: cmp byte ptr [esi + 8], 0x64
        if (fa >= fb) { pc = 127; break out; } // 842f52: jae 0x8436e4
        { pc = 13; continue; }
      case 13: // 842f58
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f58, R); }
        eax = m.s32((ebp) >>> 0); // 842f58: mov eax, dword ptr [ebp]
        fr = (eax & eax) | 0; fk = 10; // 842f5b: test eax, eax
        if (fr === 0) { pc = 19; continue; } // 842f5d: je 0x842fa0
        { pc = 14; continue; }
      case 14: // 842f5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f5f, R); }
        ecx = m.s32((ebx) >>> 0); // 842f5f: mov ecx, dword ptr [ebx]
        fr = (edi & edi) | 0; fk = 10; // 842f61: test edi, edi
        m.w32((esp + 0x38 /*loc7c*/) >>> 0, ecx); // 842f63: mov dword ptr [esp + 0x38], ecx
        if (fr === 0) { pc = 16; continue; } // 842f67: je 0x842f71
        { pc = 15; continue; }
      case 15: // 842f69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f69, R); }
        edx = m.s32((edi) >>> 0); // 842f69: mov edx, dword ptr [edi]
        m.w32((esp + 0x3c /*loc78*/) >>> 0, edx); // 842f6b: mov dword ptr [esp + 0x3c], edx
        { pc = 17; continue; } // 842f6f: jmp 0x842f79
      case 16: // 842f71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f71, R); }
        m.w32((esp + 0x3c /*loc78*/) >>> 0, -1); // 842f71: mov dword ptr [esp + 0x3c], 0xffffffff
        { pc = 17; continue; }
      case 17: // 842f79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f79, R); }
        ecx = m.s32((ebp + 0x10) >>> 0); // 842f79: mov ecx, dword ptr [ebp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 842f7c: push 0x757ea0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 842f81: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 842f83: push ecx
        edx = (((esp + 0x44) | 0)) | 0; // 842f84: lea edx, [esp + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842f88: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 842f89: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842f8a: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 842f8f: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 842f92: test eax, eax
        if (fr === 0) { pc = 19; continue; } // 842f94: je 0x842fa0
        { pc = 18; continue; }
      case 18: // 842f96
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842f96, R); }
        eax = 0x1; // 842f96: mov eax, 1
        { pc = 128; break out; } // 842f9b: jmp 0x8436e6
      case 19: // 842fa0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842fa0, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 842fa0: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842fa6: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842fa7: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 842fac: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 842fae: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 21; continue; } // 842fb3: je 0x842fcd
        { pc = 20; continue; }
      case 20: // 842fb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842fb5, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 842fb5: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 842fb8: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 842fbe: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 842fc1: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 842fc4: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 842fc6: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 842fc8: lea eax, [edx + ecx*4]
        { pc = 22; continue; } // 842fcb: jmp 0x842fcf
      case 21: // 842fcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842fcd, R); }
        eax = 0; // 842fcd: xor eax, eax
        { pc = 22; continue; }
      case 22: // 842fcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842fcf, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842fcf: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 842fd0: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842fd1: push ebx
        ecx = ebp; // 842fd2: mov ecx, ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84b180, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842fd4: call 0x84b180
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 842fd9: test al, al
        if (fr === 0) { pc = 127; break out; } // 842fdb: je 0x8436e4
        { pc = 23; continue; }
      case 23: // 842fe1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842fe1, R); }
        ecx = m.s32(0xde1f54); // 842fe1: mov ecx, dword ptr [0xde1f54]
        ebp = 0; // 842fe7: xor ebp, ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842fe9: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 842fea: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 842feb: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 842fec: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8ce990, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 842fed: call 0x8ce990
        fr = (eax & eax) | 0; fk = 10; // 842ff2: test eax, eax
        if (fr === 0) { pc = 127; break out; } // 842ff4: je 0x8436e4
        { pc = 24; continue; }
      case 24: // 842ffa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x842ffa, R); }
        ecx = m.s32(0xae2a38); // 842ffa: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 843000: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843001: call 0x5a0590
        fa = eax; fb = ebp; fk = 2; // 843006: cmp eax, ebp
        if (fa === fb) { pc = 127; break out; } // 843008: je 0x8436e4
        { pc = 25; continue; }
      case 25: // 84300e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84300e, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84300e: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84300f: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843011: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843012: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843013: push ebp
        ecx = eax; // 843014: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x598800, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843016: call 0x598800
        fa = eax; fb = ebp; fk = 2; // 84301b: cmp eax, ebp
        m.w32((esp + 0x44 /*loc70*/) >>> 0, eax); // 84301d: mov dword ptr [esp + 0x44], eax
        if (fa >= fb) { pc = 27; continue; } // 843021: jge 0x843027
        { pc = 26; continue; }
      case 26: // 843023
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843023, R); }
        m.w32((esp + 0x44 /*loc70*/) >>> 0, ebp); // 843023: mov dword ptr [esp + 0x44], ebp
        { pc = 27; continue; }
      case 27: // 843027
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843027, R); }
        eax = (((m.u16((edi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 843027: movsx eax, word ptr [edi + 0x80]
        m.w32((esp + 0x30 /*loc84*/) >>> 0, eax); // 84302e: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((esp + 0x30) | 0) >>> 0)); // 843032: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.0008; // 843036: fmul qword ptr [0x96a618]
        R.m.wf64(((esp + 0x38) | 0) >>> 0, R.st[0]); // 84303c: fst qword ptr [esp + 0x38]
        R.fcom(R.st[0], 1.0); R.fpop(); // 843040: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 843046: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 843048: test ah, 0x41
        if (fr === 0) { pc = 29; continue; } // 84304b: je 0x84305d
        { pc = 28; continue; }
      case 28: // 84304d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84304d, R); }
        m.w32((esp + 0x38 /*loc7c*/) >>> 0, 0x0); // 84304d: mov dword ptr [esp + 0x38], 0
        m.w32((esp + 0x3c /*loc78*/) >>> 0, 0x3ff00000); // 843055: mov dword ptr [esp + 0x3c], 0x3ff00000
        { pc = 29; continue; }
      case 29: // 84305d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84305d, R); }
        esi = m.s32((esi) >>> 0); // 84305d: mov esi, dword ptr [esi]
        m.w32((esp + 0x30 /*loc84*/) >>> 0, ebp); // 84305f: mov dword ptr [esp + 0x30], ebp
        { pc = 30; continue; }
      case 30: // 843063
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843063, R); }
        { const h = PC_HOOK[0x843063]; if (h) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); const np = h(R); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; fr = RAWF(R); fk = 20; if (np) { pc = IX.get(np) ?? -2; if (CH[pc] === 0) continue; break out; } } }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843063: mov al, byte ptr [esi + 0x24]
        m.w32((esp + 0x34 /*loc80*/) >>> 0, -1); // 843066: mov dword ptr [esp + 0x34], 0xffffffff
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 84306e: test al, 1
        if (fr !== 0) { pc = 126; break out; } // 843070: jne 0x8436cf
        { pc = 31; continue; }
      case 31: // 843076
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843076, R); }
        fa = m.u8((esi) >>> 0); fb = 0xb; fk = 0; // 843076: cmp byte ptr [esi], 0xb
        if (fa !== fb) { pc = 126; break out; } // 843079: jne 0x8436cf
        { pc = 32; continue; }
      case 32: // 84307f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84307f, R); }
        fa = m.s32((esi + 0x17) >>> 0); fb = -1; fk = 2; // 84307f: cmp dword ptr [esi + 0x17], -1
        if (fa !== fb) { pc = 126; break out; } // 843083: jne 0x8436cf
        { pc = 33; continue; }
      case 33: // 843089
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843089, R); }
        eax = (eax & -65536) | (((m.u16((esi + 0x1) >>> 0)) & 0xffff) << 0); // 843089: mov ax, word ptr [esi + 1]
        fr = ((eax & 0xffff) & (eax & 0xffff)) & 0xffff; fk = 9; // 84308d: test ax, ax
        if (fr === 0) { pc = 126; break out; } // 843090: je 0x8436cf
        { pc = 34; continue; }
      case 34: // 843096
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843096, R); }
        edi = m.s32((esp + 0xc0 /*arg2*/) >>> 0); // 843096: mov edi, dword ptr [esp + 0xc0]
        ecx = eax; // 84309d: mov ecx, eax
        ecx = (ecx & edi) | 0; // 84309f: and ecx, edi
        fa = (ecx & 0xffff); fb = (eax & 0xffff); fk = 1; // 8430a1: cmp cx, ax
        if (fa !== fb) { pc = 126; break out; } // 8430a4: jne 0x8436cf
        { pc = 35; continue; }
      case 35: // 8430aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8430aa, R); }
        ebx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 8430aa: mov ebx, dword ptr [esp + 0xbc]
        edi = m.s32((esp + 0x50 /*loc64*/) >>> 0); // 8430b1: mov edi, dword ptr [esp + 0x50]
        ecx = m.s32((esp + 0x1c /*loc98*/) >>> 0); // 8430b5: mov ecx, dword ptr [esp + 0x1c]
        edx = (((esp + 0x54) | 0)) | 0; // 8430b9: lea edx, [esp + 0x54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8430bd: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8430be: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8430bf: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8430c0: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84b6f0, CV10); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8430c1: call 0x84b6f0
        fr = (edi & edi) | 0; fk = 10; // 8430c6: test edi, edi
        m.w32((esp + 0x2c /*loc88*/) >>> 0, eax); // 8430c8: mov dword ptr [esp + 0x2c], eax
        if (fr === 0) { pc = 43; continue; } // 8430cc: je 0x843153
        { pc = 36; continue; }
      case 36: // 8430d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8430d2, R); }
        fr = (eax & eax) | 0; fk = 10; // 8430d2: test eax, eax
        if (fr !== 0) { pc = 43; continue; } // 8430d4: jne 0x843153
        { pc = 37; continue; }
      case 37: // 8430d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8430d6, R); }
        fa = m.u16((ebx + 0x80) >>> 0); fb = 0x1b58; fk = 1; // 8430d6: cmp word ptr [ebx + 0x80], 0x1b58
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 43; continue; } // 8430df: jge 0x843153
        { pc = 38; continue; }
      case 38: // 8430e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8430e1, R); }
        R.fpush(R.m.s32(((esi + 0x7) | 0) >>> 0)); // 8430e1: fild dword ptr [esi + 7]
        eax = m.s32((esp + 0xb8 /*arg0*/) >>> 0); // 8430e4: mov eax, dword ptr [esp + 0xb8]
        R.st[0] = R.st[0] * 1.3; // 8430eb: fmul qword ptr [0x968de8]
        R.fpush(R.m.s32(((eax + 0x52) | 0) >>> 0)); // 8430f1: fild dword ptr [eax + 0x52]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8430f4: fcompp
        eax = (eax & -65536) | R.sw(); // 8430f6: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8430f8: test ah, 0x41
        if (fr !== 0) { pc = 43; continue; } // 8430fb: jne 0x843153
        { pc = 39; continue; }
      case 39: // 8430fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8430fd, R); }
        eax = m.s32((esp + 0x10 /*loca4*/) >>> 0); // 8430fd: mov eax, dword ptr [esp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 843101: test eax, eax
        if (fr === 0) { pc = 126; break out; } // 843103: je 0x8436cf
        { pc = 40; continue; }
      case 40: // 843109
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843109, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843109: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84310b: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84310d: push 1
        ecx = eax; // 84310f: mov ecx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843111: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 843113: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843114: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 843119: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 84311c: test eax, eax
        if (fr === 0) { pc = 126; break out; } // 84311e: je 0x8436cf
        { pc = 41; continue; }
      case 41: // 843124
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843124, R); }
        edx = m.s32((esp + 0xb8 /*arg0*/) >>> 0); // 843124: mov edx, dword ptr [esp + 0xb8]
        ecx = m.s32((esi + 0x7) >>> 0); // 84312b: mov ecx, dword ptr [esi + 7]
        eax = m.s32((edx + 0x52) >>> 0); // 84312e: mov eax, dword ptr [edx + 0x52]
        eax = ((eax - 0x16e360) | 0) | 0; // 843131: sub eax, 0x16e360
        fa = eax; fb = ecx; fk = 2; // 843136: cmp eax, ecx
        if (fa >= fb) { pc = 126; break out; } // 843138: jge 0x8436cf
        { pc = 42; continue; }
      case 42: // 84313e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84313e, R); }
        ecx = edx; // 84313e: mov ecx, edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843140: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 843142: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5444a0, CV11); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843143: call 0x5444a0
        esp = ((esp + 0x8) | 0) | 0; // 843148: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 84314b: test eax, eax
        if (fr === 0) { pc = 126; break out; } // 84314d: je 0x8436cf
        { pc = 43; continue; }
      case 43: // 843153
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843153, R); }
        eax = m.s32((esi + 0xf) >>> 0); // 843153: mov eax, dword ptr [esi + 0xf]
        ecx = m.s32((esi + 0x13) >>> 0); // 843156: mov ecx, dword ptr [esi + 0x13]
        fa = eax; fb = ecx; fk = 2; // 843159: cmp eax, ecx
        if (fa !== fb) { pc = 45; continue; } // 84315b: jne 0x843166
        { pc = 44; continue; }
      case 44: // 84315d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84315d, R); }
        fa = eax; fb = -1; fk = 2; // 84315d: cmp eax, -1
        if (fa !== fb) { pc = 126; break out; } // 843160: jne 0x8436cf
        { pc = 45; continue; }
      case 45: // 843166
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843166, R); }
        eax = m.s32((esi + 0x1b) >>> 0); // 843166: mov eax, dword ptr [esi + 0x1b]
        edx = m.s32((esi + 0x1f) >>> 0); // 843169: mov edx, dword ptr [esi + 0x1f]
        m.w32((esp + 0x48 /*loc6c*/) >>> 0, eax); // 84316c: mov dword ptr [esp + 0x48], eax
        ecx = (ecx & -65536) | (((m.u16((esp + 0x4a /*loc6a*/) >>> 0)) & 0xffff) << 0); // 843170: mov cx, word ptr [esp + 0x4a]
        m.w32((esp + 0x4c /*loc68*/) >>> 0, edx); // 843175: mov dword ptr [esp + 0x4c], edx
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 843179: mov dx, word ptr [0xae2c92]
        fa = (ecx & 0xffff); fb = (edx & 0xffff); fk = 1; // 843180: cmp cx, dx
        if (fa < fb) { pc = 48; continue; } // 843183: jb 0x8431a1
        { pc = 46; continue; }
      case 46: // 843185
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843185, R); }
        if (CC(7, fk, fa, fb, fr)) { pc = 126; break out; } // 843185: ja 0x8436cf
        { pc = 47; continue; }
      case 47: // 84318b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84318b, R); }
        ecx = 0; // 84318b: xor ecx, ecx
        fa = (eax & 0xffff); fb = m.u16(0xae2c90 /*TODAY*/); fk = 1; // 84318d: cmp ax, word ptr [0xae2c90]
        ecx = (ecx & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 843194: setl cl
        eax = ecx; // 843197: mov eax, ecx
        fr = (eax & eax) | 0; fk = 10; // 843199: test eax, eax
        if (fr === 0) { pc = 126; break out; } // 84319b: je 0x8436cf
        { pc = 48; continue; }
      case 48: // 8431a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431a1, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 8431a1: mov al, byte ptr [esi + 0x24]
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 8431a4: and al, 0x1e
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 8431a6: cmp al, 0xa
        if (fa !== fb) { pc = 57; continue; } // 8431a8: jne 0x843231
        { pc = 49; continue; }
      case 49: // 8431ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431ae, R); }
        edx = m.s32((esp + 0xb8 /*arg0*/) >>> 0); // 8431ae: mov edx, dword ptr [esp + 0xb8]
        fa = m.u8((edx + 0x18) >>> 0); fb = 0x18; fk = 0; // 8431b5: cmp byte ptr [edx + 0x18], 0x18
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 126; break out; } // 8431b9: jg 0x8436cf
        { pc = 50; continue; }
      case 50: // 8431bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431bf, R); }
        fa = (eax & 0xff); fb = (eax & 0xff); fk = 0; // 8431bf: cmp al, al
        if (fa !== fb) { pc = 57; continue; } // 8431c1: jne 0x843231
        { pc = 51; continue; }
      case 51: // 8431c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431c3, R); }
        eax = m.s32((esp + 0x40 /*loc74*/) >>> 0); // 8431c3: mov eax, dword ptr [esp + 0x40]
        fr = (eax & eax) | 0; fk = 10; // 8431c7: test eax, eax
        if (fr !== 0) { pc = 57; continue; } // 8431c9: jne 0x843231
        { pc = 52; continue; }
      case 52: // 8431cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431cb, R); }
        eax = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 8431cb: mov eax, dword ptr [esp + 0xbc]
        ecx = m.s32((eax + 0x53) >>> 0); // 8431d2: mov ecx, dword ptr [eax + 0x53]
        eax = m.s32((edx + 0x1a) >>> 0); // 8431d5: mov eax, dword ptr [edx + 0x1a]
        fa = ecx; fb = eax; fk = 2; // 8431d8: cmp ecx, eax
        if (fa === fb) { pc = 57; continue; } // 8431da: je 0x843231
        { pc = 53; continue; }
      case 53: // 8431dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431dc, R); }
        eax = m.s32((edx + 0x39) >>> 0); // 8431dc: mov eax, dword ptr [edx + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 8431df: test eax, eax
        if (fr === 0) { pc = 55; continue; } // 8431e1: je 0x8431e8
        { pc = 54; continue; }
      case 54: // 8431e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431e3, R); }
        fa = m.s32((eax + 0x53) >>> 0); fb = ecx; fk = 2; // 8431e3: cmp dword ptr [eax + 0x53], ecx
        if (fa === fb) { pc = 57; continue; } // 8431e6: je 0x843231
        { pc = 55; continue; }
      case 55: // 8431e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431e8, R); }
        ecx = m.s32((edx + 0x61) >>> 0); // 8431e8: mov ecx, dword ptr [edx + 0x61]
        fa = m.u16((ecx + 0xb) >>> 0); fb = 0x3e8; fk = 1; // 8431eb: cmp word ptr [ecx + 0xb], 0x3e8
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 126; break out; } // 8431f1: jl 0x8436cf
        { pc = 56; continue; }
      case 56: // 8431f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8431f7, R); }
        edx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 8431f7: mov edx, dword ptr [esp + 0xbc]
        ecx = m.s32((esp + 0xb8 /*arg0*/) >>> 0); // 8431fe: mov ecx, dword ptr [esp + 0xb8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843205: push 0
        eax = m.s32((edx + 0xcf) >>> 0); // 843207: mov eax, dword ptr [edx + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84320d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84320e: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84320f: call 0x5407e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7d0); // 843214: push 0x7d0
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 843219: movsx edi, ax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 84321c: call 0x90cfc0
        eax = ((eax + 0x3e8) | 0) | 0; // 843221: add eax, 0x3e8
        esp = ((esp + 0x10) | 0) | 0; // 843226: add esp, 0x10
        fa = edi; fb = eax; fk = 2; // 843229: cmp edi, eax
        if (fa < fb) { pc = 126; break out; } // 84322b: jl 0x8436cf
        { pc = 57; continue; }
      case 57: // 843231
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843231, R); }
        edx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 843231: mov edx, dword ptr [esp + 0xbc]
        eax = m.s32((esp + 0xb8 /*arg0*/) >>> 0); // 843238: mov eax, dword ptr [esp + 0xb8]
        ecx = m.s32(0xde1f54); // 84323f: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 843245: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 843247: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843248: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7560, CV13); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843249: call 0x8c7560
        fr = (eax & eax) | 0; fk = 10; // 84324e: test eax, eax
        if (fr === 0) { pc = 61; continue; } // 843250: je 0x843267
        { pc = 58; continue; }
      case 58: // 843252
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843252, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843252: mov al, byte ptr [esi + 0x24]
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 843255: and al, 0x1e
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 843257: cmp al, 2
        if (fa === fb) { pc = 61; continue; } // 843259: je 0x843267
        { pc = 59; continue; }
      case 59: // 84325b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84325b, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 84325b: cmp al, 4
        if (fa === fb) { pc = 61; continue; } // 84325d: je 0x843267
        { pc = 60; continue; }
      case 60: // 84325f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84325f, R); }
        fa = (eax & 0xff); fb = 0x6; fk = 0; // 84325f: cmp al, 6
        if (fa !== fb) { pc = 126; break out; } // 843261: jne 0x8436cf
        { pc = 61; continue; }
      case 61: // 843267
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843267, R); }
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 843267: fild dword ptr [esp + 0x44]
        R.fpush(R.m.s32(((esi + 0x7) | 0) >>> 0)); // 84326b: fild dword ptr [esi + 7]
        R.fpush(R.st[1]); // 84326e: fld st(1)
        R.st[0] = R.st[0] * 0.2; // 843270: fmul qword ptr [0x968918]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 843276: fcompp
        eax = (eax & -65536) | R.sw(); // 843278: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84327a: test ah, 1
        if (fr !== 0) { pc = 65; continue; } // 84327d: jne 0x8432c6
        { pc = 62; continue; }
      case 62: // 84327f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84327f, R); }
        eax = m.s32((esp + 0x2c /*loc88*/) >>> 0); // 84327f: mov eax, dword ptr [esp + 0x2c]
        fr = (eax & eax) | 0; fk = 10; // 843283: test eax, eax
        if (fr !== 0) { pc = 65; continue; } // 843285: jne 0x8432c6
        { pc = 63; continue; }
      case 63: // 843287
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843287, R); }
        R.fpush(R.m.s32(((esi + 0x3) | 0) >>> 0)); // 843287: fild dword ptr [esi + 3]
        ecx = m.s32((esi + 0x7) >>> 0); // 84328a: mov ecx, dword ptr [esi + 7]
        m.w32((esp + 0x34 /*loc80*/) >>> 0, ecx); // 84328d: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.st[0]); // 843291: fld st(0)
        R.st[0] = R.st[0] * 0.01536; // 843293: fmul qword ptr [0x96f920]
        R.st[0] = R.st[0] * R.st[1]; // 843299: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 84329b: call 0x945640
        R.fpop(); // 8432a0: fstp st(0)
        R.st[0] = R.st[0] * 0.8; // 8432a2: fmul qword ptr [0x9689b0]
        m.w32((esp + 0x20 /*loc94*/) >>> 0, eax); // 8432a8: mov dword ptr [esp + 0x20], eax
        m.w32((esi + 0x7) >>> 0, eax); // 8432ac: mov dword ptr [esi + 7], eax
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 8432af: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8432b3: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8432b5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8432b7: test ah, 0x41
        if (fr !== 0) { pc = 65; continue; } // 8432ba: jne 0x8432c6
        { pc = 64; continue; }
      case 64: // 8432bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8432bc, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 8432bc: call 0x945640
        m.w32((esi + 0x7) >>> 0, eax); // 8432c1: mov dword ptr [esi + 7], eax
        { pc = 66; continue; } // 8432c4: jmp 0x8432c8
      case 65: // 8432c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8432c6, R); }
        R.fpop(); // 8432c6: fstp st(0)
        { pc = 66; continue; }
      case 66: // 8432c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8432c8, R); }
        eax = m.s32((esi + 0x7) >>> 0); // 8432c8: mov eax, dword ptr [esi + 7]
        fa = eax; fb = 0x1; fk = 2; // 8432cb: cmp eax, 1
        m.w32((esp + 0x20 /*loc94*/) >>> 0, eax); // 8432ce: mov dword ptr [esp + 0x20], eax
        if (fa > fb) { pc = 68; continue; } // 8432d2: jg 0x8432dc
        { pc = 67; continue; }
      case 67: // 8432d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8432d4, R); }
        m.w32((esp + 0x20 /*loc94*/) >>> 0, 0x1); // 8432d4: mov dword ptr [esp + 0x20], 1
        { pc = 68; continue; }
      case 68: // 8432dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8432dc, R); }
        eax = m.s32((esi + 0xf) >>> 0); // 8432dc: mov eax, dword ptr [esi + 0xf]
        fa = eax; fb = -1; fk = 2; // 8432df: cmp eax, -1
        if (fa === fb) { pc = 88; continue; } // 8432e2: je 0x843465
        { pc = 69; continue; }
      case 69: // 8432e8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8432e8, R); }
        ecx = m.s32(0xae23bc /*STAFF*/); // 8432e8: mov ecx, dword ptr [0xae23bc]
        edx = (((eax + eax * 4) | 0)) | 0; // 8432ee: lea edx, [eax + eax*4]
        eax = (((eax + edx * 2) | 0)) | 0; // 8432f1: lea eax, [eax + edx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 8432f4: lea eax, [eax + eax*4]
        eax = (((ecx + eax * 2) | 0)) | 0; // 8432f7: lea eax, [ecx + eax*2]
        ecx = m.s32((eax + 0x61) >>> 0); // 8432fa: mov ecx, dword ptr [eax + 0x61]
        fr = (ecx & ecx) | 0; fk = 10; // 8432fd: test ecx, ecx
        if (fr === 0) { pc = 88; continue; } // 8432ff: je 0x843465
        { pc = 70; continue; }
      case 70: // 843305
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843305, R); }
        edi = m.s32((esi + 0x3) >>> 0); // 843305: mov edi, dword ptr [esi + 3]
        ecx = m.s32((esp + 0x1c /*loc98*/) >>> 0); // 843308: mov ecx, dword ptr [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84330c: push 1
        edx = (((esp + 0x18) | 0)) | 0; // 84330e: lea edx, [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 843312: push edi
        ebp = eax; // 843313: mov ebp, eax
        eax = m.s32((esp + 0xc4 /*arg1*/) >>> 0); // 843315: mov eax, dword ptr [esp + 0xc4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84331c: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84331d: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84331e: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84331f: push eax
        m.w32((esp + 0x3c /*loc90*/) >>> 0, ebp); // 843320: mov dword ptr [esp + 0x3c], ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x840d80, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843324: call 0x840d80
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 843329: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 84332f: push ebp
        ebx = eax; // 843330: mov ebx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843332: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 843337: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 843339: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 72; continue; } // 84333e: je 0x84335a
        { pc = 71; continue; }
      case 71: // 843340
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843340, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 843340: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 843343: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 843349: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 84334b: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 84334e: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 843351: add ecx, eax
        ebp = (((edx + ecx * 4) | 0)) | 0; // 843353: lea ebp, [edx + ecx*4]
        fr = (ebp & ebp) | 0; fk = 10; // 843356: test ebp, ebp
        if (fr !== 0) { pc = 73; continue; } // 843358: jne 0x84335e
        { pc = 72; continue; }
      case 72: // 84335a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84335a, R); }
        eax = 0; // 84335a: xor eax, eax
        { pc = 76; continue; } // 84335c: jmp 0x8433ad
      case 73: // 84335e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84335e, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84335e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843360: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 843362: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843364: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843366: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843367: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 84336c: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 84336f: test eax, eax
        if (fr === 0) { pc = 75; continue; } // 843371: je 0x84338e
        { pc = 74; continue; }
      case 74: // 843373
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843373, R); }
        eax = m.s32((esp + 0x24 /*loc90*/) >>> 0); // 843373: mov eax, dword ptr [esp + 0x24]
        ecx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 843377: mov ecx, dword ptr [esp + 0xbc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84337e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84337f: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 843380: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 843386: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d42d0, CV13); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843387: call 0x4d42d0
        { pc = 76; continue; } // 84338c: jmp 0x8433ad
      case 75: // 84338e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84338e, R); }
        edx = m.s32((esp + 0x24 /*loc90*/) >>> 0); // 84338e: mov edx, dword ptr [esp + 0x24]
        eax = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 843392: mov eax, dword ptr [esp + 0xbc]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 843399: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84339f: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8433a1: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8433a3: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8433a5: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8433a6: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 8433a7: push ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d1600, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8433a8: call 0x4d1600
        { pc = 76; continue; }
      case 76: // 8433ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8433ad, R); }
        eax = ((eax - ebx) | 0) | 0; // 8433ad: sub eax, ebx
        m.w32((esp + 0x18 /*loc9c*/) >>> 0, eax); // 8433af: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 8433b3: fild dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 8433b7: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((esp + 0x38) | 0)); // 8433bb: fmul qword ptr [esp + 0x38]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 8433bf: fdivp st(1)
        R.st[0] = 1.0 - R.st[0]; // 8433c1: fsubr qword ptr [0x967890]
        R.fpush(0.01); // 8433c7: fld qword ptr [0x967898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8433cd: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8433cf: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8433d1: test ah, 0x41
        if (fr !== 0) { pc = 78; continue; } // 8433d4: jne 0x8433e0
        { pc = 77; continue; }
      case 77: // 8433d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8433d6, R); }
        R.fpop(); // 8433d6: fstp st(0)
        R.fpush(0.01); // 8433d8: fld qword ptr [0x967898]
        { pc = 82; continue; } // 8433de: jmp 0x843412
      case 78: // 8433e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8433e0, R); }
        R.fpush(3.0); // 8433e0: fld qword ptr [0x968930]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8433e6: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8433e8: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8433ea: test ah, 1
        if (fr === 0) { pc = 80; continue; } // 8433ed: je 0x8433f9
        { pc = 79; continue; }
      case 79: // 8433ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8433ef, R); }
        R.fpop(); // 8433ef: fstp st(0)
        R.fpush(3.0); // 8433f1: fld qword ptr [0x968930]
        { pc = 81; continue; } // 8433f7: jmp 0x843406
      case 80: // 8433f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8433f9, R); }
        R.fcom(R.st[0], 1.0); // 8433f9: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 8433ff: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 843401: test ah, 0x41
        if (fr !== 0) { pc = 82; continue; } // 843404: jne 0x843412
        { pc = 81; continue; }
      case 81: // 843406
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843406, R); }
        R.st[0] = R.st[0] * 0.3333333333333333; // 843406: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.67; // 84340c: fadd qword ptr [0x968f80]
        { pc = 82; continue; }
      case 82: // 843412
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843412, R); }
        R.fpush(R.m.s32(((esp + 0x14) | 0) >>> 0)); // 843412: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 843416: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 843418: call 0x945640
        m.w32((esp + 0x14 /*loca0*/) >>> 0, eax); // 84341d: mov dword ptr [esp + 0x14], eax
        ecx = m.s32((esi + 0x3) >>> 0); // 843421: mov ecx, dword ptr [esi + 3]
        fa = eax; fb = ecx; fk = 2; // 843424: cmp eax, ecx
        R.fpop(); // 843426: fstp st(0)
        if (fa >= fb) { pc = 126; break out; } // 843428: jge 0x8436cf
        { pc = 83; continue; }
      case 83: // 84342e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84342e, R); }
        fa = eax; fb = edi; fk = 2; // 84342e: cmp eax, edi
        if (fa > fb) { pc = 85; continue; } // 843430: jg 0x843436
        { pc = 84; continue; }
      case 84: // 843432
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843432, R); }
        m.w32((esp + 0x14 /*loca0*/) >>> 0, edi); // 843432: mov dword ptr [esp + 0x14], edi
        { pc = 85; continue; }
      case 85: // 843436
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843436, R); }
        ecx = m.s32((esp + 0x24 /*loc90*/) >>> 0); // 843436: mov ecx, dword ptr [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84343a: push ecx
        ecx = m.s32(0xb63d28); // 84343b: mov ecx, dword ptr [0xb63d28]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62ed70, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843441: call 0x62ed70
        fr = (eax & eax) | 0; fk = 10; // 843446: test eax, eax
        if (fr === 0) { pc = 89; break out; } // 843448: je 0x84347b
        { pc = 86; continue; }
      case 86: // 84344a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84344a, R); }
        eax = (eax & -65536) | (((m.u16((eax + 0x2c) >>> 0)) & 0xffff) << 0); // 84344a: mov ax, word ptr [eax + 0x2c]
        fa = (eax & 0xffff); fb = 0xf; fk = 1; // 84344e: cmp ax, 0xf
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 89; break out; } // 843452: jle 0x84347b
        { pc = 87; continue; }
      case 87: // 843454
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843454, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 843454: movsx eax, ax
        eax = ((eax + -15) | 0) | 0; // 843457: add eax, -0xf
        edx = eax; // 84345a: mov edx, eax
        edx = (Math.imul(eax, edx)) | 0; // 84345c: imul edx, eax
        m.w32((esp + 0x14 /*loca0*/) >>> 0, (m.s32((esp + 0x14 /*loca0*/) >>> 0) - edx) | 0); // 84345f: sub dword ptr [esp + 0x14], edx
        { pc = 89; break out; } // 843463: jmp 0x84347b
      case 88: // 843465
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843465, R); }
        edi = m.s32((esi + 0x3) >>> 0); // 843465: mov edi, dword ptr [esi + 3]
        m.w32((esi + 0xf) >>> 0, -1); // 843468: mov dword ptr [esi + 0xf], 0xffffffff
        m.w32((esp + 0x14 /*loca0*/) >>> 0, edi); // 84346f: mov dword ptr [esp + 0x14], edi
        m.w32((esp + 0x24 /*loc90*/) >>> 0, 0x0); // 843473: mov dword ptr [esp + 0x24], 0
        { pc = 89; break out; }
      default: throw new Error(`f_842e10: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_842e10_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 89: // 84347b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84347b, R); }
        ebx = m.s32((esp + 0xb8 /*arg0*/) >>> 0); // 84347b: mov ebx, dword ptr [esp + 0xb8]
        ecx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 843482: mov ecx, dword ptr [esp + 0xbc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 843489: push 1
        eax = (((esp + 0x2c) | 0)) | 0; // 84348b: lea eax, [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84348f: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843490: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 843491: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843492: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 843493: push ecx
        ecx = m.s32((esp + 0x34 /*loc98*/) >>> 0); // 843494: mov ecx, dword ptr [esp + 0x34]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x840d80, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843498: call 0x840d80
        ebp = eax; // 84349d: mov ebp, eax
        eax = m.s32((esp + 0x10 /*loca4*/) >>> 0); // 84349f: mov eax, dword ptr [esp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 8434a3: test eax, eax
        if (fr === 0) { pc = 101; continue; } // 8434a5: je 0x84357d
        { pc = 90; continue; }
      case 90: // 8434ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8434ab, R); }
        ecx = m.s32(0xae2a38); // 8434ab: mov ecx, dword ptr [0xae2a38]
        edi = eax; // 8434b1: mov edi, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8434b3: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8434b4: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 8434b9: test eax, eax
        if (fr === 0) { pc = 97; continue; } // 8434bb: je 0x84351c
        { pc = 91; continue; }
      case 91: // 8434bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8434bd, R); }
        ecx = m.s32(0xae2a38); // 8434bd: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8434c3: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8434c4: call 0x5a0590
        fa = m.u8((eax + 0x165) >>> 0); fb = 0x1; fk = 0; // 8434c9: cmp byte ptr [eax + 0x165], 1
        if (fa !== fb) { pc = 97; continue; } // 8434d0: jne 0x84351c
        { pc = 92; continue; }
      case 92: // 8434d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8434d2, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8434d2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8434d4: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8434d6: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8434d8: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8434da: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8434db: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 8434e0: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 8434e3: test eax, eax
        if (fr === 0) { pc = 95; continue; } // 8434e5: je 0x843513
        { pc = 93; continue; }
      case 93: // 8434e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8434e7, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8434e7: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8434ed: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8434ef: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8434f1: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8434f3: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8434f4: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV15); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8434f5: call 0x4d0c60
        fa = ebp; fb = eax; fk = 2; // 8434fa: cmp ebp, eax
        if (fa < fb) { pc = 97; continue; } // 8434fc: jl 0x84351c
        { pc = 94; continue; }
      case 94: // 8434fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8434fe, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8434fe: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843504: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 843506: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843508: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84350a: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84350b: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV15); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84350c: call 0x4d0c60
        { pc = 96; continue; } // 843511: jmp 0x84351a
      case 95: // 843513
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843513, R); }
        eax = m.s32((ebx + 0x52) >>> 0); // 843513: mov eax, dword ptr [ebx + 0x52]
        fa = ebp; fb = eax; fk = 2; // 843516: cmp ebp, eax
        if (fa < fb) { pc = 97; continue; } // 843518: jl 0x84351c
        { pc = 96; continue; }
      case 96: // 84351a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84351a, R); }
        ebp = eax; // 84351a: mov ebp, eax
        { pc = 97; continue; }
      case 97: // 84351c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84351c, R); }
        eax = m.s32((esp + 0x2c /*loc88*/) >>> 0); // 84351c: mov eax, dword ptr [esp + 0x2c]
        fr = (eax & eax) | 0; fk = 10; // 843520: test eax, eax
        if (fr !== 0) { pc = 101; continue; } // 843522: jne 0x84357d
        { pc = 98; continue; }
      case 98: // 843524
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843524, R); }
        edx = m.s32((esp + 0x10 /*loca4*/) >>> 0); // 843524: mov edx, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843528: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84352a: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84352c: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84352e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 843530: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843531: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 843536: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 843539: test eax, eax
        if (fr === 0) { pc = 100; continue; } // 84353b: je 0x84355a
        { pc = 99; continue; }
      case 99: // 84353d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84353d, R); }
        eax = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 84353d: mov eax, dword ptr [esp + 0xbc]
        ecx = m.s32((esp + 0x10 /*loca4*/) >>> 0); // 843544: mov ecx, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843548: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843549: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84354a: push ecx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 84354b: mov ecx, dword ptr [0xae1050]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d42d0, CV13); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843551: call 0x4d42d0
        edi = eax; // 843556: mov edi, eax
        { pc = 102; continue; } // 843558: jmp 0x84357f
      case 100: // 84355a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84355a, R); }
        edx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 84355a: mov edx, dword ptr [esp + 0xbc]
        eax = m.s32((esp + 0x10 /*loca4*/) >>> 0); // 843561: mov eax, dword ptr [esp + 0x10]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 843565: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84356b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84356d: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84356f: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843571: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 843572: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843573: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d1600, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843574: call 0x4d1600
        edi = eax; // 843579: mov edi, eax
        { pc = 102; continue; } // 84357b: jmp 0x84357f
      case 101: // 84357d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84357d, R); }
        edi = 0; // 84357d: xor edi, edi
        { pc = 102; continue; }
      case 102: // 84357f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84357f, R); }
        eax = m.s32((esp + 0x54 /*loc60*/) >>> 0); // 84357f: mov eax, dword ptr [esp + 0x54]
        fr = (eax & eax) | 0; fk = 10; // 843583: test eax, eax
        if (fr === 0) { pc = 106; continue; } // 843585: je 0x843595
        { pc = 103; continue; }
      case 103: // 843587
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843587, R); }
        ecx = m.s32((esp + 0x2c /*loc88*/) >>> 0); // 843587: mov ecx, dword ptr [esp + 0x2c]
        fr = (ecx & ecx) | 0; fk = 10; // 84358b: test ecx, ecx
        if (fr === 0) { pc = 106; continue; } // 84358d: je 0x843595
        { pc = 104; continue; }
      case 104: // 84358f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84358f, R); }
        fa = eax; fb = edi; fk = 2; // 84358f: cmp eax, edi
        if (fa >= fb) { pc = 106; continue; } // 843591: jge 0x843595
        { pc = 105; continue; }
      case 105: // 843593
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843593, R); }
        edi = eax; // 843593: mov edi, eax
        { pc = 106; continue; }
      case 106: // 843595
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843595, R); }
        eax = m.s32((esp + 0x10 /*loca4*/) >>> 0); // 843595: mov eax, dword ptr [esp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 843599: test eax, eax
        if (fr === 0) { pc = 111; continue; } // 84359b: je 0x8435de
        { pc = 107; continue; }
      case 107: // 84359d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84359d, R); }
        eax = m.s32((esp + 0x2c /*loc88*/) >>> 0); // 84359d: mov eax, dword ptr [esp + 0x2c]
        fr = (eax & eax) | 0; fk = 10; // 8435a1: test eax, eax
        if (fr !== 0) { pc = 111; continue; } // 8435a3: jne 0x8435de
        { pc = 108; continue; }
      case 108: // 8435a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8435a5, R); }
        eax = edi; // 8435a5: mov eax, edi
        ecx = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 8435a7: mov ecx, dword ptr [esp + 0xbc]
        edx = eax >> 31; // 8435ae: cdq
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8435af: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8435b1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8435b2: push eax
        eax = ebp; // 8435b3: mov eax, ebp
        edx = eax >> 31; // 8435b5: cdq
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8435b6: push ecx
        ecx = m.s32((esp + 0x2c /*loc98*/) >>> 0); // 8435b7: mov ecx, dword ptr [esp + 0x2c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8435bb: push edx
        edx = m.s32((esp + 0x24 /*loca4*/) >>> 0); // 8435bc: mov edx, dword ptr [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8435c0: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8435c1: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8435c2: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84af00, CV16); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8435c3: call 0x84af00
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8435c8: cmp al, 2
        if (fa !== fb) { pc = 111; continue; } // 8435ca: jne 0x8435de
        { pc = 109; continue; }
      case 109: // 8435cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8435cc, R); }
        eax = m.s32((esp + 0x34 /*loc80*/) >>> 0); // 8435cc: mov eax, dword ptr [esp + 0x34]
        fa = eax; fb = -1; fk = 2; // 8435d0: cmp eax, -1
        if (fa === fb) { pc = 126; continue; } // 8435d3: je 0x8436cf
        { pc = 110; continue; }
      case 110: // 8435d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8435d9, R); }
        { pc = 125; continue; } // 8435d9: jmp 0x8436cc
      case 111: // 8435de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8435de, R); }
        edi = ((edi - ebp) | 0) | 0; // 8435de: sub edi, ebp
        m.w32((esp + 0x18 /*loc9c*/) >>> 0, edi); // 8435e0: mov dword ptr [esp + 0x18], edi
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 8435e4: fild dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 8435e8: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((esp + 0x38) | 0)); // 8435ec: fmul qword ptr [esp + 0x38]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 8435f0: fdivp st(1)
        R.st[0] = 1.0 - R.st[0]; // 8435f2: fsubr qword ptr [0x967890]
        R.fpush(0.01); // 8435f8: fld qword ptr [0x967898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8435fe: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 843600: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 843602: test ah, 0x41
        if (fr !== 0) { pc = 113; continue; } // 843605: jne 0x843611
        { pc = 112; continue; }
      case 112: // 843607
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843607, R); }
        R.fpop(); // 843607: fstp st(0)
        R.fpush(0.01); // 843609: fld qword ptr [0x967898]
        { pc = 117; continue; } // 84360f: jmp 0x843643
      case 113: // 843611
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843611, R); }
        R.fpush(3.0); // 843611: fld qword ptr [0x968930]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 843617: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 843619: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84361b: test ah, 1
        if (fr === 0) { pc = 115; continue; } // 84361e: je 0x84362a
        { pc = 114; continue; }
      case 114: // 843620
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843620, R); }
        R.fpop(); // 843620: fstp st(0)
        R.fpush(3.0); // 843622: fld qword ptr [0x968930]
        { pc = 116; continue; } // 843628: jmp 0x843637
      case 115: // 84362a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84362a, R); }
        R.fcom(R.st[0], 1.0); // 84362a: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 843630: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 843632: test ah, 0x41
        if (fr !== 0) { pc = 117; continue; } // 843635: jne 0x843643
        { pc = 116; continue; }
      case 116: // 843637
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843637, R); }
        R.st[0] = R.st[0] * 0.3333333333333333; // 843637: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.67; // 84363d: fadd qword ptr [0x968f80]
        { pc = 117; continue; }
      case 117: // 843643
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843643, R); }
        R.fpush(R.m.s32(((esp + 0x28) | 0) >>> 0)); // 843643: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.st[1]; // 843647: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 843649: call 0x945640
        ecx = m.s32(0xb63d28); // 84364e: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843654: push ebx
        R.fpop(); // 843655: fstp st(0)
        m.w32((esp + 0x2c /*loc8c*/) >>> 0, eax); // 843657: mov dword ptr [esp + 0x2c], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62ed70, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84365b: call 0x62ed70
        fr = (eax & eax) | 0; fk = 10; // 843660: test eax, eax
        if (fr === 0) { pc = 120; continue; } // 843662: je 0x84367d
        { pc = 118; continue; }
      case 118: // 843664
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843664, R); }
        eax = (eax & -65536) | (((m.u16((eax + 0x2c) >>> 0)) & 0xffff) << 0); // 843664: mov ax, word ptr [eax + 0x2c]
        fa = (eax & 0xffff); fb = 0xf; fk = 1; // 843668: cmp ax, 0xf
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 120; continue; } // 84366c: jle 0x84367d
        { pc = 119; continue; }
      case 119: // 84366e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84366e, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 84366e: movsx eax, ax
        eax = ((eax + -15) | 0) | 0; // 843671: add eax, -0xf
        ecx = eax; // 843674: mov ecx, eax
        ecx = (Math.imul(eax, ecx)) | 0; // 843676: imul ecx, eax
        m.w32((esp + 0x28 /*loc8c*/) >>> 0, (m.s32((esp + 0x28 /*loc8c*/) >>> 0) - ecx) | 0); // 843679: sub dword ptr [esp + 0x28], ecx
        { pc = 120; continue; }
      case 120: // 84367d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84367d, R); }
        edx = m.s32((esp + 0x28 /*loc8c*/) >>> 0); // 84367d: mov edx, dword ptr [esp + 0x28]
        eax = m.s32((esp + 0x14 /*loca0*/) >>> 0); // 843681: mov eax, dword ptr [esp + 0x14]
        fa = edx; fb = eax; fk = 2; // 843685: cmp edx, eax
        if (fa >= fb) { pc = 123; continue; } // 843687: jge 0x843694
        { pc = 121; continue; }
      case 121: // 843689
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843689, R); }
        eax = m.s32((esp + 0x34 /*loc80*/) >>> 0); // 843689: mov eax, dword ptr [esp + 0x34]
        fa = eax; fb = -1; fk = 2; // 84368d: cmp eax, -1
        if (fa === fb) { pc = 126; continue; } // 843690: je 0x8436cf
        { pc = 122; continue; }
      case 122: // 843692
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843692, R); }
        { pc = 125; continue; } // 843692: jmp 0x8436cc
      case 123: // 843694
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843694, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843694: mov al, byte ptr [esi + 0x24]
        edi = m.s32((esp + 0xbc /*arg1*/) >>> 0); // 843697: mov edi, dword ptr [esp + 0xbc]
        ebp = m.s32((esp + 0x1c /*loc98*/) >>> 0); // 84369e: mov ebp, dword ptr [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8436a2: push 0
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 8436a4: shr al, 1
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 8436a6: and al, 0xf
        ecx = ebp; // 8436a8: mov ecx, ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8436aa: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8436ab: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8436ad: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8436af: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8436b0: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV17); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8436b1: call 0x846920
        R.fcom(R.st[0], 3.15); R.fpop(); // 8436b6: fcomp qword ptr [0x968e58]
        eax = (eax & -65536) | R.sw(); // 8436bc: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8436be: test ah, 1
        if (fr === 0) { pc = 129; continue; } // 8436c1: je 0x843701
        { pc = 124; continue; }
      case 124: // 8436c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8436c3, R); }
        eax = m.s32((esp + 0x34 /*loc80*/) >>> 0); // 8436c3: mov eax, dword ptr [esp + 0x34]
        fa = eax; fb = -1; fk = 2; // 8436c7: cmp eax, -1
        if (fa === fb) { pc = 126; continue; } // 8436ca: je 0x8436cf
        { pc = 125; continue; }
      case 125: // 8436cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8436cc, R); }
        m.w32((esi + 0x7) >>> 0, eax); // 8436cc: mov dword ptr [esi + 7], eax
        { pc = 126; continue; }
      case 126: // 8436cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8436cf, R); }
        eax = m.s32((esp + 0x30 /*loc84*/) >>> 0); // 8436cf: mov eax, dword ptr [esp + 0x30]
        esi = ((esi + 0x25) | 0) | 0; // 8436d3: add esi, 0x25
        eax = ((eax + 1) | 0) | 0; // 8436d6: inc eax
        fa = eax; fb = 0x28; fk = 2; // 8436d7: cmp eax, 0x28
        m.w32((esp + 0x30 /*loc84*/) >>> 0, eax); // 8436da: mov dword ptr [esp + 0x30], eax
        if (fa < fb) { pc = 30; break out; } // 8436de: jl 0x843063
        { pc = 127; continue; }
      case 127: // 8436e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8436e4, R); }
        eax = 0; // 8436e4: xor eax, eax
        { pc = 128; continue; }
      case 128: // 8436e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8436e6, R); }
        ecx = m.s32((esp + 0xa8 /*locc*/) >>> 0); // 8436e6: mov ecx, dword ptr [esp + 0xa8]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8436ed: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8436ee: pop esi
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8436ef: pop ebp
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8436f0: pop ebx
        /* fs */ // 8436f1: mov dword ptr fs:[0], ecx
        esp = ((esp + 0xa4) | 0) | 0; // 8436f8: add esp, 0xa4
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8436fe: ret 0xc
      case 129: // 843701
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843701, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843701: mov al, byte ptr [esi + 0x24]
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 843704: test al, 1
        if (fr !== 0) { pc = 136; continue; } // 843706: jne 0x8437c7
        { pc = 130; continue; }
      case 130: // 84370c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84370c, R); }
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 84370c: shr al, 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84370e: push 0
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 843710: and al, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xb); // 843712: push 0xb
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843714: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843715: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 843717: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843718: push ebx
        ecx = (((esp + 0x70) | 0)) | 0; // 843719: lea ecx, [esp + 0x70]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x864550, CV18); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84371d: call 0x864550
        ecx = (ecx & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843722: mov cl, byte ptr [esi + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843725: push 0
        R.m.wf32(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 843727: fstp dword ptr [esp + 0x1c]
        ecx = (ecx & -256) | ((((ecx & 0xff) >>> 1) & 0xff) << 0); // 84372b: shr cl, 1
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 84372d: and cl, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 843730: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843731: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843733: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 843735: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843736: push ebx
        ecx = ebp; // 843737: mov ecx, ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV17); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843739: call 0x846920
        R.fcom(R.st[0], 0.1); R.fpop(); // 84373e: fcomp qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 843744: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 843746: test ah, 1
        if (fr === 0) { pc = 132; continue; } // 843749: je 0x843753
        { pc = 131; continue; }
      case 131: // 84374b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84374b, R); }
        R.fpush(0.1); // 84374b: fld qword ptr [0x967880]
        { pc = 133; continue; } // 843751: jmp 0x84376b
      case 132: // 843753
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843753, R); }
        edx = (edx & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843753: mov dl, byte ptr [esi + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843756: push 0
        edx = (edx & -256) | ((((edx & 0xff) >>> 1) & 0xff) << 0); // 843758: shr dl, 1
        edx = (edx & -256) | (((((edx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 84375a: and dl, 0xf
        ecx = ebp; // 84375d: mov ecx, ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84375f: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843760: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 843762: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 843764: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843765: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV17); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 843766: call 0x846920
        { pc = 133; continue; }
      case 133: // 84376b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84376b, R); }
        R.st[0] = 3.5 / R.st[0]; // 84376b: fdivr qword ptr [0x968e38]
        R.fcom(R.st[0], 0.9); // 843771: fcom qword ptr [0x9689d8]
        eax = (eax & -65536) | R.sw(); // 843777: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 843779: test ah, 1
        if (fr === 0) { pc = 135; continue; } // 84377c: je 0x843786
        { pc = 134; continue; }
      case 134: // 84377e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84377e, R); }
        R.fpop(); // 84377e: fstp st(0)
        R.fpush(0.8999999761581421); // 843780: fld dword ptr [0x96a32c]
        { pc = 135; continue; }
      case 135: // 843786
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x843786, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 843786: mov al, byte ptr [esi + 0x24]
        ecx = m.s32(0xae2a38); // 843789: mov ecx, dword ptr [0xae2a38]
        R.st[0] = R.st[0] * R.f32(((esp + 0x18) | 0)); // 84378f: fmul dword ptr [esp + 0x18]
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 843793: shr al, 1
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 843795: and al, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 843797: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 843798: push ebx
        R.m.wf64(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 843799: fstp qword ptr [esp + 0x50]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84379d: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84379e: call 0x5a0590
        ecx = eax; // 8437a3: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5968d0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8437a5: call 0x5968d0
        m.w32((esp + 0x18 /*loc9c*/) >>> 0, eax); // 8437aa: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((esp + 0x18) | 0) >>> 0)); // 8437ae: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.2; // 8437b2: fmul qword ptr [0x968978]
        R.fcom(R.st[0], R.f64(((esp + 0x48) | 0))); R.fpop(); // 8437b8: fcomp qword ptr [esp + 0x48]
        eax = (eax & -65536) | R.sw(); // 8437bc: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8437be: test ah, 1
        if (fr !== 0) { pc = 127; continue; } // 8437c1: jne 0x8436e4
        { pc = 136; continue; }
      case 136: // 8437c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8437c7, R); }
        eax = m.s32((esp + 0x24 /*loc90*/) >>> 0); // 8437c7: mov eax, dword ptr [esp + 0x24]
        ecx = m.s32((ebx) >>> 0); // 8437cb: mov ecx, dword ptr [ebx]
        fr = (eax & eax) | 0; fk = 10; // 8437cd: test eax, eax
        m.w32((esi + 0xf) >>> 0, ecx); // 8437cf: mov dword ptr [esi + 0xf], ecx
        if (fr === 0) { pc = 138; continue; } // 8437d2: je 0x8437e1
        { pc = 137; continue; }
      case 137: // 8437d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8437d4, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8437d4: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 8437d6: push 3
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8437d8: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8437d9: push eax
        ecx = ebp; // 8437da: mov ecx, ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x843e10, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8437dc: call 0x843e10
        { pc = 138; continue; }
      case 138: // 8437e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8437e1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8437e1: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8437e2: push ebx
        ecx = ebp; // 8437e3: mov ecx, ebp
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8423f0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8437e5: call 0x8423f0
        eax = 0x1; // 8437ea: mov eax, 1
        { pc = 128; continue; } // 8437ef: jmp 0x8436e6
      default: throw new Error(`f_842e10: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_842e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_842e10_0, f_842e10_1];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_842e10: blok ${pc}`);
  return R.rv;
}
f_842e10.shared = true;
