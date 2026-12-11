// 0x9409b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944250=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9409b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9409b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9409b0:
        R.esp = (R.sub((R.esp >>> 0), 0x40, 32)) | 0; // 9409b0: sub esp, 0x40
        R.push((R.ebx >>> 0)); // 9409b3: push ebx
        R.push((R.ebp >>> 0)); // 9409b4: push ebp
        R.push((R.esi >>> 0)); // 9409b5: push esi
        R.esi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 9409b6: mov esi, dword ptr [esp + 0x50]
        R.push((R.edi >>> 0)); // 9409ba: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2200) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9409bb: mov al, byte ptr [esi + 0x2200]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9409c1: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 9409c5: mov eax, dword ptr [esi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9409c8: test eax, eax
        if (!R.zf) { pc = 0x940bc0; continue; } // 9409ca: jne 0x940bc0
        pc = 0x9409d0; continue;
      case 0x9409d0:
        R.ebp = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 9409d0: mov ebp, dword ptr [esi + 0x38]
        R.edx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 9409d3: mov edx, dword ptr [esi + 0x34]
        R.ebx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 9409d6: mov ebx, dword ptr [esi + 0x3c]
        R.edi = (R.m.u32(((R.esi + 0xd0) | 0) >>> 0)) | 0; // 9409d9: mov edi, dword ptr [esi + 0xd0]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 9409df: add ebp, edx
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 9409e1: mov edx, dword ptr [esi + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9409e4: add edx, ebx
        R.ebx = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 9409e6: mov ebx, dword ptr [esi + 0xd4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9409ec: xor eax, eax
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 9409ee: sar ebp, 1
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 9409f0: sar edx, 1
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 9409f2: cmp edi, ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 9409f4: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 9409f8: mov dword ptr [esp + 0x20], ebp
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 9409fc: mov dword ptr [esp + 0x30], edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 940a00: mov dword ptr [esp + 0x28], edx
        if (!R.cLE) { pc = 0x940ac8; continue; } // 940a04: jg 0x940ac8
        pc = 0x940a0a; continue;
      case 0x940a0a:
        R.ecx = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 940a0a: mov ecx, dword ptr [esi + 0xc8]
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 940a10: lea ecx, [ecx + edi*4]
        pc = 0x940a13; continue;
      case 0x940a13:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 940a13: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940a15: test eax, eax
        if (!R.zf) { pc = 0x940a23; continue; } // 940a17: jne 0x940a23
        pc = 0x940a19; continue;
      case 0x940a19:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 940a19: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 940a1a: add ecx, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 940a1d: cmp edi, ebx
        if (R.cLE) { pc = 0x940a13; continue; } // 940a1f: jle 0x940a13
        pc = 0x940a21; continue;
      case 0x940a21:
        pc = 0x940a62; continue; // 940a21: jmp 0x940a62
      case 0x940a23:
        R.ecx = ((R.edi >>> 0)) | 0; // 940a23: mov ecx, edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 940a25: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), 0x20, 32)) | 0; // 940a28: add ecx, 0x20
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 940a2b: cmp ecx, edx
        if (!R.cL) { pc = 0x940a33; continue; } // 940a2d: jge 0x940a33
        pc = 0x940a2f; continue;
      case 0x940a2f:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 940a2f: mov dword ptr [esp + 0x28], ecx
        pc = 0x940a33; continue;
      case 0x940a33:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 940a33: cmp edi, ebx
        if (!R.cLE) { pc = 0x940a50; continue; } // 940a35: jg 0x940a50
        pc = 0x940a37; continue;
      case 0x940a37:
        R.ecx = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 940a37: mov ecx, dword ptr [esi + 0xc8]
        R.ecx = (((R.ecx + R.ebx * 4) | 0)) | 0; // 940a3d: lea ecx, [ecx + ebx*4]
        pc = 0x940a40; continue;
      case 0x940a40:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 940a40: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940a42: test eax, eax
        if (!R.zf) { pc = 0x940a50; continue; } // 940a44: jne 0x940a50
        pc = 0x940a46; continue;
      case 0x940a46:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 940a46: dec ebx
        R.ecx = (R.sub((R.ecx >>> 0), 0x4, 32)) | 0; // 940a47: sub ecx, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 940a4a: cmp edi, ebx
        if (R.cLE) { pc = 0x940a40; continue; } // 940a4c: jle 0x940a40
        pc = 0x940a4e; continue;
      case 0x940a4e:
        pc = 0x940a62; continue; // 940a4e: jmp 0x940a62
      case 0x940a50:
        R.ecx = ((R.ebx >>> 0)) | 0; // 940a50: mov ecx, ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 940a52: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), 0x20, 32)) | 0; // 940a55: add ecx, 0x20
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 940a58: cmp ecx, edx
        if (R.cLE) { pc = 0x940a62; continue; } // 940a5a: jle 0x940a62
        pc = 0x940a5c; continue;
      case 0x940a5c:
        R.edx = ((R.ecx >>> 0)) | 0; // 940a5c: mov edx, ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 940a5e: mov dword ptr [esp + 0x30], edx
        pc = 0x940a62; continue;
      case 0x940a62:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 940a62: cmp edi, ebx
        if (!R.cLE) { pc = 0x940ac8; continue; } // 940a64: jg 0x940ac8
        pc = 0x940a66; continue;
      case 0x940a66:
        R.ecx = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 940a66: mov ecx, dword ptr [esi + 0xc8]
        R.ebp = ((R.ebx >>> 0)) | 0; // 940a6c: mov ebp, ebx
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 940a6e: sub ebp, edi
        R.eax = (((R.ecx + R.edi * 4) | 0)) | 0; // 940a70: lea eax, [ecx + edi*4]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 940a73: inc ebp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 940a74: mov dword ptr [esp + 0x2c], eax
        pc = 0x940a78; continue;
      case 0x940a78:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 940a78: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 940a7c: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940a7e: test eax, eax
        if (R.zf) { pc = 0x940ab6; continue; } // 940a80: je 0x940ab6
        pc = 0x940a82; continue;
      case 0x940a82:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 940a82: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940a84: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 940a88: sar ecx, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 940a8a: cmp ecx, edx
        if (!R.cL) { pc = 0x940a92; continue; } // 940a8c: jge 0x940a92
        pc = 0x940a8e; continue;
      case 0x940a8e:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 940a8e: mov dword ptr [esp + 0x20], ecx
        pc = 0x940a92; continue;
      case 0x940a92:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 940a92: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940a95: test ecx, ecx
        if (R.zf) { pc = 0x940aa2; continue; } // 940a97: je 0x940aa2
        pc = 0x940a99; continue;
      case 0x940a99:
        R.eax = ((R.ecx >>> 0)) | 0; // 940a99: mov eax, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 940a9b: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940a9e: test ecx, ecx
        if (!R.zf) { pc = 0x940a99; continue; } // 940aa0: jne 0x940a99
        pc = 0x940aa2; continue;
      case 0x940aa2:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 940aa2: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940aa4: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 940aa8: sar ecx, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 940aaa: cmp ecx, edx
        if (R.cLE) { pc = 0x940ab2; continue; } // 940aac: jle 0x940ab2
        pc = 0x940aae; continue;
      case 0x940aae:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 940aae: mov dword ptr [esp + 0x24], ecx
        pc = 0x940ab2; continue;
      case 0x940ab2:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 940ab2: mov edx, dword ptr [esp + 0x30]
        pc = 0x940ab6; continue;
      case 0x940ab6:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 940ab6: mov ecx, dword ptr [esp + 0x2c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 940aba: add ecx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 940abd: dec ebp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 940abe: mov dword ptr [esp + 0x2c], ecx
        if (!R.zf) { pc = 0x940a78; continue; } // 940ac2: jne 0x940a78
        pc = 0x940ac4; continue;
      case 0x940ac4:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940ac4: mov ebp, dword ptr [esp + 0x24]
        pc = 0x940ac8; continue;
      case 0x940ac8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2203) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940ac8: mov cl, byte ptr [esi + 0x2203]
        R.m.w32(((R.esi + 0xd0) | 0) >>> 0, (R.edi >>> 0)); // 940ace: mov dword ptr [esi + 0xd0], edi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 940ad4: test cl, cl
        R.m.w32(((R.esi + 0xd4) | 0) >>> 0, (R.ebx >>> 0)); // 940ad6: mov dword ptr [esi + 0xd4], ebx
        if (R.zf) { pc = 0x940ba5; continue; } // 940adc: je 0x940ba5
        pc = 0x940ae2; continue;
      case 0x940ae2:
        R.edi = (R.m.u32(((R.esi + 0x160) | 0) >>> 0)) | 0; // 940ae2: mov edi, dword ptr [esi + 0x160]
        R.ecx = (R.m.u32(((R.esi + 0x164) | 0) >>> 0)) | 0; // 940ae8: mov ecx, dword ptr [esi + 0x164]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 940aee: cmp edi, ecx
        if (!R.cLE) { pc = 0x940b0b; continue; } // 940af0: jg 0x940b0b
        pc = 0x940af2; continue;
      case 0x940af2:
        R.eax = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 940af2: mov eax, dword ptr [esi + 0x158]
        R.ebx = (((R.eax + R.edi * 4) | 0)) | 0; // 940af8: lea ebx, [eax + edi*4]
        pc = 0x940afb; continue;
      case 0x940afb:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 940afb: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940afd: test eax, eax
        if (!R.zf) { pc = 0x940b0f; continue; } // 940aff: jne 0x940b0f
        pc = 0x940b01; continue;
      case 0x940b01:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 940b01: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 940b02: add ebx, 4
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 940b05: cmp edi, ecx
        if (R.cLE) { pc = 0x940afb; continue; } // 940b07: jle 0x940afb
        pc = 0x940b09; continue;
      case 0x940b09:
        pc = 0x940b55; continue; // 940b09: jmp 0x940b55
      case 0x940b0b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940b0b: test eax, eax
        if (R.zf) { pc = 0x940b27; continue; } // 940b0d: je 0x940b27
        pc = 0x940b0f; continue;
      case 0x940b0f:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940b0f: mov ebp, dword ptr [esp + 0x20]
        R.ebx = ((R.edi >>> 0)) | 0; // 940b13: mov ebx, edi
        R.ebx = (R.shl((R.ebx >>> 0), 0x6, 32)) | 0; // 940b15: shl ebx, 6
        R.ebx = (R.add((R.ebx >>> 0), 0x20, 32)) | 0; // 940b18: add ebx, 0x20
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 940b1b: cmp ebx, ebp
        if (!R.cL) { pc = 0x940b23; continue; } // 940b1d: jge 0x940b23
        pc = 0x940b1f; continue;
      case 0x940b1f:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 940b1f: mov dword ptr [esp + 0x20], ebx
        pc = 0x940b23; continue;
      case 0x940b23:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940b23: mov ebp, dword ptr [esp + 0x24]
        pc = 0x940b27; continue;
      case 0x940b27:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 940b27: cmp edi, ecx
        if (!R.cLE) { pc = 0x940b43; continue; } // 940b29: jg 0x940b43
        pc = 0x940b2b; continue;
      case 0x940b2b:
        R.eax = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 940b2b: mov eax, dword ptr [esi + 0x158]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 940b31: lea eax, [eax + ecx*4]
        pc = 0x940b34; continue;
      case 0x940b34:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 940b34: cmp dword ptr [eax], 0
        if (!R.zf) { pc = 0x940b47; continue; } // 940b37: jne 0x940b47
        pc = 0x940b39; continue;
      case 0x940b39:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 940b39: dec ecx
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 940b3a: sub eax, 4
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 940b3d: cmp edi, ecx
        if (R.cLE) { pc = 0x940b34; continue; } // 940b3f: jle 0x940b34
        pc = 0x940b41; continue;
      case 0x940b41:
        pc = 0x940b55; continue; // 940b41: jmp 0x940b55
      case 0x940b43:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940b43: test eax, eax
        if (R.zf) { pc = 0x940b55; continue; } // 940b45: je 0x940b55
        pc = 0x940b47; continue;
      case 0x940b47:
        R.eax = ((R.ecx >>> 0)) | 0; // 940b47: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 940b49: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 940b4c: add eax, 0x20
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 940b4f: cmp eax, ebp
        if (R.cLE) { pc = 0x940b55; continue; } // 940b51: jle 0x940b55
        pc = 0x940b53; continue;
      case 0x940b53:
        R.ebp = ((R.eax >>> 0)) | 0; // 940b53: mov ebp, eax
        pc = 0x940b55; continue;
      case 0x940b55:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 940b55: cmp edi, ecx
        R.m.w32(((R.esi + 0x160) | 0) >>> 0, (R.edi >>> 0)); // 940b57: mov dword ptr [esi + 0x160], edi
        R.m.w32(((R.esi + 0x164) | 0) >>> 0, (R.ecx >>> 0)); // 940b5d: mov dword ptr [esi + 0x164], ecx
        if (!R.cLE) { pc = 0x940ba5; continue; } // 940b63: jg 0x940ba5
        pc = 0x940b65; continue;
      case 0x940b65:
        R.eax = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 940b65: mov eax, dword ptr [esi + 0x158]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 940b6b: sub ecx, edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 940b6d: inc ecx
        R.ebx = (((R.eax + R.edi * 4) | 0)) | 0; // 940b6e: lea ebx, [eax + edi*4]
        pc = 0x940b71; continue;
      case 0x940b71:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 940b71: mov edi, dword ptr [ebx]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 940b73: test edi, edi
        if (R.zf) { pc = 0x940b9f; continue; } // 940b75: je 0x940b9f
        pc = 0x940b77; continue;
      case 0x940b77:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 940b77: mov eax, dword ptr [edi]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 940b79: sar eax, 1
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 940b7b: cmp eax, dword ptr [esp + 0x28]
        if (!R.cL) { pc = 0x940b85; continue; } // 940b7f: jge 0x940b85
        pc = 0x940b81; continue;
      case 0x940b81:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 940b81: mov dword ptr [esp + 0x28], eax
        pc = 0x940b85; continue;
      case 0x940b85:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 940b85: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940b88: test eax, eax
        if (R.zf) { pc = 0x940b95; continue; } // 940b8a: je 0x940b95
        pc = 0x940b8c; continue;
      case 0x940b8c:
        R.edi = ((R.eax >>> 0)) | 0; // 940b8c: mov edi, eax
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 940b8e: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940b91: test eax, eax
        if (!R.zf) { pc = 0x940b8c; continue; } // 940b93: jne 0x940b8c
        pc = 0x940b95; continue;
      case 0x940b95:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 940b95: mov edi, dword ptr [edi]
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 940b97: sar edi, 1
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 940b99: cmp edi, edx
        if (R.cLE) { pc = 0x940b9f; continue; } // 940b9b: jle 0x940b9f
        pc = 0x940b9d; continue;
      case 0x940b9d:
        R.edx = ((R.edi >>> 0)) | 0; // 940b9d: mov edx, edi
        pc = 0x940b9f; continue;
      case 0x940b9f:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 940b9f: add ebx, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 940ba2: dec ecx
        if (!R.zf) { pc = 0x940b71; continue; } // 940ba3: jne 0x940b71
        pc = 0x940ba5; continue;
      case 0x940ba5:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940ba5: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940ba9: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 940bad: mov dword ptr [esi + 0x24], ecx
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 940bb0: mov dword ptr [esi + 0x28], ebp
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 940bb3: mov dword ptr [esi + 0x2c], eax
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 940bb6: mov dword ptr [esi + 0x30], edx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0x1); // 940bb9: mov dword ptr [esi + 0x20], 1
        pc = 0x940bc0; continue;
      case 0x940bc0:
        R.ebx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 940bc0: mov ebx, dword ptr [esi + 0x24]
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 940bc3: mov eax, dword ptr [esi + 0x28]
        R.edi = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 940bc6: mov edi, dword ptr [esi + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 940bc9: mov ecx, dword ptr [esi + 0x30]
        R.ebp = (((R.eax + R.ebx) | 0)) | 0; // 940bcc: lea ebp, [eax + ebx]
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 940bcf: add eax, 0x40
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 940bd2: sar ebp, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebp >>> 0)); // 940bd4: mov dword ptr [esp + 0x48], ebp
        R.ebp = (((R.ecx + R.edi) | 0)) | 0; // 940bd8: lea ebp, [ecx + edi]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 940bdb: mov dword ptr [esi + 0x14], ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x40, 32)) | 0; // 940bde: add ecx, 0x40
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 940be1: sar eax, 6
        R.ebx = (R.sar((R.ebx >>> 0), 0x6, 32)) | 0; // 940be4: sar ebx, 6
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 940be7: sar ebp, 1
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 940be9: mov dword ptr [esi + 4], eax
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 940bec: mov dword ptr [esi + 0x10], ecx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 940bef: sub eax, ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 940bf1: mov dword ptr [esp + 0x38], ebp
        R.ecx = (R.sar((R.ecx >>> 0), 0x6, 32)) | 0; // 940bf5: sar ecx, 6
        R.edi = (R.sar((R.edi >>> 0), 0x6, 32)) | 0; // 940bf8: sar edi, 6
        R.ebp = ((R.eax >>> 0)) | 0; // 940bfb: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940bfd: mov al, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 940c01: mov dword ptr [esp + 0x44], ecx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 940c05: mov dword ptr [esi + 0xc], ecx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 940c08: sub ecx, edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 940c0a: mov dword ptr [esp + 0x30], ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 940c0e: test al, al
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 940c10: mov dword ptr [esi], ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 940c12: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 940c16: mov dword ptr [esi + 8], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 940c19: mov dword ptr [esp + 0x24], ecx
        if (!R.zf) { pc = 0x940c2d; continue; } // 940c1d: jne 0x940c2d
        pc = 0x940c1f; continue;
      case 0x940c1f:
        R.eax = (((R.ebp + 0x7) | 0)) | 0; // 940c1f: lea eax, [ebp + 7]
        R.edx = R.eax < 0 ? -1 : 0; // 940c22: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 940c23: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 940c26: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 940c28: sar eax, 3
        pc = 0x940c2f; continue; // 940c2b: jmp 0x940c2f
      case 0x940c2d:
        R.eax = ((R.ebp >>> 0)) | 0; // 940c2d: mov eax, ebp
        pc = 0x940c2f; continue;
      case 0x940c2f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940c2f: mov dl, byte ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 940c33: mov dword ptr [esp + 0x18], eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 940c37: test dl, dl
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 940c39: mov dword ptr [esi + 0x18], eax
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0x0); // 940c3c: mov dword ptr [esi + 0x1c], 0
        if (!R.zf) { pc = 0x941475; continue; } // 940c43: jne 0x941475
        pc = 0x940c49; continue;
      case 0x940c49:
        R.ebp = ((R.eax >>> 0)) | 0; // 940c49: mov ebp, eax
        R.push(0x5); // 940c4b: push 5
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 940c4d: imul ebp, ecx
        R.ecx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 940c50: mov ecx, dword ptr [esi + 0x2222]
        R.push((R.ebp >>> 0)); // 940c56: push ebp
        R.push((R.ecx >>> 0)); // 940c57: push ecx
        R.call(0x944250, { n: 3, thisEcx: false, calleeClean: false }); // 940c58: call 0x944250
        R.edx = ((R.ebp >>> 0)) | 0; // 940c5d: mov edx, ebp
        R.edi = ((R.eax >>> 0)) | 0; // 940c5f: mov edi, eax
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 940c61: sar edx, 2
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 940c64: add esp, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 940c67: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 940c69: test edx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 940c6b: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 940c6f: mov dword ptr [esi + 0x1c], edi
        if (R.cLE) { pc = 0x940c7e; continue; } // 940c72: jle 0x940c7e
        pc = 0x940c74; continue;
      case 0x940c74:
        R.ecx = ((R.edx >>> 0)) | 0; // 940c74: mov ecx, edx
        R.str('rep stosd'); // 940c76: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940c78: mov edi, dword ptr [esp + 0x14]
        R.eax = ((R.edx >>> 0)) | 0; // 940c7c: mov eax, edx
        pc = 0x940c7e; continue;
      case 0x940c7e:
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 940c7e: shl eax, 2
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 940c81: cmp eax, ebp
        if (!R.cL) { pc = 0x940c9b; continue; } // 940c83: jge 0x940c9b
        pc = 0x940c85; continue;
      case 0x940c85:
        R.ecx = ((R.ebp >>> 0)) | 0; // 940c85: mov ecx, ebp
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 940c87: add edi, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 940c89: sub ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 940c8b: xor eax, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 940c8d: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 940c8f: shr ecx, 2
        R.str('rep stosd'); // 940c92: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 940c94: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 940c96: and ecx, 3
        R.str('rep stosb'); // 940c99: rep stosb byte ptr es:[edi], al
        pc = 0x940c9b; continue;
      case 0x940c9b:
        R.eax = (R.m.u32(((R.esi + 0xd0) | 0) >>> 0)) | 0; // 940c9b: mov eax, dword ptr [esi + 0xd0]
        R.ecx = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 940ca1: mov ecx, dword ptr [esi + 0xd4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940ca7: cmp eax, ecx
        if (!R.cLE) { pc = 0x940cba; continue; } // 940ca9: jg 0x940cba
        pc = 0x940cab; continue;
      case 0x940cab:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 940cab: mov edx, dword ptr [esp + 0x44]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 940caf: cmp ecx, edx
        if (R.cL) { pc = 0x940cba; continue; } // 940cb1: jl 0x940cba
        pc = 0x940cb3; continue;
      case 0x940cb3:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 940cb3: dec edx
        R.m.w32(((R.esi + 0xd4) | 0) >>> 0, (R.edx >>> 0)); // 940cb4: mov dword ptr [esi + 0xd4], edx
        pc = 0x940cba; continue;
      case 0x940cba:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940cba: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 940cbe: test cl, cl
        if (R.cBE) { pc = 0x94107f; continue; } // 940cc0: jbe 0x94107f
        pc = 0x940cc6; continue;
      case 0x940cc6:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940cc6: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940cca: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 940cce: mov dword ptr [esp + 0x5c], eax
        R.ebp = (((R.ecx + -0x1) | 0)) | 0; // 940cd2: lea ebp, [ecx - 1]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940cd5: mov ecx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 940cd9: mov dword ptr [esp + 0x40], ebp
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 940cdd: sub ebp, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 940cdf: add ebp, ecx
        R.ecx = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 940ce1: mov ecx, dword ptr [esi + 0xd4]
        { const p = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 940ce7: imul ebp, dword ptr [esp + 0x18]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 940cec: sub ebp, ebx
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 940cee: add ebp, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940cf0: cmp eax, ecx
        if (!R.cLE) { pc = 0x940df2; continue; } // 940cf2: jg 0x940df2
        pc = 0x940cf8; continue;
      case 0x940cf8:
        R.edx = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 940cf8: mov edx, dword ptr [esi + 0xc8]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 940cfe: mov ecx, dword ptr [edx + eax*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940d01: test ecx, ecx
        if (R.zf) { pc = 0x940dd9; continue; } // 940d03: je 0x940dd9
        pc = 0x940d09; continue;
      case 0x940d09:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 940d09: mov eax, dword ptr [ecx + 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 940d0c: xor ebx, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 940d0e: mov dword ptr [esp + 0x28], eax
        pc = 0x940d12; continue;
      case 0x940d12:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 940d12: mov edx, dword ptr [ecx]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 940d14: mov esi, dword ptr [eax]
        R.ecx = ((R.esi >>> 0)) | 0; // 940d16: mov ecx, esi
        R.edi = ((R.edx >>> 0)) | 0; // 940d18: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1, 32)) | 0; // 940d1a: and ecx, 1
        R.edi = (R.logic((R.edi >>> 0) & 0x1, 32)) | 0; // 940d1d: and edi, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 940d20: add ecx, edi
        R.ebx = (((R.ebx + R.ecx * 2 + -0x2) | 0)) | 0; // 940d22: lea ebx, [ebx + ecx*2 - 2]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 940d26: test ebx, ebx
        if (R.zf) { pc = 0x940d40; continue; } // 940d28: je 0x940d40
        pc = 0x940d2a; continue;
      case 0x940d2a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 940d2a: mov eax, dword ptr [eax + 4]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 940d2d: mov esi, dword ptr [eax]
        R.ecx = ((R.esi >>> 0)) | 0; // 940d2f: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1, 32)) | 0; // 940d31: and ecx, 1
        R.ebx = (((R.ebx + R.ecx * 2 + -0x1) | 0)) | 0; // 940d34: lea ebx, [ebx + ecx*2 - 1]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 940d38: test ebx, ebx
        if (!R.zf) { pc = 0x940d2a; continue; } // 940d3a: jne 0x940d2a
        pc = 0x940d3c; continue;
      case 0x940d3c:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 940d3c: mov dword ptr [esp + 0x28], eax
        pc = 0x940d40; continue;
      case 0x940d40:
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 940d40: sar edx, 1
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 940d42: sar esi, 1
        R.eax = ((R.edx >>> 0)) | 0; // 940d44: mov eax, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 940d46: mov dword ptr [esp + 0x3c], esi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 940d4a: sar edx, 6
        R.esi = (R.sar((R.esi >>> 0), 0x6, 32)) | 0; // 940d4d: sar esi, 6
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 940d50: cmp edx, esi
        if (!R.zf) { pc = 0x940d70; continue; } // 940d52: jne 0x940d70
        pc = 0x940d54; continue;
      case 0x940d54:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940d54: and al, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7f) & 0xff) << 0)) | 0; // 940d56: mov cl, 0x7f
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 940d58: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 940d5a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940d5c: mov al, byte ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940d60: and al, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940d62: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940d64: mov al, byte ptr [edx + ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 940d67: shl cl, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940d69: add al, cl
        R.m.w8(((R.edx + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 940d6b: mov byte ptr [edx + ebp], al
        pc = 0x940db7; continue; // 940d6e: jmp 0x940db7
      case 0x940d70:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940d70: and al, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7e) & 0xff) << 0)) | 0; // 940d72: mov cl, 0x7e
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 940d74: shl al, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940d76: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940d78: mov al, byte ptr [edx + ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940d7b: add al, cl
        R.m.w8(((R.edx + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 940d7d: mov byte ptr [edx + ebp], al
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 940d80: inc edx
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 940d81: cmp edx, esi
        if (!R.cL) { pc = 0x940dac; continue; } // 940d83: jge 0x940dac
        pc = 0x940d85; continue;
      case 0x940d85:
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 940d85: lea eax, [edx + ebp]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 940d88: test al, 1
        if (R.zf) { pc = 0x940d90; continue; } // 940d8a: je 0x940d90
        pc = 0x940d8c; continue;
      case 0x940d8c:
        R.m.w8(((R.eax) | 0) >>> 0, 0x7e); // 940d8c: mov byte ptr [eax], 0x7e
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 940d8f: inc edx
        pc = 0x940d90; continue;
      case 0x940d90:
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 940d90: cmp edx, esi
        if (!R.cL) { pc = 0x940dac; continue; } // 940d92: jge 0x940dac
        pc = 0x940d94; continue;
      case 0x940d94:
        R.ecx = ((R.esi >>> 0)) | 0; // 940d94: mov ecx, esi
        R.edi = (((R.edx + R.ebp) | 0)) | 0; // 940d96: lea edi, [edx + ebp]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 940d99: sub ecx, edx
        R.eax = (0x7e7e7e7e) | 0; // 940d9b: mov eax, 0x7e7e7e7e
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 940da0: inc ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 940da1: shr ecx, 1
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 940da3: shr ecx, 1
        R.str('rep stosd'); // 940da5: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 940da7: adc ecx, ecx
        R.str('rep stosw'); // 940da9: rep stosw word ptr es:[edi], ax
        pc = 0x940dac; continue;
      case 0x940dac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940dac: mov al, byte ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940db0: and al, 0x3f
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 940db2: shl al, 1
        R.m.w8(((R.esi + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 940db4: mov byte ptr [esi + ebp], al
        pc = 0x940db7; continue;
      case 0x940db7:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940db7: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 940dbb: mov ecx, dword ptr [edx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940dbe: test ecx, ecx
        if (R.zf) { pc = 0x940dd1; continue; } // 940dc0: je 0x940dd1
        pc = 0x940dc2; continue;
      case 0x940dc2:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 940dc2: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940dc5: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 940dc7: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x940d12; continue; } // 940dcb: jne 0x940d12
        pc = 0x940dd1; continue;
      case 0x940dd1:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 940dd1: mov esi, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 940dd5: mov eax, dword ptr [esp + 0x5c]
        pc = 0x940dd9; continue;
      case 0x940dd9:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 940dd9: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 940ddd: mov ecx, dword ptr [esi + 0xd4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 940de3: inc eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 940de4: sub ebp, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940de6: cmp eax, ecx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 940de8: mov dword ptr [esp + 0x5c], eax
        if (R.cLE) { pc = 0x940cf8; continue; } // 940dec: jle 0x940cf8
        pc = 0x940df2; continue;
      case 0x940df2:
        R.eax = (R.m.u32(((R.esi + 0x160) | 0) >>> 0)) | 0; // 940df2: mov eax, dword ptr [esi + 0x160]
        R.ecx = (R.m.u32(((R.esi + 0x164) | 0) >>> 0)) | 0; // 940df8: mov ecx, dword ptr [esi + 0x164]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940dfe: cmp eax, ecx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 940e00: mov dword ptr [esp + 0x5c], eax
        if (!R.cLE) { pc = 0x941475; continue; } // 940e04: jg 0x941475
        pc = 0x940e0a; continue;
      case 0x940e0a:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 940e0a: mov esi, dword ptr [esp + 0x54]
        pc = 0x940e0e; continue;
      case 0x940e0e:
        R.esi = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 940e0e: mov esi, dword ptr [esi + 0x158]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 940e14: xor ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940e16: xor dl, dl
        R.eax = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 940e18: mov eax, dword ptr [esi + eax*4]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 940e1b: mov byte ptr [esp + 0x24], dl
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940e1f: cmp eax, ecx
        if (R.zf) { pc = 0x94105c; continue; } // 940e21: je 0x94105c
        pc = 0x940e27; continue;
      case 0x940e27:
        R.esi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 940e27: mov esi, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 940e2a: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 940e2e: mov dword ptr [esp + 0x2c], esi
        pc = 0x940e32; continue;
      case 0x940e32:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 940e32: mov esi, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 940e36: mov edi, dword ptr [eax]
        R.ebx = ((R.edi >>> 0)) | 0; // 940e38: mov ebx, edi
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 940e3a: mov ebp, dword ptr [esi]
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1, 32)) | 0; // 940e3c: and ebx, 1
        R.eax = ((R.ebp >>> 0)) | 0; // 940e3f: mov eax, ebp
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 940e41: and eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 940e44: add eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 940e46: mov ebx, dword ptr [esp + 0x1c]
        R.eax = (((R.ebx + R.eax * 2 + -0x2) | 0)) | 0; // 940e4a: lea eax, [ebx + eax*2 - 2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940e4e: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 940e50: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x940e70; continue; } // 940e54: je 0x940e70
        pc = 0x940e56; continue;
      case 0x940e56:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 940e56: mov esi, dword ptr [esi + 4]
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 940e59: mov ebp, dword ptr [esi]
        R.ebx = ((R.ebp >>> 0)) | 0; // 940e5b: mov ebx, ebp
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1, 32)) | 0; // 940e5d: and ebx, 1
        R.eax = (((R.eax + R.ebx * 2 + -0x1) | 0)) | 0; // 940e60: lea eax, [eax + ebx*2 - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940e64: test eax, eax
        if (!R.zf) { pc = 0x940e56; continue; } // 940e66: jne 0x940e56
        pc = 0x940e68; continue;
      case 0x940e68:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 940e68: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 940e6c: mov dword ptr [esp + 0x2c], esi
        pc = 0x940e70; continue;
      case 0x940e70:
        R.esi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 940e70: mov esi, dword ptr [esp + 0x5c]
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x30) | 0) >>> 0), 32)) | 0; // 940e74: sub esi, dword ptr [esp + 0x30]
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 940e78: sar edi, 1
        R.eax = ((R.edi >>> 0)) | 0; // 940e7a: mov eax, edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 940e7c: mov dword ptr [esp + 0x44], esi
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 940e80: mov esi, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 940e84: mov dword ptr [esp + 0x48], eax
        R.edi = (R.sar((R.edi >>> 0), 0x6, 32)) | 0; // 940e88: sar edi, 6
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 940e8b: mov dword ptr [esp + 0x4c], edi
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 940e8f: sub esi, edi
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940e91: mov edi, dword ptr [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 940e95: add esi, edi
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 940e97: mov edi, dword ptr [esp + 0x44]
        { const p = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 940e9b: imul esi, dword ptr [esp + 0x18]
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 940ea0: sar ebp, 1
        R.ebx = ((R.ebp >>> 0)) | 0; // 940ea2: mov ebx, ebp
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 940ea4: add esi, edi
        R.ebp = (R.sar((R.ebp >>> 0), 0x6, 32)) | 0; // 940ea6: sar ebp, 6
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940ea9: test ecx, ecx
        if (R.zf) { pc = 0x940f39; continue; } // 940eab: je 0x940f39
        pc = 0x940eb1; continue;
      case 0x940eb1:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940eb1: mov edi, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 940eb5: add edi, esi
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 940eb7: cmp ecx, edi
        if (R.zf) { pc = 0x940f39; continue; } // 940eb9: je 0x940f39
        pc = 0x940ebb; continue;
      case 0x940ebb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940ebb: mov dl, byte ptr [ecx]
        R.eax = (0x3f) | 0; // 940ebd: mov eax, 0x3f
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 940ec2: mov byte ptr [esp + 0x28], dl
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940ec6: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 940eca: and edx, 0xff
        R.edi = (0x3f) | 0; // 940ed0: mov edi, 0x3f
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 940ed5: sub eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 940ed7: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940edb: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 940edf: and eax, 0xff
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 940ee4: mov dword ptr [esp + 0x3c], eax
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 940ee8: sub edi, eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 940eea: mov eax, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 940eee: mov dword ptr [esp + 0x38], edi
        R.edi = ((R.eax >>> 0)) | 0; // 940ef2: mov edi, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 940ef4: imul edi, eax
        R.eax = (0xf82) | 0; // 940ef7: mov eax, 0xf82
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 940efc: sub eax, edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 940efe: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 940f02: mov eax, dword ptr [esp + 0x38]
        R.edi = ((R.eax >>> 0)) | 0; // 940f06: mov edi, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 940f08: imul edi, eax
        R.eax = ((R.edi >>> 0)) | 0; // 940f0b: mov eax, edi
        R.edi = (0xf82) | 0; // 940f0d: mov edi, 0xf82
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 940f12: sub edi, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 940f14: mov eax, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 940f18: mov dword ptr [esp + 0x38], edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 940f1c: imul eax, edi
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 940f1f: mov edi, dword ptr [esp + 0x34]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 940f23: imul edx, edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 940f26: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 940f28: mov edx, dword ptr [esp + 0x38]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 940f2c: add edi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 940f2e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 940f2f: idiv edi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940f31: xor dl, dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 940f33: mov byte ptr [ecx], al
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 940f35: mov eax, dword ptr [esp + 0x48]
        pc = 0x940f39; continue;
      case 0x940f39:
        R.sub(R.m.u32(((R.esp + 0x4c) | 0) >>> 0), (R.ebp >>> 0), 32); // 940f39: cmp dword ptr [esp + 0x4c], ebp
        if (!R.zf) { pc = 0x940f5e; continue; } // 940f3d: jne 0x940f5e
        pc = 0x940f3f; continue;
      case 0x940f3f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940f3f: and al, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7f) & 0xff) << 0)) | 0; // 940f41: mov cl, 0x7f
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 940f43: imul cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940f45: and bl, 0x3f
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940f48: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 940f4a: shl al, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940f4c: add dl, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940f4e: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 940f52: mov byte ptr [esp + 0x24], dl
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 940f56: lea ecx, [esi + eax]
        pc = 0x940ff0; continue; // 940f59: jmp 0x940ff0
      case 0x940f5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940f5e: and al, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7e) & 0xff) << 0)) | 0; // 940f60: mov cl, 0x7e
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 940f62: shl al, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940f64: sub cl, al
        R.edi = (0x3f) | 0; // 940f66: mov edi, 0x3f
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 940f6b: add dl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 940f6d: and bl, 0x3f
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 940f70: mov byte ptr [esp + 0x24], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940f74: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940f78: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 940f7c: mov al, byte ptr [esi + edx]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 940f7f: and ecx, 0xff
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 940f85: mov byte ptr [esp + 0x28], al
        R.edx = (0x3f) | 0; // 940f89: mov edx, 0x3f
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940f8e: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 940f92: sub edx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 940f94: and eax, 0xff
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 940f99: mov dword ptr [esp + 0x3c], eax
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 940f9d: sub edi, eax
        R.eax = ((R.edx >>> 0)) | 0; // 940f9f: mov eax, edx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 940fa1: imul eax, edx
        R.edx = (0xf82) | 0; // 940fa4: mov edx, 0xf82
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 940fa9: sub edx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 940fab: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 940fad: imul eax, edi
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 940fb0: imul ecx, edx
        R.edi = (0xf82) | 0; // 940fb3: mov edi, 0xf82
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 940fb8: sub edi, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 940fba: mov eax, dword ptr [esp + 0x3c]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 940fbe: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 940fc1: add eax, ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 940fc3: add edi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 940fc5: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 940fc6: idiv edi
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 940fc8: mov ecx, dword ptr [esp + 0x40]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940fcc: mov edi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shl(((R.ebx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 940fd0: shl bl, 1
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 940fd2: mov dl, bl
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940fd4: mov ebx, dword ptr [esp + 0x20]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 940fd8: sub ecx, ebp
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 940fda: mov byte ptr [esp + 0x24], dl
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 940fde: add ecx, ebx
        { const p = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 940fe0: imul ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.esi + R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 940fe5: mov byte ptr [esi + edi], al
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 940fe8: mov esi, dword ptr [esp + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 940fec: add ecx, esi
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 940fee: add ecx, edi
        pc = 0x940ff0; continue;
      case 0x940ff0:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 940ff0: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 940ff4: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 940ff7: test eax, eax
        if (R.zf) { pc = 0x94100a; continue; } // 940ff9: je 0x94100a
        pc = 0x940ffb; continue;
      case 0x940ffb:
        R.esi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 940ffb: mov esi, dword ptr [eax + 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 940ffe: test esi, esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 941000: mov dword ptr [esp + 0x2c], esi
        if (!R.zf) { pc = 0x940e32; continue; } // 941004: jne 0x940e32
        pc = 0x94100a; continue;
      case 0x94100a:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 94100a: test ecx, ecx
        if (R.zf) { pc = 0x94105c; continue; } // 94100c: je 0x94105c
        pc = 0x94100e; continue;
      case 0x94100e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94100e: mov dl, byte ptr [ecx]
        R.esi = (0x3f) | 0; // 941010: mov esi, 0x3f
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 941015: mov byte ptr [esp + 0x28], dl
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 941019: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 94101d: and edx, 0xff
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 941023: mov eax, dword ptr [esp + 0x28]
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 941027: sub esi, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 941029: and eax, 0xff
        R.ebx = ((R.esi >>> 0)) | 0; // 94102e: mov ebx, esi
        R.edi = (0x3f) | 0; // 941030: mov edi, 0x3f
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 941035: imul ebx, esi
        R.esi = (0xf82) | 0; // 941038: mov esi, 0xf82
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 94103d: sub edi, eax
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 94103f: sub esi, ebx
        R.ebx = ((R.edi >>> 0)) | 0; // 941041: mov ebx, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 941043: imul ebx, edi
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 941046: imul edx, esi
        R.edi = (0xf82) | 0; // 941049: mov edi, 0xf82
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 94104e: sub edi, ebx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 941050: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 941053: add eax, edx
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 941055: add edi, esi
        R.edx = R.eax < 0 ? -1 : 0; // 941057: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 941058: idiv edi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94105a: mov byte ptr [ecx], al
        pc = 0x94105c; continue;
      case 0x94105c:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 94105c: mov esi, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 941060: mov eax, dword ptr [esp + 0x5c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 941064: inc eax
        R.ecx = (R.m.u32(((R.esi + 0x164) | 0) >>> 0)) | 0; // 941065: mov ecx, dword ptr [esi + 0x164]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 94106b: mov dword ptr [esp + 0x5c], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94106f: cmp eax, ecx
        if (R.cLE) { pc = 0x940e0e; continue; } // 941071: jle 0x940e0e
        pc = 0x941077; continue;
      case 0x941077:
        R.edi = (R.pop()) | 0; // 941077: pop edi
        R.esi = (R.pop()) | 0; // 941078: pop esi
        R.ebp = (R.pop()) | 0; // 941079: pop ebp
        R.ebx = (R.pop()) | 0; // 94107a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 94107b: add esp, 0x40
        return R.ret(0); // 94107e: ret 
      case 0x94107f:
        R.ecx = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 94107f: mov ecx, dword ptr [esi + 0xd4]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 941085: mov edx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 941089: mov edi, dword ptr [esp + 0x20]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 94108d: sub edx, ecx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 94108f: mov dword ptr [esp + 0x5c], ecx
        R.ebp = (((R.edx + R.edi + -0x1) | 0)) | 0; // 941093: lea ebp, [edx + edi - 1]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 941097: mov edx, dword ptr [esp + 0x18]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 94109b: imul ebp, edx
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94109e: mov edi, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 9410a2: add ebp, edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9410a4: cmp ecx, eax
        if (R.cL) { pc = 0x9411e1; continue; } // 9410a6: jl 0x9411e1
        pc = 0x9410ac; continue;
      case 0x9410ac:
        R.eax = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 9410ac: mov eax, dword ptr [esi + 0xc8]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 9410b2: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9410b5: test eax, eax
        if (R.zf) { pc = 0x9411cc; continue; } // 9410b7: je 0x9411cc
        pc = 0x9410bd; continue;
      case 0x9410bd:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9410bd: mov ecx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 9410c0: mov dword ptr [esp + 0x1c], 0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 9410c8: mov dword ptr [esp + 0x2c], ecx
        pc = 0x9410cc; continue;
      case 0x9410cc:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9410cc: mov esi, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9410d0: mov ecx, dword ptr [eax]
        R.edi = ((R.ecx >>> 0)) | 0; // 9410d2: mov edi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9410d4: mov eax, dword ptr [esi]
        R.edi = (R.logic((R.edi >>> 0) & 0x1, 32)) | 0; // 9410d6: and edi, 1
        R.edx = ((R.eax >>> 0)) | 0; // 9410d9: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 9410db: and edx, 1
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 9410de: add edx, edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9410e0: mov edi, dword ptr [esp + 0x1c]
        R.edx = (((R.edi + R.edx * 2 + -0x2) | 0)) | 0; // 9410e4: lea edx, [edi + edx*2 - 2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9410e8: test edx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 9410ea: mov dword ptr [esp + 0x1c], edx
        if (R.zf) { pc = 0x94110a; continue; } // 9410ee: je 0x94110a
        pc = 0x9410f0; continue;
      case 0x9410f0:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9410f0: mov esi, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9410f3: mov eax, dword ptr [esi]
        R.edi = ((R.eax >>> 0)) | 0; // 9410f5: mov edi, eax
        R.edi = (R.logic((R.edi >>> 0) & 0x1, 32)) | 0; // 9410f7: and edi, 1
        R.edx = (((R.edx + R.edi * 2 + -0x1) | 0)) | 0; // 9410fa: lea edx, [edx + edi*2 - 1]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9410fe: test edx, edx
        if (!R.zf) { pc = 0x9410f0; continue; } // 941100: jne 0x9410f0
        pc = 0x941102; continue;
      case 0x941102:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 941102: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 941106: mov dword ptr [esp + 0x2c], esi
        pc = 0x94110a; continue;
      case 0x94110a:
        R.ecx = (R.add((R.ecx >>> 0), 0x40, 32)) | 0; // 94110a: add ecx, 0x40
        R.edx = (((R.eax + 0x40) | 0)) | 0; // 94110d: lea edx, [eax + 0x40]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 941110: sar ecx, 7
        R.edx = (R.sar((R.edx >>> 0), 0x7, 32)) | 0; // 941113: sar edx, 7
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 941116: cmp ecx, edx
        if (!R.cL) { pc = 0x9411a2; continue; } // 941118: jge 0x9411a2
        pc = 0x94111e; continue;
      case 0x94111e:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 94111e: mov eax, dword ptr [esp + 0x30]
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 941122: or esi, 0xffffffff
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 941125: sub esi, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 941127: sub ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 941129: add edx, esi
        R.esi = ((R.ecx >>> 0)) | 0; // 94112b: mov esi, ecx
        R.ebx = ((R.edx >>> 0)) | 0; // 94112d: mov ebx, edx
        R.esi = (R.sar((R.esi >>> 0), 0x3, 32)) | 0; // 94112f: sar esi, 3
        R.ebx = (R.sar((R.ebx >>> 0), 0x3, 32)) | 0; // 941132: sar ebx, 3
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 941135: cmp esi, ebx
        if (!R.zf) { pc = 0x94115b; continue; } // 941137: jne 0x94115b
        pc = 0x941139; continue;
      case 0x941139:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 941139: and ecx, 7
        R.eax = (0xff) | 0; // 94113c: mov eax, 0xff
        R.eax = (R.sar((R.eax >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 941141: sar eax, cl
        R.ecx = ((R.edx >>> 0)) | 0; // 941143: mov ecx, edx
        R.edx = (0xff80) | 0; // 941145: mov edx, 0xff80
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 94114a: and ecx, 7
        R.edx = (R.sar((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94114d: sar edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94114f: mov cl, byte ptr [esi + ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 941152: and al, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 941154: or cl, al
        R.m.w8(((R.esi + R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 941156: mov byte ptr [esi + ebp], cl
        pc = 0x9411a2; continue; // 941159: jmp 0x9411a2
      case 0x94115b:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 94115b: and ecx, 7
        R.eax = (0xff) | 0; // 94115e: mov eax, 0xff
        R.eax = (R.sar((R.eax >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 941163: sar eax, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 941165: mov cl, byte ptr [esi + ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 941168: or cl, al
        R.m.w8(((R.esi + R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94116a: mov byte ptr [esi + ebp], cl
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 94116d: inc esi
        R.eax = (((R.esi + R.ebp) | 0)) | 0; // 94116e: lea eax, [esi + ebp]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 941171: test al, 1
        if (R.zf) { pc = 0x941179; continue; } // 941173: je 0x941179
        pc = 0x941175; continue;
      case 0x941175:
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 941175: mov byte ptr [eax], 0xff
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 941178: inc esi
        pc = 0x941179; continue;
      case 0x941179:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 941179: cmp esi, ebx
        if (!R.cL) { pc = 0x941193; continue; } // 94117b: jge 0x941193
        pc = 0x94117d; continue;
      case 0x94117d:
        R.ecx = ((R.ebx >>> 0)) | 0; // 94117d: mov ecx, ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94117f: or eax, 0xffffffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 941182: sub ecx, esi
        R.edi = (((R.esi + R.ebp) | 0)) | 0; // 941184: lea edi, [esi + ebp]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 941187: inc ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 941188: shr ecx, 1
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 94118a: shr ecx, 1
        R.str('rep stosd'); // 94118c: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 94118e: adc ecx, ecx
        R.str('rep stosw'); // 941190: rep stosw word ptr es:[edi], ax
        pc = 0x941193; continue;
      case 0x941193:
        R.ecx = ((R.edx >>> 0)) | 0; // 941193: mov ecx, edx
        R.edx = (0xff80) | 0; // 941195: mov edx, 0xff80
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 94119a: and ecx, 7
        R.edx = (R.sar((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94119d: sar edx, cl
        R.m.w8(((R.ebx + R.ebp) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 94119f: mov byte ptr [ebx + ebp], dl
        pc = 0x9411a2; continue;
      case 0x9411a2:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9411a2: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9411a6: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9411a9: test eax, eax
        if (R.zf) { pc = 0x9411bc; continue; } // 9411ab: je 0x9411bc
        pc = 0x9411ad; continue;
      case 0x9411ad:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9411ad: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9411b0: test ecx, ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 9411b2: mov dword ptr [esp + 0x2c], ecx
        if (!R.zf) { pc = 0x9410cc; continue; } // 9411b6: jne 0x9410cc
        pc = 0x9411bc; continue;
      case 0x9411bc:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 9411bc: mov esi, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 9411c0: mov ecx, dword ptr [esp + 0x5c]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9411c4: mov ebx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9411c8: mov edx, dword ptr [esp + 0x18]
        pc = 0x9411cc; continue;
      case 0x9411cc:
        R.eax = (R.m.u32(((R.esi + 0xd0) | 0) >>> 0)) | 0; // 9411cc: mov eax, dword ptr [esi + 0xd0]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9411d2: dec ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 9411d3: add ebp, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9411d5: cmp ecx, eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 9411d7: mov dword ptr [esp + 0x5c], ecx
        if (!R.cL) { pc = 0x9410ac; continue; } // 9411db: jge 0x9410ac
        pc = 0x9411e1; continue;
      case 0x9411e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2201) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9411e1: mov al, byte ptr [esi + 0x2201]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9411e7: test al, al
        if (R.zf) { pc = 0x941338; continue; } // 9411e9: je 0x941338
        pc = 0x9411ef; continue;
      case 0x9411ef:
        R.ecx = (R.m.u32(((R.esi + 0xd0) | 0) >>> 0)) | 0; // 9411ef: mov ecx, dword ptr [esi + 0xd0]
        R.eax = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 9411f5: mov eax, dword ptr [esi + 0xd4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9411fb: cmp ecx, eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 9411fd: mov dword ptr [esp + 0x44], 0
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 941205: mov dword ptr [esp + 0x5c], ecx
        if (!R.cLE) { pc = 0x941326; continue; } // 941209: jg 0x941326
        pc = 0x94120f; continue;
      case 0x94120f:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 94120f: mov eax, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 941213: mov edi, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 941217: sub eax, ecx
        R.eax = (((R.eax + R.edi + -0x1) | 0)) | 0; // 941219: lea eax, [eax + edi - 1]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 94121d: imul eax, edx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 941220: neg edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 941222: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 941226: mov dword ptr [esp + 0x40], edx
        pc = 0x94122a; continue;
      case 0x94122a:
        R.eax = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 94122a: mov eax, dword ptr [esi + 0xc8]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 941230: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 941233: test eax, eax
        if (R.zf) { pc = 0x941309; continue; } // 941235: je 0x941309
        pc = 0x94123b; continue;
      case 0x94123b:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 94123b: mov ecx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 94123e: mov dword ptr [esp + 0x3c], ecx
        pc = 0x941242; continue;
      case 0x941242:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 941242: mov edx, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 941246: mov edi, dword ptr [eax]
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 941248: sar edi, 1
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 94124a: mov ebp, dword ptr [edx]
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 94124c: sar ebp, 1
        R.eax = ((R.ebp >>> 0)) | 0; // 94124e: mov eax, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 941250: sub eax, edi
        R.sub((R.eax >>> 0), 0x40, 32); // 941252: cmp eax, 0x40
        if (!R.cL) { pc = 0x9412e3; continue; } // 941255: jge 0x9412e3
        pc = 0x94125b; continue;
      case 0x94125b:
        R.eax = ((R.edi >>> 0)) | 0; // 94125b: mov eax, edi
        R.edx = (0x80) | 0; // 94125d: mov edx, 0x80
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 941262: sar eax, 6
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 941265: sub eax, ebx
        R.esi = ((R.ebp >>> 0)) | 0; // 941267: mov esi, ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 941269: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 94126b: and ecx, 7
        R.edx = (R.sar((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94126e: sar edx, cl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 941270: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 941274: sar eax, 3
        R.esi = (R.sar((R.esi >>> 0), 0x6, 32)) | 0; // 941277: sar esi, 6
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 94127a: mov dword ptr [esp + 0x4c], edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94127e: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 941282: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 941284: mov ecx, dword ptr [esp + 0x4c]
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 941288: sub esi, ebx
        R.logic(R.m.u8(((R.eax + R.edx) | 0) >>> 0) & ((R.ecx >>> 0) & 0xff), 8); // 94128a: test byte ptr [eax + edx], cl
        if (!R.zf) { pc = 0x9412e3; continue; } // 94128d: jne 0x9412e3
        pc = 0x94128f; continue;
      case 0x94128f:
        R.ecx = ((R.esi >>> 0)) | 0; // 94128f: mov ecx, esi
        R.eax = (0x80) | 0; // 941291: mov eax, 0x80
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 941296: and ecx, 7
        R.eax = (R.sar((R.eax >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 941299: sar eax, cl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 94129b: mov ecx, dword ptr [esp + 0x28]
        R.esi = (R.sar((R.esi >>> 0), 0x3, 32)) | 0; // 94129f: sar esi, 3
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 9412a2: add esi, ecx
        R.logic(R.m.u8(((R.esi + R.edx) | 0) >>> 0) & ((R.eax >>> 0) & 0xff), 8); // 9412a4: test byte ptr [esi + edx], al
        if (!R.zf) { pc = 0x9412e3; continue; } // 9412a7: jne 0x9412e3
        pc = 0x9412a9; continue;
      case 0x9412a9:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 9412a9: mov eax, dword ptr [esp + 0x48]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 9412ad: cmp edi, eax
        R.eax = (((R.edi + R.ebp + -0x2) | 0)) | 0; // 9412af: lea eax, [edi + ebp - 2]
        if (!R.cLE) { pc = 0x9412b9; continue; } // 9412b3: jg 0x9412b9
        pc = 0x9412b5; continue;
      case 0x9412b5:
        R.eax = (((R.edi + R.ebp + 0x1) | 0)) | 0; // 9412b5: lea eax, [edi + ebp + 1]
        pc = 0x9412b9; continue;
      case 0x9412b9:
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 9412b9: sar eax, 1
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9412bb: mov ebp, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x1); // 9412bf: mov dword ptr [esp + 0x44], 1
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 9412c7: sar eax, 6
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 9412ca: sub eax, ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 9412cc: mov ecx, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x3, 32)) | 0; // 9412ce: sar ecx, 3
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9412d1: add ecx, ebp
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 9412d3: add edx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 9412d5: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 9412d7: and ecx, 7
        R.eax = (0x80) | 0; // 9412da: mov eax, 0x80
        R.eax = (R.sar((R.eax >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 9412df: sar eax, cl
        R.m.w8(((R.edx) | 0) >>> 0, R.logic(R.m.u8(((R.edx) | 0) >>> 0) | ((R.eax >>> 0) & 0xff), 8)); // 9412e1: or byte ptr [edx], al
        pc = 0x9412e3; continue;
      case 0x9412e3:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9412e3: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9412e7: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9412ea: test eax, eax
        if (R.zf) { pc = 0x9412fd; continue; } // 9412ec: je 0x9412fd
        pc = 0x9412ee; continue;
      case 0x9412ee:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9412ee: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9412f1: test ecx, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 9412f3: mov dword ptr [esp + 0x3c], ecx
        if (!R.zf) { pc = 0x941242; continue; } // 9412f7: jne 0x941242
        pc = 0x9412fd; continue;
      case 0x9412fd:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 9412fd: mov esi, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 941301: mov edx, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 941305: mov ecx, dword ptr [esp + 0x5c]
        pc = 0x941309; continue;
      case 0x941309:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 941309: mov edi, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esi + 0xd4) | 0) >>> 0)) | 0; // 94130d: mov eax, dword ptr [esi + 0xd4]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 941313: inc ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 941314: add edi, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 941316: cmp ecx, eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 941318: mov dword ptr [esp + 0x5c], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 94131c: mov dword ptr [esp + 0x28], edi
        if (R.cLE) { pc = 0x94122a; continue; } // 941320: jle 0x94122a
        pc = 0x941326; continue;
      case 0x941326:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 941326: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esi + 0x2204) | 0) >>> 0)) | 0; // 94132a: mov eax, dword ptr [esi + 0x2204]
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 941330: or eax, edx
        R.m.w32(((R.esi + 0x2204) | 0) >>> 0, (R.eax >>> 0)); // 941332: mov dword ptr [esi + 0x2204], eax
        pc = 0x941338; continue;
      case 0x941338:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2202) | 0) >>> 0)) & 0xff) << 0)) | 0; // 941338: mov al, byte ptr [esi + 0x2202]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 94133e: test al, al
        if (R.zf) { pc = 0x941475; continue; } // 941340: je 0x941475
        pc = 0x941346; continue;
      case 0x941346:
        R.ecx = (R.m.u32(((R.esi + 0x160) | 0) >>> 0)) | 0; // 941346: mov ecx, dword ptr [esi + 0x160]
        R.eax = (R.m.u32(((R.esi + 0x164) | 0) >>> 0)) | 0; // 94134c: mov eax, dword ptr [esi + 0x164]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 941352: cmp ecx, eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 941354: mov dword ptr [esp + 0x40], 0
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 94135c: mov dword ptr [esp + 0x5c], ecx
        if (!R.cLE) { pc = 0x941463; continue; } // 941360: jg 0x941463
        pc = 0x941366; continue;
      case 0x941366:
        R.eax = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 941366: mov eax, dword ptr [esi + 0x158]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 94136c: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94136f: test eax, eax
        if (R.zf) { pc = 0x941450; continue; } // 941371: je 0x941450
        pc = 0x941377; continue;
      case 0x941377:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 941377: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 94137a: mov dword ptr [esp + 0x44], edx
        pc = 0x941384; continue; // 94137e: jmp 0x941384
      case 0x941380:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 941380: mov ecx, dword ptr [esp + 0x5c]
        pc = 0x941384; continue;
      case 0x941384:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 941384: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 941386: mov eax, dword ptr [edx]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 941388: sar eax, 1
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 94138a: sar esi, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 94138c: mov dword ptr [esp + 0x3c], eax
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 941390: sub eax, esi
        R.sub((R.eax >>> 0), 0x40, 32); // 941392: cmp eax, 0x40
        if (!R.cL) { pc = 0x94142e; continue; } // 941395: jge 0x94142e
        pc = 0x94139b; continue;
      case 0x94139b:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 94139b: mov eax, dword ptr [esp + 0x30]
        R.ebx = (0x80) | 0; // 94139f: mov ebx, 0x80
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9413a4: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9413a6: mov eax, dword ptr [esp + 0x24]
        R.edx = ((R.ecx >>> 0)) | 0; // 9413aa: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 9413ac: and ecx, 7
        R.ebx = (R.sar((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 9413af: sar ebx, cl
        R.ecx = ((R.esi >>> 0)) | 0; // 9413b1: mov ecx, esi
        R.edi = ((R.eax >>> 0)) | 0; // 9413b3: mov edi, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x6, 32)) | 0; // 9413b5: sar ecx, 6
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 9413b8: sub edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9413ba: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 9413be: sar edx, 3
        R.ebp = (((R.edi + R.ecx + -0x1) | 0)) | 0; // 9413c1: lea ebp, [edi + ecx - 1]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9413c5: mov edi, dword ptr [esp + 0x18]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 9413c9: imul ebp, edi
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9413cc: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 9413d0: add ebp, edx
        R.logic(R.m.u8(((R.ecx + R.ebp) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 9413d2: test byte ptr [ecx + ebp], bl
        if (!R.zf) { pc = 0x94142e; continue; } // 9413d5: jne 0x94142e
        pc = 0x9413d7; continue;
      case 0x9413d7:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9413d7: mov ebp, dword ptr [esp + 0x3c]
        R.ebp = (R.sar((R.ebp >>> 0), 0x6, 32)) | 0; // 9413db: sar ebp, 6
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 9413de: sub eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9413e0: mov ebp, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.ebp + -0x1) | 0)) | 0; // 9413e4: lea eax, [eax + ebp - 1]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9413e8: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9413eb: add eax, edx
        R.logic(R.m.u8(((R.eax + R.ecx) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 9413ed: test byte ptr [eax + ecx], bl
        if (!R.zf) { pc = 0x94142e; continue; } // 9413f0: jne 0x94142e
        pc = 0x9413f2; continue;
      case 0x9413f2:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9413f2: mov eax, dword ptr [esp + 0x38]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 9413f6: cmp esi, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9413f8: mov eax, dword ptr [esp + 0x3c]
        if (R.cLE) { pc = 0x941404; continue; } // 9413fc: jle 0x941404
        pc = 0x9413fe; continue;
      case 0x9413fe:
        R.eax = (((R.eax + R.esi + -0x2) | 0)) | 0; // 9413fe: lea eax, [eax + esi - 2]
        pc = 0x941408; continue; // 941402: jmp 0x941408
      case 0x941404:
        R.eax = (((R.eax + R.esi + 0x1) | 0)) | 0; // 941404: lea eax, [eax + esi + 1]
        pc = 0x941408; continue;
      case 0x941408:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 941408: mov esi, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 94140c: mov dword ptr [esp + 0x40], 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 941414: sar eax, 1
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 941416: sar eax, 6
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 941419: sub esi, eax
        R.eax = (((R.esi + R.ebp + -0x1) | 0)) | 0; // 94141b: lea eax, [esi + ebp - 1]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 94141f: imul eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 941422: add edx, eax
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 941424: lea eax, [edx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 941427: mov cl, byte ptr [edx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 94142a: or cl, bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94142c: mov byte ptr [eax], cl
        pc = 0x94142e; continue;
      case 0x94142e:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 94142e: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 941432: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 941435: test eax, eax
        if (R.zf) { pc = 0x941448; continue; } // 941437: je 0x941448
        pc = 0x941439; continue;
      case 0x941439:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 941439: mov edx, dword ptr [eax + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 94143c: test edx, edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 94143e: mov dword ptr [esp + 0x44], edx
        if (!R.zf) { pc = 0x941380; continue; } // 941442: jne 0x941380
        pc = 0x941448; continue;
      case 0x941448:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 941448: mov esi, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 94144c: mov ecx, dword ptr [esp + 0x5c]
        pc = 0x941450; continue;
      case 0x941450:
        R.eax = (R.m.u32(((R.esi + 0x164) | 0) >>> 0)) | 0; // 941450: mov eax, dword ptr [esi + 0x164]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 941456: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 941457: cmp ecx, eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 941459: mov dword ptr [esp + 0x5c], ecx
        if (R.cLE) { pc = 0x941366; continue; } // 94145d: jle 0x941366
        pc = 0x941463; continue;
      case 0x941463:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 941463: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esi + 0x2208) | 0) >>> 0)) | 0; // 941467: mov eax, dword ptr [esi + 0x2208]
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 94146d: or eax, edx
        R.m.w32(((R.esi + 0x2208) | 0) >>> 0, (R.eax >>> 0)); // 94146f: mov dword ptr [esi + 0x2208], eax
        pc = 0x941475; continue;
      case 0x941475:
        R.edi = (R.pop()) | 0; // 941475: pop edi
        R.esi = (R.pop()) | 0; // 941476: pop esi
        R.ebp = (R.pop()) | 0; // 941477: pop ebp
        R.ebx = (R.pop()) | 0; // 941478: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 941479: add esp, 0x40
        return R.ret(0); // 94147c: ret 
      default: throw new Error(`f_9409b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
