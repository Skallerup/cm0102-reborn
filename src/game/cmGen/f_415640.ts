// 0x415640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_415640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x415640;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x415640:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 415640: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 415644: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 415648: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 415649: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 41564d: push edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41564e: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 415652: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 415653: mov ax, word ptr [0xaebdea]
        R.push(0x0); // 415659: push 0
        R.push((R.edx >>> 0)); // 41565b: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41565c: mov dx, word ptr [0xaebdec]
        R.push((R.eax >>> 0)); // 415663: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 415664: mov ax, word ptr [0xae31aa]
        R.push(0x1); // 41566a: push 1
        R.push(0x1); // 41566c: push 1
        R.push((R.edx >>> 0)); // 41566e: push edx
        R.push((R.eax >>> 0)); // 41566f: push eax
        R.push(0x10); // 415670: push 0x10
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 415672: movsx eax, word ptr [ecx + 0x382a]
        R.push(0x0); // 415679: push 0
        R.push(0x0); // 41567b: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 41567d: lea edx, [eax + eax*2]
        R.push(0x0); // 415680: push 0
        R.push(0x0); // 415682: push 0
        R.push(0x0); // 415684: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 415686: shl edx, 8
        R.push(0x0); // 415689: push 0
        R.push(0x2); // 41568b: push 2
        R.ecx = (R.m.u32(((R.edx + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 41568d: mov ecx, dword ptr [edx + ecx + 0x7fc]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 415694: call 0x55f990
        return R.ret(4); // 415699: ret 0x10
      default: throw new Error(`f_415640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
