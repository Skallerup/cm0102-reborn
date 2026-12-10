// 0x83c090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83c090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83c090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x83c090:
        R.push((R.ecx >>> 0)); // 83c090: push ecx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 83c091: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 83c095: push ebx
        R.push((R.ebp >>> 0)); // 83c096: push ebp
        R.push((R.esi >>> 0)); // 83c097: push esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83c098: xor dl, dl
        R.push((R.edi >>> 0)); // 83c09a: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83c09b: mov byte ptr [esp + 0x13], dl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 83c09f: xor ecx, ecx
        R.edi = (0xffffffe7) | 0; // 83c0a1: mov edi, 0xffffffe7
        R.ebx = (0x8) | 0; // 83c0a6: mov ebx, 8
        pc = 0x83c0ab; continue;
      case 0x83c0ab:
        R.sub(((R.edx >>> 0) & 0xff), 0x19, 8); // 83c0ab: cmp dl, 0x19
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c0ae: mov edx, dword ptr [eax]
        if (!R.cL) { pc = 0x83c0b8; continue; } // 83c0b0: jge 0x83c0b8
        pc = 0x83c0b2; continue;
      case 0x83c0b2:
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0xb); // 83c0b2: mov byte ptr [ecx + edx], 0xb
        pc = 0x83c0f9; continue; // 83c0b6: jmp 0x83c0f9
      case 0x83c0b8:
        R.esi = (((R.ecx + R.edx + 0x24) | 0)) | 0; // 83c0b8: lea esi, [ecx + edx + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83c0bc: mov dl, byte ptr [ecx + edx + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xe3, 8)) & 0xff) << 0)) | 0; // 83c0c0: and dl, 0xe3
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 83c0c3: or dl, 2
        R.sub((R.edi >>> 0), 0xe, 32); // 83c0c6: cmp edi, 0xe
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83c0c9: mov byte ptr [esi], dl
        if (!R.cBE) { pc = 0x83c0f9; continue; } // 83c0cb: ja 0x83c0f9
        pc = 0x83c0cd; continue;
      case 0x83c0cd:
        pc = [0x83c0d4, 0x83c0dc, 0x83c0e4, 0x83c0e4, 0x83c0e4, 0x83c0e4, 0x83c0e4, 0x83c0eb, 0x83c0f3, 0x83c0f3, 0x83c0f3, 0x83c0f3, 0x83c0f3, 0x83c0f3, 0x83c0f3][R.edi >>> 0]; continue; // 83c0cd: jmp dword ptr [edi*4 + 0x83cad4]
      case 0x83c0d4:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c0d4: mov edx, dword ptr [eax]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x6); // 83c0d6: mov byte ptr [ecx + edx], 6
        pc = 0x83c0f9; continue; // 83c0da: jmp 0x83c0f9
      case 0x83c0dc:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c0dc: mov edx, dword ptr [eax]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x7); // 83c0de: mov byte ptr [ecx + edx], 7
        pc = 0x83c0f9; continue; // 83c0e2: jmp 0x83c0f9
      case 0x83c0e4:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c0e4: mov edx, dword ptr [eax]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83c0e6: mov byte ptr [ecx + edx], bl
        pc = 0x83c0f9; continue; // 83c0e9: jmp 0x83c0f9
      case 0x83c0eb:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c0eb: mov edx, dword ptr [eax]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0xa); // 83c0ed: mov byte ptr [ecx + edx], 0xa
        pc = 0x83c0f9; continue; // 83c0f1: jmp 0x83c0f9
      case 0x83c0f3:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c0f3: mov edx, dword ptr [eax]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x9); // 83c0f5: mov byte ptr [ecx + edx], 9
        pc = 0x83c0f9; continue;
      case 0x83c0f9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83c0f9: mov dl, byte ptr [esp + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), 0x25, 32)) | 0; // 83c0fd: add ecx, 0x25
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83c100: inc dl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 83c102: inc edi
        R.sub(((R.edx >>> 0) & 0xff), 0x28, 8); // 83c103: cmp dl, 0x28
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83c106: mov byte ptr [esp + 0x13], dl
        if (R.cL) { pc = 0x83c0ab; continue; } // 83c10a: jl 0x83c0ab
        pc = 0x83c10c; continue;
      case 0x83c10c:
        R.ecx = (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) << 24 >> 24)) | 0; // 83c10c: movsx ecx, byte ptr [eax + 7]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 83c110: dec ecx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 83c111: cmp ecx, ebx
        if (!R.cBE) { pc = 0x83c9cb; continue; } // 83c113: ja 0x83c9cb
        pc = 0x83c119; continue;
      case 0x83c119:
        pc = [0x83c215, 0x83c322, 0x83c120, 0x83c42f, 0x83c53a, 0x83c633, 0x83c725, 0x83c807, 0x83c8e9][R.ecx >>> 0]; continue; // 83c119: jmp dword ptr [ecx*4 + 0x83cb10]
      case 0x83c120:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c120: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c122: mov edx, 1
        R.esi = (0x4) | 0; // 83c127: mov esi, 4
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c12c: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c130: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x804); // 83c132: mov word ptr [ecx + 0x26], 0x804
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c138: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x84); // 83c13a: mov word ptr [ecx + 0x4b], 0x84
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c140: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c142: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c148: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x104); // 83c14a: mov word ptr [ecx + 0x95], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c153: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x810); // 83c155: mov word ptr [ecx + 0xba], 0x810
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c15e: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x90); // 83c160: mov word ptr [ecx + 0xdf], 0x90
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c169: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x410); // 83c16b: mov word ptr [ecx + 0x104], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c174: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83c176: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c17f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x440); // 83c181: mov word ptr [ecx + 0x14e], 0x440
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c18a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x140); // 83c18c: mov word ptr [ecx + 0x173], 0x140
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c195: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c197: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c19e: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c1a0: mov word ptr [ecx + 0x1bd], si
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1a7: mov edi, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c1a9: mov ecx, 0x10
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c1ae: mov word ptr [edi + 0x1e2], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1b5: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x207) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c1b7: mov word ptr [edi + 0x207], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1be: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x22c) | 0) >>> 0, 0x220); // 83c1c0: mov word ptr [edi + 0x22c], 0x220
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1c9: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x251) | 0) >>> 0, 0x240); // 83c1cb: mov word ptr [edi + 0x251], 0x240
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1d4: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x276) | 0) >>> 0, 0x204); // 83c1d6: mov word ptr [edi + 0x276], 0x204
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1df: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x29b) | 0) >>> 0, 0x210); // 83c1e1: mov word ptr [edi + 0x29b], 0x210
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1ea: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c1ec: mov word ptr [edi + 0x2c0], dx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1f3: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2e5) | 0) >>> 0, 0x40); // 83c1f5: mov word ptr [edi + 0x2e5], 0x40
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c1fe: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x30a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c200: mov word ptr [edi + 0x30a], si
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c207: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x32f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c209: mov word ptr [esi + 0x32f], bx
        pc = 0x83cab8; continue; // 83c210: jmp 0x83cab8
      case 0x83c215:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c215: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c217: mov edx, 1
        R.esi = (0x2) | 0; // 83c21c: mov esi, 2
        R.ebp = (0x220) | 0; // 83c221: mov ebp, 0x220
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c226: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c22a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x808); // 83c22c: mov word ptr [ecx + 0x26], 0x808
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c232: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x88); // 83c234: mov word ptr [ecx + 0x4b], 0x88
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c23a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c23c: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c242: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c244: mov word ptr [ecx + 0x95], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c24b: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x104); // 83c24d: mov word ptr [ecx + 0xba], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c256: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x410); // 83c258: mov word ptr [ecx + 0xdf], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c261: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 83c263: mov word ptr [ecx + 0x104], bp
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c26a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83c26c: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c275: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x440); // 83c277: mov word ptr [ecx + 0x14e], 0x440
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c280: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x140); // 83c282: mov word ptr [ecx + 0x173], 0x140
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c28b: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c28d: mov word ptr [ecx + 0x198], bx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c294: mov edi, dword ptr [eax]
        R.ecx = (0x210) | 0; // 83c296: mov ecx, 0x210
        R.m.w16(((R.edi + 0x1bd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c29b: mov word ptr [edi + 0x1bd], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2a2: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, 0x90); // 83c2a4: mov word ptr [edi + 0x1e2], 0x90
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2ad: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x207) | 0) >>> 0, 0x810); // 83c2af: mov word ptr [edi + 0x207], 0x810
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2b8: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x22c) | 0) >>> 0, 0x240); // 83c2ba: mov word ptr [edi + 0x22c], 0x240
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2c3: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x251) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 83c2c5: mov word ptr [edi + 0x251], bp
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2cc: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x276) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c2ce: mov word ptr [edi + 0x276], si
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2d5: mov esi, dword ptr [eax]
        R.edi = (R.pop()) | 0; // 83c2d7: pop edi
        R.m.w16(((R.esi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c2d8: mov word ptr [esi + 0x29b], cx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2df: mov ecx, dword ptr [eax]
        R.esi = (R.pop()) | 0; // 83c2e1: pop esi
        R.ebp = (R.pop()) | 0; // 83c2e2: pop ebp
        R.m.w16(((R.ecx + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c2e3: mov word ptr [ecx + 0x2c0], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2ea: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x2e5) | 0) >>> 0, 0x40); // 83c2ec: mov word ptr [ecx + 0x2e5], 0x40
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c2f5: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x30a) | 0) >>> 0, 0x4); // 83c2f7: mov word ptr [ecx + 0x30a], 4
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c300: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x32f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c302: mov word ptr [ecx + 0x32f], bx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c309: mov ecx, dword ptr [eax]
        R.ebx = (R.pop()) | 0; // 83c30b: pop ebx
        R.m.w16(((R.ecx + 0x354) | 0) >>> 0, 0x10); // 83c30c: mov word ptr [ecx + 0x354], 0x10
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c315: mov eax, dword ptr [eax]
        R.m.w16(((R.eax + 0x379) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c317: mov word ptr [eax + 0x379], dx
        R.ecx = (R.pop()) | 0; // 83c31e: pop ecx
        return R.ret(1); // 83c31f: ret 4
      case 0x83c322:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c322: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c324: mov edx, 1
        R.edi = (0x204) | 0; // 83c329: mov edi, 0x204
        R.ebp = (0x220) | 0; // 83c32e: mov ebp, 0x220
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c333: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c337: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x808); // 83c339: mov word ptr [ecx + 0x26], 0x808
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c33f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x88); // 83c341: mov word ptr [ecx + 0x4b], 0x88
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c347: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c349: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c34f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c351: mov word ptr [ecx + 0x95], di
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c358: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x104); // 83c35a: mov word ptr [ecx + 0xba], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c363: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x410); // 83c365: mov word ptr [ecx + 0xdf], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c36e: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 83c370: mov word ptr [ecx + 0x104], bp
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c377: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83c379: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c382: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x440); // 83c384: mov word ptr [ecx + 0x14e], 0x440
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c38d: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x140); // 83c38f: mov word ptr [ecx + 0x173], 0x140
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c398: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c39a: mov word ptr [ecx + 0x198], bx
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3a1: mov esi, dword ptr [eax]
        R.ecx = (0x210) | 0; // 83c3a3: mov ecx, 0x210
        R.m.w16(((R.esi + 0x1bd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c3a8: mov word ptr [esi + 0x1bd], cx
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3af: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x1e2) | 0) >>> 0, 0x90); // 83c3b1: mov word ptr [esi + 0x1e2], 0x90
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3ba: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x207) | 0) >>> 0, 0x810); // 83c3bc: mov word ptr [esi + 0x207], 0x810
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3c5: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x22c) | 0) >>> 0, 0x240); // 83c3c7: mov word ptr [esi + 0x22c], 0x240
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3d0: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x251) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 83c3d2: mov word ptr [esi + 0x251], bp
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3d9: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x276) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c3db: mov word ptr [esi + 0x276], di
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3e2: mov esi, dword ptr [eax]
        R.edi = (R.pop()) | 0; // 83c3e4: pop edi
        R.m.w16(((R.esi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c3e5: mov word ptr [esi + 0x29b], cx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3ec: mov ecx, dword ptr [eax]
        R.esi = (R.pop()) | 0; // 83c3ee: pop esi
        R.ebp = (R.pop()) | 0; // 83c3ef: pop ebp
        R.m.w16(((R.ecx + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c3f0: mov word ptr [ecx + 0x2c0], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c3f7: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x2e5) | 0) >>> 0, 0x40); // 83c3f9: mov word ptr [ecx + 0x2e5], 0x40
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c402: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x30a) | 0) >>> 0, 0x4); // 83c404: mov word ptr [ecx + 0x30a], 4
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c40d: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x32f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c40f: mov word ptr [ecx + 0x32f], bx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c416: mov ecx, dword ptr [eax]
        R.ebx = (R.pop()) | 0; // 83c418: pop ebx
        R.m.w16(((R.ecx + 0x354) | 0) >>> 0, 0x10); // 83c419: mov word ptr [ecx + 0x354], 0x10
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c422: mov eax, dword ptr [eax]
        R.m.w16(((R.eax + 0x379) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c424: mov word ptr [eax + 0x379], dx
        R.ecx = (R.pop()) | 0; // 83c42b: pop ecx
        return R.ret(1); // 83c42c: ret 4
      case 0x83c42f:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c42f: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c431: mov edx, 1
        R.edi = (0x140) | 0; // 83c436: mov edi, 0x140
        R.ebx = (0x440) | 0; // 83c43b: mov ebx, 0x440
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c440: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c444: mov ecx, dword ptr [eax]
        R.esi = (0x4) | 0; // 83c446: mov esi, 4
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x804); // 83c44b: mov word ptr [ecx + 0x26], 0x804
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c451: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x84); // 83c453: mov word ptr [ecx + 0x4b], 0x84
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c459: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c45b: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c461: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x104); // 83c463: mov word ptr [ecx + 0x95], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c46c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x210); // 83c46e: mov word ptr [ecx + 0xba], 0x210
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c477: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x90); // 83c479: mov word ptr [ecx + 0xdf], 0x90
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c482: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x810); // 83c484: mov word ptr [ecx + 0x104], 0x810
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c48d: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c48f: mov word ptr [ecx + 0x129], di
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c496: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c498: mov word ptr [ecx + 0x14e], bx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c49f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x240); // 83c4a1: mov word ptr [ecx + 0x173], 0x240
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4aa: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c4ac: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4b3: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c4b5: mov word ptr [ecx + 0x1bd], si
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4bc: mov ebp, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c4be: mov ecx, 0x10
        R.m.w16(((R.ebp + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c4c3: mov word ptr [ebp + 0x1e2], cx
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4ca: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x207) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c4cc: mov word ptr [ebp + 0x207], cx
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4d3: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x22c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c4d5: mov word ptr [ebp + 0x22c], di
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4dc: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x251) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c4de: mov word ptr [edi + 0x251], bx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4e5: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x276) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c4e7: mov word ptr [edi + 0x276], si
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4ee: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c4f0: mov word ptr [edi + 0x29b], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c4f7: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c4f9: mov word ptr [edi + 0x2c0], dx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c500: mov ebx, dword ptr [eax]
        R.edi = (0x40) | 0; // 83c502: mov edi, 0x40
        R.m.w16(((R.ebx + 0x2e5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c507: mov word ptr [ebx + 0x2e5], di
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c50e: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x30a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c510: mov word ptr [ebx + 0x30a], si
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c517: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x32f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c519: mov word ptr [esi + 0x32f], cx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c520: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x354) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c522: mov word ptr [ecx + 0x354], di
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c529: mov eax, dword ptr [eax]
        R.edi = (R.pop()) | 0; // 83c52b: pop edi
        R.esi = (R.pop()) | 0; // 83c52c: pop esi
        R.ebp = (R.pop()) | 0; // 83c52d: pop ebp
        R.m.w16(((R.eax + 0x379) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c52e: mov word ptr [eax + 0x379], dx
        R.ebx = (R.pop()) | 0; // 83c535: pop ebx
        R.ecx = (R.pop()) | 0; // 83c536: pop ecx
        return R.ret(1); // 83c537: ret 4
      case 0x83c53a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c53a: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c53c: mov edx, 1
        R.ebx = (0x440) | 0; // 83c541: mov ebx, 0x440
        R.edi = (0x140) | 0; // 83c546: mov edi, 0x140
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c54b: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c54f: mov ecx, dword ptr [eax]
        R.esi = (0x4) | 0; // 83c551: mov esi, 4
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x804); // 83c556: mov word ptr [ecx + 0x26], 0x804
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c55c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x84); // 83c55e: mov word ptr [ecx + 0x4b], 0x84
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c564: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c566: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c56c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x104); // 83c56e: mov word ptr [ecx + 0x95], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c577: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x820); // 83c579: mov word ptr [ecx + 0xba], 0x820
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c582: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0xa0); // 83c584: mov word ptr [ecx + 0xdf], 0xa0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c58d: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x410); // 83c58f: mov word ptr [ecx + 0x104], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c598: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83c59a: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5a3: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c5a5: mov word ptr [ecx + 0x14e], bx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5ac: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c5ae: mov word ptr [ecx + 0x173], di
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5b5: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c5b7: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5be: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c5c0: mov word ptr [ecx + 0x1bd], si
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5c7: mov ebp, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c5c9: mov ecx, 0x10
        R.m.w16(((R.ebp + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c5ce: mov word ptr [ebp + 0x1e2], cx
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5d5: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x207) | 0) >>> 0, 0x20); // 83c5d7: mov word ptr [ebp + 0x207], 0x20
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5e0: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x22c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c5e2: mov word ptr [ebp + 0x22c], bx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5e9: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x251) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c5eb: mov word ptr [ebx + 0x251], di
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5f2: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x276) | 0) >>> 0, 0x204); // 83c5f4: mov word ptr [edi + 0x276], 0x204
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c5fd: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c5ff: mov word ptr [edi + 0x29b], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c606: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c608: mov word ptr [edi + 0x2c0], dx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c60f: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2e5) | 0) >>> 0, 0x40); // 83c611: mov word ptr [edi + 0x2e5], 0x40
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c61a: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x30a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c61c: mov word ptr [edi + 0x30a], si
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c623: mov esi, dword ptr [eax]
        R.m.w16(((R.esi + 0x32f) | 0) >>> 0, 0x20); // 83c625: mov word ptr [esi + 0x32f], 0x20
        pc = 0x83cab8; continue; // 83c62e: jmp 0x83cab8
      case 0x83c633:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c633: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c635: mov edx, 1
        R.esi = (0x810) | 0; // 83c63a: mov esi, 0x810
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c63f: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c643: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c645: mov word ptr [ecx + 0x26], si
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c649: mov edi, dword ptr [eax]
        R.ecx = (0x90) | 0; // 83c64b: mov ecx, 0x90
        R.m.w16(((R.edi + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c650: mov word ptr [edi + 0x4b], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c654: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x70) | 0) >>> 0, 0x404); // 83c656: mov word ptr [edi + 0x70], 0x404
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c65c: mov ebp, dword ptr [eax]
        R.edi = (0x204) | 0; // 83c65e: mov edi, 0x204
        R.m.w16(((R.ebp + 0x95) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c663: mov word ptr [ebp + 0x95], di
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c66a: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0xba) | 0) >>> 0, 0x104); // 83c66c: mov word ptr [ebp + 0xba], 0x104
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c675: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0xdf) | 0) >>> 0, 0x410); // 83c677: mov word ptr [ebp + 0xdf], 0x410
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c680: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x104) | 0) >>> 0, 0x208); // 83c682: mov word ptr [ebp + 0x104], 0x208
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c68b: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x129) | 0) >>> 0, 0x110); // 83c68d: mov word ptr [ebp + 0x129], 0x110
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c696: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x14e) | 0) >>> 0, 0x440); // 83c698: mov word ptr [ebp + 0x14e], 0x440
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6a1: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x173) | 0) >>> 0, 0x140); // 83c6a3: mov word ptr [ebp + 0x173], 0x140
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6ac: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x198) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c6ae: mov word ptr [ebp + 0x198], bx
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6b5: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x1bd) | 0) >>> 0, 0x210); // 83c6b7: mov word ptr [ebp + 0x1bd], 0x210
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6c0: mov ebp, dword ptr [eax]
        R.m.w16(((R.ebp + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c6c2: mov word ptr [ebp + 0x1e2], cx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6c9: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x207) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c6cb: mov word ptr [ecx + 0x207], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6d2: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x22c) | 0) >>> 0, 0x240); // 83c6d4: mov word ptr [ecx + 0x22c], 0x240
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6dd: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x251) | 0) >>> 0, 0x220); // 83c6df: mov word ptr [ecx + 0x251], 0x220
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6e8: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x276) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c6ea: mov word ptr [ecx + 0x276], di
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6f1: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x29b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83c6f3: mov word ptr [ecx + 0x29b], bx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c6fa: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c6fc: mov word ptr [ecx + 0x2c0], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c703: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x2e5) | 0) >>> 0, 0x40); // 83c705: mov word ptr [ecx + 0x2e5], 0x40
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c70e: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x30a) | 0) >>> 0, 0x4); // 83c710: mov word ptr [ecx + 0x30a], 4
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c719: mov esi, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c71b: mov ecx, 0x10
        pc = 0x83cab1; continue; // 83c720: jmp 0x83cab1
      case 0x83c725:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c725: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c727: mov edx, 1
        R.ebp = (0x220) | 0; // 83c72c: mov ebp, 0x220
        R.esi = (0x4) | 0; // 83c731: mov esi, 4
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c736: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c73a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x804); // 83c73c: mov word ptr [ecx + 0x26], 0x804
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c742: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x84); // 83c744: mov word ptr [ecx + 0x4b], 0x84
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c74a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c74c: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c752: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x104); // 83c754: mov word ptr [ecx + 0x95], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c75d: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x208); // 83c75f: mov word ptr [ecx + 0xba], 0x208
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c768: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 83c76a: mov word ptr [ecx + 0xdf], bp
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c771: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x410); // 83c773: mov word ptr [ecx + 0x104], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c77c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83c77e: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c787: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x140); // 83c789: mov word ptr [ecx + 0x14e], 0x140
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c792: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x440); // 83c794: mov word ptr [ecx + 0x173], 0x440
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c79d: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c79f: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7a6: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c7a8: mov word ptr [ecx + 0x1bd], si
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7af: mov edi, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c7b1: mov ecx, 0x10
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c7b6: mov word ptr [edi + 0x1e2], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7bd: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x207) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c7bf: mov word ptr [edi + 0x207], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7c6: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x22c) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 83c7c8: mov word ptr [edi + 0x22c], bp
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7cf: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x251) | 0) >>> 0, 0x240); // 83c7d1: mov word ptr [edi + 0x251], 0x240
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7da: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x276) | 0) >>> 0, 0x204); // 83c7dc: mov word ptr [edi + 0x276], 0x204
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7e5: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c7e7: mov word ptr [edi + 0x29b], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7ee: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c7f0: mov word ptr [edi + 0x2c0], dx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c7f7: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2e5) | 0) >>> 0, 0x40); // 83c7f9: mov word ptr [edi + 0x2e5], 0x40
        pc = 0x83caa6; continue; // 83c802: jmp 0x83caa6
      case 0x83c807:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c807: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c809: mov edx, 1
        R.edi = (0x240) | 0; // 83c80e: mov edi, 0x240
        R.esi = (0x4) | 0; // 83c813: mov esi, 4
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c818: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c81c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x804); // 83c81e: mov word ptr [ecx + 0x26], 0x804
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c824: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x84); // 83c826: mov word ptr [ecx + 0x4b], 0x84
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c82c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c82e: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c834: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x104); // 83c836: mov word ptr [ecx + 0x95], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c83f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x810); // 83c841: mov word ptr [ecx + 0xba], 0x810
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c84a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x90); // 83c84c: mov word ptr [ecx + 0xdf], 0x90
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c855: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x410); // 83c857: mov word ptr [ecx + 0x104], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c860: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83c862: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c86b: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x210); // 83c86d: mov word ptr [ecx + 0x14e], 0x210
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c876: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c878: mov word ptr [ecx + 0x173], di
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c87f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c881: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c888: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c88a: mov word ptr [ecx + 0x1bd], si
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c891: mov ebx, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c893: mov ecx, 0x10
        R.m.w16(((R.ebx + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c898: mov word ptr [ebx + 0x1e2], cx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c89f: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x207) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c8a1: mov word ptr [ebx + 0x207], cx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8a8: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x22c) | 0) >>> 0, 0x220); // 83c8aa: mov word ptr [ebx + 0x22c], 0x220
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8b3: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x251) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c8b5: mov word ptr [ebx + 0x251], di
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8bc: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x276) | 0) >>> 0, 0x204); // 83c8be: mov word ptr [edi + 0x276], 0x204
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8c7: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c8c9: mov word ptr [edi + 0x29b], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8d0: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c8d2: mov word ptr [edi + 0x2c0], dx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8d9: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2e5) | 0) >>> 0, 0x40); // 83c8db: mov word ptr [edi + 0x2e5], 0x40
        pc = 0x83caa6; continue; // 83c8e4: jmp 0x83caa6
      case 0x83c8e9:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8e9: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c8eb: mov edx, 1
        R.edi = (0x204) | 0; // 83c8f0: mov edi, 0x204
        R.esi = (0x4) | 0; // 83c8f5: mov esi, 4
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c8fa: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c8fe: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c900: mov word ptr [ecx + 0x26], di
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c904: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x404); // 83c906: mov word ptr [ecx + 0x4b], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c90c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x104); // 83c90e: mov word ptr [ecx + 0x70], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c914: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x810); // 83c916: mov word ptr [ecx + 0x95], 0x810
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c91f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x90); // 83c921: mov word ptr [ecx + 0xba], 0x90
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c92a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x410); // 83c92c: mov word ptr [ecx + 0xdf], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c935: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x110); // 83c937: mov word ptr [ecx + 0x104], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c940: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x210); // 83c942: mov word ptr [ecx + 0x129], 0x210
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c94b: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x140); // 83c94d: mov word ptr [ecx + 0x14e], 0x140
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c956: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x440); // 83c958: mov word ptr [ecx + 0x173], 0x440
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c961: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c963: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c96a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83c96c: mov word ptr [ecx + 0x1bd], si
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c973: mov ebx, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83c975: mov ecx, 0x10
        R.m.w16(((R.ebx + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c97a: mov word ptr [ebx + 0x1e2], cx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c981: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x207) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c983: mov word ptr [ebx + 0x207], cx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c98a: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x22c) | 0) >>> 0, 0x220); // 83c98c: mov word ptr [ebx + 0x22c], 0x220
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c995: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x251) | 0) >>> 0, 0x240); // 83c997: mov word ptr [ebx + 0x251], 0x240
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9a0: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x276) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83c9a2: mov word ptr [ebx + 0x276], di
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9a9: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83c9ab: mov word ptr [edi + 0x29b], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9b2: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c9b4: mov word ptr [edi + 0x2c0], dx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9bb: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x2e5) | 0) >>> 0, 0x40); // 83c9bd: mov word ptr [edi + 0x2e5], 0x40
        pc = 0x83caa6; continue; // 83c9c6: jmp 0x83caa6
      case 0x83c9cb:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9cb: mov ecx, dword ptr [eax]
        R.edx = (0x1) | 0; // 83c9cd: mov edx, 1
        R.esi = (0x4) | 0; // 83c9d2: mov esi, 4
        R.m.w16(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83c9d7: mov word ptr [ecx + 1], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9db: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x804); // 83c9dd: mov word ptr [ecx + 0x26], 0x804
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9e3: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x4b) | 0) >>> 0, 0x84); // 83c9e5: mov word ptr [ecx + 0x4b], 0x84
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9eb: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x70) | 0) >>> 0, 0x404); // 83c9ed: mov word ptr [ecx + 0x70], 0x404
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9f3: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x95) | 0) >>> 0, 0x104); // 83c9f5: mov word ptr [ecx + 0x95], 0x104
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83c9fe: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xba) | 0) >>> 0, 0x810); // 83ca00: mov word ptr [ecx + 0xba], 0x810
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca09: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0xdf) | 0) >>> 0, 0x90); // 83ca0b: mov word ptr [ecx + 0xdf], 0x90
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca14: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x104) | 0) >>> 0, 0x410); // 83ca16: mov word ptr [ecx + 0x104], 0x410
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca1f: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x129) | 0) >>> 0, 0x110); // 83ca21: mov word ptr [ecx + 0x129], 0x110
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca2a: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x14e) | 0) >>> 0, 0x440); // 83ca2c: mov word ptr [ecx + 0x14e], 0x440
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca35: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x173) | 0) >>> 0, 0x140); // 83ca37: mov word ptr [ecx + 0x173], 0x140
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca40: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x198) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83ca42: mov word ptr [ecx + 0x198], si
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca49: mov ecx, dword ptr [eax]
        R.m.w16(((R.ecx + 0x1bd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 83ca4b: mov word ptr [ecx + 0x1bd], bx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca52: mov edi, dword ptr [eax]
        R.ecx = (0x10) | 0; // 83ca54: mov ecx, 0x10
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83ca59: mov word ptr [edi + 0x1e2], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca60: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x207) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83ca62: mov word ptr [edi + 0x207], cx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca69: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x22c) | 0) >>> 0, 0x20); // 83ca6b: mov word ptr [edi + 0x22c], 0x20
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca74: mov ebx, dword ptr [eax]
        R.edi = (0x40) | 0; // 83ca76: mov edi, 0x40
        R.m.w16(((R.ebx + 0x251) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83ca7b: mov word ptr [ebx + 0x251], di
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca82: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x276) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83ca84: mov word ptr [ebx + 0x276], si
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca8b: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x29b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83ca8d: mov word ptr [ebx + 0x29b], cx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca94: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x2c0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83ca96: mov word ptr [ebx + 0x2c0], dx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ca9d: mov ebx, dword ptr [eax]
        R.m.w16(((R.ebx + 0x2e5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 83ca9f: mov word ptr [ebx + 0x2e5], di
        pc = 0x83caa6; continue;
      case 0x83caa6:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83caa6: mov edi, dword ptr [eax]
        R.m.w16(((R.edi + 0x30a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 83caa8: mov word ptr [edi + 0x30a], si
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83caaf: mov esi, dword ptr [eax]
        pc = 0x83cab1; continue;
      case 0x83cab1:
        R.m.w16(((R.esi + 0x32f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83cab1: mov word ptr [esi + 0x32f], cx
        pc = 0x83cab8; continue;
      case 0x83cab8:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83cab8: mov esi, dword ptr [eax]
        R.edi = (R.pop()) | 0; // 83caba: pop edi
        R.m.w16(((R.esi + 0x354) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83cabb: mov word ptr [esi + 0x354], cx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83cac2: mov eax, dword ptr [eax]
        R.esi = (R.pop()) | 0; // 83cac4: pop esi
        R.ebp = (R.pop()) | 0; // 83cac5: pop ebp
        R.m.w16(((R.eax + 0x379) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83cac6: mov word ptr [eax + 0x379], dx
        R.ebx = (R.pop()) | 0; // 83cacd: pop ebx
        R.ecx = (R.pop()) | 0; // 83cace: pop ecx
        return R.ret(1); // 83cacf: ret 4
      default: throw new Error(`f_83c090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
