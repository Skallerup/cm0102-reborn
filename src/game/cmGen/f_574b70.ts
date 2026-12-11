// 0x574b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_574b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x574b70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x574b70:
        R.push((R.esi >>> 0)); // 574b70: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 574b71: mov esi, ecx
        R.ecx = (0x2) | 0; // 574b73: mov ecx, 2
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 574b78: mov dl, 3
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 574b7a: xor eax, eax
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 574b7c: mov word ptr [esi + 0x3c], cx
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 574b80: mov byte ptr [esi + 0xc2], dl
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 574b86: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 574b8d: mov byte ptr [esi + 0xc4], cl
        R.m.w16(((R.esi + 0xab) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 574b93: mov word ptr [esi + 0xab], ax
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 574b9a: mov word ptr [esi + 0xdb], ax
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x1); // 574ba1: mov byte ptr [esi + 0x42], 1
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 574ba5: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 574bac: mov byte ptr [esi + 0xc6], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 574bb2: mov byte ptr [esi + 0xc7], dl
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 574bb8: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 574bbe: mov byte ptr [esi + 0xbf], al
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 574bc4: mov byte ptr [esi + 0xc0], al
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 574bca: mov byte ptr [esi + 0xc1], dl
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 574bd0: mov dword ptr [esi + 0x1c], 0xffffffff
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 574bd7: mov edx, dword ptr [0x9cf5c0]
        R.push((R.eax >>> 0)); // 574bdd: push eax
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 574bde: mov byte ptr [esi + 0x52], cl
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 574be1: lea eax, [esi + 0x3a]
        R.ecx = (((R.esi + 0xa9) | 0)) | 0; // 574be4: lea ecx, [esi + 0xa9]
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 574bea: mov dword ptr [esi + 0x20], edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 574bed: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 574bef: push eax
        R.push((R.ecx >>> 0)); // 574bf0: push ecx
        R.push(0xffffffff); // 574bf1: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 574bf3: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 574bf5: call dword ptr [edx + 0x3c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 574bf8: mov dword ptr [esi + 0xba], eax
        R.eax = (0x1) | 0; // 574bfe: mov eax, 1
        R.esi = (R.pop()) | 0; // 574c03: pop esi
        return R.ret(0); // 574c04: ret 
      default: throw new Error(`f_574b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
