// 0x55f2c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e2eb0=8, 5e42e0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55f2c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55f2c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55f2c0:
        R.eax = (R.m.u32(((R.ecx + 0x12f4fa) | 0) >>> 0)) | 0; // 55f2c0: mov eax, dword ptr [ecx + 0x12f4fa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f2c6: test eax, eax
        if (!R.zf) { pc = 0x55f2fd; continue; } // 55f2c8: jne 0x55f2fd
        pc = 0x55f2ca; continue;
      case 0x55f2ca:
        R.push(0x257); // 55f2ca: push 0x257
        R.push(0x31f); // 55f2cf: push 0x31f
        R.push(0x0); // 55f2d4: push 0
        R.push(0x0); // 55f2d6: push 0
        R.m.w32(((R.ecx + 0x12f4fa) | 0) >>> 0, 0x1); // 55f2d8: mov dword ptr [ecx + 0x12f4fa], 1
        R.call(0x5e42e0, { n: 0, thisEcx: false, calleeClean: false }); // 55f2e2: call 0x5e42e0
        R.push(0x257); // 55f2e7: push 0x257
        R.push(0x31f); // 55f2ec: push 0x31f
        R.push(0x0); // 55f2f1: push 0
        R.push(0x0); // 55f2f3: push 0
        R.call(0x5e2eb0, { n: 8, thisEcx: false, calleeClean: false }); // 55f2f5: call 0x5e2eb0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 55f2fa: add esp, 0x20
        pc = 0x55f2fd; continue;
      case 0x55f2fd:
        return R.ret(0); // 55f2fd: ret 
      default: throw new Error(`f_55f2c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
