// 0x55f270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55f270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55f270;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55f270:
        R.eax = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 55f270: mov eax, dword ptr [0xae2918]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f275: test eax, eax
        if (R.zf) { pc = 0x55f28c; continue; } // 55f277: je 0x55f28c
        pc = 0x55f279; continue;
      case 0x55f279:
        R.push((R.eax >>> 0)); // 55f279: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 55f27a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55f27f: add esp, 4
        R.m.w32(((0xae2918) | 0) >>> 0, 0x0); // 55f282: mov dword ptr [0xae2918], 0
        pc = 0x55f28c; continue;
      case 0x55f28c:
        return R.ret(0); // 55f28c: ret 
      default: throw new Error(`f_55f270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
