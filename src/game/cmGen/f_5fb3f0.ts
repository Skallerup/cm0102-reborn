// 0x5fb3f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb3f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb3f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fb3f0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5fb3f0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 5fb3f4: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5fb3f5: mov esi, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fb3f9: mov ax, word ptr [edx + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fb3fd: mov cx, word ptr [esi + 4]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5fb401: cmp ax, cx
        if (R.zf) { pc = 0x5fb415; continue; } // 5fb404: je 0x5fb415
        pc = 0x5fb406; continue;
      case 0x5fb406:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5fb406: and ecx, 0xffff
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5fb40c: and eax, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fb411: sub eax, ecx
        R.esi = (R.pop()) | 0; // 5fb413: pop esi
        return R.ret(0); // 5fb414: ret 
      case 0x5fb415:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fb415: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fb417: xor ecx, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fb419: mov ax, word ptr [edx + 0x1f]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fb41d: mov cx, word ptr [esi + 0x1f]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fb421: sub eax, ecx
        R.esi = (R.pop()) | 0; // 5fb423: pop esi
        return R.ret(0); // 5fb424: ret 
      default: throw new Error(`f_5fb3f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
