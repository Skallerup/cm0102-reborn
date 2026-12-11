// 0x8b4e10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8bba10=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4e10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b4e10:
        R.push((R.esi >>> 0)); // 8b4e10: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8b4e11: mov esi, ecx
        for (let k = 0; k < 0x9b; k++) R.m.w8(((R.esi + k) | 0) >>> 0, 0); R.ecx = (((R.esi + 0x18) | 0)) | 0; // 8b4e13: lea ecx, [esi + 0x18]
        R.call(0x8bba10, { n: 0, thisEcx: true, calleeClean: false }); // 8b4e16: call 0x8bba10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b4e1b: xor eax, eax
        R.ecx = (0x1) | 0; // 8b4e1d: mov ecx, 1
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e22: mov byte ptr [esi + 0x2e], al
        R.m.w16(((R.esi + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8b4e25: mov word ptr [esi + 0x16], ax
        R.m.w32(((R.esi + 0x97) | 0) >>> 0, (R.eax >>> 0)); // 8b4e29: mov dword ptr [esi + 0x97], eax
        R.m.w32(((R.esi + 0x29) | 0) >>> 0, 0x200cb); // 8b4e2f: mov dword ptr [esi + 0x29], 0x200cb
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b4e36: mov byte ptr [esi + 0x2d], cl
        R.m.w32(((R.esi + 0x93) | 0) >>> 0, (R.ecx >>> 0)); // 8b4e39: mov dword ptr [esi + 0x93], ecx
        R.eax = ((R.esi >>> 0)) | 0; // 8b4e3f: mov eax, esi
        R.esi = (R.pop()) | 0; // 8b4e41: pop esi
        return R.ret(0); // 8b4e42: ret 
      default: throw new Error(`f_8b4e10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
