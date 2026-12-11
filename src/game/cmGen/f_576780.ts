// 0x576780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_576780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x576780;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x576780:
        R.push((R.esi >>> 0)); // 576780: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 576781: mov esi, ecx
        R.eax = (0x2) | 0; // 576783: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 576788: mov cl, 3
        R.edx = ((R.edx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 57678a: mov dl, 4
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57678c: mov word ptr [esi + 0x3c], ax
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 576790: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 576796: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57679d: mov byte ptr [esi + 0xc4], al
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x1); // 5767a3: mov byte ptr [esi + 0x42], 1
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 5767a7: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5767ae: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5767b4: mov byte ptr [esi + 0xc7], cl
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5767ba: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5767c0: mov byte ptr [esi + 0xbf], dl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, 0x0); // 5767c6: mov byte ptr [esi + 0xc0], 0
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5767cd: mov byte ptr [esi + 0xc1], dl
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 5767d3: mov edx, dword ptr [0x9cf5c0]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5767d9: mov dword ptr [esi + 0x1c], edx
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5767dc: mov edx, dword ptr [0x9cf5c8]
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5767e2: mov byte ptr [esi + 0x4a], cl
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5767e5: mov dword ptr [esi + 0x20], edx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 5767e8: lea ecx, [esi + 0x3a]
        R.push(0x0); // 5767eb: push 0
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 5767ed: lea edx, [esi + 0xa9]
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5767f3: mov byte ptr [esi + 0x52], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5767f6: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 5767f8: push ecx
        R.push((R.edx >>> 0)); // 5767f9: push edx
        R.push(0xffffffff); // 5767fa: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 5767fc: mov ecx, esi
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x5); // 5767fe: mov byte ptr [esi + 0x49], 5
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 576802: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 576805: mov dword ptr [esi + 0xba], eax
        R.eax = (0x1) | 0; // 57680b: mov eax, 1
        R.esi = (R.pop()) | 0; // 576810: pop esi
        return R.ret(0); // 576811: ret 
      default: throw new Error(`f_576780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
