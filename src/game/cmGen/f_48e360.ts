// 0x48e360 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0850=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48e360(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48e360;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48e360:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48e360: mov eax, dword ptr [esp + 4]
        R.ecx = (((R.m.u16(((R.eax + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 48e364: movsx ecx, word ptr [eax + 0x30]
        R.push((R.ecx >>> 0)); // 48e368: push ecx
        R.call(0x4b0850, { n: 1, thisEcx: false, calleeClean: false }); // 48e369: call 0x4b0850
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48e36e: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48e371: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 48e373: sbb eax, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 48e375: inc eax
        return R.ret(2); // 48e376: ret 8
      default: throw new Error(`f_48e360: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
