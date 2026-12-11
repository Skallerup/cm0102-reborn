// 0x8040a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8040a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8040a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8040a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8040a0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8040a4: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 8040a8: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8040a9: mov eax, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 8040ad: push edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8040ae: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 8040b2: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8040b3: mov eax, dword ptr [esp + 0x2c]
        R.push(0x0); // 8040b7: push 0
        R.push((R.edx >>> 0)); // 8040b9: push edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8040ba: mov edx, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 8040be: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8040bf: mov eax, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 8040c3: push edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8040c4: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 8040c8: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8040c9: mov eax, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 8040cd: push eax
        R.push((R.eax >>> 0)); // 8040ce: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8040cf: mov eax, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 8040d3: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8040d4: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 8040d8: push eax
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 8040d9: movsx eax, word ptr [ecx + 0x382a]
        R.push((R.edx >>> 0)); // 8040e0: push edx
        R.push(0x0); // 8040e1: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8040e3: lea eax, [eax + eax*2]
        R.push(0x0); // 8040e6: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 8040e8: shl eax, 8
        R.push(0x0); // 8040eb: push 0
        R.push(0x0); // 8040ed: push 0
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 8040ef: mov ecx, dword ptr [eax + ecx + 0x7fc]
        R.push(0x2); // 8040f6: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 8040f8: call 0x55f990
        return R.ret(11); // 8040fd: ret 0x2c
      default: throw new Error(`f_8040a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
