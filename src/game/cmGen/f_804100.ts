// 0x804100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_804100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x804100;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x804100:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 804100: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 804104: mov edx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 804108: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 804109: mov eax, dword ptr [esp + 0x24]
        R.push(0x0); // 80410d: push 0
        R.push(0x0); // 80410f: push 0
        R.push(0x0); // 804111: push 0
        R.push((R.edx >>> 0)); // 804113: push edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 804114: mov edx, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 804118: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 804119: mov eax, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 80411d: push edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 80411e: mov edx, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 804122: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 804123: mov eax, dword ptr [esp + 0x30]
        R.push(0x0); // 804127: push 0
        R.push((R.edx >>> 0)); // 804129: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 80412a: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 80412e: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 80412f: mov eax, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 804133: push edx
        R.push((R.eax >>> 0)); // 804134: push eax
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 804135: movsx eax, word ptr [ecx + 0x382a]
        R.push(0x0); // 80413c: push 0
        R.push(0x0); // 80413e: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 804140: lea edx, [eax + eax*2]
        R.push(0x0); // 804143: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 804145: shl edx, 8
        R.push(0x0); // 804148: push 0
        R.push(0x1); // 80414a: push 1
        R.ecx = (R.m.u32(((R.edx + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 80414c: mov ecx, dword ptr [edx + ecx + 0x7fc]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 804153: call 0x55f990
        return R.ret(9); // 804158: ret 0x24
      default: throw new Error(`f_804100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
