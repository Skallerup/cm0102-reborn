// 0x803f30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803f30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803f30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x803f30:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 803f30: mov eax, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 803f34: mov edx, dword ptr [esp + 8]
        R.push(0xffffffff); // 803f38: push -1
        R.push(0x0); // 803f3a: push 0
        R.push(0x0); // 803f3c: push 0
        R.push(0x0); // 803f3e: push 0
        R.push((R.eax >>> 0)); // 803f40: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 803f41: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 803f45: push edx
        R.push(0x7); // 803f46: push 7
        R.push(0xc); // 803f48: push 0xc
        R.push(0x0); // 803f4a: push 0
        R.push((R.eax >>> 0)); // 803f4c: push eax
        R.push(0x30); // 803f4d: push 0x30
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 803f4f: movsx eax, word ptr [ecx + 0x382a]
        R.push(0x0); // 803f56: push 0
        R.push(0x0); // 803f58: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 803f5a: lea edx, [eax + eax*2]
        R.push(0x46); // 803f5d: push 0x46
        R.push(0x316); // 803f5f: push 0x316
        R.push(0xa); // 803f64: push 0xa
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 803f66: shl edx, 8
        R.push(0x64); // 803f69: push 0x64
        R.push(0x1); // 803f6b: push 1
        R.ecx = (R.m.u32(((R.edx + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 803f6d: mov ecx, dword ptr [edx + ecx + 0x7fc]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 803f74: call 0x55f990
        return R.ret(3); // 803f79: ret 0xc
      default: throw new Error(`f_803f30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
