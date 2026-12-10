// 0x79b800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79b800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79b800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x79b800:
        R.push((R.esi >>> 0)); // 79b800: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 79b801: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 79b803: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79b806: test eax, eax
        if (R.zf) { pc = 0x79b81a; continue; } // 79b808: je 0x79b81a
        pc = 0x79b80a; continue;
      case 0x79b80a:
        R.push((R.eax >>> 0)); // 79b80a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 79b80b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79b810: add esp, 4
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 79b813: mov dword ptr [esi + 8], 0
        pc = 0x79b81a; continue;
      case 0x79b81a:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79b81a: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79b81d: test eax, eax
        if (R.zf) { pc = 0x79b831; continue; } // 79b81f: je 0x79b831
        pc = 0x79b821; continue;
      case 0x79b821:
        R.push((R.eax >>> 0)); // 79b821: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 79b822: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79b827: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x0); // 79b82a: mov dword ptr [esi + 0xc], 0
        pc = 0x79b831; continue;
      case 0x79b831:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b831: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79b833: test eax, eax
        if (R.zf) { pc = 0x79b846; continue; } // 79b835: je 0x79b846
        pc = 0x79b837; continue;
      case 0x79b837:
        R.push((R.eax >>> 0)); // 79b837: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 79b838: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79b83d: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 79b840: mov dword ptr [esi], 0
        pc = 0x79b846; continue;
      case 0x79b846:
        R.esi = (R.pop()) | 0; // 79b846: pop esi
        return R.ret(0); // 79b847: ret 
      default: throw new Error(`f_79b800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
