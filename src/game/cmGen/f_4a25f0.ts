// 0x4a25f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a25f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a25f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a25f0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4a25f0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 4a25f6: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 4a25f7: mov ebp, dword ptr [esp + 0x208]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4a25fe: test ebp, ebp
        if (!R.zf) { pc = 0x4a266a; continue; } // 4a2600: jne 0x4a266a
        pc = 0x4a2602; continue;
      case 0x4a2602:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 4a2602: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 4a2606: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 4a260d: push eax
        R.push((R.ecx >>> 0)); // 4a260e: push ecx
        R.push((R.ebp >>> 0)); // 4a260f: push ebp
        R.push((R.ebp >>> 0)); // 4a2610: push ebp
        R.push(0x99ca94); // 4a2611: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a2616: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a261b: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4a261e: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4a2622: lea eax, [esp + 0x104]
        R.push(0x707); // 4a2629: push 0x707
        R.push((R.edx >>> 0)); // 4a262e: push edx
        R.push((R.eax >>> 0)); // 4a262f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a2630: call 0x90d130
        R.push((R.eax >>> 0)); // 4a2635: push eax
        R.push(0x9870e8); // 4a2636: push 0x9870e8
        R.push(0xae24d0); // 4a263b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a2640: call 0x944c9f
        R.push((R.ebp >>> 0)); // 4a2645: push ebp
        R.push(0xae24d0); // 4a2646: push 0xae24d0
        R.push(0x9870e0); // 4a264b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a2650: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a2655: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 4a2658: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a265e: xor eax, eax
        R.ebp = (R.pop()) | 0; // 4a2660: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a2661: add esp, 0x200
        return R.ret(1); // 4a2667: ret 4
      case 0x4a266a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a266a: mov al, byte ptr [ebp + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a266d: test al, al
        if (R.zf) { pc = 0x4a267d; continue; } // 4a266f: je 0x4a267d
        pc = 0x4a2671; continue;
      case 0x4a2671:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a2671: xor eax, eax
        R.ebp = (R.pop()) | 0; // 4a2673: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a2674: add esp, 0x200
        return R.ret(1); // 4a267a: ret 4
      case 0x4a267d:
        R.eax = (R.m.u32(((R.ecx + 0x5ca) | 0) >>> 0)) | 0; // 4a267d: mov eax, dword ptr [ecx + 0x5ca]
        R.push((R.ebx >>> 0)); // 4a2683: push ebx
        R.push((R.esi >>> 0)); // 4a2684: push esi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a2685: inc eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4a2686: xor esi, esi
        R.push((R.edi >>> 0)); // 4a2688: push edi
        R.m.w32(((R.ecx + 0x5ca) | 0) >>> 0, (R.eax >>> 0)); // 4a2689: mov dword ptr [ecx + 0x5ca], eax
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 4a268f: or edx, 0xffffffff
        pc = 0x4a2692; continue;
      case 0x4a2692:
        R.eax = ((R.esi >>> 0)) | 0; // 4a2692: mov eax, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4a2694: xor edi, edi
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 4a2696: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4a2699: add eax, esi
        R.ebx = (((R.esi + R.ebp) | 0)) | 0; // 4a269b: lea ebx, [esi + ebp]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 4a269e: lea eax, [esi + eax*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 4a26a1: lea eax, [eax + eax*2]
        R.eax = (((R.ebx + R.eax * 4 + 0x1c2) | 0)) | 0; // 4a26a4: lea eax, [ebx + eax*4 + 0x1c2]
        pc = 0x4a26ab; continue;
      case 0x4a26ab:
        R.sub(R.m.u32(((R.eax + -0x32) | 0) >>> 0), (R.edx >>> 0), 32); // 4a26ab: cmp dword ptr [eax - 0x32], edx
        if (R.zf) { pc = 0x4a27d8; continue; } // 4a26ae: je 0x4a27d8
        pc = 0x4a26b4; continue;
      case 0x4a26b4:
        R.sub(R.m.u32(((R.eax + -0x2e) | 0) >>> 0), (R.edx >>> 0), 32); // 4a26b4: cmp dword ptr [eax - 0x2e], edx
        if (R.zf) { pc = 0x4a27d8; continue; } // 4a26b7: je 0x4a27d8
        pc = 0x4a26bd; continue;
      case 0x4a26bd:
        R.sub((R.edi >>> 0), 0xa, 32); // 4a26bd: cmp edi, 0xa
        if (R.cLE) { pc = 0x4a26ca; continue; } // 4a26c0: jle 0x4a26ca
        pc = 0x4a26c2; continue;
      case 0x4a26c2:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 4a26c2: cmp byte ptr [eax], dl
        if (R.zf) { pc = 0x4a27d8; continue; } // 4a26c4: je 0x4a27d8
        pc = 0x4a26ca; continue;
      case 0x4a26ca:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a26ca: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a26cc: mov bl, byte ptr [eax + 0xc]
        R.m.w32(((R.ecx + 0x56a) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x56a) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a26cf: add dword ptr [ecx + 0x56a], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a26d5: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a26d7: mov bl, byte ptr [eax + 0xd]
        R.m.w32(((R.ecx + 0x56e) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x56e) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a26da: add dword ptr [ecx + 0x56e], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a26e0: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a26e2: mov bl, byte ptr [eax + 0xe]
        R.m.w32(((R.ecx + 0x572) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x572) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a26e5: add dword ptr [ecx + 0x572], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a26eb: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a26ed: mov bl, byte ptr [eax + 0xf]
        R.m.w32(((R.ecx + 0x576) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x576) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a26f0: add dword ptr [ecx + 0x576], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a26f6: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a26f8: mov bl, byte ptr [eax + 0x10]
        R.m.w32(((R.ecx + 0x57a) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x57a) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a26fb: add dword ptr [ecx + 0x57a], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2701: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2703: mov bl, byte ptr [eax + 0x11]
        R.m.w32(((R.ecx + 0x57e) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x57e) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2706: add dword ptr [ecx + 0x57e], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a270c: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a270e: mov bl, byte ptr [eax - 0xd]
        R.m.w32(((R.ecx + 0x582) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x582) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2711: add dword ptr [ecx + 0x582], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2717: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2719: mov bl, byte ptr [eax - 0xc]
        R.m.w32(((R.ecx + 0x586) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x586) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a271c: add dword ptr [ecx + 0x586], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2722: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2724: mov bl, byte ptr [eax - 0x11]
        R.m.w32(((R.ecx + 0x58a) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x58a) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2727: add dword ptr [ecx + 0x58a], ebx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4a272d: test esi, esi
        if (!R.zf) { pc = 0x4a2754; continue; } // 4a272f: jne 0x4a2754
        pc = 0x4a2731; continue;
      case 0x4a2731:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2731: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2733: mov bl, byte ptr [eax - 0xd]
        R.m.w32(((R.ecx + 0x58e) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x58e) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2736: add dword ptr [ecx + 0x58e], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a273c: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a273e: mov bl, byte ptr [eax - 0xc]
        R.m.w32(((R.ecx + 0x592) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x592) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2741: add dword ptr [ecx + 0x592], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2747: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2749: mov bl, byte ptr [eax - 0x11]
        R.m.w32(((R.ecx + 0x596) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x596) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a274c: add dword ptr [ecx + 0x596], ebx
        pc = 0x4a2775; continue; // 4a2752: jmp 0x4a2775
      case 0x4a2754:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2754: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2756: mov bl, byte ptr [eax - 0xd]
        R.m.w32(((R.ecx + 0x59a) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x59a) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2759: add dword ptr [ecx + 0x59a], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a275f: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2761: mov bl, byte ptr [eax - 0xc]
        R.m.w32(((R.ecx + 0x59e) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x59e) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2764: add dword ptr [ecx + 0x59e], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a276a: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a276c: mov bl, byte ptr [eax - 0x11]
        R.m.w32(((R.ecx + 0x5a2) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5a2) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a276f: add dword ptr [ecx + 0x5a2], ebx
        pc = 0x4a2775; continue;
      case 0x4a2775:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2775: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2777: mov bl, byte ptr [eax - 0xb]
        R.m.w32(((R.ecx + 0x5a6) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5a6) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a277a: add dword ptr [ecx + 0x5a6], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2780: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2782: mov bl, byte ptr [eax - 0xa]
        R.m.w32(((R.ecx + 0x5aa) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5aa) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2785: add dword ptr [ecx + 0x5aa], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a278b: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a278d: mov bl, byte ptr [eax + 0x15]
        R.m.w32(((R.ecx + 0x5ae) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5ae) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a2790: add dword ptr [ecx + 0x5ae], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a2796: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2798: mov bl, byte ptr [eax - 7]
        R.m.w32(((R.ecx + 0x5b2) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5b2) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a279b: add dword ptr [ecx + 0x5b2], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a27a1: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a27a3: mov bl, byte ptr [eax - 9]
        R.m.w32(((R.ecx + 0x5b6) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5b6) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a27a6: add dword ptr [ecx + 0x5b6], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a27ac: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a27ae: mov bl, byte ptr [eax - 8]
        R.m.w32(((R.ecx + 0x5ba) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5ba) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a27b1: add dword ptr [ecx + 0x5ba], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a27b7: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a27b9: mov bl, byte ptr [eax + 3]
        R.m.w32(((R.ecx + 0x5be) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5be) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a27bc: add dword ptr [ecx + 0x5be], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a27c2: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a27c4: mov bl, byte ptr [eax - 6]
        R.m.w32(((R.ecx + 0x5c2) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5c2) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a27c7: add dword ptr [ecx + 0x5c2], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a27cd: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a27cf: mov bl, byte ptr [eax - 5]
        R.m.w32(((R.ecx + 0x5c6) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x5c6) | 0) >>> 0), (R.ebx >>> 0), 32)); // 4a27d2: add dword ptr [ecx + 0x5c6], ebx
        pc = 0x4a27d8; continue;
      case 0x4a27d8:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 4a27d8: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x49, 32)) | 0; // 4a27d9: add eax, 0x49
        R.sub((R.edi >>> 0), 0x14, 32); // 4a27dc: cmp edi, 0x14
        if (R.cL) { pc = 0x4a26ab; continue; } // 4a27df: jl 0x4a26ab
        pc = 0x4a27e5; continue;
      case 0x4a27e5:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 4a27e5: inc esi
        R.sub((R.esi >>> 0), 0x2, 32); // 4a27e6: cmp esi, 2
        if (R.cL) { pc = 0x4a2692; continue; } // 4a27e9: jl 0x4a2692
        pc = 0x4a27ef; continue;
      case 0x4a27ef:
        R.edi = (R.pop()) | 0; // 4a27ef: pop edi
        R.esi = (R.pop()) | 0; // 4a27f0: pop esi
        R.ebx = (R.pop()) | 0; // 4a27f1: pop ebx
        R.eax = (0x1) | 0; // 4a27f2: mov eax, 1
        R.ebp = (R.pop()) | 0; // 4a27f7: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a27f8: add esp, 0x200
        return R.ret(1); // 4a27fe: ret 4
      default: throw new Error(`f_4a25f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
