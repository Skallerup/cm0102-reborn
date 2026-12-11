// 0x76b600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a7f20=2tc, 53b900=1, 5409b0=1, 58cf70=1tc, 7706c0=6c, 86cc50=2tc, 8ce920=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76b600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76b600;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76b600:
        R.esp = (R.sub((R.esp >>> 0), 0x60, 32)) | 0; // 76b600: sub esp, 0x60
        R.push((R.esi >>> 0)); // 76b603: push esi
        R.push((R.edi >>> 0)); // 76b604: push edi
        R.edi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 76b605: mov edi, dword ptr [esp + 0x6c]
        R.esi = ((R.ecx >>> 0)) | 0; // 76b609: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 76b60b: mov dword ptr [esp + 0xc], esi
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76b60f: mov eax, dword ptr [edi + 0x1c]
        R.push((R.eax >>> 0)); // 76b612: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 76b613: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b618: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b61b: test eax, eax
        if (R.zf) { pc = 0x76ba99; continue; } // 76b61d: je 0x76ba99
        pc = 0x76b623; continue;
      case 0x76b623:
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76b623: mov ecx, dword ptr [edi + 0x20]
        R.push((R.ecx >>> 0)); // 76b626: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 76b627: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b62c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b62f: test eax, eax
        if (R.zf) { pc = 0x76ba99; continue; } // 76b631: je 0x76ba99
        pc = 0x76b637; continue;
      case 0x76b637:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76b637: mov edx, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((0x9cf794) | 0) >>> 0)) | 0; // 76b63a: mov ecx, dword ptr [0x9cf794]
        R.push((R.ebx >>> 0)); // 76b640: push ebx
        R.push((R.ebp >>> 0)); // 76b641: push ebp
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76b642: mov eax, dword ptr [edx]
        R.ebp = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 76b644: mov ebp, dword ptr [esp + 0x78]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76b648: cmp eax, ecx
        if (!R.zf) { pc = 0x76b6fe; continue; } // 76b64a: jne 0x76b6fe
        pc = 0x76b650; continue;
      case 0x76b650:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b650: xor bl, bl
        pc = 0x76b658; continue; // 76b652: jmp 0x76b658
      case 0x76b654:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b654: mov esi, dword ptr [esp + 0x14]
        pc = 0x76b658; continue;
      case 0x76b658:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 76b658: test bl, bl
        if (!R.zf) { pc = 0x76b661; continue; } // 76b65a: jne 0x76b661
        pc = 0x76b65c; continue;
      case 0x76b65c:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76b65c: mov eax, dword ptr [edi + 0x1c]
        pc = 0x76b664; continue; // 76b65f: jmp 0x76b664
      case 0x76b661:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76b661: mov eax, dword ptr [edi + 0x20]
        pc = 0x76b664; continue;
      case 0x76b664:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76b664: mov eax, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b667: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b669: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b66c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b66f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76b672: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.eax + R.edx * 2 + 0x2) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + R.edx * 2 + 0x2) | 0) >>> 0), 1, 16)); // 76b675: inc word ptr [eax + edx*2 + 2]
        R.eax = (((R.eax + R.edx * 2 + 0x2) | 0)) | 0; // 76b67a: lea eax, [eax + edx*2 + 2]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76b67e: movsx eax, bl
        R.ecx = ((R.eax >>> 0)) | 0; // 76b681: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b683: xor dl, dl
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 76b685: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76b688: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b68a: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 76b68d: add eax, ebp
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 76b68f: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.ecx * 4 + 0x190) | 0)) | 0; // 76b692: lea ecx, [eax + ecx*4 + 0x190]
        pc = 0x76b699; continue;
      case 0x76b699:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76b699: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 76b69b: cmp eax, -1
        if (R.zf) { pc = 0x76b6df; continue; } // 76b69e: je 0x76b6df
        pc = 0x76b6a0; continue;
      case 0x76b6a0:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 76b6a0: cmp dl, 0xb
        if (R.cL) { pc = 0x76b6ab; continue; } // 76b6a3: jl 0x76b6ab
        pc = 0x76b6a5; continue;
      case 0x76b6a5:
        R.sub(R.m.u8(((R.ecx + 0x32) | 0) >>> 0), 0xff, 8); // 76b6a5: cmp byte ptr [ecx + 0x32], 0xff
        if (R.zf) { pc = 0x76b6df; continue; } // 76b6a9: je 0x76b6df
        pc = 0x76b6ab; continue;
      case 0x76b6ab:
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76b6ab: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 76b6ae: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76b6b1: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76b6b7: lea eax, [eax + eax*4]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 76b6ba: lea eax, [esi + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b6bd: test eax, eax
        if (R.zf) { pc = 0x76b6cb; continue; } // 76b6bf: je 0x76b6cb
        pc = 0x76b6c1; continue;
      case 0x76b6c1:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b6c1: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 76b6c3: cmp esi, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x76b6df; continue; } // 76b6c9: jge 0x76b6df
        pc = 0x76b6cb; continue;
      case 0x76b6cb:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b6cb: mov eax, dword ptr [eax]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76b6cd: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 76b6d0: shl esi, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 76b6d3: sub esi, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 76b6d5: mov eax, dword ptr [0xae2d0c]
        R.m.w8(((R.esi + R.eax + 0xd) | 0) >>> 0, 0x1); // 76b6da: mov byte ptr [esi + eax + 0xd], 1
        pc = 0x76b6df; continue;
      case 0x76b6df:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b6df: inc dl
        R.ecx = (R.add((R.ecx >>> 0), 0x49, 32)) | 0; // 76b6e1: add ecx, 0x49
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 76b6e4: cmp dl, 0x14
        if (R.cL) { pc = 0x76b699; continue; } // 76b6e7: jl 0x76b699
        pc = 0x76b6e9; continue;
      case 0x76b6e9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b6e9: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 76b6eb: cmp bl, 2
        if (R.cL) { pc = 0x76b654; continue; } // 76b6ee: jl 0x76b654
        pc = 0x76b6f4; continue;
      case 0x76b6f4:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 76b6f4: mov byte ptr [esp + 0x12], 0
        pc = 0x76b939; continue; // 76b6f9: jmp 0x76b939
      case 0x76b6fe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf798) | 0) >>> 0), 32); // 76b6fe: cmp eax, dword ptr [0x9cf798]
        if (!R.zf) { pc = 0x76b7e6; continue; } // 76b704: jne 0x76b7e6
        pc = 0x76b70a; continue;
      case 0x76b70a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b70a: xor cl, cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76b70c: mov byte ptr [esp + 0x12], cl
        pc = 0x76b716; continue; // 76b710: jmp 0x76b716
      case 0x76b712:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b712: mov cl, byte ptr [esp + 0x12]
        pc = 0x76b716; continue;
      case 0x76b716:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 76b716: test cl, cl
        if (!R.zf) { pc = 0x76b71f; continue; } // 76b718: jne 0x76b71f
        pc = 0x76b71a; continue;
      case 0x76b71a:
        R.edx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76b71a: mov edx, dword ptr [edi + 0x1c]
        pc = 0x76b722; continue; // 76b71d: jmp 0x76b722
      case 0x76b71f:
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76b71f: mov edx, dword ptr [edi + 0x20]
        pc = 0x76b722; continue;
      case 0x76b722:
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76b722: mov eax, dword ptr [edx + 0x53]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b725: xor bl, bl
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b727: mov eax, dword ptr [eax]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76b729: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 76b72c: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b72f: mov esi, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76b733: mov esi, dword ptr [esi + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76b736: lea eax, [eax + eax*4]
        R.m.w16(((R.esi + R.eax * 2 + 0x2) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + R.eax * 2 + 0x2) | 0) >>> 0), 1, 16)); // 76b739: inc word ptr [esi + eax*2 + 2]
        R.eax = (((R.esi + R.eax * 2 + 0x2) | 0)) | 0; // 76b73e: lea eax, [esi + eax*2 + 2]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76b742: movsx eax, cl
        R.ecx = ((R.eax >>> 0)) | 0; // 76b745: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 76b747: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76b74a: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b74c: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 76b74f: add eax, ebp
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 76b751: lea ecx, [ecx + ecx*2]
        R.esi = (((R.eax + R.ecx * 4 + 0x190) | 0)) | 0; // 76b754: lea esi, [eax + ecx*4 + 0x190]
        pc = 0x76b75b; continue;
      case 0x76b75b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76b75b: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 76b75d: cmp eax, -1
        if (R.zf) { pc = 0x76b7c0; continue; } // 76b760: je 0x76b7c0
        pc = 0x76b762; continue;
      case 0x76b762:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 76b762: cmp bl, 0xb
        if (R.cL) { pc = 0x76b76d; continue; } // 76b765: jl 0x76b76d
        pc = 0x76b767; continue;
      case 0x76b767:
        R.sub(R.m.u8(((R.esi + 0x32) | 0) >>> 0), 0xff, 8); // 76b767: cmp byte ptr [esi + 0x32], 0xff
        if (R.zf) { pc = 0x76b7c0; continue; } // 76b76b: je 0x76b7c0
        pc = 0x76b76d; continue;
      case 0x76b76d:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b76d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b770: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76b773: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76b779: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 76b77c: lea eax, [ecx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b77f: test eax, eax
        if (R.zf) { pc = 0x76b78d; continue; } // 76b781: je 0x76b78d
        pc = 0x76b783; continue;
      case 0x76b783:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b783: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 76b785: cmp ecx, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x76b7c0; continue; } // 76b78b: jge 0x76b7c0
        pc = 0x76b78d; continue;
      case 0x76b78d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b78d: mov ecx, dword ptr [eax]
        R.edi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76b78f: lea edi, [ecx + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 76b792: shl edi, 4
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 76b795: sub edi, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 76b797: mov ecx, dword ptr [0xae2d0c]
        R.m.w8(((R.edi + R.ecx + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ecx + 0xc) | 0) >>> 0) | 0x2, 8)); // 76b79d: or byte ptr [edi + ecx + 0xc], 2
        R.ecx = (((R.edi + R.ecx + 0xc) | 0)) | 0; // 76b7a2: lea ecx, [edi + ecx + 0xc]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76b7a6: mov ecx, dword ptr [edx + 0x53]
        R.edi = (R.m.u32(((R.eax + 0x1e) | 0) >>> 0)) | 0; // 76b7a9: mov edi, dword ptr [eax + 0x1e]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 76b7ac: cmp ecx, edi
        if (!R.zf) { pc = 0x76b7bc; continue; } // 76b7ae: jne 0x76b7bc
        pc = 0x76b7b0; continue;
      case 0x76b7b0:
        R.ecx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 76b7b0: mov ecx, dword ptr [eax + 0x1a]
        R.m.w32(((R.eax + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 76b7b3: mov dword ptr [eax + 0x1e], ecx
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76b7b6: mov ecx, dword ptr [edx + 0x53]
        R.m.w32(((R.eax + 0x1a) | 0) >>> 0, (R.ecx >>> 0)); // 76b7b9: mov dword ptr [eax + 0x1a], ecx
        pc = 0x76b7bc; continue;
      case 0x76b7bc:
        R.edi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 76b7bc: mov edi, dword ptr [esp + 0x74]
        pc = 0x76b7c0; continue;
      case 0x76b7c0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b7c0: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 76b7c2: add esi, 0x49
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 76b7c5: cmp bl, 0x14
        if (R.cL) { pc = 0x76b75b; continue; } // 76b7c8: jl 0x76b75b
        pc = 0x76b7ca; continue;
      case 0x76b7ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b7ca: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b7ce: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76b7d0: cmp al, 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76b7d2: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x76b712; continue; } // 76b7d6: jl 0x76b712
        pc = 0x76b7dc; continue;
      case 0x76b7dc:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 76b7dc: mov byte ptr [esp + 0x12], 0
        pc = 0x76b939; continue; // 76b7e1: jmp 0x76b939
      case 0x76b7e6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76b7e6: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76b92e; continue; } // 76b7ec: je 0x76b92e
        pc = 0x76b7f2; continue;
      case 0x76b7f2:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b7f2: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.edi >>> 0)); // 76b7f5: push edi
        R.call(0x58cf70, { n: 1, thisEcx: true, calleeClean: true }); // 76b7f6: call 0x58cf70
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b7fb: xor cl, cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76b7fd: mov byte ptr [esp + 0x12], cl
        pc = 0x76b80b; continue; // 76b801: jmp 0x76b80b
      case 0x76b803:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b803: mov cl, byte ptr [esp + 0x12]
        R.edi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 76b807: mov edi, dword ptr [esp + 0x74]
        pc = 0x76b80b; continue;
      case 0x76b80b:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 76b80b: test cl, cl
        if (!R.zf) { pc = 0x76b814; continue; } // 76b80d: jne 0x76b814
        pc = 0x76b80f; continue;
      case 0x76b80f:
        R.ebx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76b80f: mov ebx, dword ptr [edi + 0x1c]
        pc = 0x76b817; continue; // 76b812: jmp 0x76b817
      case 0x76b814:
        R.ebx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76b814: mov ebx, dword ptr [edi + 0x20]
        pc = 0x76b817; continue;
      case 0x76b817:
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76b817: mov edx, dword ptr [ebx + 0x53]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76b81a: mov eax, dword ptr [edx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b81c: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76b81f: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b822: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 76b826: mov edx, dword ptr [edx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76b829: lea eax, [eax + eax*4]
        R.m.w16(((R.edx + R.eax * 2 + 0x2) | 0) >>> 0, R.incdec(R.m.u16(((R.edx + R.eax * 2 + 0x2) | 0) >>> 0), 1, 16)); // 76b82c: inc word ptr [edx + eax*2 + 2]
        R.eax = (((R.edx + R.eax * 2 + 0x2) | 0)) | 0; // 76b831: lea eax, [edx + eax*2 + 2]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76b835: movsx eax, cl
        R.ecx = ((R.eax >>> 0)) | 0; // 76b838: mov ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b83a: xor dl, dl
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 76b83c: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76b83f: add ecx, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76b841: mov byte ptr [esp + 0x13], dl
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b845: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 76b848: add eax, ebp
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 76b84a: lea ecx, [ecx + ecx*2]
        R.edi = (((R.eax + R.ecx * 4 + 0x190) | 0)) | 0; // 76b84d: lea edi, [eax + ecx*4 + 0x190]
        pc = 0x76b854; continue;
      case 0x76b854:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76b854: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 76b856: cmp eax, -1
        if (R.zf) { pc = 0x76b906; continue; } // 76b859: je 0x76b906
        pc = 0x76b85f; continue;
      case 0x76b85f:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 76b85f: cmp dl, 0xb
        if (R.cL) { pc = 0x76b86e; continue; } // 76b862: jl 0x76b86e
        pc = 0x76b864; continue;
      case 0x76b864:
        R.sub(R.m.u8(((R.edi + 0x32) | 0) >>> 0), 0xff, 8); // 76b864: cmp byte ptr [edi + 0x32], 0xff
        if (R.zf) { pc = 0x76b906; continue; } // 76b868: je 0x76b906
        pc = 0x76b86e; continue;
      case 0x76b86e:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b86e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b871: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76b874: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76b87a: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 76b87d: lea esi, [ecx + eax*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76b880: test esi, esi
        if (R.zf) { pc = 0x76b890; continue; } // 76b882: je 0x76b890
        pc = 0x76b884; continue;
      case 0x76b884:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76b884: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 76b886: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76b88c: cmp eax, ecx
        if (!R.cL) { pc = 0x76b906; continue; } // 76b88e: jge 0x76b906
        pc = 0x76b890; continue;
      case 0x76b890:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b890: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76b893: test al, al
        if (!R.zf) { pc = 0x76b8c8; continue; } // 76b895: jne 0x76b8c8
        pc = 0x76b897; continue;
      case 0x76b897:
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76b897: mov ecx, dword ptr [ebx + 0x53]
        R.eax = (R.m.u32(((R.esi + 0x1e) | 0) >>> 0)) | 0; // 76b89a: mov eax, dword ptr [esi + 0x1e]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 76b89d: cmp ecx, eax
        if (!R.zf) { pc = 0x76b8ad; continue; } // 76b89f: jne 0x76b8ad
        pc = 0x76b8a1; continue;
      case 0x76b8a1:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 76b8a1: mov edx, dword ptr [esi + 0x1a]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 76b8a4: mov dword ptr [esi + 0x1e], edx
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76b8a7: mov eax, dword ptr [ebx + 0x53]
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 76b8aa: mov dword ptr [esi + 0x1a], eax
        pc = 0x76b8ad; continue;
      case 0x76b8ad:
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 76b8ad: mov ecx, dword ptr [esp + 0x74]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 76b8b1: mov eax, dword ptr [ecx + 0x1c]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 76b8b4: cmp ebx, eax
        if (!R.zf) { pc = 0x76b8bb; continue; } // 76b8b6: jne 0x76b8bb
        pc = 0x76b8b8; continue;
      case 0x76b8b8:
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 76b8b8: mov eax, dword ptr [ecx + 0x20]
        pc = 0x76b8bb; continue;
      case 0x76b8bb:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 76b8bb: mov ecx, dword ptr [0xdd7f00]
        R.push((R.eax >>> 0)); // 76b8c1: push eax
        R.push((R.esi >>> 0)); // 76b8c2: push esi
        R.call(0x86cc50, { n: 2, thisEcx: true, calleeClean: true }); // 76b8c3: call 0x86cc50
        pc = 0x76b8c8; continue;
      case 0x76b8c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b8c8: mov al, byte ptr [esi + 0x22]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b8cb: mov dl, byte ptr [esi + 0x23]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b8ce: inc al
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76b8d0: mov byte ptr [esi + 0x22], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b8d3: mov cl, byte ptr [edi + 0x21]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b8d6: add dl, cl
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76b8d8: mov byte ptr [esi + 0x23], dl
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76b8db: mov edx, dword ptr [ebx + 0x53]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76b8de: mov eax, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b8e0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b8e3: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b8e6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b8e9: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76b8ed: mov ecx, dword ptr [eax + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2 + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b8f0: mov dx, word ptr [ecx + edx*2 + 2]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 76b8f5: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 76b8fb: push edx
        R.push((R.esi >>> 0)); // 76b8fc: push esi
        R.call(0x8ce920, { n: 2, thisEcx: true, calleeClean: true }); // 76b8fd: call 0x8ce920
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b902: mov dl, byte ptr [esp + 0x13]
        pc = 0x76b906; continue;
      case 0x76b906:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b906: inc dl
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 76b908: add edi, 0x49
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 76b90b: cmp dl, 0x14
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76b90e: mov byte ptr [esp + 0x13], dl
        if (R.cL) { pc = 0x76b854; continue; } // 76b912: jl 0x76b854
        pc = 0x76b918; continue;
      case 0x76b918:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b918: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b91c: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76b91e: cmp al, 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76b920: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x76b803; continue; } // 76b924: jl 0x76b803
        pc = 0x76b92a; continue;
      case 0x76b92a:
        R.edi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 76b92a: mov edi, dword ptr [esp + 0x74]
        pc = 0x76b92e; continue;
      case 0x76b92e:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 76b92e: mov byte ptr [esp + 0x12], 0
        pc = 0x76b939; continue; // 76b933: jmp 0x76b939
      case 0x76b935:
        R.edi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 76b935: mov edi, dword ptr [esp + 0x74]
        pc = 0x76b939; continue;
      case 0x76b939:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b939: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76b93d: test al, al
        if (!R.zf) { pc = 0x76b94a; continue; } // 76b93f: jne 0x76b94a
        pc = 0x76b941; continue;
      case 0x76b941:
        R.ebx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76b941: mov ebx, dword ptr [edi + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 76b944: mov dword ptr [esp + 0x18], ebx
        pc = 0x76b953; continue; // 76b948: jmp 0x76b953
      case 0x76b94a:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76b94a: mov eax, dword ptr [edi + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76b94d: mov dword ptr [esp + 0x18], eax
        R.ebx = ((R.eax >>> 0)) | 0; // 76b951: mov ebx, eax
        pc = 0x76b953; continue;
      case 0x76b953:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b953: mov al, byte ptr [edi + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76b956: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76b958: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76b95a: sete cl
        R.push((R.ebx >>> 0)); // 76b95d: push ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 76b95e: mov esi, ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76b960: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b965: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b968: test eax, eax
        if (!R.zf) { pc = 0x76b974; continue; } // 76b96a: jne 0x76b974
        pc = 0x76b96c; continue;
      case 0x76b96c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76b96c: test esi, esi
        if (!R.zf) { pc = 0x76b978; continue; } // 76b96e: jne 0x76b978
        pc = 0x76b970; continue;
      case 0x76b970:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b970: xor al, al
        pc = 0x76b97e; continue; // 76b972: jmp 0x76b97e
      case 0x76b974:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76b974: test esi, esi
        if (R.zf) { pc = 0x76b97c; continue; } // 76b976: je 0x76b97c
        pc = 0x76b978; continue;
      case 0x76b978:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76b978: mov al, 1
        pc = 0x76b97e; continue; // 76b97a: jmp 0x76b97e
      case 0x76b97c:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 76b97c: mov al, 2
        pc = 0x76b97e; continue;
      case 0x76b97e:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 76b97e: mov edx, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76b984: mov ecx, dword ptr [ebx + 0x53]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76b987: movsx eax, al
        R.push((R.edx >>> 0)); // 76b98a: push edx
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76b98b: mov edi, dword ptr [esp + 0x18]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76b98f: lea esi, [eax + eax*4]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 76b992: mov eax, dword ptr [0xae2c90]
        R.push((R.eax >>> 0)); // 76b997: push eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76b998: mov eax, dword ptr [ecx]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 76b99a: shl esi, 2
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b99d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76b9a0: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 76b9a3: mov edx, dword ptr [edi + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76b9a6: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 76b9a9: lea ecx, [esi + eax*2]
        R.ecx = (((R.ecx + R.edx + 0x3a) | 0)) | 0; // 76b9ac: lea ecx, [ecx + edx + 0x3a]
        R.call(0x4a7f20, { n: 2, thisEcx: true, calleeClean: true }); // 76b9b0: call 0x4a7f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b9b5: test eax, eax
        if (R.zf) { pc = 0x76b9d2; continue; } // 76b9b7: je 0x76b9d2
        pc = 0x76b9b9; continue;
      case 0x76b9b9:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76b9b9: mov eax, dword ptr [ebx + 0x53]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b9bc: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b9be: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 76b9c1: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 76b9c4: mov ecx, dword ptr [edi + 4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76b9c7: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 76b9ca: lea eax, [esi + edx*2]
        R.m.w8(((R.eax + R.ecx + 0x44) | 0) >>> 0, 0x0); // 76b9cd: mov byte ptr [eax + ecx + 0x44], 0
        pc = 0x76b9d2; continue;
      case 0x76b9d2:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 76b9d2: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.eax >>> 0)) | 0; // 76b9d7: mov edx, eax
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76b9d9: mov esi, dword ptr [0xae23bc]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 76b9df: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76b9e2: add edx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b9e4: xor bl, bl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76b9e6: mov byte ptr [esp + 0x1c], bl
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 76b9ea: lea ecx, [eax + edx*2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 76b9ed: lea ecx, [ecx + ecx*2]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 76b9f0: lea eax, [eax + ecx*4]
        R.ecx = (((R.m.u8(((R.eax + R.ebp + 0x153) | 0) >>> 0)) << 24 >> 24)) | 0; // 76b9f3: movsx ecx, byte ptr [eax + ebp + 0x153]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 76b9fb: lea edx, [ecx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76b9fe: add ecx, eax
        R.edx = (((R.ecx + R.edx * 8) | 0)) | 0; // 76ba00: lea edx, [ecx + edx*8]
        R.ecx = (R.m.u32(((R.edx + R.ebp + 0x190) | 0) >>> 0)) | 0; // 76ba03: mov ecx, dword ptr [edx + ebp + 0x190]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76ba0a: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 76ba0d: lea ecx, [ecx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76ba10: xor dl, dl
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76ba12: lea ecx, [ecx + ecx*4]
        R.edi = (((R.esi + R.ecx * 2) | 0)) | 0; // 76ba15: lea edi, [esi + ecx*2]
        R.ecx = (((R.eax + R.ebp + 0x190) | 0)) | 0; // 76ba18: lea ecx, [eax + ebp + 0x190]
        pc = 0x76ba1f; continue;
      case 0x76ba1f:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76ba1f: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 76ba21: cmp eax, -1
        if (R.zf) { pc = 0x76ba58; continue; } // 76ba24: je 0x76ba58
        pc = 0x76ba26; continue;
      case 0x76ba26:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 76ba26: cmp dl, 0xb
        if (R.cL) { pc = 0x76ba31; continue; } // 76ba29: jl 0x76ba31
        pc = 0x76ba2b; continue;
      case 0x76ba2b:
        R.sub(R.m.u8(((R.ecx + 0x32) | 0) >>> 0), 0xff, 8); // 76ba2b: cmp byte ptr [ecx + 0x32], 0xff
        if (R.zf) { pc = 0x76ba58; continue; } // 76ba2f: je 0x76ba58
        pc = 0x76ba31; continue;
      case 0x76ba31:
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 76ba31: lea ebp, [eax + eax*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 76ba34: lea eax, [eax + ebp*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76ba37: lea eax, [eax + eax*4]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 76ba3a: lea eax, [esi + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ba3d: test eax, eax
        if (R.zf) { pc = 0x76ba4b; continue; } // 76ba3f: je 0x76ba4b
        pc = 0x76ba41; continue;
      case 0x76ba41:
        R.ebp = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 76ba41: mov ebp, dword ptr [0xae2364]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 76ba47: cmp dword ptr [eax], ebp
        if (!R.cL) { pc = 0x76ba54; continue; } // 76ba49: jge 0x76ba54
        pc = 0x76ba4b; continue;
      case 0x76ba4b:
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76ba4b: movsx ebp, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76ba4e: inc bl
        R.m.w32(((R.esp + R.ebp * 4 + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 76ba50: mov dword ptr [esp + ebp*4 + 0x20], eax
        pc = 0x76ba54; continue;
      case 0x76ba54:
        R.ebp = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 76ba54: mov ebp, dword ptr [esp + 0x78]
        pc = 0x76ba58; continue;
      case 0x76ba58:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76ba58: inc dl
        R.ecx = (R.add((R.ecx >>> 0), 0x49, 32)) | 0; // 76ba5a: add ecx, 0x49
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 76ba5d: cmp dl, 0x14
        if (R.cL) { pc = 0x76ba1f; continue; } // 76ba60: jl 0x76ba1f
        pc = 0x76ba62; continue;
      case 0x76ba62:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 76ba62: mov eax, dword ptr [esp + 0x74]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76ba66: mov byte ptr [esp + 0x1c], bl
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76ba6a: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 76ba6e: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 76ba72: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76ba73: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 76ba77: push edx
        R.push((R.edi >>> 0)); // 76ba78: push edi
        R.push((R.ebp >>> 0)); // 76ba79: push ebp
        R.push((R.eax >>> 0)); // 76ba7a: push eax
        R.push((R.ecx >>> 0)); // 76ba7b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76ba7c: mov ecx, dword ptr [esp + 0x2c]
        R.call(0x7706c0, { n: 6, thisEcx: false, calleeClean: true }); // 76ba80: call 0x7706c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ba85: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76ba89: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76ba8b: cmp al, 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76ba8d: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x76b935; continue; } // 76ba91: jl 0x76b935
        pc = 0x76ba97; continue;
      case 0x76ba97:
        R.ebp = (R.pop()) | 0; // 76ba97: pop ebp
        R.ebx = (R.pop()) | 0; // 76ba98: pop ebx
        pc = 0x76ba99; continue;
      case 0x76ba99:
        R.edi = (R.pop()) | 0; // 76ba99: pop edi
        R.esi = (R.pop()) | 0; // 76ba9a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x60, 32)) | 0; // 76ba9b: add esp, 0x60
        return R.ret(2); // 76ba9e: ret 8
      default: throw new Error(`f_76b600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
