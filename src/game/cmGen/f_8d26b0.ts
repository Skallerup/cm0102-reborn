// 0x8d26b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a580=5tc, 412c80=5tc, 424b90=5tc, 43f0e0=5tc, 518500=5tc, 555460=5tc, 579b30=5tc, 583280=5tc, 5a9950=5tc, 5c1570=5tc, 5dff70=5tc, 5e8290=6, 5eceb0=5tc, 5f9690=5tc, 63c210=5tc, 661380=5tc, 666bd0=5tc, 66e630=5tc, 66f4e0=0, 7936d0=5tc, 7944f0=5tc, 7cd830=5tc, 7d3d80=5tc, 7ec770=5tc, 7f6390=5tc, 859400=5tc, 893d80=5tc, 9020a0=5tc, 90b940=5tc, 90d130=0, 90f080=5tc, 944c9f=7, 944cf1=1, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d26b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d26b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8d26b0:
        R.push(0xffffffff); // 8d26b0: push -1
        R.push(0x964298); // 8d26b2: push 0x964298
        R.eax = (0) | 0; // 8d26b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d26bd: push eax
        /* fs */ // 8d26be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 8d26c5: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 8d26cb: push ebx
        R.push((R.ebp >>> 0)); // 8d26cc: push ebp
        R.push((R.esi >>> 0)); // 8d26cd: push esi
        R.push((R.edi >>> 0)); // 8d26ce: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8d26cf: mov esi, ecx
        R.push(0x19); // 8d26d1: push 0x19
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8d26d3: xor ebx, ebx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d26d5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d26da: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d26dd: mov dword ptr [esp + 0x10], eax
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 8d26e1: or edi, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8d26e4: cmp eax, ebx
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 8d26e6: mov dword ptr [esp + 0x21c], ebx
        if (R.zf) { pc = 0x8d2704; continue; } // 8d26ed: je 0x8d2704
        pc = 0x8d26ef; continue;
      case 0x8d26ef:
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 8d26ef: mov ecx, dword ptr [0x9cfa10]
        R.push((R.ebx >>> 0)); // 8d26f5: push ebx
        R.push(0x2); // 8d26f6: push 2
        R.push((R.ecx >>> 0)); // 8d26f8: push ecx
        R.push((R.edi >>> 0)); // 8d26f9: push edi
        R.push((R.ebx >>> 0)); // 8d26fa: push ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 8d26fb: mov ecx, eax
        R.call(0x583280, { n: 5, thisEcx: true, calleeClean: true }); // 8d26fd: call 0x583280
        pc = 0x8d2706; continue; // 8d2702: jmp 0x8d2706
      case 0x8d2704:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2704: xor eax, eax
        pc = 0x8d2706; continue;
      case 0x8d2706:
        R.ebp = (((R.esi + 0x8ac) | 0)) | 0; // 8d2706: lea ebp, [esi + 0x8ac]
        R.push(0x19); // 8d270c: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d270e: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 8d2715: mov dword ptr [ebp], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2718: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d271d: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2720: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2724: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 8d2726: mov dword ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x8d274a; continue; } // 8d2731: je 0x8d274a
        pc = 0x8d2733; continue;
      case 0x8d2733:
        R.edx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 8d2733: mov edx, dword ptr [0x9cf218]
        R.push(0x0); // 8d2739: push 0
        R.push(0x1); // 8d273b: push 1
        R.push((R.edi >>> 0)); // 8d273d: push edi
        R.push((R.edx >>> 0)); // 8d273e: push edx
        R.push(0x1); // 8d273f: push 1
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2741: mov ecx, eax
        R.call(0x40a580, { n: 5, thisEcx: true, calleeClean: true }); // 8d2743: call 0x40a580
        pc = 0x8d274c; continue; // 8d2748: jmp 0x8d274c
      case 0x8d274a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d274a: xor eax, eax
        pc = 0x8d274c; continue;
      case 0x8d274c:
        R.push(0x19); // 8d274c: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d274e: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8b0) | 0) >>> 0, (R.eax >>> 0)); // 8d2755: mov dword ptr [esi + 0x8b0], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d275b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2760: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2763: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2767: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x2); // 8d2769: mov dword ptr [esp + 0x21c], 2
        if (R.zf) { pc = 0x8d278d; continue; } // 8d2774: je 0x8d278d
        pc = 0x8d2776; continue;
      case 0x8d2776:
        R.ecx = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 8d2776: mov ecx, dword ptr [0x9cf224]
        R.push(0x0); // 8d277c: push 0
        R.push(0x1); // 8d277e: push 1
        R.push((R.edi >>> 0)); // 8d2780: push edi
        R.push((R.ecx >>> 0)); // 8d2781: push ecx
        R.push(0x2); // 8d2782: push 2
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2784: mov ecx, eax
        R.call(0x412c80, { n: 5, thisEcx: true, calleeClean: true }); // 8d2786: call 0x412c80
        pc = 0x8d278f; continue; // 8d278b: jmp 0x8d278f
      case 0x8d278d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d278d: xor eax, eax
        pc = 0x8d278f; continue;
      case 0x8d278f:
        R.push(0x19); // 8d278f: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2791: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8b4) | 0) >>> 0, (R.eax >>> 0)); // 8d2798: mov dword ptr [esi + 0x8b4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d279e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d27a3: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d27a6: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d27aa: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x3); // 8d27ac: mov dword ptr [esp + 0x21c], 3
        if (R.zf) { pc = 0x8d27d0; continue; } // 8d27b7: je 0x8d27d0
        pc = 0x8d27b9; continue;
      case 0x8d27b9:
        R.edx = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 8d27b9: mov edx, dword ptr [0x9cf244]
        R.push(0x0); // 8d27bf: push 0
        R.push(0x1); // 8d27c1: push 1
        R.push((R.edi >>> 0)); // 8d27c3: push edi
        R.push((R.edx >>> 0)); // 8d27c4: push edx
        R.push(0x3); // 8d27c5: push 3
        R.ecx = ((R.eax >>> 0)) | 0; // 8d27c7: mov ecx, eax
        R.call(0x424b90, { n: 5, thisEcx: true, calleeClean: true }); // 8d27c9: call 0x424b90
        pc = 0x8d27d2; continue; // 8d27ce: jmp 0x8d27d2
      case 0x8d27d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d27d0: xor eax, eax
        pc = 0x8d27d2; continue;
      case 0x8d27d2:
        R.push(0x19); // 8d27d2: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d27d4: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8b8) | 0) >>> 0, (R.eax >>> 0)); // 8d27db: mov dword ptr [esi + 0x8b8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d27e1: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d27e6: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d27e9: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d27ed: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x4); // 8d27ef: mov dword ptr [esp + 0x21c], 4
        if (R.zf) { pc = 0x8d2813; continue; } // 8d27fa: je 0x8d2813
        pc = 0x8d27fc; continue;
      case 0x8d27fc:
        R.ecx = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 8d27fc: mov ecx, dword ptr [0x9cf260]
        R.push(0x0); // 8d2802: push 0
        R.push(0x1); // 8d2804: push 1
        R.push((R.edi >>> 0)); // 8d2806: push edi
        R.push((R.ecx >>> 0)); // 8d2807: push ecx
        R.push(0x4); // 8d2808: push 4
        R.ecx = ((R.eax >>> 0)) | 0; // 8d280a: mov ecx, eax
        R.call(0x43f0e0, { n: 5, thisEcx: true, calleeClean: true }); // 8d280c: call 0x43f0e0
        pc = 0x8d2815; continue; // 8d2811: jmp 0x8d2815
      case 0x8d2813:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2813: xor eax, eax
        pc = 0x8d2815; continue;
      case 0x8d2815:
        R.push(0x19); // 8d2815: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2817: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8bc) | 0) >>> 0, (R.eax >>> 0)); // 8d281e: mov dword ptr [esi + 0x8bc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2824: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2829: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d282c: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2830: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x5); // 8d2832: mov dword ptr [esp + 0x21c], 5
        if (R.zf) { pc = 0x8d2856; continue; } // 8d283d: je 0x8d2856
        pc = 0x8d283f; continue;
      case 0x8d283f:
        R.edx = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 8d283f: mov edx, dword ptr [0x9cf2ac]
        R.push(0x0); // 8d2845: push 0
        R.push(0x1); // 8d2847: push 1
        R.push((R.edi >>> 0)); // 8d2849: push edi
        R.push((R.edx >>> 0)); // 8d284a: push edx
        R.push(0x5); // 8d284b: push 5
        R.ecx = ((R.eax >>> 0)) | 0; // 8d284d: mov ecx, eax
        R.call(0x518500, { n: 5, thisEcx: true, calleeClean: true }); // 8d284f: call 0x518500
        pc = 0x8d2858; continue; // 8d2854: jmp 0x8d2858
      case 0x8d2856:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2856: xor eax, eax
        pc = 0x8d2858; continue;
      case 0x8d2858:
        R.push(0x19); // 8d2858: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d285a: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8c0) | 0) >>> 0, (R.eax >>> 0)); // 8d2861: mov dword ptr [esi + 0x8c0], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2867: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d286c: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d286f: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2873: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x6); // 8d2875: mov dword ptr [esp + 0x21c], 6
        if (R.zf) { pc = 0x8d2899; continue; } // 8d2880: je 0x8d2899
        pc = 0x8d2882; continue;
      case 0x8d2882:
        R.ecx = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 8d2882: mov ecx, dword ptr [0x9cf2c0]
        R.push(0x0); // 8d2888: push 0
        R.push(0x1); // 8d288a: push 1
        R.push((R.edi >>> 0)); // 8d288c: push edi
        R.push((R.ecx >>> 0)); // 8d288d: push ecx
        R.push(0x6); // 8d288e: push 6
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2890: mov ecx, eax
        R.call(0x555460, { n: 5, thisEcx: true, calleeClean: true }); // 8d2892: call 0x555460
        pc = 0x8d289b; continue; // 8d2897: jmp 0x8d289b
      case 0x8d2899:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2899: xor eax, eax
        pc = 0x8d289b; continue;
      case 0x8d289b:
        R.push(0x19); // 8d289b: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d289d: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8c4) | 0) >>> 0, (R.eax >>> 0)); // 8d28a4: mov dword ptr [esi + 0x8c4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d28aa: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d28af: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d28b2: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d28b6: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x7); // 8d28b8: mov dword ptr [esp + 0x21c], 7
        if (R.zf) { pc = 0x8d28dc; continue; } // 8d28c3: je 0x8d28dc
        pc = 0x8d28c5; continue;
      case 0x8d28c5:
        R.edx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 8d28c5: mov edx, dword ptr [0x9cf2e4]
        R.push(0x0); // 8d28cb: push 0
        R.push(0x1); // 8d28cd: push 1
        R.push((R.edi >>> 0)); // 8d28cf: push edi
        R.push((R.edx >>> 0)); // 8d28d0: push edx
        R.push(0x7); // 8d28d1: push 7
        R.ecx = ((R.eax >>> 0)) | 0; // 8d28d3: mov ecx, eax
        R.call(0x579b30, { n: 5, thisEcx: true, calleeClean: true }); // 8d28d5: call 0x579b30
        pc = 0x8d28de; continue; // 8d28da: jmp 0x8d28de
      case 0x8d28dc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d28dc: xor eax, eax
        pc = 0x8d28de; continue;
      case 0x8d28de:
        R.push(0x19); // 8d28de: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d28e0: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8c8) | 0) >>> 0, (R.eax >>> 0)); // 8d28e7: mov dword ptr [esi + 0x8c8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d28ed: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d28f2: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d28f5: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d28f9: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x8); // 8d28fb: mov dword ptr [esp + 0x21c], 8
        if (R.zf) { pc = 0x8d291f; continue; } // 8d2906: je 0x8d291f
        pc = 0x8d2908; continue;
      case 0x8d2908:
        R.ecx = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 8d2908: mov ecx, dword ptr [0x9cf2fc]
        R.push(0x0); // 8d290e: push 0
        R.push(0x1); // 8d2910: push 1
        R.push((R.edi >>> 0)); // 8d2912: push edi
        R.push((R.ecx >>> 0)); // 8d2913: push ecx
        R.push(0x8); // 8d2914: push 8
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2916: mov ecx, eax
        R.call(0x5a9950, { n: 5, thisEcx: true, calleeClean: true }); // 8d2918: call 0x5a9950
        pc = 0x8d2921; continue; // 8d291d: jmp 0x8d2921
      case 0x8d291f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d291f: xor eax, eax
        pc = 0x8d2921; continue;
      case 0x8d2921:
        R.push(0x19); // 8d2921: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2923: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8cc) | 0) >>> 0, (R.eax >>> 0)); // 8d292a: mov dword ptr [esi + 0x8cc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2930: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2935: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2938: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d293c: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x9); // 8d293e: mov dword ptr [esp + 0x21c], 9
        if (R.zf) { pc = 0x8d2962; continue; } // 8d2949: je 0x8d2962
        pc = 0x8d294b; continue;
      case 0x8d294b:
        R.edx = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 8d294b: mov edx, dword ptr [0x9cf300]
        R.push(0x0); // 8d2951: push 0
        R.push(0x1); // 8d2953: push 1
        R.push((R.edi >>> 0)); // 8d2955: push edi
        R.push((R.edx >>> 0)); // 8d2956: push edx
        R.push(0x9); // 8d2957: push 9
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2959: mov ecx, eax
        R.call(0x5c1570, { n: 5, thisEcx: true, calleeClean: true }); // 8d295b: call 0x5c1570
        pc = 0x8d2964; continue; // 8d2960: jmp 0x8d2964
      case 0x8d2962:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2962: xor eax, eax
        pc = 0x8d2964; continue;
      case 0x8d2964:
        R.push(0x19); // 8d2964: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2966: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8d0) | 0) >>> 0, (R.eax >>> 0)); // 8d296d: mov dword ptr [esi + 0x8d0], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2973: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2978: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d297b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d297f: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xa); // 8d2981: mov dword ptr [esp + 0x21c], 0xa
        if (R.zf) { pc = 0x8d29a5; continue; } // 8d298c: je 0x8d29a5
        pc = 0x8d298e; continue;
      case 0x8d298e:
        R.ecx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 8d298e: mov ecx, dword ptr [0x9cf314]
        R.push(0x0); // 8d2994: push 0
        R.push(0x1); // 8d2996: push 1
        R.push((R.edi >>> 0)); // 8d2998: push edi
        R.push((R.ecx >>> 0)); // 8d2999: push ecx
        R.push(0xa); // 8d299a: push 0xa
        R.ecx = ((R.eax >>> 0)) | 0; // 8d299c: mov ecx, eax
        R.call(0x5dff70, { n: 5, thisEcx: true, calleeClean: true }); // 8d299e: call 0x5dff70
        pc = 0x8d29a7; continue; // 8d29a3: jmp 0x8d29a7
      case 0x8d29a5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d29a5: xor eax, eax
        pc = 0x8d29a7; continue;
      case 0x8d29a7:
        R.push(0x19); // 8d29a7: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d29a9: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8d4) | 0) >>> 0, (R.eax >>> 0)); // 8d29b0: mov dword ptr [esi + 0x8d4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d29b6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d29bb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d29be: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d29c2: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xb); // 8d29c4: mov dword ptr [esp + 0x21c], 0xb
        if (R.zf) { pc = 0x8d29e8; continue; } // 8d29cf: je 0x8d29e8
        pc = 0x8d29d1; continue;
      case 0x8d29d1:
        R.edx = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 8d29d1: mov edx, dword ptr [0x9cf31c]
        R.push(0x0); // 8d29d7: push 0
        R.push(0x1); // 8d29d9: push 1
        R.push((R.edi >>> 0)); // 8d29db: push edi
        R.push((R.edx >>> 0)); // 8d29dc: push edx
        R.push(0xb); // 8d29dd: push 0xb
        R.ecx = ((R.eax >>> 0)) | 0; // 8d29df: mov ecx, eax
        R.call(0x5eceb0, { n: 5, thisEcx: true, calleeClean: true }); // 8d29e1: call 0x5eceb0
        pc = 0x8d29ea; continue; // 8d29e6: jmp 0x8d29ea
      case 0x8d29e8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d29e8: xor eax, eax
        pc = 0x8d29ea; continue;
      case 0x8d29ea:
        R.push(0x19); // 8d29ea: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d29ec: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8d8) | 0) >>> 0, (R.eax >>> 0)); // 8d29f3: mov dword ptr [esi + 0x8d8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d29f9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d29fe: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2a01: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2a05: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xc); // 8d2a07: mov dword ptr [esp + 0x21c], 0xc
        if (R.zf) { pc = 0x8d2a2b; continue; } // 8d2a12: je 0x8d2a2b
        pc = 0x8d2a14; continue;
      case 0x8d2a14:
        R.ecx = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 8d2a14: mov ecx, dword ptr [0x9cf338]
        R.push(0x0); // 8d2a1a: push 0
        R.push(0x1); // 8d2a1c: push 1
        R.push((R.edi >>> 0)); // 8d2a1e: push edi
        R.push((R.ecx >>> 0)); // 8d2a1f: push ecx
        R.push(0xc); // 8d2a20: push 0xc
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2a22: mov ecx, eax
        R.call(0x5f9690, { n: 5, thisEcx: true, calleeClean: true }); // 8d2a24: call 0x5f9690
        pc = 0x8d2a2d; continue; // 8d2a29: jmp 0x8d2a2d
      case 0x8d2a2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2a2b: xor eax, eax
        pc = 0x8d2a2d; continue;
      case 0x8d2a2d:
        R.push(0x19); // 8d2a2d: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2a2f: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8dc) | 0) >>> 0, (R.eax >>> 0)); // 8d2a36: mov dword ptr [esi + 0x8dc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2a3c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2a41: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2a44: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2a48: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xd); // 8d2a4a: mov dword ptr [esp + 0x21c], 0xd
        if (R.zf) { pc = 0x8d2a6e; continue; } // 8d2a55: je 0x8d2a6e
        pc = 0x8d2a57; continue;
      case 0x8d2a57:
        R.edx = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 8d2a57: mov edx, dword ptr [0x9cf2dc]
        R.push(0x0); // 8d2a5d: push 0
        R.push(0x1); // 8d2a5f: push 1
        R.push((R.edi >>> 0)); // 8d2a61: push edi
        R.push((R.edx >>> 0)); // 8d2a62: push edx
        R.push(0xd); // 8d2a63: push 0xd
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2a65: mov ecx, eax
        R.call(0x63c210, { n: 5, thisEcx: true, calleeClean: true }); // 8d2a67: call 0x63c210
        pc = 0x8d2a70; continue; // 8d2a6c: jmp 0x8d2a70
      case 0x8d2a6e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2a6e: xor eax, eax
        pc = 0x8d2a70; continue;
      case 0x8d2a70:
        R.push(0x19); // 8d2a70: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2a72: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8e0) | 0) >>> 0, (R.eax >>> 0)); // 8d2a79: mov dword ptr [esi + 0x8e0], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2a7f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2a84: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2a87: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2a8b: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xe); // 8d2a8d: mov dword ptr [esp + 0x21c], 0xe
        if (R.zf) { pc = 0x8d2ab1; continue; } // 8d2a98: je 0x8d2ab1
        pc = 0x8d2a9a; continue;
      case 0x8d2a9a:
        R.ecx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 8d2a9a: mov ecx, dword ptr [0x9cf360]
        R.push(0x0); // 8d2aa0: push 0
        R.push(0x1); // 8d2aa2: push 1
        R.push((R.edi >>> 0)); // 8d2aa4: push edi
        R.push((R.ecx >>> 0)); // 8d2aa5: push ecx
        R.push(0xe); // 8d2aa6: push 0xe
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2aa8: mov ecx, eax
        R.call(0x661380, { n: 5, thisEcx: true, calleeClean: true }); // 8d2aaa: call 0x661380
        pc = 0x8d2ab3; continue; // 8d2aaf: jmp 0x8d2ab3
      case 0x8d2ab1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2ab1: xor eax, eax
        pc = 0x8d2ab3; continue;
      case 0x8d2ab3:
        R.push(0x19); // 8d2ab3: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2ab5: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8e4) | 0) >>> 0, (R.eax >>> 0)); // 8d2abc: mov dword ptr [esi + 0x8e4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2ac2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2ac7: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2aca: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2ace: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xf); // 8d2ad0: mov dword ptr [esp + 0x21c], 0xf
        if (R.zf) { pc = 0x8d2af4; continue; } // 8d2adb: je 0x8d2af4
        pc = 0x8d2add; continue;
      case 0x8d2add:
        R.edx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 8d2add: mov edx, dword ptr [0x9cf36c]
        R.push(0x0); // 8d2ae3: push 0
        R.push(0x1); // 8d2ae5: push 1
        R.push((R.edi >>> 0)); // 8d2ae7: push edi
        R.push((R.edx >>> 0)); // 8d2ae8: push edx
        R.push(0xf); // 8d2ae9: push 0xf
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2aeb: mov ecx, eax
        R.call(0x666bd0, { n: 5, thisEcx: true, calleeClean: true }); // 8d2aed: call 0x666bd0
        pc = 0x8d2af6; continue; // 8d2af2: jmp 0x8d2af6
      case 0x8d2af4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2af4: xor eax, eax
        pc = 0x8d2af6; continue;
      case 0x8d2af6:
        R.push(0x19); // 8d2af6: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2af8: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8e8) | 0) >>> 0, (R.eax >>> 0)); // 8d2aff: mov dword ptr [esi + 0x8e8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2b05: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2b0a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2b0d: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2b11: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x10); // 8d2b13: mov dword ptr [esp + 0x21c], 0x10
        if (R.zf) { pc = 0x8d2b37; continue; } // 8d2b1e: je 0x8d2b37
        pc = 0x8d2b20; continue;
      case 0x8d2b20:
        R.ecx = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 8d2b20: mov ecx, dword ptr [0x9cf408]
        R.push(0x0); // 8d2b26: push 0
        R.push(0x1); // 8d2b28: push 1
        R.push((R.edi >>> 0)); // 8d2b2a: push edi
        R.push((R.ecx >>> 0)); // 8d2b2b: push ecx
        R.push(0x11); // 8d2b2c: push 0x11
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2b2e: mov ecx, eax
        R.call(0x7944f0, { n: 5, thisEcx: true, calleeClean: true }); // 8d2b30: call 0x7944f0
        pc = 0x8d2b39; continue; // 8d2b35: jmp 0x8d2b39
      case 0x8d2b37:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2b37: xor eax, eax
        pc = 0x8d2b39; continue;
      case 0x8d2b39:
        R.push(0x19); // 8d2b39: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2b3b: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8f0) | 0) >>> 0, (R.eax >>> 0)); // 8d2b42: mov dword ptr [esi + 0x8f0], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2b48: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2b4d: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2b50: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2b54: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x11); // 8d2b56: mov dword ptr [esp + 0x21c], 0x11
        if (R.zf) { pc = 0x8d2b7a; continue; } // 8d2b61: je 0x8d2b7a
        pc = 0x8d2b63; continue;
      case 0x8d2b63:
        R.edx = (R.m.u32(((0x9cf3e4) | 0) >>> 0)) | 0; // 8d2b63: mov edx, dword ptr [0x9cf3e4]
        R.push(0x0); // 8d2b69: push 0
        R.push(0x1); // 8d2b6b: push 1
        R.push((R.edi >>> 0)); // 8d2b6d: push edi
        R.push((R.edx >>> 0)); // 8d2b6e: push edx
        R.push(0x10); // 8d2b6f: push 0x10
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2b71: mov ecx, eax
        R.call(0x7936d0, { n: 5, thisEcx: true, calleeClean: true }); // 8d2b73: call 0x7936d0
        pc = 0x8d2b7c; continue; // 8d2b78: jmp 0x8d2b7c
      case 0x8d2b7a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2b7a: xor eax, eax
        pc = 0x8d2b7c; continue;
      case 0x8d2b7c:
        R.push(0x19); // 8d2b7c: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2b7e: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8ec) | 0) >>> 0, (R.eax >>> 0)); // 8d2b85: mov dword ptr [esi + 0x8ec], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2b8b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2b90: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2b93: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2b97: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x12); // 8d2b99: mov dword ptr [esp + 0x21c], 0x12
        if (R.zf) { pc = 0x8d2bbd; continue; } // 8d2ba4: je 0x8d2bbd
        pc = 0x8d2ba6; continue;
      case 0x8d2ba6:
        R.ecx = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 8d2ba6: mov ecx, dword ptr [0x9cf430]
        R.push(0x0); // 8d2bac: push 0
        R.push(0x1); // 8d2bae: push 1
        R.push((R.edi >>> 0)); // 8d2bb0: push edi
        R.push((R.ecx >>> 0)); // 8d2bb1: push ecx
        R.push(0x12); // 8d2bb2: push 0x12
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2bb4: mov ecx, eax
        R.call(0x7cd830, { n: 5, thisEcx: true, calleeClean: true }); // 8d2bb6: call 0x7cd830
        pc = 0x8d2bbf; continue; // 8d2bbb: jmp 0x8d2bbf
      case 0x8d2bbd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2bbd: xor eax, eax
        pc = 0x8d2bbf; continue;
      case 0x8d2bbf:
        R.push(0x19); // 8d2bbf: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2bc1: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8f4) | 0) >>> 0, (R.eax >>> 0)); // 8d2bc8: mov dword ptr [esi + 0x8f4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2bce: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2bd3: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2bd6: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2bda: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x13); // 8d2bdc: mov dword ptr [esp + 0x21c], 0x13
        if (R.zf) { pc = 0x8d2c00; continue; } // 8d2be7: je 0x8d2c00
        pc = 0x8d2be9; continue;
      case 0x8d2be9:
        R.edx = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 8d2be9: mov edx, dword ptr [0x9cf434]
        R.push(0x0); // 8d2bef: push 0
        R.push(0x1); // 8d2bf1: push 1
        R.push((R.edi >>> 0)); // 8d2bf3: push edi
        R.push((R.edx >>> 0)); // 8d2bf4: push edx
        R.push(0x13); // 8d2bf5: push 0x13
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2bf7: mov ecx, eax
        R.call(0x7d3d80, { n: 5, thisEcx: true, calleeClean: true }); // 8d2bf9: call 0x7d3d80
        pc = 0x8d2c02; continue; // 8d2bfe: jmp 0x8d2c02
      case 0x8d2c00:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2c00: xor eax, eax
        pc = 0x8d2c02; continue;
      case 0x8d2c02:
        R.push(0x19); // 8d2c02: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2c04: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8f8) | 0) >>> 0, (R.eax >>> 0)); // 8d2c0b: mov dword ptr [esi + 0x8f8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2c11: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2c16: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2c19: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2c1d: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x14); // 8d2c1f: mov dword ptr [esp + 0x21c], 0x14
        if (R.zf) { pc = 0x8d2c43; continue; } // 8d2c2a: je 0x8d2c43
        pc = 0x8d2c2c; continue;
      case 0x8d2c2c:
        R.ecx = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 8d2c2c: mov ecx, dword ptr [0x9cf448]
        R.push(0x0); // 8d2c32: push 0
        R.push(0x1); // 8d2c34: push 1
        R.push((R.edi >>> 0)); // 8d2c36: push edi
        R.push((R.ecx >>> 0)); // 8d2c37: push ecx
        R.push(0x14); // 8d2c38: push 0x14
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2c3a: mov ecx, eax
        R.call(0x7ec770, { n: 5, thisEcx: true, calleeClean: true }); // 8d2c3c: call 0x7ec770
        pc = 0x8d2c45; continue; // 8d2c41: jmp 0x8d2c45
      case 0x8d2c43:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2c43: xor eax, eax
        pc = 0x8d2c45; continue;
      case 0x8d2c45:
        R.push(0x19); // 8d2c45: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2c47: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x8fc) | 0) >>> 0, (R.eax >>> 0)); // 8d2c4e: mov dword ptr [esi + 0x8fc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2c54: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2c59: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2c5c: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2c60: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x15); // 8d2c62: mov dword ptr [esp + 0x21c], 0x15
        if (R.zf) { pc = 0x8d2c86; continue; } // 8d2c6d: je 0x8d2c86
        pc = 0x8d2c6f; continue;
      case 0x8d2c6f:
        R.edx = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 8d2c6f: mov edx, dword ptr [0x9cf45c]
        R.push(0x0); // 8d2c75: push 0
        R.push(0x1); // 8d2c77: push 1
        R.push((R.edi >>> 0)); // 8d2c79: push edi
        R.push((R.edx >>> 0)); // 8d2c7a: push edx
        R.push(0x15); // 8d2c7b: push 0x15
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2c7d: mov ecx, eax
        R.call(0x7f6390, { n: 5, thisEcx: true, calleeClean: true }); // 8d2c7f: call 0x7f6390
        pc = 0x8d2c88; continue; // 8d2c84: jmp 0x8d2c88
      case 0x8d2c86:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2c86: xor eax, eax
        pc = 0x8d2c88; continue;
      case 0x8d2c88:
        R.push(0x19); // 8d2c88: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2c8a: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x900) | 0) >>> 0, (R.eax >>> 0)); // 8d2c91: mov dword ptr [esi + 0x900], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2c97: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2c9c: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2c9f: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2ca3: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x16); // 8d2ca5: mov dword ptr [esp + 0x21c], 0x16
        if (R.zf) { pc = 0x8d2cc9; continue; } // 8d2cb0: je 0x8d2cc9
        pc = 0x8d2cb2; continue;
      case 0x8d2cb2:
        R.ecx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 8d2cb2: mov ecx, dword ptr [0x9cf488]
        R.push(0x0); // 8d2cb8: push 0
        R.push(0x1); // 8d2cba: push 1
        R.push((R.edi >>> 0)); // 8d2cbc: push edi
        R.push((R.ecx >>> 0)); // 8d2cbd: push ecx
        R.push(0x16); // 8d2cbe: push 0x16
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2cc0: mov ecx, eax
        R.call(0x859400, { n: 5, thisEcx: true, calleeClean: true }); // 8d2cc2: call 0x859400
        pc = 0x8d2ccb; continue; // 8d2cc7: jmp 0x8d2ccb
      case 0x8d2cc9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2cc9: xor eax, eax
        pc = 0x8d2ccb; continue;
      case 0x8d2ccb:
        R.push(0x19); // 8d2ccb: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2ccd: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x904) | 0) >>> 0, (R.eax >>> 0)); // 8d2cd4: mov dword ptr [esi + 0x904], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2cda: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2cdf: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2ce2: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2ce6: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x17); // 8d2ce8: mov dword ptr [esp + 0x21c], 0x17
        if (R.zf) { pc = 0x8d2d0c; continue; } // 8d2cf3: je 0x8d2d0c
        pc = 0x8d2cf5; continue;
      case 0x8d2cf5:
        R.edx = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 8d2cf5: mov edx, dword ptr [0x9cf4a8]
        R.push(0x0); // 8d2cfb: push 0
        R.push(0x1); // 8d2cfd: push 1
        R.push((R.edi >>> 0)); // 8d2cff: push edi
        R.push((R.edx >>> 0)); // 8d2d00: push edx
        R.push(0x17); // 8d2d01: push 0x17
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2d03: mov ecx, eax
        R.call(0x893d80, { n: 5, thisEcx: true, calleeClean: true }); // 8d2d05: call 0x893d80
        pc = 0x8d2d0e; continue; // 8d2d0a: jmp 0x8d2d0e
      case 0x8d2d0c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2d0c: xor eax, eax
        pc = 0x8d2d0e; continue;
      case 0x8d2d0e:
        R.push(0x19); // 8d2d0e: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2d10: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x908) | 0) >>> 0, (R.eax >>> 0)); // 8d2d17: mov dword ptr [esi + 0x908], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2d1d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2d22: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2d25: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2d29: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x18); // 8d2d2b: mov dword ptr [esp + 0x21c], 0x18
        if (R.zf) { pc = 0x8d2d4f; continue; } // 8d2d36: je 0x8d2d4f
        pc = 0x8d2d38; continue;
      case 0x8d2d38:
        R.ecx = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 8d2d38: mov ecx, dword ptr [0x9cf4dc]
        R.push(0x0); // 8d2d3e: push 0
        R.push(0x1); // 8d2d40: push 1
        R.push((R.edi >>> 0)); // 8d2d42: push edi
        R.push((R.ecx >>> 0)); // 8d2d43: push ecx
        R.push(0x18); // 8d2d44: push 0x18
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2d46: mov ecx, eax
        R.call(0x9020a0, { n: 5, thisEcx: true, calleeClean: true }); // 8d2d48: call 0x9020a0
        pc = 0x8d2d51; continue; // 8d2d4d: jmp 0x8d2d51
      case 0x8d2d4f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2d4f: xor eax, eax
        pc = 0x8d2d51; continue;
      case 0x8d2d51:
        R.push(0x19); // 8d2d51: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2d53: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x90c) | 0) >>> 0, (R.eax >>> 0)); // 8d2d5a: mov dword ptr [esi + 0x90c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2d60: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2d65: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2d68: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2d6c: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x19); // 8d2d6e: mov dword ptr [esp + 0x21c], 0x19
        if (R.zf) { pc = 0x8d2d92; continue; } // 8d2d79: je 0x8d2d92
        pc = 0x8d2d7b; continue;
      case 0x8d2d7b:
        R.edx = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 8d2d7b: mov edx, dword ptr [0x9cf4f8]
        R.push(0x0); // 8d2d81: push 0
        R.push(0x1); // 8d2d83: push 1
        R.push((R.edi >>> 0)); // 8d2d85: push edi
        R.push((R.edx >>> 0)); // 8d2d86: push edx
        R.push(0x19); // 8d2d87: push 0x19
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2d89: mov ecx, eax
        R.call(0x90b940, { n: 5, thisEcx: true, calleeClean: true }); // 8d2d8b: call 0x90b940
        pc = 0x8d2d94; continue; // 8d2d90: jmp 0x8d2d94
      case 0x8d2d92:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2d92: xor eax, eax
        pc = 0x8d2d94; continue;
      case 0x8d2d94:
        R.push(0x19); // 8d2d94: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2d96: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x910) | 0) >>> 0, (R.eax >>> 0)); // 8d2d9d: mov dword ptr [esi + 0x910], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2da3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2da8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2dab: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2daf: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x1a); // 8d2db1: mov dword ptr [esp + 0x21c], 0x1a
        if (R.zf) { pc = 0x8d2dd5; continue; } // 8d2dbc: je 0x8d2dd5
        pc = 0x8d2dbe; continue;
      case 0x8d2dbe:
        R.ecx = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 8d2dbe: mov ecx, dword ptr [0x9cf510]
        R.push(0x0); // 8d2dc4: push 0
        R.push(0x1); // 8d2dc6: push 1
        R.push((R.edi >>> 0)); // 8d2dc8: push edi
        R.push((R.ecx >>> 0)); // 8d2dc9: push ecx
        R.push(0x1a); // 8d2dca: push 0x1a
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2dcc: mov ecx, eax
        R.call(0x90f080, { n: 5, thisEcx: true, calleeClean: true }); // 8d2dce: call 0x90f080
        pc = 0x8d2dd7; continue; // 8d2dd3: jmp 0x8d2dd7
      case 0x8d2dd5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2dd5: xor eax, eax
        pc = 0x8d2dd7; continue;
      case 0x8d2dd7:
        R.push(0x19); // 8d2dd7: push 0x19
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 8d2dd9: mov dword ptr [esp + 0x220], edi
        R.m.w32(((R.esi + 0x914) | 0) >>> 0, (R.eax >>> 0)); // 8d2de0: mov dword ptr [esi + 0x914], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8d2de6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2deb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2dee: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2df2: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x1b); // 8d2df4: mov dword ptr [esp + 0x21c], 0x1b
        if (R.zf) { pc = 0x8d2e18; continue; } // 8d2dff: je 0x8d2e18
        pc = 0x8d2e01; continue;
      case 0x8d2e01:
        R.edx = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 8d2e01: mov edx, dword ptr [0x9cf484]
        R.push(0x0); // 8d2e07: push 0
        R.push(0x1); // 8d2e09: push 1
        R.push((R.edi >>> 0)); // 8d2e0b: push edi
        R.push((R.edx >>> 0)); // 8d2e0c: push edx
        R.push(0x1b); // 8d2e0d: push 0x1b
        R.ecx = ((R.eax >>> 0)) | 0; // 8d2e0f: mov ecx, eax
        R.call(0x66e630, { n: 5, thisEcx: true, calleeClean: true }); // 8d2e11: call 0x66e630
        pc = 0x8d2e1a; continue; // 8d2e16: jmp 0x8d2e1a
      case 0x8d2e18:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2e18: xor eax, eax
        pc = 0x8d2e1a; continue;
      case 0x8d2e1a:
        R.m.w32(((R.esi + 0x918) | 0) >>> 0, (R.eax >>> 0)); // 8d2e1a: mov dword ptr [esi + 0x918], eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 8d2e20: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.esi + 0x8a8) | 0) >>> 0, 0x0); // 8d2e27: mov dword ptr [esi + 0x8a8], 0
        R.eax = ((R.ebp >>> 0)) | 0; // 8d2e31: mov eax, ebp
        R.edx = (0x1c) | 0; // 8d2e33: mov edx, 0x1c
        pc = 0x8d2e38; continue;
      case 0x8d2e38:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d2e38: mov ecx, dword ptr [eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d2e3a: test ecx, ecx
        if (R.zf) { pc = 0x8d2e52; continue; } // 8d2e3c: je 0x8d2e52
        pc = 0x8d2e3e; continue;
      case 0x8d2e3e:
        R.ecx = (((R.m.u8(((R.ecx + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d2e3e: movsx ecx, byte ptr [ecx + 8]
        R.edi = (R.m.u32(((R.esi + 0x8a8) | 0) >>> 0)) | 0; // 8d2e42: mov edi, dword ptr [esi + 0x8a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8d2e48: shl ecx, 1
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d2e4a: add edi, ecx
        R.m.w32(((R.esi + 0x8a8) | 0) >>> 0, (R.edi >>> 0)); // 8d2e4c: mov dword ptr [esi + 0x8a8], edi
        pc = 0x8d2e52; continue;
      case 0x8d2e52:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8d2e52: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8d2e55: dec edx
        if (!R.zf) { pc = 0x8d2e38; continue; } // 8d2e56: jne 0x8d2e38
        pc = 0x8d2e58; continue;
      case 0x8d2e58:
        R.edx = (R.m.u32(((R.esi + 0x8a8) | 0) >>> 0)) | 0; // 8d2e58: mov edx, dword ptr [esi + 0x8a8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 8d2e5e: shl edx, 2
        R.push((R.edx >>> 0)); // 8d2e61: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8d2e62: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d2e67: add esp, 4
        R.m.w32(((R.esi + 0x8a4) | 0) >>> 0, (R.eax >>> 0)); // 8d2e6a: mov dword ptr [esi + 0x8a4], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2e70: test eax, eax
        if (!R.zf) { pc = 0x8d2f01; continue; } // 8d2e72: jne 0x8d2f01
        pc = 0x8d2e78; continue;
      case 0x8d2e78:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8d2e78: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 8d2e7c: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 8d2e83: push eax
        R.push((R.ecx >>> 0)); // 8d2e84: push ecx
        R.push(0x0); // 8d2e85: push 0
        R.push(0x0); // 8d2e87: push 0
        R.push(0xa8d514); // 8d2e89: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8d2e8e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8d2e93: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8d2e96: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 8d2e9a: lea eax, [esp + 0x114]
        R.push(0xa8f530); // 8d2ea1: push 0xa8f530
        R.push(0x3bdf); // 8d2ea6: push 0x3bdf
        R.push((R.edx >>> 0)); // 8d2eab: push edx
        R.push((R.eax >>> 0)); // 8d2eac: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8d2ead: call 0x90d130
        R.push((R.eax >>> 0)); // 8d2eb2: push eax
        R.push(0x9a8120); // 8d2eb3: push 0x9a8120
        R.push(0xae24d0); // 8d2eb8: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8d2ebd: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8d2ec2: add esp, 0x1c
        R.push(0x9a8108); // 8d2ec5: push 0x9a8108
        R.push(0xae28bc); // 8d2eca: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8d2ecf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8d2ed4: add esp, 8
        R.push(0xae24d0); // 8d2ed7: push 0xae24d0
        R.push(0x9a7ff8); // 8d2edc: push 0x9a7ff8
        R.push(0xae26c4); // 8d2ee1: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8d2ee6: call 0x66f4e0
        R.push(0x0); // 8d2eeb: push 0
        R.push(0xae26c4); // 8d2eed: push 0xae26c4
        R.push(0xae28bc); // 8d2ef2: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8d2ef7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8d2efc: add esp, 0x18
        pc = 0x8d2f7b; continue; // 8d2eff: jmp 0x8d2f7b
      case 0x8d2f01:
        R.edi = ((R.ebp >>> 0)) | 0; // 8d2f01: mov edi, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1c); // 8d2f03: mov dword ptr [esp + 0x10], 0x1c
        pc = 0x8d2f0b; continue;
      case 0x8d2f0b:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d2f0b: mov edx, dword ptr [edi]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8d2f0d: test edx, edx
        if (R.zf) { pc = 0x8d2f50; continue; } // 8d2f0f: je 0x8d2f50
        pc = 0x8d2f11; continue;
      case 0x8d2f11:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2f11: mov al, byte ptr [edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d2f14: xor cl, cl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d2f16: test al, al
        if (R.cLE) { pc = 0x8d2f50; continue; } // 8d2f18: jle 0x8d2f50
        pc = 0x8d2f1a; continue;
      case 0x8d2f1a:
        R.edx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8d2f1a: mov edx, dword ptr [edx + 4]
        R.ebp = (R.m.u32(((R.esi + 0x8a4) | 0) >>> 0)) | 0; // 8d2f1d: mov ebp, dword ptr [esi + 0x8a4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2f23: movsx eax, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8d2f26: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8d2f29: shl eax, 2
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d2f2c: add edx, eax
        R.m.w32(((R.ebp + R.ebx * 4) | 0) >>> 0, (R.edx >>> 0)); // 8d2f2e: mov dword ptr [ebp + ebx*4], edx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d2f32: mov edx, dword ptr [edi]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8d2f34: inc ebx
        R.edx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8d2f35: mov edx, dword ptr [edx + 4]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8d2f38: inc ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d2f39: inc cl
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 8d2f3b: lea eax, [edx + eax + 6]
        R.edx = (R.m.u32(((R.esi + 0x8a4) | 0) >>> 0)) | 0; // 8d2f3f: mov edx, dword ptr [esi + 0x8a4]
        R.m.w32(((R.edx + R.ebx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 8d2f45: mov dword ptr [edx + ebx*4 - 4], eax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d2f49: mov edx, dword ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x8) | 0) >>> 0), 8); // 8d2f4b: cmp cl, byte ptr [edx + 8]
        if (R.cL) { pc = 0x8d2f1a; continue; } // 8d2f4e: jl 0x8d2f1a
        pc = 0x8d2f50; continue;
      case 0x8d2f50:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d2f50: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8d2f54: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8d2f57: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8d2f58: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x8d2f0b; continue; } // 8d2f5c: jne 0x8d2f0b
        pc = 0x8d2f5e; continue;
      case 0x8d2f5e:
        R.eax = (R.m.u32(((R.esi + 0x8a8) | 0) >>> 0)) | 0; // 8d2f5e: mov eax, dword ptr [esi + 0x8a8]
        R.ecx = (R.m.u32(((R.esi + 0x8a4) | 0) >>> 0)) | 0; // 8d2f64: mov ecx, dword ptr [esi + 0x8a4]
        R.push(0x8e5590); // 8d2f6a: push 0x8e5590
        R.push(0x4); // 8d2f6f: push 4
        R.push((R.eax >>> 0)); // 8d2f71: push eax
        R.push((R.ecx >>> 0)); // 8d2f72: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8d2f73: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8d2f78: add esp, 0x10
        pc = 0x8d2f7b; continue;
      case 0x8d2f7b:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8d2f7b: mov ecx, dword ptr [esp + 0x214]
        R.edi = (R.pop()) | 0; // 8d2f82: pop edi
        R.esi = (R.pop()) | 0; // 8d2f83: pop esi
        R.ebp = (R.pop()) | 0; // 8d2f84: pop ebp
        R.ebx = (R.pop()) | 0; // 8d2f85: pop ebx
        /* fs */ // 8d2f86: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8d2f8d: add esp, 0x210
        return R.ret(0); // 8d2f93: ret 
      default: throw new Error(`f_8d26b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
