// 0x6d26b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 544710=3, 7172d0=1tc, 76d940=1c, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d26b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d26b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d26b0:
        R.esp = (R.sub((R.esp >>> 0), 0x34, 32)) | 0; // 6d26b0: sub esp, 0x34
        R.eax = (0x1) | 0; // 6d26b3: mov eax, 1
        R.push((R.ebx >>> 0)); // 6d26b8: push ebx
        R.push((R.ebp >>> 0)); // 6d26b9: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6d26ba: mov ebp, dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d26be: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6d26c2: mov dword ptr [esp + 0xc], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d26c6: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d26ca: mov eax, dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6d26ce: mov dword ptr [esp + 8], eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6d26d2: mov eax, dword ptr [ebp]
        R.push((R.esi >>> 0)); // 6d26d5: push esi
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 6d26d6: cmp eax, -2
        R.push((R.edi >>> 0)); // 6d26d9: push edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 6d26da: mov dword ptr [esp + 0x28], 0
        if (!R.zf) { pc = 0x6d26eb; continue; } // 6d26e2: jne 0x6d26eb
        pc = 0x6d26e4; continue;
      case 0x6d26e4:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x5); // 6d26e4: mov byte ptr [esp + 0x58], 5
        pc = 0x6d2762; continue; // 6d26e9: jmp 0x6d2762
      case 0x6d26eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d26eb: mov al, byte ptr [ebp + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d26ee: test al, al
        if (R.zf) { pc = 0x6d2724; continue; } // 6d26f0: je 0x6d2724
        pc = 0x6d26f2; continue;
      case 0x6d26f2:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d26f2: mov ecx, dword ptr [esp + 0x54]
        R.eax = (0x10624dd3) | 0; // 6d26f6: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d26fb: movsx ecx, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d2702: imul ecx
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d2704: mov ecx, dword ptr [ebp + 0x14]
        R.eax = ((R.edx >>> 0)) | 0; // 6d2707: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 6d2709: sar eax, 5
        R.edx = ((R.eax >>> 0)) | 0; // 6d270c: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6d270e: shr edx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d2711: add eax, edx
        R.edx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2713: movsx edx, word ptr [ecx + 0x69]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d2717: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d2719: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d271a: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6d271c: sar eax, 1
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d271e: mov byte ptr [esp + 0x58], al
        pc = 0x6d2759; continue; // 6d2722: jmp 0x6d2759
      case 0x6d2724:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6d2724: mov ecx, dword ptr [0xb74318]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d272a: test ecx, ecx
        if (R.zf) { pc = 0x6d274f; continue; } // 6d272c: je 0x6d274f
        pc = 0x6d272e; continue;
      case 0x6d272e:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d272e: mov eax, dword ptr [ebp + 0x14]
        R.push((R.eax >>> 0)); // 6d2731: push eax
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 6d2732: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2737: test eax, eax
        if (R.zf) { pc = 0x6d274f; continue; } // 6d2739: je 0x6d274f
        pc = 0x6d273b; continue;
      case 0x6d273b:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d273b: mov ecx, dword ptr [ebp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d273e: mov ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0xf, 16); // 6d2742: cmp ax, 0xf
        if (!R.cLE) { pc = 0x6d2755; continue; } // 6d2746: jg 0x6d2755
        pc = 0x6d2748; continue;
      case 0x6d2748:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0xf); // 6d2748: mov byte ptr [esp + 0x58], 0xf
        pc = 0x6d2762; continue; // 6d274d: jmp 0x6d2762
      case 0x6d274f:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d274f: mov edx, dword ptr [ebp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2752: mov al, byte ptr [edx + 0x69]
        pc = 0x6d2755; continue;
      case 0x6d2755:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d2755: mov byte ptr [esp + 0x58], al
        pc = 0x6d2759; continue;
      case 0x6d2759:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6d2759: cmp al, 0x14
        if (R.cLE) { pc = 0x6d2762; continue; } // 6d275b: jle 0x6d2762
        pc = 0x6d275d; continue;
      case 0x6d275d:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x14); // 6d275d: mov byte ptr [esp + 0x58], 0x14
        pc = 0x6d2762; continue;
      case 0x6d2762:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6d2762: mov ecx, dword ptr [esp + 0x48]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d2766: test ecx, ecx
        if (R.zf) { pc = 0x6d27d6; continue; } // 6d2768: je 0x6d27d6
        pc = 0x6d276a; continue;
      case 0x6d276a:
        R.fpush(R.f32(((R.esp + 0x5c) | 0))); // 6d276a: fld dword ptr [esp + 0x5c]
        R.fcom(R.st[0], 8.0); R.fpop(); // 6d276e: fcomp qword ptr [0x968f10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2774: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2776: test ah, 1
        if (!R.zf) { pc = 0x6d27d6; continue; } // 6d2779: jne 0x6d27d6
        pc = 0x6d277b; continue;
      case 0x6d277b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d277b: mov al, byte ptr [ecx + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d277e: test al, al
        if (!R.zf) { pc = 0x6d2790; continue; } // 6d2780: jne 0x6d2790
        pc = 0x6d2782; continue;
      case 0x6d2782:
        R.fpush(R.f32(((R.esp + 0x5c) | 0))); // 6d2782: fld dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 0.9090908765792847; // 6d2786: fmul dword ptr [0x96d48c]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d278c: fstp dword ptr [esp + 0x10]
        pc = 0x6d2790; continue;
      case 0x6d2790:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2790: mov al, byte ptr [ecx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2793: test al, al
        if (!R.zf) { pc = 0x6d27a5; continue; } // 6d2795: jne 0x6d27a5
        pc = 0x6d2797; continue;
      case 0x6d2797:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2797: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9523810148239136; // 6d279b: fmul dword ptr [0x96d488]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d27a1: fstp dword ptr [esp + 0x10]
        pc = 0x6d27a5; continue;
      case 0x6d27a5:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d27a5: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d27a7: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d27a9: mov dl, byte ptr [ecx + 0xe]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d27ac: mov al, byte ptr [ecx + 0xd]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d27af: sub eax, edx
        if (R.zf) { pc = 0x6d27c1; continue; } // 6d27b1: je 0x6d27c1
        pc = 0x6d27b3; continue;
      case 0x6d27b3:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d27b3: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9523810148239136; // 6d27b7: fmul dword ptr [0x96d488]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d27bd: fstp dword ptr [esp + 0x10]
        pc = 0x6d27c1; continue;
      case 0x6d27c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d27c1: mov al, byte ptr [ecx + 0x23]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d27c4: test al, al
        if (R.zf) { pc = 0x6d27d6; continue; } // 6d27c6: je 0x6d27d6
        pc = 0x6d27c8; continue;
      case 0x6d27c8:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d27c8: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9090908765792847; // 6d27cc: fmul dword ptr [0x96d48c]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d27d2: fstp dword ptr [esp + 0x10]
        pc = 0x6d27d6; continue;
      case 0x6d27d6:
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d27d6: mov esi, dword ptr [esp + 0x4c]
        R.eax = (0x10624dd3) | 0; // 6d27da: mov eax, 0x10624dd3
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d27df: mov ecx, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d27e2: movsx ecx, word ptr [ecx + 0xb]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d27e6: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d27e8: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d27eb: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d27ed: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d27f0: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d27f2: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 6d27f5: cmp dl, 0x16
        if (!R.cL) { pc = 0x6d27fc; continue; } // 6d27f8: jge 0x6d27fc
        pc = 0x6d27fa; continue;
      case 0x6d27fa:
        R.edx = ((R.edx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 6d27fa: mov dl, 0x16
        pc = 0x6d27fc; continue;
      case 0x6d27fc:
        R.edi = ((R.edi & 0xffff0000) | (((((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d27fc: movsx di, byte ptr [esp + 0x58]
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6d2802: mov ebx, dword ptr [esp + 0x50]
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6d2806: mov word ptr [esp + 0x34], di
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d280b: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d280f: sub eax, edi
        R.push((R.ebx >>> 0)); // 6d2811: push ebx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6d2812: mov dword ptr [esp + 0x3c], eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d2816: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d281b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d281e: test eax, eax
        if (!R.zf) { pc = 0x6d28a8; continue; } // 6d2820: jne 0x6d28a8
        pc = 0x6d2826; continue;
      case 0x6d2826:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0xfffffffe, 32); // 6d2826: cmp dword ptr [ebp], -2
        if (!R.zf) { pc = 0x6d2838; continue; } // 6d282a: jne 0x6d2838
        pc = 0x6d282c; continue;
      case 0x6d282c:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 6d282c: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d282f: test eax, eax
        if (R.zf) { pc = 0x6d2838; continue; } // 6d2831: je 0x6d2838
        pc = 0x6d2833; continue;
      case 0x6d2833:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x1a) | 0) >>> 0), 32); // 6d2833: cmp eax, dword ptr [esi + 0x1a]
        if (R.zf) { pc = 0x6d28a8; continue; } // 6d2836: je 0x6d28a8
        pc = 0x6d2838; continue;
      case 0x6d2838:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d2838: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d283b: test eax, eax
        if (R.zf) { pc = 0x6d2849; continue; } // 6d283d: je 0x6d2849
        pc = 0x6d283f; continue;
      case 0x6d283f:
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 6d283f: mov ecx, dword ptr [eax + 0x5d]
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 6d2842: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d2845: cmp ecx, eax
        if (R.zf) { pc = 0x6d28a8; continue; } // 6d2847: je 0x6d28a8
        pc = 0x6d2849; continue;
      case 0x6d2849:
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 6d2849: mov edx, dword ptr [ebx + 0x53]
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 6d284c: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d284f: cmp edx, eax
        if (R.zf) { pc = 0x6d28a8; continue; } // 6d2851: je 0x6d28a8
        pc = 0x6d2853; continue;
      case 0x6d2853:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d2853: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2856: movsx ecx, word ptr [eax + 9]
        R.eax = (0x10624dd3) | 0; // 6d285a: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d285f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d2861: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 6d2864: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d2866: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d2869: add edx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d286b: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 6d286e: cmp dl, 0x16
        if (!R.cL) { pc = 0x6d2875; continue; } // 6d2871: jge 0x6d2875
        pc = 0x6d2873; continue;
      case 0x6d2873:
        R.edx = ((R.edx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 6d2873: mov dl, 0x16
        pc = 0x6d2875; continue;
      case 0x6d2875:
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6d2875: lea eax, [edi + edi*4]
        R.ecx = (0xca) | 0; // 6d2878: mov ecx, 0xca
        R.edx = ((R.edx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d287d: movsx dx, dl
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d2881: shl eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d2883: sub ecx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6d2885: sub edx, edi
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2887: movsx eax, cx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d288a: movsx ecx, dx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d288d: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6d288f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d2890: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6d2892: sar eax, 1
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 6d2894: cmp ax, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d2898: mov dword ptr [esp + 0x2c], eax
        if (!R.cL) { pc = 0x6d28dc; continue; } // 6d289c: jge 0x6d28dc
        pc = 0x6d289e; continue;
      case 0x6d289e:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x4); // 6d289e: mov dword ptr [esp + 0x2c], 4
        pc = 0x6d28dc; continue; // 6d28a6: jmp 0x6d28dc
      case 0x6d28a8:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d28a8: mov edx, dword ptr [esi + 0x61]
        R.eax = (0x10624dd3) | 0; // 6d28ab: mov eax, 0x10624dd3
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1); // 6d28b0: mov dword ptr [esp + 0x28], 1
        R.ecx = (((R.m.u16(((R.edx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d28b8: movsx ecx, word ptr [edx + 9]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d28bc: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d28be: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d28c1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d28c3: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d28c6: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d28c8: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 6d28cb: cmp dl, 0x16
        if (!R.cL) { pc = 0x6d28d2; continue; } // 6d28ce: jge 0x6d28d2
        pc = 0x6d28d0; continue;
      case 0x6d28d0:
        R.edx = ((R.edx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 6d28d0: mov dl, 0x16
        pc = 0x6d28d2; continue;
      case 0x6d28d2:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d28d2: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d28d6: sub eax, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d28d8: mov dword ptr [esp + 0x2c], eax
        pc = 0x6d28dc; continue;
      case 0x6d28dc:
        R.push((R.ebx >>> 0)); // 6d28dc: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d28dd: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d28e2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d28e5: test eax, eax
        if (R.zf) { pc = 0x6d2b7c; continue; } // 6d28e7: je 0x6d2b7c
        pc = 0x6d28ed; continue;
      case 0x6d28ed:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d28ed: mov ecx, dword ptr [esi + 0x61]
        R.eax = (0x10624dd3) | 0; // 6d28f0: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d28f5: movsx ecx, word ptr [ecx + 0xd]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d28f9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d28fb: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d28fe: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d2900: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d2903: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d2905: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d2908: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d290f; continue; } // 6d290b: jge 0x6d290f
        pc = 0x6d290d; continue;
      case 0x6d290d:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d290d: mov dl, 0x15
        pc = 0x6d290f; continue;
      case 0x6d290f:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d290f: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d2913: sub eax, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6d2915: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2919: mov al, byte ptr [ebp + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6d291c: cmp al, 0xa
        if (!R.zf) { pc = 0x6d2e44; continue; } // 6d291e: jne 0x6d2e44
        pc = 0x6d2924; continue;
      case 0x6d2924:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6d2924: mov ecx, dword ptr [0xb74318]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d292a: test ecx, ecx
        if (R.zf) { pc = 0x6d2e44; continue; } // 6d292c: je 0x6d2e44
        pc = 0x6d2932; continue;
      case 0x6d2932:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d2932: mov edx, dword ptr [ebp + 0x14]
        R.push((R.edx >>> 0)); // 6d2935: push edx
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 6d2936: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d293b: test eax, eax
        if (R.zf) { pc = 0x6d2e44; continue; } // 6d293d: je 0x6d2e44
        pc = 0x6d2943; continue;
      case 0x6d2943:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d2943: mov eax, dword ptr [ebp + 0x14]
        R.sub(R.m.u16(((R.eax + 0x69) | 0) >>> 0), 0x11, 16); // 6d2946: cmp word ptr [eax + 0x69], 0x11
        if (R.cL) { pc = 0x6d2e44; continue; } // 6d294b: jl 0x6d2e44
        pc = 0x6d2951; continue;
      case 0x6d2951:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2951: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 7.0); R.fpop(); // 6d2955: fcomp qword ptr [0x968988]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d295b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d295d: test ah, 1
        if (!R.zf) { pc = 0x6d2e44; continue; } // 6d2960: jne 0x6d2e44
        pc = 0x6d2966; continue;
      case 0x6d2966:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d2966: mov ecx, dword ptr [esp + 0x54]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d296a: mov cx, word ptr [ecx + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x157c, 16); // 6d2971: cmp cx, 0x157c
        if (R.cLE) { pc = 0x6d2e44; continue; } // 6d2976: jle 0x6d2e44
        pc = 0x6d297c; continue;
      case 0x6d297c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d297c: mov ax, word ptr [ebp + 0x32]
        R.sub(((R.eax >>> 0) & 0xffff), 0x41f, 16); // 6d2980: cmp ax, 0x41f
        if (R.zf) { pc = 0x6d2add; continue; } // 6d2984: je 0x6d2add
        pc = 0x6d298a; continue;
      case 0x6d298a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x420, 16); // 6d298a: cmp ax, 0x420
        if (R.zf) { pc = 0x6d2add; continue; } // 6d298e: je 0x6d2add
        pc = 0x6d2994; continue;
      case 0x6d2994:
        R.sub(((R.eax >>> 0) & 0xffff), 0x421, 16); // 6d2994: cmp ax, 0x421
        if (R.zf) { pc = 0x6d2add; continue; } // 6d2998: je 0x6d2add
        pc = 0x6d299e; continue;
      case 0x6d299e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x422, 16); // 6d299e: cmp ax, 0x422
        if (R.zf) { pc = 0x6d2add; continue; } // 6d29a2: je 0x6d2add
        pc = 0x6d29a8; continue;
      case 0x6d29a8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x423, 16); // 6d29a8: cmp ax, 0x423
        if (R.zf) { pc = 0x6d2add; continue; } // 6d29ac: je 0x6d2add
        pc = 0x6d29b2; continue;
      case 0x6d29b2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x424, 16); // 6d29b2: cmp ax, 0x424
        if (R.zf) { pc = 0x6d2add; continue; } // 6d29b6: je 0x6d2add
        pc = 0x6d29bc; continue;
      case 0x6d29bc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x425, 16); // 6d29bc: cmp ax, 0x425
        if (R.zf) { pc = 0x6d2add; continue; } // 6d29c0: je 0x6d2add
        pc = 0x6d29c6; continue;
      case 0x6d29c6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x426, 16); // 6d29c6: cmp ax, 0x426
        if (R.zf) { pc = 0x6d2add; continue; } // 6d29ca: je 0x6d2add
        pc = 0x6d29d0; continue;
      case 0x6d29d0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d29d0: mov ax, word ptr [ebp + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 6d29d4: cmp ax, 0x8c
        if (R.zf) { pc = 0x6d2add; continue; } // 6d29d8: je 0x6d2add
        pc = 0x6d29de; continue;
      case 0x6d29de:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 6d29de: cmp ax, 0x14
        if (!R.zf) { pc = 0x6d2a18; continue; } // 6d29e2: jne 0x6d2a18
        pc = 0x6d29e4; continue;
      case 0x6d29e4:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d29e4: movsx edx, cx
        R.edx = (R.sub((R.edx >>> 0), 0x1194, 32)) | 0; // 6d29e7: sub edx, 0x1194
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6d29ed: mov dword ptr [esp + 0x54], edx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d29f1: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d29f5: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 6.5; // 6d29f9: fsub qword ptr [0x96af90]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d29ff: fmulp st(1)
        R.fcom(R.st[0], 7500.0); // 6d2a01: fcom qword ptr [0x9690b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2a07: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2a09: test ah, 1
        if (!R.zf) { pc = 0x6d2a89; continue; } // 6d2a0c: jne 0x6d2a89
        pc = 0x6d2a0e; continue;
      case 0x6d2a0e:
        R.fpop(); // 6d2a0e: fstp st(0)
        R.fpush(7500.0); // 6d2a10: fld qword ptr [0x9690b8]
        pc = 0x6d2a89; continue; // 6d2a16: jmp 0x6d2a89
      case 0x6d2a18:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 6d2a18: cmp ax, 0x78
        if (!R.zf) { pc = 0x6d2a51; continue; } // 6d2a1c: jne 0x6d2a51
        pc = 0x6d2a1e; continue;
      case 0x6d2a1e:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2a1e: movsx eax, cx
        R.eax = (R.sub((R.eax >>> 0), 0xfa0, 32)) | 0; // 6d2a21: sub eax, 0xfa0
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6d2a26: mov dword ptr [esp + 0x54], eax
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2a2a: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2a2e: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 6.5; // 6d2a32: fsub qword ptr [0x96af90]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2a38: fmulp st(1)
        R.fcom(R.st[0], 7750.0); // 6d2a3a: fcom qword ptr [0x96d480]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2a40: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2a42: test ah, 1
        if (!R.zf) { pc = 0x6d2a89; continue; } // 6d2a45: jne 0x6d2a89
        pc = 0x6d2a47; continue;
      case 0x6d2a47:
        R.fpop(); // 6d2a47: fstp st(0)
        R.fpush(7750.0); // 6d2a49: fld qword ptr [0x96d480]
        pc = 0x6d2a89; continue; // 6d2a4f: jmp 0x6d2a89
      case 0x6d2a51:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6d2a51: cmp ax, 0x82
        if (!R.zf) { pc = 0x6d2a9f; continue; } // 6d2a55: jne 0x6d2a9f
        pc = 0x6d2a57; continue;
      case 0x6d2a57:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2a57: movsx ecx, cx
        R.ecx = (R.sub((R.ecx >>> 0), 0xfa0, 32)) | 0; // 6d2a5a: sub ecx, 0xfa0
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 6d2a60: mov dword ptr [esp + 0x54], ecx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2a64: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2a68: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 6.5; // 6d2a6c: fsub qword ptr [0x96af90]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2a72: fmulp st(1)
        R.fcom(R.st[0], 8000.0); // 6d2a74: fcom qword ptr [0x968dc8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2a7a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2a7c: test ah, 1
        if (!R.zf) { pc = 0x6d2a89; continue; } // 6d2a7f: jne 0x6d2a89
        pc = 0x6d2a81; continue;
      case 0x6d2a81:
        R.fpop(); // 6d2a81: fstp st(0)
        R.fpush(8000.0); // 6d2a83: fld qword ptr [0x968dc8]
        pc = 0x6d2a89; continue;
      case 0x6d2a89:
        R.ftol(); // 6d2a89: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d2a8e: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d2a92: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d2a96: mov dword ptr [esp + 0x18], eax
        pc = 0x6d2e44; continue; // 6d2a9a: jmp 0x6d2e44
      case 0x6d2a9f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6d2a9f: cmp ax, 0x96
        if (!R.zf) { pc = 0x6d2e44; continue; } // 6d2aa3: jne 0x6d2e44
        pc = 0x6d2aa9; continue;
      case 0x6d2aa9:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2aa9: movsx edx, cx
        R.edx = (R.sub((R.edx >>> 0), 0xfa0, 32)) | 0; // 6d2aac: sub edx, 0xfa0
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6d2ab2: mov dword ptr [esp + 0x54], edx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2ab6: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2aba: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 6.0; // 6d2abe: fsub qword ptr [0x969000]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2ac4: fmulp st(1)
        R.fcom(R.st[0], 8500.0); // 6d2ac6: fcom qword ptr [0x96d478]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2acc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2ace: test ah, 1
        if (!R.zf) { pc = 0x6d2a89; continue; } // 6d2ad1: jne 0x6d2a89
        pc = 0x6d2ad3; continue;
      case 0x6d2ad3:
        R.fpop(); // 6d2ad3: fstp st(0)
        R.fpush(8500.0); // 6d2ad5: fld qword ptr [0x96d478]
        pc = 0x6d2a89; continue; // 6d2adb: jmp 0x6d2a89
      case 0x6d2add:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2add: movsx eax, cx
        R.eax = (R.sub((R.eax >>> 0), 0x1194, 32)) | 0; // 6d2ae0: sub eax, 0x1194
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6d2ae5: mov dword ptr [esp + 0x54], eax
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2ae9: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2aed: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 7.0; // 6d2af1: fsub qword ptr [0x968988]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2af7: fmulp st(1)
        R.fcom(R.st[0], 7000.0); // 6d2af9: fcom qword ptr [0x96d470]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2aff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2b01: test ah, 1
        if (R.zf) { pc = 0x6d2b0a; continue; } // 6d2b04: je 0x6d2b0a
        pc = 0x6d2b06; continue;
      case 0x6d2b06:
        R.fpush(R.st[0]); // 6d2b06: fld st(0)
        pc = 0x6d2b10; continue; // 6d2b08: jmp 0x6d2b10
      case 0x6d2b0a:
        R.fpush(7000.0); // 6d2b0a: fld qword ptr [0x96d470]
        pc = 0x6d2b10; continue;
      case 0x6d2b10:
        R.ftol(); // 6d2b10: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d2b15: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d2b19: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2b1d: test eax, eax
        if (R.zf) { pc = 0x6d2b3a; continue; } // 6d2b1f: je 0x6d2b3a
        pc = 0x6d2b21; continue;
      case 0x6d2b21:
        R.fcom(R.st[0], 7000.0); // 6d2b21: fcom qword ptr [0x96d470]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2b27: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2b29: test ah, 1
        if (R.zf) { pc = 0x6d2b32; continue; } // 6d2b2c: je 0x6d2b32
        pc = 0x6d2b2e; continue;
      case 0x6d2b2e:
        R.fpush(R.st[0]); // 6d2b2e: fld st(0)
        pc = 0x6d2b57; continue; // 6d2b30: jmp 0x6d2b57
      case 0x6d2b32:
        R.fpush(7000.0); // 6d2b32: fld qword ptr [0x96d470]
        pc = 0x6d2b57; continue; // 6d2b38: jmp 0x6d2b57
      case 0x6d2b3a:
        R.fpush(R.st[0]); // 6d2b3a: fld st(0)
        R.st[0] = R.st[0] * 0.6666666666666666; // 6d2b3c: fmul qword ptr [0x96a670]
        R.fcom(R.st[0], 5500.0); // 6d2b42: fcom qword ptr [0x96d468]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2b48: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2b4a: test ah, 1
        if (!R.zf) { pc = 0x6d2b57; continue; } // 6d2b4d: jne 0x6d2b57
        pc = 0x6d2b4f; continue;
      case 0x6d2b4f:
        R.fpop(); // 6d2b4f: fstp st(0)
        R.fpush(5500.0); // 6d2b51: fld qword ptr [0x96d468]
        pc = 0x6d2b57; continue;
      case 0x6d2b57:
        R.ftol(); // 6d2b57: call 0x945640
        R.st[0] = R.st[0] * 0.6666666666666666; // 6d2b5c: fmul qword ptr [0x96a670]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d2b62: mov dword ptr [esp + 0x14], eax
        R.fcom(R.st[0], 5500.0); // 6d2b66: fcom qword ptr [0x96d468]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2b6c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2b6e: test ah, 1
        if (!R.zf) { pc = 0x6d2d7d; continue; } // 6d2b71: jne 0x6d2d7d
        pc = 0x6d2b77; continue;
      case 0x6d2b77:
        pc = 0x6d2d75; continue; // 6d2b77: jmp 0x6d2d75
      case 0x6d2b7c:
        R.sub(R.m.u8(((R.ebp + 0x3a) | 0) >>> 0), 0x8, 8); // 6d2b7c: cmp byte ptr [ebp + 0x3a], 8
        if (!R.zf) { pc = 0x6d2e32; continue; } // 6d2b80: jne 0x6d2e32
        pc = 0x6d2b86; continue;
      case 0x6d2b86:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d2b86: mov ax, word ptr [ebp + 0x32]
        R.sub(((R.eax >>> 0) & 0xffff), 0x43d, 16); // 6d2b8a: cmp ax, 0x43d
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2b8e: je 0x6d2d8b
        pc = 0x6d2b94; continue;
      case 0x6d2b94:
        R.sub(((R.eax >>> 0) & 0xffff), 0x43e, 16); // 6d2b94: cmp ax, 0x43e
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2b98: je 0x6d2d8b
        pc = 0x6d2b9e; continue;
      case 0x6d2b9e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x43f, 16); // 6d2b9e: cmp ax, 0x43f
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2ba2: je 0x6d2d8b
        pc = 0x6d2ba8; continue;
      case 0x6d2ba8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x440, 16); // 6d2ba8: cmp ax, 0x440
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bac: je 0x6d2d8b
        pc = 0x6d2bb2; continue;
      case 0x6d2bb2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x441, 16); // 6d2bb2: cmp ax, 0x441
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bb6: je 0x6d2d8b
        pc = 0x6d2bbc; continue;
      case 0x6d2bbc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x442, 16); // 6d2bbc: cmp ax, 0x442
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bc0: je 0x6d2d8b
        pc = 0x6d2bc6; continue;
      case 0x6d2bc6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x443, 16); // 6d2bc6: cmp ax, 0x443
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bca: je 0x6d2d8b
        pc = 0x6d2bd0; continue;
      case 0x6d2bd0:
        R.sub(((R.eax >>> 0) & 0xffff), 0x444, 16); // 6d2bd0: cmp ax, 0x444
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bd4: je 0x6d2d8b
        pc = 0x6d2bda; continue;
      case 0x6d2bda:
        R.sub(((R.eax >>> 0) & 0xffff), 0x445, 16); // 6d2bda: cmp ax, 0x445
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bde: je 0x6d2d8b
        pc = 0x6d2be4; continue;
      case 0x6d2be4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x446, 16); // 6d2be4: cmp ax, 0x446
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2be8: je 0x6d2d8b
        pc = 0x6d2bee; continue;
      case 0x6d2bee:
        R.sub(((R.eax >>> 0) & 0xffff), 0x447, 16); // 6d2bee: cmp ax, 0x447
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bf2: je 0x6d2d8b
        pc = 0x6d2bf8; continue;
      case 0x6d2bf8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x448, 16); // 6d2bf8: cmp ax, 0x448
        if (R.zf) { pc = 0x6d2d8b; continue; } // 6d2bfc: je 0x6d2d8b
        pc = 0x6d2c02; continue;
      case 0x6d2c02:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d2c02: mov ax, word ptr [ebp + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 6d2c06: cmp ax, 0x78
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c0a: je 0x6d2c76
        pc = 0x6d2c0c; continue;
      case 0x6d2c0c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x79, 16); // 6d2c0c: cmp ax, 0x79
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c10: je 0x6d2c76
        pc = 0x6d2c12; continue;
      case 0x6d2c12:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7a, 16); // 6d2c12: cmp ax, 0x7a
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c16: je 0x6d2c76
        pc = 0x6d2c18; continue;
      case 0x6d2c18:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7b, 16); // 6d2c18: cmp ax, 0x7b
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c1c: je 0x6d2c76
        pc = 0x6d2c1e; continue;
      case 0x6d2c1e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 6d2c1e: cmp ax, 0x7c
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c22: je 0x6d2c76
        pc = 0x6d2c24; continue;
      case 0x6d2c24:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6d2c24: cmp ax, 0x82
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c28: je 0x6d2c76
        pc = 0x6d2c2a; continue;
      case 0x6d2c2a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x83, 16); // 6d2c2a: cmp ax, 0x83
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c2e: je 0x6d2c76
        pc = 0x6d2c30; continue;
      case 0x6d2c30:
        R.sub(((R.eax >>> 0) & 0xffff), 0x84, 16); // 6d2c30: cmp ax, 0x84
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c34: je 0x6d2c76
        pc = 0x6d2c36; continue;
      case 0x6d2c36:
        R.sub(((R.eax >>> 0) & 0xffff), 0x85, 16); // 6d2c36: cmp ax, 0x85
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c3a: je 0x6d2c76
        pc = 0x6d2c3c; continue;
      case 0x6d2c3c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x86, 16); // 6d2c3c: cmp ax, 0x86
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c40: je 0x6d2c76
        pc = 0x6d2c42; continue;
      case 0x6d2c42:
        R.sub(((R.eax >>> 0) & 0xffff), 0x87, 16); // 6d2c42: cmp ax, 0x87
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c46: je 0x6d2c76
        pc = 0x6d2c48; continue;
      case 0x6d2c48:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6d2c48: cmp ax, 0x96
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c4c: je 0x6d2c76
        pc = 0x6d2c4e; continue;
      case 0x6d2c4e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x97, 16); // 6d2c4e: cmp ax, 0x97
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c52: je 0x6d2c76
        pc = 0x6d2c54; continue;
      case 0x6d2c54:
        R.sub(((R.eax >>> 0) & 0xffff), 0x98, 16); // 6d2c54: cmp ax, 0x98
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c58: je 0x6d2c76
        pc = 0x6d2c5a; continue;
      case 0x6d2c5a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x99, 16); // 6d2c5a: cmp ax, 0x99
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c5e: je 0x6d2c76
        pc = 0x6d2c60; continue;
      case 0x6d2c60:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9a, 16); // 6d2c60: cmp ax, 0x9a
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c64: je 0x6d2c76
        pc = 0x6d2c66; continue;
      case 0x6d2c66:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9b, 16); // 6d2c66: cmp ax, 0x9b
        if (R.zf) { pc = 0x6d2c76; continue; } // 6d2c6a: je 0x6d2c76
        pc = 0x6d2c6c; continue;
      case 0x6d2c6c:
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6d2c6c: lea ecx, [edi + edi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6d2c6f: shl ecx, 1
        pc = 0x6d2e39; continue; // 6d2c71: jmp 0x6d2e39
      case 0x6d2c76:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d2c76: mov edx, dword ptr [esi + 0x61]
        R.eax = (0x10624dd3) | 0; // 6d2c79: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2c7e: movsx ecx, word ptr [edx + 0xd]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d2c82: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d2c84: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d2c87: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d2c89: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d2c8c: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d2c8e: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d2c91: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d2c98; continue; } // 6d2c94: jge 0x6d2c98
        pc = 0x6d2c96; continue;
      case 0x6d2c96:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d2c96: mov dl, 0x15
        pc = 0x6d2c98; continue;
      case 0x6d2c98:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6d2c98: mov ecx, dword ptr [ebp + 0x14]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2c9b: fld dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2c9f: mov al, byte ptr [ecx + 0x69]
        R.fcom(R.st[0], 7.5); R.fpop(); // 6d2ca2: fcomp qword ptr [0x968eb0]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d2ca8: mov byte ptr [esp + 0x58], al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d2cac: movsx cx, al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d2cb0: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d2cb4: sub eax, ecx
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d2cb6: mov word ptr [esp + 0x34], cx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6d2cbb: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2cbf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2cc1: test ah, 1
        if (!R.zf) { pc = 0x6d2e44; continue; } // 6d2cc4: jne 0x6d2e44
        pc = 0x6d2cca; continue;
      case 0x6d2cca:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d2cca: mov edx, dword ptr [esp + 0x54]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d2cce: mov ax, word ptr [edx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x157c, 16); // 6d2cd5: cmp ax, 0x157c
        if (R.cLE) { pc = 0x6d2e44; continue; } // 6d2cd9: jle 0x6d2e44
        pc = 0x6d2cdf; continue;
      case 0x6d2cdf:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2cdf: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x1194, 32)) | 0; // 6d2ce2: sub eax, 0x1194
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6d2ce7: mov dword ptr [esp + 0x54], eax
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2ceb: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2cef: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 7.0; // 6d2cf3: fsub qword ptr [0x968988]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2cf9: fmulp st(1)
        R.fcom(R.st[0], 7000.0); // 6d2cfb: fcom qword ptr [0x96d470]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2d01: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2d03: test ah, 1
        if (R.zf) { pc = 0x6d2d0c; continue; } // 6d2d06: je 0x6d2d0c
        pc = 0x6d2d08; continue;
      case 0x6d2d08:
        R.fpush(R.st[0]); // 6d2d08: fld st(0)
        pc = 0x6d2d12; continue; // 6d2d0a: jmp 0x6d2d12
      case 0x6d2d0c:
        R.fpush(7000.0); // 6d2d0c: fld qword ptr [0x96d470]
        pc = 0x6d2d12; continue;
      case 0x6d2d12:
        R.ftol(); // 6d2d12: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d2d17: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d2d1b: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2d1f: test eax, eax
        if (R.zf) { pc = 0x6d2d3c; continue; } // 6d2d21: je 0x6d2d3c
        pc = 0x6d2d23; continue;
      case 0x6d2d23:
        R.fcom(R.st[0], 7000.0); // 6d2d23: fcom qword ptr [0x96d470]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2d29: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2d2b: test ah, 1
        if (R.zf) { pc = 0x6d2d34; continue; } // 6d2d2e: je 0x6d2d34
        pc = 0x6d2d30; continue;
      case 0x6d2d30:
        R.fpush(R.st[0]); // 6d2d30: fld st(0)
        pc = 0x6d2d59; continue; // 6d2d32: jmp 0x6d2d59
      case 0x6d2d34:
        R.fpush(7000.0); // 6d2d34: fld qword ptr [0x96d470]
        pc = 0x6d2d59; continue; // 6d2d3a: jmp 0x6d2d59
      case 0x6d2d3c:
        R.fpush(R.st[0]); // 6d2d3c: fld st(0)
        R.st[0] = R.st[0] * 0.6666666666666666; // 6d2d3e: fmul qword ptr [0x96a670]
        R.fcom(R.st[0], 5500.0); // 6d2d44: fcom qword ptr [0x96d468]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2d4a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2d4c: test ah, 1
        if (!R.zf) { pc = 0x6d2d59; continue; } // 6d2d4f: jne 0x6d2d59
        pc = 0x6d2d51; continue;
      case 0x6d2d51:
        R.fpop(); // 6d2d51: fstp st(0)
        R.fpush(5500.0); // 6d2d53: fld qword ptr [0x96d468]
        pc = 0x6d2d59; continue;
      case 0x6d2d59:
        R.ftol(); // 6d2d59: call 0x945640
        R.st[0] = R.st[0] * 0.6666666666666666; // 6d2d5e: fmul qword ptr [0x96a670]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d2d64: mov dword ptr [esp + 0x14], eax
        R.fcom(R.st[0], 5500.0); // 6d2d68: fcom qword ptr [0x96d468]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2d6e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2d70: test ah, 1
        if (!R.zf) { pc = 0x6d2d7d; continue; } // 6d2d73: jne 0x6d2d7d
        pc = 0x6d2d75; continue;
      case 0x6d2d75:
        R.fpop(); // 6d2d75: fstp st(0)
        R.fpush(5500.0); // 6d2d77: fld qword ptr [0x96d468]
        pc = 0x6d2d7d; continue;
      case 0x6d2d7d:
        R.ftol(); // 6d2d7d: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d2d82: mov dword ptr [esp + 0x1c], eax
        pc = 0x6d2e44; continue; // 6d2d86: jmp 0x6d2e44
      case 0x6d2d8b:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d2d8b: mov ecx, dword ptr [esi + 0x61]
        R.eax = (0x10624dd3) | 0; // 6d2d8e: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2d93: movsx ecx, word ptr [ecx + 0xd]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d2d97: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d2d99: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d2d9c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d2d9e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d2da1: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d2da3: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d2da6: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d2dad; continue; } // 6d2da9: jge 0x6d2dad
        pc = 0x6d2dab; continue;
      case 0x6d2dab:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d2dab: mov dl, 0x15
        pc = 0x6d2dad; continue;
      case 0x6d2dad:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2dad: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 8.0); R.fpop(); // 6d2db1: fcomp qword ptr [0x968f10]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d2db7: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d2dbb: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d2dbd: inc eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6d2dbe: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2dc2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2dc4: test ah, 1
        if (!R.zf) { pc = 0x6d2e44; continue; } // 6d2dc7: jne 0x6d2e44
        pc = 0x6d2dc9; continue;
      case 0x6d2dc9:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d2dc9: mov ecx, dword ptr [esp + 0x54]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d2dcd: mov ax, word ptr [ecx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x157c, 16); // 6d2dd4: cmp ax, 0x157c
        if (R.cLE) { pc = 0x6d2e44; continue; } // 6d2dd8: jle 0x6d2e44
        pc = 0x6d2dda; continue;
      case 0x6d2dda:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2dda: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x157c, 32)) | 0; // 6d2ddd: sub edx, 0x157c
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6d2de3: mov dword ptr [esp + 0x54], edx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2de7: fild dword ptr [esp + 0x54]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d2deb: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 8.0; // 6d2def: fsub qword ptr [0x968f10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2df5: fmulp st(1)
        R.fpush(R.st[0]); // 6d2df7: fld st(0)
        R.st[0] = R.st[0] * 0.5555555555555556; // 6d2df9: fmul qword ptr [0x96afd8]
        R.ftol(); // 6d2dff: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d2e04: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d2e08: mov dword ptr [esp + 0x18], eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d2e0c: test ecx, ecx
        if (!R.zf) { pc = 0x6d2e1d; continue; } // 6d2e0e: jne 0x6d2e1d
        pc = 0x6d2e10; continue;
      case 0x6d2e10:
        R.fpush(R.st[0]); // 6d2e10: fld st(0)
        R.st[0] = R.st[0] * 0.3333333333333333; // 6d2e12: fmul qword ptr [0x968a80]
        R.ftol(); // 6d2e18: call 0x945640
        pc = 0x6d2e1d; continue;
      case 0x6d2e1d:
        R.st[0] = R.st[0] * 0.3333333333333333; // 6d2e1d: fmul qword ptr [0x968a80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d2e23: mov dword ptr [esp + 0x14], eax
        R.ftol(); // 6d2e27: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d2e2c: mov dword ptr [esp + 0x1c], eax
        pc = 0x6d2e44; continue; // 6d2e30: jmp 0x6d2e44
      case 0x6d2e32:
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6d2e32: lea eax, [edi + edi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d2e35: shl eax, 1
        R.ecx = ((R.eax >>> 0)) | 0; // 6d2e37: mov ecx, eax
        pc = 0x6d2e39; continue;
      case 0x6d2e39:
        R.eax = (0xca) | 0; // 6d2e39: mov eax, 0xca
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d2e3e: sub eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6d2e40: mov dword ptr [esp + 0x20], eax
        pc = 0x6d2e44; continue;
      case 0x6d2e44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2e44: mov al, byte ptr [esp + 0x60]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d2e48: mov ecx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2e4e: test al, al
        if (R.zf) { pc = 0x6d2e6a; continue; } // 6d2e50: je 0x6d2e6a
        pc = 0x6d2e52; continue;
      case 0x6d2e52:
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 6d2e52: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2e55: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2e5b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d2e5d: test ah, 0x40
        if (!R.zf) { pc = 0x6d2e82; continue; } // 6d2e60: jne 0x6d2e82
        pc = 0x6d2e62; continue;
      case 0x6d2e62:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 6d2e62: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 6d2e65: fdiv qword ptr [ecx + 0x28]
        pc = 0x6d2e88; continue; // 6d2e68: jmp 0x6d2e88
      case 0x6d2e6a:
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6d2e6a: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2e6d: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2e73: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d2e75: test ah, 0x40
        if (!R.zf) { pc = 0x6d2e82; continue; } // 6d2e78: jne 0x6d2e82
        pc = 0x6d2e7a; continue;
      case 0x6d2e7a:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6d2e7a: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6d2e7d: fdiv qword ptr [ecx + 0x18]
        pc = 0x6d2e88; continue; // 6d2e80: jmp 0x6d2e88
      case 0x6d2e82:
        R.fpush(6.8); // 6d2e82: fld qword ptr [0x968998]
        pc = 0x6d2e88; continue;
      case 0x6d2e88:
        R.st[0] = R.f32(((R.esp + 0x5c) | 0)) - R.st[0]; // 6d2e88: fsubr dword ptr [esp + 0x5c]
        R.fcom(R.st[0], 0.0); // 6d2e8c: fcom dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2e92: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2e94: test ah, 1
        if (R.zf) { pc = 0x6d2e9f; continue; } // 6d2e97: je 0x6d2e9f
        pc = 0x6d2e99; continue;
      case 0x6d2e99:
        R.fpush(R.st[0]); // 6d2e99: fld st(0)
        R.st[0] = Math.abs(R.st[0]); // 6d2e9b: fabs 
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2e9d: fmulp st(1)
        pc = 0x6d2e9f; continue;
      case 0x6d2e9f:
        R.edx = (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d2e9f: movsx edx, byte ptr [esp + 0x58]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d2ea4: mov eax, dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6d2ea8: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6d2eac: fild dword ptr [esp + 0x30]
        R.esi = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6d2eb0: mov esi, dword ptr [eax + 0x61]
        R.st[0] = R.st[0] * 0.5; // 6d2eb3: fmul qword ptr [0x968968]
        R.ecx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2eb9: movsx ecx, word ptr [esi + 9]
        R.st[0] = R.st[0] + 5.0; // 6d2ebd: fadd qword ptr [0x9688a0]
        R.fpush(R.st[1]); // 6d2ec3: fld st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d2ec5: fmulp st(1)
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6d2ec7: mov dword ptr [esp + 0x24], ecx
        R.st[0] = R.st[0] * 50.0; // 6d2ecb: fmul qword ptr [0x968ff8]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6d2ed1: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + R.st[1]; // 6d2ed5: fadd st(1)
        R.ftol(); // 6d2ed7: call 0x945640
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d2edc: mov di, word ptr [esi + 0xb]
        R.ebp = ((R.eax >>> 0)) | 0; // 6d2ee0: mov ebp, eax
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2ee2: movsx edx, di
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6d2ee5: mov dword ptr [esp + 0x54], edx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d2ee9: fild dword ptr [esp + 0x54]
        R.st[0] = R.st[0] + R.st[1]; // 6d2eed: fadd st(1)
        R.ftol(); // 6d2eef: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6d2ef4: mov ebx, eax
        R.eax = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2ef6: movsx eax, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6d2efa: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6d2efe: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + R.st[1]; // 6d2f02: fadd st(1)
        R.ftol(); // 6d2f04: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6d2f09: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2f0b: mov al, byte ptr [esp + 0x64]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2f0f: test al, al
        R.fpop(); // 6d2f11: fstp st(0)
        if (R.zf) { pc = 0x6d3005; continue; } // 6d2f13: je 0x6d3005
        pc = 0x6d2f19; continue;
      case 0x6d2f19:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2f19: mov al, byte ptr [esp + 0x60]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d2f1d: mov ecx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2f23: test al, al
        if (R.zf) { pc = 0x6d2f3f; continue; } // 6d2f25: je 0x6d2f3f
        pc = 0x6d2f27; continue;
      case 0x6d2f27:
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 6d2f27: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2f2a: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2f30: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d2f32: test ah, 0x40
        if (!R.zf) { pc = 0x6d2f57; continue; } // 6d2f35: jne 0x6d2f57
        pc = 0x6d2f37; continue;
      case 0x6d2f37:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 6d2f37: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 6d2f3a: fdiv qword ptr [ecx + 0x28]
        pc = 0x6d2f5d; continue; // 6d2f3d: jmp 0x6d2f5d
      case 0x6d2f3f:
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6d2f3f: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2f42: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2f48: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d2f4a: test ah, 0x40
        if (!R.zf) { pc = 0x6d2f57; continue; } // 6d2f4d: jne 0x6d2f57
        pc = 0x6d2f4f; continue;
      case 0x6d2f4f:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6d2f4f: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6d2f52: fdiv qword ptr [ecx + 0x18]
        pc = 0x6d2f5d; continue; // 6d2f55: jmp 0x6d2f5d
      case 0x6d2f57:
        R.fpush(6.8); // 6d2f57: fld qword ptr [0x968998]
        pc = 0x6d2f5d; continue;
      case 0x6d2f5d:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6d2f5d: mov eax, dword ptr [esp + 0x30]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d2f61: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d2f64: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d2f67: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6d2f6a: shl ecx, 1
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6d2f6c: mov dword ptr [esp + 0x64], ecx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6d2f70: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x5c) | 0)); // 6d2f74: fmul dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] / R.st[1]; // 6d2f78: fdiv st(1)
        R.ftol(); // 6d2f7a: call 0x945640
        R.fpop(); // 6d2f7f: fstp st(0)
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2f81: fcomp dword ptr [0x968970]
        R.ecx = ((R.eax >>> 0)) | 0; // 6d2f87: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2f89: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d2f8b: test ah, 1
        if (R.zf) { pc = 0x6d2fee; continue; } // 6d2f8e: je 0x6d2fee
        pc = 0x6d2f90; continue;
      case 0x6d2f90:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2f90: mov al, byte ptr [esp + 0x60]
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d2f94: mov edx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2f9a: test al, al
        if (R.zf) { pc = 0x6d2fb6; continue; } // 6d2f9c: je 0x6d2fb6
        pc = 0x6d2f9e; continue;
      case 0x6d2f9e:
        R.fpush(R.f64(((R.edx + 0x28) | 0))); // 6d2f9e: fld qword ptr [edx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2fa1: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2fa7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d2fa9: test ah, 0x40
        if (!R.zf) { pc = 0x6d2fce; continue; } // 6d2fac: jne 0x6d2fce
        pc = 0x6d2fae; continue;
      case 0x6d2fae:
        R.fpush(R.f64(((R.edx + 0x20) | 0))); // 6d2fae: fld qword ptr [edx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x28) | 0)); // 6d2fb1: fdiv qword ptr [edx + 0x28]
        pc = 0x6d2fd4; continue; // 6d2fb4: jmp 0x6d2fd4
      case 0x6d2fb6:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6d2fb6: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d2fb9: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d2fbf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d2fc1: test ah, 0x40
        if (!R.zf) { pc = 0x6d2fce; continue; } // 6d2fc4: jne 0x6d2fce
        pc = 0x6d2fc6; continue;
      case 0x6d2fc6:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 6d2fc6: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 6d2fc9: fdiv qword ptr [edx + 0x18]
        pc = 0x6d2fd4; continue; // 6d2fcc: jmp 0x6d2fd4
      case 0x6d2fce:
        R.fpush(6.8); // 6d2fce: fld qword ptr [0x968998]
        pc = 0x6d2fd4; continue;
      case 0x6d2fd4:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d2fd4: movsx edx, cx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 6d2fd7: mov dword ptr [esp + 0x60], edx
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d2fdb: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x5c) | 0)); // 6d2fdf: fmul dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] / R.st[1]; // 6d2fe3: fdiv st(1)
        R.ftol(); // 6d2fe5: call 0x945640
        R.fpop(); // 6d2fea: fstp st(0)
        R.ecx = ((R.eax >>> 0)) | 0; // 6d2fec: mov ecx, eax
        pc = 0x6d2fee; continue;
      case 0x6d2fee:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d2fee: cmp cx, bx
        if (R.cLE) { pc = 0x6d2ff5; continue; } // 6d2ff1: jle 0x6d2ff5
        pc = 0x6d2ff3; continue;
      case 0x6d2ff3:
        R.ebx = ((R.ecx >>> 0)) | 0; // 6d2ff3: mov ebx, ecx
        pc = 0x6d2ff5; continue;
      case 0x6d2ff5:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6d2ff5: cmp cx, bp
        if (R.cLE) { pc = 0x6d2ffc; continue; } // 6d2ff8: jle 0x6d2ffc
        pc = 0x6d2ffa; continue;
      case 0x6d2ffa:
        R.ebp = ((R.ecx >>> 0)) | 0; // 6d2ffa: mov ebp, ecx
        pc = 0x6d2ffc; continue;
      case 0x6d2ffc:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 6d2ffc: cmp cx, si
        if (R.cLE) { pc = 0x6d3007; continue; } // 6d2fff: jle 0x6d3007
        pc = 0x6d3001; continue;
      case 0x6d3001:
        R.esi = ((R.ecx >>> 0)) | 0; // 6d3001: mov esi, ecx
        pc = 0x6d3007; continue; // 6d3003: jmp 0x6d3007
      case 0x6d3005:
        R.fpop(); // 6d3005: fstp st(0)
        pc = 0x6d3007; continue;
      case 0x6d3007:
        R.ecx = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3007: movsx ecx, word ptr [esp + 0x38]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d300c: movsx edx, bx
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d300f: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d3012: imul eax, dword ptr [esp + 0x54]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3017: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3019: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d301a: idiv ecx
        R.ecx = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d301c: movsx ecx, word ptr [esp + 0x2c]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3021: movsx edx, bp
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6d3024: mov dword ptr [esp + 0x64], eax
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d3028: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d302b: imul eax, dword ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3030: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3032: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d3033: idiv ecx
        R.ecx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3035: movsx ecx, word ptr [esp + 0x20]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d303a: movsx edx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d303d: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d3041: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d3044: imul eax, dword ptr [esp + 0x28]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3049: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d304b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d304c: idiv ecx
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 6d304e: cmp di, 1
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6d3052: mov dword ptr [esp + 0x40], eax
        if (R.cLE) { pc = 0x6d3062; continue; } // 6d3056: jle 0x6d3062
        pc = 0x6d3058; continue;
      case 0x6d3058:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d3058: mov eax, dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6d305c: mov dword ptr [esp + 0x60], eax
        pc = 0x6d306a; continue; // 6d3060: jmp 0x6d306a
      case 0x6d3062:
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x1); // 6d3062: mov dword ptr [esp + 0x60], 1
        pc = 0x6d306a; continue;
      case 0x6d306a:
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6d306a: mov ebp, dword ptr [esp + 0x64]
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d306e: mov edx, dword ptr [esp + 0x54]
        R.esi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3072: movsx esi, bp
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3075: sub esi, edx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.esi >>> 0)); // 6d3077: mov dword ptr [esp + 0x54], esi
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d307b: fild dword ptr [esp + 0x54]
        R.st[0] = R.st[0] * 300.0; // 6d307f: fmul qword ptr [0x96a6b0]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x60) | 0) >>> 0); // 6d3085: fidiv dword ptr [esp + 0x60]
        R.fpush(R.f32(((R.esp + 0x5c) | 0))); // 6d3089: fld dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] + 1.0; // 6d308d: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6d3093: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6d3099: faddp st(1)
        R.ftol(); // 6d309b: call 0x945640
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d30a0: test ax, ax
        if (R.cLE) { pc = 0x6d30bc; continue; } // 6d30a3: jle 0x6d30bc
        pc = 0x6d30a5; continue;
      case 0x6d30a5:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d30a5: movsx eax, ax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6d30a8: cmp eax, esi
        if (!R.cL) { pc = 0x6d30ae; continue; } // 6d30aa: jge 0x6d30ae
        pc = 0x6d30ac; continue;
      case 0x6d30ac:
        R.esi = ((R.eax >>> 0)) | 0; // 6d30ac: mov esi, eax
        pc = 0x6d30ae; continue;
      case 0x6d30ae:
        R.push(0x3); // 6d30ae: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d30b0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d30b5: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6d30b8: add eax, esi
        pc = 0x6d3119; continue; // 6d30ba: jmp 0x6d3119
      case 0x6d30bc:
        if (!R.cL) { pc = 0x6d3158; continue; } // 6d30bc: jge 0x6d3158
        pc = 0x6d30c2; continue;
      case 0x6d30c2:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d30c2: movsx ecx, ax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 6d30c5: mov dword ptr [esp + 0x60], ecx
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d30c9: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 1.5; // 6d30cd: fmul qword ptr [0x968940]
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d30d3: fild dword ptr [esp + 0x54]
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6d30d7: fstp qword ptr [esp + 0x38]
        R.fcom(R.st[0], R.f64(((R.esp + 0x38) | 0))); // 6d30db: fcom qword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d30df: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d30e1: test ah, 0x41
        if (!R.zf) { pc = 0x6d30ec; continue; } // 6d30e4: jne 0x6d30ec
        pc = 0x6d30e6; continue;
      case 0x6d30e6:
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6d30e6: fstp qword ptr [esp + 0x38]
        pc = 0x6d30fe; continue; // 6d30ea: jmp 0x6d30fe
      case 0x6d30ec:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d30ec: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6d30f0: mov eax, dword ptr [esp + 0x3c]
        R.fpop(); // 6d30f4: fstp st(0)
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6d30f6: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6d30fa: mov dword ptr [esp + 0x3c], eax
        pc = 0x6d30fe; continue;
      case 0x6d30fe:
        R.push(0x3); // 6d30fe: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d3100: call 0x90cfc0
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6d3105: mov dword ptr [esp + 0x64], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d3109: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d310c: fild dword ptr [esp + 0x60]
        R.st[0] = R.f64(((R.esp + 0x38) | 0)) - R.st[0]; // 6d3110: fsubr qword ptr [esp + 0x38]
        R.ftol(); // 6d3114: call 0x945640
        pc = 0x6d3119; continue;
      case 0x6d3119:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d3119: test ax, ax
        if (!R.cL) { pc = 0x6d3158; continue; } // 6d311c: jge 0x6d3158
        pc = 0x6d311e; continue;
      case 0x6d311e:
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d311e: mov esi, dword ptr [esp + 0x4c]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3122: movsx ecx, ax
        R.edx = (((R.m.u8(((R.esi + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d3125: movsx edx, byte ptr [esi + 0x58]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 6d3129: mov dword ptr [esp + 0x60], ecx
        R.push((R.edx >>> 0)); // 6d312d: push edx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6d312e: fild dword ptr [esp + 0x64]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3132: fstp dword ptr [esp + 0x60]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d3136: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d313b: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d313e: inc eax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6d313f: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d3143: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.25; // 6d3147: fmul qword ptr [0x9689e0]
        R.st[0] = R.f32(((R.esp + 0x5c) | 0)) / R.st[0]; // 6d314d: fdivr dword ptr [esp + 0x5c]
        R.ftol(); // 6d3151: call 0x945640
        pc = 0x6d315c; continue; // 6d3156: jmp 0x6d315c
      case 0x6d3158:
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d3158: mov esi, dword ptr [esp + 0x4c]
        pc = 0x6d315c; continue;
      case 0x6d315c:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffec, 16); // 6d315c: cmp ax, 0xffec
        if (!R.cL) { pc = 0x6d3169; continue; } // 6d3160: jge 0x6d3169
        pc = 0x6d3162; continue;
      case 0x6d3162:
        R.eax = (0xffffffec) | 0; // 6d3162: mov eax, 0xffffffec
        pc = 0x6d3179; continue; // 6d3167: jmp 0x6d3179
      case 0x6d3169:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 6d3169: cmp ax, 0x14
        if (R.cLE) { pc = 0x6d3176; continue; } // 6d316d: jle 0x6d3176
        pc = 0x6d316f; continue;
      case 0x6d316f:
        R.eax = (0x14) | 0; // 6d316f: mov eax, 0x14
        pc = 0x6d3179; continue; // 6d3174: jmp 0x6d3179
      case 0x6d3176:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3176: movsx eax, ax
        pc = 0x6d3179; continue;
      case 0x6d3179:
        R.push((R.eax >>> 0)); // 6d3179: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d317a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d317f: mov ecx, dword ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d3183: add esp, 4
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d3186: test ecx, ecx
        if (R.zf) { pc = 0x6d3192; continue; } // 6d3188: je 0x6d3192
        pc = 0x6d318a; continue;
      case 0x6d318a:
        R.push((R.eax >>> 0)); // 6d318a: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6d318b: call 0x7172d0
        pc = 0x6d319e; continue; // 6d3190: jmp 0x6d319e
      case 0x6d3192:
        R.push(0x1); // 6d3192: push 1
        R.push((R.eax >>> 0)); // 6d3194: push eax
        R.push((R.esi >>> 0)); // 6d3195: push esi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 6d3196: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d319b: add esp, 0xc
        pc = 0x6d319e; continue;
      case 0x6d319e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6d319e: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d31a1: mov cx, word ptr [eax + 0xb]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d31a5: mov bx, word ptr [eax + 9]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d31a9: movsx edx, cx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6d31ac: mov dword ptr [esp + 0x54], edx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d31b0: fild dword ptr [esp + 0x54]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d31b4: movsx edx, bx
        R.st[0] = R.st[0] * 0.0001; // 6d31b7: fmul qword ptr [0x96a5c0]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6d31bd: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d31c1: mov dx, word ptr [eax + 0xd]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6d31c5: mov dword ptr [esp + 0x38], edx
        R.st[0] = 2.0 - R.st[0]; // 6d31c9: fsubr qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d31cf: fstp dword ptr [esp + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6d31d3: fild dword ptr [esp + 0x24]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d31d7: movsx edx, dx
        R.st[0] = R.st[0] * 0.0001; // 6d31da: fmul qword ptr [0x96a5c0]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6d31e0: mov dword ptr [esp + 0x28], edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6d31e4: mov edx, dword ptr [esp + 0x34]
        R.st[0] = 2.0 - R.st[0]; // 6d31e8: fsubr qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d31ee: fstp dword ptr [esp + 0x2c]
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6d31f2: fild dword ptr [esp + 0x28]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6d31f6: lea edx, [edx + edx*2]
        R.st[0] = R.st[0] * 0.0001; // 6d31f9: fmul qword ptr [0x96a5c0]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6d31ff: lea edx, [edx + edx*4]
        R.st[0] = 2.0 - R.st[0]; // 6d3202: fsubr qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3208: fstp dword ptr [esp + 0x20]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6d320c: lea edx, [edx + edx*4]
        R.edi = (((R.edx * 4 + 0xfa0) | 0)) | 0; // 6d320f: lea edi, [edx*4 + 0xfa0]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6d3216: cmp di, cx
        R.edx = ((R.edi >>> 0)) | 0; // 6d3219: mov edx, edi
        if (!R.cLE) { pc = 0x6d321f; continue; } // 6d321b: jg 0x6d321f
        pc = 0x6d321d; continue;
      case 0x6d321d:
        R.edx = ((R.ecx >>> 0)) | 0; // 6d321d: mov edx, ecx
        pc = 0x6d321f; continue;
      case 0x6d321f:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6d321f: cmp bp, dx
        if (R.cL) { pc = 0x6d3231; continue; } // 6d3222: jl 0x6d3231
        pc = 0x6d3224; continue;
      case 0x6d3224:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6d3224: cmp di, cx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 6d3227: mov dword ptr [esp + 0x64], edi
        if (!R.cLE) { pc = 0x6d3231; continue; } // 6d322b: jg 0x6d3231
        pc = 0x6d322d; continue;
      case 0x6d322d:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6d322d: mov dword ptr [esp + 0x64], ecx
        pc = 0x6d3231; continue;
      case 0x6d3231:
        R.esi = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3231: movsx esi, word ptr [eax + 5]
        R.ecx = (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3235: movsx ecx, word ptr [esp + 0x64]
        R.eax = (((R.esi + R.esi * 4 + -0x177) | 0)) | 0; // 6d323a: lea eax, [esi + esi*4 - 0x177]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3241: lea ebp, [eax + eax*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 6d3244: shl ebp, 1
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 6d3246: cmp ebp, ecx
        if (R.cLE) { pc = 0x6d324e; continue; } // 6d3248: jle 0x6d324e
        pc = 0x6d324a; continue;
      case 0x6d324a:
        R.eax = ((R.ebp >>> 0)) | 0; // 6d324a: mov eax, ebp
        pc = 0x6d3260; continue; // 6d324c: jmp 0x6d3260
      case 0x6d324e:
        R.eax = (((R.esi + R.esi * 4 + 0xfa) | 0)) | 0; // 6d324e: lea eax, [esi + esi*4 + 0xfa]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3255: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d3258: shl eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6d325a: cmp eax, ecx
        if (R.cL) { pc = 0x6d3260; continue; } // 6d325c: jl 0x6d3260
        pc = 0x6d325e; continue;
      case 0x6d325e:
        R.eax = ((R.ecx >>> 0)) | 0; // 6d325e: mov eax, ecx
        pc = 0x6d3260; continue;
      case 0x6d3260:
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d3260: fild dword ptr [esp + 0x54]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3264: movsx eax, ax
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3267: fstp dword ptr [esp + 0x64]
        R.fpush(R.f32(((R.esp + 0x5c) | 0))); // 6d326b: fld dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 250.0; // 6d326f: fmul dword ptr [0x96d210]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6d3275: mov dword ptr [esp + 0x60], eax
        R.st[0] = R.f32(((R.esp + 0x64) | 0)) - R.st[0]; // 6d3279: fsubr dword ptr [esp + 0x64]
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d327d: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3281: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 6d3285: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3289: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d328b: test ah, 0x41
        if (R.zf) { pc = 0x6d32b1; continue; } // 6d328e: je 0x6d32b1
        pc = 0x6d3290; continue;
      case 0x6d3290:
        R.fpop(); // 6d3290: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x5c) | 0))); // 6d3292: fld dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 300.0; // 6d3296: fmul dword ptr [0x96d20c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x64) | 0)); // 6d329c: fadd dword ptr [esp + 0x64]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 6d32a0: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d32a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d32a6: test ah, 1
        if (!R.zf) { pc = 0x6d32b1; continue; } // 6d32a9: jne 0x6d32b1
        pc = 0x6d32ab; continue;
      case 0x6d32ab:
        R.fpop(); // 6d32ab: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6d32ad: fld dword ptr [esp + 0x60]
        pc = 0x6d32b1; continue;
      case 0x6d32b1:
        R.ftol(); // 6d32b1: call 0x945640
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d32b6: cmp di, bx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6d32b9: mov dword ptr [esp + 0x64], eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6d32bd: mov ecx, edi
        if (!R.cLE) { pc = 0x6d32c3; continue; } // 6d32bf: jg 0x6d32c3
        pc = 0x6d32c1; continue;
      case 0x6d32c1:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6d32c1: mov ecx, ebx
        pc = 0x6d32c3; continue;
      case 0x6d32c3:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d32c3: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6d32c7: cmp ax, cx
        if (R.cL) { pc = 0x6d32d5; continue; } // 6d32ca: jl 0x6d32d5
        pc = 0x6d32cc; continue;
      case 0x6d32cc:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d32cc: cmp di, bx
        R.eax = ((R.edi >>> 0)) | 0; // 6d32cf: mov eax, edi
        if (!R.cLE) { pc = 0x6d32d5; continue; } // 6d32d1: jg 0x6d32d5
        pc = 0x6d32d3; continue;
      case 0x6d32d3:
        R.eax = ((R.ebx >>> 0)) | 0; // 6d32d3: mov eax, ebx
        pc = 0x6d32d5; continue;
      case 0x6d32d5:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d32d5: movsx ecx, ax
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 6d32d8: cmp ebp, ecx
        if (R.cLE) { pc = 0x6d32e0; continue; } // 6d32da: jle 0x6d32e0
        pc = 0x6d32dc; continue;
      case 0x6d32dc:
        R.eax = ((R.ebp >>> 0)) | 0; // 6d32dc: mov eax, ebp
        pc = 0x6d32f2; continue; // 6d32de: jmp 0x6d32f2
      case 0x6d32e0:
        R.eax = (((R.esi + R.esi * 4 + 0xfa) | 0)) | 0; // 6d32e0: lea eax, [esi + esi*4 + 0xfa]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d32e7: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d32ea: shl eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6d32ec: cmp eax, ecx
        if (R.cL) { pc = 0x6d32f2; continue; } // 6d32ee: jl 0x6d32f2
        pc = 0x6d32f0; continue;
      case 0x6d32f0:
        R.eax = ((R.ecx >>> 0)) | 0; // 6d32f0: mov eax, ecx
        pc = 0x6d32f2; continue;
      case 0x6d32f2:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6d32f2: fild dword ptr [esp + 0x24]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d32f6: movsx ecx, ax
        R.m.wf32(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d32f9: fstp dword ptr [esp + 0x5c]
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6d32fd: fld dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 250.0; // 6d3301: fmul dword ptr [0x96d210]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 6d3307: mov dword ptr [esp + 0x60], ecx
        R.st[0] = R.f32(((R.esp + 0x5c) | 0)) - R.st[0]; // 6d330b: fsubr dword ptr [esp + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d330f: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3313: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 6d3317: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d331b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d331d: test ah, 0x41
        if (R.zf) { pc = 0x6d3343; continue; } // 6d3320: je 0x6d3343
        pc = 0x6d3322; continue;
      case 0x6d3322:
        R.fpop(); // 6d3322: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6d3324: fld dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 375.0; // 6d3328: fmul dword ptr [0x96d208]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x5c) | 0)); // 6d332e: fadd dword ptr [esp + 0x5c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 6d3332: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3336: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d3338: test ah, 1
        if (!R.zf) { pc = 0x6d3343; continue; } // 6d333b: jne 0x6d3343
        pc = 0x6d333d; continue;
      case 0x6d333d:
        R.fpop(); // 6d333d: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6d333f: fld dword ptr [esp + 0x60]
        pc = 0x6d3343; continue;
      case 0x6d3343:
        R.ftol(); // 6d3343: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d3348: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d334c: mov eax, dword ptr [esp + 0x38]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3350: cmp di, ax
        R.edx = ((R.edi >>> 0)) | 0; // 6d3353: mov edx, edi
        if (!R.cLE) { pc = 0x6d3359; continue; } // 6d3355: jg 0x6d3359
        pc = 0x6d3357; continue;
      case 0x6d3357:
        R.edx = ((R.eax >>> 0)) | 0; // 6d3357: mov edx, eax
        pc = 0x6d3359; continue;
      case 0x6d3359:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6d3359: mov ecx, dword ptr [esp + 0x40]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6d335d: cmp cx, dx
        if (R.cL) { pc = 0x6d336b; continue; } // 6d3360: jl 0x6d336b
        pc = 0x6d3362; continue;
      case 0x6d3362:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3362: cmp di, ax
        R.ecx = ((R.edi >>> 0)) | 0; // 6d3365: mov ecx, edi
        if (!R.cLE) { pc = 0x6d336b; continue; } // 6d3367: jg 0x6d336b
        pc = 0x6d3369; continue;
      case 0x6d3369:
        R.ecx = ((R.eax >>> 0)) | 0; // 6d3369: mov ecx, eax
        pc = 0x6d336b; continue;
      case 0x6d336b:
        R.eax = (((R.esi + R.esi * 4 + -0x3e8) | 0)) | 0; // 6d336b: lea eax, [esi + esi*4 - 0x3e8]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3372: movsx ecx, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3375: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d3378: shl eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6d337a: cmp eax, ecx
        if (!R.cLE) { pc = 0x6d338d; continue; } // 6d337c: jg 0x6d338d
        pc = 0x6d337e; continue;
      case 0x6d337e:
        R.esi = (((R.esi + R.esi * 4 + 0x7d) | 0)) | 0; // 6d337e: lea esi, [esi + esi*4 + 0x7d]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6d3382: lea eax, [esi + esi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d3385: shl eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6d3387: cmp eax, ecx
        if (R.cL) { pc = 0x6d338d; continue; } // 6d3389: jl 0x6d338d
        pc = 0x6d338b; continue;
      case 0x6d338b:
        R.eax = ((R.ecx >>> 0)) | 0; // 6d338b: mov eax, ecx
        pc = 0x6d338d; continue;
      case 0x6d338d:
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6d338d: fild dword ptr [esp + 0x28]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3391: movsx edx, ax
        R.m.wf32(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3394: fstp dword ptr [esp + 0x5c]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6d3398: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 500.0; // 6d339c: fmul dword ptr [0x96d1a8]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 6d33a2: mov dword ptr [esp + 0x60], edx
        R.st[0] = R.f32(((R.esp + 0x5c) | 0)) - R.st[0]; // 6d33a6: fsubr dword ptr [esp + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d33aa: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d33ae: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 6d33b2: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d33b6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d33b8: test ah, 0x41
        if (R.zf) { pc = 0x6d33ed; continue; } // 6d33bb: je 0x6d33ed
        pc = 0x6d33bd; continue;
      case 0x6d33bd:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6d33bd: mov eax, dword ptr [esp + 0x30]
        R.fpop(); // 6d33c1: fstp st(0)
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d33c3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d33c6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6d33c9: shl eax, 2
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6d33cc: mov dword ptr [esp + 0x54], eax
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6d33d0: fild dword ptr [esp + 0x54]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6d33d4: fmul dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x5c) | 0)); // 6d33d8: fadd dword ptr [esp + 0x5c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 6d33dc: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d33e0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d33e2: test ah, 1
        if (!R.zf) { pc = 0x6d33ed; continue; } // 6d33e5: jne 0x6d33ed
        pc = 0x6d33e7; continue;
      case 0x6d33e7:
        R.fpop(); // 6d33e7: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6d33e9: fld dword ptr [esp + 0x60]
        pc = 0x6d33ed; continue;
      case 0x6d33ed:
        R.ftol(); // 6d33ed: call 0x945640
        R.esi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6d33f2: mov esi, dword ptr [esp + 0x50]
        R.ebx = ((R.eax >>> 0)) | 0; // 6d33f6: mov ebx, eax
        R.push((R.esi >>> 0)); // 6d33f8: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d33f9: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d33fe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d3401: test eax, eax
        if (!R.zf) { pc = 0x6d355d; continue; } // 6d3403: jne 0x6d355d
        pc = 0x6d3409; continue;
      case 0x6d3409:
        R.sub(R.m.u8(((R.esp + 0x58) | 0) >>> 0), 0xa, 8); // 6d3409: cmp byte ptr [esp + 0x58], 0xa
        if (R.cLE) { pc = 0x6d355d; continue; } // 6d340e: jle 0x6d355d
        pc = 0x6d3414; continue;
      case 0x6d3414:
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d3414: mov ebp, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6d3418: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6d341e: push esi
        R.push((R.ebp >>> 0)); // 6d341f: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6d3420: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 6d3425: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d3427: test edi, edi
        if (R.zf) { pc = 0x6d3561; continue; } // 6d3429: je 0x6d3561
        pc = 0x6d342f; continue;
      case 0x6d342f:
        R.ecx = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d342f: movsx ecx, byte ptr [ebp + 0x18]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 6d3433: mov dword ptr [esp + 0x60], ecx
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d3437: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d343b: fstp dword ptr [esp + 0x60]
        R.fpush(19.0); // 6d343f: fld dword ptr [0x96d460]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); R.fpop(); // 6d3445: fcomp dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3449: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d344b: test ah, 1
        if (R.zf) { pc = 0x6d3458; continue; } // 6d344e: je 0x6d3458
        pc = 0x6d3450; continue;
      case 0x6d3450:
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x41980000); // 6d3450: mov dword ptr [esp + 0x60], 0x41980000
        pc = 0x6d3458; continue;
      case 0x6d3458:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6d3458: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.05263157894736842; // 6d345c: fmul qword ptr [0x96a578]
        R.fpush(3.0); // 6d3462: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6d3468: call 0x945ff0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d346d: mov dl, byte ptr [edi + 0x4f]
        R.st[0] = R.st[0] * 0.5; // 6d3470: fmul qword ptr [0x968968]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6d3476: shr dl, 4
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3479: fstp dword ptr [esp + 0x60]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d347d: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d3480: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 6d3481: cmp eax, 4
        if (!R.cBE) { pc = 0x6d3525; continue; } // 6d3484: ja 0x6d3525
        pc = 0x6d348a; continue;
      case 0x6d348a:
        pc = [0x6d3491, 0x6d34b1, 0x6d34d1, 0x6d34eb, 0x6d350b][R.eax >>> 0]; continue; // 6d348a: jmp dword ptr [eax*4 + 0x6d35f4]
      case 0x6d3491:
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3491: movsx eax, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6d3498: mov dword ptr [esp + 0x5c], eax
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6d349c: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d34a0: fmul dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 1.2; // 6d34a4: fmul qword ptr [0x968978]
        R.ftol(); // 6d34aa: call 0x945640
        pc = 0x6d3527; continue; // 6d34af: jmp 0x6d3527
      case 0x6d34b1:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d34b1: movsx ecx, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 6d34b8: mov dword ptr [esp + 0x5c], ecx
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6d34bc: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d34c0: fmul dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 1.1; // 6d34c4: fmul qword ptr [0x9689c0]
        R.ftol(); // 6d34ca: call 0x945640
        pc = 0x6d3527; continue; // 6d34cf: jmp 0x6d3527
      case 0x6d34d1:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d34d1: movsx edx, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 6d34d8: mov dword ptr [esp + 0x5c], edx
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6d34dc: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d34e0: fmul dword ptr [esp + 0x60]
        R.ftol(); // 6d34e4: call 0x945640
        pc = 0x6d3527; continue; // 6d34e9: jmp 0x6d3527
      case 0x6d34eb:
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d34eb: movsx eax, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6d34f2: mov dword ptr [esp + 0x5c], eax
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6d34f6: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d34fa: fmul dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.8; // 6d34fe: fmul qword ptr [0x9689b0]
        R.ftol(); // 6d3504: call 0x945640
        pc = 0x6d3527; continue; // 6d3509: jmp 0x6d3527
      case 0x6d350b:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d350b: movsx ecx, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 6d3512: mov dword ptr [esp + 0x5c], ecx
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6d3516: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d351a: fmul dword ptr [esp + 0x60]
        R.ftol(); // 6d351e: call 0x945640
        pc = 0x6d3527; continue; // 6d3523: jmp 0x6d3527
      case 0x6d3525:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d3525: xor eax, eax
        pc = 0x6d3527; continue;
      case 0x6d3527:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6d3527: mov ecx, dword ptr [esp + 0x64]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d352b: cmp cx, ax
        if (!R.cL) { pc = 0x6d3565; continue; } // 6d352e: jge 0x6d3565
        pc = 0x6d3530; continue;
      case 0x6d3530:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3530: movsx edx, ax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 6d3533: mov dword ptr [esp + 0x60], edx
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d3537: fild dword ptr [esp + 0x60]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d353b: movsx eax, cx
        R.st[0] = R.st[0] * 0.1; // 6d353e: fmul qword ptr [0x967880]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6d3544: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 6d3548: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.9; // 6d354c: fmul qword ptr [0x9689d8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6d3552: faddp st(1)
        R.ftol(); // 6d3554: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 6d3559: mov ecx, eax
        pc = 0x6d3565; continue; // 6d355b: jmp 0x6d3565
      case 0x6d355d:
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d355d: mov ebp, dword ptr [esp + 0x4c]
        pc = 0x6d3561; continue;
      case 0x6d3561:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6d3561: mov ecx, dword ptr [esp + 0x64]
        pc = 0x6d3565; continue;
      case 0x6d3565:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d3565: mov edx, dword ptr [esp + 0x10]
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 6d3569: cmp dx, 0x2710
        if (R.cLE) { pc = 0x6d357c; continue; } // 6d356e: jle 0x6d357c
        pc = 0x6d3570; continue;
      case 0x6d3570:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x2710); // 6d3570: mov dword ptr [esp + 0x10], 0x2710
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d3578: mov edx, dword ptr [esp + 0x10]
        pc = 0x6d357c; continue;
      case 0x6d357c:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d357c: mov eax, dword ptr [esp + 0x14]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3580: cmp dx, ax
        if (!R.cL) { pc = 0x6d358b; continue; } // 6d3583: jge 0x6d358b
        pc = 0x6d3585; continue;
      case 0x6d3585:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d3585: mov dword ptr [esp + 0x10], eax
        R.edx = ((R.eax >>> 0)) | 0; // 6d3589: mov edx, eax
        pc = 0x6d358b; continue;
      case 0x6d358b:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 6d358b: cmp cx, 0x2710
        if (R.cLE) { pc = 0x6d3597; continue; } // 6d3590: jle 0x6d3597
        pc = 0x6d3592; continue;
      case 0x6d3592:
        R.ecx = (0x2710) | 0; // 6d3592: mov ecx, 0x2710
        pc = 0x6d3597; continue;
      case 0x6d3597:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d3597: mov eax, dword ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d359b: cmp cx, ax
        if (!R.cL) { pc = 0x6d35a2; continue; } // 6d359e: jge 0x6d35a2
        pc = 0x6d35a0; continue;
      case 0x6d35a0:
        R.ecx = ((R.eax >>> 0)) | 0; // 6d35a0: mov ecx, eax
        pc = 0x6d35a2; continue;
      case 0x6d35a2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2710, 16); // 6d35a2: cmp bx, 0x2710
        if (R.cLE) { pc = 0x6d35ae; continue; } // 6d35a7: jle 0x6d35ae
        pc = 0x6d35a9; continue;
      case 0x6d35a9:
        R.ebx = (0x2710) | 0; // 6d35a9: mov ebx, 0x2710
        pc = 0x6d35ae; continue;
      case 0x6d35ae:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d35ae: mov eax, dword ptr [esp + 0x1c]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d35b2: cmp bx, ax
        if (!R.cL) { pc = 0x6d35b9; continue; } // 6d35b5: jge 0x6d35b9
        pc = 0x6d35b7; continue;
      case 0x6d35b7:
        R.ebx = ((R.eax >>> 0)) | 0; // 6d35b7: mov ebx, eax
        pc = 0x6d35b9; continue;
      case 0x6d35b9:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6d35b9: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d35bd: test eax, eax
        if (R.zf) { pc = 0x6d35d5; continue; } // 6d35bf: je 0x6d35d5
        pc = 0x6d35c1; continue;
      case 0x6d35c1:
        R.edi = (R.pop()) | 0; // 6d35c1: pop edi
        R.esi = (R.pop()) | 0; // 6d35c2: pop esi
        R.m.w16(((R.eax + 0x4b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6d35c3: mov word ptr [eax + 0x4b], bx
        R.ebp = (R.pop()) | 0; // 6d35c7: pop ebp
        R.m.w16(((R.eax + 0x47) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d35c8: mov word ptr [eax + 0x47], cx
        R.m.w16(((R.eax + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d35cc: mov word ptr [eax + 0x49], dx
        R.ebx = (R.pop()) | 0; // 6d35d0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 6d35d1: add esp, 0x34
        return R.ret(0); // 6d35d4: ret 
      case 0x6d35d5:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6d35d5: mov eax, dword ptr [ebp + 0x61]
        R.edi = (R.pop()) | 0; // 6d35d8: pop edi
        R.esi = (R.pop()) | 0; // 6d35d9: pop esi
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d35da: mov word ptr [eax + 0xb], cx
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6d35de: mov ecx, dword ptr [ebp + 0x61]
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d35e1: mov word ptr [ecx + 9], dx
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6d35e5: mov edx, dword ptr [ebp + 0x61]
        R.ebp = (R.pop()) | 0; // 6d35e8: pop ebp
        R.m.w16(((R.edx + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6d35e9: mov word ptr [edx + 0xd], bx
        R.ebx = (R.pop()) | 0; // 6d35ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 6d35ee: add esp, 0x34
        return R.ret(0); // 6d35f1: ret 
      default: throw new Error(`f_6d26b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
