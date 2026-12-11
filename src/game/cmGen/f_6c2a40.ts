// 0x6c2a40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2a40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2a40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2a40:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2a40: mov al, byte ptr [ecx + 0x8eae]
        R.push((R.esi >>> 0)); // 6c2a46: push esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2a47: test al, al
        if (!R.zf) { pc = 0x6c2aea; continue; } // 6c2a49: jne 0x6c2aea
        pc = 0x6c2a4f; continue;
      case 0x6c2a4f:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6c2a4f: mov eax, dword ptr [esp + 8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2a53: mov dl, byte ptr [eax + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2a56: test dl, dl
        if (!R.zf) { pc = 0x6c2aa3; continue; } // 6c2a58: jne 0x6c2aa3
        pc = 0x6c2a5a; continue;
      case 0x6c2a5a:
        R.edx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2a5a: movsx edx, byte ptr [eax + 0x19]
        R.esi = (R.m.u32(((R.ecx + 0xf56e) | 0) >>> 0)) | 0; // 6c2a5e: mov esi, dword ptr [ecx + 0xf56e]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6c2a64: lea edx, [edx + edx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6c2a67: lea edx, [edx + edx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 8 + 0x9f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2a6a: mov dl, byte ptr [esi + edx*8 + 0x9f]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2a71: mov esi, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2a75: and dl, 0xf
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2a78: mov byte ptr [esi], dl
        R.esi = (R.pop()) | 0; // 6c2a7a: pop esi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2a7b: movsx edx, byte ptr [eax + 0x27]
        R.eax = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2a7f: movsx eax, byte ptr [eax + 0x19]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2a83: mov ecx, dword ptr [ecx + edx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2a8a: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c2a8d: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x9f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2a90: mov dl, byte ptr [ecx + eax*8 + 0x9f]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2a97: mov eax, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2a9b: shr dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2a9e: mov byte ptr [eax], dl
        return R.ret(3); // 6c2aa0: ret 0xc
      case 0x6c2aa3:
        R.esi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2aa3: movsx esi, dl
        R.edx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2aa6: movsx edx, byte ptr [eax + 0x19]
        R.esi = (R.m.u32(((R.ecx + R.esi * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2aaa: mov esi, dword ptr [ecx + esi*4 + 0xf56e]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6c2ab1: lea edx, [edx + edx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6c2ab4: lea edx, [edx + edx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 8 + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ab7: mov dl, byte ptr [esi + edx*8 + 0x30]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2abb: mov esi, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2abf: and dl, 0xf
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2ac2: mov byte ptr [esi], dl
        R.esi = (R.pop()) | 0; // 6c2ac4: pop esi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2ac5: movsx edx, byte ptr [eax + 0x27]
        R.eax = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2ac9: movsx eax, byte ptr [eax + 0x19]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2acd: mov ecx, dword ptr [ecx + edx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2ad4: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c2ad7: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ada: mov dl, byte ptr [ecx + eax*8 + 0x30]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2ade: mov eax, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2ae2: shr dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2ae5: mov byte ptr [eax], dl
        return R.ret(3); // 6c2ae7: ret 0xc
      case 0x6c2aea:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c2aea: cmp al, 1
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6c2aec: mov eax, dword ptr [esp + 8]
        if (!R.zf) { pc = 0x6c2b8e; continue; } // 6c2af0: jne 0x6c2b8e
        pc = 0x6c2af6; continue;
      case 0x6c2af6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2af6: mov dl, byte ptr [eax + 0x27]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6c2af9: cmp dl, 1
        if (!R.zf) { pc = 0x6c2b47; continue; } // 6c2afc: jne 0x6c2b47
        pc = 0x6c2afe; continue;
      case 0x6c2afe:
        R.edx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2afe: movsx edx, byte ptr [eax + 0x19]
        R.esi = (R.m.u32(((R.ecx + 0xf572) | 0) >>> 0)) | 0; // 6c2b02: mov esi, dword ptr [ecx + 0xf572]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6c2b08: lea edx, [edx + edx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6c2b0b: lea edx, [edx + edx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 8 + 0xa4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2b0e: mov dl, byte ptr [esi + edx*8 + 0xa4]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2b15: mov esi, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2b19: and dl, 0xf
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2b1c: mov byte ptr [esi], dl
        R.esi = (R.pop()) | 0; // 6c2b1e: pop esi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b1f: movsx edx, byte ptr [eax + 0x27]
        R.eax = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b23: movsx eax, byte ptr [eax + 0x19]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2b27: mov ecx, dword ptr [ecx + edx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2b2e: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c2b31: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0xa4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2b34: mov dl, byte ptr [ecx + eax*8 + 0xa4]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2b3b: mov eax, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2b3f: shr dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2b42: mov byte ptr [eax], dl
        return R.ret(3); // 6c2b44: ret 0xc
      case 0x6c2b47:
        R.esi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2b47: movsx esi, dl
        R.edx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b4a: movsx edx, byte ptr [eax + 0x19]
        R.esi = (R.m.u32(((R.ecx + R.esi * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2b4e: mov esi, dword ptr [ecx + esi*4 + 0xf56e]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6c2b55: lea edx, [edx + edx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6c2b58: lea edx, [edx + edx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 8 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2b5b: mov dl, byte ptr [esi + edx*8 + 0x3b]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2b5f: mov esi, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2b63: and dl, 0xf
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2b66: mov byte ptr [esi], dl
        R.esi = (R.pop()) | 0; // 6c2b68: pop esi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b69: movsx edx, byte ptr [eax + 0x27]
        R.eax = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b6d: movsx eax, byte ptr [eax + 0x19]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2b71: mov ecx, dword ptr [ecx + edx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2b78: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c2b7b: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2b7e: mov dl, byte ptr [ecx + eax*8 + 0x3b]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2b82: mov eax, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2b86: shr dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2b89: mov byte ptr [eax], dl
        return R.ret(3); // 6c2b8b: ret 0xc
      case 0x6c2b8e:
        R.edx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b8e: movsx edx, byte ptr [eax + 0x19]
        R.esi = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2b92: movsx esi, byte ptr [eax + 0x27]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6c2b96: lea edx, [edx + edx*2]
        R.esi = (R.m.u32(((R.ecx + R.esi * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2b99: mov esi, dword ptr [ecx + esi*4 + 0xf56e]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6c2ba0: lea edx, [edx + edx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 8 + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ba3: mov dl, byte ptr [esi + edx*8 + 0x35]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2ba7: mov esi, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2bab: and dl, 0xf
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2bae: mov byte ptr [esi], dl
        R.esi = (R.pop()) | 0; // 6c2bb0: pop esi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2bb1: movsx edx, byte ptr [eax + 0x27]
        R.eax = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2bb5: movsx eax, byte ptr [eax + 0x19]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2bb9: mov ecx, dword ptr [ecx + edx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2bc0: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c2bc3: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2bc6: mov dl, byte ptr [ecx + eax*8 + 0x35]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c2bca: mov eax, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2bce: shr dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2bd1: mov byte ptr [eax], dl
        return R.ret(3); // 6c2bd3: ret 0xc
      default: throw new Error(`f_6c2a40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
