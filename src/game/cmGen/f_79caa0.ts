// 0x79caa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79caa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79caa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79caa0:
        R.ecx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79caa0: mov ecx, dword ptr [0xae2390]
        R.eax = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79caa6: mov eax, dword ptr [0xae23e8]
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 79caab: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 79caae: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79caaf: xor ebx, ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79cab1: test ecx, ecx
        if (R.cLE) { pc = 0x79ce0b; continue; } // 79cab3: jle 0x79ce0b
        pc = 0x79cab9; continue;
      case 0x79cab9:
        R.push((R.esi >>> 0)); // 79cab9: push esi
        R.esi = (((R.eax + 0x16) | 0)) | 0; // 79caba: lea esi, [eax + 0x16]
        pc = 0x79cabd; continue;
      case 0x79cabd:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 79cabd: cmp dword ptr [esi], 0
        if (!R.zf) { pc = 0x79cb18; continue; } // 79cac0: jne 0x79cb18
        pc = 0x79cac2; continue;
      case 0x79cac2:
        R.eax = (R.m.u32(((R.esi + -0x12) | 0) >>> 0)) | 0; // 79cac2: mov eax, dword ptr [esi - 0x12]
        R.ecx = (R.m.u32(((R.eax + 0x37) | 0) >>> 0)) | 0; // 79cac5: mov ecx, dword ptr [eax + 0x37]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79cac8: test ecx, ecx
        if (R.cL) { pc = 0x79cad3; continue; } // 79caca: jl 0x79cad3
        pc = 0x79cacc; continue;
      case 0x79cacc:
        R.ecx = ((R.eax >>> 0)) | 0; // 79cacc: mov ecx, eax
        R.eax = (R.m.u32(((R.ecx + 0x37) | 0) >>> 0)) | 0; // 79cace: mov eax, dword ptr [ecx + 0x37]
        pc = 0x79cb06; continue; // 79cad1: jmp 0x79cb06
      case 0x79cad3:
        R.edx = (R.m.u32(((R.esi + -0xe) | 0) >>> 0)) | 0; // 79cad3: mov edx, dword ptr [esi - 0xe]
        R.eax = (R.m.u32(((R.edx + 0x37) | 0) >>> 0)) | 0; // 79cad6: mov eax, dword ptr [edx + 0x37]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cad9: test eax, eax
        if (R.cL) { pc = 0x79caf7; continue; } // 79cadb: jl 0x79caf7
        pc = 0x79cadd; continue;
      case 0x79cadd:
        R.eax = ((R.edx >>> 0)) | 0; // 79cadd: mov eax, edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79cadf: mov edx, dword ptr [0xae23a8]
        R.eax = (R.m.u32(((R.eax + 0x37) | 0) >>> 0)) | 0; // 79cae5: mov eax, dword ptr [eax + 0x37]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 79cae8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 79caeb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79caee: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 79caf0: lea eax, [edx + ecx*2]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 79caf3: mov dword ptr [esi], eax
        pc = 0x79cb18; continue; // 79caf5: jmp 0x79cb18
      case 0x79caf7:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79caf7: mov ecx, dword ptr [0xae2350]
        R.push((R.ecx >>> 0)); // 79cafd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cafe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cb03: add esp, 4
        pc = 0x79cb06; continue;
      case 0x79cb06:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 79cb06: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 79cb09: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79cb0c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79cb0e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 79cb13: lea ecx, [eax + edx*2]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 79cb16: mov dword ptr [esi], ecx
        pc = 0x79cb18; continue;
      case 0x79cb18:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cb18: mov ax, word ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 79cb1c: test ax, ax
        if (R.cLE) { pc = 0x79cb27; continue; } // 79cb1f: jle 0x79cb27
        pc = 0x79cb21; continue;
      case 0x79cb21:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 79cb21: cmp ax, 0xc8
        if (R.cLE) { pc = 0x79cb5d; continue; } // 79cb25: jle 0x79cb5d
        pc = 0x79cb27; continue;
      case 0x79cb27:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cb27: mov eax, dword ptr [esi]
        R.push(0x50); // 79cb29: push 0x50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cb2b: test eax, eax
        if (R.zf) { pc = 0x79cb4b; continue; } // 79cb2d: je 0x79cb4b
        pc = 0x79cb2f; continue;
      case 0x79cb2f:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cb2f: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cb34: mov edx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cb36: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x8e) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 79cb39: add al, byte ptr [edx + 0x8e]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79cb3f: inc al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79cb41: movsx ax, al
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79cb45: mov word ptr [esi + 0xc], ax
        pc = 0x79cb5d; continue; // 79cb49: jmp 0x79cb5d
      case 0x79cb4b:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cb4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cb50: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79cb53: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79cb55: movsx cx, al
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 79cb59: mov word ptr [esi + 0xc], cx
        pc = 0x79cb5d; continue;
      case 0x79cb5d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cb5d: mov ax, word ptr [esi + 8]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 79cb61: test ax, ax
        if (R.cLE) { pc = 0x79cb6c; continue; } // 79cb64: jle 0x79cb6c
        pc = 0x79cb66; continue;
      case 0x79cb66:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 79cb66: cmp ax, 0xc8
        if (R.cLE) { pc = 0x79cba7; continue; } // 79cb6a: jle 0x79cba7
        pc = 0x79cb6c; continue;
      case 0x79cb6c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cb6c: mov eax, dword ptr [esi]
        R.push(0x50); // 79cb6e: push 0x50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cb70: test eax, eax
        if (R.zf) { pc = 0x79cb95; continue; } // 79cb72: je 0x79cb95
        pc = 0x79cb74; continue;
      case 0x79cb74:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cb74: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cb79: mov edx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cb7b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cb7e: mov cl, byte ptr [edx + 0x8e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 79cb84: shl cl, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79cb87: add al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79cb89: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79cb8b: movsx dx, al
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 79cb8f: mov word ptr [esi + 8], dx
        pc = 0x79cba7; continue; // 79cb93: jmp 0x79cba7
      case 0x79cb95:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cb95: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cb9a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79cb9d: inc al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79cb9f: movsx ax, al
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79cba3: mov word ptr [esi + 8], ax
        pc = 0x79cba7; continue;
      case 0x79cba7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cba7: mov ax, word ptr [esi + 0xa]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 79cbab: test ax, ax
        if (R.cLE) { pc = 0x79cbb6; continue; } // 79cbae: jle 0x79cbb6
        pc = 0x79cbb0; continue;
      case 0x79cbb0:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 79cbb0: cmp ax, 0xc8
        if (R.cLE) { pc = 0x79cc03; continue; } // 79cbb4: jle 0x79cc03
        pc = 0x79cbb6; continue;
      case 0x79cbb6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cbb6: mov eax, dword ptr [esi]
        R.push(0x50); // 79cbb8: push 0x50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cbba: test eax, eax
        if (R.zf) { pc = 0x79cbdf; continue; } // 79cbbc: je 0x79cbdf
        pc = 0x79cbbe; continue;
      case 0x79cbbe:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cbbe: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cbc3: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cbc5: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cbc8: mov dl, byte ptr [ecx + 0x8e]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 79cbce: shl dl, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79cbd1: add al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79cbd3: inc al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79cbd5: movsx ax, al
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79cbd9: mov word ptr [esi + 0xa], ax
        pc = 0x79cbf1; continue; // 79cbdd: jmp 0x79cbf1
      case 0x79cbdf:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cbdf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cbe4: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79cbe7: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79cbe9: movsx cx, al
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 79cbed: mov word ptr [esi + 0xa], cx
        pc = 0x79cbf1; continue;
      case 0x79cbf1:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cbf1: mov dx, word ptr [esi + 0xa]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 79cbf5: cmp dx, word ptr [esi + 8]
        if (!R.cL) { pc = 0x79cc03; continue; } // 79cbf9: jge 0x79cc03
        pc = 0x79cbfb; continue;
      case 0x79cbfb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cbfb: mov ax, word ptr [esi + 8]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79cbff: mov word ptr [esi + 0xa], ax
        pc = 0x79cc03; continue;
      case 0x79cc03:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cc03: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79cc06: test al, al
        if (R.cLE) { pc = 0x79cc0e; continue; } // 79cc08: jle 0x79cc0e
        pc = 0x79cc0a; continue;
      case 0x79cc0a:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79cc0a: cmp al, 0x14
        if (R.cLE) { pc = 0x79cc32; continue; } // 79cc0c: jle 0x79cc32
        pc = 0x79cc0e; continue;
      case 0x79cc0e:
        R.sub(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0x64, 16); // 79cc0e: cmp word ptr [esi + 8], 0x64
        if (R.cLE) { pc = 0x79cc23; continue; } // 79cc13: jle 0x79cc23
        pc = 0x79cc15; continue;
      case 0x79cc15:
        R.push(0xc); // 79cc15: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cc17: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cc1c: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79cc1f: add al, 7
        pc = 0x79cc2f; continue; // 79cc21: jmp 0x79cc2f
      case 0x79cc23:
        R.push(0xa); // 79cc23: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cc25: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cc2a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79cc2d: add al, 5
        pc = 0x79cc2f; continue;
      case 0x79cc2f:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79cc2f: mov byte ptr [esi + 0xe], al
        pc = 0x79cc32; continue;
      case 0x79cc32:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cc32: mov al, byte ptr [esi + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79cc35: test al, al
        if (R.cLE) { pc = 0x79cc3d; continue; } // 79cc37: jle 0x79cc3d
        pc = 0x79cc39; continue;
      case 0x79cc39:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79cc39: cmp al, 0x14
        if (R.cLE) { pc = 0x79cc6e; continue; } // 79cc3b: jle 0x79cc6e
        pc = 0x79cc3d; continue;
      case 0x79cc3d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cc3d: mov ax, word ptr [esi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 79cc41: cmp ax, 0x78
        if (R.cLE) { pc = 0x79cc55; continue; } // 79cc45: jle 0x79cc55
        pc = 0x79cc47; continue;
      case 0x79cc47:
        R.push(0xe); // 79cc47: push 0xe
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cc49: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cc4e: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79cc51: add al, 7
        pc = 0x79cc6b; continue; // 79cc53: jmp 0x79cc6b
      case 0x79cc55:
        R.sub(((R.eax >>> 0) & 0xffff), 0x50, 16); // 79cc55: cmp ax, 0x50
        if (R.cLE) { pc = 0x79cc5f; continue; } // 79cc59: jle 0x79cc5f
        pc = 0x79cc5b; continue;
      case 0x79cc5b:
        R.push(0xf); // 79cc5b: push 0xf
        pc = 0x79cc61; continue; // 79cc5d: jmp 0x79cc61
      case 0x79cc5f:
        R.push(0xa); // 79cc5f: push 0xa
        pc = 0x79cc61; continue;
      case 0x79cc61:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cc61: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cc66: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79cc69: add al, 5
        pc = 0x79cc6b; continue;
      case 0x79cc6b:
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79cc6b: mov byte ptr [esi + 0xf], al
        pc = 0x79cc6e; continue;
      case 0x79cc6e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cc6e: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79cc71: test al, al
        if (R.cLE) { pc = 0x79cc79; continue; } // 79cc73: jle 0x79cc79
        pc = 0x79cc75; continue;
      case 0x79cc75:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79cc75: cmp al, 0x14
        if (R.cLE) { pc = 0x79ccaa; continue; } // 79cc77: jle 0x79ccaa
        pc = 0x79cc79; continue;
      case 0x79cc79:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cc79: mov ax, word ptr [esi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 79cc7d: cmp ax, 0x78
        if (R.cLE) { pc = 0x79cc91; continue; } // 79cc81: jle 0x79cc91
        pc = 0x79cc83; continue;
      case 0x79cc83:
        R.push(0xb); // 79cc83: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cc85: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cc8a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 79cc8d: add al, 0xa
        pc = 0x79cca7; continue; // 79cc8f: jmp 0x79cca7
      case 0x79cc91:
        R.sub(((R.eax >>> 0) & 0xffff), 0x50, 16); // 79cc91: cmp ax, 0x50
        if (R.cLE) { pc = 0x79cc9b; continue; } // 79cc95: jle 0x79cc9b
        pc = 0x79cc97; continue;
      case 0x79cc97:
        R.push(0xf); // 79cc97: push 0xf
        pc = 0x79cc9d; continue; // 79cc99: jmp 0x79cc9d
      case 0x79cc9b:
        R.push(0xa); // 79cc9b: push 0xa
        pc = 0x79cc9d; continue;
      case 0x79cc9d:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cc9d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cca2: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79cca5: add al, 5
        pc = 0x79cca7; continue;
      case 0x79cca7:
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79cca7: mov byte ptr [esi + 0x10], al
        pc = 0x79ccaa; continue;
      case 0x79ccaa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79ccaa: mov al, byte ptr [esi + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79ccad: test al, al
        if (R.cLE) { pc = 0x79ccb5; continue; } // 79ccaf: jle 0x79ccb5
        pc = 0x79ccb1; continue;
      case 0x79ccb1:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79ccb1: cmp al, 0x14
        if (R.cLE) { pc = 0x79ccd9; continue; } // 79ccb3: jle 0x79ccd9
        pc = 0x79ccb5; continue;
      case 0x79ccb5:
        R.sub(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0x50, 16); // 79ccb5: cmp word ptr [esi + 8], 0x50
        if (R.cLE) { pc = 0x79ccca; continue; } // 79ccba: jle 0x79ccca
        pc = 0x79ccbc; continue;
      case 0x79ccbc:
        R.push(0xf); // 79ccbc: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79ccbe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79ccc3: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 79ccc6: add al, 6
        pc = 0x79ccd6; continue; // 79ccc8: jmp 0x79ccd6
      case 0x79ccca:
        R.push(0x14); // 79ccca: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cccc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79ccd1: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79ccd4: inc al
        pc = 0x79ccd6; continue;
      case 0x79ccd6:
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79ccd6: mov byte ptr [esi + 0x11], al
        pc = 0x79ccd9; continue;
      case 0x79ccd9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79ccd9: mov al, byte ptr [esi + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79ccdc: test al, al
        if (R.cLE) { pc = 0x79cce4; continue; } // 79ccde: jle 0x79cce4
        pc = 0x79cce0; continue;
      case 0x79cce0:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79cce0: cmp al, 0x14
        if (R.cLE) { pc = 0x79cd1f; continue; } // 79cce2: jle 0x79cd1f
        pc = 0x79cce4; continue;
      case 0x79cce4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cce4: mov ax, word ptr [esi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 79cce8: cmp ax, 0x78
        if (R.cLE) { pc = 0x79ccfc; continue; } // 79ccec: jle 0x79ccfc
        pc = 0x79ccee; continue;
      case 0x79ccee:
        R.push(0xa); // 79ccee: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79ccf0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79ccf5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 79ccf8: add al, 0xb
        pc = 0x79cd1c; continue; // 79ccfa: jmp 0x79cd1c
      case 0x79ccfc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x50, 16); // 79ccfc: cmp ax, 0x50
        if (R.cLE) { pc = 0x79cd10; continue; } // 79cd00: jle 0x79cd10
        pc = 0x79cd02; continue;
      case 0x79cd02:
        R.push(0xf); // 79cd02: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd04: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd09: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79cd0c: add al, 5
        pc = 0x79cd1c; continue; // 79cd0e: jmp 0x79cd1c
      case 0x79cd10:
        R.push(0xa); // 79cd10: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd12: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd17: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79cd1a: add al, 7
        pc = 0x79cd1c; continue;
      case 0x79cd1c:
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79cd1c: mov byte ptr [esi + 0x12], al
        pc = 0x79cd1f; continue;
      case 0x79cd1f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cd1f: mov al, byte ptr [esi + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79cd22: test al, al
        if (R.cLE) { pc = 0x79cd2a; continue; } // 79cd24: jle 0x79cd2a
        pc = 0x79cd26; continue;
      case 0x79cd26:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79cd26: cmp al, 0x14
        if (R.cLE) { pc = 0x79cd65; continue; } // 79cd28: jle 0x79cd65
        pc = 0x79cd2a; continue;
      case 0x79cd2a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cd2a: mov ax, word ptr [esi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 79cd2e: cmp ax, 0x78
        if (R.cLE) { pc = 0x79cd42; continue; } // 79cd32: jle 0x79cd42
        pc = 0x79cd34; continue;
      case 0x79cd34:
        R.push(0xd); // 79cd34: push 0xd
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd36: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd3b: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 79cd3e: add al, 8
        pc = 0x79cd62; continue; // 79cd40: jmp 0x79cd62
      case 0x79cd42:
        R.sub(((R.eax >>> 0) & 0xffff), 0x50, 16); // 79cd42: cmp ax, 0x50
        if (R.cLE) { pc = 0x79cd56; continue; } // 79cd46: jle 0x79cd56
        pc = 0x79cd48; continue;
      case 0x79cd48:
        R.push(0xe); // 79cd48: push 0xe
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd4a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd4f: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79cd52: add al, 7
        pc = 0x79cd62; continue; // 79cd54: jmp 0x79cd62
      case 0x79cd56:
        R.push(0xf); // 79cd56: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd58: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd5d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 79cd60: add al, 6
        pc = 0x79cd62; continue;
      case 0x79cd62:
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79cd62: mov byte ptr [esi + 0x13], al
        pc = 0x79cd65; continue;
      case 0x79cd65:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cd65: mov al, byte ptr [esi + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79cd68: test al, al
        if (R.cLE) { pc = 0x79cd70; continue; } // 79cd6a: jle 0x79cd70
        pc = 0x79cd6c; continue;
      case 0x79cd6c:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 79cd6c: cmp al, 0x14
        if (R.cLE) { pc = 0x79cd99; continue; } // 79cd6e: jle 0x79cd99
        pc = 0x79cd70; continue;
      case 0x79cd70:
        R.push(0x64); // 79cd70: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd72: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd77: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cd7a: test eax, eax
        R.push(0xa); // 79cd7c: push 0xa
        if (!R.zf) { pc = 0x79cd8c; continue; } // 79cd7e: jne 0x79cd8c
        pc = 0x79cd80; continue;
      case 0x79cd80:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd80: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd85: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79cd88: add al, 5
        pc = 0x79cd96; continue; // 79cd8a: jmp 0x79cd96
      case 0x79cd8c:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cd8c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cd91: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 79cd94: add al, 0xb
        pc = 0x79cd96; continue;
      case 0x79cd96:
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79cd96: mov byte ptr [esi + 0x14], al
        pc = 0x79cd99; continue;
      case 0x79cd99:
        R.push(0xffffffff); // 79cd99: push -1
        R.push(0x776); // 79cd9b: push 0x776
        R.push(0x1); // 79cda0: push 1
        R.push(0x1); // 79cda2: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 79cda4: lea ecx, [esp + 0x20]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 79cda8: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79cdad: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 79cdaf: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + -0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cdb2: mov ax, word ptr [esi - 8]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 79cdb6: mov dword ptr [esp + 8], ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 79cdba: mov dword ptr [esp + 0xc], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79cdbe: mov dx, word ptr [esp + 0xa]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 79cdc3: cmp dx, ax
        if (!R.cBE) { pc = 0x79cdd7; continue; } // 79cdc6: ja 0x79cdd7
        pc = 0x79cdc8; continue;
      case 0x79cdc8:
        if (R.cf) { pc = 0x79cdf9; continue; } // 79cdc8: jb 0x79cdf9
        pc = 0x79cdca; continue;
      case 0x79cdca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79cdca: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + -0xa) | 0) >>> 0), 16); // 79cdcc: cmp cx, word ptr [esi - 0xa]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 79cdd0: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cdd3: test eax, eax
        if (R.zf) { pc = 0x79cdf9; continue; } // 79cdd5: je 0x79cdf9
        pc = 0x79cdd7; continue;
      case 0x79cdd7:
        R.push(0xa); // 79cdd7: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cdd9: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x7a8, 32)) | 0; // 79cdde: add eax, 0x7a8
        R.push(0x12c); // 79cde3: push 0x12c
        R.m.w16(((R.esi + -0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79cde8: mov word ptr [esi - 8], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cdec: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79cdf1: add esp, 8
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79cdf4: inc eax
        R.m.w16(((R.esi + -0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79cdf5: mov word ptr [esi - 0xa], ax
        pc = 0x79cdf9; continue;
      case 0x79cdf9:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79cdf9: mov eax, dword ptr [0xae2390]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 79cdfe: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x2b, 32)) | 0; // 79cdff: add esi, 0x2b
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 79ce02: cmp ebx, eax
        if (R.cL) { pc = 0x79cabd; continue; } // 79ce04: jl 0x79cabd
        pc = 0x79ce0a; continue;
      case 0x79ce0a:
        R.esi = (R.pop()) | 0; // 79ce0a: pop esi
        pc = 0x79ce0b; continue;
      case 0x79ce0b:
        R.ebx = (R.pop()) | 0; // 79ce0b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 79ce0c: add esp, 0x10
        return R.ret(0); // 79ce0f: ret 
      default: throw new Error(`f_79caa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
