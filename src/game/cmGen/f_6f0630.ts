// 0x6f0630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f0630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f0630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f0630:
        R.push((R.ebx >>> 0)); // 6f0630: push ebx
        R.push((R.esi >>> 0)); // 6f0631: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f0632: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6f0634: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0636: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6f063c: cmp eax, ebx
        if (R.zf) { pc = 0x6f0960; continue; } // 6f063e: je 0x6f0960
        pc = 0x6f0644; continue;
      case 0x6f0644:
        R.eax = (R.m.u32(((R.eax + 0xf582) | 0) >>> 0)) | 0; // 6f0644: mov eax, dword ptr [eax + 0xf582]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6f064a: cmp eax, ebx
        if (R.zf) { pc = 0x6f068a; continue; } // 6f064c: je 0x6f068a
        pc = 0x6f064e; continue;
      case 0x6f064e:
        R.ecx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 6f064e: mov ecx, dword ptr [eax + 0x19e]
        R.m.w32(((R.ecx + 0x4786) | 0) >>> 0, (R.ebx >>> 0)); // 6f0654: mov dword ptr [ecx + 0x4786], ebx
        R.edx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 6f065a: mov edx, dword ptr [eax + 0x19e]
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, 0xff); // 6f0660: mov byte ptr [edx + 0x8eae], 0xff
        R.ecx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 6f0667: mov ecx, dword ptr [eax + 0x19e]
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, (R.ebx >>> 0)); // 6f066d: mov dword ptr [ecx + 0xf582], ebx
        R.edx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 6f0673: mov edx, dword ptr [eax + 0x19e]
        R.m.w8(((R.edx + 0x1a7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f0679: mov byte ptr [edx + 0x1a7], bl
        R.m.w16(((R.eax + 0x29) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6f067f: mov word ptr [eax + 0x29], bx
        R.m.w16(((R.eax + 0x19c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6f0683: mov word ptr [eax + 0x19c], bx
        pc = 0x6f068a; continue;
      case 0x6f068a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f068a: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f0690: mov byte ptr [eax + 0x1a4], bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0696: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x1a7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f069c: mov byte ptr [ecx + 0x1a7], bl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f06a2: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x1cd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f06a8: mov byte ptr [edx + 0x1cd], bl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f06ae: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.ebx >>> 0)); // 6f06b4: mov dword ptr [eax + 0x4786], ebx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f06ba: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf576) | 0) >>> 0)) | 0; // 6f06c0: mov eax, dword ptr [ecx + 0xf576]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6f06c6: cmp eax, ebx
        if (R.zf) { pc = 0x6f07a8; continue; } // 6f06c8: je 0x6f07a8
        pc = 0x6f06ce; continue;
      case 0x6f06ce:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f06ce: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f06d1: mov cl, byte ptr [eax + 0x27]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f06d4: cmp dl, cl
        if (!R.zf) { pc = 0x6f07a8; continue; } // 6f06d6: jne 0x6f07a8
        pc = 0x6f06dc; continue;
      case 0x6f06dc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f06dc: mov cl, byte ptr [eax + 2]
        R.push((R.esi >>> 0)); // 6f06df: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f06e0: inc cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f06e2: mov byte ptr [eax + 2], cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f06e5: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f06eb: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f06f0: cmp ax, 1
        if (!R.zf) { pc = 0x6f0709; continue; } // 6f06f4: jne 0x6f0709
        pc = 0x6f06f6; continue;
      case 0x6f06f6:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f06f6: mov eax, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.eax + 0xf576) | 0) >>> 0)) | 0; // 6f06fc: mov eax, dword ptr [eax + 0xf576]
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), 0x6c, 16)); // 6f0702: add word ptr [eax + 0x35], 0x6c
        pc = 0x6f0778; continue; // 6f0707: jmp 0x6f0778
      case 0x6f0709:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0709: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f070c: cmp al, 1
        if (!R.zf) { pc = 0x6f0719; continue; } // 6f070e: jne 0x6f0719
        pc = 0x6f0710; continue;
      case 0x6f0710:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f0710: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f0726; continue; } // 6f0717: jge 0x6f0726
        pc = 0x6f0719; continue;
      case 0x6f0719:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f0719: cmp al, bl
        if (!R.zf) { pc = 0x6f0739; continue; } // 6f071b: jne 0x6f0739
        pc = 0x6f071d; continue;
      case 0x6f071d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f071d: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f0739; continue; } // 6f0724: jge 0x6f0739
        pc = 0x6f0726; continue;
      case 0x6f0726:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0726: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf576) | 0) >>> 0)) | 0; // 6f072c: mov eax, dword ptr [ecx + 0xf576]
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), 0x60, 16)); // 6f0732: add word ptr [eax + 0x35], 0x60
        pc = 0x6f0778; continue; // 6f0737: jmp 0x6f0778
      case 0x6f0739:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f0739: cmp al, 1
        if (!R.zf) { pc = 0x6f0746; continue; } // 6f073b: jne 0x6f0746
        pc = 0x6f073d; continue;
      case 0x6f073d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 6f073d: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x6f0753; continue; } // 6f0744: jl 0x6f0753
        pc = 0x6f0746; continue;
      case 0x6f0746:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f0746: cmp al, bl
        if (!R.zf) { pc = 0x6f0767; continue; } // 6f0748: jne 0x6f0767
        pc = 0x6f074a; continue;
      case 0x6f074a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 6f074a: cmp byte ptr [esi + 0x103], 8
        if (R.cLE) { pc = 0x6f0767; continue; } // 6f0751: jle 0x6f0767
        pc = 0x6f0753; continue;
      case 0x6f0753:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0753: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0xf576) | 0) >>> 0)) | 0; // 6f0759: mov eax, dword ptr [edx + 0xf576]
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), 0x96, 16)); // 6f075f: add word ptr [eax + 0x35], 0x96
        pc = 0x6f0778; continue; // 6f0765: jmp 0x6f0778
      case 0x6f0767:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0767: mov eax, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.eax + 0xf576) | 0) >>> 0)) | 0; // 6f076d: mov eax, dword ptr [eax + 0xf576]
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), 0x78, 16)); // 6f0773: add word ptr [eax + 0x35], 0x78
        pc = 0x6f0778; continue;
      case 0x6f0778:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0778: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f077e: mov ecx, dword ptr [eax + 0x4782]
        R.ecx = (R.add((R.ecx >>> 0), 0xf0, 32)) | 0; // 6f0784: add ecx, 0xf0
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ecx >>> 0)); // 6f078a: mov dword ptr [eax + 0x4782], ecx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0790: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0xf576) | 0) >>> 0)) | 0; // 6f0796: mov ecx, dword ptr [eax + 0xf576]
        R.m.w32(((R.eax + 0xf5aa) | 0) >>> 0, (R.esi >>> 0)); // 6f079c: mov dword ptr [eax + 0xf5aa], esi
        R.m.w32(((R.eax + 0xf5a6) | 0) >>> 0, (R.ecx >>> 0)); // 6f07a2: mov dword ptr [eax + 0xf5a6], ecx
        pc = 0x6f07a8; continue;
      case 0x6f07a8:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f07a8: mov edx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f07ae: push esi
        R.m.w32(((R.edx + 0xf576) | 0) >>> 0, (R.ebx >>> 0)); // 6f07af: mov dword ptr [edx + 0xf576], ebx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f07b5: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0xf57a) | 0) >>> 0, (R.ebx >>> 0)); // 6f07bb: mov dword ptr [eax + 0xf57a], ebx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f07c1: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x477e) | 0) >>> 0, (R.ebx >>> 0)); // 6f07c7: mov dword ptr [ecx + 0x477e], ebx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f07cd: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f07d3: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f07d8: cmp ax, 1
        if (!R.zf) { pc = 0x6f0849; continue; } // 6f07dc: jne 0x6f0849
        pc = 0x6f07de; continue;
      case 0x6f07de:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f07de: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f07e1: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f07e7: cmp al, 1
        if (!R.zf) { pc = 0x6f0807; continue; } // 6f07e9: jne 0x6f0807
        pc = 0x6f07eb; continue;
      case 0x6f07eb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f07eb: cmp cl, 2
        if (R.cL) { pc = 0x6f0849; continue; } // 6f07ee: jl 0x6f0849
        pc = 0x6f07f0; continue;
      case 0x6f07f0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f07f0: cmp cl, 6
        if (!R.cLE) { pc = 0x6f0849; continue; } // 6f07f3: jg 0x6f0849
        pc = 0x6f07f5; continue;
      case 0x6f07f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f07f5: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6f07fb: cmp cl, 0xa
        if (R.cL) { pc = 0x6f0849; continue; } // 6f07fe: jl 0x6f0849
        pc = 0x6f0800; continue;
      case 0x6f0800:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6f0800: cmp cl, 0xb
        if (R.cLE) { pc = 0x6f0820; continue; } // 6f0803: jle 0x6f0820
        pc = 0x6f0805; continue;
      case 0x6f0805:
        pc = 0x6f0849; continue; // 6f0805: jmp 0x6f0849
      case 0x6f0807:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f0807: cmp cl, 2
        if (R.cL) { pc = 0x6f0849; continue; } // 6f080a: jl 0x6f0849
        pc = 0x6f080c; continue;
      case 0x6f080c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f080c: cmp cl, 6
        if (!R.cLE) { pc = 0x6f0849; continue; } // 6f080f: jg 0x6f0849
        pc = 0x6f0811; continue;
      case 0x6f0811:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0811: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f0817: cmp cl, bl
        if (R.cL) { pc = 0x6f0849; continue; } // 6f0819: jl 0x6f0849
        pc = 0x6f081b; continue;
      case 0x6f081b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f081b: cmp cl, 1
        if (!R.cLE) { pc = 0x6f0849; continue; } // 6f081e: jg 0x6f0849
        pc = 0x6f0820; continue;
      case 0x6f0820:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0820: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0826: movsx edx, al
        R.sub(R.m.u8(((R.edx + R.ecx + 0x1a5) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f0829: cmp byte ptr [edx + ecx + 0x1a5], bl
        if (!R.zf) { pc = 0x6f0849; continue; } // 6f0830: jne 0x6f0849
        pc = 0x6f0832; continue;
      case 0x6f0832:
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f0832: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6f0834: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xb4, 32)) | 0; // 6f0836: and eax, 0xb4
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f083b: mov word ptr [esi + 0x19a], ax
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0xff); // 6f0842: mov byte ptr [ecx + 0x8ea9], 0xff
        pc = 0x6f0849; continue;
      case 0x6f0849:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0849: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f084c: cmp al, 1
        if (!R.zf) { pc = 0x6f0859; continue; } // 6f084e: jne 0x6f0859
        pc = 0x6f0850; continue;
      case 0x6f0850:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f0850: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f0866; continue; } // 6f0857: jge 0x6f0866
        pc = 0x6f0859; continue;
      case 0x6f0859:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f0859: cmp al, bl
        if (!R.zf) { pc = 0x6f0872; continue; } // 6f085b: jne 0x6f0872
        pc = 0x6f085d; continue;
      case 0x6f085d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f085d: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f0872; continue; } // 6f0864: jge 0x6f0872
        pc = 0x6f0866; continue;
      case 0x6f0866:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0866: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8eb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f086c: mov byte ptr [eax + 0x8eb1], bl
        pc = 0x6f0872; continue;
      case 0x6f0872:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0872: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0876: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + R.edx + 0x1a5) | 0) >>> 0, 0x1); // 6f087c: mov byte ptr [ecx + edx + 0x1a5], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0884: mov al, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0887: mov edx, dword ptr [esi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f088d: cmp al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f088f: sete al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0892: movsx ecx, al
        R.m.w8(((R.ecx + R.edx + 0x1a5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f0895: mov byte ptr [ecx + edx + 0x1a5], bl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f089c: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f08a2: mov cl, byte ptr [esi + 0x102]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f08a8: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f08ae: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f08b4: mov al, byte ptr [esi + 0x103]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f08ba: mov byte ptr [edx + 0x8ea8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f08c0: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f08c6: mov dl, byte ptr [esi + 0x27]
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f08c9: mov byte ptr [ecx + 0x8eae], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f08cf: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, (R.esi >>> 0)); // 6f08d5: mov dword ptr [eax + 0xf582], esi
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f08db: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x19a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f08e1: mov dx, word ptr [esi + 0x19a]
        R.m.w16(((R.ecx + 0x8ed8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f08e8: mov word ptr [ecx + 0x8ed8], dx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f08ef: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8eaa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f08f5: mov byte ptr [eax + 0x8eaa], bl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f08fb: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0901: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0904: mov cl, byte ptr [eax + 0x8eab]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6f090a: cmp cl, dl
        if (R.zf) { pc = 0x6f0914; continue; } // 6f090c: je 0x6f0914
        pc = 0x6f090e; continue;
      case 0x6f090e:
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebx >>> 0)); // 6f090e: mov dword ptr [eax + 0x4782], ebx
        pc = 0x6f0914; continue;
      case 0x6f0914:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0914: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0917: mov ecx, dword ptr [esi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f091d: cmp al, 0xff
        R.m.w8(((R.ecx + 0x8eab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f091f: mov byte ptr [ecx + 0x8eab], al
        if (R.zf) { pc = 0x6f0955; continue; } // 6f0925: je 0x6f0955
        pc = 0x6f0927; continue;
      case 0x6f0927:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0927: movsx edx, al
        R.m.w8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0, R.incdec(R.m.u8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0), 1, 8)); // 6f092a: inc byte ptr [edx + ecx + 0x8d46]
        R.edx = (((R.edx + R.ecx + 0x8d46) | 0)) | 0; // 6f0931: lea edx, [edx + ecx + 0x8d46]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0938: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f093a: cmp al, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f093c: sete dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f093f: mov al, byte ptr [edx + ecx + 0x8d46]
        R.ecx = (((R.edx + R.ecx + 0x8d46) | 0)) | 0; // 6f0946: lea ecx, [edx + ecx + 0x8d46]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f094d: cmp al, bl
        if (R.cLE) { pc = 0x6f0955; continue; } // 6f094f: jle 0x6f0955
        pc = 0x6f0951; continue;
      case 0x6f0951:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6f0951: sub al, 0xa
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0953: mov byte ptr [ecx], al
        pc = 0x6f0955; continue;
      case 0x6f0955:
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6f0955: mov word ptr [esi + 0x29], bx
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6f0959: mov word ptr [esi + 0x19c], bx
        pc = 0x6f0960; continue;
      case 0x6f0960:
        R.esi = (R.pop()) | 0; // 6f0960: pop esi
        R.ebx = (R.pop()) | 0; // 6f0961: pop ebx
        return R.ret(0); // 6f0962: ret 
      default: throw new Error(`f_6f0630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
