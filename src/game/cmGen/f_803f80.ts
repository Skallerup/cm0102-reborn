// 0x803f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803f80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x803f80:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 803f80: mov eax, dword ptr [esp + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803f84: mov dx, word ptr [0xaebdec]
        R.push(0xffffffff); // 803f8b: push -1
        R.push(0x0); // 803f8d: push 0
        R.push(0x0); // 803f8f: push 0
        R.push(0x0); // 803f91: push 0
        R.push((R.eax >>> 0)); // 803f93: push eax
        R.push((R.edx >>> 0)); // 803f94: push edx
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 803f95: movsx eax, word ptr [ecx + 0x382a]
        R.push(0x6); // 803f9c: push 6
        R.push(0xc); // 803f9e: push 0xc
        R.push(0x0); // 803fa0: push 0
        R.push(0x0); // 803fa2: push 0
        R.push(0x2); // 803fa4: push 2
        R.push(0x0); // 803fa6: push 0
        R.push(0x0); // 803fa8: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 803faa: lea eax, [eax + eax*2]
        R.push(0x7d); // 803fad: push 0x7d
        R.push(0x316); // 803faf: push 0x316
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 803fb4: shl eax, 8
        R.push(0x50); // 803fb7: push 0x50
        R.push(0x64); // 803fb9: push 0x64
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 803fbb: mov ecx, dword ptr [eax + ecx + 0x7fc]
        R.push(0x1); // 803fc2: push 1
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 803fc4: call 0x55f990
        return R.ret(2); // 803fc9: ret 8
      default: throw new Error(`f_803f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
