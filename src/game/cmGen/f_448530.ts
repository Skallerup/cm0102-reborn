// 0x448530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448530;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448530:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 448530: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 448534: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 448535: mov esi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448537: mov cx, word ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 44853a: add eax, 2
        R.m.w16(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 44853d: mov word ptr [esi], cx
        R.push((R.eax >>> 0)); // 448540: push eax
        R.ecx = (((R.esi + 0x2) | 0)) | 0; // 448541: lea ecx, [esi + 2]
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 448544: call 0x448490
        R.eax = ((R.esi >>> 0)) | 0; // 448549: mov eax, esi
        R.esi = (R.pop()) | 0; // 44854b: pop esi
        return R.ret(1); // 44854c: ret 4
      default: throw new Error(`f_448530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
