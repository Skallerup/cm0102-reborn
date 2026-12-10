// 0x942a40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 941630=0, 941760=12, 942c00=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_942a40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x942a40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x942a40:
        R.push((R.ebp >>> 0)); // 942a40: push ebp
        R.push((R.esi >>> 0)); // 942a41: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 942a42: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 942a46: push edi
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 942a47: mov eax, dword ptr [esi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 942a4a: test eax, eax
        if (!R.zf) { pc = 0x942ab5; continue; } // 942a4c: jne 0x942ab5
        pc = 0x942a4e; continue;
      case 0x942a4e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 942a4e: mov ecx, dword ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942a50: xor eax, eax
        R.edx = (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 942a52: movsx edx, word ptr [ecx + 8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 942a56: test edx, edx
        if (R.cLE) { pc = 0x942a76; continue; } // 942a58: jle 0x942a76
        pc = 0x942a5a; continue;
      case 0x942a5a:
        R.edi = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 942a5a: mov edi, dword ptr [ecx + 0x10]
        R.ecx = ((R.edi >>> 0)) | 0; // 942a5d: mov ecx, edi
        pc = 0x942a5f; continue;
      case 0x942a5f:
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 942a5f: mov ebp, dword ptr [ecx]
        R.sub(R.m.u32(((R.ebp + 0x4) | 0) >>> 0), 0x636d6170, 32); // 942a61: cmp dword ptr [ebp + 4], 0x636d6170
        if (R.zf) { pc = 0x942af4; continue; } // 942a68: je 0x942af4
        pc = 0x942a6e; continue;
      case 0x942a6e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942a6e: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 942a6f: add ecx, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 942a72: cmp eax, edx
        if (R.cL) { pc = 0x942a5f; continue; } // 942a74: jl 0x942a5f
        pc = 0x942a76; continue;
      case 0x942a76:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942a76: xor eax, eax
        pc = 0x942a78; continue;
      case 0x942a78:
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 942a78: mov ecx, dword ptr [eax + 0x10]
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 942a7b: mov edx, dword ptr [eax + 0xc]
        R.eax = (R.m.u32(((R.esi + 0x54) | 0) >>> 0)) | 0; // 942a7e: mov eax, dword ptr [esi + 0x54]
        R.push(0x0); // 942a81: push 0
        R.push(0x0); // 942a83: push 0
        R.push((R.ecx >>> 0)); // 942a85: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 942a86: mov ecx, dword ptr [esi + 0x5c]
        R.push((R.edx >>> 0)); // 942a89: push edx
        R.push((R.eax >>> 0)); // 942a8a: push eax
        R.push((R.ecx >>> 0)); // 942a8b: push ecx
        R.call(0x941630, { n: 0, thisEcx: false, calleeClean: false }); // 942a8c: call 0x941630
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942a91: mov dx, word ptr [esi + 0x32]
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 942a95: mov ecx, dword ptr [esi + 0x5c]
        R.edi = ((R.eax >>> 0)) | 0; // 942a98: mov edi, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942a9a: mov ax, word ptr [esi + 0x30]
        R.push((R.edi >>> 0)); // 942a9e: push edi
        R.push((R.edx >>> 0)); // 942a9f: push edx
        R.push((R.eax >>> 0)); // 942aa0: push eax
        R.push((R.ecx >>> 0)); // 942aa1: push ecx
        R.call(0x942c00, { n: 0, thisEcx: false, calleeClean: false }); // 942aa2: call 0x942c00
        R.push(0x0); // 942aa7: push 0
        R.push((R.edi >>> 0)); // 942aa9: push edi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 942aaa: mov dword ptr [esi + 0x28], eax
        R.call(0x941760, { n: 12, thisEcx: false, calleeClean: false }); // 942aad: call 0x941760
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 942ab2: add esp, 0x30
        pc = 0x942ab5; continue;
      case 0x942ab5:
        R.ecx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 942ab5: mov ecx, dword ptr [esi + 0x28]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942ab8: xor eax, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942aba: mov dx, word ptr [ecx + 0x16]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 942abe: test dx, dx
        if (!R.zf) { pc = 0x942afc; continue; } // 942ac1: jne 0x942afc
        pc = 0x942ac3; continue;
      case 0x942ac3:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 942ac3: mov edx, dword ptr [esp + 0x14]
        R.sub(((R.edx >>> 0) & 0xffff), 0x100, 16); // 942ac7: cmp dx, 0x100
        if (!R.cf) { pc = 0x942bf2; continue; } // 942acc: jae 0x942bf2
        pc = 0x942ad2; continue;
      case 0x942ad2:
        R.eax = (((R.m.u16(((R.ecx + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942ad2: movsx eax, word ptr [ecx + 0x14]
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 942ad6: mov esi, dword ptr [ecx + 8]
        R.edi = (R.pop()) | 0; // 942ad9: pop edi
        R.eax = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 942ada: mov eax, dword ptr [esi + eax*4]
        R.esi = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 942add: mov esi, dword ptr [ecx + 0xc]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 942ae0: mov eax, dword ptr [eax + 4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 942ae3: add eax, esi
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 942ae5: and edx, 0xffff
        R.esi = (R.pop()) | 0; // 942aeb: pop esi
        R.ebp = (R.pop()) | 0; // 942aec: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.eax + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942aed: movzx ax, byte ptr [eax + edx + 6]
        return R.ret(0); // 942af3: ret 
      case 0x942af4:
        R.eax = (R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0)) | 0; // 942af4: mov eax, dword ptr [edi + eax*4]
        pc = 0x942a78; continue; // 942af7: jmp 0x942a78
      case 0x942afc:
        R.sub(((R.edx >>> 0) & 0xffff), 0x6, 16); // 942afc: cmp dx, 6
        if (!R.zf) { pc = 0x942b56; continue; } // 942b00: jne 0x942b56
        pc = 0x942b02; continue;
      case 0x942b02:
        R.edx = (((R.m.u16(((R.ecx + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942b02: movsx edx, word ptr [ecx + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 942b06: mov eax, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 942b09: mov ecx, dword ptr [ecx + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 942b0c: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 942b10: xor edi, edi
        R.edx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 942b12: mov edx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 942b15: mov eax, dword ptr [edx + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942b18: xor edx, edx
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 942b1a: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942b1e: movzx ax, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 942b22: inc ecx
        R.edx = ((R.edx & 0xffff00ff) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942b23: mov dh, al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942b25: mov dl, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 942b27: inc ecx
        R.eax = ((R.edx >>> 0)) | 0; // 942b28: mov eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942b2a: movzx dx, byte ptr [ecx]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 942b2e: sub esi, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942b30: xor eax, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 942b32: inc ecx
        R.eax = ((R.eax & 0xffff00ff) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942b33: mov ah, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942b35: mov al, byte ptr [ecx]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 942b37: cmp si, ax
        if (!R.cf) { pc = 0x942b4f; continue; } // 942b3a: jae 0x942b4f
        pc = 0x942b3c; continue;
      case 0x942b3c:
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 942b3c: and esi, 0xffff
        R.eax = (((R.ecx + R.esi * 2 + 0x1) | 0)) | 0; // 942b42: lea eax, [ecx + esi*2 + 1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 942b46: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942b48: mov ch, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942b4a: mov cl, byte ptr [eax + 1]
        R.edi = ((R.ecx >>> 0)) | 0; // 942b4d: mov edi, ecx
        pc = 0x942b4f; continue;
      case 0x942b4f:
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 942b4f: mov ax, di
        R.edi = (R.pop()) | 0; // 942b52: pop edi
        R.esi = (R.pop()) | 0; // 942b53: pop esi
        R.ebp = (R.pop()) | 0; // 942b54: pop ebp
        return R.ret(0); // 942b55: ret 
      case 0x942b56:
        R.sub(((R.edx >>> 0) & 0xffff), 0x4, 16); // 942b56: cmp dx, 4
        if (!R.zf) { pc = 0x942bf2; continue; } // 942b5a: jne 0x942bf2
        pc = 0x942b60; continue;
      case 0x942b60:
        R.edx = (((R.m.u16(((R.ecx + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 942b60: movsx edx, word ptr [ecx + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 942b64: mov eax, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 942b67: mov ecx, dword ptr [ecx + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 942b6a: mov edi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 942b6e: mov edx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 942b71: mov eax, dword ptr [edx + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942b74: xor edx, edx
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 942b76: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942b7a: movzx ax, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 942b7e: inc ecx
        R.edx = ((R.edx & 0xffff00ff) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942b7f: mov dh, al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942b81: mov dl, byte ptr [ecx]
        R.ecx = (R.add((R.ecx >>> 0), 0x7, 32)) | 0; // 942b83: add ecx, 7
        R.esi = ((R.edx >>> 0)) | 0; // 942b86: mov esi, edx
        pc = 0x942b88; continue;
      case 0x942b88:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942b88: movzx ax, byte ptr [ecx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942b8c: xor edx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 942b8e: inc ecx
        R.edx = ((R.edx & 0xffff00ff) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 942b8f: mov dh, al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942b91: mov dl, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 942b93: inc ecx
        R.eax = ((R.edx >>> 0)) | 0; // 942b94: mov eax, edx
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 942b96: cmp di, ax
        if (!R.cBE) { pc = 0x942b88; continue; } // 942b99: ja 0x942b88
        pc = 0x942b9b; continue;
      case 0x942b9b:
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 942b9b: and esi, 0xffff
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942ba1: xor edx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 942ba3: add ecx, esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 942ba5: xor eax, eax
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942ba7: mov dh, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942ba9: mov dl, byte ptr [ecx + 1]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 942bac: cmp di, dx
        if (R.cf) { pc = 0x942bf2; continue; } // 942baf: jb 0x942bf2
        pc = 0x942bb1; continue;
      case 0x942bb1:
        R.eax = ((R.edi >>> 0)) | 0; // 942bb1: mov eax, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 942bb3: add ecx, esi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 942bb5: sub eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942bb7: xor edx, edx
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942bb9: mov dh, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942bbb: mov dl, byte ptr [ecx + 1]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 942bbe: add ecx, esi
        R.ebp = ((R.edx >>> 0)) | 0; // 942bc0: mov ebp, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 942bc2: xor edx, edx
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942bc4: mov dh, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942bc6: mov dl, byte ptr [ecx + 1]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 942bc9: test dx, dx
        if (!R.zf) { pc = 0x942bd5; continue; } // 942bcc: jne 0x942bd5
        pc = 0x942bce; continue;
      case 0x942bce:
        R.eax = (((R.edi + R.ebp) | 0)) | 0; // 942bce: lea eax, [edi + ebp]
        R.edi = (R.pop()) | 0; // 942bd1: pop edi
        R.esi = (R.pop()) | 0; // 942bd2: pop esi
        R.ebp = (R.pop()) | 0; // 942bd3: pop ebp
        return R.ret(0); // 942bd4: ret 
      case 0x942bd5:
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 942bd5: and edx, 0xffff
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 942bdb: and eax, 0xffff
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 942be0: add edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 942be2: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.m.u8(((R.edx + R.eax * 2) | 0) >>> 0)) & 0xff) << 8)) | 0; // 942be4: mov ch, byte ptr [edx + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax * 2 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942be7: mov cl, byte ptr [edx + eax*2 + 1]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 942beb: lea eax, [edx + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 942bee: add ecx, ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 942bf0: mov eax, ecx
        pc = 0x942bf2; continue;
      case 0x942bf2:
        R.edi = (R.pop()) | 0; // 942bf2: pop edi
        R.esi = (R.pop()) | 0; // 942bf3: pop esi
        R.ebp = (R.pop()) | 0; // 942bf4: pop ebp
        return R.ret(0); // 942bf5: ret 
      default: throw new Error(`f_942a40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
