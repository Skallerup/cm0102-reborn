// 0x51cb90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 522950=2tc, 549ef0=2tc, 54a3f0=0t, 54c5b0=2tc, 5aa680=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 85c260=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51cb90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51cb90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51cb90:
        R.push(0xffffffff); // 51cb90: push -1
        R.push(0x957711); // 51cb92: push 0x957711
        R.eax = (0) | 0; // 51cb97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51cb9d: push eax
        /* fs */ // 51cb9e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x150, 32)) | 0; // 51cba5: sub esp, 0x150
        R.push((R.ebx >>> 0)); // 51cbab: push ebx
        R.push((R.ebp >>> 0)); // 51cbac: push ebp
        R.push((R.esi >>> 0)); // 51cbad: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51cbae: mov esi, ecx
        R.ebx = (R.m.u32(((R.esp + 0x16c) | 0) >>> 0)) | 0; // 51cbb0: mov ebx, dword ptr [esp + 0x16c]
        R.push((R.edi >>> 0)); // 51cbb7: push edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51cbb8: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51cbbb: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 51cbbd: mov dword ptr [esp + 0x68], ecx
        R.ecx = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 51cbc1: mov ecx, dword ptr [esp + 0x174]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 51cbc8: cmp cx, -1
        if (!R.zf) { pc = 0x51cc32; continue; } // 51cbcc: jne 0x51cc32
        pc = 0x51cbce; continue;
      case 0x51cbce:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51cbce: movsx eax, bx
        R.edi = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51cbd1: mov edi, dword ptr [esi + 0xa3]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51cbd7: xor edx, edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51cbd9: lea ecx, [eax + eax*2]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51cbdc: lea ecx, [eax + ecx*4]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx * 8 + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cbdf: mov bp, word ptr [edi + ecx*8 + 0x1a]
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 51cbe4: test bp, bp
        if (R.cLE) { pc = 0x51cc2b; continue; } // 51cbe7: jle 0x51cc2b
        pc = 0x51cbe9; continue;
      case 0x51cbe9:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51cbe9: mov ecx, dword ptr [esi + 0xad]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 51cbef: mov edi, dword ptr [ecx + eax*4]
        pc = 0x51cbf2; continue;
      case 0x51cbf2:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51cbf2: movsx eax, dx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51cbf5: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51cbf8: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51cbfb: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51cbfd: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51cbff: mov al, byte ptr [ecx + edi + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 51cc03: cmp al, 1
        if (R.zf) { pc = 0x51cc18; continue; } // 51cc05: je 0x51cc18
        pc = 0x51cc07; continue;
      case 0x51cc07:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 51cc07: cmp al, 2
        if (R.zf) { pc = 0x51cc21; continue; } // 51cc09: je 0x51cc21
        pc = 0x51cc0b; continue;
      case 0x51cc0b:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 51cc0b: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 51cc0c: cmp dx, bp
        if (R.cL) { pc = 0x51cbf2; continue; } // 51cc0f: jl 0x51cbf2
        pc = 0x51cc11; continue;
      case 0x51cc11:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51cc11: xor eax, eax
        pc = 0x51d2ab; continue; // 51cc13: jmp 0x51d2ab
      case 0x51cc18:
        R.ecx = ((R.edx >>> 0)) | 0; // 51cc18: mov ecx, edx
        R.eax = (0x1) | 0; // 51cc1a: mov eax, 1
        pc = 0x51cc25; continue; // 51cc1f: jmp 0x51cc25
      case 0x51cc21:
        R.ecx = ((R.edx >>> 0)) | 0; // 51cc21: mov ecx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51cc23: xor eax, eax
        pc = 0x51cc25; continue;
      case 0x51cc25:
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51cc25: cmp dx, -1
        if (!R.zf) { pc = 0x51cc39; continue; } // 51cc29: jne 0x51cc39
        pc = 0x51cc2b; continue;
      case 0x51cc2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51cc2b: xor eax, eax
        pc = 0x51d2ab; continue; // 51cc2d: jmp 0x51d2ab
      case 0x51cc32:
        R.eax = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 51cc32: mov eax, dword ptr [esp + 0x178]
        pc = 0x51cc39; continue;
      case 0x51cc39:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51cc39: test eax, eax
        if (R.zf) { pc = 0x51cc60; continue; } // 51cc3b: je 0x51cc60
        pc = 0x51cc3d; continue;
      case 0x51cc3d:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51cc3d: movsx eax, cx
        R.esi = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51cc40: mov esi, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51cc46: lea ecx, [eax + eax*2]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51cc49: movsx edx, bx
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51cc4c: lea ecx, [ecx + ecx*8]
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 51cc4f: mov edx, dword ptr [esi + edx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51cc52: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51cc54: sub ecx, eax
        R.m.w8(((R.edx + R.ecx + 0x34) | 0) >>> 0, 0x2); // 51cc56: mov byte ptr [edx + ecx + 0x34], 2
        pc = 0x51d2a6; continue; // 51cc5b: jmp 0x51d2a6
      case 0x51cc60:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51cc60: movsx eax, cx
        R.ebp = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51cc63: movsx ebp, bx
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 51cc66: lea edi, [eax + eax*2]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 51cc69: lea edi, [edi + edi*8]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51cc6c: shl edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 51cc6e: sub edi, eax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51cc70: mov eax, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 51cc76: mov edx, dword ptr [eax + ebp*4]
        R.m.w8(((R.edx + R.edi + 0x34) | 0) >>> 0, 0x3); // 51cc79: mov byte ptr [edx + edi + 0x34], 3
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51cc7e: mov eax, dword ptr [esi + 0xad]
        R.edx = (((R.eax + R.ebp * 4) | 0)) | 0; // 51cc84: lea edx, [eax + ebp*4]
        R.eax = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 51cc87: mov eax, dword ptr [eax + ebp*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 51cc8a: add eax, edi
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0xffff, 16); // 51cc8c: cmp word ptr [eax], -1
        if (R.zf) { pc = 0x51d29d; continue; } // 51cc90: je 0x51d29d
        pc = 0x51cc96; continue;
      case 0x51cc96:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0xffff, 16); // 51cc96: cmp word ptr [eax + 2], -1
        if (R.zf) { pc = 0x51d29d; continue; } // 51cc9b: je 0x51d29d
        pc = 0x51cca1; continue;
      case 0x51cca1:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51cca1: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51cca4: test eax, eax
        if (R.zf) { pc = 0x51ccb4; continue; } // 51cca6: je 0x51ccb4
        pc = 0x51cca8; continue;
      case 0x51cca8:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51cca8: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 51ccaa: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 51ccae: mov dword ptr [esp + 0x18], ecx
        pc = 0x51ccc4; continue; // 51ccb2: jmp 0x51ccc4
      case 0x51ccb4:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xffffffff); // 51ccb4: mov dword ptr [esp + 0x18], 0xffffffff
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 51ccbc: mov dword ptr [esp + 0x2c], 0
        pc = 0x51ccc4; continue;
      case 0x51ccc4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ccc4: mov ax, word ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ccc8: mov cx, word ptr [esi + 0x3a]
        R.m.w16(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51cccc: mov word ptr [esp + 0x44], ax
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 51ccd1: lea eax, [ebp + ebp*2]
        R.m.w16(((R.esp + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ccd5: mov word ptr [esp + 0x4a], cx
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51ccda: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = (((R.ebp + R.eax * 4) | 0)) | 0; // 51cce0: lea ebx, [ebp + eax*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x3, 32)) | 0; // 51cce4: shl ebx, 3
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 51cce7: mov dword ptr [esp + 0x10], ebx
        R.eax = (((R.ebx + R.ecx) | 0)) | 0; // 51cceb: lea eax, [ebx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ccee: mov cl, byte ptr [ebx + ecx + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 51ccf2: cmp cl, 2
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ccf5: mov cx, word ptr [eax + 7]
        if (!R.zf) { pc = 0x51ccff; continue; } // 51ccf9: jne 0x51ccff
        pc = 0x51ccfb; continue;
      case 0x51ccfb:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0x3, 16)) & 0xffff) << 0)) | 0; // 51ccfb: add cx, 3
        pc = 0x51ccff; continue;
      case 0x51ccff:
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ccff: mov word ptr [esp + 0x48], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cd04: mov cx, word ptr [eax + 9]
        R.m.w16(((R.esp + 0x4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51cd08: mov word ptr [esp + 0x4c], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51cd0d: mov cl, byte ptr [eax + 0x17]
        R.m.w8(((R.esp + 0x52) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51cd10: mov byte ptr [esp + 0x52], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cd14: mov cx, word ptr [eax + 0xb]
        R.m.w16(((R.esp + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51cd18: mov word ptr [esp + 0x4e], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cd1d: mov cx, word ptr [eax + 0xd]
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x65) | 0) >>> 0) & 0xf4ff, 16)); // 51cd21: and word ptr [esp + 0x65], 0xf4ff
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51cd28: mov word ptr [esp + 0x50], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51cd2d: mov cl, byte ptr [esi + 0x44]
        R.m.w8(((R.esp + 0x5b) | 0) >>> 0, 0xff); // 51cd30: mov byte ptr [esp + 0x5b], 0xff
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, 0xff); // 51cd35: mov byte ptr [esp + 0x5c], 0xff
        R.m.w8(((R.esp + 0x63) | 0) >>> 0, 0xff); // 51cd3a: mov byte ptr [esp + 0x63], 0xff
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0xff); // 51cd3f: mov byte ptr [esp + 0x64], 0xff
        R.m.w8(((R.esp + 0x5d) | 0) >>> 0, 0xff); // 51cd44: mov byte ptr [esp + 0x5d], 0xff
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, 0xff); // 51cd49: mov byte ptr [esp + 0x5e], 0xff
        R.m.w8(((R.esp + 0x5f) | 0) >>> 0, 0xff); // 51cd4e: mov byte ptr [esp + 0x5f], 0xff
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0xff); // 51cd53: mov byte ptr [esp + 0x60], 0xff
        R.m.w8(((R.esp + 0x61) | 0) >>> 0, 0xff); // 51cd58: mov byte ptr [esp + 0x61], 0xff
        R.m.w8(((R.esp + 0x62) | 0) >>> 0, 0xff); // 51cd5d: mov byte ptr [esp + 0x62], 0xff
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 51cd62: mov dword ptr [esp + 0x20], 0xffffffff
        R.m.w8(((R.esp + 0x5a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51cd6a: mov byte ptr [esp + 0x5a], cl
        R.m.w8(((R.esp + 0x55) | 0) >>> 0, 0x0); // 51cd6e: mov byte ptr [esp + 0x55], 0
        R.m.w8(((R.esp + 0x56) | 0) >>> 0, 0x0); // 51cd73: mov byte ptr [esp + 0x56], 0
        R.m.w8(((R.esp + 0x53) | 0) >>> 0, 0xff); // 51cd78: mov byte ptr [esp + 0x53], 0xff
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x1); // 51cd7d: mov byte ptr [esp + 0x58], 1
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, 0x1); // 51cd82: mov byte ptr [esp + 0x59], 1
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 51cd87: cmp byte ptr [eax + 0x21], 2
        if (!R.cL) { pc = 0x51cdd7; continue; } // 51cd8b: jge 0x51cdd7
        pc = 0x51cd8d; continue;
      case 0x51cd8d:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51cd8d: mov eax, dword ptr [esp + 0x50]
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 51cd91: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51cd96: test ax, ax
        if (R.zf) { pc = 0x51cdd7; continue; } // 51cd99: je 0x51cdd7
        pc = 0x51cd9b; continue;
      case 0x51cd9b:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51cd9b: mov ecx, dword ptr [edx]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51cd9d: xor ebx, ebx
        R.edx = (((R.m.u16(((R.edi + R.ecx + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51cd9f: movsx edx, word ptr [edi + ecx + 2]
        R.eax = (((R.edi + R.ecx) | 0)) | 0; // 51cda4: lea eax, [edi + ecx]
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51cda7: mov ecx, dword ptr [esi + 0xa7]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51cdad: lea edx, [edx + edx*2]
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 51cdb0: movsx eax, word ptr [eax]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51cdb3: lea eax, [eax + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51cdb6: mov al, byte ptr [ecx + eax*2 + 4]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.ecx + R.edx * 2 + 0x4) | 0) >>> 0), 8); // 51cdba: cmp al, byte ptr [ecx + edx*2 + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51cdbe: setge bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 51cdc1: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xfffff800, 32)) | 0; // 51cdc2: and ebx, 0xfffff800
        R.ebx = (R.add((R.ebx >>> 0), 0x1000, 32)) | 0; // 51cdc8: add ebx, 0x1000
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 51cdce: mov word ptr [esp + 0x50], bx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51cdd3: mov ebx, dword ptr [esp + 0x10]
        pc = 0x51cdd7; continue;
      case 0x51cdd7:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 51cdd7: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 51cdd9: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 51cddd: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 51cdde: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x7c) | 0) >>> 0)); // 51cde0: call dword ptr [edx + 0x7c]
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51cde3: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (((R.ebx + R.ecx) | 0)) | 0; // 51cde9: lea eax, [ebx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51cdec: mov cl, byte ptr [ebx + ecx + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 51cdf0: cmp cl, 2
        if (!R.cL) { pc = 0x51ce03; continue; } // 51cdf3: jge 0x51ce03
        pc = 0x51cdf5; continue;
      case 0x51cdf5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51cdf5: mov cl, byte ptr [eax + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51cdf8: test cl, cl
        if (R.cLE) { pc = 0x51ce03; continue; } // 51cdfa: jle 0x51ce03
        pc = 0x51cdfc; continue;
      case 0x51cdfc:
        R.m.w8(((R.esp + 0x66) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x66) | 0) >>> 0) | 0x4, 8)); // 51cdfc: or byte ptr [esp + 0x66], 4
        pc = 0x51ce0a; continue; // 51ce01: jmp 0x51ce0a
      case 0x51ce03:
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x65) | 0) >>> 0) & 0xfbff, 16)); // 51ce03: and word ptr [esp + 0x65], 0xfbff
        pc = 0x51ce0a; continue;
      case 0x51ce0a:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51ce0a: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.edx + R.ebp * 4) | 0)) | 0; // 51ce10: lea ecx, [edx + ebp*4]
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51ce13: mov edx, dword ptr [esi + 0xa7]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51ce19: mov dword ptr [esp + 0x10], ecx
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51ce1d: mov ecx, dword ptr [ecx]
        R.ecx = (((R.m.u16(((R.edi + R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ce1f: movsx ecx, word ptr [edi + ecx]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51ce23: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 51ce26: mov ecx, dword ptr [edx + ecx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51ce29: test ecx, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 51ce2b: mov dword ptr [esp + 0x34], ecx
        if (R.zf) { pc = 0x51ce39; continue; } // 51ce2f: je 0x51ce39
        pc = 0x51ce31; continue;
      case 0x51ce31:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51ce31: mov ecx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51ce33: mov dword ptr [esp + 0x24], ecx
        pc = 0x51ce41; continue; // 51ce37: jmp 0x51ce41
      case 0x51ce39:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 51ce39: mov dword ptr [esp + 0x24], 0xffffffff
        pc = 0x51ce41; continue;
      case 0x51ce41:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51ce41: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51ce45: mov ecx, dword ptr [ecx]
        R.ecx = (((R.m.u16(((R.edi + R.ecx + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ce47: movsx ecx, word ptr [edi + ecx + 2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51ce4c: lea ecx, [ecx + ecx*2]
        R.edx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 51ce4f: mov edx, dword ptr [edx + ecx*2]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51ce52: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51ce54: cmp edx, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 51ce56: mov dword ptr [esp + 0x38], edx
        if (R.zf) { pc = 0x51ce64; continue; } // 51ce5a: je 0x51ce64
        pc = 0x51ce5c; continue;
      case 0x51ce5c:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51ce5c: mov edx, dword ptr [edx]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 51ce5e: mov dword ptr [esp + 0x28], edx
        pc = 0x51ce6c; continue; // 51ce62: jmp 0x51ce6c
      case 0x51ce64:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 51ce64: mov dword ptr [esp + 0x28], 0xffffffff
        pc = 0x51ce6c; continue;
      case 0x51ce6c:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51ce6c: movsx dx, byte ptr [eax + 5]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ce71: mov di, word ptr [esi + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 51ce75: add edx, edi
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ce77: mov word ptr [esp + 0x40], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ce7c: mov dx, word ptr [eax + 3]
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ce80: mov word ptr [esp + 0x42], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ce85: mov dl, byte ptr [eax + 6]
        R.m.w8(((R.esp + 0x57) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51ce88: mov byte ptr [esp + 0x57], dl
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ce8c: movsx edx, word ptr [esi + 0x3c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 51ce90: dec edx
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 51ce91: cmp ebp, edx
        if (!R.cL) { pc = 0x51ceac; continue; } // 51ce93: jge 0x51ceac
        pc = 0x51ce95; continue;
      case 0x51ce95:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x6b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ce95: mov cx, word ptr [eax + 0x6b]
        R.m.w16(((R.esp + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ce99: mov word ptr [esp + 0x3e], cx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x6d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51ce9e: movsx dx, byte ptr [eax + 0x6d]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 51cea3: add edx, edi
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51cea5: mov word ptr [esp + 0x3c], dx
        pc = 0x51ceb6; continue; // 51ceaa: jmp 0x51ceb6
      case 0x51ceac:
        R.m.w16(((R.esp + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ceac: mov word ptr [esp + 0x3e], cx
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ceb1: mov word ptr [esp + 0x3c], cx
        pc = 0x51ceb6; continue;
      case 0x51ceb6:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 51ceb6: mov ecx, dword ptr [esi + 0x24]
        R.eax = (R.m.u32(((R.eax + 0x13) | 0) >>> 0)) | 0; // 51ceb9: mov eax, dword ptr [eax + 0x13]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 51cebc: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 51cec0: push ecx
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 51cec1: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.edx >>> 0)); // 51cec7: push edx
        R.push((R.eax >>> 0)); // 51cec8: push eax
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 51cec9: call 0x85c260
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 51cece: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51ced4: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x42) | 0) >>> 0)) | 0; // 51ced8: mov eax, dword ptr [esp + 0x42]
        R.edi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 51cedc: mov edi, dword ptr [0xae2c90]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 51cee2: mov dword ptr [esp + 0x14], ecx
        R.push((R.edx >>> 0)); // 51cee6: push edx
        R.push((R.eax >>> 0)); // 51cee7: push eax
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51cee8: lea ecx, [esp + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 51ceef: mov dword ptr [esp + 0x18], edi
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51cef3: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cef8: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cefc: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51cf01: cmp dx, cx
        if (!R.cf) { pc = 0x51cf0d; continue; } // 51cf04: jae 0x51cf0d
        pc = 0x51cf06; continue;
      case 0x51cf06:
        R.eax = (0x1) | 0; // 51cf06: mov eax, 1
        pc = 0x51cf1d; continue; // 51cf0b: jmp 0x51cf1d
      case 0x51cf0d:
        if (R.cBE) { pc = 0x51cf13; continue; } // 51cf0d: jbe 0x51cf13
        pc = 0x51cf0f; continue;
      case 0x51cf0f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51cf0f: xor eax, eax
        pc = 0x51cf1d; continue; // 51cf11: jmp 0x51cf1d
      case 0x51cf13:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51cf13: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 51cf15: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51cf18: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 51cf1b: mov eax, ecx
        pc = 0x51cf1d; continue;
      case 0x51cf1d:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51cf1d: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 51cf1f: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51cf22: test al, al
        if (R.zf) { pc = 0x51cf4b; continue; } // 51cf24: je 0x51cf4b
        pc = 0x51cf26; continue;
      case 0x51cf26:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 51cf26: lea edx, [esp + 0x10]
        R.push(0x1); // 51cf2a: push 1
        R.push((R.edx >>> 0)); // 51cf2c: push edx
        R.ecx = (0xae2c90) | 0; // 51cf2d: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51cf32: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cf37: mov ax, word ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cf3c: mov cx, word ptr [esp + 0x12]
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51cf41: mov word ptr [esp + 0x42], ax
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51cf46: mov word ptr [esp + 0x40], cx
        pc = 0x51cf4b; continue;
      case 0x51cf4b:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51cf4b: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 51cf51: lea edx, [esp + 0x18]
        R.push(0x1); // 51cf55: push 1
        R.push((R.edx >>> 0)); // 51cf57: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 51cf58: call 0x5aa680
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51cf5d: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51cf61: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 51cf67: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51cf68: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51cf6d: test eax, eax
        if (!R.zf) { pc = 0x51cf89; continue; } // 51cf6f: jne 0x51cf89
        pc = 0x51cf71; continue;
      case 0x51cf71:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 51cf71: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 51cf75: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51cf76: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51cf7c: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51cf81: test eax, eax
        if (R.zf) { pc = 0x51d0f0; continue; } // 51cf83: je 0x51d0f0
        pc = 0x51cf89; continue;
      case 0x51cf89:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51cf89: mov edx, dword ptr [esi + 0xa3]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + R.edx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51cf8f: mov ax, word ptr [ebx + edx + 0xd]
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 51cf94: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51cf99: test ax, ax
        if (!R.zf) { pc = 0x51d0f0; continue; } // 51cf9c: jne 0x51d0f0
        pc = 0x51cfa2; continue;
      case 0x51cfa2:
        R.push(0x0); // 51cfa2: push 0
        R.push(0x14); // 51cfa4: push 0x14
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 51cfa6: lea ecx, [esp + 0x88]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 51cfad: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51cfb2: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x168) | 0) >>> 0, 0x0); // 51cfb5: mov dword ptr [esp + 0x168], 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51cfc0: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51cfc2: lea ecx, [esp + 0x80]
        R.push((R.edx >>> 0)); // 51cfc9: push edx
        R.push(0x0); // 51cfca: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51cfcc: call 0x785790
        R.eax = (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51cfd1: movsx eax, word ptr [esi + 0x3a]
        R.push((R.eax >>> 0)); // 51cfd5: push eax
        R.push(0x1); // 51cfd6: push 1
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 51cfd8: lea ecx, [esp + 0x88]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51cfdf: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51cfe4: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (((R.m.u16(((R.ebx + R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 51cfea: movsx edx, word ptr [ebx + ecx + 7]
        R.push((R.edx >>> 0)); // 51cfef: push edx
        R.push(0x2); // 51cff0: push 2
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 51cff2: lea ecx, [esp + 0x88]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51cff9: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51cffe: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51d004: xor ecx, ecx
        R.sub(R.m.u8(((R.ebx + R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 51d006: cmp byte ptr [ebx + eax + 0x21], 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 51d00b: sete cl
        R.push((R.ecx >>> 0)); // 51d00e: push ecx
        R.push(0x5); // 51d00f: push 5
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 51d011: lea ecx, [esp + 0x88]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d018: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51d01d: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d021: lea ecx, [esp + 0x80]
        R.push((R.edx >>> 0)); // 51d028: push edx
        R.push(0x6); // 51d029: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d02b: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x42) | 0) >>> 0)) | 0; // 51d030: mov eax, dword ptr [esp + 0x42]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d034: lea ecx, [esp + 0x80]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 51d03b: and eax, 0xffff
        R.push((R.eax >>> 0)); // 51d040: push eax
        R.push(0x7); // 51d041: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d043: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51d048: mov ecx, dword ptr [esp + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 51d04c: and ecx, 0xffff
        R.push((R.ecx >>> 0)); // 51d052: push ecx
        R.push(0x8); // 51d053: push 8
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 51d055: lea ecx, [esp + 0x88]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d05c: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51d061: mov edx, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51d065: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51d06b: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51d06c: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d071: test eax, eax
        if (R.zf) { pc = 0x51d08f; continue; } // 51d073: je 0x51d08f
        pc = 0x51d075; continue;
      case 0x51d075:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d075: mov eax, dword ptr [esp + 0x24]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d079: lea ecx, [esp + 0x80]
        R.push((R.eax >>> 0)); // 51d080: push eax
        R.push(0x3); // 51d081: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d083: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51d088: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 51d08c: push ecx
        pc = 0x51d0a7; continue; // 51d08d: jmp 0x51d0a7
      case 0x51d08f:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51d08f: mov edx, dword ptr [esp + 0x28]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d093: lea ecx, [esp + 0x80]
        R.push((R.edx >>> 0)); // 51d09a: push edx
        R.push(0x3); // 51d09b: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d09d: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d0a2: mov eax, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 51d0a6: push eax
        pc = 0x51d0a7; continue;
      case 0x51d0a7:
        R.push(0x4); // 51d0a7: push 4
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 51d0a9: lea ecx, [esp + 0x88]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51d0b0: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51d0b5: mov ecx, dword ptr [esp + 0x34]
        R.edx = (((R.esp + 0x80) | 0)) | 0; // 51d0b9: lea edx, [esp + 0x80]
        R.push((R.ecx >>> 0)); // 51d0c0: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51d0c1: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51d0c7: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51d0c8: call 0x7861e0
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 51d0cd: mov eax, dword ptr [esp + 0x38]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d0d1: lea ecx, [esp + 0x80]
        R.push((R.eax >>> 0)); // 51d0d8: push eax
        R.push((R.ecx >>> 0)); // 51d0d9: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51d0da: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51d0e0: call 0x7861e0
        R.m.w32(((R.esp + 0x168) | 0) >>> 0, 0xffffffff); // 51d0e5: mov dword ptr [esp + 0x168], 0xffffffff
        pc = 0x51d0f0; continue;
      case 0x51d0f0:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 51d0f0: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 51d0f6: mov eax, dword ptr [esp + 0x68]
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 51d0fa: cmp dword ptr [edx + eax*4], 0
        if (R.zf) { pc = 0x51d2a6; continue; } // 51d0fe: je 0x51d2a6
        pc = 0x51d104; continue;
      case 0x51d104:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d104: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (((R.ebx + R.ecx) | 0)) | 0; // 51d10a: lea eax, [ebx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51d10d: mov cl, byte ptr [ebx + ecx + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 51d111: cmp cl, 2
        if (!R.zf) { pc = 0x51d2a6; continue; } // 51d114: jne 0x51d2a6
        pc = 0x51d11a; continue;
      case 0x51d11a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51d11a: mov cl, byte ptr [eax + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51d11d: test cl, cl
        if (R.cLE) { pc = 0x51d128; continue; } // 51d11f: jle 0x51d128
        pc = 0x51d121; continue;
      case 0x51d121:
        R.m.w8(((R.esp + 0x66) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x66) | 0) >>> 0) | 0x4, 8)); // 51d121: or byte ptr [esp + 0x66], 4
        pc = 0x51d12f; continue; // 51d126: jmp 0x51d12f
      case 0x51d128:
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x65) | 0) >>> 0) & 0xfbff, 16)); // 51d128: and word ptr [esp + 0x65], 0xfbff
        pc = 0x51d12f; continue;
      case 0x51d12f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d12f: mov dx, word ptr [eax + 7]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x4, 16)) & 0xffff) << 0)) | 0; // 51d133: add dx, 4
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d137: mov word ptr [esp + 0x48], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d13c: mov dx, word ptr [eax + 3]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51d140: movsx cx, byte ptr [eax + 5]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51d145: add cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 51d149: push ecx
        R.push((R.edx >>> 0)); // 51d14a: push edx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 51d14b: lea ecx, [esp + 0x70]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51d14f: call 0x549ef0
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d154: mov eax, dword ptr [esi + 0xa3]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 51d15a: lea edx, [esp + 0x78]
        R.m.w32(((R.esp + 0x168) | 0) >>> 0, 0x1); // 51d15e: mov dword ptr [esp + 0x168], 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebx + R.eax + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d169: movzx cx, byte ptr [ebx + eax + 0x22]
        R.push((R.ecx >>> 0)); // 51d16f: push ecx
        R.push((R.edx >>> 0)); // 51d170: push edx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 51d171: lea ecx, [esp + 0x70]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51d175: call 0x54c5b0
        R.push((R.eax >>> 0)); // 51d17a: push eax
        R.eax = (((R.esp + 0x74) | 0)) | 0; // 51d17b: lea eax, [esp + 0x74]
        R.push((R.eax >>> 0)); // 51d17f: push eax
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 51d180: lea ecx, [esp + 0x70]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 51d184: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x6a) | 0) >>> 0)) | 0; // 51d189: mov ecx, dword ptr [esp + 0x6a]
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 51d18d: mov eax, dword ptr [esp + 0x68]
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51d191: mov word ptr [esp + 0x40], cx
        R.push((R.ecx >>> 0)); // 51d196: push ecx
        R.push((R.eax >>> 0)); // 51d197: push eax
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d198: lea ecx, [esp + 0x80]
        R.m.w16(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51d19f: mov word ptr [esp + 0x4a], ax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51d1a4: call 0x549ef0
        R.ecx = ((R.eax >>> 0)) | 0; // 51d1a9: mov ecx, eax
        R.m.w8(((R.esp + 0x168) | 0) >>> 0, 0x2); // 51d1ab: mov byte ptr [esp + 0x168], 2
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 51d1b3: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 51d1b8: cmp ax, 5
        R.m.w8(((R.esp + 0x168) | 0) >>> 0, 0x1); // 51d1bc: mov byte ptr [esp + 0x168], 1
        if (R.zf) { pc = 0x51d1d1; continue; } // 51d1c4: je 0x51d1d1
        pc = 0x51d1c6; continue;
      case 0x51d1c6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 51d1c6: cmp ax, 6
        R.m.w8(((R.esp + 0x57) | 0) >>> 0, 0x2); // 51d1ca: mov byte ptr [esp + 0x57], 2
        if (!R.zf) { pc = 0x51d1d6; continue; } // 51d1cf: jne 0x51d1d6
        pc = 0x51d1d1; continue;
      case 0x51d1d1:
        R.m.w8(((R.esp + 0x57) | 0) >>> 0, 0x1); // 51d1d1: mov byte ptr [esp + 0x57], 1
        pc = 0x51d1d6; continue;
      case 0x51d1d6:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51d1d6: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 51d1da: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51d1de: mov edx, dword ptr [esp + 0x28]
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x65) | 0) >>> 0) & 0xf4ff, 16)); // 51d1e2: and word ptr [esp + 0x65], 0xf4ff
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 51d1e9: mov dword ptr [esp + 0x38], eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d1ed: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 51d1f1: mov dword ptr [esp + 0x24], edx
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d1f5: mov edx, dword ptr [esi + 0xa3]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 51d1fb: mov dword ptr [esp + 0x28], eax
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 51d1ff: mov eax, dword ptr [esi + 0x24]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 51d202: mov dword ptr [esp + 0x34], ecx
        R.push((R.eax >>> 0)); // 51d206: push eax
        R.eax = (R.m.u32(((R.ebx + R.edx + 0x13) | 0) >>> 0)) | 0; // 51d207: mov eax, dword ptr [ebx + edx + 0x13]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 51d20b: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 51d20f: push ecx
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 51d210: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.eax >>> 0)); // 51d216: push eax
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 51d217: call 0x85c260
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 51d21c: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51d222: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x42) | 0) >>> 0)) | 0; // 51d226: mov eax, dword ptr [esp + 0x42]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 51d22a: mov esi, dword ptr [0xae2c90]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 51d230: mov dword ptr [esp + 0x14], ecx
        R.push((R.edx >>> 0)); // 51d234: push edx
        R.push((R.eax >>> 0)); // 51d235: push eax
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 51d236: lea ecx, [esp + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 51d23d: mov dword ptr [esp + 0x18], esi
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51d241: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d246: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d24a: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51d24f: cmp dx, cx
        if (R.cf) { pc = 0x51d289; continue; } // 51d252: jb 0x51d289
        pc = 0x51d254; continue;
      case 0x51d254:
        if (!R.cBE) { pc = 0x51d264; continue; } // 51d254: ja 0x51d264
        pc = 0x51d256; continue;
      case 0x51d256:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51d256: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 51d258: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51d25b: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 51d25e: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d260: test eax, eax
        if (!R.zf) { pc = 0x51d289; continue; } // 51d262: jne 0x51d289
        pc = 0x51d264; continue;
      case 0x51d264:
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 51d264: lea edx, [esp + 0x70]
        R.push(0x1); // 51d268: push 1
        R.push((R.edx >>> 0)); // 51d26a: push edx
        R.ecx = (0xae2c90) | 0; // 51d26b: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51d270: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d275: mov ax, word ptr [esp + 0x70]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d27a: mov cx, word ptr [esp + 0x72]
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51d27f: mov word ptr [esp + 0x42], ax
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51d284: mov word ptr [esp + 0x40], cx
        pc = 0x51d289; continue;
      case 0x51d289:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51d289: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 51d28f: lea edx, [esp + 0x18]
        R.push(0x1); // 51d293: push 1
        R.push((R.edx >>> 0)); // 51d295: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 51d296: call 0x5aa680
        pc = 0x51d2a6; continue; // 51d29b: jmp 0x51d2a6
      case 0x51d29d:
        R.push((R.ecx >>> 0)); // 51d29d: push ecx
        R.push((R.ebx >>> 0)); // 51d29e: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 51d29f: mov ecx, esi
        R.call(0x522950, { n: 2, thisEcx: true, calleeClean: true }); // 51d2a1: call 0x522950
        pc = 0x51d2a6; continue;
      case 0x51d2a6:
        R.eax = (0x1) | 0; // 51d2a6: mov eax, 1
        pc = 0x51d2ab; continue;
      case 0x51d2ab:
        R.ecx = (R.m.u32(((R.esp + 0x160) | 0) >>> 0)) | 0; // 51d2ab: mov ecx, dword ptr [esp + 0x160]
        R.edi = (R.pop()) | 0; // 51d2b2: pop edi
        R.esi = (R.pop()) | 0; // 51d2b3: pop esi
        R.ebp = (R.pop()) | 0; // 51d2b4: pop ebp
        R.ebx = (R.pop()) | 0; // 51d2b5: pop ebx
        /* fs */ // 51d2b6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x15c, 32)) | 0; // 51d2bd: add esp, 0x15c
        return R.ret(3); // 51d2c3: ret 0xc
      default: throw new Error(`f_51cb90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
