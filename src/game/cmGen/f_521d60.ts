// 0x521d60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_521d60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x521d60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x521d60:
        R.push((R.ebp >>> 0)); // 521d60: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 521d61: mov ebp, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 521d65: push edi
        R.edi = (((R.m.u16(((R.ebp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 521d66: movsx edi, word ptr [ebp + 0x34]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 521d6a: lea eax, [edi + edi*2]
        R.edx = (((R.edi + R.eax * 4) | 0)) | 0; // 521d6d: lea edx, [edi + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 521d70: mov eax, dword ptr [ecx + 0xa3]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 8 + 0xf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 521d76: mov dx, word ptr [eax + edx*8 + 0xf]
        R.m.w16(((R.ebp + 0x38) | 0) >>> 0, R.logic(R.m.u16(((R.ebp + 0x38) | 0) >>> 0) | ((R.edx >>> 0) & 0xffff), 16)); // 521d7b: or word ptr [ebp + 0x38], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 521d7f: mov dx, word ptr [ebp + 0x38]
        R.eax = ((R.edx >>> 0)) | 0; // 521d83: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 521d85: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 521d8a: test ax, ax
        if (R.zf) { pc = 0x521df8; continue; } // 521d8d: je 0x521df8
        pc = 0x521d8f; continue;
      case 0x521d8f:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 521d8f: mov eax, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 521d93: push ebx
        R.ebx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 521d94: mov ebx, dword ptr [ecx + 0xad]
        R.push((R.esi >>> 0)); // 521d9a: push esi
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 521d9b: lea esi, [eax + eax*2]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 521d9e: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 521da1: shl esi, 1
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 521da3: sub esi, eax
        R.eax = (R.m.u32(((R.ebx + R.edi * 4) | 0) >>> 0)) | 0; // 521da5: mov eax, dword ptr [ebx + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 521da8: add eax, esi
        R.esi = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 521daa: mov esi, dword ptr [ecx + 0xa7]
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 521db0: movsx ecx, word ptr [eax]
        R.eax = (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 521db3: movsx eax, word ptr [eax + 2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 521db7: lea ecx, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 521dba: lea eax, [eax + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521dbd: mov cl, byte ptr [esi + ecx*2 + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521dc1: mov al, byte ptr [esi + eax*2 + 4]
        R.esi = (R.pop()) | 0; // 521dc5: pop esi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 521dc6: cmp cl, al
        R.ebx = (R.pop()) | 0; // 521dc8: pop ebx
        if (!R.cL) { pc = 0x521ddd; continue; } // 521dc9: jge 0x521ddd
        pc = 0x521dcb; continue;
      case 0x521dcb:
        R.edx = (R.logic((R.edx >>> 0) ^ 0x800, 32)) | 0; // 521dcb: xor edx, 0x800
        R.edi = (R.pop()) | 0; // 521dd1: pop edi
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x10, 8)) & 0xff) << 8)) | 0; // 521dd2: or dh, 0x10
        R.m.w16(((R.ebp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 521dd5: mov word ptr [ebp + 0x38], dx
        R.ebp = (R.pop()) | 0; // 521dd9: pop ebp
        return R.ret(2); // 521dda: ret 8
      case 0x521ddd:
        if (R.cLE) { pc = 0x521deb; continue; } // 521ddd: jle 0x521deb
        pc = 0x521ddf; continue;
      case 0x521ddf:
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x8, 8)) & 0xff) << 8)) | 0; // 521ddf: or dh, 8
        R.edi = (R.pop()) | 0; // 521de2: pop edi
        R.m.w16(((R.ebp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 521de3: mov word ptr [ebp + 0x38], dx
        R.ebp = (R.pop()) | 0; // 521de7: pop ebp
        return R.ret(2); // 521de8: ret 8
      case 0x521deb:
        R.edx = (R.logic((R.edx >>> 0) ^ 0x800, 32)) | 0; // 521deb: xor edx, 0x800
        R.edx = (R.logic((R.edx >>> 0) | 0x1, 32)) | 0; // 521df1: or edx, 1
        R.m.w16(((R.ebp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 521df4: mov word ptr [ebp + 0x38], dx
        pc = 0x521df8; continue;
      case 0x521df8:
        R.edi = (R.pop()) | 0; // 521df8: pop edi
        R.ebp = (R.pop()) | 0; // 521df9: pop ebp
        return R.ret(2); // 521dfa: ret 8
      default: throw new Error(`f_521d60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
