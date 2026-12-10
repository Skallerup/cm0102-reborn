// 0x8b2470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 541f90=3, 5e8290=9, 62c660=2tc, 8b2880=2tc, 8b4f60=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b2470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b2470;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b2470:
        R.esp = (R.sub((R.esp >>> 0), 0x4d0, 32)) | 0; // 8b2470: sub esp, 0x4d0
        R.eax = (R.m.u32(((R.esp + 0x4d8) | 0) >>> 0)) | 0; // 8b2476: mov eax, dword ptr [esp + 0x4d8]
        R.push((R.ebx >>> 0)); // 8b247d: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8b247e: xor ebx, ebx
        R.push((R.ebp >>> 0)); // 8b2480: push ebp
        R.push((R.esi >>> 0)); // 8b2481: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8b2482: cmp eax, ebx
        R.push((R.edi >>> 0)); // 8b2484: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8b2485: mov ebp, ecx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 8b2487: mov byte ptr [esp + 0x12], 0xff
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 8b248c: mov byte ptr [esp + 0x13], 0xff
        if (R.zf) { pc = 0x8b257d; continue; } // 8b2491: je 0x8b257d
        pc = 0x8b2497; continue;
      case 0x8b2497:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8b2497: lea ecx, [esp + 0x18]
        R.push((R.ebx >>> 0)); // 8b249b: push ebx
        R.push((R.ecx >>> 0)); // 8b249c: push ecx
        R.push((R.eax >>> 0)); // 8b249d: push eax
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 8b249e: call 0x541f90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b24a3: add esp, 0xc
        R.edi = (((R.esp + 0x18) | 0)) | 0; // 8b24a6: lea edi, [esp + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 8b24aa: mov dword ptr [esp + 0x14], 0x32
        pc = 0x8b24b2; continue;
      case 0x8b24b2:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b24b2: mov esi, dword ptr [edi]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8b24b4: cmp esi, ebx
        if (R.zf) { pc = 0x8b256b; continue; } // 8b24b6: je 0x8b256b
        pc = 0x8b24bc; continue;
      case 0x8b24bc:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b24bc: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8b24c2: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8b24c4: cmp eax, edx
        if (!R.cL) { pc = 0x8b256b; continue; } // 8b24c6: jge 0x8b256b
        pc = 0x8b24cc; continue;
      case 0x8b24cc:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b24cc: mov ecx, dword ptr [0xb63d28]
        R.push(0x32); // 8b24d2: push 0x32
        R.push((R.esi >>> 0)); // 8b24d4: push esi
        R.call(0x62c660, { n: 2, thisEcx: true, calleeClean: true }); // 8b24d5: call 0x62c660
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b24da: mov eax, dword ptr [esi + 0x61]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8b24dd: cmp eax, ebx
        if (!R.zf) { pc = 0x8b2545; continue; } // 8b24df: jne 0x8b2545
        pc = 0x8b24e1; continue;
      case 0x8b24e1:
        R.eax = (((R.esp + 0x2e0) | 0)) | 0; // 8b24e1: lea eax, [esp + 0x2e0]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 8b24e8: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 8b24ef: push eax
        R.push((R.ecx >>> 0)); // 8b24f0: push ecx
        R.push((R.ebx >>> 0)); // 8b24f1: push ebx
        R.push((R.ebx >>> 0)); // 8b24f2: push ebx
        R.push(0xa8ccd0); // 8b24f3: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b24f8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b24fd: add esp, 0x14
        R.edx = (((R.esp + 0x2e0) | 0)) | 0; // 8b2500: lea edx, [esp + 0x2e0]
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 8b2507: lea eax, [esp + 0xe0]
        R.push(0x34c); // 8b250e: push 0x34c
        R.push((R.edx >>> 0)); // 8b2513: push edx
        R.push((R.eax >>> 0)); // 8b2514: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b2515: call 0x90d130
        R.push((R.eax >>> 0)); // 8b251a: push eax
        R.push(0x9870e8); // 8b251b: push 0x9870e8
        R.push(0xae24d0); // 8b2520: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b2525: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8b252a: push ebx
        R.push(0xae24d0); // 8b252b: push 0xae24d0
        R.push(0x9870e0); // 8b2530: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b2535: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b253a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8b253d: mov dword ptr [0xb67a34], ebx
        pc = 0x8b256b; continue; // 8b2543: jmp 0x8b256b
      case 0x8b2545:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2545: mov cl, byte ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b2548: mov eax, dword ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 8b254a: cmp cl, 0xf
        if (R.cL) { pc = 0x8b255e; continue; } // 8b254d: jl 0x8b255e
        pc = 0x8b254f; continue;
      case 0x8b254f:
        R.edx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b254f: mov edx, dword ptr [ebp + 0x651d]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b2555: lea ecx, [eax + eax*2]
        R.m.w8(((R.edx + R.ecx * 2) | 0) >>> 0, 0x6); // 8b2558: mov byte ptr [edx + ecx*2], 6
        pc = 0x8b256b; continue; // 8b255c: jmp 0x8b256b
      case 0x8b255e:
        R.ecx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b255e: mov ecx, dword ptr [ebp + 0x651d]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b2564: lea eax, [eax + eax*2]
        R.m.w8(((R.ecx + R.eax * 2) | 0) >>> 0, 0x1); // 8b2567: mov byte ptr [ecx + eax*2], 1
        pc = 0x8b256b; continue;
      case 0x8b256b:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b256b: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8b256f: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b2572: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8b2573: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x8b24b2; continue; } // 8b2577: jne 0x8b24b2
        pc = 0x8b257d; continue;
      case 0x8b257d:
        R.edi = (R.m.u32(((R.esp + 0x4ec) | 0) >>> 0)) | 0; // 8b257d: mov edi, dword ptr [esp + 0x4ec]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8b2584: cmp edi, ebx
        if (R.zf) { pc = 0x8b2866; continue; } // 8b2586: je 0x8b2866
        pc = 0x8b258c; continue;
      case 0x8b258c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b258c: xor bl, bl
        pc = 0x8b258e; continue;
      case 0x8b258e:
        R.esi = (R.m.u32(((R.esp + 0x4e4) | 0) >>> 0)) | 0; // 8b258e: mov esi, dword ptr [esp + 0x4e4]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b2595: mov eax, dword ptr [0xae2364]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b259a: mov cl, bl
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32)) | 0; // 8b259c: sub eax, dword ptr [esi]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b259e: dec eax
        if (R.sf) { pc = 0x8b25ca; continue; } // 8b259f: js 0x8b25ca
        pc = 0x8b25a1; continue;
      case 0x8b25a1:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b25a1: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b25ca; continue; } // 8b25a4: jge 0x8b25ca
        pc = 0x8b25a6; continue;
      case 0x8b25a6:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8b25a6: test bl, bl
        if (R.cL) { pc = 0x8b25af; continue; } // 8b25a8: jl 0x8b25af
        pc = 0x8b25aa; continue;
      case 0x8b25aa:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b25aa: cmp bl, 0xa
        if (R.cL) { pc = 0x8b25b1; continue; } // 8b25ad: jl 0x8b25b1
        pc = 0x8b25af; continue;
      case 0x8b25af:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b25af: mov cl, 1
        pc = 0x8b25b1; continue;
      case 0x8b25b1:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b25b1: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b25b4: movsx eax, cl
        R.ecx = (((R.eax + R.edx * 2 + 0x7) | 0)) | 0; // 8b25b7: lea ecx, [eax + edx*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b25bb: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b25bd: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b25c0: sub eax, ecx
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b25c2: lea ecx, [ebp + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b25c6: add eax, ecx
        pc = 0x8b2630; continue; // 8b25c8: jmp 0x8b2630
      case 0x8b25ca:
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 8b25ca: lea edx, [esp + 0xe0]
        R.eax = (((R.esp + 0x2e0) | 0)) | 0; // 8b25d1: lea eax, [esp + 0x2e0]
        R.push((R.edx >>> 0)); // 8b25d8: push edx
        R.push((R.eax >>> 0)); // 8b25d9: push eax
        R.push(0x0); // 8b25da: push 0
        R.push(0x0); // 8b25dc: push 0
        R.push(0xa8ccd0); // 8b25de: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b25e3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b25e8: add esp, 0x14
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 8b25eb: lea ecx, [esp + 0xe0]
        R.edx = (((R.esp + 0x2e0) | 0)) | 0; // 8b25f2: lea edx, [esp + 0x2e0]
        R.push(0x68f); // 8b25f9: push 0x68f
        R.push((R.ecx >>> 0)); // 8b25fe: push ecx
        R.push((R.edx >>> 0)); // 8b25ff: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b2600: call 0x90d130
        R.push((R.eax >>> 0)); // 8b2605: push eax
        R.push(0x9870e8); // 8b2606: push 0x9870e8
        R.push(0xae24d0); // 8b260b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b2610: call 0x944c9f
        R.push(0x0); // 8b2615: push 0
        R.push(0xae24d0); // 8b2617: push 0xae24d0
        R.push(0x9870e0); // 8b261c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b2621: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b2626: add esp, 0x24
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b2629: xor eax, eax
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.eax >>> 0)); // 8b262b: mov dword ptr [0xb67a34], eax
        pc = 0x8b2630; continue;
      case 0x8b2630:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x6, 8); // 8b2630: cmp byte ptr [eax + 0x15], 6
        if (!R.zf) { pc = 0x8b263f; continue; } // 8b2634: jne 0x8b263f
        pc = 0x8b2636; continue;
      case 0x8b2636:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b2636: mov byte ptr [esp + 0x13], bl
        pc = 0x8b26eb; continue; // 8b263a: jmp 0x8b26eb
      case 0x8b263f:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b263f: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8b2644: mov edx, dword ptr [esi]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2646: sub eax, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b2648: mov cl, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b264a: dec eax
        if (R.sf) { pc = 0x8b2676; continue; } // 8b264b: js 0x8b2676
        pc = 0x8b264d; continue;
      case 0x8b264d:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b264d: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b2676; continue; } // 8b2650: jge 0x8b2676
        pc = 0x8b2652; continue;
      case 0x8b2652:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8b2652: test bl, bl
        if (R.cL) { pc = 0x8b265b; continue; } // 8b2654: jl 0x8b265b
        pc = 0x8b2656; continue;
      case 0x8b2656:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b2656: cmp bl, 0xa
        if (R.cL) { pc = 0x8b265d; continue; } // 8b2659: jl 0x8b265d
        pc = 0x8b265b; continue;
      case 0x8b265b:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b265b: mov cl, 1
        pc = 0x8b265d; continue;
      case 0x8b265d:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b265d: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b2660: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2 + 0x7) | 0)) | 0; // 8b2663: lea ecx, [ecx + eax*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b2667: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b2669: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b266c: sub eax, ecx
        R.edx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b266e: lea edx, [ebp + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2672: add eax, edx
        pc = 0x8b26e1; continue; // 8b2674: jmp 0x8b26e1
      case 0x8b2676:
        R.eax = (((R.esp + 0x1e0) | 0)) | 0; // 8b2676: lea eax, [esp + 0x1e0]
        R.ecx = (((R.esp + 0x3e0) | 0)) | 0; // 8b267d: lea ecx, [esp + 0x3e0]
        R.push((R.eax >>> 0)); // 8b2684: push eax
        R.push((R.ecx >>> 0)); // 8b2685: push ecx
        R.push(0x0); // 8b2686: push 0
        R.push(0x0); // 8b2688: push 0
        R.push(0xa8ccd0); // 8b268a: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b268f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b2694: add esp, 0x14
        R.edx = (((R.esp + 0x1e0) | 0)) | 0; // 8b2697: lea edx, [esp + 0x1e0]
        R.eax = (((R.esp + 0x3e0) | 0)) | 0; // 8b269e: lea eax, [esp + 0x3e0]
        R.push(0x68f); // 8b26a5: push 0x68f
        R.push((R.edx >>> 0)); // 8b26aa: push edx
        R.push((R.eax >>> 0)); // 8b26ab: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b26ac: call 0x90d130
        R.push((R.eax >>> 0)); // 8b26b1: push eax
        R.push(0x9870e8); // 8b26b2: push 0x9870e8
        R.push(0xae24d0); // 8b26b7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b26bc: call 0x944c9f
        R.push(0x0); // 8b26c1: push 0
        R.push(0xae24d0); // 8b26c3: push 0xae24d0
        R.push(0x9870e0); // 8b26c8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b26cd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b26d2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8b26d5: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b26df: xor eax, eax
        pc = 0x8b26e1; continue;
      case 0x8b26e1:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x1, 8); // 8b26e1: cmp byte ptr [eax + 0x15], 1
        if (!R.zf) { pc = 0x8b26eb; continue; } // 8b26e5: jne 0x8b26eb
        pc = 0x8b26e7; continue;
      case 0x8b26e7:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b26e7: mov byte ptr [esp + 0x12], bl
        pc = 0x8b26eb; continue;
      case 0x8b26eb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b26eb: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b26ed: cmp bl, 0xa
        if (R.cL) { pc = 0x8b258e; continue; } // 8b26f0: jl 0x8b258e
        pc = 0x8b26f6; continue;
      case 0x8b26f6:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8b26f6: xor ebx, ebx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8b26f8: lea ecx, [esp + 0x18]
        R.push((R.ebx >>> 0)); // 8b26fc: push ebx
        R.push((R.ecx >>> 0)); // 8b26fd: push ecx
        R.push((R.edi >>> 0)); // 8b26fe: push edi
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 8b26ff: call 0x541f90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b2704: add esp, 0xc
        R.edi = (((R.esp + 0x18) | 0)) | 0; // 8b2707: lea edi, [esp + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 8b270b: mov dword ptr [esp + 0x14], 0x32
        pc = 0x8b2713; continue;
      case 0x8b2713:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b2713: mov esi, dword ptr [edi]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8b2715: cmp esi, ebx
        if (R.zf) { pc = 0x8b283d; continue; } // 8b2717: je 0x8b283d
        pc = 0x8b271d; continue;
      case 0x8b271d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b271d: mov eax, dword ptr [esi + 0x61]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8b2720: cmp eax, ebx
        if (R.zf) { pc = 0x8b283d; continue; } // 8b2722: je 0x8b283d
        pc = 0x8b2728; continue;
      case 0x8b2728:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8b2728: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b272a: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8b2730: cmp edx, ecx
        if (!R.cL) { pc = 0x8b283d; continue; } // 8b2732: jge 0x8b283d
        pc = 0x8b2738; continue;
      case 0x8b2738:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0xf, 8); // 8b2738: cmp byte ptr [eax + 0xf], 0xf
        if (R.cL) { pc = 0x8b2757; continue; } // 8b273c: jl 0x8b2757
        pc = 0x8b273e; continue;
      case 0x8b273e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b273e: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 8b2742: cmp cl, 0xff
        if (R.zf) { pc = 0x8b2757; continue; } // 8b2745: je 0x8b2757
        pc = 0x8b2747; continue;
      case 0x8b2747:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b2747: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b2749: mov edx, dword ptr [ebp + 0x651d]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b274f: lea eax, [eax + eax*2]
        R.m.w8(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2752: mov byte ptr [edx + eax*2], cl
        pc = 0x8b277a; continue; // 8b2755: jmp 0x8b277a
      case 0x8b2757:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2757: mov cl, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b275b: mov eax, dword ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 8b275d: cmp cl, 0xff
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b2760: lea eax, [eax + eax*2]
        if (R.zf) { pc = 0x8b2770; continue; } // 8b2763: je 0x8b2770
        pc = 0x8b2765; continue;
      case 0x8b2765:
        R.edx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b2765: mov edx, dword ptr [ebp + 0x651d]
        R.m.w8(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b276b: mov byte ptr [edx + eax*2], cl
        pc = 0x8b277a; continue; // 8b276e: jmp 0x8b277a
      case 0x8b2770:
        R.ecx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b2770: mov ecx, dword ptr [ebp + 0x651d]
        R.m.w8(((R.ecx + R.eax * 2) | 0) >>> 0, 0x1); // 8b2776: mov byte ptr [ecx + eax*2], 1
        pc = 0x8b277a; continue;
      case 0x8b277a:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b277a: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b277d: mov ecx, dword ptr [ebp + 0x651d]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8b2783: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x4e4) | 0) >>> 0)) | 0; // 8b2785: mov edx, dword ptr [esp + 0x4e4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b278c: lea eax, [eax + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b278f: mov cl, byte ptr [ecx + eax*2]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b2792: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 8b2797: sub eax, dword ptr [edx]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b2799: dec eax
        if (R.sf) { pc = 0x8b27c5; continue; } // 8b279a: js 0x8b27c5
        pc = 0x8b279c; continue;
      case 0x8b279c:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b279c: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b27c5; continue; } // 8b279f: jge 0x8b27c5
        pc = 0x8b27a1; continue;
      case 0x8b27a1:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8b27a1: test cl, cl
        if (R.cL) { pc = 0x8b27aa; continue; } // 8b27a3: jl 0x8b27aa
        pc = 0x8b27a5; continue;
      case 0x8b27a5:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 8b27a5: cmp cl, 0xa
        if (R.cL) { pc = 0x8b27ac; continue; } // 8b27a8: jl 0x8b27ac
        pc = 0x8b27aa; continue;
      case 0x8b27aa:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b27aa: mov cl, 1
        pc = 0x8b27ac; continue;
      case 0x8b27ac:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b27ac: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b27af: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2 + 0x7) | 0)) | 0; // 8b27b2: lea ecx, [ecx + eax*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b27b6: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b27b8: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b27bb: sub eax, ecx
        R.edx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b27bd: lea edx, [ebp + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b27c1: add eax, edx
        pc = 0x8b2829; continue; // 8b27c3: jmp 0x8b2829
      case 0x8b27c5:
        R.eax = (((R.esp + 0x3e0) | 0)) | 0; // 8b27c5: lea eax, [esp + 0x3e0]
        R.ecx = (((R.esp + 0x1e0) | 0)) | 0; // 8b27cc: lea ecx, [esp + 0x1e0]
        R.push((R.eax >>> 0)); // 8b27d3: push eax
        R.push((R.ecx >>> 0)); // 8b27d4: push ecx
        R.push((R.ebx >>> 0)); // 8b27d5: push ebx
        R.push((R.ebx >>> 0)); // 8b27d6: push ebx
        R.push(0xa8ccd0); // 8b27d7: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b27dc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b27e1: add esp, 0x14
        R.edx = (((R.esp + 0x3e0) | 0)) | 0; // 8b27e4: lea edx, [esp + 0x3e0]
        R.eax = (((R.esp + 0x1e0) | 0)) | 0; // 8b27eb: lea eax, [esp + 0x1e0]
        R.push(0x68f); // 8b27f2: push 0x68f
        R.push((R.edx >>> 0)); // 8b27f7: push edx
        R.push((R.eax >>> 0)); // 8b27f8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b27f9: call 0x90d130
        R.push((R.eax >>> 0)); // 8b27fe: push eax
        R.push(0x9870e8); // 8b27ff: push 0x9870e8
        R.push(0xae24d0); // 8b2804: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b2809: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8b280e: push ebx
        R.push(0xae24d0); // 8b280f: push 0xae24d0
        R.push(0x9870e0); // 8b2814: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b2819: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b281e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8b2821: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b2827: xor eax, eax
        pc = 0x8b2829; continue;
      case 0x8b2829:
        R.ecx = ((R.eax >>> 0)) | 0; // 8b2829: mov ecx, eax
        R.call(0x8b4f60, { n: 0, thisEcx: true, calleeClean: false }); // 8b282b: call 0x8b4f60
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b2830: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 8b2836: push eax
        R.push((R.esi >>> 0)); // 8b2837: push esi
        R.call(0x62c660, { n: 2, thisEcx: true, calleeClean: true }); // 8b2838: call 0x62c660
        pc = 0x8b283d; continue;
      case 0x8b283d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b283d: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8b2841: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b2844: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8b2845: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x8b2713; continue; } // 8b2849: jne 0x8b2713
        pc = 0x8b284f; continue;
      case 0x8b284f:
        R.ecx = (R.m.u32(((R.esp + 0x4e4) | 0) >>> 0)) | 0; // 8b284f: mov ecx, dword ptr [esp + 0x4e4]
        R.edx = (R.m.u32(((R.esp + 0x4ec) | 0) >>> 0)) | 0; // 8b2856: mov edx, dword ptr [esp + 0x4ec]
        R.push((R.ecx >>> 0)); // 8b285d: push ecx
        R.push((R.edx >>> 0)); // 8b285e: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b285f: mov ecx, ebp
        R.call(0x8b2880, { n: 2, thisEcx: true, calleeClean: true }); // 8b2861: call 0x8b2880
        pc = 0x8b2866; continue;
      case 0x8b2866:
        R.edi = (R.pop()) | 0; // 8b2866: pop edi
        R.esi = (R.pop()) | 0; // 8b2867: pop esi
        R.ebp = (R.pop()) | 0; // 8b2868: pop ebp
        R.ebx = (R.pop()) | 0; // 8b2869: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4d0, 32)) | 0; // 8b286a: add esp, 0x4d0
        return R.ret(3); // 8b2870: ret 0xc
      default: throw new Error(`f_8b2470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
