// 0x868210 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 17 blokke i 1 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53ab90=2, 54a110=0t, 54cc30=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { SETF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 3, thisEcx: true, calleeClean: true };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };
const CV3 = { n: 2, thisEcx: false, calleeClean: false };

function f_868210_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 868210
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868210, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 868210: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x962b08); // 868212: push 0x962b08
        eax = 0; // 868217: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 86821d: push eax
        /* fs */ // 86821e: mov dword ptr fs:[0], esp
        esp = ((esp - 0x18) | 0) | 0; // 868225: sub esp, 0x18
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 868228: push ebp
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 868229: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 86822a: push edi
        edi = ecx; // 86822b: mov edi, ecx
        ecx = (((esp + 0xc) | 0)) | 0; // 86822d: lea ecx, [esp + 0xc]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 868231: call 0x54a110
        ebp = m.s32((esp + 0x38 /*arg1*/) >>> 0); // 868236: mov ebp, dword ptr [esp + 0x38]
        m.w32((esp + 0x2c /*loc4*/) >>> 0, 0x0); // 86823a: mov dword ptr [esp + 0x2c], 0
        fr = (ebp & ebp) | 0; fk = 10; // 868242: test ebp, ebp
        if (fr === 0) { pc = 2; continue; } // 868244: je 0x86824d
        { pc = 1; continue; }
      case 1: // 868246
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868246, R); }
        m.w32((ebp) >>> 0, 0x0); // 868246: mov dword ptr [ebp], 0
        { pc = 2; continue; }
      case 2: // 86824d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x86824d, R); }
        fa = m.u8(0xae233c /*AFTER_2330*/); fb = 0x1; fk = 0; // 86824d: cmp byte ptr [0xae233c], 1
        if (fa === fb) { pc = 4; continue; } // 868254: je 0x86826f
        { pc = 3; continue; }
      case 3: // 868256
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868256, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 868256: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 868257: pop esi
        eax = 0x1; // 868258: mov eax, 1
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 86825d: pop ebp
        ecx = m.s32((esp + 0x18 /*locc*/) >>> 0); // 86825e: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 868262: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x24) | 0) | 0; // 868269: add esp, 0x24
        R.retN = 3; R.rv = eax; pc = -1; break out; // 86826c: ret 0xc
      case 4: // 86826f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x86826f, R); }
        ecx = m.s32(0xae2330 /*DATE_2330*/); // 86826f: mov ecx, dword ptr [0xae2330]
        eax = m.s32(0xae2334); // 868275: mov eax, dword ptr [0xae2334]
        esi = (((edi + 0x25) | 0)) | 0; // 86827a: lea esi, [edi + 0x25]
        m.w32((esp + 0x14 /*loc1c*/) >>> 0, ecx); // 86827d: mov dword ptr [esp + 0x14], ecx
        edx = (edx & -65536) | (((m.u16((esp + 0x16 /*loc1a*/) >>> 0)) & 0xffff) << 0); // 868281: mov dx, word ptr [esp + 0x16]
        m.w32((esp + 0x18 /*loc18*/) >>> 0, eax); // 868286: mov dword ptr [esp + 0x18], eax
        eax = (eax & -65536) | (((m.u16((esi + 0x2) >>> 0)) & 0xffff) << 0); // 86828a: mov ax, word ptr [esi + 2]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 86828e: cmp dx, ax
        if (fa > fb) { pc = 7; continue; } // 868291: ja 0x8682a1
        { pc = 5; continue; }
      case 5: // 868293
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868293, R); }
        if (fa < fb) { pc = 8; continue; } // 868293: jb 0x8682ba
        { pc = 6; continue; }
      case 6: // 868295
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868295, R); }
        eax = 0; // 868295: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((esi) >>> 0); fk = 1; // 868297: cmp cx, word ptr [esi]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 86829a: setg al
        fr = (eax & eax) | 0; fk = 10; // 86829d: test eax, eax
        if (fr === 0) { pc = 8; continue; } // 86829f: je 0x8682ba
        { pc = 7; continue; }
      case 7: // 8682a1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8682a1, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8682a1: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8682a2: pop esi
        eax = 0x1; // 8682a3: mov eax, 1
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 8682a8: pop ebp
        ecx = m.s32((esp + 0x18 /*locc*/) >>> 0); // 8682a9: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 8682ad: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x24) | 0) | 0; // 8682b4: add esp, 0x24
        R.retN = 3; R.rv = eax; pc = -1; break out; // 8682b7: ret 0xc
      case 8: // 8682ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8682ba, R); }
        ecx = m.s32((esi + 0x4) >>> 0); // 8682ba: mov ecx, dword ptr [esi + 4]
        edx = m.s32((esi) >>> 0); // 8682bd: mov edx, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8682bf: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8682c0: push ecx
        eax = (((esp + 0x1c) | 0)) | 0; // 8682c1: lea eax, [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8682c5: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8682c6: push eax
        ecx = 0xae2c90; // 8682c7: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cc30, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8682cc: call 0x54cc30
        ecx = (((esp + 0x20) | 0)) | 0; // 8682d1: lea ecx, [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8682d5: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8682d6: push ecx
        ecx = (((esp + 0x18) | 0)) | 0; // 8682d7: lea ecx, [esp + 0x18]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8682db: call 0x417c10
        eax = m.s32((edi) >>> 0); // 8682e0: mov eax, dword ptr [edi]
        ecx = m.s32(0xae23bc /*STAFF*/); // 8682e2: mov ecx, dword ptr [0xae23bc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8682e8: push esi
        edx = (((eax + eax * 4) | 0)) | 0; // 8682e9: lea edx, [eax + eax*4]
        eax = (((eax + edx * 2) | 0)) | 0; // 8682ec: lea eax, [eax + edx*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 8682ef: lea eax, [eax + eax*4]
        edx = (((ecx + eax * 2) | 0)) | 0; // 8682f2: lea edx, [ecx + eax*2]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8682f5: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ab90, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8682f6: call 0x53ab90
        esp = ((esp + 0x8) | 0) | 0; // 8682fb: add esp, 8
        fa = (eax & 0xff); fb = 0x1c; fk = 0; // 8682fe: cmp al, 0x1c
        eax = m.s32((esp + 0x40 /*arg2*/) >>> 0); // 868300: mov eax, dword ptr [esp + 0x40]
        ebx = (ebx & -256) | ((((((fa) << 24 >> 24) < ((fb) << 24 >> 24)) ? 1 : 0) & 0xff) << 0); // 868304: setl bl
        ebx = ((ebx + 0x2) | 0) | 0; // 868307: add ebx, 2
        fr = (eax & eax) | 0; fk = 10; // 86830a: test eax, eax
        if (fr === 0) { pc = 10; continue; } // 86830c: je 0x868310
        { pc = 9; continue; }
      case 9: // 86830e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x86830e, R); }
        m.w8((eax) >>> 0, (ebx & 0xff)); // 86830e: mov byte ptr [eax], bl
        { pc = 10; continue; }
      case 10: // 868310
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868310, R); }
        eax = m.s32((esi + 0x4) >>> 0); // 868310: mov eax, dword ptr [esi + 4]
        ecx = m.s32((esi) >>> 0); // 868313: mov ecx, dword ptr [esi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 868315: push eax
        edx = (((esp + 0x24) | 0)) | 0; // 868316: lea edx, [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 86831a: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 86831b: push edx
        ecx = 0xae2c90; // 86831c: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cc30, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 868321: call 0x54cc30
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 868326: push eax
        eax = (((esp + 0x1c) | 0)) | 0; // 868327: lea eax, [esp + 0x1c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 86832b: push eax
        ecx = (((esp + 0x18) | 0)) | 0; // 86832c: lea ecx, [esp + 0x18]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x417c10, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 868330: call 0x417c10
        eax = m.s32((esp + 0x12 /*loc22*/) >>> 0); // 868335: mov eax, dword ptr [esp + 0x12]
        ecx = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 868339: movsx ecx, bl
        eax = (eax & 0xffff) | 0; // 86833c: and eax, 0xffff
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 868341: pop ebx
        fa = eax; fb = ecx; fk = 2; // 868342: cmp eax, ecx
        if (fa >= fb) { pc = 12; continue; } // 868344: jge 0x86835f
        { pc = 11; continue; }
      case 11: // 868346
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868346, R); }
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 868346: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 868347: pop esi
        eax = 0x1; // 868348: mov eax, 1
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 86834d: pop ebp
        ecx = m.s32((esp + 0x18 /*locc*/) >>> 0); // 86834e: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 868352: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x24) | 0) | 0; // 868359: add esp, 0x24
        R.retN = 3; R.rv = eax; pc = -1; break out; // 86835c: ret 0xc
      case 12: // 86835f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x86835f, R); }
        fr = (ebp & ebp) | 0; fk = 10; // 86835f: test ebp, ebp
        if (fr === 0) { pc = 16; continue; } // 868361: je 0x868376
        { pc = 13; continue; }
      case 13: // 868363
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868363, R); }
        fa = eax; fb = ecx; fk = 2; // 868363: cmp eax, ecx
        if (fa !== fb) { pc = 16; continue; } // 868365: jne 0x868376
        { pc = 14; continue; }
      case 14: // 868367
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868367, R); }
        fa = m.u16((esp + 0xc /*loc24*/) >>> 0); fb = 0x0; fk = 1; // 868367: cmp word ptr [esp + 0xc], 0
        if (fa !== fb) { pc = 16; continue; } // 86836d: jne 0x868376
        { pc = 15; continue; }
      case 15: // 86836f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x86836f, R); }
        m.w32((ebp) >>> 0, 0x1); // 86836f: mov dword ptr [ebp], 1
        { pc = 16; continue; }
      case 16: // 868376
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x868376, R); }
        ecx = m.s32((esp + 0x24 /*locc*/) >>> 0); // 868376: mov ecx, dword ptr [esp + 0x24]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 86837a: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 86837b: pop esi
        eax = 0; // 86837c: xor eax, eax
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 86837e: pop ebp
        /* fs */ // 86837f: mov dword ptr fs:[0], ecx
        esp = ((esp + 0x24) | 0) | 0; // 868386: add esp, 0x24
        R.retN = 3; R.rv = eax; pc = -1; break out; // 868389: ret 0xc
      default: throw new Error(`f_868210: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_868210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  f_868210_0(R, 0);
  return R.rv;
}
f_868210.shared = true;
