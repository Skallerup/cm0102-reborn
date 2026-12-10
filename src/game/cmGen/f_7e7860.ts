// 0x7e7860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e7860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e7860;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e7860:
        R.push((R.esi >>> 0)); // 7e7860: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e7861: mov esi, ecx
        R.push((R.edi >>> 0)); // 7e7863: push edi
        R.edi = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 7e7864: mov edi, dword ptr [esi + 7]
        R.m.w32(((R.esi) | 0) >>> 0, 0x96f104); // 7e7867: mov dword ptr [esi], 0x96f104
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7e786d: test edi, edi
        if (R.zf) { pc = 0x7e7881; continue; } // 7e786f: je 0x7e7881
        pc = 0x7e7871; continue;
      case 0x7e7871:
        R.ecx = ((R.edi >>> 0)) | 0; // 7e7871: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7e7873: call 0x68d040
        R.push((R.edi >>> 0)); // 7e7878: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7e7879: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e787e: add esp, 4
        pc = 0x7e7881; continue;
      case 0x7e7881:
        R.esi = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e7881: mov esi, dword ptr [esi + 0xb]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e7884: test esi, esi
        if (R.zf) { pc = 0x7e7891; continue; } // 7e7886: je 0x7e7891
        pc = 0x7e7888; continue;
      case 0x7e7888:
        R.push((R.esi >>> 0)); // 7e7888: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7e7889: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e788e: add esp, 4
        pc = 0x7e7891; continue;
      case 0x7e7891:
        R.edi = (R.pop()) | 0; // 7e7891: pop edi
        R.esi = (R.pop()) | 0; // 7e7892: pop esi
        return R.ret(0); // 7e7893: ret 
      default: throw new Error(`f_7e7860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
