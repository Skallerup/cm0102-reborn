// 0x5cc7d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5cc830=0t, 5d7b70=0t, 82ff40=1, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc7d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc7d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5cc7d0:
        R.push((R.esi >>> 0)); // 5cc7d0: push esi
        R.push((R.edi >>> 0)); // 5cc7d1: push edi
        R.push(0x1); // 5cc7d2: push 1
        R.call(0x82ff40, { n: 1, thisEcx: false, calleeClean: false }); // 5cc7d4: call 0x82ff40
        R.esi = (R.m.u32(((0xb5ded8) | 0) >>> 0)) | 0; // 5cc7d9: mov esi, dword ptr [0xb5ded8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5cc7df: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc7e1: add esp, 4
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5cc7e4: cmp esi, edi
        if (R.zf) { pc = 0x5cc7fe; continue; } // 5cc7e6: je 0x5cc7fe
        pc = 0x5cc7e8; continue;
      case 0x5cc7e8:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cc7e8: mov ecx, esi
        R.call(0x5cc830, { n: 0, thisEcx: true, calleeClean: false }); // 5cc7ea: call 0x5cc830
        R.push((R.esi >>> 0)); // 5cc7ef: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5cc7f0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc7f5: add esp, 4
        R.m.w32(((0xb5ded8) | 0) >>> 0, (R.edi >>> 0)); // 5cc7f8: mov dword ptr [0xb5ded8], edi
        pc = 0x5cc7fe; continue;
      case 0x5cc7fe:
        R.esi = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 5cc7fe: mov esi, dword ptr [0xae3138]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5cc804: cmp esi, edi
        if (R.zf) { pc = 0x5cc81e; continue; } // 5cc806: je 0x5cc81e
        pc = 0x5cc808; continue;
      case 0x5cc808:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cc808: mov ecx, esi
        R.call(0x5d7b70, { n: 0, thisEcx: true, calleeClean: false }); // 5cc80a: call 0x5d7b70
        R.push((R.esi >>> 0)); // 5cc80f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5cc810: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc815: add esp, 4
        R.m.w32(((0xae3138) | 0) >>> 0, (R.edi >>> 0)); // 5cc818: mov dword ptr [0xae3138], edi
        pc = 0x5cc81e; continue;
      case 0x5cc81e:
        R.m.w32(((0xb67a30) | 0) >>> 0, (R.edi >>> 0)); // 5cc81e: mov dword ptr [0xb67a30], edi
        R.edi = (R.pop()) | 0; // 5cc824: pop edi
        R.esi = (R.pop()) | 0; // 5cc825: pop esi
        return R.ret(0); // 5cc826: ret 
      default: throw new Error(`f_5cc7d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
