// 0x572d90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_572d90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x572d90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x572d90:
        R.push((R.esi >>> 0)); // 572d90: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 572d91: mov esi, ecx
        R.eax = (0x2) | 0; // 572d93: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 572d98: mov cl, 3
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 572d9a: mov word ptr [esi + 0x3c], ax
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 572d9e: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 572da4: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 572dab: mov byte ptr [esi + 0xc4], al
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x1); // 572db1: mov byte ptr [esi + 0x42], 1
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 572db5: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 572dbc: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 572dc2: mov byte ptr [esi + 0xc7], cl
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 572dc8: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, 0x4); // 572dce: mov byte ptr [esi + 0xbf], 4
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, 0x0); // 572dd5: mov byte ptr [esi + 0xc0], 0
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 572ddc: mov byte ptr [esi + 0xc1], cl
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 572de2: mov edx, dword ptr [0x9cf5bc]
        R.push(0x0); // 572de8: push 0
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 572dea: mov dword ptr [esi + 0x1c], edx
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 572ded: mov edx, dword ptr [0x9cf5c4]
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 572df3: mov byte ptr [esi + 0x4a], cl
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 572df6: mov dword ptr [esi + 0x20], edx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 572df9: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 572dfc: lea edx, [esi + 0xa9]
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 572e02: mov byte ptr [esi + 0x52], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 572e05: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 572e07: push ecx
        R.push((R.edx >>> 0)); // 572e08: push edx
        R.push(0xffffffff); // 572e09: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 572e0b: mov ecx, esi
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x5); // 572e0d: mov byte ptr [esi + 0x49], 5
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 572e11: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 572e14: mov dword ptr [esi + 0xba], eax
        R.eax = (0x1) | 0; // 572e1a: mov eax, 1
        R.esi = (R.pop()) | 0; // 572e1f: pop esi
        return R.ret(0); // 572e20: ret 
      default: throw new Error(`f_572d90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
