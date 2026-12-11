// 0x8ce920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8ce920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8ce920;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8ce920:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8ce920: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 8ce924: push ebx
        R.ebx = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8ce925: mov ebx, dword ptr [ecx + 0x86e]
        R.push((R.esi >>> 0)); // 8ce92b: push esi
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8ce92c: mov esi, dword ptr [edx]
        R.push((R.edi >>> 0)); // 8ce92e: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8ce92f: mov di, word ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 8ce934: mov ax, di
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + R.esi * 8 + 0x5) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 8ce937: sub ax, word ptr [ebx + esi*8 + 5]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8ce93c: test ax, ax
        if (R.cLE) { pc = 0x8ce969; continue; } // 8ce93f: jle 0x8ce969
        pc = 0x8ce941; continue;
      case 0x8ce941:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ce941: movsx esi, ax
        pc = 0x8ce944; continue;
      case 0x8ce944:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8ce944: mov eax, dword ptr [edx]
        R.ebx = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8ce946: mov ebx, dword ptr [ecx + 0x86e]
        R.m.w16(((R.ebx + R.eax * 8 + 0x3) | 0) >>> 0, R.shl(R.m.u16(((R.ebx + R.eax * 8 + 0x3) | 0) >>> 0), 0x1, 16)); // 8ce94c: shl word ptr [ebx + eax*8 + 3], 1
        R.eax = (((R.ebx + R.eax * 8 + 0x3) | 0)) | 0; // 8ce951: lea eax, [ebx + eax*8 + 3]
        R.ebx = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8ce955: mov ebx, dword ptr [ecx + 0x86e]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8ce95b: mov eax, dword ptr [edx]
        R.m.w8(((R.ebx + R.eax * 8 + 0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebx + R.eax * 8 + 0x3) | 0) >>> 0) & 0xfe, 8)); // 8ce95d: and byte ptr [ebx + eax*8 + 3], 0xfe
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 8ce962: dec esi
        R.eax = (((R.ebx + R.eax * 8 + 0x3) | 0)) | 0; // 8ce963: lea eax, [ebx + eax*8 + 3]
        if (!R.zf) { pc = 0x8ce944; continue; } // 8ce967: jne 0x8ce944
        pc = 0x8ce969; continue;
      case 0x8ce969:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8ce969: mov eax, dword ptr [edx]
        R.esi = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8ce96b: mov esi, dword ptr [ecx + 0x86e]
        R.m.w8(((R.esi + R.eax * 8 + 0x3) | 0) >>> 0, R.logic(R.m.u8(((R.esi + R.eax * 8 + 0x3) | 0) >>> 0) | 0x1, 8)); // 8ce971: or byte ptr [esi + eax*8 + 3], 1
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8ce976: mov edx, dword ptr [edx]
        R.eax = (((R.esi + R.eax * 8 + 0x3) | 0)) | 0; // 8ce978: lea eax, [esi + eax*8 + 3]
        R.eax = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8ce97c: mov eax, dword ptr [ecx + 0x86e]
        R.m.w16(((R.eax + R.edx * 8 + 0x5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 8ce982: mov word ptr [eax + edx*8 + 5], di
        R.edi = (R.pop()) | 0; // 8ce987: pop edi
        R.esi = (R.pop()) | 0; // 8ce988: pop esi
        R.ebx = (R.pop()) | 0; // 8ce989: pop ebx
        return R.ret(2); // 8ce98a: ret 8
      default: throw new Error(`f_8ce920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
