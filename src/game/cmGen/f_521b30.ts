// 0x521b30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_521b30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x521b30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x521b30:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 521b30: mov ax, word ptr [ecx + 0x3c]
        R.push((R.ebx >>> 0)); // 521b34: push ebx
        R.push((R.esi >>> 0)); // 521b35: push esi
        R.push((R.edi >>> 0)); // 521b36: push edi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 521b37: test ax, ax
        if (R.cLE) { pc = 0x521c76; continue; } // 521b3a: jle 0x521c76
        pc = 0x521b40; continue;
      case 0x521b40:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 521b40: movsx edx, ax
        R.esi = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 521b43: mov esi, dword ptr [ecx + 0xa3]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 521b49: lea edi, [edx + edx*2]
        R.edi = (((R.edx + R.edi * 4) | 0)) | 0; // 521b4c: lea edi, [edx + edi*4]
        R.sub(R.m.u16(((R.esi + R.edi * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 521b4f: cmp word ptr [esi + edi*8 - 0x61], 0x8c
        if (!R.zf) { pc = 0x521c76; continue; } // 521b56: jne 0x521c76
        pc = 0x521b5c; continue;
      case 0x521b5c:
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 521b5c: movsx eax, word ptr [esp + 0x14]
        R.edi = (((R.edx + -0x2) | 0)) | 0; // 521b61: lea edi, [edx - 2]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 521b64: cmp eax, edi
        if (!R.zf) { pc = 0x521bba; continue; } // 521b66: jne 0x521bba
        pc = 0x521b68; continue;
      case 0x521b68:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 521b68: movsx eax, word ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 521b6d: mov edx, dword ptr [ecx + 0xa7]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 521b73: lea eax, [eax + eax*2]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 521b76: lea eax, [edx + eax*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521b79: mov dl, byte ptr [eax + 5]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 521b7c: cmp dl, 1
        if (!R.zf) { pc = 0x521b99; continue; } // 521b7f: jne 0x521b99
        pc = 0x521b81; continue;
      case 0x521b81:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521b81: mov bl, byte ptr [ecx + 0x44]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 521b84: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521b86: mov edx, dword ptr [ecx]
        R.push(0x1); // 521b88: push 1
        R.push(0x1); // 521b8a: push 1
        R.push(0x1); // 521b8c: push 1
        R.push((R.ebx >>> 0)); // 521b8e: push ebx
        R.push((R.eax >>> 0)); // 521b8f: push eax
        R.callInd(R.m.u32(((R.edx + 0x68) | 0) >>> 0)); // 521b90: call dword ptr [edx + 0x68]
        R.edi = (R.pop()) | 0; // 521b93: pop edi
        R.esi = (R.pop()) | 0; // 521b94: pop esi
        R.ebx = (R.pop()) | 0; // 521b95: pop ebx
        return R.ret(2); // 521b96: ret 8
      case 0x521b99:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 521b99: cmp dl, 2
        if (!R.zf) { pc = 0x521d54; continue; } // 521b9c: jne 0x521d54
        pc = 0x521ba2; continue;
      case 0x521ba2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521ba2: mov bl, byte ptr [ecx + 0x44]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 521ba5: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521ba7: mov edx, dword ptr [ecx]
        R.push(0x2); // 521ba9: push 2
        R.push(0x2); // 521bab: push 2
        R.push(0x2); // 521bad: push 2
        R.push((R.ebx >>> 0)); // 521baf: push ebx
        R.push((R.eax >>> 0)); // 521bb0: push eax
        R.callInd(R.m.u32(((R.edx + 0x68) | 0) >>> 0)); // 521bb1: call dword ptr [edx + 0x68]
        R.edi = (R.pop()) | 0; // 521bb4: pop edi
        R.esi = (R.pop()) | 0; // 521bb5: pop esi
        R.ebx = (R.pop()) | 0; // 521bb6: pop ebx
        return R.ret(2); // 521bb7: ret 8
      case 0x521bba:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 521bba: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 521bbb: cmp eax, edx
        if (!R.zf) { pc = 0x521c11; continue; } // 521bbd: jne 0x521c11
        pc = 0x521bbf; continue;
      case 0x521bbf:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 521bbf: movsx eax, word ptr [esp + 0x10]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 521bc4: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 521bc7: mov eax, dword ptr [ecx + 0xa7]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 521bcd: lea eax, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521bd0: mov dl, byte ptr [eax + 5]
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 521bd3: cmp dl, 3
        if (!R.zf) { pc = 0x521bf0; continue; } // 521bd6: jne 0x521bf0
        pc = 0x521bd8; continue;
      case 0x521bd8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521bd8: mov bl, byte ptr [ecx + 0x44]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 521bdb: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521bdd: mov edx, dword ptr [ecx]
        R.push(0x3); // 521bdf: push 3
        R.push(0x3); // 521be1: push 3
        R.push(0x3); // 521be3: push 3
        R.push((R.ebx >>> 0)); // 521be5: push ebx
        R.push((R.eax >>> 0)); // 521be6: push eax
        R.callInd(R.m.u32(((R.edx + 0x68) | 0) >>> 0)); // 521be7: call dword ptr [edx + 0x68]
        R.edi = (R.pop()) | 0; // 521bea: pop edi
        R.esi = (R.pop()) | 0; // 521beb: pop esi
        R.ebx = (R.pop()) | 0; // 521bec: pop ebx
        return R.ret(2); // 521bed: ret 8
      case 0x521bf0:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 521bf0: cmp dl, 4
        if (!R.zf) { pc = 0x521d54; continue; } // 521bf3: jne 0x521d54
        pc = 0x521bf9; continue;
      case 0x521bf9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521bf9: mov bl, byte ptr [ecx + 0x44]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 521bfc: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521bfe: mov edx, dword ptr [ecx]
        R.push(0x4); // 521c00: push 4
        R.push(0x4); // 521c02: push 4
        R.push(0x4); // 521c04: push 4
        R.push((R.ebx >>> 0)); // 521c06: push ebx
        R.push((R.eax >>> 0)); // 521c07: push eax
        R.callInd(R.m.u32(((R.edx + 0x68) | 0) >>> 0)); // 521c08: call dword ptr [edx + 0x68]
        R.edi = (R.pop()) | 0; // 521c0b: pop edi
        R.esi = (R.pop()) | 0; // 521c0c: pop esi
        R.ebx = (R.pop()) | 0; // 521c0d: pop ebx
        return R.ret(2); // 521c0e: ret 8
      case 0x521c11:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 521c11: movsx edx, word ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 521c16: mov ebx, dword ptr [ecx + 0xa7]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 521c1c: lea edx, [edx + edx*2]
        R.edx = (((R.ebx + R.edx * 2) | 0)) | 0; // 521c1f: lea edx, [ebx + edx*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521c22: mov bl, byte ptr [edx + 5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 521c25: test bl, bl
        if (!R.zf) { pc = 0x521c6b; continue; } // 521c27: jne 0x521c6b
        pc = 0x521c29; continue;
      case 0x521c29:
        R.ebx = (((R.eax + 0x1) | 0)) | 0; // 521c29: lea ebx, [eax + 1]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 521c2c: cmp ebx, edi
        if (!R.zf) { pc = 0x521c48; continue; } // 521c2e: jne 0x521c48
        pc = 0x521c30; continue;
      case 0x521c30:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521c30: mov bl, byte ptr [ecx + 0x44]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 521c33: mov edx, dword ptr [edx]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521c35: mov eax, dword ptr [ecx]
        R.push(0x4); // 521c37: push 4
        R.push(0x1); // 521c39: push 1
        R.push(0x4); // 521c3b: push 4
        R.push((R.ebx >>> 0)); // 521c3d: push ebx
        R.push((R.edx >>> 0)); // 521c3e: push edx
        R.callInd(R.m.u32(((R.eax + 0x68) | 0) >>> 0)); // 521c3f: call dword ptr [eax + 0x68]
        R.edi = (R.pop()) | 0; // 521c42: pop edi
        R.esi = (R.pop()) | 0; // 521c43: pop esi
        R.ebx = (R.pop()) | 0; // 521c44: pop ebx
        return R.ret(2); // 521c45: ret 8
      case 0x521c48:
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 521c48: lea edi, [eax + eax*2]
        R.eax = (((R.eax + R.edi * 4) | 0)) | 0; // 521c4b: lea eax, [eax + edi*4]
        pc = 0x521c4e; continue;
      case 0x521c4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 8 + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521c4e: mov al, byte ptr [esi + eax*8 + 0xc3]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 521c55: mov edx, dword ptr [edx]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521c57: mov esi, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 521c59: push eax
        R.push(0x1); // 521c5a: push 1
        R.push((R.eax >>> 0)); // 521c5c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521c5d: mov al, byte ptr [ecx + 0x44]
        R.push((R.eax >>> 0)); // 521c60: push eax
        R.push((R.edx >>> 0)); // 521c61: push edx
        R.callInd(R.m.u32(((R.esi + 0x68) | 0) >>> 0)); // 521c62: call dword ptr [esi + 0x68]
        R.edi = (R.pop()) | 0; // 521c65: pop edi
        R.esi = (R.pop()) | 0; // 521c66: pop esi
        R.ebx = (R.pop()) | 0; // 521c67: pop ebx
        return R.ret(2); // 521c68: ret 8
      case 0x521c6b:
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 521c6b: lea edi, [eax + eax*2]
        R.eax = (((R.eax + R.edi * 4) | 0)) | 0; // 521c6e: lea eax, [eax + edi*4]
        pc = 0x521d41; continue; // 521c71: jmp 0x521d41
      case 0x521c76:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 521c76: movsx edx, word ptr [esp + 0x10]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 521c7b: movsx eax, ax
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 521c7e: lea edx, [edx + edx*2]
        R.esi = (((R.eax + -0x1) | 0)) | 0; // 521c81: lea esi, [eax - 1]
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 521c84: movsx eax, word ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 521c89: cmp eax, esi
        if (!R.zf) { pc = 0x521cee; continue; } // 521c8b: jne 0x521cee
        pc = 0x521c8d; continue;
      case 0x521c8d:
        R.esi = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 521c8d: mov esi, dword ptr [ecx + 0xa7]
        R.esi = (((R.esi + R.edx * 2) | 0)) | 0; // 521c93: lea esi, [esi + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521c96: mov dl, byte ptr [esi + 5]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 521c99: cmp dl, 1
        if (!R.zf) { pc = 0x521cb6; continue; } // 521c9c: jne 0x521cb6
        pc = 0x521c9e; continue;
      case 0x521c9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521c9e: mov dl, byte ptr [ecx + 0x44]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521ca1: mov eax, dword ptr [ecx]
        R.push(0x1); // 521ca3: push 1
        R.push(0x1); // 521ca5: push 1
        R.push(0x1); // 521ca7: push 1
        R.push((R.edx >>> 0)); // 521ca9: push edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 521caa: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 521cac: push edx
        R.callInd(R.m.u32(((R.eax + 0x68) | 0) >>> 0)); // 521cad: call dword ptr [eax + 0x68]
        R.edi = (R.pop()) | 0; // 521cb0: pop edi
        R.esi = (R.pop()) | 0; // 521cb1: pop esi
        R.ebx = (R.pop()) | 0; // 521cb2: pop ebx
        return R.ret(2); // 521cb3: ret 8
      case 0x521cb6:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 521cb6: cmp dl, 2
        if (!R.zf) { pc = 0x521d54; continue; } // 521cb9: jne 0x521d54
        pc = 0x521cbf; continue;
      case 0x521cbf:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 521cbf: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 521cc2: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 521cc5: mov edx, dword ptr [ecx + 0xa3]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax * 8 + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521ccb: mov al, byte ptr [edx + eax*8 + 0x1a]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521ccf: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 521cd1: inc al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 521cd3: mov byte ptr [esp + 0x10], al
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 521cd7: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 521cdb: push eax
        R.push((R.eax >>> 0)); // 521cdc: push eax
        R.push((R.eax >>> 0)); // 521cdd: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521cde: mov al, byte ptr [ecx + 0x44]
        R.push((R.eax >>> 0)); // 521ce1: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 521ce2: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 521ce4: push eax
        R.callInd(R.m.u32(((R.edx + 0x68) | 0) >>> 0)); // 521ce5: call dword ptr [edx + 0x68]
        R.edi = (R.pop()) | 0; // 521ce8: pop edi
        R.esi = (R.pop()) | 0; // 521ce9: pop esi
        R.ebx = (R.pop()) | 0; // 521cea: pop ebx
        return R.ret(2); // 521ceb: ret 8
      case 0x521cee:
        R.edi = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 521cee: mov edi, dword ptr [ecx + 0xa7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521cf4: mov bl, byte ptr [edi + edx*2 + 5]
        R.edx = (((R.edi + R.edx * 2) | 0)) | 0; // 521cf8: lea edx, [edi + edx*2]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 521cfb: test bl, bl
        if (!R.zf) { pc = 0x521d35; continue; } // 521cfd: jne 0x521d35
        pc = 0x521cff; continue;
      case 0x521cff:
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 521cff: lea edi, [eax + 1]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 521d02: cmp edi, esi
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 521d04: lea esi, [eax + eax*2]
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 521d07: lea eax, [eax + esi*4]
        R.esi = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 521d0a: mov esi, dword ptr [ecx + 0xa3]
        if (!R.zf) { pc = 0x521c4e; continue; } // 521d10: jne 0x521c4e
        pc = 0x521d16; continue;
      case 0x521d16:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 8 + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521d16: mov al, byte ptr [esi + eax*8 + 0x82]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 521d1d: mov edx, dword ptr [edx]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521d1f: mov esi, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 521d21: inc al
        R.push((R.eax >>> 0)); // 521d23: push eax
        R.push(0x1); // 521d24: push 1
        R.push((R.eax >>> 0)); // 521d26: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521d27: mov al, byte ptr [ecx + 0x44]
        R.push((R.eax >>> 0)); // 521d2a: push eax
        R.push((R.edx >>> 0)); // 521d2b: push edx
        R.callInd(R.m.u32(((R.esi + 0x68) | 0) >>> 0)); // 521d2c: call dword ptr [esi + 0x68]
        R.edi = (R.pop()) | 0; // 521d2f: pop edi
        R.esi = (R.pop()) | 0; // 521d30: pop esi
        R.ebx = (R.pop()) | 0; // 521d31: pop ebx
        return R.ret(2); // 521d32: ret 8
      case 0x521d35:
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 521d35: lea esi, [eax + eax*2]
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 521d38: lea eax, [eax + esi*4]
        R.esi = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 521d3b: mov esi, dword ptr [ecx + 0xa3]
        pc = 0x521d41; continue;
      case 0x521d41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 8 + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521d41: mov al, byte ptr [esi + eax*8 + 0x5b]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 521d45: mov edx, dword ptr [edx]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521d47: mov esi, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 521d49: push eax
        R.push((R.eax >>> 0)); // 521d4a: push eax
        R.push((R.eax >>> 0)); // 521d4b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521d4c: mov al, byte ptr [ecx + 0x44]
        R.push((R.eax >>> 0)); // 521d4f: push eax
        R.push((R.edx >>> 0)); // 521d50: push edx
        R.callInd(R.m.u32(((R.esi + 0x68) | 0) >>> 0)); // 521d51: call dword ptr [esi + 0x68]
        pc = 0x521d54; continue;
      case 0x521d54:
        R.edi = (R.pop()) | 0; // 521d54: pop edi
        R.esi = (R.pop()) | 0; // 521d55: pop esi
        R.ebx = (R.pop()) | 0; // 521d56: pop ebx
        return R.ret(2); // 521d57: ret 8
      default: throw new Error(`f_521b30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
