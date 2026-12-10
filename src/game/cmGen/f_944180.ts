// 0x944180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944180;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944180:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 944180: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 944184: mov ecx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 944188: push ecx
        R.m.w32(((R.eax + 0x9c) | 0) >>> 0, 0x5500aaff); // 944189: mov dword ptr [eax + 0x9c], 0x5500aaff
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 944193: add eax, 0x10
        R.push((R.eax >>> 0)); // 944196: push eax
        throw new Error('C++-undtagelse (0x94791c)'); // 944197: call 0x94791c
      default: throw new Error(`f_944180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
