// 0x7da690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7da690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7da690;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7da690:
        R.push((R.esi >>> 0)); // 7da690: push esi
        R.push((R.edi >>> 0)); // 7da691: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7da692: mov edi, ecx
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7da694: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da696: test esi, esi
        if (R.zf) { pc = 0x7da6b0; continue; } // 7da698: je 0x7da6b0
        pc = 0x7da69a; continue;
      case 0x7da69a:
        R.ecx = ((R.esi >>> 0)) | 0; // 7da69a: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7da69c: call 0x68d040
        R.push((R.esi >>> 0)); // 7da6a1: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7da6a2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7da6a7: add esp, 4
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 7da6aa: mov dword ptr [edi], 0
        pc = 0x7da6b0; continue;
      case 0x7da6b0:
        R.esi = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7da6b0: mov esi, dword ptr [edi + 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da6b3: test esi, esi
        if (R.zf) { pc = 0x7da6ce; continue; } // 7da6b5: je 0x7da6ce
        pc = 0x7da6b7; continue;
      case 0x7da6b7:
        R.ecx = ((R.esi >>> 0)) | 0; // 7da6b7: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7da6b9: call 0x68d040
        R.push((R.esi >>> 0)); // 7da6be: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7da6bf: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7da6c4: add esp, 4
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, 0x0); // 7da6c7: mov dword ptr [edi + 4], 0
        pc = 0x7da6ce; continue;
      case 0x7da6ce:
        R.edi = (R.pop()) | 0; // 7da6ce: pop edi
        R.esi = (R.pop()) | 0; // 7da6cf: pop esi
        return R.ret(0); // 7da6d0: ret 
      default: throw new Error(`f_7da690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
