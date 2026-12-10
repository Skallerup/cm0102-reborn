// 0x5698d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5698d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5698d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5698d0:
        R.push((R.esi >>> 0)); // 5698d0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5698d1: mov esi, ecx
        R.push((R.edi >>> 0)); // 5698d3: push edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5698d4: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5698d7: test eax, eax
        if (R.zf) { pc = 0x5698eb; continue; } // 5698d9: je 0x5698eb
        pc = 0x5698db; continue;
      case 0x5698db:
        R.push((R.eax >>> 0)); // 5698db: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5698dc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5698e1: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 5698e4: mov dword ptr [esi + 4], 0
        pc = 0x5698eb; continue;
      case 0x5698eb:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5698eb: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5698ed: test edi, edi
        if (R.zf) { pc = 0x569907; continue; } // 5698ef: je 0x569907
        pc = 0x5698f1; continue;
      case 0x5698f1:
        R.ecx = ((R.edi >>> 0)) | 0; // 5698f1: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5698f3: call 0x68d040
        R.push((R.edi >>> 0)); // 5698f8: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5698f9: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5698fe: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 569901: mov dword ptr [esi], 0
        pc = 0x569907; continue;
      case 0x569907:
        R.edi = (R.pop()) | 0; // 569907: pop edi
        R.esi = (R.pop()) | 0; // 569908: pop esi
        return R.ret(0); // 569909: ret 
      default: throw new Error(`f_5698d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
