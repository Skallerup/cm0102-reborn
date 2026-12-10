// 0x93bbd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93bbd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93bbd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93bbd0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 93bbd0: mov eax, dword ptr [esp + 4]
        R.push((R.ebp >>> 0)); // 93bbd4: push ebp
        R.push((R.esi >>> 0)); // 93bbd5: push esi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93bbd6: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93bbd8: mov edx, dword ptr [eax + 4]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93bbdb: mov esi, dword ptr [eax]
        R.push((R.edi >>> 0)); // 93bbdd: push edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bbde: mov cl, byte ptr [esi + edx]
        R.ebp = (((R.edx + 0x1) | 0)) | 0; // 93bbe1: lea ebp, [edx + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bbe4: xor edx, edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 93bbe6: mov dword ptr [eax + 4], ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bbe9: mov dl, byte ptr [esi + ebp]
        R.edi = ((R.edx >>> 0)) | 0; // 93bbec: mov edi, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 93bbee: shl ecx, 8
        R.edi = (R.logic((R.edi >>> 0) | (R.ecx >>> 0), 32)) | 0; // 93bbf1: or edi, ecx
        R.ecx = (((R.ebp + 0x1) | 0)) | 0; // 93bbf3: lea ecx, [ebp + 1]
        R.ebp = ((R.edi >>> 0)) | 0; // 93bbf6: mov ebp, edi
        R.edi = (R.logic((R.edi >>> 0) & 0x3fff, 32)) | 0; // 93bbf8: and edi, 0x3fff
        R.ebp = (R.shr((R.ebp >>> 0), 0xe, 32)) | 0; // 93bbfe: shr ebp, 0xe
        R.sub((R.edi >>> 0), 0x898, 32); // 93bc01: cmp edi, 0x898
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93bc07: mov dword ptr [eax + 4], ecx
        if (!R.cf) { pc = 0x93bc69; continue; } // 93bc0a: jae 0x93bc69
        pc = 0x93bc0c; continue;
      case 0x93bc0c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93bc0c: test edi, edi
        if (!R.zf) { pc = 0x93bc60; continue; } // 93bc0e: jne 0x93bc60
        pc = 0x93bc10; continue;
      case 0x93bc10:
        R.sub((R.ebp >>> 0), 0x1, 32); // 93bc10: cmp ebp, 1
        if (!R.cLE) { pc = 0x93bc60; continue; } // 93bc13: jg 0x93bc60
        pc = 0x93bc15; continue;
      case 0x93bc15:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bc15: movzx dx, byte ptr [ecx + esi]
        R.edi = (((R.ecx + 0x1) | 0)) | 0; // 93bc1a: lea edi, [ecx + 1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93bc1d: xor ecx, ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93bc1f: mov dword ptr [eax + 4], edi
        R.push((R.ebx >>> 0)); // 93bc22: push ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bc23: mov cl, byte ptr [edi + esi]
        R.ecx = ((R.ecx & 0xffff00ff) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 93bc26: mov ch, dl
        R.edx = ((R.ecx >>> 0)) | 0; // 93bc28: mov edx, ecx
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 93bc2a: lea ecx, [edi + 1]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93bc2d: mov dword ptr [eax + 4], ecx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bc30: movzx bx, byte ptr [ecx + esi]
        R.edi = (((R.ecx + 0x1) | 0)) | 0; // 93bc35: lea edi, [ecx + 1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93bc38: xor ecx, ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93bc3a: mov dword ptr [eax + 4], edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bc3d: mov cl, byte ptr [edi + esi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93bc40: inc edi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93bc41: mov dword ptr [eax + 4], edi
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93bc44: mov eax, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff00ff) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 93bc48: mov ch, bl
        R.ebx = (R.pop()) | 0; // 93bc4a: pop ebx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93bc4b: mov word ptr [eax], dx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93bc4e: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93bc52: xor eax, eax
        R.edi = (R.pop()) | 0; // 93bc54: pop edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93bc55: test ebp, ebp
        R.esi = (R.pop()) | 0; // 93bc57: pop esi
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93bc58: mov word ptr [edx], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 93bc5b: sete al
        R.ebp = (R.pop()) | 0; // 93bc5e: pop ebp
        return R.ret(0); // 93bc5f: ret 
      case 0x93bc60:
        R.ecx = ((R.edi >>> 0)) | 0; // 93bc60: mov ecx, edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bc62: xor edx, edx
        pc = 0x93bd08; continue; // 93bc64: jmp 0x93bd08
      case 0x93bc69:
        R.sub((R.edi >>> 0), 0x313c, 32); // 93bc69: cmp edi, 0x313c
        if (!R.cf) { pc = 0x93bc92; continue; } // 93bc6f: jae 0x93bc92
        pc = 0x93bc71; continue;
      case 0x93bc71:
        R.edi = (R.sub((R.edi >>> 0), 0x898, 32)) | 0; // 93bc71: sub edi, 0x898
        R.eax = (0xa0a0a0a1) | 0; // 93bc77: mov eax, 0xa0a0a0a1
        { const p = BigInt(R.eax >>> 0) * BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 93bc7c: mul edi
        R.ecx = ((R.edx >>> 0)) | 0; // 93bc7e: mov ecx, edx
        R.eax = ((R.edi >>> 0)) | 0; // 93bc80: mov eax, edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bc82: xor edx, edx
        R.esi = (0x66) | 0; // 93bc84: mov esi, 0x66
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 93bc89: div esi
        R.ecx = (R.shr((R.ecx >>> 0), 0x6, 32)) | 0; // 93bc8b: shr ecx, 6
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93bc8e: inc ecx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 93bc8f: inc edx
        pc = 0x93bd08; continue; // 93bc90: jmp 0x93bd08
      case 0x93bc92:
        R.sub((R.edi >>> 0), 0x393c, 32); // 93bc92: cmp edi, 0x393c
        if (!R.cf) { pc = 0x93bccb; continue; } // 93bc98: jae 0x93bccb
        pc = 0x93bc9a; continue;
      case 0x93bc9a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bc9a: xor edx, edx
        R.edi = (R.add((R.edi >>> 0), 0xffcec4, 32)) | 0; // 93bc9c: add edi, 0xffcec4
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bca2: mov dl, byte ptr [ecx + esi]
        R.esi = ((R.edx >>> 0)) | 0; // 93bca5: mov esi, edx
        R.edi = (R.shl((R.edi >>> 0), 0x8, 32)) | 0; // 93bca7: shl edi, 8
        R.esi = (R.logic((R.esi >>> 0) | (R.edi >>> 0), 32)) | 0; // 93bcaa: or esi, edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93bcac: inc ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93bcad: mov dword ptr [eax + 4], ecx
        R.eax = (0xb509e68b) | 0; // 93bcb0: mov eax, 0xb509e68b
        { const p = BigInt(R.eax >>> 0) * BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 93bcb5: mul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 93bcb7: mov ecx, edx
        R.eax = ((R.esi >>> 0)) | 0; // 93bcb9: mov eax, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bcbb: xor edx, edx
        R.esi = (0x2d4) | 0; // 93bcbd: mov esi, 0x2d4
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 93bcc2: div esi
        R.ecx = (R.shr((R.ecx >>> 0), 0x9, 32)) | 0; // 93bcc4: shr ecx, 9
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93bcc7: inc ecx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 93bcc8: inc edx
        pc = 0x93bd08; continue; // 93bcc9: jmp 0x93bd08
      case 0x93bccb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bccb: xor edx, edx
        R.edi = (R.add((R.edi >>> 0), 0xffc6c4, 32)) | 0; // 93bccd: add edi, 0xffc6c4
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bcd3: mov dl, byte ptr [ecx + esi]
        R.edi = (R.shl((R.edi >>> 0), 0x8, 32)) | 0; // 93bcd6: shl edi, 8
        R.edx = (R.logic((R.edx >>> 0) | (R.edi >>> 0), 32)) | 0; // 93bcd9: or edx, edi
        R.edi = (((R.ecx + 0x1) | 0)) | 0; // 93bcdb: lea edi, [ecx + 1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93bcde: xor ecx, ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93bce0: mov dword ptr [eax + 4], edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bce3: mov cl, byte ptr [edi + esi]
        R.esi = ((R.ecx >>> 0)) | 0; // 93bce6: mov esi, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 93bce8: shl edx, 8
        R.esi = (R.logic((R.esi >>> 0) | (R.edx >>> 0), 32)) | 0; // 93bceb: or esi, edx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93bced: inc edi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93bcee: mov dword ptr [eax + 4], edi
        R.eax = (0x62753507) | 0; // 93bcf1: mov eax, 0x62753507
        { const p = BigInt(R.eax >>> 0) * BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 93bcf6: mul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 93bcf8: mov ecx, edx
        R.eax = ((R.esi >>> 0)) | 0; // 93bcfa: mov eax, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93bcfc: xor edx, edx
        R.esi = (0x299a) | 0; // 93bcfe: mov esi, 0x299a
        R.ecx = (R.shr((R.ecx >>> 0), 0xc, 32)) | 0; // 93bd03: shr ecx, 0xc
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 93bd06: div esi
        pc = 0x93bd08; continue;
      case 0x93bd08:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93bd08: xor eax, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93bd0a: xor esi, esi
        R.sub((R.ebp >>> 0), 0x3, 32); // 93bd0c: cmp ebp, 3
        if (!R.cBE) { pc = 0x93bd34; continue; } // 93bd0f: ja 0x93bd34
        pc = 0x93bd11; continue;
      case 0x93bd11:
        pc = [0x93bd18, 0x93bd1e, 0x93bd24, 0x93bd2e][R.ebp >>> 0]; continue; // 93bd11: jmp dword ptr [ebp*4 + 0x93bd54]
      case 0x93bd18:
        R.esi = ((R.ecx >>> 0)) | 0; // 93bd18: mov esi, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 93bd1a: mov eax, edx
        pc = 0x93bd34; continue; // 93bd1c: jmp 0x93bd34
      case 0x93bd1e:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 93bd1e: neg edx
        R.esi = ((R.edx >>> 0)) | 0; // 93bd20: mov esi, edx
        pc = 0x93bd32; continue; // 93bd22: jmp 0x93bd32
      case 0x93bd24:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93bd24: neg ecx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 93bd26: neg edx
        R.esi = ((R.ecx >>> 0)) | 0; // 93bd28: mov esi, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 93bd2a: mov eax, edx
        pc = 0x93bd34; continue; // 93bd2c: jmp 0x93bd34
      case 0x93bd2e:
        R.esi = ((R.edx >>> 0)) | 0; // 93bd2e: mov esi, edx
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93bd30: neg ecx
        pc = 0x93bd32; continue;
      case 0x93bd32:
        R.eax = ((R.ecx >>> 0)) | 0; // 93bd32: mov eax, ecx
        pc = 0x93bd34; continue;
      case 0x93bd34:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93bd34: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 93bd38: mov edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 93bd3a: sar edx, 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93bd3c: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93bd3f: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.logic((R.esi >>> 0) & 0x1, 32)) | 0; // 93bd43: and esi, 1
        R.edi = (R.pop()) | 0; // 93bd46: pop edi
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bd47: mov word ptr [edx], ax
        R.eax = (0x1) | 0; // 93bd4a: mov eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 93bd4f: sub eax, esi
        R.esi = (R.pop()) | 0; // 93bd51: pop esi
        R.ebp = (R.pop()) | 0; // 93bd52: pop ebp
        return R.ret(0); // 93bd53: ret 
      default: throw new Error(`f_93bbd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
