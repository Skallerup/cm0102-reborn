// 0x54a650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4d0=0, 66f4e0=6, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54a650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54a650;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54a650:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 54a650: sub esp, 0x20c
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 54a656: mov eax, dword ptr [esp + 0x210]
        R.push((R.esi >>> 0)); // 54a65d: push esi
        R.push((R.edi >>> 0)); // 54a65e: push edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54a65f: xor esi, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 54a661: mov edi, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 54a663: cmp eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 54a665: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x54a69b; continue; } // 54a669: jne 0x54a69b
        pc = 0x54a66b; continue;
      case 0x54a66b:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 54a66b: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 54a66f: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 54a676: push eax
        R.push((R.ecx >>> 0)); // 54a677: push ecx
        R.push((R.esi >>> 0)); // 54a678: push esi
        R.push((R.esi >>> 0)); // 54a679: push esi
        R.push(0x9b8478); // 54a67a: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54a67f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a684: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 54a687: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 54a68b: lea eax, [esp + 0x114]
        R.push(0x132); // 54a692: push 0x132
        R.push((R.edx >>> 0)); // 54a697: push edx
        R.push((R.eax >>> 0)); // 54a698: push eax
        pc = 0x54a6d4; continue; // 54a699: jmp 0x54a6d4
      case 0x54a69b:
        R.sub(R.m.u16(((R.esp + 0x21c) | 0) >>> 0), 0x9, 16); // 54a69b: cmp word ptr [esp + 0x21c], 9
        if (!R.cL) { pc = 0x54a70f; continue; } // 54a6a4: jge 0x54a70f
        pc = 0x54a6a6; continue;
      case 0x54a6a6:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 54a6a6: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 54a6ad: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 54a6b1: push ecx
        R.push((R.edx >>> 0)); // 54a6b2: push edx
        R.push((R.esi >>> 0)); // 54a6b3: push esi
        R.push((R.esi >>> 0)); // 54a6b4: push esi
        R.push(0x9b8478); // 54a6b5: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54a6ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a6bf: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 54a6c2: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 54a6c9: lea ecx, [esp + 0x14]
        R.push(0x139); // 54a6cd: push 0x139
        R.push((R.eax >>> 0)); // 54a6d2: push eax
        R.push((R.ecx >>> 0)); // 54a6d3: push ecx
        pc = 0x54a6d4; continue;
      case 0x54a6d4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54a6d4: call 0x90d130
        R.push((R.eax >>> 0)); // 54a6d9: push eax
        R.push(0x9870e8); // 54a6da: push 0x9870e8
        R.push(0xae24d0); // 54a6df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54a6e4: call 0x944c9f
        R.push((R.esi >>> 0)); // 54a6e9: push esi
        R.push(0xae24d0); // 54a6ea: push 0xae24d0
        R.push(0x9870e0); // 54a6ef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54a6f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54a6f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 54a6fc: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a702: xor eax, eax
        R.edi = (R.pop()) | 0; // 54a704: pop edi
        R.esi = (R.pop()) | 0; // 54a705: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54a706: add esp, 0x20c
        return R.ret(3); // 54a70c: ret 0xc
      case 0x54a70f:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 54a70f: mov eax, dword ptr [edi + 4]
        R.edx = (0x9b8460) | 0; // 54a712: mov edx, 0x9b8460
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 54a717: cmp eax, esi
        if (!R.zf) { pc = 0x54a720; continue; } // 54a719: jne 0x54a720
        pc = 0x54a71b; continue;
      case 0x54a71b:
        R.edx = (0x9b8448) | 0; // 54a71b: mov edx, 0x9b8448
        pc = 0x54a720; continue;
      case 0x54a720:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a720: mov ax, word ptr [edi]
        R.push((R.ebx >>> 0)); // 54a723: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54a724: mov bl, byte ptr [esp + 0xf]
        R.push((R.ebp >>> 0)); // 54a728: push ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 54a729: xor ecx, ecx
        R.esi = ((R.edx >>> 0)) | 0; // 54a72b: mov esi, edx
        pc = 0x54a72d; continue;
      case 0x54a72d:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 54a72d: cmp word ptr [esi], ax
        if (!R.cL) { pc = 0x54a734; continue; } // 54a730: jge 0x54a734
        pc = 0x54a732; continue;
      case 0x54a732:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54a732: mov bl, cl
        pc = 0x54a734; continue;
      case 0x54a734:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 54a734: inc ecx
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 54a735: add esi, 2
        R.sub((R.ecx >>> 0), 0xc, 32); // 54a738: cmp ecx, 0xc
        if (R.cf) { pc = 0x54a72d; continue; } // 54a73b: jb 0x54a72d
        pc = 0x54a73d; continue;
      case 0x54a73d:
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54a73d: movsx ebp, bl
        R.ebx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 54a740: mov ebx, dword ptr [esp + 0x228]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 54a747: sub ax, word ptr [edx + ebp*2]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 54a74b: test bl, bl
        R.esi = ((R.eax >>> 0)) | 0; // 54a74d: mov esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 54a74f: mov dword ptr [esp + 0x14], esi
        if (R.zf) { pc = 0x54a7ed; continue; } // 54a753: je 0x54a7ed
        pc = 0x54a759; continue;
      case 0x54a759:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 54a759: cmp bl, 1
        if (R.zf) { pc = 0x54a7ed; continue; } // 54a75c: je 0x54a7ed
        pc = 0x54a762; continue;
      case 0x54a762:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 54a762: cmp bl, 2
        if (R.zf) { pc = 0x54a7ed; continue; } // 54a765: je 0x54a7ed
        pc = 0x54a76b; continue;
      case 0x54a76b:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 54a76b: call 0x66f4d0
        R.sub((R.eax >>> 0), 0xa, 32); // 54a770: cmp eax, 0xa
        if (!R.zf) { pc = 0x54a7b1; continue; } // 54a773: jne 0x54a7b1
        pc = 0x54a775; continue;
      case 0x54a775:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54a775: movsx edx, si
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a778: xor eax, eax
        R.push((R.edx >>> 0)); // 54a77a: push edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a77b: mov ax, word ptr [edi + 2]
        R.ecx = (0x64) | 0; // 54a77f: mov ecx, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54a784: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a785: idiv ecx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 54a787: inc ebp
        R.push((R.ebp >>> 0)); // 54a788: push ebp
        R.push((R.edx >>> 0)); // 54a789: push edx
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 54a78a: mov edx, dword ptr [esp + 0x22c]
        R.push(0x9b866c); // 54a791: push 0x9b866c
        R.push((R.edx >>> 0)); // 54a796: push edx
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 54a797: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a79c: add esp, 0x14
        R.eax = (0x1) | 0; // 54a79f: mov eax, 1
        R.ebp = (R.pop()) | 0; // 54a7a4: pop ebp
        R.ebx = (R.pop()) | 0; // 54a7a5: pop ebx
        R.edi = (R.pop()) | 0; // 54a7a6: pop edi
        R.esi = (R.pop()) | 0; // 54a7a7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54a7a8: add esp, 0x20c
        return R.ret(3); // 54a7ae: ret 0xc
      case 0x54a7b1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a7b1: xor eax, eax
        R.ecx = (0x64) | 0; // 54a7b3: mov ecx, 0x64
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a7b8: mov ax, word ptr [edi + 2]
        R.edx = R.eax < 0 ? -1 : 0; // 54a7bc: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a7bd: idiv ecx
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 54a7bf: mov eax, dword ptr [esp + 0x220]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 54a7c6: inc ebp
        R.push((R.edx >>> 0)); // 54a7c7: push edx
        R.push((R.ebp >>> 0)); // 54a7c8: push ebp
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54a7c9: movsx edx, si
        R.push((R.edx >>> 0)); // 54a7cc: push edx
        R.push(0x9b8624); // 54a7cd: push 0x9b8624
        R.push((R.eax >>> 0)); // 54a7d2: push eax
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 54a7d3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a7d8: add esp, 0x14
        R.eax = (0x1) | 0; // 54a7db: mov eax, 1
        R.ebp = (R.pop()) | 0; // 54a7e0: pop ebp
        R.ebx = (R.pop()) | 0; // 54a7e1: pop ebx
        R.edi = (R.pop()) | 0; // 54a7e2: pop edi
        R.esi = (R.pop()) | 0; // 54a7e3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54a7e4: add esp, 0x20c
        return R.ret(3); // 54a7ea: ret 0xc
      case 0x54a7ed:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 54a7ed: call 0x66f4d0
        R.sub((R.eax >>> 0), 0xa, 32); // 54a7f2: cmp eax, 0xa
        if (!R.zf) { pc = 0x54a89b; continue; } // 54a7f5: jne 0x54a89b
        pc = 0x54a7fb; continue;
      case 0x54a7fb:
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 54a7fb: and ebx, 0xff
        R.ebx = (R.sub((R.ebx >>> 0), 0x0, 32)) | 0; // 54a801: sub ebx, 0
        if (R.zf) { pc = 0x54a853; continue; } // 54a804: je 0x54a853
        pc = 0x54a806; continue;
      case 0x54a806:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 54a806: dec ebx
        if (R.zf) { pc = 0x54a847; continue; } // 54a807: je 0x54a847
        pc = 0x54a809; continue;
      case 0x54a809:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 54a809: dec ebx
        if (R.zf) { pc = 0x54a83b; continue; } // 54a80a: je 0x54a83b
        pc = 0x54a80c; continue;
      case 0x54a80c:
        R.edi = (0xad9c64) | 0; // 54a80c: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54a811: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a814: xor eax, eax
        R.str('repne scasb'); // 54a816: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54a818: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54a81a: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54a81c: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54a81e: mov esi, edi
        R.edi = (0xae24ac) | 0; // 54a820: mov edi, 0xae24ac
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54a825: shr ecx, 2
        R.str('rep movsd'); // 54a828: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54a82a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54a82c: and ecx, 3
        R.str('rep movsb'); // 54a82f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 54a831: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 54a835: mov esi, dword ptr [esp + 0x14]
        pc = 0x54a86a; continue; // 54a839: jmp 0x54a86a
      case 0x54a83b:
        R.push(0xad9c64); // 54a83b: push 0xad9c64
        R.push(0x9b8544); // 54a840: push 0x9b8544
        pc = 0x54a85d; continue; // 54a845: jmp 0x54a85d
      case 0x54a847:
        R.push(0xad9c64); // 54a847: push 0xad9c64
        R.push(0x9b8524); // 54a84c: push 0x9b8524
        pc = 0x54a85d; continue; // 54a851: jmp 0x54a85d
      case 0x54a853:
        R.push(0xad9c64); // 54a853: push 0xad9c64
        R.push(0x9b8508); // 54a858: push 0x9b8508
        pc = 0x54a85d; continue;
      case 0x54a85d:
        R.push(0xae24ac); // 54a85d: push 0xae24ac
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54a862: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54a867: add esp, 0xc
        pc = 0x54a86a; continue;
      case 0x54a86a:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54a86a: movsx eax, si
        R.push(0xae24ac); // 54a86d: push 0xae24ac
        R.push((R.eax >>> 0)); // 54a872: push eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a873: xor eax, eax
        R.ecx = (0x64) | 0; // 54a875: mov ecx, 0x64
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a87a: mov ax, word ptr [edi + 2]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 54a87e: inc ebp
        R.edx = R.eax < 0 ? -1 : 0; // 54a87f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a880: idiv ecx
        R.push((R.ebp >>> 0)); // 54a882: push ebp
        R.push((R.edx >>> 0)); // 54a883: push edx
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 54a884: mov edx, dword ptr [esp + 0x230]
        R.push(0x9b8610); // 54a88b: push 0x9b8610
        R.push((R.edx >>> 0)); // 54a890: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54a891: call 0x944c9f
        pc = 0x54a936; continue; // 54a896: jmp 0x54a936
      case 0x54a89b:
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 54a89b: and ebx, 0xff
        R.ebx = (R.sub((R.ebx >>> 0), 0x0, 32)) | 0; // 54a8a1: sub ebx, 0
        if (R.zf) { pc = 0x54a8f3; continue; } // 54a8a4: je 0x54a8f3
        pc = 0x54a8a6; continue;
      case 0x54a8a6:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 54a8a6: dec ebx
        if (R.zf) { pc = 0x54a8e7; continue; } // 54a8a7: je 0x54a8e7
        pc = 0x54a8a9; continue;
      case 0x54a8a9:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 54a8a9: dec ebx
        if (R.zf) { pc = 0x54a8db; continue; } // 54a8aa: je 0x54a8db
        pc = 0x54a8ac; continue;
      case 0x54a8ac:
        R.edi = (0xad9c64) | 0; // 54a8ac: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54a8b1: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a8b4: xor eax, eax
        R.str('repne scasb'); // 54a8b6: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54a8b8: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54a8ba: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 54a8bc: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54a8be: mov esi, edi
        R.edi = (0xae24ac) | 0; // 54a8c0: mov edi, 0xae24ac
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54a8c5: shr ecx, 2
        R.str('rep movsd'); // 54a8c8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 54a8ca: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54a8cc: and ecx, 3
        R.str('rep movsb'); // 54a8cf: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 54a8d1: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 54a8d5: mov esi, dword ptr [esp + 0x14]
        pc = 0x54a90a; continue; // 54a8d9: jmp 0x54a90a
      case 0x54a8db:
        R.push(0xad9c64); // 54a8db: push 0xad9c64
        R.push(0x9b8544); // 54a8e0: push 0x9b8544
        pc = 0x54a8fd; continue; // 54a8e5: jmp 0x54a8fd
      case 0x54a8e7:
        R.push(0xad9c64); // 54a8e7: push 0xad9c64
        R.push(0x9b8524); // 54a8ec: push 0x9b8524
        pc = 0x54a8fd; continue; // 54a8f1: jmp 0x54a8fd
      case 0x54a8f3:
        R.push(0xad9c64); // 54a8f3: push 0xad9c64
        R.push(0x9b8508); // 54a8f8: push 0x9b8508
        pc = 0x54a8fd; continue;
      case 0x54a8fd:
        R.push(0xae24ac); // 54a8fd: push 0xae24ac
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54a902: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54a907: add esp, 0xc
        pc = 0x54a90a; continue;
      case 0x54a90a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a90a: xor eax, eax
        R.ecx = (0x64) | 0; // 54a90c: mov ecx, 0x64
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a911: mov ax, word ptr [edi + 2]
        R.push(0xae24ac); // 54a915: push 0xae24ac
        R.edx = R.eax < 0 ? -1 : 0; // 54a91a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a91b: idiv ecx
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 54a91d: mov eax, dword ptr [esp + 0x224]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 54a924: inc ebp
        R.push((R.edx >>> 0)); // 54a925: push edx
        R.push((R.ebp >>> 0)); // 54a926: push ebp
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54a927: movsx edx, si
        R.push((R.edx >>> 0)); // 54a92a: push edx
        R.push(0x9b85ac); // 54a92b: push 0x9b85ac
        R.push((R.eax >>> 0)); // 54a930: push eax
        R.call(0x66f4e0, { n: 6, thisEcx: false, calleeClean: false }); // 54a931: call 0x66f4e0
        pc = 0x54a936; continue;
      case 0x54a936:
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 54a936: add esp, 0x18
        R.eax = (0x1) | 0; // 54a939: mov eax, 1
        R.ebp = (R.pop()) | 0; // 54a93e: pop ebp
        R.ebx = (R.pop()) | 0; // 54a93f: pop ebx
        R.edi = (R.pop()) | 0; // 54a940: pop edi
        R.esi = (R.pop()) | 0; // 54a941: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54a942: add esp, 0x20c
        return R.ret(3); // 54a948: ret 0xc
      default: throw new Error(`f_54a650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
