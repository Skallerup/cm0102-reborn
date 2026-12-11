// 0x893d80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_893d80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x893d80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x893d80:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 893d80: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 893d84: mov edx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 893d88: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 893d89: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 893d8b: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 893d8f: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 893d90: mov eax, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 893d94: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 893d95: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 893d99: push edx
        R.push((R.eax >>> 0)); // 893d9a: push eax
        R.push((R.ecx >>> 0)); // 893d9b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 893d9c: mov ecx, esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 893d9e: call 0x8e84a0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 893da3: xor eax, eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x970368); // 893da5: mov dword ptr [esi], 0x970368
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 893dab: mov byte ptr [esi + 8], al
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 893dae: mov dword ptr [esi + 4], eax
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, 0x1); // 893db1: mov dword ptr [esi + 0x15], 1
        R.eax = ((R.esi >>> 0)) | 0; // 893db8: mov eax, esi
        R.esi = (R.pop()) | 0; // 893dba: pop esi
        return R.ret(5); // 893dbb: ret 0x14
      default: throw new Error(`f_893d80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
