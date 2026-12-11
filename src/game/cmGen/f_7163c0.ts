// 0x7163c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7163c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7163c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7163c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7163c0: mov al, byte ptr [ecx + 0x19]
        R.push((R.eax >>> 0)); // 7163c3: push eax
        R.eax = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7163c4: movsx eax, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 7163c8: mov ecx, dword ptr [ecx + 0x19e]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7163ce: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7163d1: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7163d4: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 7163d6: lea edx, [eax + edx*4]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 7163d9: lea edx, [edx + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7163dc: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 7163df: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 7163e6: call 0x5b5270
        return R.ret(0); // 7163eb: ret 
      default: throw new Error(`f_7163c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
