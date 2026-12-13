// 0x4485b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4485b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4485b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4485b0:
        R.push((R.esi >>> 0)); // 4485b0: push esi
        R.push((R.edi >>> 0)); // 4485b1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4485b2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 4485b6: mov esi, ecx
        R.push((R.edi >>> 0)); // 4485b8: push edi
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 4485b9: call 0x448490
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4485be: mov ax, word ptr [edi + 0x18]
        R.edi = (R.pop()) | 0; // 4485c2: pop edi
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4485c3: mov word ptr [esi + 0x18], ax
        R.eax = ((R.esi >>> 0)) | 0; // 4485c7: mov eax, esi
        R.esi = (R.pop()) | 0; // 4485c9: pop esi
        return R.ret(1); // 4485ca: ret 4
      default: throw new Error(`f_4485b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
