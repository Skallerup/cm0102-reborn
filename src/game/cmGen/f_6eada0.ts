// 0x6eada0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6eada0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6eada0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6eada0:
        for (let k = 0; k < 0x1be; k++) R.m.w8(((R.ecx + k) | 0) >>> 0, 0); R.eax = ((R.ecx >>> 0)) | 0; // 6eada0: mov eax, ecx
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 6eada2: or edx, 0xffffffff
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6eada5: xor ecx, ecx
        R.push((R.esi >>> 0)); // 6eada7: push esi
        R.m.w32(((R.eax + 0x19e) | 0) >>> 0, (R.ecx >>> 0)); // 6eada8: mov dword ptr [eax + 0x19e], ecx
        R.m.w8(((R.eax + 0x19) | 0) >>> 0, 0xfb); // 6eadae: mov byte ptr [eax + 0x19], 0xfb
        R.m.w8(((R.eax + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadb2: mov byte ptr [eax + 0x27], cl
        R.m.w8(((R.eax + 0x102) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadb5: mov byte ptr [eax + 0x102], cl
        R.m.w8(((R.eax + 0x103) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadbb: mov byte ptr [eax + 0x103], cl
        R.m.w32(((R.eax + 0x5d) | 0) >>> 0, (R.edx >>> 0)); // 6eadc1: mov dword ptr [eax + 0x5d], edx
        R.m.w32(((R.eax + 0x61) | 0) >>> 0, (R.edx >>> 0)); // 6eadc4: mov dword ptr [eax + 0x61], edx
        R.m.w32(((R.eax + 0x65) | 0) >>> 0, (R.edx >>> 0)); // 6eadc7: mov dword ptr [eax + 0x65], edx
        R.m.w32(((R.eax + 0x69) | 0) >>> 0, (R.ecx >>> 0)); // 6eadca: mov dword ptr [eax + 0x69], ecx
        R.m.w32(((R.eax + 0x6d) | 0) >>> 0, (R.ecx >>> 0)); // 6eadcd: mov dword ptr [eax + 0x6d], ecx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6eadd0: mov byte ptr [eax], dl
        R.m.w8(((R.eax + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadd2: mov byte ptr [eax + 0x25], cl
        R.m.w8(((R.eax + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadd5: mov byte ptr [eax + 0x26], cl
        R.m.w8(((R.eax + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadd8: mov byte ptr [eax + 0x1c], cl
        R.m.w32(((R.eax + 0x55) | 0) >>> 0, (R.ecx >>> 0)); // 6eaddb: mov dword ptr [eax + 0x55], ecx
        R.m.w16(((R.eax + 0x37) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6eadde: mov word ptr [eax + 0x37], cx
        R.m.w8(((R.eax + 0xff) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eade2: mov byte ptr [eax + 0xff], cl
        R.m.w32(((R.eax + 0x1a6) | 0) >>> 0, (R.ecx >>> 0)); // 6eade8: mov dword ptr [eax + 0x1a6], ecx
        R.m.w32(((R.eax + 0x1a2) | 0) >>> 0, (R.ecx >>> 0)); // 6eadee: mov dword ptr [eax + 0x1a2], ecx
        R.m.w8(((R.eax + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eadf4: mov byte ptr [eax + 0x1a], cl
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6eadf7: xor esi, esi
        R.m.w32(((R.eax + 0x1aa) | 0) >>> 0, (R.ecx >>> 0)); // 6eadf9: mov dword ptr [eax + 0x1aa], ecx
        R.m.w32(((R.eax + 0x1ae) | 0) >>> 0, (R.esi >>> 0)); // 6eadff: mov dword ptr [eax + 0x1ae], esi
        R.m.w32(((R.eax + 0x1b2) | 0) >>> 0, (R.esi >>> 0)); // 6eae05: mov dword ptr [eax + 0x1b2], esi
        R.m.w32(((R.eax + 0x1b6) | 0) >>> 0, (R.esi >>> 0)); // 6eae0b: mov dword ptr [eax + 0x1b6], esi
        R.m.w8(((R.eax + 0x101) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae11: mov byte ptr [eax + 0x101], cl
        R.m.w8(((R.eax + 0xfe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae17: mov byte ptr [eax + 0xfe], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae1d: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae20: mov byte ptr [eax + 0x24], cl
        R.m.w32(((R.eax + 0x4d) | 0) >>> 0, (R.ecx >>> 0)); // 6eae23: mov dword ptr [eax + 0x4d], ecx
        R.m.w16(((R.eax + 0x29) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6eae26: mov word ptr [eax + 0x29], cx
        R.m.w16(((R.eax + 0x19c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6eae2a: mov word ptr [eax + 0x19c], cx
        R.m.w32(((R.eax + 0xf9) | 0) >>> 0, (R.ecx >>> 0)); // 6eae31: mov dword ptr [eax + 0xf9], ecx
        R.m.w16(((R.eax + 0x1ba) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6eae37: mov word ptr [eax + 0x1ba], cx
        R.m.w8(((R.eax + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6eae3e: mov byte ptr [eax + 0x2b], dl
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6eae41: mov byte ptr [eax + 0x28], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae44: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae47: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae4a: mov byte ptr [eax + 4], cl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae4d: mov byte ptr [eax + 5], cl
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae50: mov byte ptr [eax + 6], cl
        R.m.w8(((R.eax + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae53: mov byte ptr [eax + 7], cl
        R.m.w8(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae56: mov byte ptr [eax + 8], cl
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae59: mov byte ptr [eax + 9], cl
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae5c: mov byte ptr [eax + 0xa], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae5f: mov byte ptr [eax + 0xb], cl
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae62: mov byte ptr [eax + 0xc], cl
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae65: mov byte ptr [eax + 0x10], cl
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae68: mov byte ptr [eax + 0xd], cl
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae6b: mov byte ptr [eax + 0xe], cl
        R.m.w8(((R.eax + 0xf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae6e: mov byte ptr [eax + 0xf], cl
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae71: mov byte ptr [eax + 0x11], cl
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae74: mov byte ptr [eax + 0x12], cl
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae77: mov byte ptr [eax + 0x13], cl
        R.m.w8(((R.eax + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae7a: mov byte ptr [eax + 0x14], cl
        R.m.w8(((R.eax + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae7d: mov byte ptr [eax + 0x15], cl
        R.m.w8(((R.eax + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae80: mov byte ptr [eax + 0x23], cl
        R.m.w8(((R.eax + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae83: mov byte ptr [eax + 0x16], cl
        R.m.w8(((R.eax + 0x1b) | 0) >>> 0, 0x6); // 6eae86: mov byte ptr [eax + 0x1b], 6
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, 0x17d4); // 6eae8a: mov word ptr [eax + 0x35], 0x17d4
        R.m.w8(((R.eax + 0xfd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eae90: mov byte ptr [eax + 0xfd], cl
        R.esi = (R.pop()) | 0; // 6eae96: pop esi
        return R.ret(0); // 6eae97: ret 
      default: throw new Error(`f_6eada0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
