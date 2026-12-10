// 0x7c2750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c2750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c2750;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c2750:
        R.push((R.ebp >>> 0)); // 7c2750: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 7c2751: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 7c2753: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 7c2756: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 7c275c: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 7c275d: mov ebx, dword ptr [ebp + 0x10]
        R.push((R.esi >>> 0)); // 7c2760: push esi
        R.push((R.edi >>> 0)); // 7c2761: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7c2762: test ebx, ebx
        if (R.zf) { pc = 0x7c2fa5; continue; } // 7c2764: je 0x7c2fa5
        pc = 0x7c276a; continue;
      case 0x7c276a:
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 0x33, 32); // 7c276a: cmp dword ptr [ebp + 0x14], 0x33
        if (R.cL) { pc = 0x7c2fa5; continue; } // 7c276e: jl 0x7c2fa5
        pc = 0x7c2774; continue;
      case 0x7c2774:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2774: mov dl, byte ptr [ebp + 0xc]
        R.edi = (0x98ba0c) | 0; // 7c2777: mov edi, 0x98ba0c
        R.sub(((R.edx >>> 0) & 0xff), 0x11, 8); // 7c277c: cmp dl, 0x11
        if (!R.zf) { pc = 0x7c2786; continue; } // 7c277f: jne 0x7c2786
        pc = 0x7c2781; continue;
      case 0x7c2781:
        R.edi = (0x99cc4c) | 0; // 7c2781: mov edi, 0x99cc4c
        pc = 0x7c2786; continue;
      case 0x7c2786:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c2786: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c2789: xor eax, eax
        R.str('repne scasb'); // 7c278b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7c278d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c278f: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7c2791: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7c2793: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 7c2795: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7c2797: shr ecx, 2
        R.str('rep movsd'); // 7c279a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7c279c: mov ecx, eax
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7c279e: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7c27a1: and ecx, 3
        R.str('rep movsb'); // 7c27a4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c27a6: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c27a8: cmp eax, edi
        if (!R.zf) { pc = 0x7c27df; continue; } // 7c27aa: jne 0x7c27df
        pc = 0x7c27ac; continue;
      case 0x7c27ac:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7c27ac: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 7c27b0: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 7c27b7: push ecx
        R.push((R.edx >>> 0)); // 7c27b8: push edx
        R.push((R.edi >>> 0)); // 7c27b9: push edi
        R.push((R.edi >>> 0)); // 7c27ba: push edi
        R.push(0xa78310); // 7c27bb: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c27c0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c27c5: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7c27c8: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 7c27cc: lea ecx, [esp + 0x118]
        R.push(0x811); // 7c27d3: push 0x811
        R.push((R.eax >>> 0)); // 7c27d8: push eax
        R.push((R.ecx >>> 0)); // 7c27d9: push ecx
        pc = 0x7c2f6c; continue; // 7c27da: jmp 0x7c2f6c
      case 0x7c27df:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c27df: movsx ecx, dl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c27e2: dec ecx
        R.sub((R.ecx >>> 0), 0x10, 32); // 7c27e3: cmp ecx, 0x10
        if (!R.cBE) { pc = 0x7c2f3e; continue; } // 7c27e6: ja 0x7c2f3e
        pc = 0x7c27ec; continue;
      case 0x7c27ec:
        pc = [0x7c27f3, 0x7c2845, 0x7c288c, 0x7c28d3, 0x7c2984, 0x7c29e3, 0x7c2a42, 0x7c2aa1, 0x7c2b00, 0x7c2b5f, 0x7c2bbe, 0x7c2c1d, 0x7c2d30, 0x7c2dc5, 0x7c2e29, 0x7c2ead, 0x7c2c7c][R.ecx >>> 0]; continue; // 7c27ec: jmp dword ptr [ecx*4 + 0x7c3014]
      case 0x7c27f3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c27f3: mov cl, byte ptr [eax + 1]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c27f6: test cl, cl
        if (R.zf) { pc = 0x7c282b; continue; } // 7c27f8: je 0x7c282b
        pc = 0x7c27fa; continue;
      case 0x7c27fa:
        R.sub(R.m.u32(((R.ebp + 0x18) | 0) >>> 0), (R.edi >>> 0), 32); // 7c27fa: cmp dword ptr [ebp + 0x18], edi
        if (R.zf) { pc = 0x7c282b; continue; } // 7c27fd: je 0x7c282b
        pc = 0x7c27ff; continue;
      case 0x7c27ff:
        R.esi = ((R.ecx >>> 0)) | 0; // 7c27ff: mov esi, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2801: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2803: mov dl, byte ptr [eax]
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 7c2805: and esi, 0xff
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 7c280b: sub edx, esi
        R.push((R.esi >>> 0)); // 7c280d: push esi
        R.push((R.edx >>> 0)); // 7c280e: push edx
        R.push(0x99cc58); // 7c280f: push 0x99cc58
        R.push((R.ebx >>> 0)); // 7c2814: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2815: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c281a: add esp, 0x10
        R.eax = (0x1) | 0; // 7c281d: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2822: pop edi
        R.esi = (R.pop()) | 0; // 7c2823: pop esi
        R.ebx = (R.pop()) | 0; // 7c2824: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2825: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2827: pop ebp
        return R.ret(7); // 7c2828: ret 0x1c
      case 0x7c282b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c282b: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c282d: test al, al
        if (!R.zf) { pc = 0x7c283a; continue; } // 7c282f: jne 0x7c283a
        pc = 0x7c2831; continue;
      case 0x7c2831:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2831: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2834: je 0x7c2f30
        pc = 0x7c283a; continue;
      case 0x7c283a:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7c283a: and eax, 0xff
        R.push((R.eax >>> 0)); // 7c283f: push eax
        pc = 0x7c2c60; continue; // 7c2840: jmp 0x7c2c60
      case 0x7c2845:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2845: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2847: test cl, cl
        if (!R.zf) { pc = 0x7c2854; continue; } // 7c2849: jne 0x7c2854
        pc = 0x7c284b; continue;
      case 0x7c284b:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c284b: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c284e: je 0x7c2f30
        pc = 0x7c2854; continue;
      case 0x7c2854:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2854: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2882; continue; } // 7c2857: je 0x7c2882
        pc = 0x7c2859; continue;
      case 0x7c2859:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2859: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c285f: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2860: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2862: mov cl, byte ptr [eax + 2]
        R.push((R.ecx >>> 0)); // 7c2865: push ecx
        R.push(0xa784d0); // 7c2866: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c286b: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c286c: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2871: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2874: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2879: pop edi
        R.esi = (R.pop()) | 0; // 7c287a: pop esi
        R.ebx = (R.pop()) | 0; // 7c287b: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c287c: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c287e: pop ebp
        return R.ret(7); // 7c287f: ret 0x1c
      case 0x7c2882:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2882: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2884: mov dl, byte ptr [eax + 2]
        pc = 0x7c2c5f; continue; // 7c2887: jmp 0x7c2c5f
      case 0x7c288c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c288c: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c288e: test cl, cl
        if (!R.zf) { pc = 0x7c289b; continue; } // 7c2890: jne 0x7c289b
        pc = 0x7c2892; continue;
      case 0x7c2892:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2892: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2895: je 0x7c2f30
        pc = 0x7c289b; continue;
      case 0x7c289b:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c289b: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c28c9; continue; } // 7c289e: je 0x7c28c9
        pc = 0x7c28a0; continue;
      case 0x7c28a0:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c28a0: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c28a6: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c28a7: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c28a9: mov cl, byte ptr [eax + 3]
        R.push((R.ecx >>> 0)); // 7c28ac: push ecx
        R.push(0xa784d0); // 7c28ad: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c28b2: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c28b3: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c28b8: add esp, 0x10
        R.eax = (0x1) | 0; // 7c28bb: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c28c0: pop edi
        R.esi = (R.pop()) | 0; // 7c28c1: pop esi
        R.ebx = (R.pop()) | 0; // 7c28c2: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c28c3: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c28c5: pop ebp
        return R.ret(7); // 7c28c6: ret 0x1c
      case 0x7c28c9:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c28c9: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c28cb: mov dl, byte ptr [eax + 3]
        pc = 0x7c2c5f; continue; // 7c28ce: jmp 0x7c2c5f
      case 0x7c28d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c28d3: mov cl, byte ptr [eax + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c28d6: test cl, cl
        if (R.zf) { pc = 0x7c293b; continue; } // 7c28d8: je 0x7c293b
        pc = 0x7c28da; continue;
      case 0x7c28da:
        R.sub(R.m.u32(((R.ebp + 0x18) | 0) >>> 0), (R.edi >>> 0), 32); // 7c28da: cmp dword ptr [ebp + 0x18], edi
        if (R.zf) { pc = 0x7c293b; continue; } // 7c28dd: je 0x7c293b
        pc = 0x7c28df; continue;
      case 0x7c28df:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c28df: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2912; continue; } // 7c28e2: je 0x7c2912
        pc = 0x7c28e4; continue;
      case 0x7c28e4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c28e4: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c28e6: and ecx, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c28ec: mov dl, byte ptr [eax]
        R.push((R.edx >>> 0)); // 7c28ee: push edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c28ef: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c28f1: mov dl, byte ptr [eax + 5]
        R.push((R.edx >>> 0)); // 7c28f4: push edx
        R.push((R.ecx >>> 0)); // 7c28f5: push ecx
        R.push(0xa784c0); // 7c28f6: push 0xa784c0
        R.push((R.ebx >>> 0)); // 7c28fb: push ebx
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 7c28fc: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c2901: add esp, 0x14
        R.eax = (0x1) | 0; // 7c2904: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2909: pop edi
        R.esi = (R.pop()) | 0; // 7c290a: pop esi
        R.ebx = (R.pop()) | 0; // 7c290b: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c290c: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c290e: pop ebp
        return R.ret(7); // 7c290f: ret 0x1c
      case 0x7c2912:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2912: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2914: and ecx, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c291a: mov dl, byte ptr [eax + 5]
        R.push((R.edx >>> 0)); // 7c291d: push edx
        R.push((R.ecx >>> 0)); // 7c291e: push ecx
        R.push(0x99cc58); // 7c291f: push 0x99cc58
        R.push((R.ebx >>> 0)); // 7c2924: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2925: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c292a: add esp, 0x10
        R.eax = (0x1) | 0; // 7c292d: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2932: pop edi
        R.esi = (R.pop()) | 0; // 7c2933: pop esi
        R.ebx = (R.pop()) | 0; // 7c2934: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2935: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2937: pop ebp
        return R.ret(7); // 7c2938: ret 0x1c
      case 0x7c293b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c293b: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c293d: test al, al
        if (!R.zf) { pc = 0x7c294a; continue; } // 7c293f: jne 0x7c294a
        pc = 0x7c2941; continue;
      case 0x7c2941:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2941: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2944: je 0x7c2f30
        pc = 0x7c294a; continue;
      case 0x7c294a:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c294a: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2978; continue; } // 7c294d: je 0x7c2978
        pc = 0x7c294f; continue;
      case 0x7c294f:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7c294f: and eax, 0xff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2954: and ecx, 0xff
        R.push((R.eax >>> 0)); // 7c295a: push eax
        R.push((R.ecx >>> 0)); // 7c295b: push ecx
        R.push(0xa784d0); // 7c295c: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2961: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2962: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2967: add esp, 0x10
        R.eax = (0x1) | 0; // 7c296a: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c296f: pop edi
        R.esi = (R.pop()) | 0; // 7c2970: pop esi
        R.ebx = (R.pop()) | 0; // 7c2971: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2972: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2974: pop ebp
        return R.ret(7); // 7c2975: ret 0x1c
      case 0x7c2978:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2978: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c297e: push ecx
        pc = 0x7c2c60; continue; // 7c297f: jmp 0x7c2c60
      case 0x7c2984:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2984: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2986: test cl, cl
        if (!R.zf) { pc = 0x7c2993; continue; } // 7c2988: jne 0x7c2993
        pc = 0x7c298a; continue;
      case 0x7c298a:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c298a: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c298d: je 0x7c2f30
        pc = 0x7c2993; continue;
      case 0x7c2993:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2993: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c29c1; continue; } // 7c2996: je 0x7c29c1
        pc = 0x7c2998; continue;
      case 0x7c2998:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2998: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c299e: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c299f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c29a1: mov cl, byte ptr [eax + 6]
        R.push((R.ecx >>> 0)); // 7c29a4: push ecx
        R.push(0xa784d0); // 7c29a5: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c29aa: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c29ab: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c29b0: add esp, 0x10
        R.eax = (0x1) | 0; // 7c29b3: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c29b8: pop edi
        R.esi = (R.pop()) | 0; // 7c29b9: pop esi
        R.ebx = (R.pop()) | 0; // 7c29ba: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c29bb: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c29bd: pop ebp
        return R.ret(7); // 7c29be: ret 0x1c
      case 0x7c29c1:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c29c1: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c29c3: mov dl, byte ptr [eax + 6]
        R.push((R.edx >>> 0)); // 7c29c6: push edx
        R.push(0x98806c); // 7c29c7: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c29cc: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c29cd: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c29d2: add esp, 0xc
        R.eax = (0x1) | 0; // 7c29d5: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c29da: pop edi
        R.esi = (R.pop()) | 0; // 7c29db: pop esi
        R.ebx = (R.pop()) | 0; // 7c29dc: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c29dd: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c29df: pop ebp
        return R.ret(7); // 7c29e0: ret 0x1c
      case 0x7c29e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c29e3: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c29e5: test cl, cl
        if (!R.zf) { pc = 0x7c29f2; continue; } // 7c29e7: jne 0x7c29f2
        pc = 0x7c29e9; continue;
      case 0x7c29e9:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c29e9: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c29ec: je 0x7c2f30
        pc = 0x7c29f2; continue;
      case 0x7c29f2:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c29f2: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2a20; continue; } // 7c29f5: je 0x7c2a20
        pc = 0x7c29f7; continue;
      case 0x7c29f7:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c29f7: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c29fd: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c29fe: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2a00: mov cl, byte ptr [eax + 7]
        R.push((R.ecx >>> 0)); // 7c2a03: push ecx
        R.push(0xa784d0); // 7c2a04: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2a09: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2a0a: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2a0f: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2a12: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2a17: pop edi
        R.esi = (R.pop()) | 0; // 7c2a18: pop esi
        R.ebx = (R.pop()) | 0; // 7c2a19: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2a1a: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2a1c: pop ebp
        return R.ret(7); // 7c2a1d: ret 0x1c
      case 0x7c2a20:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2a20: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2a22: mov dl, byte ptr [eax + 7]
        R.push((R.edx >>> 0)); // 7c2a25: push edx
        R.push(0x98806c); // 7c2a26: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2a2b: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2a2c: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2a31: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2a34: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2a39: pop edi
        R.esi = (R.pop()) | 0; // 7c2a3a: pop esi
        R.ebx = (R.pop()) | 0; // 7c2a3b: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2a3c: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2a3e: pop ebp
        return R.ret(7); // 7c2a3f: ret 0x1c
      case 0x7c2a42:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2a42: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2a44: test cl, cl
        if (!R.zf) { pc = 0x7c2a51; continue; } // 7c2a46: jne 0x7c2a51
        pc = 0x7c2a48; continue;
      case 0x7c2a48:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2a48: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2a4b: je 0x7c2f30
        pc = 0x7c2a51; continue;
      case 0x7c2a51:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2a51: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2a7f; continue; } // 7c2a54: je 0x7c2a7f
        pc = 0x7c2a56; continue;
      case 0x7c2a56:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2a56: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c2a5c: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2a5d: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2a5f: mov cl, byte ptr [eax + 8]
        R.push((R.ecx >>> 0)); // 7c2a62: push ecx
        R.push(0xa784d0); // 7c2a63: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2a68: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2a69: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2a6e: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2a71: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2a76: pop edi
        R.esi = (R.pop()) | 0; // 7c2a77: pop esi
        R.ebx = (R.pop()) | 0; // 7c2a78: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2a79: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2a7b: pop ebp
        return R.ret(7); // 7c2a7c: ret 0x1c
      case 0x7c2a7f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2a7f: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2a81: mov dl, byte ptr [eax + 8]
        R.push((R.edx >>> 0)); // 7c2a84: push edx
        R.push(0x98806c); // 7c2a85: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2a8a: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2a8b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2a90: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2a93: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2a98: pop edi
        R.esi = (R.pop()) | 0; // 7c2a99: pop esi
        R.ebx = (R.pop()) | 0; // 7c2a9a: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2a9b: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2a9d: pop ebp
        return R.ret(7); // 7c2a9e: ret 0x1c
      case 0x7c2aa1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2aa1: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2aa3: test cl, cl
        if (!R.zf) { pc = 0x7c2ab0; continue; } // 7c2aa5: jne 0x7c2ab0
        pc = 0x7c2aa7; continue;
      case 0x7c2aa7:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2aa7: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2aaa: je 0x7c2f30
        pc = 0x7c2ab0; continue;
      case 0x7c2ab0:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2ab0: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2ade; continue; } // 7c2ab3: je 0x7c2ade
        pc = 0x7c2ab5; continue;
      case 0x7c2ab5:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2ab5: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c2abb: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2abc: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2abe: mov cl, byte ptr [eax + 9]
        R.push((R.ecx >>> 0)); // 7c2ac1: push ecx
        R.push(0xa784d0); // 7c2ac2: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2ac7: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2ac8: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2acd: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2ad0: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2ad5: pop edi
        R.esi = (R.pop()) | 0; // 7c2ad6: pop esi
        R.ebx = (R.pop()) | 0; // 7c2ad7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2ad8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2ada: pop ebp
        return R.ret(7); // 7c2adb: ret 0x1c
      case 0x7c2ade:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2ade: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2ae0: mov dl, byte ptr [eax + 9]
        R.push((R.edx >>> 0)); // 7c2ae3: push edx
        R.push(0x98806c); // 7c2ae4: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2ae9: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2aea: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2aef: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2af2: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2af7: pop edi
        R.esi = (R.pop()) | 0; // 7c2af8: pop esi
        R.ebx = (R.pop()) | 0; // 7c2af9: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2afa: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2afc: pop ebp
        return R.ret(7); // 7c2afd: ret 0x1c
      case 0x7c2b00:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2b00: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2b02: test cl, cl
        if (!R.zf) { pc = 0x7c2b0f; continue; } // 7c2b04: jne 0x7c2b0f
        pc = 0x7c2b06; continue;
      case 0x7c2b06:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2b06: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2b09: je 0x7c2f30
        pc = 0x7c2b0f; continue;
      case 0x7c2b0f:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2b0f: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2b3d; continue; } // 7c2b12: je 0x7c2b3d
        pc = 0x7c2b14; continue;
      case 0x7c2b14:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2b14: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c2b1a: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2b1b: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2b1d: mov cl, byte ptr [eax + 0xa]
        R.push((R.ecx >>> 0)); // 7c2b20: push ecx
        R.push(0xa784d0); // 7c2b21: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2b26: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2b27: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2b2c: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2b2f: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2b34: pop edi
        R.esi = (R.pop()) | 0; // 7c2b35: pop esi
        R.ebx = (R.pop()) | 0; // 7c2b36: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2b37: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2b39: pop ebp
        return R.ret(7); // 7c2b3a: ret 0x1c
      case 0x7c2b3d:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2b3d: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2b3f: mov dl, byte ptr [eax + 0xa]
        R.push((R.edx >>> 0)); // 7c2b42: push edx
        R.push(0x98806c); // 7c2b43: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2b48: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2b49: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2b4e: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2b51: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2b56: pop edi
        R.esi = (R.pop()) | 0; // 7c2b57: pop esi
        R.ebx = (R.pop()) | 0; // 7c2b58: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2b59: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2b5b: pop ebp
        return R.ret(7); // 7c2b5c: ret 0x1c
      case 0x7c2b5f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2b5f: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2b61: test cl, cl
        if (!R.zf) { pc = 0x7c2b6e; continue; } // 7c2b63: jne 0x7c2b6e
        pc = 0x7c2b65; continue;
      case 0x7c2b65:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2b65: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2b68: je 0x7c2f30
        pc = 0x7c2b6e; continue;
      case 0x7c2b6e:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2b6e: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2b9c; continue; } // 7c2b71: je 0x7c2b9c
        pc = 0x7c2b73; continue;
      case 0x7c2b73:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2b73: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c2b79: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2b7a: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2b7c: mov cl, byte ptr [eax + 0xb]
        R.push((R.ecx >>> 0)); // 7c2b7f: push ecx
        R.push(0xa784d0); // 7c2b80: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2b85: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2b86: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2b8b: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2b8e: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2b93: pop edi
        R.esi = (R.pop()) | 0; // 7c2b94: pop esi
        R.ebx = (R.pop()) | 0; // 7c2b95: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2b96: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2b98: pop ebp
        return R.ret(7); // 7c2b99: ret 0x1c
      case 0x7c2b9c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2b9c: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2b9e: mov dl, byte ptr [eax + 0xb]
        R.push((R.edx >>> 0)); // 7c2ba1: push edx
        R.push(0x98806c); // 7c2ba2: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2ba7: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2ba8: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2bad: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2bb0: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2bb5: pop edi
        R.esi = (R.pop()) | 0; // 7c2bb6: pop esi
        R.ebx = (R.pop()) | 0; // 7c2bb7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2bb8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2bba: pop ebp
        return R.ret(7); // 7c2bbb: ret 0x1c
      case 0x7c2bbe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2bbe: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2bc0: test cl, cl
        if (!R.zf) { pc = 0x7c2bcd; continue; } // 7c2bc2: jne 0x7c2bcd
        pc = 0x7c2bc4; continue;
      case 0x7c2bc4:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2bc4: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2bc7: je 0x7c2f30
        pc = 0x7c2bcd; continue;
      case 0x7c2bcd:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2bcd: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2bfb; continue; } // 7c2bd0: je 0x7c2bfb
        pc = 0x7c2bd2; continue;
      case 0x7c2bd2:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2bd2: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c2bd8: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2bd9: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2bdb: mov cl, byte ptr [eax + 0xc]
        R.push((R.ecx >>> 0)); // 7c2bde: push ecx
        R.push(0xa784d0); // 7c2bdf: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2be4: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2be5: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2bea: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2bed: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2bf2: pop edi
        R.esi = (R.pop()) | 0; // 7c2bf3: pop esi
        R.ebx = (R.pop()) | 0; // 7c2bf4: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2bf5: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2bf7: pop ebp
        return R.ret(7); // 7c2bf8: ret 0x1c
      case 0x7c2bfb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2bfb: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2bfd: mov dl, byte ptr [eax + 0xc]
        R.push((R.edx >>> 0)); // 7c2c00: push edx
        R.push(0x98806c); // 7c2c01: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2c06: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2c07: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2c0c: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2c0f: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2c14: pop edi
        R.esi = (R.pop()) | 0; // 7c2c15: pop esi
        R.ebx = (R.pop()) | 0; // 7c2c16: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2c17: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2c19: pop ebp
        return R.ret(7); // 7c2c1a: ret 0x1c
      case 0x7c2c1d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2c1d: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2c1f: test cl, cl
        if (!R.zf) { pc = 0x7c2c2c; continue; } // 7c2c21: jne 0x7c2c2c
        pc = 0x7c2c23; continue;
      case 0x7c2c23:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2c23: cmp dword ptr [ebp + 0x20], edi
        if (R.zf) { pc = 0x7c2f30; continue; } // 7c2c26: je 0x7c2f30
        pc = 0x7c2c2c; continue;
      case 0x7c2c2c:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2c2c: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2c5a; continue; } // 7c2c2f: je 0x7c2c5a
        pc = 0x7c2c31; continue;
      case 0x7c2c31:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2c31: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 7c2c37: push ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2c38: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2c3a: mov cl, byte ptr [eax + 0xd]
        R.push((R.ecx >>> 0)); // 7c2c3d: push ecx
        R.push(0xa784d0); // 7c2c3e: push 0xa784d0
        R.push((R.ebx >>> 0)); // 7c2c43: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2c44: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2c49: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2c4c: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2c51: pop edi
        R.esi = (R.pop()) | 0; // 7c2c52: pop esi
        R.ebx = (R.pop()) | 0; // 7c2c53: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2c54: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2c56: pop ebp
        return R.ret(7); // 7c2c57: ret 0x1c
      case 0x7c2c5a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2c5a: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2c5c: mov dl, byte ptr [eax + 0xd]
        pc = 0x7c2c5f; continue;
      case 0x7c2c5f:
        R.push((R.edx >>> 0)); // 7c2c5f: push edx
        pc = 0x7c2c60; continue;
      case 0x7c2c60:
        R.push(0x98806c); // 7c2c60: push 0x98806c
        R.push((R.ebx >>> 0)); // 7c2c65: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2c66: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2c6b: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2c6e: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2c73: pop edi
        R.esi = (R.pop()) | 0; // 7c2c74: pop esi
        R.ebx = (R.pop()) | 0; // 7c2c75: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2c76: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2c78: pop ebp
        return R.ret(7); // 7c2c79: ret 0x1c
      case 0x7c2c7c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2c7c: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2c7e: test cl, cl
        if (R.zf) { pc = 0x7c2d00; continue; } // 7c2c80: je 0x7c2d00
        pc = 0x7c2c82; continue;
      case 0x7c2c82:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2c82: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2cc4; continue; } // 7c2c85: je 0x7c2cc4
        pc = 0x7c2c87; continue;
      case 0x7c2c87:
        R.eax = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2c87: movsx eax, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c2c8b: mov dword ptr [esp + 0x10], eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2c8f: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2c95: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c2c99: mov dword ptr [esp + 0x14], ecx
        R.push((R.ecx >>> 0)); // 7c2c9d: push ecx
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c2c9e: sub esp, 8
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 7c2ca1: fidiv dword ptr [esp + 0x20]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 7c2ca5: fstp qword ptr [esp]
        R.push(0xa784b4); // 7c2ca8: push 0xa784b4
        R.push((R.ebx >>> 0)); // 7c2cad: push ebx
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 7c2cae: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c2cb3: add esp, 0x14
        R.eax = (0x1) | 0; // 7c2cb6: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2cbb: pop edi
        R.esi = (R.pop()) | 0; // 7c2cbc: pop esi
        R.ebx = (R.pop()) | 0; // 7c2cbd: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2cbe: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2cc0: pop ebp
        return R.ret(7); // 7c2cc1: ret 0x1c
      case 0x7c2cc4:
        R.edx = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2cc4: movsx edx, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2cc8: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2ccc: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2cd2: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7c2cd6: mov dword ptr [esp + 0x10], ecx
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c2cda: sub esp, 8
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 7c2cdd: fidiv dword ptr [esp + 0x18]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 7c2ce1: fstp qword ptr [esp]
        R.push(0x98fe94); // 7c2ce4: push 0x98fe94
        R.push((R.ebx >>> 0)); // 7c2ce9: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2cea: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2cef: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2cf2: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2cf7: pop edi
        R.esi = (R.pop()) | 0; // 7c2cf8: pop esi
        R.ebx = (R.pop()) | 0; // 7c2cf9: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2cfa: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2cfc: pop ebp
        return R.ret(7); // 7c2cfd: ret 0x1c
      case 0x7c2d00:
        R.edi = (0x99cc4c) | 0; // 7c2d00: mov edi, 0x99cc4c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c2d05: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c2d08: xor eax, eax
        R.str('repne scasb'); // 7c2d0a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7c2d0c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c2d0e: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7c2d10: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7c2d12: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 7c2d14: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7c2d16: shr ecx, 2
        R.str('rep movsd'); // 7c2d19: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7c2d1b: mov ecx, eax
        R.eax = (0x1) | 0; // 7c2d1d: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7c2d22: and ecx, 3
        R.str('rep movsb'); // 7c2d25: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 7c2d27: pop edi
        R.esi = (R.pop()) | 0; // 7c2d28: pop esi
        R.ebx = (R.pop()) | 0; // 7c2d29: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2d2a: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2d2c: pop ebp
        return R.ret(7); // 7c2d2d: ret 0x1c
      case 0x7c2d30:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c2d30: mov si, word ptr [eax + 0x10]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7c2d34: cmp si, di
        if (R.cLE) { pc = 0x7c2f30; continue; } // 7c2d37: jle 0x7c2f30
        pc = 0x7c2d3d; continue;
      case 0x7c2d3d:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2d3d: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2d86; continue; } // 7c2d40: je 0x7c2d86
        pc = 0x7c2d42; continue;
      case 0x7c2d42:
        R.edx = (((R.m.u16(((R.eax + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2d42: movsx edx, word ptr [eax + 0x12]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2d46: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2d4a: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2d4c: fild dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2d50: mov cl, byte ptr [eax]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c2d52: movsx eax, si
        R.st[0] = R.st[0] * 100.0; // 7c2d55: fmul dword ptr [0x968960]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c2d5b: mov dword ptr [esp + 0x10], eax
        R.push((R.ecx >>> 0)); // 7c2d5f: push ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 7c2d60: fidiv dword ptr [esp + 0x14]
        R.ftol(); // 7c2d64: call 0x945640
        R.push((R.eax >>> 0)); // 7c2d69: push eax
        R.push(0xa784a8); // 7c2d6a: push 0xa784a8
        R.push((R.ebx >>> 0)); // 7c2d6f: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2d70: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2d75: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2d78: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2d7d: pop edi
        R.esi = (R.pop()) | 0; // 7c2d7e: pop esi
        R.ebx = (R.pop()) | 0; // 7c2d7f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2d80: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2d82: pop ebp
        return R.ret(7); // 7c2d83: ret 0x1c
      case 0x7c2d86:
        R.ecx = (((R.m.u16(((R.eax + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2d86: movsx ecx, word ptr [eax + 0x12]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7c2d8a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2d8e: fild dword ptr [esp + 0x10]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c2d92: movsx edx, si
        R.st[0] = R.st[0] * 100.0; // 7c2d95: fmul dword ptr [0x968960]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2d9b: mov dword ptr [esp + 0x10], edx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 7c2d9f: fidiv dword ptr [esp + 0x10]
        R.ftol(); // 7c2da3: call 0x945640
        R.push((R.eax >>> 0)); // 7c2da8: push eax
        R.push(0x98e8d4); // 7c2da9: push 0x98e8d4
        R.push((R.ebx >>> 0)); // 7c2dae: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2daf: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2db4: add esp, 0xc
        R.eax = (0x1) | 0; // 7c2db7: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2dbc: pop edi
        R.esi = (R.pop()) | 0; // 7c2dbd: pop esi
        R.ebx = (R.pop()) | 0; // 7c2dbe: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2dbf: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2dc1: pop ebp
        return R.ret(7); // 7c2dc2: ret 0x1c
      case 0x7c2dc5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2dc5: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2dc7: test cl, cl
        if (R.cBE) { pc = 0x7c2e9f; continue; } // 7c2dc9: jbe 0x7c2e9f
        pc = 0x7c2dcf; continue;
      case 0x7c2dcf:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2dcf: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2ded; continue; } // 7c2dd2: je 0x7c2ded
        pc = 0x7c2dd4; continue;
      case 0x7c2dd4:
        R.eax = (((R.m.u16(((R.eax + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2dd4: movsx eax, word ptr [eax + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2dd8: and ecx, 0xff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c2dde: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2de2: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c2de6: mov dword ptr [esp + 0x14], ecx
        R.push((R.ecx >>> 0)); // 7c2dea: push ecx
        pc = 0x7c2e4b; continue; // 7c2deb: jmp 0x7c2e4b
      case 0x7c2ded:
        R.edx = (((R.m.u16(((R.eax + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2ded: movsx edx, word ptr [eax + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2df1: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2df5: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2dfb: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7c2dff: mov dword ptr [esp + 0x10], ecx
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c2e03: sub esp, 8
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 7c2e06: fidiv dword ptr [esp + 0x18]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 7c2e0a: fstp qword ptr [esp]
        R.push(0x99ccc8); // 7c2e0d: push 0x99ccc8
        R.push((R.ebx >>> 0)); // 7c2e12: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2e13: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2e18: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2e1b: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2e20: pop edi
        R.esi = (R.pop()) | 0; // 7c2e21: pop esi
        R.ebx = (R.pop()) | 0; // 7c2e22: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2e23: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2e25: pop ebp
        return R.ret(7); // 7c2e26: ret 0x1c
      case 0x7c2e29:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2e29: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c2e2b: test cl, cl
        if (R.cBE) { pc = 0x7c2e9f; continue; } // 7c2e2d: jbe 0x7c2e9f
        pc = 0x7c2e2f; continue;
      case 0x7c2e2f:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2e2f: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2e71; continue; } // 7c2e32: je 0x7c2e71
        pc = 0x7c2e34; continue;
      case 0x7c2e34:
        R.eax = (((R.m.u16(((R.eax + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2e34: movsx eax, word ptr [eax + 0x16]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2e38: and ecx, 0xff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c2e3e: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2e42: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c2e46: mov dword ptr [esp + 0x14], ecx
        R.push((R.ecx >>> 0)); // 7c2e4a: push ecx
        pc = 0x7c2e4b; continue;
      case 0x7c2e4b:
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 7c2e4b: fidiv dword ptr [esp + 0x18]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c2e4f: sub esp, 8
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 7c2e52: fstp qword ptr [esp]
        R.push(0xa7849c); // 7c2e55: push 0xa7849c
        R.push((R.ebx >>> 0)); // 7c2e5a: push ebx
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 7c2e5b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c2e60: add esp, 0x14
        R.eax = (0x1) | 0; // 7c2e63: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2e68: pop edi
        R.esi = (R.pop()) | 0; // 7c2e69: pop esi
        R.ebx = (R.pop()) | 0; // 7c2e6a: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2e6b: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2e6d: pop ebp
        return R.ret(7); // 7c2e6e: ret 0x1c
      case 0x7c2e71:
        R.edx = (((R.m.u16(((R.eax + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2e71: movsx edx, word ptr [eax + 0x16]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2e75: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2e79: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2e7f: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7c2e83: mov dword ptr [esp + 0x10], ecx
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c2e87: sub esp, 8
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 7c2e8a: fidiv dword ptr [esp + 0x18]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 7c2e8e: fstp qword ptr [esp]
        R.push(0x99ccc8); // 7c2e91: push 0x99ccc8
        R.push((R.ebx >>> 0)); // 7c2e96: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2e97: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2e9c: add esp, 0x10
        pc = 0x7c2e9f; continue;
      case 0x7c2e9f:
        R.eax = (0x1) | 0; // 7c2e9f: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2ea4: pop edi
        R.esi = (R.pop()) | 0; // 7c2ea5: pop esi
        R.ebx = (R.pop()) | 0; // 7c2ea6: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2ea7: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2ea9: pop ebp
        return R.ret(7); // 7c2eaa: ret 0x1c
      case 0x7c2ead:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c2ead: mov si, word ptr [eax + 0x18]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7c2eb1: cmp si, di
        if (R.cLE) { pc = 0x7c2f30; continue; } // 7c2eb4: jle 0x7c2f30
        pc = 0x7c2eb6; continue;
      case 0x7c2eb6:
        R.sub(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7c2eb6: cmp dword ptr [ebp + 0x1c], edi
        if (R.zf) { pc = 0x7c2eff; continue; } // 7c2eb9: je 0x7c2eff
        pc = 0x7c2ebb; continue;
      case 0x7c2ebb:
        R.edx = (((R.m.u16(((R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2ebb: movsx edx, word ptr [eax + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2ebf: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2ec3: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2ec5: fild dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2ec9: mov cl, byte ptr [eax]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c2ecb: movsx eax, si
        R.st[0] = R.st[0] * 100.0; // 7c2ece: fmul dword ptr [0x968960]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c2ed4: mov dword ptr [esp + 0x10], eax
        R.push((R.ecx >>> 0)); // 7c2ed8: push ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 7c2ed9: fidiv dword ptr [esp + 0x14]
        R.ftol(); // 7c2edd: call 0x945640
        R.push((R.eax >>> 0)); // 7c2ee2: push eax
        R.push(0xa784a8); // 7c2ee3: push 0xa784a8
        R.push((R.ebx >>> 0)); // 7c2ee8: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 7c2ee9: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c2eee: add esp, 0x10
        R.eax = (0x1) | 0; // 7c2ef1: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2ef6: pop edi
        R.esi = (R.pop()) | 0; // 7c2ef7: pop esi
        R.ebx = (R.pop()) | 0; // 7c2ef8: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2ef9: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2efb: pop ebp
        return R.ret(7); // 7c2efc: ret 0x1c
      case 0x7c2eff:
        R.ecx = (((R.m.u16(((R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c2eff: movsx ecx, word ptr [eax + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7c2f03: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2f07: fild dword ptr [esp + 0x10]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c2f0b: movsx edx, si
        R.st[0] = R.st[0] * 100.0; // 7c2f0e: fmul dword ptr [0x968960]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2f14: mov dword ptr [esp + 0x10], edx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 7c2f18: fidiv dword ptr [esp + 0x10]
        R.ftol(); // 7c2f1c: call 0x945640
        R.push((R.eax >>> 0)); // 7c2f21: push eax
        R.push(0x98e8d4); // 7c2f22: push 0x98e8d4
        R.push((R.ebx >>> 0)); // 7c2f27: push ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7c2f28: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c2f2d: add esp, 0xc
        pc = 0x7c2f30; continue;
      case 0x7c2f30:
        R.eax = (0x1) | 0; // 7c2f30: mov eax, 1
        R.edi = (R.pop()) | 0; // 7c2f35: pop edi
        R.esi = (R.pop()) | 0; // 7c2f36: pop esi
        R.ebx = (R.pop()) | 0; // 7c2f37: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2f38: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2f3a: pop ebp
        return R.ret(7); // 7c2f3b: ret 0x1c
      case 0x7c2f3e:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 7c2f3e: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7c2f45: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 7c2f49: push eax
        R.push((R.ecx >>> 0)); // 7c2f4a: push ecx
        R.push((R.edi >>> 0)); // 7c2f4b: push edi
        R.push((R.edi >>> 0)); // 7c2f4c: push edi
        R.push(0xa78310); // 7c2f4d: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c2f52: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c2f57: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 7c2f5a: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7c2f61: lea eax, [esp + 0x18]
        R.push(0x91b); // 7c2f65: push 0x91b
        R.push((R.edx >>> 0)); // 7c2f6a: push edx
        R.push((R.eax >>> 0)); // 7c2f6b: push eax
        pc = 0x7c2f6c; continue;
      case 0x7c2f6c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c2f6c: call 0x90d130
        R.push((R.eax >>> 0)); // 7c2f71: push eax
        R.push(0x9870e8); // 7c2f72: push 0x9870e8
        R.push(0xae24d0); // 7c2f77: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c2f7c: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c2f81: push edi
        R.push(0xae24d0); // 7c2f82: push 0xae24d0
        R.push(0x9870e0); // 7c2f87: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c2f8c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c2f91: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c2f94: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c2f9a: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c2f9c: pop edi
        R.esi = (R.pop()) | 0; // 7c2f9d: pop esi
        R.ebx = (R.pop()) | 0; // 7c2f9e: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c2f9f: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c2fa1: pop ebp
        return R.ret(7); // 7c2fa2: ret 0x1c
      case 0x7c2fa5:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 7c2fa5: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7c2fac: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 7c2fb0: push ecx
        R.push((R.edx >>> 0)); // 7c2fb1: push edx
        R.push(0x0); // 7c2fb2: push 0
        R.push(0x0); // 7c2fb4: push 0
        R.push(0xa78310); // 7c2fb6: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c2fbb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c2fc0: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 7c2fc3: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7c2fca: lea ecx, [esp + 0x18]
        R.push(0x7ff); // 7c2fce: push 0x7ff
        R.push((R.eax >>> 0)); // 7c2fd3: push eax
        R.push((R.ecx >>> 0)); // 7c2fd4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c2fd5: call 0x90d130
        R.push((R.eax >>> 0)); // 7c2fda: push eax
        R.push(0x9870e8); // 7c2fdb: push 0x9870e8
        R.push(0xae24d0); // 7c2fe0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c2fe5: call 0x944c9f
        R.push(0x0); // 7c2fea: push 0
        R.push(0xae24d0); // 7c2fec: push 0xae24d0
        R.push(0x9870e0); // 7c2ff1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c2ff6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c2ffb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c2ffe: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c3008: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c300a: pop edi
        R.esi = (R.pop()) | 0; // 7c300b: pop esi
        R.ebx = (R.pop()) | 0; // 7c300c: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c300d: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c300f: pop ebp
        return R.ret(7); // 7c3010: ret 0x1c
      default: throw new Error(`f_7c2750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
