// 0x9451dc – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9532a0=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9451dc(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9451dc;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9451dc:
        R.push((R.ebp >>> 0)); // 9451dc: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 9451dd: mov ebp, esp
        R.push((R.ebx >>> 0)); // 9451df: push ebx
        R.push((R.esi >>> 0)); // 9451e0: push esi
        R.push((R.edi >>> 0)); // 9451e1: push edi
        R.push((R.ebp >>> 0)); // 9451e2: push ebp
        R.push(0x0); // 9451e3: push 0
        R.push(0x0); // 9451e5: push 0
        R.push(0x9451f4); // 9451e7: push 0x9451f4
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9451ec: push dword ptr [ebp + 8]
        R.call(0x9532a0, { n: 4, thisEcx: false, calleeClean: true }); // 9451ef: call 0x9532a0
        R.ebp = (R.pop()) | 0; // 9451f4: pop ebp
        R.edi = (R.pop()) | 0; // 9451f5: pop edi
        R.esi = (R.pop()) | 0; // 9451f6: pop esi
        R.ebx = (R.pop()) | 0; // 9451f7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 9451f8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 9451fa: pop ebp
        return R.ret(0); // 9451fb: ret 
      default: throw new Error(`f_9451dc: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
