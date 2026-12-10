// 0x442e20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_442e20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x442e20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x442e20:
        R.push((R.esi >>> 0)); // 442e20: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 442e21: mov esi, ecx
        R.push((R.edi >>> 0)); // 442e23: push edi
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 442e24: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 442e26: test edi, edi
        if (R.zf) { pc = 0x442e40; continue; } // 442e28: je 0x442e40
        pc = 0x442e2a; continue;
      case 0x442e2a:
        R.ecx = ((R.edi >>> 0)) | 0; // 442e2a: mov ecx, edi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 442e2c: call 0x58e330
        R.push((R.edi >>> 0)); // 442e31: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 442e32: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442e37: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 442e3a: mov dword ptr [esi], 0
        pc = 0x442e40; continue;
      case 0x442e40:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 442e40: mov edi, dword ptr [esi + 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 442e43: test edi, edi
        if (R.zf) { pc = 0x442e5e; continue; } // 442e45: je 0x442e5e
        pc = 0x442e47; continue;
      case 0x442e47:
        R.ecx = ((R.edi >>> 0)) | 0; // 442e47: mov ecx, edi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 442e49: call 0x58e330
        R.push((R.edi >>> 0)); // 442e4e: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 442e4f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442e54: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 442e57: mov dword ptr [esi + 4], 0
        pc = 0x442e5e; continue;
      case 0x442e5e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 442e5e: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442e61: test eax, eax
        if (R.zf) { pc = 0x442e7c; continue; } // 442e63: je 0x442e7c
        pc = 0x442e65; continue;
      case 0x442e65:
        R.push((R.eax >>> 0)); // 442e65: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 442e66: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442e6b: add esp, 4
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 442e6e: mov dword ptr [esi + 8], 0
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x0); // 442e75: mov dword ptr [esi + 0xc], 0
        pc = 0x442e7c; continue;
      case 0x442e7c:
        R.edi = (R.pop()) | 0; // 442e7c: pop edi
        R.esi = (R.pop()) | 0; // 442e7d: pop esi
        return R.ret(0); // 442e7e: ret 
      default: throw new Error(`f_442e20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
