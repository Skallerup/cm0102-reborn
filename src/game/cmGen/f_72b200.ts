// 0x72b200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_72b200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x72b200;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x72b200:
        R.push((R.esi >>> 0)); // 72b200: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 72b201: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 72b203: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b206: test eax, eax
        if (R.zf) { pc = 0x72b21a; continue; } // 72b208: je 0x72b21a
        pc = 0x72b20a; continue;
      case 0x72b20a:
        R.push((R.eax >>> 0)); // 72b20a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 72b20b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b210: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x0); // 72b213: mov dword ptr [esi + 0xc], 0
        pc = 0x72b21a; continue;
      case 0x72b21a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72b21a: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b21c: test eax, eax
        if (R.zf) { pc = 0x72b22f; continue; } // 72b21e: je 0x72b22f
        pc = 0x72b220; continue;
      case 0x72b220:
        R.push((R.eax >>> 0)); // 72b220: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 72b221: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b226: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 72b229: mov dword ptr [esi], 0
        pc = 0x72b22f; continue;
      case 0x72b22f:
        R.esi = (R.pop()) | 0; // 72b22f: pop esi
        return R.ret(0); // 72b230: ret 
      default: throw new Error(`f_72b200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
