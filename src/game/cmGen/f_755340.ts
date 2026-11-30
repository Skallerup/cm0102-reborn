// 0x755340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b02e0=2, 4cf5f0=2tc, 53b620=1, 541f90=0, 544520=2, 544600=2, 547790=2, 5477d0=2, 547810=2, 547840=2, 547940=3, 547af0=3, 600a50=8, 867560=1tc, 867700=2tc, 867d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_755340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x755340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x755340:
        R.esp = (R.sub((R.esp >>> 0), 0xf4, 32)) | 0; // 755340: sub esp, 0xf4
        R.push((R.esi >>> 0)); // 755346: push esi
        R.push((R.edi >>> 0)); // 755347: push edi
        R.edi = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 755348: mov edi, dword ptr [esp + 0x108]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0xa); // 75534f: mov dword ptr [esp + 8], 0xa
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 755357: test edi, edi
        if (R.zf) { pc = 0x755853; continue; } // 755359: je 0x755853
        pc = 0x75535f; continue;
      case 0x75535f:
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 75535f: mov esi, dword ptr [esp + 0x104]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 755366: test esi, esi
        if (R.zf) { pc = 0x755853; continue; } // 755368: je 0x755853
        pc = 0x75536e; continue;
      case 0x75536e:
        R.push((R.edi >>> 0)); // 75536e: push edi
        R.push((R.esi >>> 0)); // 75536f: push esi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 755370: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 755375: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755378: test eax, eax
        if (R.zf) { pc = 0x755386; continue; } // 75537a: je 0x755386
        pc = 0x75537c; continue;
      case 0x75537c:
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x5); // 75537c: mov dword ptr [esp + 8], 5
        pc = 0x75539c; continue; // 755384: jmp 0x75539c
      case 0x755386:
        R.push((R.edi >>> 0)); // 755386: push edi
        R.push((R.esi >>> 0)); // 755387: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 755388: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75538d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755390: test eax, eax
        if (R.zf) { pc = 0x75539c; continue; } // 755392: je 0x75539c
        pc = 0x755394; continue;
      case 0x755394:
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0xf); // 755394: mov dword ptr [esp + 8], 0xf
        pc = 0x75539c; continue;
      case 0x75539c:
        R.eax = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 75539c: mov eax, dword ptr [esp + 0x10c]
        R.push((R.ebx >>> 0)); // 7553a3: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7553a4: xor ebx, ebx
        R.push((R.ebp >>> 0)); // 7553a6: push ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7553a7: test eax, eax
        if (R.zf) { pc = 0x7554bf; continue; } // 7553a9: je 0x7554bf
        pc = 0x7553af; continue;
      case 0x7553af:
        R.ebp = (((R.m.u8(((R.esp + 0x118) | 0) >>> 0)) << 24 >> 24)) | 0; // 7553af: movsx ebp, byte ptr [esp + 0x118]
        R.edi = ((R.eax >>> 0)) | 0; // 7553b7: mov edi, eax
        pc = 0x7553b9; continue;
      case 0x7553b9:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 7553b9: cmp ebx, ebp
        if (!R.cL) { pc = 0x7554b8; continue; } // 7553bb: jge 0x7554b8
        pc = 0x7553c1; continue;
      case 0x7553c1:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7553c1: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7553c3: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7553c9: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7553cb: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7553ce: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7553d1: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 7553d3: mov eax, dword ptr [esp + 0x110]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7553da: mov eax, dword ptr [eax]
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 7553dc: lea esi, [edx + ecx*4]
        R.ecx = (R.m.u32(((0x9d0118) | 0) >>> 0)) | 0; // 7553df: mov ecx, dword ptr [0x9d0118]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7553e5: cmp eax, ecx
        if (R.zf) { pc = 0x7553f1; continue; } // 7553e7: je 0x7553f1
        pc = 0x7553e9; continue;
      case 0x7553e9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d011c) | 0) >>> 0), 32); // 7553e9: cmp eax, dword ptr [0x9d011c]
        if (!R.zf) { pc = 0x755407; continue; } // 7553ef: jne 0x755407
        pc = 0x7553f1; continue;
      case 0x7553f1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7553f1: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7553f3: cmp eax, ecx
        if (R.zf) { pc = 0x7554a3; continue; } // 7553f5: je 0x7554a3
        pc = 0x7553fb; continue;
      case 0x7553fb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d011c) | 0) >>> 0), 32); // 7553fb: cmp eax, dword ptr [0x9d011c]
        if (R.zf) { pc = 0x7554a3; continue; } // 755401: je 0x7554a3
        pc = 0x755407; continue;
      case 0x755407:
        R.ecx = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 755407: mov ecx, dword ptr [esp + 0x110]
        R.push((R.esi >>> 0)); // 75540e: push esi
        R.push((R.ecx >>> 0)); // 75540f: push ecx
        R.call(0x4b02e0, { n: 2, thisEcx: false, calleeClean: false }); // 755410: call 0x4b02e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 755415: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 755418: test al, al
        if (R.zf) { pc = 0x755434; continue; } // 75541a: je 0x755434
        pc = 0x75541c; continue;
      case 0x75541c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75541c: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 755420: mov esi, dword ptr [esp + 0x10c]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 755427: add eax, 0xa
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 75542a: inc ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 75542b: mov dword ptr [esp + 0x10], eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 75542f: add edi, 4
        pc = 0x7553b9; continue; // 755432: jmp 0x7553b9
      case 0x755434:
        R.eax = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 755434: mov eax, dword ptr [esp + 0x110]
        R.ecx = (R.m.u32(((R.esi + 0xb3) | 0) >>> 0)) | 0; // 75543b: mov ecx, dword ptr [esi + 0xb3]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 755441: cmp eax, ecx
        if (R.zf) { pc = 0x755488; continue; } // 755443: je 0x755488
        pc = 0x755445; continue;
      case 0x755445:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xb7) | 0) >>> 0), 32); // 755445: cmp eax, dword ptr [esi + 0xb7]
        if (R.zf) { pc = 0x755488; continue; } // 75544b: je 0x755488
        pc = 0x75544d; continue;
      case 0x75544d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xbb) | 0) >>> 0), 32); // 75544d: cmp eax, dword ptr [esi + 0xbb]
        if (R.zf) { pc = 0x755488; continue; } // 755453: je 0x755488
        pc = 0x755455; continue;
      case 0x755455:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 755455: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755458: test eax, eax
        if (R.zf) { pc = 0x7554a8; continue; } // 75545a: je 0x7554a8
        pc = 0x75545c; continue;
      case 0x75545c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75545c: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 75545e: mov ecx, dword ptr [0x9cf764]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 755464: cmp edx, ecx
        if (R.zf) { pc = 0x7554a8; continue; } // 755466: je 0x7554a8
        pc = 0x755468; continue;
      case 0x755468:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x57) | 0) >>> 0), 32); // 755468: cmp eax, dword ptr [esi + 0x57]
        if (!R.zf) { pc = 0x7554a8; continue; } // 75546b: jne 0x7554a8
        pc = 0x75546d; continue;
      case 0x75546d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75546d: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 755471: mov esi, dword ptr [esp + 0x10c]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 755478: add eax, 5
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 75547b: inc ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 75547c: mov dword ptr [esp + 0x10], eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 755480: add edi, 4
        pc = 0x7553b9; continue; // 755483: jmp 0x7553b9
      case 0x755488:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 755488: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 75548c: mov esi, dword ptr [esp + 0x10c]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 755493: add eax, 0xf
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 755496: inc ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 755497: mov dword ptr [esp + 0x10], eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 75549b: add edi, 4
        pc = 0x7553b9; continue; // 75549e: jmp 0x7553b9
      case 0x7554a3:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x64, 32)); // 7554a3: add dword ptr [esp + 0x10], 0x64
        pc = 0x7554a8; continue;
      case 0x7554a8:
        R.esi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 7554a8: mov esi, dword ptr [esp + 0x10c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7554af: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 7554b0: add edi, 4
        pc = 0x7553b9; continue; // 7554b3: jmp 0x7553b9
      case 0x7554b8:
        R.edi = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 7554b8: mov edi, dword ptr [esp + 0x110]
        pc = 0x7554bf; continue;
      case 0x7554bf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7554bf: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 7554c3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7554c4: call 0x90cfc0
        R.push(0xa); // 7554c9: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 7554cb: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7554cd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7554d2: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7554d5: cmp ebx, eax
        if (R.cLE) { pc = 0x7554e5; continue; } // 7554d7: jle 0x7554e5
        pc = 0x7554d9; continue;
      case 0x7554d9:
        R.push(0x1); // 7554d9: push 1
        R.push((R.esi >>> 0)); // 7554db: push esi
        R.push((R.edi >>> 0)); // 7554dc: push edi
        R.call(0x547940, { n: 3, thisEcx: false, calleeClean: false }); // 7554dd: call 0x547940
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7554e2: add esp, 0xc
        pc = 0x7554e5; continue;
      case 0x7554e5:
        R.push(0x0); // 7554e5: push 0
        R.push((R.esi >>> 0)); // 7554e7: push esi
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 7554e8: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7554ed: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7554f0: test eax, eax
        if (R.zf) { pc = 0x755508; continue; } // 7554f2: je 0x755508
        pc = 0x7554f4; continue;
      case 0x7554f4:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7554f4: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 7554f8: mov ebp, dword ptr [esp + 0x110]
        R.eax = (R.sub((R.eax >>> 0), 0x19, 32)) | 0; // 7554ff: sub eax, 0x19
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 755502: mov dword ptr [esp + 0x10], eax
        pc = 0x755564; continue; // 755506: jmp 0x755564
      case 0x755508:
        R.ebp = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 755508: mov ebp, dword ptr [esp + 0x110]
        R.ecx = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 75550f: mov ecx, dword ptr [esp + 0x10c]
        R.push((R.ebp >>> 0)); // 755516: push ebp
        R.push((R.ecx >>> 0)); // 755517: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 755518: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 75551e: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 755523: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 755525: test esi, esi
        if (!R.zf) { pc = 0x755532; continue; } // 755527: jne 0x755532
        pc = 0x755529; continue;
      case 0x755529:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 755529: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), 0xf, 32)) | 0; // 75552d: sub eax, 0xf
        pc = 0x755560; continue; // 755530: jmp 0x755560
      case 0x755532:
        R.ecx = ((R.esi >>> 0)) | 0; // 755532: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 755534: call 0x867d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 755539: test al, al
        if (R.zf) { pc = 0x755542; continue; } // 75553b: je 0x755542
        pc = 0x75553d; continue;
      case 0x75553d:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0xa, 32)); // 75553d: sub dword ptr [esp + 0x10], 0xa
        pc = 0x755542; continue;
      case 0x755542:
        R.ecx = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 755542: movsx ecx, byte ptr [esi + 0x3d]
        R.eax = (0x66666667) | 0; // 755546: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 75554b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 75554d: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 755550: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 755552: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 755555: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 755557: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 75555b: movsx ecx, dl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 75555e: add eax, ecx
        pc = 0x755560; continue;
      case 0x755560:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 755560: mov dword ptr [esp + 0x10], eax
        pc = 0x755564; continue;
      case 0x755564:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 755564: mov eax, dword ptr [esp + 0x10]
        R.edi = (0x5) | 0; // 755568: mov edi, 5
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75556d: cmp eax, edi
        if (!R.cL) { pc = 0x755575; continue; } // 75556f: jge 0x755575
        pc = 0x755571; continue;
      case 0x755571:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 755571: mov dword ptr [esp + 0x10], edi
        pc = 0x755575; continue;
      case 0x755575:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 755575: lea edx, [esp + 0x1c]
        R.push(0x0); // 755579: push 0
        R.push((R.edx >>> 0)); // 75557b: push edx
        R.push((R.ebp >>> 0)); // 75557c: push ebp
        R.call(0x541f90, { n: 0, thisEcx: false, calleeClean: false }); // 75557d: call 0x541f90
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 755582: mov eax, dword ptr [ebp + 0xbf]
        R.push(0x0); // 755588: push 0
        R.push(0x0); // 75558a: push 0
        R.push(0x1); // 75558c: push 1
        R.push(0x0); // 75558e: push 0
        R.push((R.ebp >>> 0)); // 755590: push ebp
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, (R.eax >>> 0)); // 755591: mov dword ptr [esp + 0x104], eax
        R.call(0x600a50, { n: 8, thisEcx: false, calleeClean: false }); // 755598: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 75559d: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7555a0: test eax, eax
        if (!R.zf) { pc = 0x7555c6; continue; } // 7555a2: jne 0x7555c6
        pc = 0x7555a4; continue;
      case 0x7555a4:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7555a4: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7555aa: test eax, eax
        if (R.zf) { pc = 0x7555be; continue; } // 7555ac: je 0x7555be
        pc = 0x7555ae; continue;
      case 0x7555ae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7555ae: mov cl, byte ptr [eax + 0x3d]
        R.push((R.ecx >>> 0)); // 7555b1: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 7555b2: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7555b7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7555ba: test eax, eax
        if (!R.zf) { pc = 0x7555c6; continue; } // 7555bc: jne 0x7555c6
        pc = 0x7555be; continue;
      case 0x7555be:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7555be: mov eax, dword ptr [ebp + 0xcf]
        pc = 0x7555c8; continue; // 7555c4: jmp 0x7555c8
      case 0x7555c6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7555c6: xor eax, eax
        pc = 0x7555c8; continue;
      case 0x7555c8:
        R.edx = (R.m.u32(((R.ebp + 0xd3) | 0) >>> 0)) | 0; // 7555c8: mov edx, dword ptr [ebp + 0xd3]
        R.ecx = ((R.edi >>> 0)) | 0; // 7555ce: mov ecx, edi
        R.esi = (((R.ebp + 0x19f) | 0)) | 0; // 7555d0: lea esi, [ebp + 0x19f]
        R.edi = (((R.esp + 0xf0) | 0)) | 0; // 7555d6: lea edi, [esp + 0xf0]
        R.m.w32(((R.esp + 0xe8) | 0) >>> 0, (R.eax >>> 0)); // 7555dd: mov dword ptr [esp + 0xe8], eax
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, (R.edx >>> 0)); // 7555e4: mov dword ptr [esp + 0xec], edx
        R.str('rep movsd'); // 7555eb: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7555ed: lea eax, [esp + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x39); // 7555f1: mov dword ptr [esp + 0x18], 0x39
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7555f9: mov dword ptr [esp + 0x14], eax
        R.edi = ((R.eax >>> 0)) | 0; // 7555fd: mov edi, eax
        pc = 0x7555ff; continue;
      case 0x7555ff:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7555ff: mov eax, dword ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 755601: mov bl, 0xa
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755603: test eax, eax
        if (R.zf) { pc = 0x755837; continue; } // 755605: je 0x755837
        pc = 0x75560b; continue;
      case 0x75560b:
        R.esi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 75560b: mov esi, dword ptr [esp + 0x10c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 755612: cmp eax, esi
        if (R.zf) { pc = 0x755837; continue; } // 755614: je 0x755837
        pc = 0x75561a; continue;
      case 0x75561a:
        R.ecx = (R.m.u32(((R.eax + 0x65) | 0) >>> 0)) | 0; // 75561a: mov ecx, dword ptr [eax + 0x65]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75561d: test ecx, ecx
        if (R.zf) { pc = 0x755837; continue; } // 75561f: je 0x755837
        pc = 0x755625; continue;
      case 0x755625:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 755625: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 755628: test ecx, ecx
        if (R.zf) { pc = 0x755637; continue; } // 75562a: je 0x755637
        pc = 0x75562c; continue;
      case 0x75562c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75562c: mov bl, byte ptr [ecx + 0x1d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 75562f: add bl, 0xa
        pc = 0x7556d1; continue; // 755632: jmp 0x7556d1
      case 0x755637:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 755637: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75563a: test ecx, ecx
        if (R.zf) { pc = 0x7556d1; continue; } // 75563c: je 0x7556d1
        pc = 0x755642; continue;
      case 0x755642:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x14, 8); // 755642: cmp byte ptr [esi + 0x18], 0x14
        if (R.cLE) { pc = 0x75565a; continue; } // 755646: jle 0x75565a
        pc = 0x755648; continue;
      case 0x755648:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x17, 8); // 755648: cmp byte ptr [eax + 0x18], 0x17
        if (!R.cL) { pc = 0x75565a; continue; } // 75564c: jge 0x75565a
        pc = 0x75564e; continue;
      case 0x75564e:
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x109a, 16); // 75564e: cmp word ptr [ecx + 0xb], 0x109a
        if (R.cL) { pc = 0x755837; continue; } // 755654: jl 0x755837
        pc = 0x75565a; continue;
      case 0x75565a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75565a: mov bl, byte ptr [eax + 0x5d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75565d: mov cl, byte ptr [eax + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 755660: add bl, 0xa
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 755663: cmp cl, 0x14
        if (!R.cL) { pc = 0x75566b; continue; } // 755666: jge 0x75566b
        pc = 0x755668; continue;
      case 0x755668:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 755668: add bl, 0xfb
        pc = 0x75566b; continue;
      case 0x75566b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75566b: mov cl, byte ptr [eax + 0x5b]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 75566e: cmp cl, 0x14
        if (!R.zf) { pc = 0x755677; continue; } // 755671: jne 0x755677
        pc = 0x755673; continue;
      case 0x755673:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 755673: inc bl
        pc = 0x7556d1; continue; // 755675: jmp 0x7556d1
      case 0x755677:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 755677: cmp cl, 1
        if (!R.zf) { pc = 0x7556a5; continue; } // 75567a: jne 0x7556a5
        pc = 0x75567c; continue;
      case 0x75567c:
        R.push(0x0); // 75567c: push 0
        R.push((R.eax >>> 0)); // 75567e: push eax
        R.call(0x544600, { n: 2, thisEcx: false, calleeClean: false }); // 75567f: call 0x544600
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 755684: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755687: test eax, eax
        if (R.zf) { pc = 0x755690; continue; } // 755689: je 0x755690
        pc = 0x75568b; continue;
      case 0x75568b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf1, 8)) & 0xff) << 0)) | 0; // 75568b: add bl, 0xf1
        pc = 0x755693; continue; // 75568e: jmp 0x755693
      case 0x755690:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf6, 8)) & 0xff) << 0)) | 0; // 755690: add bl, 0xf6
        pc = 0x755693; continue;
      case 0x755693:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 755693: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 755695: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1676, 16); // 755698: cmp word ptr [ecx + 0xb], 0x1676
        if (R.cLE) { pc = 0x7556d1; continue; } // 75569e: jle 0x7556d1
        pc = 0x7556a0; continue;
      case 0x7556a0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf6, 8)) & 0xff) << 0)) | 0; // 7556a0: add bl, 0xf6
        pc = 0x7556d1; continue; // 7556a3: jmp 0x7556d1
      case 0x7556a5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 7556a5: cmp cl, 6
        if (!R.cL) { pc = 0x7556d1; continue; } // 7556a8: jge 0x7556d1
        pc = 0x7556aa; continue;
      case 0x7556aa:
        R.push(0x0); // 7556aa: push 0
        R.push((R.eax >>> 0)); // 7556ac: push eax
        R.call(0x544600, { n: 2, thisEcx: false, calleeClean: false }); // 7556ad: call 0x544600
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7556b2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7556b5: test eax, eax
        if (R.zf) { pc = 0x7556be; continue; } // 7556b7: je 0x7556be
        pc = 0x7556b9; continue;
      case 0x7556b9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf6, 8)) & 0xff) << 0)) | 0; // 7556b9: add bl, 0xf6
        pc = 0x7556c1; continue; // 7556bc: jmp 0x7556c1
      case 0x7556be:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 7556be: add bl, 0xfb
        pc = 0x7556c1; continue;
      case 0x7556c1:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7556c1: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 7556c3: mov edx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1676, 16); // 7556c6: cmp word ptr [edx + 0xb], 0x1676
        if (R.cLE) { pc = 0x7556d1; continue; } // 7556cc: jle 0x7556d1
        pc = 0x7556ce; continue;
      case 0x7556ce:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 7556ce: add bl, 0xfb
        pc = 0x7556d1; continue;
      case 0x7556d1:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x108) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7556d1: mov dx, word ptr [esp + 0x108]
        R.sub(((R.edx >>> 0) & 0xffff), 0x20, 16); // 7556d9: cmp dx, 0x20
        if (!R.zf) { pc = 0x7556ee; continue; } // 7556dd: jne 0x7556ee
        pc = 0x7556df; continue;
      case 0x7556df:
        R.sub(R.m.u8(((R.eax + 0x59) | 0) >>> 0), 0xf, 8); // 7556df: cmp byte ptr [eax + 0x59], 0xf
        if (R.cLE) { pc = 0x7556ee; continue; } // 7556e3: jle 0x7556ee
        pc = 0x7556e5; continue;
      case 0x7556e5:
        R.sub(R.m.u8(((R.eax + 0x5d) | 0) >>> 0), 0x6, 8); // 7556e5: cmp byte ptr [eax + 0x5d], 6
        if (!R.cL) { pc = 0x7556ee; continue; } // 7556e9: jge 0x7556ee
        pc = 0x7556eb; continue;
      case 0x7556eb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 7556eb: add bl, 0xfb
        pc = 0x7556ee; continue;
      case 0x7556ee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7556ee: mov cl, byte ptr [eax + 0x59]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 7556f1: cmp cl, 0xf
        if (R.cLE) { pc = 0x755701; continue; } // 7556f4: jle 0x755701
        pc = 0x7556f6; continue;
      case 0x7556f6:
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0x14, 8); // 7556f6: cmp byte ptr [eax + 0x5b], 0x14
        if (R.zf) { pc = 0x755701; continue; } // 7556fa: je 0x755701
        pc = 0x7556fc; continue;
      case 0x7556fc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 7556fc: add bl, 0xfe
        pc = 0x755709; continue; // 7556ff: jmp 0x755709
      case 0x755701:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 755701: cmp cl, 5
        if (!R.cL) { pc = 0x755709; continue; } // 755704: jge 0x755709
        pc = 0x755706; continue;
      case 0x755706:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 755706: add bl, 2
        pc = 0x755709; continue;
      case 0x755709:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1e, 16); // 755709: cmp dx, 0x1e
        if (!R.zf) { pc = 0x75571f; continue; } // 75570d: jne 0x75571f
        pc = 0x75570f; continue;
      case 0x75570f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75570f: mov cl, byte ptr [eax + 0x5b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 755712: cmp cl, 0xf
        if (R.cLE) { pc = 0x755732; continue; } // 755715: jle 0x755732
        pc = 0x755717; continue;
      case 0x755717:
        R.sub(R.m.u8(((R.eax + 0x5a) | 0) >>> 0), 0xf, 8); // 755717: cmp byte ptr [eax + 0x5a], 0xf
        if (!R.cL) { pc = 0x75571f; continue; } // 75571b: jge 0x75571f
        pc = 0x75571d; continue;
      case 0x75571d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 75571d: dec bl
        pc = 0x75571f; continue;
      case 0x75571f:
        R.push((R.eax >>> 0)); // 75571f: push eax
        R.push((R.esi >>> 0)); // 755720: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 755721: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 755726: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755729: test eax, eax
        if (R.zf) { pc = 0x755753; continue; } // 75572b: je 0x755753
        pc = 0x75572d; continue;
      case 0x75572d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x19, 8)) & 0xff) << 0)) | 0; // 75572d: add bl, 0x19
        pc = 0x755772; continue; // 755730: jmp 0x755772
      case 0x755732:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 755732: cmp cl, 6
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755735: mov cl, byte ptr [eax + 0x5a]
        if (!R.cL) { pc = 0x755749; continue; } // 755738: jge 0x755749
        pc = 0x75573a; continue;
      case 0x75573a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 75573a: cmp cl, 6
        if (!R.cL) { pc = 0x755744; continue; } // 75573d: jge 0x755744
        pc = 0x75573f; continue;
      case 0x75573f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf6, 8)) & 0xff) << 0)) | 0; // 75573f: add bl, 0xf6
        pc = 0x75571f; continue; // 755742: jmp 0x75571f
      case 0x755744:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 755744: add bl, 0xfb
        pc = 0x75571f; continue; // 755747: jmp 0x75571f
      case 0x755749:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 755749: cmp cl, 0xf
        if (!R.cL) { pc = 0x75571d; continue; } // 75574c: jge 0x75571d
        pc = 0x75574e; continue;
      case 0x75574e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 75574e: add bl, 0xfd
        pc = 0x75571f; continue; // 755751: jmp 0x75571f
      case 0x755753:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 755753: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 755755: push eax
        R.push((R.esi >>> 0)); // 755756: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 755757: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75575c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75575f: test eax, eax
        if (R.zf) { pc = 0x755772; continue; } // 755761: je 0x755772
        pc = 0x755763; continue;
      case 0x755763:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755763: mov cl, byte ptr [esi + 0x5b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8)) & 0xff) << 0)) | 0; // 755766: sub cl, 0x19
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 755769: add bl, cl
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 75576b: cmp bl, 0xf
        if (R.cLE) { pc = 0x755772; continue; } // 75576e: jle 0x755772
        pc = 0x755770; continue;
      case 0x755770:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 755770: mov bl, 0xf
        pc = 0x755772; continue;
      case 0x755772:
        R.push((R.ebp >>> 0)); // 755772: push ebp
        R.push((R.esi >>> 0)); // 755773: push esi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 755774: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 755779: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75577c: test eax, eax
        if (R.zf) { pc = 0x755785; continue; } // 75577e: je 0x755785
        pc = 0x755780; continue;
      case 0x755780:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 755780: add bl, 5
        pc = 0x755796; continue; // 755783: jmp 0x755796
      case 0x755785:
        R.push((R.ebp >>> 0)); // 755785: push ebp
        R.push((R.esi >>> 0)); // 755786: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 755787: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75578c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75578f: test eax, eax
        if (R.zf) { pc = 0x755796; continue; } // 755791: je 0x755796
        pc = 0x755793; continue;
      case 0x755793:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 755793: add bl, 0xfb
        pc = 0x755796; continue;
      case 0x755796:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 755796: cmp bl, 5
        if (!R.cL) { pc = 0x75579d; continue; } // 755799: jge 0x75579d
        pc = 0x75579b; continue;
      case 0x75579b:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 75579b: mov bl, 5
        pc = 0x75579d; continue;
      case 0x75579d:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75579d: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 7557a1: push edx
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7557a2: movsx edi, bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7557a5: call 0x90cfc0
        R.push((R.edi >>> 0)); // 7557aa: push edi
        R.esi = ((R.eax >>> 0)) | 0; // 7557ab: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7557ad: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7557b2: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7557b5: cmp esi, eax
        if (R.cLE) { pc = 0x755837; continue; } // 7557b7: jle 0x755837
        pc = 0x7557b9; continue;
      case 0x7557b9:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7557b9: mov esi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 7557bd: mov eax, dword ptr [esp + 0x10c]
        R.push(0x1); // 7557c4: push 1
        R.push((R.eax >>> 0)); // 7557c6: push eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7557c7: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 7557c9: push ecx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 7557ca: call 0x547af0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7557cf: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7557d1: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7557d7: add esp, 0xc
        R.push((R.ebp >>> 0)); // 7557da: push ebp
        R.push((R.edx >>> 0)); // 7557db: push edx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 7557dc: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 7557e1: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7557e3: test esi, esi
        if (R.zf) { pc = 0x755837; continue; } // 7557e5: je 0x755837
        pc = 0x7557e7; continue;
      case 0x7557e7:
        R.push((R.edi >>> 0)); // 7557e7: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7557e8: call 0x90cfc0
        R.push(0xa); // 7557ed: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 7557ef: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7557f1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7557f6: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7557f9: cmp ebx, eax
        if (!R.cL) { pc = 0x755837; continue; } // 7557fb: jge 0x755837
        pc = 0x7557fd; continue;
      case 0x7557fd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x108) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7557fd: mov ax, word ptr [esp + 0x108]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e, 16); // 755805: cmp ax, 0x1e
        if (R.zf) { pc = 0x755829; continue; } // 755809: je 0x755829
        pc = 0x75580b; continue;
      case 0x75580b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 75580b: cmp ax, 0x20
        if (R.zf) { pc = 0x755829; continue; } // 75580f: je 0x755829
        pc = 0x755811; continue;
      case 0x755811:
        R.push((R.edi >>> 0)); // 755811: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 755812: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 755817: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75581a: test eax, eax
        if (R.zf) { pc = 0x755829; continue; } // 75581c: je 0x755829
        pc = 0x75581e; continue;
      case 0x75581e:
        R.push(0x1); // 75581e: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 755820: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 755822: call 0x867560
        pc = 0x755837; continue; // 755827: jmp 0x755837
      case 0x755829:
        R.push(0x0); // 755829: push 0
        R.push(0x800); // 75582b: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 755830: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 755832: call 0x867700
        pc = 0x755837; continue;
      case 0x755837:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 755837: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75583b: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 75583f: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 755842: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 755843: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 755847: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x7555ff; continue; } // 75584b: jne 0x7555ff
        pc = 0x755851; continue;
      case 0x755851:
        R.ebp = (R.pop()) | 0; // 755851: pop ebp
        R.ebx = (R.pop()) | 0; // 755852: pop ebx
        pc = 0x755853; continue;
      case 0x755853:
        R.edi = (R.pop()) | 0; // 755853: pop edi
        R.esi = (R.pop()) | 0; // 755854: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 755855: add esp, 0xf4
        return R.ret(5); // 75585b: ret 0x14
      default: throw new Error(`f_755340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
