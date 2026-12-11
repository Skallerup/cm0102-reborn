// 0x5ae6a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5abf10=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ae6a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ae6a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ae6a0:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5ae6a0: mov edx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5ae6a4: mov eax, dword ptr [esp + 4]
        R.push((R.edx >>> 0)); // 5ae6a8: push edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5ae6a9: mov edx, dword ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae6ad: mov cx, word ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae6b0: mov ax, word ptr [eax + 2]
        R.push((R.edx >>> 0)); // 5ae6b4: push edx
        R.push((R.ecx >>> 0)); // 5ae6b5: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ae6b6: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 5ae6bc: push eax
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ae6bd: call 0x5abf10
        return R.ret(3); // 5ae6c2: ret 0xc
      default: throw new Error(`f_5ae6a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
