// 0x8b1070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b1070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b1070;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b1070:
        R.push((R.esi >>> 0)); // 8b1070: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8b1071: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x651d) | 0) >>> 0)) | 0; // 8b1073: mov eax, dword ptr [esi + 0x651d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b1079: test eax, eax
        if (R.zf) { pc = 0x8b1090; continue; } // 8b107b: je 0x8b1090
        pc = 0x8b107d; continue;
      case 0x8b107d:
        R.push((R.eax >>> 0)); // 8b107d: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8b107e: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1083: add esp, 4
        R.m.w32(((R.esi + 0x651d) | 0) >>> 0, 0x0); // 8b1086: mov dword ptr [esi + 0x651d], 0
        pc = 0x8b1090; continue;
      case 0x8b1090:
        R.eax = (R.m.u32(((R.esi + 0x6521) | 0) >>> 0)) | 0; // 8b1090: mov eax, dword ptr [esi + 0x6521]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b1096: test eax, eax
        if (R.zf) { pc = 0x8b10ad; continue; } // 8b1098: je 0x8b10ad
        pc = 0x8b109a; continue;
      case 0x8b109a:
        R.push((R.eax >>> 0)); // 8b109a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8b109b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b10a0: add esp, 4
        R.m.w32(((R.esi + 0x6521) | 0) >>> 0, 0x0); // 8b10a3: mov dword ptr [esi + 0x6521], 0
        pc = 0x8b10ad; continue;
      case 0x8b10ad:
        R.push(0x5a53c0); // 8b10ad: push 0x5a53c0
        R.push(0xa7); // 8b10b2: push 0xa7
        R.push(0x9b); // 8b10b7: push 0x9b
        R.push((R.esi >>> 0)); // 8b10bc: push esi
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 8b10bd: call 0x9462bb
        R.esi = (R.pop()) | 0; // 8b10c2: pop esi
        return R.ret(0); // 8b10c3: ret 
      default: throw new Error(`f_8b1070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
