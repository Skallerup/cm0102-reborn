// 0x518690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_518690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x518690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48c650:
        R.push((R.esi >>> 0)); // 48c650: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 48c651: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 48c653: mov eax, dword ptr [esi + 0x14]
        R.m.w32(((R.esi) | 0) >>> 0, 0x9689e8); // 48c656: mov dword ptr [esi], 0x9689e8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48c65c: test eax, eax
        if (R.zf) { pc = 0x48c669; continue; } // 48c65e: je 0x48c669
        pc = 0x48c660; continue;
      case 0x48c660:
        R.push((R.eax >>> 0)); // 48c660: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 48c661: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48c666: add esp, 4
        pc = 0x48c669; continue;
      case 0x48c669:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 48c669: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48c66c: test eax, eax
        if (R.zf) { pc = 0x48c680; continue; } // 48c66e: je 0x48c680
        pc = 0x48c670; continue;
      case 0x48c670:
        R.push((R.eax >>> 0)); // 48c670: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 48c671: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48c676: add esp, 4
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, 0x0); // 48c679: mov dword ptr [esi + 0x18], 0
        pc = 0x48c680; continue;
      case 0x48c680:
        R.esi = (R.pop()) | 0; // 48c680: pop esi
        return R.ret(0); // 48c681: ret 
      case 0x518690:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x9693c8); // 518690: mov dword ptr [ecx], 0x9693c8
        pc = 0x48c650; continue; // 518696: jmp 0x48c650
      default: throw new Error(`f_518690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
